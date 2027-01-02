package io.github.albaytalkabir.app

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

// بعد إعادة تشغيل التلفون (أو تحديث التطبيق) خدمة التنبيه بترجع براها
// لو الإشعارات مفعّلة، بدون ما الزول يفتح التطبيق أول.
class NotifyBootReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent?) {
    val action = intent?.action ?: return
    if (action != Intent.ACTION_BOOT_COMPLETED &&
      action != Intent.ACTION_MY_PACKAGE_REPLACED
    ) return
    if (NotifyStore.enabled(context)) NotifyStore.start(context)
  }
}
