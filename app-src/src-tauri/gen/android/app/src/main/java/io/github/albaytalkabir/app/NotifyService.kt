package io.github.albaytalkabir.app

import android.app.Service
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.IBinder
import androidx.core.app.ServiceCompat
import java.net.HttpURLConnection
import java.net.URL
import org.json.JSONObject

// خدمة أمامية خفيفة: long-poll واحد (25 ثانية) لخادم التوصيل بالتوكن،
// ولو رجع pending بتعرض التنبيه العام الثابت محلياً. ما في أي محتوى
// بيعدي هنا — لا مرسل ولا نص — فالخدمة ما بتعرف أكتر من "في رسالة".
class NotifyService : Service() {
  @Volatile private var running = false
  private var thread: Thread? = null

  override fun onBind(intent: Intent?): IBinder? = null

  override fun onCreate() {
    super.onCreate()
    val type =
      if (Build.VERSION.SDK_INT >= 29) ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC
      else 0
    ServiceCompat.startForeground(
      this, NotifyStore.SERVICE_NOTIFICATION_ID,
      NotifyStore.serviceNotification(this), type
    )
  }

  override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
    if (!NotifyStore.enabled(this)) {
      stopSelf()
      return START_NOT_STICKY
    }
    if (!running) {
      running = true
      thread = Thread { loop() }.apply {
        isDaemon = true
        name = "bayt-notify-poll"
        start()
      }
    }
    return START_STICKY
  }

  // أندرويد 15 بيحدد خدمة dataSync بوقت تراكمي؛ لما يخلص بنوقف بنضافة
  // وفتح التطبيق (أو إعادة تشغيل التلفون) بيشغّلها من جديد.
  override fun onTimeout(startId: Int, fgsType: Int) {
    running = false
    stopSelf()
  }

  override fun onDestroy() {
    running = false
    thread?.interrupt()
    super.onDestroy()
  }

  private fun loop() {
    var backoffMs = 5_000L
    while (running && NotifyStore.enabled(this)) {
      // بدون إذن إشعارات ما بنسأل الخادم، عشان العلم المعلّق ما يضيع:
      // بيضل محفوظ عند الخادم لحد ما الإذن يتسمح (أو يعدي يوم).
      if (!NotifyStore.permissionGranted(this)) {
        if (!sleep(60_000L)) return
        continue
      }
      val token = NotifyStore.token(this)
      var conn: HttpURLConnection? = null
      try {
        conn = (URL(NotifyStore.POLL_URL).openConnection() as HttpURLConnection).apply {
          requestMethod = "POST"
          connectTimeout = 10_000
          readTimeout = 40_000 // أطول من انتظار الخادم (25 ثانية)
          doOutput = true
          setRequestProperty("Content-Type", "application/json")
        }
        val body = JSONObject().put("token", token).put("wait", 25).toString()
        conn.outputStream.use { it.write(body.toByteArray(Charsets.UTF_8)) }
        when (conn.responseCode) {
          200 -> {
            val text = conn.inputStream.bufferedReader().use { it.readText() }
            backoffMs = 5_000L
            if (JSONObject(text).optBoolean("pending", false)) {
              NotifyStore.showGeneric(this)
            }
            // الرد وصل بعد انتظار الخادم، فالسؤال البعده بيبدأ طوالي.
          }
          403 -> {
            // التسجيل ما معروف عند الخادم (اتوقف أو انتهى): انتظار طويل
            // لحد ما التطبيق يتفتح ويجدّد التسجيل الموقّع.
            if (!sleep(300_000L)) return
          }
          429 -> if (!sleep(60_000L)) return
          else -> {
            if (!sleep(backoffMs)) return
            backoffMs = minOf(backoffMs * 2, 60_000L)
          }
        }
      } catch (e: InterruptedException) {
        return
      } catch (e: Exception) {
        // شبكة ضعيفة أو مقطوعة: تراجع تدريجي لحد دقيقة، بدون إزعاج.
        if (!sleep(backoffMs)) return
        backoffMs = minOf(backoffMs * 2, 60_000L)
      } finally {
        conn?.disconnect()
      }
    }
  }

  private fun sleep(ms: Long): Boolean =
    try {
      Thread.sleep(ms)
      running
    } catch (e: InterruptedException) {
      false
    }
}
