package com.gymnix.workoutlogger;

import android.os.Bundle;
import android.view.ActionMode;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(HomeWidgetPlugin.class); // must come before super.onCreate()
        super.onCreate(savedInstanceState);
        getBridge().getWebView().setHapticFeedbackEnabled(false);
    }

    @Override
    public void onActionModeStarted(ActionMode mode) {
        super.onActionModeStarted(mode);
        WebView wv = getBridge().getWebView();
        if (wv.getHitTestResult().getType() != WebView.HitTestResult.EDIT_TEXT_TYPE) {
            mode.finish();
        }
    }
}
