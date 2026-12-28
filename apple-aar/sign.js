// Apple 授权专营店每日自动签到
const KEY = "apple_aar_sign_token";
const token = $persistentStore.read(KEY);
const headers = {
  "Content-Type": "application/json;charset=utf-8",
  "unex-user-token": token,
  "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 26_7_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.81(0x18005136) NetType/WIFI Language/zh_CN",
  "Referer": "https://servicewechat.com/"
};
function notify(title, subtitle, days) {
  console.log("[Apple授权店签到] " + subtitle + "，连签=" + days);
  const body = JSON.stringify({
    operationName: "memberInfoGql",
    variables: {},
    query: "query memberInfoGql { memberInfo { points { currentRemainingAmount } } }"
  });
  $httpClient.post({
    url: "https://apple-crm-miniprogram.baozun.com/api/graphql/memberInfoGql",
    headers: headers,
    body: body
  }, (err, resp, data) => {
    let points = "";
    try {
      const p = JSON.parse(data).data.memberInfo.points[0].currentRemainingAmount;
      points = "积分：" + Math.floor(p) + "\n";
      console.log("[Apple授权店签到] 当前积分=" + Math.floor(p));
    } catch (e) { console.log("[Apple授权店签到] 积分查询失败: " + e); }
    $notification.post(title, subtitle, points + "连续签到：" + days + " 天");
    $done();
  });
}
console.log("[Apple授权店签到] 开始签到，token " + (token ? "已保存" : "未保存"));
if (!token) {
  $notification.post("Apple授权店签到", "还没有登录状态", "打开一次小程序会员中心即可自动保存");
  $done();
} else {
  const body = JSON.stringify({
    operationName: "signIn",
    variables: { activityId: "CRMQD1010" },
    query: "mutation signIn($activityId: String!) {\n  signIn(activityId: $activityId) {\n    signDate\n    continuousDays\n    rewardType\n    rewardValue\n    alreadySigned\n    __typename\n  }\n}"
  });
  $httpClient.post({
    url: "https://apple-crm-miniprogram.baozun.com/api/graphql/signIn",
    headers: headers,
    body: body
  }, (err, resp, data) => {
    if (err) {
      console.log("[Apple授权店签到] 请求失败: " + err);
      $notification.post("Apple授权店签到", "签到请求失败", String(err));
      $done();
    } else {
      try {
        const j = JSON.parse(data);
        const r = j.data && j.data.signIn;
        console.log("[Apple授权店签到] signIn HTTP=" + (resp && resp.status) + " body=" + data);
        if (r && r.alreadySigned) {
          notify("Apple授权店签到", "今日已签", r.continuousDays);
        } else if (r) {
          notify("Apple授权店签到", "签到成功 +" + r.rewardValue + " 积分", r.continuousDays);
        } else {
          console.log("[Apple授权店签到] 无 signIn 数据，登录可能已失效");
          $notification.post("Apple授权店签到", "登录可能已失效", "打开一次小程序会员中心刷新登录状态");
          $done();
        }
      } catch (e) {
        console.log("[Apple授权店签到] 解析失败: " + e + " body=" + data);
        $notification.post("Apple授权店签到", "响应解析失败", "状态码 " + (resp && resp.status));
        $done();
      }
    }
  });
}
