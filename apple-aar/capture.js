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
      $notification.post("Apple授权店签到", "登录状态已更新", "自动签到 token 已保存到本机");
    }
  }
} catch (e) { console.log("[Apple授权店签到] 抓 token 失败: " + e); }
$done({});
