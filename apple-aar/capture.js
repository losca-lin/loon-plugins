// Apple 授权专营店签到 - 抓 token（只存本机）
// 通知节流：距上次通知不足 12 小时不重复弹；token 保存不受节流影响
const KEY = "apple_aar_sign_token";
const NOTIFY_KEY = "apple_aar_sign_last_notify";
const NOTIFY_INTERVAL = 12 * 60 * 60 * 1000;
try {
  const h = $request.headers || {};
  const token = h["unex-user-token"] || h["Unex-User-Token"] || h["UNEX-USER-TOKEN"];
  if (token) {
    const old = $persistentStore.read(KEY);
    const changed = old !== token;
    if (changed) {
      $persistentStore.write(token, KEY);
      console.log("[Apple授权店签到] token 已更新保存");
    } else {
      console.log("[Apple授权店签到] token 未变化");
    }
    const now = Date.now();
    const last = parseInt($persistentStore.read(NOTIFY_KEY) || "0", 10) || 0;
    if (now - last >= NOTIFY_INTERVAL) {
      $persistentStore.write(String(now), NOTIFY_KEY);
      if (changed) {
        $notification.post("Apple授权店签到", "CK 已更新", "已捕获新的登录凭证");
      } else {
        $notification.post("Apple授权店签到", "CK 未变化", "已检查，登录凭证未变化");
      }
    } else {
      console.log("[Apple授权店签到] 通知节流中，跳过弹窗");
    }
  }
} catch (e) { console.log("[Apple授权店签到] 抓 token 失败: " + e); }
$done({});
