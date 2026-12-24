package br.lorena.mundo;

import android.app.Activity;
import android.content.Intent;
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

// Aplicativo local sem permissão de internet. Só serve arquivos do próprio APK.
public final class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private WebView game;
    private volatile TextToSpeech voice;
    private volatile boolean ready, active;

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
            return new WebResourceResponse(type, type.startsWith("image/")||type.startsWith("audio/")?null:"UTF-8", getAssets().open(file));
        } catch(IOException ignored) { return blocked(); }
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
        game.loadUrl("https://"+HOST+"/index.html");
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
        if (voice!=null) { voice.shutdown();voice=null; }
        game.destroy();
        super.onDestroy();
    }
}
