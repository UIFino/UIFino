# Raycast for Windows（2025-11）宣传片拆解

**一句话总结：** 把新平台发布拍成一封写给旧「开始」按钮的信：先让人认出自己的电脑记忆，再借「关机」把旧世界交给新界面。

**原片：** Raycast 官方 YouTube [《A New Start | Raycast for Windows》](https://www.youtube.com/watch?v=QTcUR5BjN2M)，发布于 **2025-11-20**；16:9，播放页标 **0:53**（1920 × 1080 视频轨元数据为 **52.833 秒**）；**13,209 次播放**（查询日期 **2026-12-02**，取播放页 `viewCount`）。`CC-BY-4.0` 仅指本拆解文字，不适用于原片。

**时间轴依据（`frame-sampled`）：** [Raycast 官方 X 同片](https://x.com/raycast/status/1991491994875543645) 的 1280 × 720 副本为 24 fps；每 0.5 秒取样（共 106 帧），用 FFmpeg 场景差分找候选剪辑点，再用关键帧 OCR 和 [Launchscene 逐镜拆解](https://launchscene.app/v/raycast-a-new-start) 核对镜头顺序、画面内容和主文案。分段是叙事分组，不是官方章节；叠化处以能辨认下一段主体的代表帧为界。表中小数用于复查分析副本；终点采用 YouTube 视频轨时长，跳转链接向下取整。只记录能核实的代表性屏幕文字，不把旁白或视频简介当字卡。

## 结构总表

| 段 | 起止秒 | 目的 | 画面 | 手法 |
| --- | ---: | --- | --- | --- |
| [1. 写信给「开始」](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=0s) | 0–4.500 | 给观众一个熟悉的入口 | 云幕上的旧开始按钮、像素字、带焦点框的按钮 | 熟悉物件开场；称呼逐字打出 |
| [2. 旧电脑记忆](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=4s) | 4.500–15.292 | 用共同记忆建立共鸣 | 老照片、幼苗、开始菜单、纸牌、弹球和旧网页 | 照片与系统画面轮流硬切；光标带路 |
| [3. 电脑里的生活](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=15s) | 15.292–25.042 | 从操作系统转到人的经历 | 搜索、视频通话、Flash 飞机、驾驶舱照和鼠标 | 输入接实景；相同题材跨镜头接力 |
| [4. 出错与等待](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=25s) | 25.042–33.917 | 打断回忆快剪 | 蓝屏、乱码、等待提示、橙绿管状图形 | 报错蓝屏打断；等待后让图形慢慢成形 |
| [5. 选择关机](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=33s) | 33.917–41.208 | 把故障收成一个动作 | CRT、叠报错框、电源菜单 | 弹窗分层；光标指向关机 |
| [6. 拉出新窗口](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=41s) | 41.208–45.250 | 用窗口轮廓预告亮相 | 暖光粒子画面缩成圆角雾面卡片 | 拉远揭示；为下一拍保留构图 |
| [7. 亮相](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=45s) | 45.250–47.667 | 让观众认出产品形态 | 圆角暗色搜索窗、收藏与命令 | 雾层退去露出界面；短展示，不做教程 |
| [8. 发布落点](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=47s) | 47.667–52.833 | 留下平台消息和品牌 | 暗景中两张居中字卡，最后白色标志 | 同位置换字；标志单独留帧 |

## 逐段说明

1. **写信给「开始」｜4.500 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=0s)。先让旧开始按钮浮在有颗粒的蓝天上。构图大体固定，约 1.83 秒切暗底，像素字逐个打出，末尾下划线像光标；再回到受焦点虚线框圈住的开始按钮，4.50 秒切老照片。**屏幕文字：** `Start` →「开始」；`DEAR START BUTTON_` →「亲爱的『开始』按钮_」。
2. **旧电脑记忆｜10.792 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=4s)。静止照片和幼苗之间插入能动的开始菜单、纸牌、弹球、游戏；再切早期社交网页和 YouTube 首页。多用固定构图，运动交给光标、发牌和游戏，不靠每镜都推拉。约 15.29 秒从网页硬切到搜索框。**屏幕文字举例：** `Featured Videos` →「精选视频」；`Member Login` →「会员登录」。
3. **电脑里的生活｜9.750 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=15s)。从逐字输入的查询转到笔记本视频、平板视频通话和照片。约 [21 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=21s)，视野从 Flash 编辑器收向飞机，接天空里的飞行画面；驾驶舱旧照之后，固定鼠标近景硬切蓝屏。**屏幕文字：** `how to kiss` →「怎么接吻」；`9/13/2005` →「2005 年 9 月 13 日」。
4. **出错与等待｜8.875 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=25s)。蓝屏报错基本固定，之后乱码下漂、等待提示暂时占住画面。约 29.75 秒换到暗网格上的橙绿管状图形；运动来自图形描线、成形和转动，图形退暗后切 CRT。**屏幕文字：** `DRIVER_IRQL_NOT_LESS_OR_EQUAL` →「驱动程序 IRQL 不小于或等于」（错误代码）；`Please wait` →「请稍候」。
5. **选择关机｜7.291 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=33s)。CRT 和键盘近景之后，灰色报错框叠起来，在云层背景上分层漂浮；切到电源图标和菜单，再约 [39 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=39s) 用光标与高亮指向关机行。菜单约 40.67 秒退场进入暗底，随后切向暖光粒子画面。**屏幕文字：** `An Unknown Error has occurred.` →「发生未知错误。」；`OK` →「确定」；`Sleep` / `Shut down` / `Restart` →「睡眠」/「关机」/「重启」。
6. **拉出新窗口｜4.042 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=41s)。暖光、弧线和散点先像一幅铺满屏幕的景象，约 [42.25 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=42s) 的拉远让人看见它有圆角边界。雾面保留这个窗口轮廓，渐退成产品界面。**屏幕文字：** 无可核实的主文案。
7. **亮相｜2.417 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=45s)。搜索窗留在画面中央，雾层变化让深色搜索栏和收藏列表显出来；没有演示选中某条命令后得到什么结果。约 47.67 秒切暗，接片尾字卡。**屏幕文字举例：** `Favourites` →「收藏」；`Search Files` →「搜索文件」；`Clipboard History` →「剪贴板历史」；`Search Quicklinks` →「搜索快速链接」；`Search Snippets` →「搜索片段」。
8. **发布落点｜5.166 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=47s)。颗粒暗景上，同一中央位置先出邀请，再换平台信息，约 [51.5 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=51s) 只剩白色标志，保留到结束。字和标志不追随背景的细微变化。**屏幕文字：** `Discover Raycast` →「发现 Raycast」；`Now on Windows` →「现已登陆 Windows」。

## 值得学的手法

1. **开场只做一件事。** [0–4.50 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=0s) 用一个能认出的物件和 3 个词的称呼设定关系。可借这个信息量，不必借旧电脑外观。
2. **短镜头选一眼就能认的物件。** [约 10.25 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=10s) 给纸牌，11.00 秒就换弹球；约 10.8 秒的回忆段不必解释每个物件。[约 21 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=21s) 的飞机把剪辑从界面带到现实，可以用 [`motion-transition-zoom-through`](../../motions/motion-transition-zoom-through/BRIEF.md) 复刻「推近界面内部，再让内容接管下一幕」；原片是同题材接镜，不等于样例要求的逐像素连续。
3. **用旧动作带出新画面。** [约 39 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=39s) 能读到关机菜单，到 45.25 秒才认出新界面，中间约 6 秒。过渡只需一次明确的拉远；用 [`motion-camera-pull-back-reveal`](../../motions/motion-camera-pull-back-reveal/BRIEF.md) 实作时，可以把示例的大数字换成一个局部纹理，拉远后露出完整窗口。
4. **把「认出产品」和「学会使用」分开。** [45.25 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=45s) 才到可读界面，约占全片 86% 的位置；这里只给约 2.42 秒辨认界面，不教操作。只有受众熟悉场景、主目标是品牌记忆时，才值得这么晚亮相。
5. **把片尾信息分开给。** [末约 5.17 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=47s) 分成 2 词的邀请、3 词的平台提示、单独的标志。可借 [`motion-outro-cta-lockup`](../../motions/motion-outro-cta-lockup/SPEC.md) 的分层落定思路；这是结构变体，原片没有样例里的按钮和网址，也没有整张卡静止两秒以上。

**适合：** 面向熟悉旧平台的人做跨平台发布、换代发布；能找到一件具体旧物讲清新旧关系的横屏品牌片。  
**不适合：** 必须在前 3 秒讲清产品价值的冷流量广告；需要验证效率数字、示范操作步骤或在片内给明确下载入口的视频。  
**配乐节奏：** `null`；此处只量化镜头与字卡时长，不据剪得快就断定音乐 BPM 或卡拍。

## 照这个结构写你自己的片

> 你是产品发布片编剧。根据我提供的产品、目标用户、发布消息和自有素材，写一条约 53 秒、16:9 的片子。先找一个这批用户确实熟悉的旧物件、旧动作或旧习惯，用 0–4.5 秒点题；4.5–15.3 秒用一眼可读的场景带出共鸣；15.3–25 秒用真人或真实任务把回忆落到具体经历；25–33.9 秒给一个清楚的摩擦点；33.9–41.2 秒用一个动作结束旧流程；41.2–45.3 秒用局部拉远露出下一幕会继承的轮廓；45.3–47.7 秒给一个真实、可读的产品界面；最后约 5 秒分开给行动语、发布信息和我自己的品牌标记。输出连续时间轴，以及每段的目的、画面、镜头动法、下一段转场、中英文屏幕字和自有素材清单。若受众不熟悉背景或目标是直接转化，把产品亮相前移。只借先共鸣、再告别、后亮相的结构及动作逻辑；不使用 Raycast 或 Windows 的字句、标志、截图、旧照片、音乐或同款视觉。

## 拿不准

- 未直接解码 YouTube 视频流，时间点按官方 X 同片副本抽帧。该副本视频轨约 52.792 秒，YouTube 视频轨元数据 52.833 秒，相差约一帧；无法确认两平台的逐帧差异落在哪里。叠化起落点按代表帧，不当作精确剪辑点。
- 过渡帧、CRT 小字、游戏 HUD 和部分小号界面文字未完整转录。没有根据 OCR 或第三方描述推断人物身份、图形含义或旁白原文。
- 未独立核定音乐 BPM、曲名或是否普遍卡拍，`rhythm` 保留 `null`。
