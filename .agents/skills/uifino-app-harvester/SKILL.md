---
name: uifino-app-harvester
description: >-
  为 UIFino 设计图鉴的「移动应用」部分批量取图：从 App Store 公开素材（商店截图、预览视频）里抠出干净的 app 界面，挑图、定稿、出验收页。
  当用户说「抓 app 图鉴」「扩充移动应用」「给某个 app 取图」「跑 app 取图」时使用。
---

# App 图鉴取图

素材只来自开发者自己发在 App Store 上的公开内容，不登录、不用真机，也不用 Mobbin、Refero 这类图库的图。工作目录在 `.local/app-catalog/<id>/`（不进 git）。

## 流程

| 步骤 | 命令 | 产出 |
| :--- | :--- | :--- |
| 1 抓素材 | `node scripts/fetch-store.mjs --id <id> --term "<App Store 搜索词>"`（或 `--app-id <数字编号>`） | `store.json`、`raw/shot-*.png`、`raw/preview-*.mp4`、`frames/`、`icon.png` |
| 2 出候选 | `python scripts/extract.py <id>` | `cands/C*.jpg`、`cands.json`、`sheet-store.jpg`、`sheet-cands-*.jpg` |
| 3 挑图 | 看总览图，写 `picks.json`（规则见下） | `picks.json` |
| 4 定稿 | `python scripts/finalize.py <id>` | `final/*.jpg`、`final/manifest.json`、`sheet-final.jpg`；检查不过时退出码为 1 |
| 5 验收页 | `node scripts/build-review.mjs` | `.local/app-catalog/review/index.html` |

脚本路径都相对 `.agents/skills/uifino-app-harvester/`。批量名单在 `targets.json`。

第 2 步会自动做两件事：
- 商店图里如果是正放、深色边框的手机，自动裁出屏幕。在 `sheet-store.jpg` 上，绿框就是认出来的屏幕。
- 预览视频按画面相近程度分段，每段取一帧，去掉重复帧和纯色片头片尾。

## 挑图规则（第 3 步）

先看 `sheet-store.jpg`（商店原图和绿框），再看所有 `sheet-cands-*.jpg`。图上红底白字是候选编号。

**只留 app 真实界面。** 以下都不要：
- 屏幕区域里有营销大字、贴纸、角标、浮出来的卡片或气泡；
- 手机斜放、带透视、几台设备拼在一起；
- 被放大的局部界面，比如只截了一个弹窗、一张卡片；
- 屏幕边缘有东西伸出屏幕外（浮出的卡片、气泡、头像、钞票、徽章），整张不要，不用 `cropPct` 救；
- 局部界面带渐隐、免责声明，或左右被海报切掉一截；
- 片头片尾的文字卡、logo 卡；
- 宣传动画：画面没有状态栏和导航栏，只有放大的局部或动画字卡（比如 Structured 的「What? / When?」）；
- 过渡中的帧：有拖影、两屏叠在一起、弹层只滑出一半；
- iPad、手表的画面。

**判断标准：** 留下的每一张，顶部都要完整露出状态栏或导航栏（返回键、标题那一行），至少一个。有的手机模板本来就不显示状态栏，这种只要导航栏完整就行。只有底部被海报截断可以接受，脚本会标「不完整」。顶部被切掉一截、直接从内容开始的不要。界面自带的效果动画（纸屑、粒子）不算过渡帧，但同一屏只留一张。

**能救的就救：**
- 候选是整张海报，但里面有一部正放的手机、屏幕内容干净：写 `cropPct: [左, 上, 右, 下]`，单位是候选图宽高的百分比，框在屏幕内边缘（不是手机外框）。脚本会把四条边吸附到附近的直边上，并补掉圆角。没有手机框、只有一块圆角界面卡片的，也这样框。
- 手机边框是白色或浅色时，框要比目测的屏幕边缘再往里收 2～3 个百分点。
- 自动裁屏切错了（比如深色界面的纯黑状态栏和黑边连成一片，裁出来从标题栏才开始）：加 `"raw": true`，`cropPct` 就改成按商店原图 `raw/shot-*.png` 算，可以把切掉的部分框回来。同一批商店图常用同一个手机模板，可以照抄认对了那张的框。框的像素位置在 `cands.json` 的 `bbox` 里（x, y, 宽, 高）。
- 界面占满整宽，但上下有营销文字条：`"cutBottomPct": 78` 表示只留上面 78%，`"cutTopPct": 12` 表示去掉最上面 12%。

**不重复：**
- 同一屏只因滚动位置不同的，只留一张。
- 同一屏有明显不同状态的可以都留，比如弹层开和关、多选、拖动中。只差一个勾选的不算。
- 视频帧和商店裁图是同一屏时，留视频帧，因为视频帧是整屏。

**数量和顺序：**
- 留 6～12 张，至少 3 种页面类型。
- 按用户使用的顺序排：首页 → 列表 → 详情 → 新建 → 搜索 → 设置 → 小组件。

**跳过：** 干净界面凑不够 5 张时，写 `"verdict": "skip"` 和一句 `skipReason`，不要硬凑。挑完后主会话还会亲眼复查，凑数的会被打回。

**标题：** `titleZh` 2～8 个字，`titleEn` 不超过 24 个字符，写这一屏是什么，比如「航班详情 / Flight detail」。页面类型只能用 `screen-types.json` 里的键。

**封面：** `cover` 填最能代表这个 app 的一张，尽量选整屏。

### picks.json 格式

```json
{
  "id": "things-3",
  "verdict": "pass",
  "note": "一句话：素材情况、弃用了什么",
  "cover": "C11",
  "screens": [
    { "cand": "C09", "type": "home", "titleZh": "侧栏列表", "titleEn": "Lists" },
    { "cand": "C04", "type": "detail", "titleZh": "活动详情", "titleEn": "Event", "cropPct": [12, 16, 88, 94] },
    { "cand": "C05", "type": "list", "titleZh": "课程", "titleEn": "Courses", "cutBottomPct": 80 }
  ]
}
```

跳过时写成 `{ "id": "...", "verdict": "skip", "skipReason": "..." }`。

完整样板见 `.local/app-catalog/things-3/picks.json`。

## 定稿后复查（第 4 步）

跑完 `finalize.py`，打开 `sheet-final.jpg` 逐张看，下面任一条不满足就改 `picks.json` 重跑：
- 边上没有残留的手机框、背景色或阴影；
- 没有把界面边缘切掉；
- 屏幕里没有营销文字。

`cropPct` 吸附错了的，把框往屏幕内收 1～2 个百分点再试。实在裁不干净的，那张就不要了。
