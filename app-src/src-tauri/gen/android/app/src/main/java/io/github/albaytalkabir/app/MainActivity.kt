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
  private var bridgesReloaded = false
  inner class IconBridge {
    @android.webkit.JavascriptInterface
    fun setIcon(key: String) {
      val keys = listOf("quttiyaFlag","quttiyaShadow","quttiyaNight","quttiyaIvory","quttiyaLight","quttiyaDark","quttiyaGold","quttiyaPetroleum","flagSudan","flagPalestine","flagJordan","flagUAE","flagKuwait","flagQatar","flagBahrain","flagYemen","flagLibya","flagMorocco","flagAlgeria","flagTunisia","flagLebanon","flagMauritania","flagSomalia","ballRed","ballBlue","ballWhite","ballGreen","ballBlackWhite","ballSky","bubbleGreen","bubbleEmerald","bubbleBlue","bubbleGold","bubbleDark")
      if (key !in keys) return
      val pm = packageManager
      for (k in keys) {
        val comp = android.content.ComponentName(packageName, packageName + ".Icon" + k)
        pm.setComponentEnabledSetting(comp,
          if (k == key) android.content.pm.PackageManager.COMPONENT_ENABLED_STATE_ENABLED
          else android.content.pm.PackageManager.COMPONENT_ENABLED_STATE_DISABLED,
          android.content.pm.PackageManager.DONT_KILL_APP)
      }
    }
  }

  inner class BioBridge {
    private fun keyStoreKey(): javax.crypto.SecretKey {
      val ks = java.security.KeyStore.getInstance("AndroidKeyStore"); ks.load(null)
      (ks.getEntry("bayt_bio", null) as? java.security.KeyStore.SecretKeyEntry)?.let { return it.secretKey }
      val gen = javax.crypto.KeyGenerator.getInstance(android.security.keystore.KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore")
      val spec = android.security.keystore.KeyGenParameterSpec.Builder("bayt_bio",
        android.security.keystore.KeyProperties.PURPOSE_ENCRYPT or android.security.keystore.KeyProperties.PURPOSE_DECRYPT)
        .setBlockModes(android.security.keystore.KeyProperties.BLOCK_MODE_GCM)
        .setEncryptionPaddings(android.security.keystore.KeyProperties.ENCRYPTION_PADDING_NONE)
        .setUserAuthenticationRequired(true)
        .setInvalidatedByBiometricEnrollment(true)
        .build()
      gen.init(spec); return gen.generateKey()
    }
    private fun webView(): WebView? {
      fun find(view: View): WebView? {
        if (view is WebView) return view
        if (view is ViewGroup) for (i in 0 until view.childCount) {
          val found = find(view.getChildAt(i)); if (found != null) return found
        }
        return null
      }
      return find(window.decorView)
    }
    @android.webkit.JavascriptInterface
    fun status(): Int {
      if (Build.VERSION.SDK_INT < 28) return 12
      val bm = getSystemService(android.hardware.biometrics.BiometricManager::class.java) ?: return 12
      return bm.canAuthenticate(android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_STRONG)
    }
    @android.webkit.JavascriptInterface
    fun isAvailable(): Boolean = status() ==
      android.hardware.biometrics.BiometricManager.BIOMETRIC_SUCCESS
    private fun deleteKey() {
      try { val ks = java.security.KeyStore.getInstance("AndroidKeyStore"); ks.load(null); ks.deleteEntry("bayt_bio") } catch (e: Exception) {}
    }
    private fun prompt(cipher: javax.crypto.Cipher, onOk: (javax.crypto.Cipher) -> Unit, onFail: () -> Unit) {
      if (Build.VERSION.SDK_INT < 28) { onFail(); return }
      val executor = java.util.concurrent.Executors.newSingleThreadExecutor()
      val prompt = android.hardware.biometrics.BiometricPrompt.Builder(this@MainActivity)
        .setTitle("البيت الكبير").setSubtitle("أكّد بصمتك")
        .setNegativeButton("إلغاء", executor) { _, _ -> runOnUiThread { onFail() } }
        .build()
      prompt.authenticate(android.hardware.biometrics.BiometricPrompt.CryptoObject(cipher),
        android.os.CancellationSignal(), executor,
        object : android.hardware.biometrics.BiometricPrompt.AuthenticationCallback() {
          override fun onAuthenticationSucceeded(result: android.hardware.biometrics.BiometricPrompt.AuthenticationResult) {
            runOnUiThread { val c = result.cryptoObject?.cipher; if (c != null) onOk(c) else onFail() }
          }
          override fun onAuthenticationError(errorCode: Int, errString: CharSequence) {
            runOnUiThread { onFail() }
          }
        })
    }
    @android.webkit.JavascriptInterface
    fun enroll(rawKeyB64: String) {
      runOnUiThread {
        try {
          val cipher = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding")
          try { cipher.init(javax.crypto.Cipher.ENCRYPT_MODE, keyStoreKey()) }
          catch (e: android.security.keystore.KeyPermanentlyInvalidatedException) {
            deleteKey(); cipher.init(javax.crypto.Cipher.ENCRYPT_MODE, keyStoreKey())
          }
          prompt(cipher, { c ->
            val wrapped = c.doFinal(android.util.Base64.decode(rawKeyB64, android.util.Base64.DEFAULT))
            val iv = android.util.Base64.encodeToString(c.iv, android.util.Base64.NO_WRAP)
            val w = android.util.Base64.encodeToString(wrapped, android.util.Base64.NO_WRAP)
            webView()?.evaluateJavascript("window.__bioEnrollResult && window.__bioEnrollResult(JSON.stringify({iv:'" + iv + "',wrapped:'" + w + "'}))", null)
          }, {
            webView()?.evaluateJavascript("window.__bioEnrollResult && window.__bioEnrollResult('null')", null)
          })
        } catch (e: Exception) {
          webView()?.evaluateJavascript("window.__bioEnrollResult && window.__bioEnrollResult('null')", null)
        }
      }
    }
    @android.webkit.JavascriptInterface
    fun unlock(ivB64: String, wrappedB64: String) {
      runOnUiThread {
        try {
          val cipher = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding")
          val iv = android.util.Base64.decode(ivB64, android.util.Base64.DEFAULT)
          cipher.init(javax.crypto.Cipher.DECRYPT_MODE, keyStoreKey(),
            javax.crypto.spec.GCMParameterSpec(128, iv))
          prompt(cipher, { c ->
            val raw = c.doFinal(android.util.Base64.decode(wrappedB64, android.util.Base64.DEFAULT))
            val b64 = android.util.Base64.encodeToString(raw, android.util.Base64.NO_WRAP)
            webView()?.evaluateJavascript("window.__bioUnlockResult && window.__bioUnlockResult('" + b64 + "')", null)
          }, {
            webView()?.evaluateJavascript("window.__bioUnlockResult && window.__bioUnlockResult(null)", null)
          })
        } catch (e: android.security.keystore.KeyPermanentlyInvalidatedException) {
          deleteKey()
          webView()?.evaluateJavascript("window.__bioUnlockResult && window.__bioUnlockResult('invalidated')", null)
        } catch (e: Exception) {
          webView()?.evaluateJavascript("window.__bioUnlockResult && window.__bioUnlockResult(null)", null)
        }
      }
    }
  }

  inner class AppBridge {
    @android.webkit.JavascriptInterface
    fun exit() { runOnUiThread { finish() } }
  }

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
    onBackPressedDispatcher.addCallback(this, object : androidx.activity.OnBackPressedCallback(true) {
      override fun handleOnBackPressed() {
        fun findWebView(view: View): WebView? {
          if (view is WebView) return view
          if (view is ViewGroup) for (i in 0 until view.childCount) {
            val found = findWebView(view.getChildAt(i)); if (found != null) return found
          }
          return null
        }
        val wv = findWebView(window.decorView)
        if (wv != null && wv.canGoBack()) wv.goBack()
        else wv?.evaluateJavascript("history.back()", null)
      }
    })
    fun injectBridges() {
      fun findWebView(view: View): WebView? {
        if (view is WebView) return view
        if (view is ViewGroup) for (i in 0 until view.childCount) {
          val found = findWebView(view.getChildAt(i)); if (found != null) return found
        }
        return null
      }
      val wv = findWebView(window.decorView) ?: return
      wv.addJavascriptInterface(AppBridge(), "AndroidApp")
      wv.addJavascriptInterface(UpdateBridge(), "AndroidUpdate")
      wv.addJavascriptInterface(BioBridge(), "AndroidBio")
      wv.addJavascriptInterface(IconBridge(), "AndroidIcon")
      // addJavascriptInterface بعد تحميل الصفحة ما بيظهر للجافاسكربت إلا بعد إعادة تحميل:
      // ده كان سبب عدم تفعيل البصمة في 1.0.1 رغم وجود الجسر في الـAPK.
      if (!bridgesReloaded) {
        bridgesReloaded = true
        if (wv.url != null) { wv.reload(); return }
      }
      wv.evaluateJavascript("window.renderBioState && window.renderBioState()", null)
    }
    window.decorView.post { injectBridges() }
    for (delay in listOf(500L, 1500L, 3000L)) window.decorView.postDelayed({ injectBridges() }, delay)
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
