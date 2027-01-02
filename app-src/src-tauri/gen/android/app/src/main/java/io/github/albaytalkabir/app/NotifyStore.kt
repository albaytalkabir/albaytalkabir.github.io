package io.github.albaytalkabir.app

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import java.security.SecureRandom

// تنبيه التطبيق المقفول في نسخة APK: Web Push ما بيشتغل في WebView،
// فالجهاز عندو توكن عشوائي (بيتولد هنا وبيفضل في تخزين التطبيق الخاص)
// وخدمة أمامية بتسأل خادم التوصيل بـ long-poll. الرد علم عام بس،
// والإشعار بيتعمل هنا بنص ثابت: لا اسم مرسل ولا نص رسالة.
object NotifyStore {
  const val PREFS = "bayt_notify"
  const val CHANNEL_MESSAGES = "bayt_messages"
  const val CHANNEL_SERVICE = "bayt_service"
  const val SERVICE_NOTIFICATION_ID = 2001
  const val MESSAGE_NOTIFICATION_ID = 2002
  const val POLL_URL =
    "https://al-bayt-al-kabir-signal.fayzy856.workers.dev/push/native-poll"

  private fun prefs(ctx: Context) =
    ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

  // التوكن بيتولد مرة واحدة وبيفضل ثابت لحد إيقاف الإشعارات (stop بيمسحو).
  fun token(ctx: Context): String {
    val p = prefs(ctx)
    p.getString("token", null)?.let { if (it.length == 64) return it }
    val bytes = ByteArray(32)
    SecureRandom().nextBytes(bytes)
    val token = bytes.joinToString("") { "%02x".format(it.toInt() and 0xff) }
    p.edit().putString("token", token).apply()
    return token
  }

  fun enabled(ctx: Context): Boolean = prefs(ctx).getBoolean("enabled", false)

  fun permissionGranted(ctx: Context): Boolean =
    Build.VERSION.SDK_INT < 33 ||
      ContextCompat.checkSelfPermission(
        ctx, android.Manifest.permission.POST_NOTIFICATIONS
      ) == PackageManager.PERMISSION_GRANTED

  fun start(ctx: Context): Boolean {
    prefs(ctx).edit().putBoolean("enabled", true).apply()
    token(ctx)
    return try {
      ContextCompat.startForegroundService(
        ctx, Intent(ctx, NotifyService::class.java)
      )
      true
    } catch (e: Exception) {
      // بدء خدمة أمامية من الخلفية ممكن يترفض في حالات نادرة؛
      // الإعداد بيضل مفعّل وبيشتغل مع فتح التطبيق أو إعادة التشغيل.
      false
    }
  }

  fun stop(ctx: Context) {
    // مسح التوكن مع الإيقاف: تفعيل جديد بعدين بيبدأ بتوكن جديد تماماً.
    prefs(ctx).edit().putBoolean("enabled", false).remove("token").apply()
    try {
      ctx.stopService(Intent(ctx, NotifyService::class.java))
    } catch (e: Exception) {}
    val nm = ctx.getSystemService(NotificationManager::class.java)
    nm?.cancel(MESSAGE_NOTIFICATION_ID)
  }

  private fun openAppIntent(ctx: Context): PendingIntent {
    val intent = Intent(ctx, MainActivity::class.java).apply {
      flags = Intent.FLAG_ACTIVITY_NEW_TASK or
        Intent.FLAG_ACTIVITY_CLEAR_TOP or Intent.FLAG_ACTIVITY_SINGLE_TOP
    }
    return PendingIntent.getActivity(
      ctx, 0, intent,
      PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
    )
  }

  fun ensureChannels(ctx: Context) {
    if (Build.VERSION.SDK_INT < 26) return
    val nm = ctx.getSystemService(NotificationManager::class.java) ?: return
    nm.createNotificationChannel(
      NotificationChannel(
        CHANNEL_MESSAGES, "الرسائل", NotificationManager.IMPORTANCE_HIGH
      ).apply { description = "تنبيه عام لو جاتك رسالة والتطبيق مقفول" }
    )
    nm.createNotificationChannel(
      NotificationChannel(
        CHANNEL_SERVICE, "الإشعارات", NotificationManager.IMPORTANCE_LOW
      ).apply { description = "بيخلي تنبيهات الرسائل توصلك والتطبيق مقفول" }
    )
  }

  // إشعار الخدمة الأمامية الدائم (شرط أندرويد): هادي وبدون صوت.
  fun serviceNotification(ctx: Context): Notification {
    ensureChannels(ctx)
    return NotificationCompat.Builder(ctx, CHANNEL_SERVICE)
      .setSmallIcon(R.mipmap.ic_launcher)
      .setContentTitle("البيت الكبير")
      .setContentText("الإشعارات شغالة")
      .setContentIntent(openAppIntent(ctx))
      .setOngoing(true)
      .setShowWhen(false)
      .setPriority(NotificationCompat.PRIORITY_LOW)
      .build()
  }

  // التنبيه العام الثابت — نفس النص دايماً، بدون أي بيانات عن الرسالة.
  fun showGeneric(ctx: Context) {
    ensureChannels(ctx)
    val notification = NotificationCompat.Builder(ctx, CHANNEL_MESSAGES)
      .setSmallIcon(R.mipmap.ic_launcher)
      .setContentTitle("البيت الكبير")
      .setContentText("في زول رسل ليك رسالة تعال التطبيق")
      .setContentIntent(openAppIntent(ctx))
      .setAutoCancel(true)
      .setPriority(NotificationCompat.PRIORITY_HIGH)
      .setCategory(NotificationCompat.CATEGORY_MESSAGE)
      .build()
    val nm = ctx.getSystemService(NotificationManager::class.java)
    try {
      nm?.notify(MESSAGE_NOTIFICATION_ID, notification)
    } catch (e: SecurityException) {}
  }
}
