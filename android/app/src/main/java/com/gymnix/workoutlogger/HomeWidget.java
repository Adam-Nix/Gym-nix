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
import android.graphics.Typeface;
import android.os.Build;
import android.os.Bundle;
import android.text.SpannableString;
import android.text.style.StyleSpan;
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
    private static final int TALL = 118;

    // Height in dp of the parts of widget_tall and widget_tall_narrow, a little rounded up.
    private static final int HEADER = 68; // with the space above and below everything
    private static final int BUTTON_BELOW = 44;
    private static final int BAR = 10;
    private static final int ROW = 25;
    private static final int FOOT = 26;
    private static final int FOOT_NARROW = 44;

    // The sizes made for Android 12 and newer: one more exercise fits in each. It takes 16 at most.
    private static final int[] HEIGHTS_WIDE = { 0, TWO_LINES, TALL, 143, 168, 193, 218, 243, 293, 343 };
    private static final int[] HEIGHTS_NARROW = { 0, TWO_LINES, TALL, 137, 162, 212 };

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
        int done;
        int total;
        int current; // the exercise the user is on
        JSONArray list = new JSONArray(); // exercises; stays empty after an update until the app is opened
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
                done = workout.optInt("done");
                total = workout.optInt("total");
                current = workout.optInt("now");
                if (workout.optJSONArray("list") != null) list = workout.optJSONArray("list");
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
            if (next.optJSONArray("list") != null) list = next.optJSONArray("list");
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
            for (int height : HEIGHTS_NARROW) bySize.put(new SizeF(0, height * text), views(context, content, 0, height));
            for (int height : HEIGHTS_WIDE) bySize.put(new SizeF(WIDE * text, height * text), views(context, content, WIDE, height));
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
        int layout = !tall ? R.layout.widget_row : wide ? R.layout.widget_tall : R.layout.widget_tall_narrow;
        RemoteViews views = new RemoteViews(context.getPackageName(), layout);
        String sub = wide ? content.sub : content.shortSub;
        if (tall) {
            // The title is short here: "Up next" is on the line below it.
            if (wide && content.button != null && !content.resume) sub = context.getString(R.string.widget_joined, content.shortSub, content.sub);
            fillTall(context, views, content, wide, height);
        } else {
            if (wide && content.button != null) sub = context.getString(R.string.widget_joined, sub, content.week);
            views.setViewVisibility(R.id.widget_sub, height >= TWO_LINES ? View.VISIBLE : View.GONE);
        }
        views.setTextViewText(R.id.widget_title, wide && !tall ? content.title : content.shortTitle);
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

    /** The exercises, as many as fit, and this week below them if there is room left. */
    private static void fillTall(Context context, RemoteViews views, Content content, boolean wide, float height) {
        float room = height - HEADER;
        if (!wide && content.button != null) room -= BUTTON_BELOW;
        views.setViewVisibility(R.id.widget_bar, content.resume ? View.VISIBLE : View.GONE);
        if (content.resume) {
            room -= BAR;
            views.setProgressBar(R.id.widget_bar, content.total, content.done, false);
        }

        int count = content.list.length();
        int lines = Math.max(0, (int) (room / ROW));
        int shown = Math.min(count, lines);
        // The last line says how many more there are, unless that leaves only one exercise.
        if (count > lines && lines > 2) shown--;
        // In a workout: from the exercise before the current one, so what is done scrolls away.
        int first = Math.max(0, Math.min(content.current - (shown > 1 ? 1 : 0), count - shown));
        int more = count - first - shown;
        if (more == 0 && shown < Math.min(count, lines)) {
            shown++;
            first--;
        }
        views.removeAllViews(R.id.widget_rows);
        for (int i = first; i < first + shown; i++) views.addView(R.id.widget_rows, exercise(context, content, i, wide));
        if (more > 0 && shown < lines) {
            RemoteViews line = new RemoteViews(context.getPackageName(), R.layout.widget_item);
            line.setViewVisibility(R.id.widget_item_tick, View.GONE);
            line.setTextViewText(R.id.widget_item_name, context.getString(R.string.widget_more, more));
            line.setTextColor(R.id.widget_item_name, context.getColor(R.color.widget_text_soft));
            line.setViewVisibility(R.id.widget_item_sets, View.GONE);
            line.setViewVisibility(R.id.widget_item_weight, View.GONE);
            views.addView(R.id.widget_rows, line);
        }

        boolean foot = !content.week.isEmpty() && count <= lines && room - count * ROW >= (wide ? FOOT : FOOT_NARROW);
        views.setViewVisibility(R.id.widget_foot, foot ? View.VISIBLE : View.GONE);
        views.setTextViewText(R.id.widget_week, wide ? content.weekLong : content.week);
        views.setTextViewText(R.id.widget_streak, content.streak);
    }

    private static RemoteViews exercise(Context context, Content content, int index, boolean wide) {
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_item);
        JSONObject item = content.list.optJSONObject(index);
        if (item == null) item = new JSONObject();
        CharSequence name = item.optString("name");
        boolean showSets = wide;
        String sets = item.optString("plan");
        String weight = item.optString("weight");
        if (content.resume) {
            int done = item.optInt("done");
            int total = item.optInt("sets");
            boolean finished = done >= total;
            boolean current = index == content.current && !finished;
            if (finished) sets = context.getString(R.string.widget_done);
            else if (current || done > 0) sets = context.getString(wide ? R.string.widget_sets : R.string.widget_sets_short, done, total);
            if (current) {
                SpannableString bold = new SpannableString(name);
                bold.setSpan(new StyleSpan(Typeface.BOLD), 0, name.length(), 0);
                name = bold;
                showSets = true;
                views.setTextColor(R.id.widget_item_sets, context.getColor(R.color.widget_green));
            }
            if (finished) views.setTextColor(R.id.widget_item_name, context.getColor(R.color.widget_text_soft));
            views.setImageViewResource(R.id.widget_item_tick, finished ? R.drawable.widget_tick_done : current ? R.drawable.widget_tick_now : R.drawable.widget_tick_todo);
        } else {
            views.setViewVisibility(R.id.widget_item_tick, View.GONE);
        }
        views.setTextViewText(R.id.widget_item_name, name);
        views.setTextViewText(R.id.widget_item_sets, sets);
        views.setTextViewText(R.id.widget_item_weight, weight);
        views.setViewVisibility(R.id.widget_item_sets, showSets ? View.VISIBLE : View.GONE);
        views.setViewVisibility(R.id.widget_item_weight, !wide || content.resume ? View.GONE : weight.isEmpty() ? View.INVISIBLE : View.VISIBLE);
        return views;
    }

    // ----- Adding it from the app -----

    static boolean canAdd(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        return Build.VERSION.SDK_INT >= 26 && manager != null && manager.isRequestPinAppWidgetSupported();
    }

    static boolean isAdded(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        return manager != null && manager.getAppWidgetIds(new ComponentName(context, HomeWidget.class)).length > 0;
    }

    /** Asks the home screen app to show its own box for adding the widget. False if it can't. */
    static boolean requestAdd(Context context) {
        return Build.VERSION.SDK_INT >= 26 && canAdd(context) && AppWidgetManager.getInstance(context).requestPinAppWidget(new ComponentName(context, HomeWidget.class), null, null);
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
