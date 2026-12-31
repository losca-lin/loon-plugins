// Apple 授权专营店签到 - 抓 token（只存本机）
const KEY = "apple_aar_sign_token";
try {
  const h = $request.headers || {};
  const token = h["unex-user-token"] || h["Unex-User-Token"] || h["UNEX-USER-TOKEN"];
  if (token) {
    const old = $persistentStore.read(KEY);
    if (old !== token) {
      $persistentStore.write(token, KEY);
      console.log("[Apple授权店签到] token 已更新保存");
      $notification.post("Apple授权店签到", "CK 已更新", "已捕获新的登录凭证");
    } else {
      console.log("[Apple授权店签到] token 未变化");
      $notification.post("Apple授权店签到", "CK 未变化", "已检查，登录凭证未变化");
    }
  }
} catch (e) { console.log("[Apple授权店签到] 抓 token 失败: " + e); }
$done({});
