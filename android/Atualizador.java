package br.lorena.mundo;

import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Properties;
import java.util.regex.Pattern;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

/**
 * Baixa só o conteúdo do jogo (HTML, scripts, desenhos e sons) e guarda numa pasta
 * privada do aplicativo. O que não vier no pacote continua saindo do próprio APK.
 * Sem nenhuma classe do Android, para poder ser testado no computador.
 */
final class Atualizador {
    static final long LIMITE=80L*1024*1024, LIMITE_ABERTO=160L*1024*1024;
    private static final Pattern NOME=Pattern.compile("[A-Za-z0-9_][A-Za-z0-9_./-]{0,150}");
    private static final Pattern ARQUIVO=Pattern.compile("v[0-9.]{1,12}/[a-z0-9.-]{1,60}\\.zip");

    static final class Info {
        int numero, nativo;
        long tamanho;
        String versao, notas, arquivo, sha256;
    }
    static final class Falha extends IOException {
        final String motivo;
        Falha(String motivo) { super(motivo); this.motivo=motivo; }
    }
    interface Progresso { void passo(long feito, long total); }

    private final File pasta;
    private final String origem;
    private final int base, nativo;
    private volatile File ativa;
    private Properties estado=new Properties();

    /** base é o número do conteúdo que veio dentro do APK. */
    Atualizador(File pasta, String origem, int base, int nativo) {
        this.pasta=pasta; this.origem=origem; this.base=base; this.nativo=nativo;
        pasta.mkdirs();
        estado=ler(new File(pasta,"estado.txt"));
    }

    static Properties ler(File f) {
        Properties p=new Properties();
        try (Reader in=new InputStreamReader(new FileInputStream(f),StandardCharsets.UTF_8)) { p.load(in); }
        catch (IOException | IllegalArgumentException ex) { p.clear(); }
        return p;
    }
    static int inteiro(Properties p, String k) {
        try { return Integer.parseInt(p.getProperty(k,"0").trim()); } catch (NumberFormatException ex) { return 0; }
    }
    private void gravar() throws IOException {
        File novo=new File(pasta,"estado.novo"), fim=new File(pasta,"estado.txt");
        try (FileOutputStream out=new FileOutputStream(novo)) {
            Writer w=new OutputStreamWriter(out,StandardCharsets.UTF_8);
            estado.store(w,null); w.flush(); out.getFD().sync();
        }
        if (!novo.renameTo(fim)) { fim.delete(); if (!novo.renameTo(fim)) throw new Falha("espaco"); }
    }
    private File dir(int n) { return new File(pasta,"p"+n); }

    /** Chamar uma vez ao abrir o aplicativo. Um pacote que não chegou a abrir é desfeito. */
    synchronized void iniciar() {
        int n=inteiro(estado,"ativo");
        try {
            if (n>0 && (n<=base || !new File(dir(n),"index.html").isFile())) { voltarAo(0); n=inteiro(estado,"ativo"); }
            if (n>0 && "sim".equals(estado.getProperty("testando"))) {
                if (inteiro(estado,"tentativas")>=2) { reverter(); n=inteiro(estado,"ativo"); }
                else { estado.setProperty("tentativas",String.valueOf(inteiro(estado,"tentativas")+1)); gravar(); }
            }
        } catch (IOException ex) { n=0; }
        ativa=n>0?dir(n):null;
        limpar();
    }
    private void voltarAo(int n) throws IOException {
        estado.setProperty("ativo",String.valueOf(n));
        estado.remove("testando"); estado.remove("tentativas"); estado.remove("anterior");
        gravar();
        ativa=n>0?dir(n):null;
    }
    /** O jogo novo abriu até o fim. Só agora a versão anterior pode sair do aparelho. */
    synchronized void confirmar() {
        if (!"sim".equals(estado.getProperty("testando"))) return;
        estado.remove("testando"); estado.remove("tentativas"); estado.remove("anterior");
        try { gravar(); limpar(); } catch (IOException ignored) { }
    }
    synchronized boolean testando() { return "sim".equals(estado.getProperty("testando")); }
    synchronized void reverter() throws IOException {
        int n=inteiro(estado,"anterior");
        voltarAo(n>base && new File(dir(n),"index.html").isFile()?n:0);
    }
    /** Passa a usar o pacote baixado. Quem chama recarrega a tela em seguida. */
    synchronized void aplicar(int numero) throws IOException {
        if (numero<=numero() || !new File(dir(numero),"index.html").isFile()) throw new Falha("pacote");
        estado.setProperty("anterior",String.valueOf(inteiro(estado,"ativo")));
        estado.setProperty("ativo",String.valueOf(numero));
        estado.setProperty("testando","sim");
        // A primeira abertura acontece já, sem passar por iniciar().
        estado.setProperty("tentativas","1");
        gravar();
        ativa=dir(numero);
    }
    synchronized int numero() { return Math.max(base,inteiro(estado,"ativo")); }
    String versao(String doApk) {
        File d=ativa;
        String v=d==null?null:ler(new File(d,"versao.txt")).getProperty("versao");
        return v==null?doApk:v;
    }

    /** null quando o arquivo não faz parte do pacote e deve sair do APK. */
    InputStream abrir(String nome) throws IOException {
        File d=ativa;
        if (d==null || !permitido(nome)) return null;
        File f=new File(d,nome);
        return f.isFile()?new BufferedInputStream(new FileInputStream(f),32768):null;
    }
    static boolean permitido(String n) {
        if (!NOME.matcher(n).matches() || n.contains("..") || n.contains("//") || n.contains("/./")) return false;
        if (n.equals("index.html") || n.equals("estilo.css") || n.equals("versao.txt")) return true;
        if (n.startsWith("js/")) return n.endsWith(".js") || n.endsWith(".css");
        return n.startsWith("assets/") && (n.endsWith(".webp") || n.endsWith(".png") || n.endsWith(".mp3"));
    }

    private HttpURLConnection ligar(String caminho) throws IOException {
        HttpURLConnection c=(HttpURLConnection)new URL(origem+caminho).openConnection();
        c.setConnectTimeout(12000); c.setReadTimeout(20000);
        c.setUseCaches(false); c.setRequestProperty("User-Agent","MundoDaLorena");
        int r=c.getResponseCode();
        if (origem.startsWith("https:") && !"https".equals(c.getURL().getProtocol())) { c.disconnect(); throw new Falha("rede"); }
        if (r==404) { c.disconnect(); throw new Falha("vazio"); }
        if (r!=200) { c.disconnect(); throw new Falha("rede"); }
        return c;
    }

    /** Devolve null quando o aparelho já tem a versão mais nova. */
    Info consultar() throws IOException {
        HttpURLConnection c=ligar("latest/download/atualizacao.txt");
        Properties p=new Properties();
        try (InputStream in=c.getInputStream()) {
            ByteArrayOutputStream b=new ByteArrayOutputStream();
            byte[] q=new byte[2048];
            for (int n;(n=in.read(q))!=-1;) { b.write(q,0,n); if (b.size()>8192) throw new Falha("pacote"); }
            p.load(new InputStreamReader(new ByteArrayInputStream(b.toByteArray()),StandardCharsets.UTF_8));
        } catch (IllegalArgumentException ex) { throw new Falha("pacote"); }
        finally { c.disconnect(); }
        Info i=new Info();
        i.numero=inteiro(p,"numero"); i.nativo=inteiro(p,"nativo"); i.tamanho=inteiro(p,"tamanho");
        i.versao=p.getProperty("versao","").trim(); i.notas=p.getProperty("notas","").trim();
        i.arquivo=p.getProperty("arquivo","").trim(); i.sha256=p.getProperty("sha256","").trim().toLowerCase(java.util.Locale.ROOT);
        if (i.numero<=0 || i.versao.length()>12 || i.notas.length()>400) throw new Falha("pacote");
        if (i.numero<=numero()) return null;
        if (i.nativo>nativo) return i;
        if (!ARQUIVO.matcher(i.arquivo).matches() || i.arquivo.contains("..") || !i.sha256.matches("[0-9a-f]{64}") ||
            i.tamanho<=0 || i.tamanho>LIMITE) throw new Falha("pacote");
        return i;
    }
    boolean precisaApk(Info i) { return i.nativo>nativo; }

    void baixar(Info i, Progresso aviso) throws IOException {
        if (precisaApk(i)) throw new Falha("apk");
        limpar();
        if (pasta.getUsableSpace()<i.tamanho*4+8L*1024*1024) throw new Falha("espaco");
        File zip=new File(pasta,"baixando.zip"), tmp=new File(pasta,"abrindo"), fim=dir(i.numero);
        try {
            MessageDigest sha;
            try { sha=MessageDigest.getInstance("SHA-256"); } catch (java.security.NoSuchAlgorithmException ex) { throw new Falha("pacote"); }
            HttpURLConnection c=ligar("download/"+i.arquivo);
            long feito=0;
            try (InputStream in=c.getInputStream(); OutputStream out=new FileOutputStream(zip)) {
                byte[] b=new byte[32768]; long dito=0;
                for (int n;(n=in.read(b))!=-1;) {
                    feito+=n;
                    if (feito>i.tamanho) throw new Falha("pacote");
                    out.write(b,0,n); sha.update(b,0,n);
                    if (feito-dito>131072 || feito==i.tamanho) { dito=feito; aviso.passo(feito,i.tamanho); }
                }
            } finally { c.disconnect(); }
            if (feito!=i.tamanho) throw new Falha("rede");
            StringBuilder hex=new StringBuilder();
            for (byte x:sha.digest()) hex.append(String.format("%02x",x));
            if (!hex.toString().equals(i.sha256)) throw new Falha("pacote");
            apagar(tmp); apagar(fim);
            abrirZip(zip,tmp);
            if (!new File(tmp,"index.html").isFile() || inteiro(ler(new File(tmp,"versao.txt")),"numero")!=i.numero) throw new Falha("pacote");
            if (!tmp.renameTo(fim)) throw new Falha("espaco");
        } finally { zip.delete(); apagar(tmp); }
    }
    private static void abrirZip(File zip, File destino) throws IOException {
        long total=0; int quantos=0;
        try (ZipInputStream in=new ZipInputStream(new BufferedInputStream(new FileInputStream(zip)))) {
            byte[] b=new byte[32768];
            for (ZipEntry e;(e=in.getNextEntry())!=null;) {
                if (e.isDirectory()) continue;
                if (!permitido(e.getName()) || ++quantos>3000) throw new Falha("pacote");
                File f=new File(destino,e.getName());
                if (!f.getCanonicalPath().startsWith(destino.getCanonicalPath()+File.separator)) throw new Falha("pacote");
                f.getParentFile().mkdirs();
                try (OutputStream out=new FileOutputStream(f)) {
                    for (int n;(n=in.read(b))!=-1;) {
                        if ((total+=n)>LIMITE_ABERTO) throw new Falha("pacote");
                        out.write(b,0,n);
                    }
                }
            }
        }
    }
    /** Remove pacotes que não são o atual nem o anterior ainda em teste. */
    private synchronized void limpar() {
        File[] tudo=pasta.listFiles();
        if (tudo==null) return;
        String a="p"+inteiro(estado,"ativo"), b="p"+inteiro(estado,"anterior");
        for (File f:tudo) if (f.isDirectory() && !f.getName().equals(a) && !f.getName().equals(b)) apagar(f);
    }
    private static void apagar(File f) {
        File[] l=f.listFiles();
        if (l!=null) for (File x:l) apagar(x);
        f.delete();
    }
}
