# App 图鉴取图来源调研

> 2026-12-03。服务于 [移动应用图鉴](../模块设计/移动应用图鉴.md)。解决的问题：app 截图从哪来。

## 同行怎么做

| 站点 | 截图来源 | 详情页怎么摆 | 免费能看多少 |
| :--- | :--- | :--- | :--- |
| Mobbin | 没公开说，只说「来自真实上线的产品」 | 流程页：一排 4 张，约 277×599，无外框，白底，图下无文字 | 免费只给少量 app，Pro 每月 $10 起 |
| Refero | 没公开说（「curated real product screens」） | 4 列屏幕墙，约 256×555，圆角约 20，无外框；页签分 Screens / Flows | 每个 app 未登录只显示 12 张 |
| ScreensDesign | 自己录屏，一条录屏长达十几分钟，按章节切（欢迎、注册、付费墙…） | 左边营收和安装量，中间录屏播放器，右边章节；App Store 截图单独一块 | 录屏 0:26 后付费 |
| Scrnshts Club | App Store 宣传图（和 ScreensDesign 同一家） | 链到 ScreensDesign | 同上 |
| Page Flows | 明说是「actual screen recordings of the apps in use」，逐屏拆开 | 深色底，流程缩略图，圆角 20 | 订阅制，$39/季起 |

结论：同行要么花人力在真机上录屏，要么不说来源。没有哪家是全自动从公开渠道取图的。

## App Store 公开素材实测

- 苹果的公开查询接口 `itunes.apple.com/search`、`/lookup` 不用账号，就能返回商店截图地址。把地址里的尺寸改成 `9999x9999bb.png` 就能拿到原图，宽 1242～1320。
- 商店页 `apps.apple.com/<地区>/app/id<编号>` 的网页源码里有预览视频的 m3u8 地址，竖屏视频最高 886×1920。
- 审核规则 2.3.4 要求预览视频只能用 app 本身的录屏，可以加字幕。实测有例外，Structured 的预览视频就是动画宣传片。

首批 20 个 app 的结果：

| 素材情况 | 数量 |
| :--- | :--- |
| 有能用的竖屏预览视频 | 4 个（Things 3、Strava、Partiful、Structured，Structured 是动画） |
| 商店图里手机正放、能裁出干净界面 | 约一半 |
| 最终够 5 张干净界面、通过 | 11 个 |

商店图的常见废法：顶部大标题加手机外框（可以裁）；手机斜放、拼贴、浮层伸出屏幕外（不能救）；没有手机框，只有渐隐的局部卡片（不能救）。

## 截图与原始资料

- 同行界面截图：`.local/app-catalog/research/*.png`（本地，不进 git）
- 来源原文：[Mobbin 定价](https://mobbin.com/pricing.md)、[Refero MCP 数据模型](https://doc.refero.design/mcp/data-model)、[ScreensDesign](https://screensdesign.com/)、[Scrnshts Club](https://scrnshts.club/)、[Page Flows](https://pageflows.com/ios/products/)、[Page Flows FAQ](https://pageflows.com/faq/)
