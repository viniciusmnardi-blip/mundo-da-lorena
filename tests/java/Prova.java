package br.lorena.mundo;
import java.io.*;
import java.nio.charset.StandardCharsets;
/** Pequeno terminal para o teste em Node conduzir o Atualizador real. */
public final class Prova {
    public static void main(String[] a) throws Exception {
        Atualizador u=null;Atualizador.Info i=null;
        BufferedReader in=new BufferedReader(new InputStreamReader(System.in,StandardCharsets.UTF_8));
        PrintStream out=new PrintStream(System.out,true,"UTF-8");
        for (String l;(l=in.readLine())!=null;) {
            String[] p=l.split(" ");
            try {
                switch (p[0]) {
                    case "abrir":u=new Atualizador(new File(a[0]),a[1],Integer.parseInt(p[1]),Integer.parseInt(p[2]));u.iniciar();out.println("ok "+u.numero());break;
                    case "consultar":i=u.consultar();out.println(i==null?"atual":(u.precisaApk(i)?"apk ":"nova ")+i.versao+" "+i.notas);break;
                    case "baixar":{long[] n={0};u.baixar(i,(f,t)->n[0]=f*100/t);out.println("baixou "+n[0]);break;}
                    case "aplicar":u.aplicar(i.numero);out.println("ok "+u.numero());break;
                    case "confirmar":u.confirmar();out.println("ok "+u.testando());break;
                    case "reverter":u.reverter();out.println("ok "+u.numero());break;
                    case "ler":{InputStream s=u.abrir(p[1]);if(s==null)out.println("apk");else{byte[] b=new byte[200];int n=s.read(b);s.close();out.println("pacote "+new String(b,0,n,"UTF-8").replace("\n"," "));}break;}
                    case "versao":out.println(u.versao("base"));break;
                    case "permitido":out.println(Atualizador.permitido(p[1]));break;
                }
            } catch (Atualizador.Falha e) {out.println("falha "+e.motivo);}
            catch (IOException e) {out.println("falha rede");}
        }
    }
}
