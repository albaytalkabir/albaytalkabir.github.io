package io.github.albaytalkabir.app
import android.Manifest
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import android.content.Context
import android.net.wifi.WifiManager
import androidx.activity.enableEdgeToEdge
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import android.webkit.WebView
import android.view.View
import android.view.ViewGroup
class MainActivity : TauriActivity() {
  inner class UpdateBridge {
    @android.webkit.JavascriptInterface
    fun downloadAndInstall(url: String) {
      try {
        val req = android.app.DownloadManager.Request(android.net.Uri.parse(url))
        req.setTitle("تحديث البيت الكبير")
        req.setNotificationVisibility(android.app.DownloadManager.Request.VISIBILITY_VISIBLE)
        req.setDestinationInExternalFilesDir(this@MainActivity, android.os.Environment.DIRECTORY_DOWNLOADS, "al-bayt-al-kabir-update.apk")
        val dm = getSystemService(Context.DOWNLOAD_SERVICE) as android.app.DownloadManager
        val id = dm.enqueue(req)
        Thread {
          var done = false
          while (!done) {
            val c = dm.query(android.app.DownloadManager.Query().setFilterById(id))
            if (c.moveToFirst()) {
              val status = c.getInt(c.getColumnIndexOrThrow(android.app.DownloadManager.COLUMN_STATUS))
              val total = c.getLong(c.getColumnIndexOrThrow(android.app.DownloadManager.COLUMN_TOTAL_SIZE_BYTES))
              val soFar = c.getLong(c.getColumnIndexOrThrow(android.app.DownloadManager.COLUMN_BYTES_DOWNLOADED_SO_FAR))
              val pct = if (total > 0) (soFar * 100 / total).toInt() else 0
              runOnUiThread {
                fun findWebView(view: View): WebView? {
                  if (view is WebView) return view
                  if (view is ViewGroup) for (i in 0 until view.childCount) {
                    val found = findWebView(view.getChildAt(i)); if (found != null) return found
                  }
                  return null
                }
                findWebView(window.decorView)?.evaluateJavascript("window.__updateProgress && window.__updateProgress(" + pct + ")", null)
              }
              if (status == android.app.DownloadManager.STATUS_SUCCESSFUL) {
                done = true
                val file = java.io.File(getExternalFilesDir(android.os.Environment.DIRECTORY_DOWNLOADS), "al-bayt-al-kabir-update.apk")
                val uri = androidx.core.content.FileProvider.getUriForFile(this@MainActivity, packageName + ".fileprovider", file)
                val intent = android.content.Intent(android.content.Intent.ACTION_VIEW)
                intent.setDataAndType(uri, "application/vnd.android.package-archive")
                intent.addFlags(android.content.Intent.FLAG_GRANT_READ_URI_PERMISSION or android.content.Intent.FLAG_ACTIVITY_NEW_TASK)
                startActivity(intent)
              } else if (status == android.app.DownloadManager.STATUS_FAILED) {
                done = true
              }
            }
            c.close()
            Thread.sleep(500)
          }
        }.start()
      } catch (e: Exception) {}
    }
  }

  override fun onCreate(savedInstanceState: Bundle?) {
    enableEdgeToEdge()
    try {
      val wifi = applicationContext.getSystemService(Context.WIFI_SERVICE) as WifiManager
      val lock = wifi.createMulticastLock("albaytalkabir-miriya")
      lock.setReferenceCounted(false)
      lock.acquire()
    } catch (e: Exception) {}
    super.onCreate(savedInstanceState)
    window.decorView.postDelayed({
      fun findWebView(view: View): WebView? {
        if (view is WebView) return view
        if (view is ViewGroup) for (i in 0 until view.childCount) {
          val found = findWebView(view.getChildAt(i)); if (found != null) return found
        }
        return null
      }
      findWebView(window.decorView)?.addJavascriptInterface(UpdateBridge(), "AndroidUpdate")
    }, 1500)
    ViewCompat.setOnApplyWindowInsetsListener(window.decorView) { v, insets ->
      val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
      val density = resources.displayMetrics.density
      val topDp = (bars.top / density).toInt()
      window.decorView.post {
        fun findWebView(view: View): WebView? {
          if (view is WebView) return view
          if (view is ViewGroup) {
            for (i in 0 until view.childCount) {
              val found = findWebView(view.getChildAt(i))
              if (found != null) return found
            }
          }
          return null
        }
        findWebView(window.decorView)?.evaluateJavascript(
          "document.documentElement.style.setProperty('--sat','" + topDp + "px')", null)
      }
      insets
    }
    val perms = mutableListOf(Manifest.permission.CAMERA, Manifest.permission.RECORD_AUDIO)
    if (Build.VERSION.SDK_INT >= 33) perms.add(Manifest.permission.POST_NOTIFICATIONS)
    val missing = perms.filter { ContextCompat.checkSelfPermission(this, it) != PackageManager.PERMISSION_GRANTED }
    if (missing.isNotEmpty()) ActivityCompat.requestPermissions(this, missing.toTypedArray(), 1001)
  }
}
