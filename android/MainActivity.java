package br.lorena.mundo;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.webkit.*;
import android.widget.FrameLayout;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.Locale;

// O jogo roda sem rede: o WebView só recebe arquivos do APK ou do pacote já baixado.
// A internet é usada apenas por Atualizador, quando alguém toca no botão de atualizar.
public final class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private WebView game;
    private volatile TextToSpeech voice;
    private volatile boolean ready, active;
    private static final String PUBLICACOES="https://github.com/viniciusmnardi-blip/mundo-da-lorena/releases/";
    private static final int NATIVO=1;
    private Atualizador pacotes;
    private String versaoApk="";
    private volatile Atualizador.Info novidade;
    private final java.util.concurrent.atomic.AtomicBoolean ocupado=new java.util.concurrent.atomic.AtomicBoolean();
    private final android.os.Handler relogio=new android.os.Handler(android.os.Looper.getMainLooper());
    private final Runnable vigia=()->{
        // O jogo novo não chegou a abrir: volta sozinho para o que funcionava.
        if (isDestroyed() || !pacotes.testando()) return;
        try {pacotes.reverter();} catch (IOException ignored) {}
        abrirJogo();
    };

    private static WebResourceResponse blocked() {
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null,
            new ByteArrayInputStream(new byte[0]));
    }

    private WebResourceResponse read(WebResourceRequest request) {
        Uri uri=request.getUrl();
        String path=uri.getPath();
        if (!"https".equals(uri.getScheme()) || !HOST.equals(uri.getAuthority()) ||
            !"GET".equals(request.getMethod()) || path==null || !path.startsWith("/") ||
            path.contains("..") || path.contains("\\")) return blocked();
        String file=path.substring(1);
        if (!file.equals("index.html") && !file.equals("estilo.css") &&
            !file.startsWith("js/") && !file.startsWith("assets/")) return blocked();
        String type;
        if(file.endsWith(".js")) type="application/javascript";
        else if(file.endsWith(".css")) type="text/css";
        else if(file.endsWith(".html")) type="text/html";
        else if(file.endsWith(".mp3")) type="audio/mpeg";
        else if(file.endsWith(".webp")) type="image/webp";
        else if(file.endsWith(".png")) type="image/png";
        else return blocked();
        try {
            return new WebResourceResponse(type, type.startsWith("image/")||type.startsWith("audio/")?null:"UTF-8", abrirArquivo(file));
        } catch(IOException ignored) { return blocked(); }
    }

    private InputStream abrirArquivo(String file) throws IOException {
        InputStream in=pacotes.abrir(file);
        return in==null?getAssets().open(file):in;
    }
    private void abrirJogo() {
        relogio.removeCallbacks(vigia);
        game.clearCache(true);
        game.loadUrl("https://"+HOST+"/index.html");
        if (pacotes.testando()) relogio.postDelayed(vigia,30000);
    }

    // O jogo só pede. Endereço, conferência e gravação ficam no Atualizador.
    public final class Atualiza {
        @JavascriptInterface public String versao() { return pacotes.versao(versaoApk); }
        @JavascriptInterface public void pronto() {
            runOnUiThread(()->{relogio.removeCallbacks(vigia);pacotes.confirmar();});
        }
        @JavascriptInterface public void verificar() {
            tarefa(()->{
                novidade=null;
                Atualizador.Info i=pacotes.consultar();
                if (i==null) {avisar("atual",null,0,0);return;}
                novidade=i;
                avisar(pacotes.precisaApk(i)?"apk":"nova",i,0,i.tamanho);
            });
        }
        @JavascriptInterface public void baixar() {
            Atualizador.Info i=novidade;
            if (i!=null) tarefa(()->{
                pacotes.baixar(i,(feito,total)->avisar("baixando",i,feito,total));
                avisar("pronta",i,i.tamanho,i.tamanho);
            });
        }
        @JavascriptInterface public void aplicar() {
            Atualizador.Info i=novidade;
            if (i==null || ocupado.get()) return;
            runOnUiThread(()->{
                try {pacotes.aplicar(i.numero);novidade=null;abrirJogo();}
                catch (IOException ex) {avisar("erro-pacote",null,0,0);}
            });
        }
        @JavascriptInterface public void pagina() {
            runOnUiThread(()->{
                try {startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(PUBLICACOES+"latest")));}
                catch (RuntimeException ex) {avisar("erro-rede",null,0,0);}
            });
        }
    }
    private interface Trabalho { void fazer() throws IOException; }
    private void tarefa(Trabalho t) {
        if (!ocupado.compareAndSet(false,true)) return;
        new Thread(()->{
            String erro=null;
            try {t.fazer();}
            catch (Atualizador.Falha ex) {erro=ex.motivo;}
            catch (IOException | RuntimeException ex) {erro="rede";}
            finally {ocupado.set(false);}
            if (erro!=null) avisar("erro-"+erro,null,0,0);
        },"lorena-atualiza").start();
    }
    private void avisar(String estado,Atualizador.Info i,long feito,long total) {
        String dados="{}";
        try {
            org.json.JSONObject o=new org.json.JSONObject().put("feito",feito).put("total",total);
            if (i!=null) o.put("versao",i.versao).put("notas",i.notas);
            dados=o.toString();
        } catch (org.json.JSONException ignored) {}
        String js="window.lorenaAtualiza && window.lorenaAtualiza('"+estado+"',"+org.json.JSONObject.quote(dados)+")";
        runOnUiThread(()->{if (!isDestroyed() && !isFinishing()) game.evaluateJavascript(js,null);});
    }

    // Os minijogos aproveitam melhor a tela deitada. Ao sair, o aparelho volta ao normal.
    public final class Tela {
        @JavascriptInterface public void jogo(boolean aberto) {
            runOnUiThread(()->{
                if (isDestroyed() || isFinishing()) return;
                setRequestedOrientation(aberto?ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE:ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
            });
        }
    }

    // Sem barras do sistema, o jogo ganha altura e um toque na borda não fecha nada.
    // Elas aparecem por um instante ao deslizar da borda para dentro.
    @SuppressWarnings("deprecation")
    private void telaCheia() {
        android.view.Window w=getWindow();
        if (android.os.Build.VERSION.SDK_INT>=30) {
            w.setDecorFitsSystemWindows(false);
            android.view.WindowInsetsController barras=w.getDecorView().getWindowInsetsController();
            if (barras==null) return;
            barras.setSystemBarsBehavior(android.view.WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            barras.hide(android.view.WindowInsets.Type.systemBars());
        } else w.getDecorView().setSystemUiVisibility(android.view.View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY |
            android.view.View.SYSTEM_UI_FLAG_FULLSCREEN | android.view.View.SYSTEM_UI_FLAG_HIDE_NAVIGATION);
    }
    @Override public void onWindowFocusChanged(boolean foco) {
        super.onWindowFocusChanged(foco);
        if (foco) telaCheia();
    }

    // Apenas texto. A voz deve estar instalada no aparelho e funcionar sem rede.
    public final class Speaker {
        @JavascriptInterface public void cancel() {
            TextToSpeech tts=voice;if (ready && tts!=null) tts.stop();
        }
        @JavascriptInterface public void say(String text) {
             TextToSpeech tts=voice;
            if (!active || !ready || tts==null || text==null || text.length()>1200) return;
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "lorena");
        }
    }

    // O seletor do sistema só concede acesso ao documento escolhido neste momento.
    private static final int WRITE_COPY=81, READ_COPY=82, LIMIT=512*1024;
    private String pending;
    private boolean choosing;

    public final class Copies {
        @JavascriptInterface public void exportar(String text) {
            if (text!=null && text.length()<=LIMIT) runOnUiThread(()->selectFile(text));
        }
        @JavascriptInterface public void abrir() {
            runOnUiThread(()->selectFile(null));
        }
    }

    private void selectFile(String data) {
        if (choosing || !active || isFinishing()) return;
        boolean write=data!=null;
        Intent pick=new Intent(write?Intent.ACTION_CREATE_DOCUMENT:Intent.ACTION_OPEN_DOCUMENT);
        pick.addCategory(Intent.CATEGORY_OPENABLE);
        pick.setType("application/json");
        if (write) pick.putExtra(Intent.EXTRA_TITLE,"Lorena-"+java.time.LocalDate.now()+".json");
        pending=data;
        choosing=true;
        try {startActivityForResult(pick,write?WRITE_COPY:READ_COPY);}
        catch (RuntimeException ex) {pending=null;choosing=false;finished("erro","");}
    }

    private void finished(String status,String data) {
        runOnUiThread(()->{
            choosing=false;
            if (!isDestroyed() && !isFinishing()) {
                String safe=org.json.JSONObject.quote(data);
                game.evaluateJavascript("window.lorenaArquivo && window.lorenaArquivo('"+status+"',"+safe+")",null);
            }
        });
    }

    @Override protected void onActivityResult(int code,int result,Intent data) {
        super.onActivityResult(code,result,data);
        if (code!=READ_COPY && code!=WRITE_COPY) return;
        String copy=pending;
        pending=null;
        if (result!=RESULT_OK) {choosing=false;return;}
        Uri uri=data==null?null:data.getData();
        if (uri==null || !"content".equals(uri.getScheme()) || !choosing) {finished("erro","");return;}
        new Thread(()->{
            try {
                if (code==WRITE_COPY) {
                    if (copy==null) throw new IOException();
                    try (OutputStream out=getContentResolver().openOutputStream(uri,"wt")) {
                        if (out==null) throw new IOException();
                        out.write(copy.getBytes(StandardCharsets.UTF_8));
                    }
                    finished("salvo","");
                } else {
                    ByteArrayOutputStream bytes=new ByteArrayOutputStream();
                    try (InputStream in=getContentResolver().openInputStream(uri)) {
                        if (in==null) throw new IOException();
                        byte[] buffer=new byte[8192];
                        for (int n;(n=in.read(buffer))!=-1;) {
                            if (bytes.size()+n>LIMIT) throw new IOException();
                            bytes.write(buffer,0,n);
                        }
                    }
                    finished("ler",new String(bytes.toByteArray(),StandardCharsets.UTF_8));
                }
            } catch (IOException | RuntimeException ex) {finished("erro","");}
        },"lorena-copia").start();
    }

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        java.util.Properties meu=new java.util.Properties();
        try (InputStream in=getAssets().open("versao.txt")) {meu.load(new java.io.InputStreamReader(in,StandardCharsets.UTF_8));}
        catch (IOException ignored) {}
        versaoApk=meu.getProperty("versao","");
        pacotes=new Atualizador(new java.io.File(getFilesDir(),"pacotes"),PUBLICACOES,Atualizador.inteiro(meu,"numero"),NATIVO);
        pacotes.iniciar();
        game=new WebView(this);
        // No Android 15, o WebView ocupa inclusive a área da barra de status.
        // O contêiner reserva espaço real para as barras e o recorte da câmera.
        FrameLayout frame=new FrameLayout(this);
        frame.setBackgroundColor(0xff352a50);
        game.setBackgroundColor(0xff352a50);
        frame.addView(game,new FrameLayout.LayoutParams(-1,-1));
        frame.setOnApplyWindowInsetsListener((v,insets)->{
            if (android.os.Build.VERSION.SDK_INT>=30) {
                android.graphics.Insets safe=insets.getInsets(
                    android.view.WindowInsets.Type.systemBars() |
                    android.view.WindowInsets.Type.displayCutout() |
                    android.view.WindowInsets.Type.ime());
                v.setPadding(safe.left,safe.top,safe.right,safe.bottom);
                return android.view.WindowInsets.CONSUMED;
            }
            v.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),
                insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());
            return insets.consumeSystemWindowInsets();
        });
        setContentView(frame);
        WebSettings settings=game.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        game.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest req) {
                return !req.isForMainFrame() || !("https://"+HOST+"/index.html").equals(req.getUrl().toString());
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView view,WebResourceRequest req) {
                return read(req);
            }
        });
        voice=new TextToSpeech(this, status->{
            if (status!=TextToSpeech.SUCCESS || voice==null || voice.getVoices()==null) return;
            Locale brazil=new Locale("pt","BR");
            Voice best=null;
            for (Voice v:voice.getVoices()) {
                if (!brazil.equals(v.getLocale()) || v.isNetworkConnectionRequired()
                    || (v.getFeatures()!=null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED))) continue;
                if (best==null || v.getQuality()>best.getQuality()
                    || (v.getQuality()==best.getQuality() && v.getLatency()<best.getLatency())) best=v;
            }
            if (best!=null && voice.setVoice(best)==TextToSpeech.SUCCESS) {
                voice.setSpeechRate(.90f);
                voice.setPitch(1.01f);
                ready=true;
            }
        });
        game.addJavascriptInterface(new Copies(),"LorenaArquivos");
        game.addJavascriptInterface(new Speaker(),"LorenaVoz");
        game.addJavascriptInterface(new Atualiza(),"LorenaAtualiza");
        game.addJavascriptInterface(new Tela(),"LorenaTela");
        abrirJogo();
    }

    // Voltar fecha primeiro a atividade, o menu ou a ação em andamento.
    @Override public void onBackPressed() {
        game.evaluateJavascript("!!(window.lorenaBack && window.lorenaBack())", result -> {
            if ("false".equals(result) && !isFinishing()) moveTaskToBack(true);
        });
    }

    @Override protected void onPause() {
        active=false;
        TextToSpeech tts=voice;if (ready && tts!=null) tts.stop();
        game.onPause();
        super.onPause();
    }
    @Override protected void onResume() {
        super.onResume();
        active=true;
        game.onResume();
    }
    @Override protected void onDestroy() {
        ready=false;
        relogio.removeCallbacks(vigia);
        if (voice!=null) { voice.shutdown();voice=null; }
        game.destroy();
        super.onDestroy();
    }
}
