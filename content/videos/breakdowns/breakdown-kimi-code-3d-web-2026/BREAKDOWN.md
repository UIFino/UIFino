# 拆解｜如何用 Kimi Code 做个 3D 网页？

**一句话总结：** 先用同一个陶艺网页的前后对比让观众看懂升级，再用一句想法、第一版、视觉参考和滚动演示，讲清这个结果怎么做出来。

**片源：** [Kimi智能助手的 B 站原片](https://www.bilibili.com/video/BV1aEW96AEEk)。B 站播放页接口：2026-11-12 13:48:53（北京时间）发布，2026-12-02 查询时 37,948 次播放；视频资料字段为 206 秒，播放器为 205.705 秒，实测媒体约 205.706 秒。横屏约 16:9，源资料报告 3836 × 2160。原片归在「Kimi 使用教程」合集；本条把其中可借给宣传片的结构单独点出来。`CC-BY-4.0` 只适用于本拆解文字，不适用于原片。

**方法：** `frame-sampled`。从 B 站原片每 0.5 秒抽帧，用 FFmpeg `scdet` 和边界附近逐帧的画面差分辅助定位，以内容变化而非每一刀分段。主要字卡和界面文字用逐帧 OCR 复核、择录；链接按整秒预留一点上下文，表内秒数才是分段边界。只保留文字和链接。

## 结构总表

| 段 | 起止秒 | 目的 | 画面 | 手法 |
| --- | --- | --- | --- | --- |
| 01 亮相 | [0.00–7.33](https://www.bilibili.com/video/BV1aEW96AEEk?t=0) | 点明工具和题目 | 暖色出镜画面、指南标题 | 实拍叠标题 |
| 02 前后对比 | [7.33–20.97](https://www.bilibili.com/video/BV1aEW96AEEk?t=7) | 先让观众看懂变化 | 网页与讲解并排，接两行字卡 | 并排对照、两行提纲 |
| 03 能力速览 | [20.97–40.30](https://www.bilibili.com/video/BV1aEW96AEEk?t=20) | 给更多 3D 样例 | 赛车、建模及第一人称游戏画面 | 短样例连切 |
| 04 收束案例 | [40.30–55.77](https://www.bilibili.com/video/BV1aEW96AEEk?t=40) | 定下陶艺题材和用途 | 讲解缩到左侧，右侧列出网站用途 | 讲解让位给两条短文案 |
| 05 安装 | [55.77–77.97](https://www.bilibili.com/video/BV1aEW96AEEk?t=55) | 交代跟做入口 | 第一张编号卡、应用与官网 | 同款编号卡分章 |
| 06 写提示词 | [77.97–114.93](https://www.bilibili.com/video/BV1aEW96AEEk?t=77) | 从一句话展开需求 | 原始输入、追加要求、扩写回复 | 大字打入、背景压暗聚焦 |
| 07 看第一版 | [114.93–136.93](https://www.bilibili.com/video/BV1aEW96AEEk?t=114) | 证明输入变成网页 | 提交长提示词，浏览第一版 | 从操作切到可浏览产物 |
| 08 喂参考 | [136.93–165.67](https://www.bilibili.com/video/BV1aEW96AEEk?t=136) | 给迭代一个能看见的方向 | 第三张编号卡、参考画面、修改指令 | 参考和工作界面前后相接 |
| 09 滚动验收 | [165.67–180.60](https://www.bilibili.com/video/BV1aEW96AEEk?t=165) | 证明升级不只是换皮 | 「泥与火」页内造型、色调和读数随工序变化 | 一次滚动带动多项可见变化 |
| 10 进阶选项 | [180.60–195.57](https://www.bilibili.com/video/BV1aEW96AEEk?t=180) | 补充外部建模路线 | 第四张编号卡、Blender MCP 字幕、3D 器物示例 | 问题字卡、分窗展示 |
| 11 收尾 | [195.57–205.705](https://www.bilibili.com/video/BV1aEW96AEEk?t=195) | 结束讲解、落品牌 | 暖色讲解切浅底 Kimi 字标 | 硬切品牌尾卡 |

## 逐段说明

1. **亮相，[0.00 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=0)。** 暖色实拍先出场，靠切换构图而非连续推镜换到指南标题（约 3.27 秒），再切到网页与人同屏。可辨字样：`Kimi Code`、`Quick Guide`（快速指南）。
2. **前后对比，[7.33 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=7)。** 右侧讲解窗口保持，左侧网页展示不同内容；约 13 秒打出「从这样变成这样」（From this to this）。到 [约 16 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=16) 换成浅底两行：「用 AI 升级 Prompt」（Use AI to upgrade the prompt）、「增加 3D 元素」（Add 3D elements），随后快速换画。
3. **能力速览，[20.97 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=20)。** 示例内在动，示例之间也在切；[31.73 秒附近起](https://www.bilibili.com/video/BV1aEW96AEEk?t=31) 可核到赛车 HUD `RACE POSITION`（赛车名次）及后面的第一人称游戏画面。后段字幕「实现更多创意和想法」（Bring more creative ideas to life），40.30 秒硬切回出镜讲解。
4. **收束案例，[40.30 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=40)。** 把众多样例收成一项要跟做的任务：陶艺工作室网站。[48 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=48) 换成左人右字：「为自己的产品制作官网」（Build an official site for your product）、「打造有新意的个人网站」（Create a distinctive personal website）。人像窗口给两条文案让位，随后清场换章节卡。
5. **安装，[55.77 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=55)。** `01 / 第一部分`（Part One）、「安装 Kimi Code」（Install Kimi Code）先占屏约 2.53 秒；切回出镜，再展示应用界面和官网入口。最后硬切到下一张同款编号卡。短宣传片可以省略安装，把入口放在片尾或说明区。
6. **写提示词，[77.97 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=77)。** `02 / 第二部分`（Part Two）、「从简单的想法开始」（Start with a simple idea）。[89.50 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=89) 切进界面，先只打「帮我做一个有艺术感的 3D 陶瓷网站，展示陶器从泥土到成品的制作过程。」（Help me make an artistic 3D ceramics website that shows how pottery goes from clay to finished piece.）。[96.80 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=96) 周边压暗，框缩小下移但仍可读；约 103 秒恢复亮底大界面再加要求，随后展示扩写回复并切到执行。这是 [界面推近聚焦](../../shots/shot-ui-focus-pull/entry.json) 的取景变体：同样隔离一个控件，原片这里不是模板里的推近加白纱。
7. **看第一版，[114.93 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=114)。** 接上长提示词，再切到可浏览的网页，不停在提交成功。外层浏览器近似固定，网页内容和器物形态变化。可辨页内标题「大地之泥」（Raw Earth）、「轮上成型」（Wheel Throwing）；随后切到下一章。
8. **喂参考，[136.93 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=136)。** `03 / 第三部分`（Part Three）、「提供视觉参考」（Provide a visual reference）。出镜后插入参考画面 `KILN`（窑），[约 152.40 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=152) 切回工具。后续输入明确提出六阶段、用滚动做时间线，以及器物和灯光等跟同一进度变化；下一刀交给浏览器看结果。这里是屏幕上提出的制作要求，不代表每项都已核验实现。
9. **滚动验收，[165.67 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=165)。** 页面字样：「泥与火」（Clay and Fire）、`THE ART OF BECOMING`（成形的艺术）、「一只陶器的六道工序」（Six steps in making a piece of pottery）。画面由浅进深再回浅，滚动时器物、背景和温度读数变化；外层构图相对稳定，不把页内移动误认成摄像机甩镜。网页收出后切回编号卡。
10. **进阶选项，[180.60 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=180)。** `04 / 第四部分`（Part Four）、「还能更美一点吗？」（Can it look even better?）。出镜字幕提到 `Blender MCP`；[187.07 秒附近](https://www.bilibili.com/video/BV1aEW96AEEk?t=187) 浅底分窗展示工作画面和器物。最后切回全幅讲解，这一段是可选路线，不混进主流程的完成证明。
11. **收尾，[195.57 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=195)。** 固定出镜收束，[203.60 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=203) 硬切浅底卡，中央字标变化后落在 `Kimi`。到片尾约 2.1 秒，含动画；画面可辨的是品牌名，不按「品牌＋按钮＋网址」的 CTA 锁定板来记。

## 值得学的手法

1. **不到 8 秒就让结果入画。** [7.33 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=7) 把网页摆到讲解者旁边，[约 16 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=16) 再给两行升级方法。先让人看到差别，不必从术语开讲。
2. **四张章卡统一格式，每张约 1.8–2.6 秒。** [55.77](https://www.bilibili.com/video/BV1aEW96AEEk?t=55)、[77.97](https://www.bilibili.com/video/BV1aEW96AEEk?t=77)、[136.93](https://www.bilibili.com/video/BV1aEW96AEEk?t=136)、[180.60](https://www.bilibili.com/video/BV1aEW96AEEk?t=180) 秒分别起卡，一卡只报当前步骤，细节等下一个镜头再讲。
3. **一屏一次只读一层。** [约 89.50 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=89) 先展示一句需求，[96.80 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=96) 压暗输入框外侧，到 [约 103 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=103) 才追加条件。复刻时可借 [界面推近聚焦](../../shots/shot-ui-focus-pull/entry.json)，但要按自己的录屏调整推进方向。
4. **用约 15 秒给交互证据。** [165.67–180.60 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=165) 的一段滚动同时展示器物、明暗和温度读数，不用三张形容词字卡替代实际演示。
5. **分清品牌落点和行动指令。** [203.60 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=203) 起约 2.1 秒是有字标变化的尾卡。有转化目标的短片应另留可读的行动语，不把这 2.1 秒照算成静止 CTA。

**适合：** 有鲜明前后变化、能录屏证明关键操作的工具或功能演示；要带观众跟做的长教程。**不适合：** 必须在 15–30 秒内完成转化的投放片照搬安装、样例混剪和进阶章节；要证明性能指标的产品只给漂亮画面。**配乐节奏：** BPM、是否踩拍未验证，记为 `null`。

## 照这个结构写你自己的片

> 给我的产品「[产品名]」写一条 30 秒演示型发布片，受众是「[目标用户]」，只证明「[一个能录屏复核的变化]」。借原片「先看见差别 → 一句输入 → 第一版 → 一次修改 → 实际操作验证 → 收尾」的顺序，不用原品牌、陶艺主题、画面或原句。0–3 秒并排亮出同一任务的前后状态；3–6 秒用两行短字报清方法；6–12 秒展示一个输入和第一版，其间最多聚焦一个控件；12–18 秒展示一条具体修改要求；18–27 秒录下最终操作和肉眼可见的结果；27–30 秒只留自己的品牌和一个 CTA。输出逐秒分镜表，每段包含起止秒、目的、画面、镜头、转场、屏幕文字和要实录验证的内容；没有证据的效果不要写成已实现。

30 秒版的节奏可对照 [30 秒界面演示型发布片](../../films/film-launch-30s-interface/entry.json)；这是改编参考，不是原片的时长或模板归属。

## 拿不准

- BPM、曲名、剪辑是否踩拍未核实；未用镜头密度推断配乐节拍。
- 字卡标点与空格做了常规转写；只择录可辨字样，未补齐部分口播字幕、快速示例和高密度界面小字。未确认聚焦段有独立指向标记。
- 轻微换画和渐变处的时间是拆解用边界，不是字幕时间码；播放页的整秒标注与本条采用的播放器毫秒时长不是两个不同版本。
