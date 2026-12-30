package com.dancaine.app;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.IOException;
import java.io.OutputStream;

public class MainActivity extends Activity {
    private static final int SAVE_PNG = 1;
    private WebView web;
    private byte[] pendingPng;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        web.setWebViewClient(new WebViewClient() {
            // Web links open in the browser instead of replacing the app.
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if (!"http".equals(url.getScheme()) && !"https".equals(url.getScheme())) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, url));
                } catch (ActivityNotFoundException e) {
                    Toast.makeText(MainActivity.this, url.toString(), Toast.LENGTH_LONG).show();
                }
                return true;
            }
        });
        web.addJavascriptInterface(this, "AndroidBridge");
        setContentView(web);
        web.loadUrl("file:///android_asset/www/index.html");
    }

    // Maxim card export: let the user choose where to save the PNG.
    @JavascriptInterface public void savePng(final String dataUrl) {
        runOnUiThread(() -> {
            pendingPng = Base64.decode(dataUrl.substring(dataUrl.indexOf(',') + 1), Base64.DEFAULT);
            Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("image/png")
                    .putExtra(Intent.EXTRA_TITLE, "dancaine-maxim-card.png");
            try {
                startActivityForResult(i, SAVE_PNG);
            } catch (ActivityNotFoundException e) {
                Toast.makeText(this, "无法保存 / Cannot save", Toast.LENGTH_SHORT).show();
            }
        });
    }

    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request != SAVE_PNG || result != RESULT_OK || data == null || pendingPng == null) return;
        try (OutputStream out = getContentResolver().openOutputStream(data.getData())) {
            out.write(pendingPng);
            Toast.makeText(this, "已保存 / Saved", Toast.LENGTH_SHORT).show();
        } catch (IOException e) {
            Toast.makeText(this, "保存失败 / Save failed", Toast.LENGTH_SHORT).show();
        }
        pendingPng = null;
    }

    @Override public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else super.onBackPressed();
    }
}
