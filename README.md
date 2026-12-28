# loon-plugins

个人 Loon 插件仓库。

## 插件列表

| 插件 | 说明 | 导入链接 |
| --- | --- | --- |
| Apple授权专营店自动签到 | 微信「Apple 授权专营店」小程序每日签到赚积分 | [apple-aar-sign.plugin](https://raw.githubusercontent.com/losca-lin/loon-plugins/img/apple-aar/apple-aar-sign.plugin) |
| 拼多多打卡 | 拼多多百亿补贴会员每日打卡 | [pdd-checkin.plugin](https://raw.githubusercontent.com/losca-lin/loon-plugins/img/pdd-checkin.plugin) |
| 彩云天气净化 | 彩云天气去广告 | [caiyun-clean.plugin](https://raw.githubusercontent.com/losca-lin/loon-plugins/img/caiyun-clean.plugin) |

## Apple授权专营店自动签到

打开小程序时自动保存登录状态，之后每天定时自动签到（连签第 7 天 +120 积分）。登录状态只保存在本机 Loon 里，不上传任何服务器。

### 使用方法

1. Loon 导入插件：`https://raw.githubusercontent.com/losca-lin/loon-plugins/img/apple-aar/apple-aar-sign.plugin`
2. 确认脚本、重写、MitM 已开启，且已信任 Loon 的 MitM 证书
3. 打开一次微信「Apple 授权专营店」小程序会员中心，看到「登录状态已更新」通知即保存成功
4. 之后每天自动签到，成功/失败都会弹通知；提示登录失效时，重新打开一次小程序即可刷新

### 文件说明

- `apple-aar/apple-aar-sign.plugin` — 插件配置（抓取脚本 + 定时签到脚本 + MitM 域名）
- `apple-aar/capture.js` — 抓取并保存小程序登录状态到本机
- `apple-aar/sign.js` — 定时调用签到接口并通知结果

### 修改签到时间

编辑 `apple-aar/apple-aar-sign.plugin` 里的 cron 表达式（分 时 日 月 周），例如 `18 8 * * *` 表示每天 08:18。改完在 Loon 里更新插件即可。
