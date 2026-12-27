package com.gymnix.workoutlogger;

import android.content.Intent;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import org.json.JSONException;
import org.json.JSONObject;

/** Passes the web app's data to the widget, and taps on the widget's button to the web app. */
@CapacitorPlugin(name = "HomeWidget")
public class HomeWidgetPlugin extends Plugin {

    @PluginMethod
    public void update(PluginCall call) {
        String data = call.getString("data", "");
        try {
            new JSONObject(data);
        } catch (JSONException e) {
            call.reject("Not valid widget data");
            return;
        }
        HomeWidget.save(getContext(), data);
        call.resolve();
    }

    @PluginMethod
    public void info(PluginCall call) {
        JSObject info = new JSObject();
        info.put("canAdd", HomeWidget.canAdd(getContext()));
        info.put("added", HomeWidget.isAdded(getContext()));
        call.resolve(info);
    }

    @PluginMethod
    public void add(PluginCall call) {
        if (HomeWidget.requestAdd(getContext())) call.resolve();
        else call.reject("The home screen can't add widgets for apps");
    }

    @Override
    protected void handleOnResume() {
        notifyListeners("resume", new JSObject());
    }

    /** Called for a cold start as well as when the app is already open. */
    @Override
    protected void handleOnNewIntent(Intent intent) {
        if (!HomeWidget.useTicket(getContext(), intent)) return;
        JSObject event = new JSObject();
        event.put("resume", intent.getBooleanExtra(HomeWidget.EXTRA_RESUME, false));
        // Kept until the web app has loaded its data and starts listening.
        notifyListeners("start", event, true);
    }
}
