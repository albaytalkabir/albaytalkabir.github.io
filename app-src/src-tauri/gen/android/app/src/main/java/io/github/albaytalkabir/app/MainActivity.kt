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
    // أكواد BiometricManager.canAuthenticate الرسمية:
    // 0 نجاح، 1 العتاد غير متاح مؤقتاً، 11 ما في بصمة/قفل مسجل،
    // 12 ما في عتاد مناسب، 15 محتاج تحديث أمان، -2 غير مدعوم.
    // مهم: بصمة WEAK (Class 2) ما بتقدر تفتح مفتاح Keystore مربوط
    // بمصادقة لكل استخدام (CryptoObject لازم STRONG أو قفل شاشة من
    // أندرويد 11). عشان كده المستويات:
    //  strong/device = مفتاح مربوط بالمصادقة لكل استخدام (الأقوى)
    //  weak = مطالبة بصمة ضعيفة/قفل شاشة تفتح مفتاح Keystore غير
    //         قابل للتصدير ومقيد بجهاز مفتوح (event-bound، أضعف)
    private val aliasRe = Regex("^bayt_bio(_(strong|weak|device)_[0-9]{10,})?$")

    private fun bm(): android.hardware.biometrics.BiometricManager? =
      if (Build.VERSION.SDK_INT >= 29) getSystemService(android.hardware.biometrics.BiometricManager::class.java) else null

    private fun canAuth(authenticators: Int): Int {
      if (Build.VERSION.SDK_INT < 28) return -2
      if (Build.VERSION.SDK_INT >= 30) {
        val m = bm() ?: return 1
        return try { m.canAuthenticate(authenticators) } catch (e: Exception) { 1 }
      }
      // أندرويد 9/10: canAuthenticate(int) لسه ما موجودة (جات في 11)،
      // ونداءها هنا كان حيوقع التطبيق. بنقدّر من العتاد وقفل الشاشة.
      val km = getSystemService(android.app.KeyguardManager::class.java)
      val secure = km?.isDeviceSecure == true
      val pm = packageManager
      val hasBio = pm.hasSystemFeature(PackageManager.FEATURE_FINGERPRINT) ||
        pm.hasSystemFeature("android.hardware.biometrics.face") ||
        pm.hasSystemFeature("android.hardware.biometrics.iris")
      val weak = android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_WEAK
      val strong = android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_STRONG
      val device = android.hardware.biometrics.BiometricManager.Authenticators.DEVICE_CREDENTIAL
      return when (authenticators) {
        device -> if (secure) 0 else 11
        weak, strong, weak or device, strong or device -> {
          if (Build.VERSION.SDK_INT >= 29) {
            // canAuthenticate() بدون وسيط بترجع حالة البصمة القوية
            val st = try { bm()?.canAuthenticate() ?: 1 } catch (e: Exception) { 1 }
            if (authenticators == weak || authenticators == (weak or device)) {
              // الضعيفة ممكن تكون مسجلة حتى لو القوية ما مسجلة؛
              // ما عندنا فحص منفصل هنا، فنقبل لو في عتاد وقفل شاشة.
              if (st == 0) 0 else if (hasBio && secure) 0 else st
            } else st
          } else {
            if (!hasBio) 12 else if (!secure) 11 else 0
          }
        }
        else -> -2
      }
    }

    // strong -> weak -> device، لكن لو في عتاد بصمة وما في بصمة مسجلة
    // (11) ما بنخفيها بقفل الشاشة: المستخدم داير بصمته، بنوديه الإعدادات.
    private fun tierAndCode(): Pair<String, Int> {
      val strong = canAuth(android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_STRONG)
      if (strong == 0) return "strong" to 0
      val weak = canAuth(android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_WEAK)
      if (weak == 0) return "weak" to 0
      if (strong == 11 || weak == 11) return "none" to 11
      val device = canAuth(android.hardware.biometrics.BiometricManager.Authenticators.DEVICE_CREDENTIAL)
      if (device == 0 && Build.VERSION.SDK_INT >= 30) return "device" to 0
      val code = when {
        strong == 15 || weak == 15 -> 15
        strong == 1 || weak == 1 -> 1
        device == 11 -> 11
        strong == -2 || weak == -2 -> -2
        else -> 12
      }
      return "none" to code
    }

    @android.webkit.JavascriptInterface
    fun status(): Int = tierAndCode().second

    @android.webkit.JavascriptInterface
    fun statusDetail(): String {
      val (tier, code) = tierAndCode()
      val strong = canAuth(android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_STRONG)
      val weak = canAuth(android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_WEAK)
      val device = canAuth(android.hardware.biometrics.BiometricManager.Authenticators.DEVICE_CREDENTIAL)
      return "{\"sdk\":" + Build.VERSION.SDK_INT + ",\"strong\":" + strong +
        ",\"weak\":" + weak + ",\"device\":" + device +
        ",\"tier\":\"" + tier + "\",\"code\":" + code + "}"
    }

    @android.webkit.JavascriptInterface
    fun isAvailable(): Boolean = status() == 0

    @android.webkit.JavascriptInterface
    fun openSecuritySettings(): Boolean {
      val intents = mutableListOf<android.content.Intent>()
      if (Build.VERSION.SDK_INT >= 30) {
        intents.add(android.content.Intent(android.provider.Settings.ACTION_BIOMETRIC_ENROLL).apply {
          putExtra(android.provider.Settings.EXTRA_BIOMETRIC_AUTHENTICATORS_ALLOWED,
            android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_STRONG or
            android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_WEAK)
        })
      }
      intents.add(android.content.Intent(android.provider.Settings.ACTION_SECURITY_SETTINGS))
      intents.add(android.content.Intent(android.provider.Settings.ACTION_SETTINGS))
      for (intent in intents) {
        try { startActivity(intent); return true } catch (e: Exception) { /* جرّب البعده */ }
      }
      return false
    }

    private fun keyStoreKey(alias: String, tier: String): javax.crypto.SecretKey {
      val ks = java.security.KeyStore.getInstance("AndroidKeyStore"); ks.load(null)
      (ks.getEntry(alias, null) as? java.security.KeyStore.SecretKeyEntry)?.let { return it.secretKey }
      val gen = javax.crypto.KeyGenerator.getInstance(android.security.keystore.KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore")
      val builder = android.security.keystore.KeyGenParameterSpec.Builder(alias,
        android.security.keystore.KeyProperties.PURPOSE_ENCRYPT or android.security.keystore.KeyProperties.PURPOSE_DECRYPT)
        .setBlockModes(android.security.keystore.KeyProperties.BLOCK_MODE_GCM)
        .setEncryptionPaddings(android.security.keystore.KeyProperties.ENCRYPTION_PADDING_NONE)
      if (Build.VERSION.SDK_INT >= 28) builder.setUnlockedDeviceRequired(true)
      if (tier == "weak") {
        // بصمة ضعيفة ما بتفتح مفتاح مربوط بالمصادقة؛ المطالبة هي
        // البوابة والمفتاح نفسه ما بيطلع من الجهاز أبداً.
        builder.setUserAuthenticationRequired(false)
      } else {
        builder.setUserAuthenticationRequired(true)
          .setInvalidatedByBiometricEnrollment(true)
        if (Build.VERSION.SDK_INT >= 30) {
          // 0 = مصادقة لكل استخدام؛ قفل الشاشة بديل رسمي للبصمة القوية
          builder.setUserAuthenticationParameters(0,
            android.security.keystore.KeyProperties.AUTH_BIOMETRIC_STRONG or
            android.security.keystore.KeyProperties.AUTH_DEVICE_CREDENTIAL)
        } else {
          builder.setUserAuthenticationValidityDurationSeconds(-1)
        }
      }
      gen.init(builder.build()); return gen.generateKey()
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
    private fun js(code: String) { runOnUiThread { webView()?.evaluateJavascript(code, null) } }

    @android.webkit.JavascriptInterface
    fun deleteKey(alias: String) {
      if (!aliasRe.matches(alias)) return
      try { val ks = java.security.KeyStore.getInstance("AndroidKeyStore"); ks.load(null); ks.deleteEntry(alias) } catch (e: Exception) {}
    }

    // cipher != null لمستوى strong/device (مربوط تشفيرياً)، وnull للضعيفة.
    // legacy = تسجيل قديم بمفتاح bayt_bio: بصمة قوية بس، بدون قفل شاشة،
    // لأن بارامترات المفتاح القديم ممكن ما تشمل قفل الشاشة.
    @Suppress("DEPRECATION")
    private fun prompt(cipher: javax.crypto.Cipher?, tier: String, legacy: Boolean,
                       onOk: (javax.crypto.Cipher?) -> Unit, onFail: (Int) -> Unit) {
      if (Build.VERSION.SDK_INT < 28) { onFail(-2); return }
      val executor = java.util.concurrent.Executors.newSingleThreadExecutor()
      val builder = android.hardware.biometrics.BiometricPrompt.Builder(this@MainActivity)
        .setTitle("البيت الكبير")
        .setSubtitle(if (tier == "device") "أكّد بقفل شاشة تلفونك" else "أكّد بصمتك أو قفل شاشة تلفونك")
      var useNegative = true
      if (Build.VERSION.SDK_INT >= 30 && !legacy) {
        val wanted = if (tier == "weak")
          android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_WEAK or
            android.hardware.biometrics.BiometricManager.Authenticators.DEVICE_CREDENTIAL
        else
          android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_STRONG or
            android.hardware.biometrics.BiometricManager.Authenticators.DEVICE_CREDENTIAL
        if (canAuth(wanted) == 0) {
          // مع قفل الشاشة النظام بيجيب زر البديل بنفسه؛ زر إلغاء معاه خطأ
          builder.setAllowedAuthenticators(wanted); useNegative = false
        } else {
          builder.setAllowedAuthenticators(
            if (tier == "weak") android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_WEAK
            else android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_STRONG)
        }
      } else if (Build.VERSION.SDK_INT >= 29 && tier == "weak" && !legacy &&
                 canAuth(android.hardware.biometrics.BiometricManager.Authenticators.DEVICE_CREDENTIAL) == 0) {
        builder.setDeviceCredentialAllowed(true); useNegative = false
      }
      if (useNegative) builder.setNegativeButton("إلغاء", executor) { _, _ -> runOnUiThread { onFail(13) } }
      val callback = object : android.hardware.biometrics.BiometricPrompt.AuthenticationCallback() {
        override fun onAuthenticationSucceeded(result: android.hardware.biometrics.BiometricPrompt.AuthenticationResult) {
          runOnUiThread { onOk(result.cryptoObject?.cipher ?: cipher) }
        }
        override fun onAuthenticationError(errorCode: Int, errString: CharSequence) {
          runOnUiThread { onFail(errorCode) }
        }
      }
      try {
        if (cipher != null) builder.build().authenticate(
          android.hardware.biometrics.BiometricPrompt.CryptoObject(cipher),
          android.os.CancellationSignal(), executor, callback)
        else builder.build().authenticate(android.os.CancellationSignal(), executor, callback)
      } catch (e: Exception) { onFail(1) }
    }

    @android.webkit.JavascriptInterface
    fun enroll(rawKeyB64: String) {
      runOnUiThread {
        val (tier, code) = tierAndCode()
        if (tier == "none") {
          js("window.__bioEnrollResult && window.__bioEnrollResult(JSON.stringify({error:" + code + "}))")
          return@runOnUiThread
        }
        // مفتاح جديد لكل تفعيل: لو المستخدم لغى، التسجيل القديم بيضل شغال
        val alias = "bayt_bio_" + tier + "_" + System.currentTimeMillis()
        try {
          val raw = android.util.Base64.decode(rawKeyB64, android.util.Base64.DEFAULT)
          val finish = { cipher: javax.crypto.Cipher ->
            val wrapped = cipher.doFinal(raw)
            val iv = android.util.Base64.encodeToString(cipher.iv, android.util.Base64.NO_WRAP)
            val w = android.util.Base64.encodeToString(wrapped, android.util.Base64.NO_WRAP)
            js("window.__bioEnrollResult && window.__bioEnrollResult(JSON.stringify({iv:'" + iv +
              "',wrapped:'" + w + "',alias:'" + alias + "',tier:'" + tier + "'}))")
          }
          if (tier == "weak") {
            prompt(null, tier, false, {
              try {
                val cipher = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding")
                cipher.init(javax.crypto.Cipher.ENCRYPT_MODE, keyStoreKey(alias, tier))
                finish(cipher)
              } catch (e: Exception) {
                deleteKey(alias)
                js("window.__bioEnrollResult && window.__bioEnrollResult(JSON.stringify({error:1}))")
              }
            }, { err ->
              deleteKey(alias)
              js("window.__bioEnrollResult && window.__bioEnrollResult(JSON.stringify({error:" + err + "}))")
            })
          } else {
            val cipher = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding")
            cipher.init(javax.crypto.Cipher.ENCRYPT_MODE, keyStoreKey(alias, tier))
            prompt(cipher, tier, false, { c ->
              try { finish(c ?: cipher) } catch (e: Exception) {
                deleteKey(alias)
                js("window.__bioEnrollResult && window.__bioEnrollResult(JSON.stringify({error:1}))")
              }
            }, { err ->
              deleteKey(alias)
              js("window.__bioEnrollResult && window.__bioEnrollResult(JSON.stringify({error:" + err + "}))")
            })
          }
        } catch (e: Exception) {
          deleteKey(alias)
          js("window.__bioEnrollResult && window.__bioEnrollResult(JSON.stringify({error:1}))")
        }
      }
    }

    @android.webkit.JavascriptInterface
    fun unlock(ivB64: String, wrappedB64: String, alias: String?, tier: String?) {
      runOnUiThread {
        val useAlias = if (alias != null && aliasRe.matches(alias)) alias else "bayt_bio"
        val legacy = useAlias == "bayt_bio"
        val useTier = if (legacy) "strong" else (tier ?: "strong")
        try {
          val iv = android.util.Base64.decode(ivB64, android.util.Base64.DEFAULT)
          val wrapped = android.util.Base64.decode(wrappedB64, android.util.Base64.DEFAULT)
          val finish = { cipher: javax.crypto.Cipher ->
            val raw = cipher.doFinal(wrapped)
            val b64 = android.util.Base64.encodeToString(raw, android.util.Base64.NO_WRAP)
            js("window.__bioUnlockResult && window.__bioUnlockResult('" + b64 + "')")
          }
          if (useTier == "weak") {
            prompt(null, useTier, false, {
              try {
                val cipher = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding")
                cipher.init(javax.crypto.Cipher.DECRYPT_MODE, keyStoreKey(useAlias, useTier),
                  javax.crypto.spec.GCMParameterSpec(128, iv))
                finish(cipher)
              } catch (e: Exception) {
                js("window.__bioUnlockResult && window.__bioUnlockResult('error:1')")
              }
            }, { err -> js("window.__bioUnlockResult && window.__bioUnlockResult('error:" + err + "')") })
          } else {
            val cipher = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding")
            cipher.init(javax.crypto.Cipher.DECRYPT_MODE, keyStoreKey(useAlias, useTier),
              javax.crypto.spec.GCMParameterSpec(128, iv))
            prompt(cipher, useTier, legacy, { c ->
              try { finish(c ?: cipher) }
              catch (e: android.security.keystore.KeyPermanentlyInvalidatedException) {
                deleteKey(useAlias)
                js("window.__bioUnlockResult && window.__bioUnlockResult('invalidated')")
              } catch (e: android.security.keystore.UserNotAuthenticatedException) {
                js("window.__bioUnlockResult && window.__bioUnlockResult('error:-100')")
              } catch (e: Exception) {
                js("window.__bioUnlockResult && window.__bioUnlockResult('error:1')")
              }
            }, { err -> js("window.__bioUnlockResult && window.__bioUnlockResult('error:" + err + "')") })
          }
        } catch (e: android.security.keystore.KeyPermanentlyInvalidatedException) {
          deleteKey(useAlias)
          js("window.__bioUnlockResult && window.__bioUnlockResult('invalidated')")
        } catch (e: Exception) {
          js("window.__bioUnlockResult && window.__bioUnlockResult('error:1')")
        }
      }
    }
  }

  // جسر إشعارات التطبيق المقفول: الصفحة بتسجّل التوكن بتوقيعها عند
  // خادم التوصيل، والخدمة الأمامية بتسأل بيهو وبتعرض التنبيه العام.
  inner class NotifyBridge {
    @android.webkit.JavascriptInterface
    fun token(): String = NotifyStore.token(this@MainActivity)
    @android.webkit.JavascriptInterface
    fun start(): Boolean {
      runOnUiThread {
        if (Build.VERSION.SDK_INT >= 33 &&
          ContextCompat.checkSelfPermission(this@MainActivity,
            Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
          ActivityCompat.requestPermissions(this@MainActivity,
            arrayOf(Manifest.permission.POST_NOTIFICATIONS), 1002)
      }
      return NotifyStore.start(this@MainActivity)
    }
    @android.webkit.JavascriptInterface
    fun stop() { NotifyStore.stop(this@MainActivity) }
    @android.webkit.JavascriptInterface
    fun status(): String = org.json.JSONObject()
      .put("enabled", NotifyStore.enabled(this@MainActivity))
      .put("permission", NotifyStore.permissionGranted(this@MainActivity))
      .toString()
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
    if (NotifyStore.enabled(this)) NotifyStore.start(this)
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
      wv.addJavascriptInterface(NotifyBridge(), "AndroidNotify")
      // addJavascriptInterface بعد تحميل الصفحة ما بيظهر للجافاسكربت إلا بعد إعادة تحميل:
      // ده كان سبب عدم تفعيل البصمة في 1.0.1 رغم وجود الجسر في الـAPK.
      if (!bridgesReloaded) {
        bridgesReloaded = true
        if (wv.url != null) { wv.reload(); return }
      }
      wv.evaluateJavascript("window.renderBioState && window.renderBioState(); window.refreshNotifyUI && window.refreshNotifyUI(); window.refreshPushRegistration && window.refreshPushRegistration()", null)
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
