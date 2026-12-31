// Apple 授权专营店签到 - 抓 token（只存本机）
// 拼多多同款逻辑：只有 token 变化时才保存并弹通知，没变化静默
const KEY = "apple_aar_sign_token";
try {
  const h = $request.headers || {};
  const token = h["unex-user-token"] || h["Unex-User-Token"] || h["UNEX-USER-TOKEN"];
  if (token) {
    const old = $persistentStore.read(KEY);
    if (old !== token) {
      const ok = $persistentStore.write(token, KEY);
      if (ok === false) {
        console.log("[Apple授权店签到] token 保存失败");
        $notification.post("Apple授权店签到", "CK 保存失败", "登录凭证保存失败");
      } else if (!old) {
        console.log("[Apple授权店签到] token 首次获取保存");
        $notification.post("Apple授权店签到", "CK 获取成功", "已捕获登录凭证");
      } else {
        console.log("[Apple授权店签到] token 已更新保存");
        $notification.post("Apple授权店签到", "CK 已更新", "已捕获新的登录凭证");
      }
    }
  }
} catch (e) { console.log("[Apple授权店签到] 抓 token 失败: " + e); }
$done({});
