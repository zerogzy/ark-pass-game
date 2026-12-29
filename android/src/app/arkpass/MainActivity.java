package app.arkpass;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.res.Configuration;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.util.Base64;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.io.IOException;

/** 网页版的安卓外壳：界面从服务器加载，这里只管启动、断网提示、返回键和系统栏。 */
public final class MainActivity extends Activity {
    private static final String OFFLINE = "file:///android_asset/offline.html";
    private static final int PICK_FILE = 21;
    private static final int DARK = Color.rgb(22, 25, 30);
    private static final int LIGHT = Color.rgb(255, 255, 255);
    /** 网页画出来之前露的底色，和启动画面（res/values 的 ink）、网页入场动画的底色一样，三段才接得上。 */
    private static final int PAPER_DARK = Color.rgb(14, 16, 19);
    private static final int PAPER_LIGHT = Color.rgb(236, 238, 240);

    private WebView web;
    private FrameLayout root;
    private String home;
    private SharedPreferences settings;
    private long lastBack;
    private Updater updater;
    private ValueCallback<Uri[]> picking;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        home = getString(R.string.home_url);
        root = new FrameLayout(this);
        web = new WebView(this);
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        root.setOnApplyWindowInsetsListener((view, insets) -> applyInsets(insets));
        setContentView(root);
        // 用上次的明暗打底，网页加载前不会闪一下；第一次打开跟随系统
        settings = getPreferences(MODE_PRIVATE);
        setBars(settings.getBoolean("dark", isNight()));

        WebSettings options = web.getSettings();
        options.setJavaScriptEnabled(true);
        options.setDomStorageEnabled(true);
        options.setTextZoom(100);
        options.setAllowFileAccess(false);
        options.setAllowContentAccess(false);
        options.setUserAgentString(options.getUserAgentString() + " ArkPassApp/" + getString(R.string.version));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        updater = new Updater(this, Uri.parse(home).buildUpon().appendEncodedPath(getString(R.string.update_file)).build().toString(),
                status -> web.evaluateJavascript("window.arkUpdate && window.arkUpdate('" + status + "')", null));
        web.addJavascriptInterface(new Bridge(), "ArkApp");
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new Picker());
        if (state == null || web.restoreState(state) == null) web.loadUrl(home);
    }

    /** 系统栏、刘海和键盘占用的地方留空，网页不用再处理。 */
    private WindowInsets applyInsets(WindowInsets insets) {
        if (Build.VERSION.SDK_INT >= 30) {
            Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            root.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            return WindowInsets.CONSUMED;
        }
        root.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(),
                insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
        return insets.consumeSystemWindowInsets();
    }

    private void setBars(boolean dark) {
        int color = dark ? DARK : LIGHT;
        root.setBackgroundColor(color);
        web.setBackgroundColor(dark ? PAPER_DARK : PAPER_LIGHT);
        getWindow().setStatusBarColor(color);
        getWindow().setNavigationBarColor(color);
        getWindow().getDecorView().setSystemUiVisibility(dark ? 0
                : View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
    }

    private boolean isNight() {
        return (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
    }

    private boolean isHome(Uri uri) {
        Uri base = Uri.parse(home);
        return base.getScheme().equals(uri.getScheme()) && base.getAuthority().equals(uri.getAuthority());
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("Boolean(window.arkBack && window.arkBack())", handled -> {
            if ("true".equals(handled)) return;
            long now = SystemClock.elapsedRealtime();
            if (now - lastBack < 2000) finish();
            else {
                lastBack = now;
                Toast.makeText(this, R.string.back_again, Toast.LENGTH_SHORT).show();
            }
        });
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        if (request == Updater.REQUEST_PERMISSION) updater.onPermissionResult();
        else if (request == PICK_FILE) picked(WebChromeClient.FileChooserParams.parseResult(result, data));
    }

    /** 把选好的文件交给网页；没选也要回一次空，不然网页里的选图按钮之后都没反应。 */
    private void picked(Uri[] files) {
        if (picking != null) picking.onReceiveValue(files);
        picking = null;
    }

    @Override
    protected void onSaveInstanceState(Bundle state) {
        super.onSaveInstanceState(state);
        web.saveState(state);
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onPause() {
        // 登录状态存在 Cookie 里，切到后台就写盘，避免被系统杀掉后要重新登录
        CookieManager.getInstance().flush();
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        updater.close();
        root.removeAllViews();
        web.destroy();
        super.onDestroy();
    }

    /** 提供给网页的接口，只有本站页面能被加载，所以不会暴露给别的网站。 */
    private final class Bridge {
        @JavascriptInterface
        public void setDark(boolean dark) {
            settings.edit().putBoolean("dark", dark).apply();
            runOnUiThread(() -> setBars(dark));
        }

        /** 系统现在是不是深色；玩家没选过明暗时网页用它。 */
        @JavascriptInterface
        public boolean isNight() {
            return MainActivity.this.isNight();
        }

        /** 打开系统分享面板。image 是 Base64 的 JPEG。 */
        @JavascriptInterface
        public void shareImage(String image, String text) {
            try {
                Intent chooser = ShareProvider.share(MainActivity.this, Base64.decode(image, Base64.DEFAULT), text);
                runOnUiThread(() -> startActivity(chooser));
            } catch (IOException | RuntimeException error) {
                runOnUiThread(() -> Toast.makeText(MainActivity.this, R.string.share_failed, Toast.LENGTH_SHORT).show());
            }
        }

        /** 存进相册，返回是否成功；安卓 9 以下不支持。 */
        @JavascriptInterface
        public boolean saveImage(String image) {
            if (Build.VERSION.SDK_INT < 29) return false;
            try {
                ShareProvider.save(MainActivity.this, Base64.decode(image, Base64.DEFAULT));
                return true;
            } catch (IOException | RuntimeException error) {
                return false;
            }
        }

        @JavascriptInterface
        public void retry() {
            runOnUiThread(() -> web.loadUrl(home));
        }

        @JavascriptInterface
        public int versionCode() {
            return getResources().getInteger(R.integer.version_code);
        }

        @JavascriptInterface
        public void update() {
            runOnUiThread(updater::start);
        }
    }

    /** 网页里点选图时打开系统的文件选择界面。 */
    private final class Picker extends WebChromeClient {
        @Override
        public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
            picked(null);
            picking = callback;
            try {
                startActivityForResult(params.createIntent(), PICK_FILE);
            } catch (ActivityNotFoundException error) {
                picked(null);
            }
            return true;
        }
    }

    private final class Client extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (isHome(uri)) return false;
            String scheme = String.valueOf(uri.getScheme());
            if (scheme.equals("https") || scheme.equals("http")) {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, uri));
                } catch (ActivityNotFoundException ignored) {
                    // 手机上没有浏览器，什么也不做
                }
            }
            return true;
        }

        @Override
        public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
            if (request.isForMainFrame()) view.loadUrl(OFFLINE);
        }

        @Override
        public void onReceivedHttpError(WebView view, WebResourceRequest request, WebResourceResponse response) {
            if (request.isForMainFrame() && response.getStatusCode() >= 500) view.loadUrl(OFFLINE);
        }

        @Override
        public void onPageStarted(WebView view, String url, Bitmap icon) {
            if (OFFLINE.equals(url)) setBars(isNight());
        }

        @Override
        public void onPageFinished(WebView view, String url) {
            // 断网页不留在历史里
            if (!OFFLINE.equals(url)) view.clearHistory();
        }
    }
}
