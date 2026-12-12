package br.lorena.mundo;

import android.app.Activity;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.webkit.*;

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
        else if(file.endsWith(".webp")) type="image/webp";
        else if(file.endsWith(".png")) type="image/png";
        else return blocked();
        try {
            return new WebResourceResponse(type, type.startsWith("image/")?null:"UTF-8", getAssets().open(file));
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

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        game=new WebView(this);
        setContentView(game);
        game.setBackgroundColor(0xff352a50);
        game.setOnApplyWindowInsetsListener((v,insets)->{
            v.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),
                insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());
            return insets;
        });
        WebSettings settings=game.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        game.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest req) {
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView view,WebResourceRequest req) {
                return read(req);
            }
        });
        voice=new TextToSpeech(this, status->{
            if (status!=TextToSpeech.SUCCESS || voice==null || voice.getVoices()==null) return;
            Locale brazil=new Locale("pt","BR");
            for (Voice v:voice.getVoices()) {
                if (brazil.equals(v.getLocale()) && !v.isNetworkConnectionRequired() &&
                    voice.setVoice(v)==TextToSpeech.SUCCESS) {
                    voice.setSpeechRate(.90f);
                    ready=true;
                    break;
                }
            }
        });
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
