package com.gymnix.workoutlogger;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.res.Resources;
import android.os.Build;
import android.os.Bundle;
import android.util.SizeF;
import android.view.View;
import android.widget.RemoteViews;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Home screen widget: the next workout (or the one that is running) and this week's count.
 * It only shows what the web app last handed over, kept in the app's private storage.
 */
public class HomeWidget extends AppWidgetProvider {

    static final String EXTRA_RESUME = "resume";
    private static final String EXTRA_TICKET = "ticket";
    private static final String ACTION_REFRESH = "com.gymnix.workoutlogger.WIDGET_REFRESH";
    private static final String KEY_DATA = "data";
    private static final String KEY_TICKET = "ticket";

    // Smallest widget size in dp for each layout.
    private static final int WIDE = 250;
    private static final int TWO_LINES = 56;
    private static final int TALL = 116;

    // ----- Data -----

    private static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences("home_widget", Context.MODE_PRIVATE);
    }

    static void save(Context context, String data) {
        prefs(context).edit().putString(KEY_DATA, data).apply();
        refresh(context);
    }

    /** What to show right now. Dates and the end time are checked here, as the app may not have been opened for days. */
    static class Content {

        String title;
        String shortTitle; // for a narrow widget
        String sub;
        String shortSub;
        String week = "";
        String weekLong = "";
        String streak = "";
        String button; // null: no button
        String buttonLabel;
        boolean resume;
        long changesAt; // when the content is out of date

        Content(Context context, long now) {
            Resources res = context.getResources();
            JSONObject data;
            try {
                data = new JSONObject(prefs(context).getString(KEY_DATA, ""));
            } catch (JSONException e) {
                // Added to the home screen before the app was opened.
                title = shortTitle = res.getString(R.string.app_name);
                sub = shortSub = res.getString(R.string.widget_open_first);
                return;
            }

            JSONArray days = data.optJSONArray("days");
            String weekStart = dayKey(now, -6);
            String yesterday = dayKey(now, -1);
            int inWeek = 0;
            String lastDay = "";
            for (int i = 0; days != null && i < days.length(); i++) {
                String day = days.optString(i);
                if (day.compareTo(weekStart) >= 0) inWeek++;
                if (day.compareTo(lastDay) > 0) lastDay = day;
            }
            week = res.getString(R.string.widget_week, inWeek);
            weekLong = res.getQuantityString(R.plurals.widget_week_long, inWeek, inWeek);
            int streakDays = data.optInt("streak");
            if (streakDays > 1 && lastDay.compareTo(yesterday) >= 0) {
                streak = res.getString(R.string.widget_streak, streakDays);
            }
            if (inWeek > 0) changesAt = midnightAfter(now);

            JSONObject workout = data.optJSONObject("workout");
            if (workout != null && workout.optLong("until") > now) {
                title = shortTitle = workout.optString("title");
                sub = shortSub = res.getString(R.string.widget_sets, workout.optInt("done"), workout.optInt("total"));
                button = res.getString(R.string.widget_resume);
                buttonLabel = res.getString(R.string.widget_resume_label, title);
                resume = true;
                long until = workout.optLong("until");
                changesAt = changesAt == 0 ? until : Math.min(changesAt, until);
                return;
            }

            JSONObject next = data.optJSONObject("next");
            if (next == null) {
                title = shortTitle = res.getString(R.string.widget_no_plan);
                sub = shortSub = res.getString(R.string.widget_no_plan_sub);
                return;
            }
            shortTitle = next.optString("title");
            title = res.getString(R.string.widget_next, shortTitle);
            int exercises = next.optInt("exercises");
            sub = res.getQuantityString(R.plurals.widget_exercises, exercises, exercises);
            shortSub = res.getString(R.string.widget_next_short);
            button = res.getString(R.string.widget_start);
            buttonLabel = res.getString(R.string.widget_start_label, shortTitle);
        }
    }

    /** A local date as 2026-01-31, the way the web app writes it, so dates compare as text. */
    private static String dayKey(long now, int addDays) {
        Calendar day = Calendar.getInstance();
        day.setTimeInMillis(now);
        day.add(Calendar.DAY_OF_YEAR, addDays);
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(day.getTime());
    }

    private static long midnightAfter(long now) {
        Calendar day = Calendar.getInstance();
        day.setTimeInMillis(now);
        day.add(Calendar.DAY_OF_YEAR, 1);
        day.set(Calendar.HOUR_OF_DAY, 0);
        day.set(Calendar.MINUTE, 0);
        day.set(Calendar.SECOND, 0);
        day.set(Calendar.MILLISECOND, 0);
        return day.getTimeInMillis();
    }

    // ----- Taps -----

    /** The same intent as the launcher icon, so there is only ever one copy of the app open. */
    private static Intent openApp(Context context) {
        return new Intent(Intent.ACTION_MAIN)
            .addCategory(Intent.CATEGORY_LAUNCHER)
            .setComponent(new ComponentName(context, MainActivity.class))
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
    }

    private static PendingIntent openIntent(Context context) {
        return PendingIntent.getActivity(context, 0, openApp(context), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static PendingIntent startIntent(Context context, boolean resume) {
        String ticket = prefs(context).getString(KEY_TICKET, null);
        if (ticket == null) {
            ticket = UUID.randomUUID().toString();
            prefs(context).edit().putString(KEY_TICKET, ticket).apply();
        }
        Intent intent = openApp(context)
            .addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP)
            .putExtra(EXTRA_TICKET, ticket)
            .putExtra(EXTRA_RESUME, resume);
        return PendingIntent.getActivity(context, 1, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /**
     * True once for a tap on the widget's button. The ticket is a random secret that works one
     * time: Android sends the same intent again after a rotation or from recents, and other
     * apps can also open MainActivity, but neither may start a workout.
     */
    static boolean useTicket(Context context, Intent intent) {
        String ticket = intent == null ? null : intent.getStringExtra(EXTRA_TICKET);
        if (ticket == null || !ticket.equals(prefs(context).getString(KEY_TICKET, null))) return false;
        prefs(context).edit().remove(KEY_TICKET).commit();
        refresh(context); // puts a new ticket on the button
        return true;
    }

    // ----- Drawing -----

    static void refresh(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        if (manager == null) return; // a device without widgets
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, HomeWidget.class));
        if (ids.length > 0) draw(context, manager, ids);
    }

    private static void draw(Context context, AppWidgetManager manager, int[] ids) {
        long now = System.currentTimeMillis();
        Content content = new Content(context, now);
        for (int id : ids) manager.updateAppWidget(id, views(context, content, manager.getAppWidgetOptions(id)));

        // One alarm for when the text goes out of date. It doesn't wake the phone.
        AlarmManager alarms = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (content.changesAt > 0) alarms.setWindow(AlarmManager.RTC, content.changesAt + 1000, 10 * 60_000L, refreshIntent(context));
        else alarms.cancel(refreshIntent(context));
    }

    private static PendingIntent refreshIntent(Context context) {
        Intent intent = new Intent(context, HomeWidget.class).setAction(ACTION_REFRESH);
        return PendingIntent.getBroadcast(context, 0, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static RemoteViews views(Context context, Content content, Bundle size) {
        // Large text, as set in Android, needs a larger widget for the same lines.
        float text = Math.max(1f, context.getResources().getConfiguration().fontScale);
        if (Build.VERSION.SDK_INT >= 31) {
            // Android picks the largest one that fits.
            Map<SizeF, RemoteViews> bySize = new LinkedHashMap<>();
            for (int width : new int[] { 0, WIDE }) {
                for (int height : new int[] { 0, TWO_LINES, TALL }) {
                    bySize.put(new SizeF(width * text, height * text), views(context, content, width, height));
                }
            }
            return new RemoteViews(bySize);
        }
        // Older Android gives the size for each way of holding the phone.
        int narrow = size.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, WIDE);
        int wide = size.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH, WIDE);
        int low = size.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, TWO_LINES);
        int high = size.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, TWO_LINES);
        return new RemoteViews(views(context, content, wide / text, low / text), views(context, content, narrow / text, high / text));
    }

    private static RemoteViews views(Context context, Content content, float width, float height) {
        boolean tall = height >= TALL;
        boolean wide = width >= WIDE;
        RemoteViews views = new RemoteViews(context.getPackageName(), tall ? R.layout.widget_tall : R.layout.widget_row);
        boolean twoLines = height >= TWO_LINES;
        boolean shortText = !wide && !tall;
        views.setTextViewText(R.id.widget_title, shortText ? content.shortTitle : content.title);
        String sub = shortText ? content.shortSub : content.sub;
        if (tall) {
            views.setTextViewText(R.id.widget_week, wide ? content.weekLong : content.week);
            views.setTextViewText(R.id.widget_streak, content.streak);
            views.setViewVisibility(R.id.widget_week, content.week.isEmpty() ? View.GONE : View.VISIBLE);
            views.setViewVisibility(R.id.widget_streak, content.streak.isEmpty() ? View.GONE : View.VISIBLE);
        } else {
            if (wide && content.button != null) sub = context.getString(R.string.widget_joined, sub, content.week);
            views.setViewVisibility(R.id.widget_sub, twoLines ? View.VISIBLE : View.GONE);
        }
        views.setTextViewText(R.id.widget_sub, sub);

        views.setContentDescription(android.R.id.background, context.getString(R.string.widget_label, content.title, content.sub, content.weekLong));
        views.setOnClickPendingIntent(android.R.id.background, openIntent(context));
        if (content.button == null) {
            views.setViewVisibility(R.id.widget_button, View.GONE);
        } else {
            views.setViewVisibility(R.id.widget_button, View.VISIBLE);
            views.setTextViewText(R.id.widget_button_text, content.button);
            views.setContentDescription(R.id.widget_button, content.buttonLabel);
            views.setOnClickPendingIntent(R.id.widget_button, startIntent(context, content.resume));
        }
        return views;
    }

    // ----- Events from Android -----

    @Override
    public void onReceive(Context context, Intent intent) {
        String action = intent.getAction();
        if (ACTION_REFRESH.equals(action) || Intent.ACTION_TIME_CHANGED.equals(action) || Intent.ACTION_TIMEZONE_CHANGED.equals(action)) {
            refresh(context);
        } else {
            super.onReceive(context, intent);
        }
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        draw(context, manager, ids);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context context, AppWidgetManager manager, int id, Bundle size) {
        // From Android 12 on, every size was already handed over.
        if (Build.VERSION.SDK_INT < 31) draw(context, manager, new int[] { id });
    }

    @Override
    public void onDisabled(Context context) {
        ((AlarmManager) context.getSystemService(Context.ALARM_SERVICE)).cancel(refreshIntent(context));
    }
}
