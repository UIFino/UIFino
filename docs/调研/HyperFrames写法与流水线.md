# HyperFrames 写法与流水线

- 状态：已定稿
- 最近更新：2026-12-02
- 用途：给我们的视频生产 agent 一份查证过的 HyperFrames 写法手册（怎么写、怎么检查、怎么预览、怎么渲染，官方 AI skills 和组件目录怎么组织），写合成时不靠猜。
- 核对版本：CLI 包 `@hyperframes/cli` 0.10.8（[cli-package]），协议 Apache-2.0（[license]）。
- 取材方式：只读。官方文档全文（[llms-full]）、GitHub 主干源码、`registry/registry.json` 与 457 份条目清单。没查到的地方写「未查到」。

> 先纠正一个说法：官方一共发布 9 个 skill，其中「核心」只有 6 个，另外 3 个按需安装（[readme-skills]）。下文第 4 节按这个口径写。

---

## 1. 项目结构

### 1.1 文件布局

- `index.html` 是顶层合成，可以挂载其他合成；任何合成都能被嵌进另一个合成，没有特殊的「根类型」（[compositions]）。
- `compositions/` 放子场景（每个场景一个 html），`assets/` 放视频、音频、图片、字体（[compositions]）。
- `hyperframes.json` 在 `init` 时生成，记录注册表地址和安装路径：`paths.blocks` 默认 `compositions`，`paths.components` 默认 `compositions/components`，`paths.assets` 默认 `assets`（[cli]、[install-locations]）。
- `init` 还会写入 `AGENTS.md` 和内容相同的 `CLAUDE.md`，告诉编码 agent 怎么预览、检查、渲染（[cli]）。

### 1.2 根元素（合成根）

| 属性 | 是否必需 | 含义 |
| --- | --- | --- |
| `data-composition-id` | 必需 | 合成唯一 ID，必须与 `window.__timelines` 的键一致 |
| `data-start="0"` | 顶层根必需 | 合成起点 |
| `data-width` / `data-height` | 必需 | 画布像素尺寸 |
| `data-duration` | 通常需要 | 总时长（秒）。显式写了就是渲染长度，脚本和变量都改不了它 |
| `data-no-timeline` | 仅无时间线的合成 | 不写则每次渲染白等 `player-ready-timeout`（默认 45 秒），lint 报 `missing_data_no_timeline` |

来源：[html-schema]。可选的 `data-fps`：CLI 取根上的 `data-fps`，没有就用 30 fps（[rendering]）。新片默认 1920×1080、30 fps（[skill-hyperframes]）。

### 1.3 片段（clip）属性

| 属性 | 说明 |
| --- | --- |
| `id` | 必需，稳定且全工程唯一（渲染时按 ID 注入帧） |
| `class="clip"` | 官方 skill 契约要求每个定时元素都带；schema 页写的是「推荐」，`.clip` 规则同时提供全画幅盒子 |
| `data-start` | 必需，秒，或相对表达式 `clip-id`、`clip-id + 0.5`、`clip-id - 0.5`（空格必需；写错、找不到、成环会悄悄变成 0） |
| `data-duration` | DOM 片段和嵌套合成必需；图片默认 3 秒；视频音频默认取素材长度 |
| `data-track-index` | 只是浏览器编辑器里的显示行，渲染完全不读，也不防重叠 |

来源：[html-schema]、[data-attributes]、[format-ref]。

要点：
- **轨道不是图层。** 前后遮挡只靠 CSS `z-index`（[data-attributes]）。
- 片段显示区间是 `[start, start+duration)`，落在结束点上的末态不会被渲染，所以末态要提前一点到位（[skill-hyperframes]）。
- 负 `z-index` 可能被不透明的祖先背景盖住，父元素加 `isolation: isolate`（[data-attributes]）。

### 1.4 嵌套合成与变量

外部文件写法（路径从**工程根目录**算起，不是从引用文件算起）（[compositions]、[html-schema]）：

```html
<div id="pricing-scene" data-composition-id="pricing"
     data-composition-src="compositions/pricing.html"
     data-start="4" data-duration="6" data-track-index="1"
     data-width="1920" data-height="1080"></div>
```

子文件所有内容（样式、标记、脚本）都要包在 `<template>` 里，样式根写 `#root`，时间线用 `window.__timelines["pricing"]` 注册（[html-schema]、[format-ref]）。

- 宿主 id、场景根 id、时间线键三者必须一致，否则每个场景白等 45 秒再出静态帧（[format-ref]）。
- 子场景里用 `fromTo`，不要用 `from`：宿主会反复 seek 子场景，`from` 只记录一次起点，回拖会漂（[format-ref]）。
- 不要把子时间线 `add()` 到父时间线，运行时自己驱动（[gsap-guide]、[format-ref]）。
- 宿主 `data-duration` 是场景槽位；子时间线更短就停在末帧，槽位更短就被截断（[html-schema]）。
- 变量：在 `<html>` 或场景根上用 `data-composition-variables` 声明 `[{id,type,label,default}]`，类型有 `string`、`number`、`color`、`boolean`、`enum`；宿主用 `data-variable-values='{"title":"..."}'` 传值；免脚本绑定用 `data-var-text`、`data-var-src`、CSS `var(--id)`；逻辑里用 `window.__hyperframes.getVariables()`（[html-schema]、[format-ref]、[compositions]）。变量改不了根的 `data-duration`（[format-ref]）。

### 1.5 图片、视频、音频、字体怎么引用

- 素材都放进工程里，路径写 `assets/...`，**不要**前导 `/`，子合成里也一样（[skill-hyperframes]、[media]）。脚本里自己拼的路径不会被改写，要用 `window.__hyperframes.assetUrl()`（[compositions]）。
- 视频：`<video src="./assets/demo.mp4" data-start data-duration muted playsinline>`；带声音的视频写 `data-has-audio="true"` 且不加 `muted`，两者必居其一，否则 lint 报 `video_missing_muted`（[html-schema]）。
- 音频：每个 `<audio>` 必须有 `id`，否则不进混音；不要加 `crossorigin`（[skill-hyperframes]）。
- 剪辑属性：`data-media-start`（素材内偏移，video/audio 用它；嵌套合成用 `data-playback-start`）、`data-playback-rate`（0.1 到 10）、`data-volume`（最大 3.98）、`data-fade-in`、`data-fade-out`（[html-schema]）。
- **绝不**调用 `play()`、`pause()`，也不设 `currentTime`；视频要移动缩放，动画它外面的包装层，不要直接动 `<video>` 的宽高（[html-schema]、[help]）。
- 字体：自带可按名字直接用的有 Inter、Montserrat、Outfit、Nunito、Oswald、League Gothic、Archivo Black、Space Mono、IBM Plex Mono、JetBrains Mono、EB Garamond、Playfair Display、Source Code Pro、Noto Sans JP、Roboto、Open Sans、Lato、Poppins；其他字体必须 `@font-face` 指向 `assets/fonts/` 里的文件，否则 lint 报 `font_family_without_font_face`；只写 `local()` 的字体云端渲染找不到（[format-ref]）。脚本创建的文字用到的字体，在测量前要 `document.fonts.load('700 64px "Face"', text)`（[gsap-guide]）。
- 单个合成 HTML 超过 16 MB 会被拒绝（`COMPOSITION_TOO_LARGE`），图片和字体不要内联成 base64（[rendering]）。

---

## 2. 动画模型

### 2.1 GSAP（主要运行时）

```html
<script>
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  tl.fromTo("#title", { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 0.2);
  window.__timelines.main = tl;   // 键 = data-composition-id，且在加完所有 tween 之后再注册
</script>
```

来源：[gsap-guide]、[html-schema]。规则：
- 时间线必须 `{ paused: true }`、有限长、注册在 `window.__timelines`。重要 tween 写显式位置；两端都重要时用 `fromTo()`（[gsap-guide]）。
- 异步建时间线（比如等字体）要在回调末尾才注册，不要先注册空时间线（lint `gsap_timeline_registered_before_async_build`）（[html-schema]）。
- 动 transform 和 opacity，不要反复动 `top/left/width/height`；不要对 `.clip` 本身 tween `display`、`visibility`、`autoAlpha`，要动它的子元素；不要给被 GSAP 动的元素再写 CSS `transform`（[skill-hyperframes]）。
- 有限重复：`repeat: Math.max(0, Math.floor(duration / cycle) - 1)`；随机用种子化的小 PRNG（如 mulberry32）；两条时间线不要动同一元素的同一属性（[runtimes]）。

### 2.2 明令禁止的东西

| 禁止项 | 依据 |
| --- | --- |
| `requestAnimationFrame` | lint 错误 `requestanimationframe_in_composition`（[lint-rules]） |
| `Date.now`、不带种子的 `Math.random`、`gsap.utils.random`、`"random(...)"` | lint 错误 `non_deterministic_code`（[lint-rules]） |
| `repeat: -1` | 声明了有限 `data-duration` 时是警告，否则是错误 `gsap_infinite_repeat`（[lint-rules]） |
| 渲染中途 fetch、系统定时器 | determinism 页的明文规则（[determinism]） |
| CSS `transition` | **警告**（不是错误）`css_transition_used`：跑在浏览器时钟上，无法跨 worker 确定性 seek；`transition: none` 和零时长允许（[lint-rules]）。官方做法：class 切换保留状态，视觉变化放进暂停的 GSAP 时间线 |
| 在脚本里按时间显示或隐藏 clip | 框架已经按 data 属性做了，脚本再做会打架（[compositions]） |

### 2.3 其他运行时（官方支持）

CSS `@keyframes`（自动发现，要有限次数、`animation-fill-mode: both`）、WAAPI（`element.animate(…, {fill:"both"})` 然后 `pause()`）、Lottie / dotLottie（`autoplay:false`，必设 `loop`，实例推进 `window.__hfLottie`）、anime.js v4（`autoplay:false`，推进 `window.__hfAnime`）、Three.js / WebGPU / p5 / canvas（在 `hf-seek` 事件里用 `e.detail.time` 画帧，根上必须写 `data-duration`）（[runtimes]）。frame-adapters 页另列了 TypeGPU（[frame-adapters]）。3D 要有真实光照和镜头时，官方建议明说「Three.js via the adapter」，CSS 透视在光照场景里发平（[prompting-overview]）。

### 2.4 seek 怎么工作

渲染不「播放」。每一帧：`time = floor(frame) / fps`（整数运算），适配器 `seekFrame(frame)` 把所有动画挪到该时刻，再用 Chrome 的 `HeadlessExperimental.beginFrame` 一次抓取，最后 FFmpeg 编码并混音（[determinism]）。自定义运行时监听 `hf-seek`：

```js
window.addEventListener("hf-seek", (e) => { renderAt(e.detail.time); });
renderAt(0);
```

（[runtimes]）。预览是实时播放，会卡；渲染是逐帧，不丢帧（[determinism]、[performance]）。

### 2.5 内置转场、镜头、运动模糊

- **转场**：有官方包 `@hyperframes/shader-transitions`，`init({ scenes, transitions:[{time, shader:"domain-warp", duration:0.8}] })`，GPU 着色器；支持名单见 `SHADER_NAMES`（[shader-transitions]）。注册表里另有 CSS 转场和 14 个着色器转场块（见第 5 节）。
- **镜头**：没有内置「相机」对象。镜头移动 = 在场景内的包装层上 tween `scale`、`x`、`y`（不要动被计时的媒体元素本身）（[motion-ref]）；现成的在注册表 `Camera` 分类（11 项，见第 5 节）。
- **运动模糊**：内置且默认关闭。根上加 `data-motion-blur="on"`，可调 `data-motion-blur-shutter`（默认 240，0 到 720）、`-phase`、`-samples`（2 到 64）、`-events`、`-tier`（`auto`/`filter`/`capture`）；预览和渲染共用；渲染时可 `--page-motion-blur off` 关掉（[motion-blur]）。代价：官方实测滤镜档渲染的 CPU 时间是无模糊的约 2 到 2.9 倍（[motion-blur]）。
- **色彩分级、颗粒、暗角**：不要用 CSS filter，走 `npx hyperframes media-treatment`（[skill-hyperframes]）。

---

## 3. CLI

要求：Node.js `>=22.19.0`（[cli-package]、[readme]）；渲染需要 FFmpeg 和 Chrome。无需全局安装，`npx hyperframes <命令>` 即可（[cli]）。命令以安装版本为准：`npx hyperframes help <命令>`；退出码 0 成功、1 失败、2 命令行用法错误（[cli]）。

### 3.1 FFmpeg 和 Chrome 怎么找

- **FFmpeg 不自带、不下载**，需要你自己装好（[help]、[readme]）。
- 查找顺序（源码注释写明）：环境变量 `HYPERFRAMES_FFMPEG_PATH`（ffprobe 对应 `HYPERFRAMES_FFPROBE_PATH`）→ 扫描 `PATH` → 常见目录 `/opt/homebrew/bin`、`/usr/local/bin`、`/usr/bin`、`/bin`、`/snap/bin` → 同级的 `@ffmpeg-installer` / `@ffprobe-installer` npm 包（旧版本，优先级最低）。**永远不会**取工程目录里的文件（[ff-binaries]）。环境变量指向不存在的文件会直接报错（[ffmpeg-engine]）。
- Windows 上 CLI 会优先选真实的 `ffmpeg.exe`，不选 `.cmd` 垫片（[changelog]，v0.7.36 条目）。
- 分段或多块拼接需要 FFmpeg 5.0 或更高（[cli]）。检查：`npx hyperframes doctor`（会列出 FFmpeg、FFprobe、Chrome、Docker 状态）（[cli]）。
- **Chrome**：渲染用 Chrome；`npx hyperframes browser ensure` 会找或下载，`browser path` 打印路径，`browser clear` 清缓存；`doctor` 显示「system or cached」，错误码 `chrome_not_found` 表示找不到且装不上（[cli]）。Chrome 的最低版本号：未查到。
- **Docker**：`render --docker`，固定 Chromium 版本、字体集和 FFmpeg 编码器，用于完全可复现的输出（[determinism]、[rendering]）。
- 不想装 Chrome 和 FFmpeg：`hyperframes cloud render`（HeyGen 云渲染，按积分计费）（[cli]）。

### 3.2 命令速查

| 目的 | 命令与关键参数 | 来源 |
| --- | --- | --- |
| 建项目 | `npx hyperframes init <dir> [--example <名>] [--resolution <预设>] [--video f] [--audio f] [--tailwind] [--non-interactive] [--skip-skills] [--skip-transcribe]`。无终端时自动非交互并建空白模板。分辨率预设：`landscape`(1920×1080)、`portrait`(1080×1920)、`square`(1080×1080)、`landscape-4k`、`portrait-4k`、`square-4k`、`landscape-1440p`、`portrait-1440p`、`square-1440p` | [cli]、[init-ref] |
| `init` 自带模板 | `blank`（默认）、`warm-grain`、`play-mode`、`swiss-grid`、`vignelli`、`decision-tree`、`kinetic-type`、`product-promo`、`nyt-graph`（后八个即 `registry.json` 里 8 个 `hyperframes:example`） | [init-ref]、[registry-json] |
| 预览 | `npx hyperframes preview [dir] [--port 3002] [--open/--no-open] [--background] [--foreground] [--status --json] [--list]`；默认端口 3002；非交互 shell 自动后台启动并复用同项目预览；改 `index.html` 和子合成热更新 | [cli] |
| 静态检查 | `npx hyperframes lint [dir] [--json] [--verbose]`：只读 HTML，不开浏览器；错误必须修，警告多半是真问题，信息默认隐藏。只检查 `index.html` 及其挂载的文件 | [cli]、[lint-rules] |
| 浏览器检查 | `npx hyperframes check [dir] [--json] [--snapshots] [--at t1,t2] [--strict] [--samples N] [--no-contrast] [--no-craft] [--safe-zone tiktok\|reels\|shorts\|standard\|off]`：先 lint，再开浏览器查运行时报错、布局溢出遮挡、动作断言、WCAG AA 对比度、手艺警告（`line_unread`、`dead_stretch`、`text_below_floor`、`first_frame_empty`、`film_silent`、`blank_span`）、音频。**取代**已弃用的 `validate`、`inspect`、`layout` | [cli]、[review-ref] |
| 抽帧 | `npx hyperframes snapshot [dir] --at 2.9,10.4 \| --frames N \| --range a,b \| --composition <id> [--zoom '#sel'] [--review] [--against ref.mp4]`，输出到 `.hyperframes/artifacts/snapshots/<id>/`；`--review` 出节拍、接缝、手机宽度三张联系表 | [cli] |
| 查看关键帧 | `npx hyperframes keyframes --json [--selector '#id']`、`--shot motion.png` | [motion-ref] |
| 渲染 | `npx hyperframes render [--output f] [--composition html] [--format mp4\|webm\|mov\|gif\|png-sequence\|hls] [--fps N] [--quality draft\|looks\|delivery\|standard\|high] [--resolution 预设] [--docker] [--workers N] [--gpu] [--crf N] [--video-bitrate 10M] [--start s --end s] [--variables '{json}' \| --variables-file f \| --batch rows.json] [--strict \| --strict-all] [--page-motion-blur off] [--chroma-subsampling 444]` | [cli]、[rendering] |
| 目录 | `npx hyperframes catalog [--type block\|component] [--tag t] [--query "英文描述"] [--json] [--on-device] [--human-friendly]`。没有 `hyperframes registry` 命令；`catalog` 不列 example | [cli]、[skill-registry]、[init-ref] |
| 安装条目 | `npx hyperframes add <名\|标签> [--dir d] [--json] [--no-clipboard]`；标签会装该标签下所有块；依赖先装；`minCliVersion` 不够会提示升级；绝不安装 `.ts/.tsx/.jsx/.cjs` | [cli] |
| 拉风格模板 | `npx hyperframes templates pull <slug> [--dir d]`：**需要 HyperFrames Pro 账号**，可选 `collage-explainer`、`finance-explainer`、`animated-science-explainer`、`3d-brand-explainer`、`3d-true-crime`；拉取不扣积分 | [cli] |
| 云渲染 | `hyperframes auth login` 后 `hyperframes cloud render <dir> [--fps] [--quality draft\|standard\|high] [--format mp4\|webm\|mov] [--resolution 1080p\|4k] [--no-wait] [--dry-run] [--variables]`；另有 `cloud list/get/delete`；工程 zip 上限 200 MB；也有自有 AWS 的 `lambda` 系列和 `cloudrun` | [cli] |
| 体检 | `npx hyperframes doctor [--json]`（只读，不改任何东西）、`benchmark` | [cli] |

### 3.3 渲染细节

- 输出路径：不写 `--output` 时是 `renders/<项目>_<日期>_<时间>.<扩展名>`（[cli]）。
- 质量档：`draft`（评审用）、`looks`（默认，CRF 16，1080p 下视觉无损）、`delivery` 等于 `high`、`standard`、`high`；`--crf` 与 `--video-bitrate` 互斥，MOV 不接受二者（[cli]、[rendering]）。
- 分辨率：渲染时 `--resolution` 靠 Chrome 缩放，宽高比必须一致、放大必须整数倍；4K 约慢 4 倍、文件大 3 到 5 倍，且不能与 HDR 同用（[cli]、[rendering]）。
- 透明：WebM（VP9 带 alpha，只有浏览器能解 alpha）或 MOV（ProRes 4444，剪辑软件用）；根和 body 不能有不透明背景；整屏成片没必要做透明（[rendering]）。
- MP4 色度默认 4:2:0，细字和 UI 可能发虚；`--chroma-subsampling 444` 出母版（慢约 2 倍，很多播放器不支持）（[rendering]）。
- 同一用户账号同一时间只跑一个本地渲染，后来的会排队；`HYPERFRAMES_RENDER_LOCK=off` 才并行（[cli]）。
- 渲染成片带两条容器元数据 `hyperframes_renderer`、`hyperframes_version`，可用 `ffmpeg -map_metadata -1 -c copy` 去掉（[rendering]）。
- 流程官方推荐：`lint` → `check` → `render`；迭代用 `--quality draft`，定稿再出高质量（[rendering]、[performance]）。

---

## 4. 官方 AI skills

安装：Claude Code 用插件 `claude plugin marketplace add heygen-com/hyperframes` + `claude plugin install hyperframes@hyperframes`（[faq]）；其他 agent 用 `npx skills add heygen-com/hyperframes` 选 Core Skills，或无人值守用 `npx hyperframes skills update`（装核心集）、`npx hyperframes skills check`（[skills-guide]）。skill 随 CLI 版本走同一个 release tag（[cli]）。

### 4.1 九个 skill

| skill | 类别 | 管什么 |
| --- | --- | --- |
| `/hyperframes` | 核心，必须先读 | 渲染契约、工作循环、各类片型的参考（格式、运动、造型、字幕、整片、分镜） |
| `/hyperframes-cli` | 核心 | 按工作分类的 CLI：建项目、检查、看帧、改时间线、预览、本地或云渲染、分享、历史 |
| `/hyperframes-registry` | 核心 | 约 450 个现成块与组件，手写任何有名字的视觉效果前先搜这里 |
| `/media-use` | 核心 | 音乐、音效、图片、图标、Logo、旁白、数字人、生成视频、转写、抠像、调色，混音 |
| `/reverse-any-video` | 核心 | 把现有视频逆向重建成可编辑工程，逐帧对照原片 |
| `/style-sampling` | 核心 | 五种成熟风格出新一集（需 Pro，见第 3 节 `templates pull`） |
| `/figma` | 按需 | 导入 Figma 资源、令牌、组件、分镜帧 |
| `/slideshow` | 按需 | 幻灯片，产出是可翻页的 deck，不是 MP4 |
| `/remotion-to-hyperframes` | 按需 | 从 Remotion 等迁入，逐帧核对 |

来源：[readme-skills]、[skills-guide]。另有 6 个仓库内部 skill（如 `seam-craft`、`motion-doctrine`、`oversized-cursor`、`cut-the-curve`、`captions-overlay`、`changelog-video`）默认不发布（[readme-skills]、[skills-guide]）。

### 4.2 `/hyperframes` 对 agent 的 12 条契约（原文大意，最重要的在前）

1. 每个定时元素有 `class="clip"`、`data-start`、`data-duration`；显示 `[start, start+duration)`；`data-track-index` 只是编辑器行，层叠用 `z-index`。
2. 视频长度就是根的 `data-duration`；超出被截，提前结束停在末帧。
3. 每个合成建一条暂停时间线，tween 加完后注册：`window.__timelines["<id>"] = tl`。
4. 禁 `Date.now()`、不带种子的 `Math.random()`、网络请求、定时器、`repeat: -1`；所有可见内容都是时间线时间的函数。
5. 不 tween `.clip` 的 `display`、`visibility`、`autoAlpha`；动它的子元素；嵌套层用 `autoAlpha` 隐藏，不用 `visibility`。
6. 被 GSAP 动的元素不写 CSS `transform`；动 transform，不动 `left/top/width/height`。
7. 永不 `play()`、`pause()`、seek 媒体；有声视频 `data-has-audio="true"`，否则 `muted`。
8. 每个 `<audio>` 要有 `id`；媒体不加 `crossorigin`；给 `<video>` 计时，不给它的包装层计时。
9. 只有自带字体能按名字用，其他要 `@font-face` 指向 `assets/fonts/`。
10. 素材路径 `assets/...`，不带前导 `/`。
11. 调色、颗粒、模糊、暗角走 `media-treatment`，不用 CSS filter。
12. 场景文件把样式、标记、脚本都放进 `<template>`，根样式写 `#root`。

另有工作规矩（[skill-hyperframes]）：
- 手写具名效果、转场、字幕样式、图表、卡片之前**先搜注册表**。
- 新片先问清再做：超过约 15 秒、有叙事的片，先给三个不同的故事线，再写 `SPEC.md`（每个形容词落成数字、按名字禁用默认套路、按帧写镜头）。
- 最后一次编辑之后必须跑 `check --json`，修掉所有错误、权衡所有警告；整片再跑 `snapshot --review` 并写 `REVIEW.md`。
- 展示真实的东西（产品界面、品牌 Logo、真实地点的图像），只画没有来源的东西。
- 一个场景一个子合成，id 简短可读；文案、品牌色、可替换媒体做成变量；内容放进 90% 动作安全框，字幕和关键字放进 80% 标题安全框（Studio 自己画参考线，不要自己加）。

### 4.3 提示指南摘要（[prompting-overview]）

- 一句话就够；越想精确控制的东西，越要写具体。
- 强提示的骨架：`[route]` 路由（`/hyperframes`）、`[spec]` 时长与分辨率、`[beats]` 带时间戳的节拍、`[copy]` 逐字引用的屏幕文案（用 `/` 表示换行，不引用就会被改写）、`[technique]` 点名的注册表块（只固定技法，块带的演示内容会被改写）、`[negatives]` 否定项（「无旁白」不等于「静音」，要静音写「no audio」）。
- 每个节拍里的五个槽位：element、motion、layout、style、timing。
- 指定程度三档：情绪词、样式令牌（具体色值、纹理名）、完整视觉规格。3D 和时序（「4.2 秒前淡出，4.2 秒出现」）必须写死。
- 迭代：一次只改一个变量；一次加一层；失控就剥到最简再逐层加；用绝对数值（「点半径 = 行距的 25%」）代替相对说法；写明哪些不要动。
- 不要做：要 React/Vue 组件、对社交短片要 4K 60fps、不带 `/hyperframes`、粘贴整屏报错日志、「use my logo」（要给路径）、对逐字稿硬定时长。

---

## 5. 目录（catalog）

### 5.1 条目字段

注册表入口 `registry/registry.json` 只是名单：`{ "$schema", "name", "homepage", "items": [{name, type}], "catalogArtifact" }`，共 456 项：210 块（`hyperframes:block`）、238 组件（`hyperframes:component`）、8 示例（`hyperframes:example`）（[registry-json]）。每个条目在 `registry/blocks/<名>/registry-item.json` 或 `registry/components/<名>/registry-item.json`。

[registry-schema] 规定：必需 `name`（kebab-case）、`type`、`title`、`description`、`files`；可选 `tags`、`author`、`authorUrl`、`sourcePrompt`、`license`（SPDX）、`minCliVersion`、`deprecated`、`dimensions{width,height}`、`duration`（秒，大于 0）、`registryDependencies`、`preview{video,poster}`、`relatedSkill`。`files[]` 每项有 `path`、`target`（落在工程内的路径，禁止 `..` 和绝对路径）、`type`（`hyperframes:composition`、`:asset`、`:snippet`、`:style`、`:timeline`），可选 `url`（CDN 二进制）。**组件不得声明 `dimensions` 和 `duration`**。

我在 457 份实际条目里统计到，还有这些字段（schema 摘录里未见，是否正式支持：未查到）：`variables`（231 份）、`jobs`/`family`/`profile`（125）、`syncPoints`（88）、`evidence`（114）、`stability`（19）、`params`（16）、`controls`（5）、`textureGroups`（1）；`license` 只有 40 份写了，`author` 50 份写了。

### 5.2 块与组件如何参数化、如何接入

- **块**：独立合成，自带 `data-composition-id`、尺寸、时长、GSAP 时间线。`add` 装到 `compositions/<名>.html`，在宿主里挂载（[wiring-blocks]、[skill-registry]）：

```html
<div data-composition-id="data-chart" data-composition-src="compositions/data-chart.html"
     data-start="2" data-duration="15" data-track-index="1" data-width="1920" data-height="1080"
     data-variable-values='{"title":"…"}'></div>
```

- **组件**：片段，没有自己的尺寸和时长，从宿主继承。旧写法是打开 `compositions/components/<名>.html`，把标记、样式、脚本复制进自己的场景（[wiring-components]）；较新的组件（如 `push-in`）带 `variables` 声明，页面给出的用法也是用 `data-composition-src` + `data-variable-values` 挂载，例如 `{"text":"Focus","intensity":"standard"}`（[push-in-page]）。以条目页和文件头注释为准。
- 参数覆盖：`data-variable-values`（单次挂载）；变量有 `role`（如 `content`、`motion`）；颜色和字体变量应指向品牌值（[skill-registry]、[push-in-json]）。
- 卡点类块的击点时间取自 `npx hyperframes beats --json`，减去挂载点的 `data-start`（[skill-registry]）。
- 条目 id 前缀要保留，避免两个条目冲突；官方建议「取最大的合适单元，再改」（[skill-registry]）。
- 条目是提示里被「改写内容、保留技法」的起点，不是即插即用成品（[prompting-overview]）。

### 5.3 分类与数量

数据来自官方文档目录页（按页面标题统计，合计 448 项，与 210 块加 238 组件相符）（[catalog-index]）：

| 一级分类 | 二级分类（数量） | 小计 |
| --- | --- | --- |
| 3D | 3D motion（7）、3D objects（4） | 11 |
| Carousels | 轮播（25） | 25 |
| Text & captions | Captions（17）、Typography & Text（45）、Lower Thirds（12） | 74 |
| Code | Code Animations（9）、Code Snippets（3） | 12 |
| Transitions | Shader Transitions（14）、CSS Transitions（17） | 31 |
| Data & charts | Data（18） | 18 |
| Cursors | 光标（14） | 14 |
| Motion & effects | Motion Primitives（29）、Effects（57）、Camera（11） | 97 |
| Surfaces | Texture（14）、HTML-in-Canvas（12） | 26 |
| Blocks | 背景、徽标、手绘等杂项块（47） | 47 |
| Scenes & demos | Showcases（23）、Product Demo（20）、Social Overlays（11）、Motion Scenes（39） | 93 |

### 5.4 适合产品发布 / 宣传片的 40 项

预览链接规则：每项的目录页是 `https://hyperframes.heygen.com/catalog/<blocks|components>/<名>`，页面内含预览视频和源码；表里标「块」的用 `blocks`，标「组」（组件）的用 `components`。清单里有直接视频地址的另列。以下描述为我根据官方一句话简介的转述。

**镜头运动**

| # | 条目 | 说明 |
| - | --- | --- |
| 1 | [push-in](https://hyperframes.heygen.com/catalog/components/push-in) 组 | 居中标题经一次缓慢连续的镜头推进获得焦点，变量 `text`、`intensity` |
| 2 | [camera-shake](https://hyperframes.heygen.com/catalog/components/camera-shake) 组 | 手持、长焦、机架三类程序化镜头抖动，九种实测档位 |
| 3 | [pull-back-reveal](https://hyperframes.heygen.com/catalog/components/pull-back-reveal) 组 | 先停在数据细节，再一次减速拉远露出标题 |
| 4 | [ui-focus-zoom](https://hyperframes.heygen.com/catalog/components/ui-focus-zoom) 组 | 整屏 App 界面落定后，镜头缩放平移到某个锚点 |
| 5 | [pan-stations](https://hyperframes.heygen.com/catalog/components/pan-stations) 组 | 沿一排功能站点横向平移的镜头 |
| 6 | [cursor-zoom-follow](https://hyperframes.heygen.com/catalog/components/cursor-zoom-follow) 组 | 录屏式自动缩放，镜头提前推向下一次点击并跟随光标 |
| 7 | [camera-dolly-zoom](https://hyperframes.heygen.com/catalog/blocks/camera-dolly-zoom) 块 | 希区柯克式推轨变焦，镜头移动同时视场反向变化，4 秒 |

**文字出现**

| # | 条目 | 说明 |
| - | --- | --- |
| 8 | [headline-slam](https://hyperframes.heygen.com/catalog/components/headline-slam) 组 | 重磅标题缩入画面，三帧确定性抖动落定 |
| 9 | [focus-blur-resolve](https://hyperframes.heygen.com/catalog/components/focus-blur-resolve) 组 | 从重度模糊到清晰的对焦感文字，再柔和模糊退场 |
| 10 | [per-word-rise](https://hyperframes.heygen.com/catalog/components/per-word-rise) 组 | 词或字母逐个从模糊升起变清晰 |
| 11 | [kinetic-type-swap](https://hyperframes.heygen.com/catalog/components/kinetic-type-swap) 组 | 一句话固定不动，其中一个词槽像老虎机一样滚动换词 |
| 12 | [marker-highlight](https://hyperframes.heygen.com/catalog/components/marker-highlight) 组 | 文字落定后一笔手绘记号笔（高亮、圈、下划线） |
| 13 | [titlecard-lockup](https://hyperframes.heygen.com/catalog/components/titlecard-lockup) 组 | 平静的标题卡：等宽小标题淡入，字标居中落定 |
| 14 | [text-shimmer](https://hyperframes.heygen.com/catalog/components/text-shimmer) 组 | 静态标题上一道干净的高光扫过 |

**转场**

| # | 条目 | 说明 |
| - | --- | --- |
| 15 | [cinematic-zoom](https://hyperframes.heygen.com/catalog/blocks/cinematic-zoom) 块（[视频](https://static.heygen.ai/hyperframes-oss/docs/images/catalog/blocks/cinematic-zoom.mp4)） | 着色器转场，强烈缩放模糊 |
| 16 | [whip-pan](https://hyperframes.heygen.com/catalog/blocks/whip-pan) 块（[视频](https://static.heygen.ai/hyperframes-oss/docs/images/catalog/blocks/whip-pan.mp4)） | 着色器转场，模拟快速甩镜 |
| 17 | [light-leak](https://hyperframes.heygen.com/catalog/blocks/light-leak) 块（[视频](https://static.heygen.ai/hyperframes-oss/docs/images/catalog/blocks/light-leak.mp4)） | 着色器转场，电影漏光叠加 |
| 18 | [flash-through-white](https://hyperframes.heygen.com/catalog/blocks/flash-through-white) 块（[视频](https://static.heygen.ai/hyperframes-oss/docs/images/catalog/blocks/flash-through-white.mp4)） | 着色器转场，白闪交叉过渡 |
| 19 | [cut-the-curve](https://hyperframes.heygen.com/catalog/components/cut-the-curve) 组 | 速度匹配的定向硬切：出场主体加速离开，入场主体减速进入 |
| 20 | [match-cut](https://hyperframes.heygen.com/catalog/components/match-cut) 组 | 圆形加速后单帧硬切场景，入场圆形与之吻合 |
| 21 | [zoom-through-transition](https://hyperframes.heygen.com/catalog/components/zoom-through-transition) 组 | 穿过焦点卡片缩放进入下一场景 |
| 22 | [iris-reveal](https://hyperframes.heygen.com/catalog/components/iris-reveal) 组 | 圆形 clip-path 从指定原点展开，露出状态 B |

**App / 网站展示**

| # | 条目 | 说明 |
| - | --- | --- |
| 23 | [app-showcase](https://hyperframes.heygen.com/catalog/blocks/app-showcase) 块（[视频](https://static.heygen.ai/hyperframes-oss/docs/images/catalog/blocks/app-showcase.mp4)） | 三块悬浮手机屏的健身 App 展示，5.5 秒，1920×1080 |
| 24 | [browser-device-stage](https://hyperframes.heygen.com/catalog/components/browser-device-stage) 组 | 通用 App 界面放进令牌化的设备外壳（浏览器、窗口或手机） |
| 25 | [device-frame-stage](https://hyperframes.heygen.com/catalog/components/device-frame-stage) 组 | 手机或平板样机作为场景道具，带可放任意内容的屏幕槽 |
| 26 | [parallax-device-dive](https://hyperframes.heygen.com/catalog/components/parallax-device-dive) 组 | 手机升起，镜头推过屏幕进入分层界面 |
| 27 | [sticky-mock-swap](https://hyperframes.heygen.com/catalog/components/sticky-mock-swap) 组 | 固定的产品样机跨状态交叉淡入，配合文字说明切换 |

**光标与界面演示**

| # | 条目 | 说明 |
| - | --- | --- |
| 28 | [oversized-cursor](https://hyperframes.heygen.com/catalog/components/oversized-cursor) 组 | 「看这里」大光标：3.5 倍 macOS 箭头落在一个控件上点开并退场 |
| 29 | [agent-cursor](https://hyperframes.heygen.com/catalog/components/agent-cursor) 组 | AI 代理操作界面：光标带名字标签，逐步打字说明 |
| 30 | [cursor-drag-drop](https://hyperframes.heygen.com/catalog/components/cursor-drag-drop) 组 | 光标抓起任务卡，倾斜拖到新位置放下 |
| 31 | [press-ripple](https://hyperframes.heygen.com/catalog/components/press-ripple) 组 | 光标减速到达目标并点击，带按压涟漪 |
| 32 | [typed-prompt](https://hyperframes.heygen.com/catalog/components/typed-prompt) 组 | 提示词逐块打字，配确定性闪烁光标 |
| 33 | [ai-chat-reveal](https://hyperframes.heygen.com/catalog/blocks/ai-chat-reveal) 块 | 竖屏：键盘升起、输入提问、发送，AI 流式回复；19.3 秒，1080×1920。作者 Miao Yang |
| 34 | [notification-stack](https://hyperframes.heygen.com/catalog/components/notification-stack) 组 | 1 到 5 张通知卡按节拍滑入叠成一列，最新在上 |

**数据**

| # | 条目 | 说明 |
| - | --- | --- |
| 35 | [count-up](https://hyperframes.heygen.com/catalog/components/count-up) 组 | 令牌化统计数字计数，上升或下降后落定 |
| 36 | [chart-story](https://hyperframes.heygen.com/catalog/components/chart-story) 组 | 一张图按阅读顺序逐步生成，落在给定的精确数值上 |
| 37 | [bar-chart-race](https://hyperframes.heygen.com/catalog/blocks/bar-chart-race) 块 | 排名条随时间序列增长与超越，坐标轴随之缩放；12 秒，1920×1080 |

**字幕与收尾**

| # | 条目 | 说明 |
| - | --- | --- |
| 38 | [caption-highlight](https://hyperframes.heygen.com/catalog/components/caption-highlight) 组（[视频](https://static.heygen.ai/hyperframes-oss/registry/components/caption-highlight/preview-v2.mp4)） | 红色底色扫过当前词，TikTok 风格 |
| 39 | [caption-pill-karaoke](https://hyperframes.heygen.com/catalog/components/caption-pill-karaoke) 组（[视频](https://static.heygen.ai/hyperframes-oss/registry/components/caption-pill-karaoke/preview.mp4?v=1779051416)） | 胶囊容器，逐词卡拉 OK 式变色 |
| 40 | [cta-lockup](https://hyperframes.heygen.com/catalog/components/cta-lockup) 组 | 标准收尾锁定画面：行动语展开，强调色 CTA 胶囊弹出 |

没入选但值得留意：`lt-clean-bar`（简洁下三分之一）、`logo-outro`（Logo 收尾）、`toggle-flip`（超大开关）、`signup-flow`、`transitions-*` 一组 CSS 转场样片（[catalog-index]）。

---

## 6. 授权：我们复制并改写目录条目时

### 6.1 Apache-2.0 义务（[license]，标准 Apache 2.0 文本；不构成法律意见）

- 再分发源码或改写版本时，要附一份 License 文本。
- 被我们改过的文件要有显眼的「已修改」声明。
- 保留原有的版权、专利、商标、署名声明。
- 仓库**没有根目录 `NOTICE` 文件**（我查了完整文件树，只有 `LICENSE` 和 `CREDITS.md`；`NOTICE.md` 只出现在测试夹具目录里），所以没有需要转抄的 NOTICE 文本。
- 不授予使用 HeyGen / HyperFrames 商标的权利。官方 FAQ 明确写了可商用，但「素材（字体、音乐、素材片）保留自己的许可」（[faq]）。
- 我们的做法：每个条目文件头写一行来源、协议、改动说明，站点统一带一份 Apache-2.0 全文（落地建议见第 9 节）。

### 6.2 非 Apache-2.0 的条目与捆绑素材

- 条目清单里写了 `license` 的只有 40 份，另外 417 份没写；没写时是否一律按仓库 Apache-2.0 处理，文档没有明说，**未查到**，这里按推断处理。
- `Apache-2.0 AND MIT` 共 36 项，都是着色器块（`aurora`、`blob`、`chrome-orb`、`plasma`、`water` 等），随带 `lib/shaders.THIRD-PARTY-LICENSES.txt`（Shader Effects Inc. 的 shaders 4.0.0 为 MIT，typegpu 为 MIT 等）。复制这些块时要把该授权文件一起带上（[registry-items]、[shaders-license]）。
- `weight-wave`：`OFL-1.1`（Recursive 字体，随带 `OFL.txt`）。
- `caret-swap`：`MIT AND OFL-1.1`（作者 Remocn，字体 Geist）；`kinetic-center-build`：`MIT`（作者 Remocn）（[registry-items]）。
- 七个 3D 动效条目（`canopy-part-title`、`glass-shard-title`、`code-slice-hero`、`frost-sequence-camera-orbit`、`cuboid-carousel`、`orbit-card`、`wireframe-portal-title`）：经作者许可按仓库协议贡献；但它们带的依赖各有协议：three.js（MIT）、**GSAP 3.14.2 用的是 GSAP Standard License，文档自己注明「不是 OSI 开源协议」**、three-mesh-bvh 与 opentype.js（MIT）、Clipper（BSL-1.0）、d3-delaunay（ISC）、Geist、Archivo、Cormorant Garamond（OFL-1.1）、Poly Haven 的 HDR（CC0）；另有几张贴图「来源待向作者确认」（[credits]）。我们的库不建议直接收这七项，除非逐项过一遍。
- 随条目捆绑的字体：Inter、EB Garamond（两者带 LICENSE 文本）、Geist、Caveat、Courier Prime、Permanent Marker、Barlow Condensed、Archivo 等；除 Inter、EB Garamond、Recursive、Geist（见上）外，逐个的许可文本是否随附，未逐一核实。
- 其他捆绑素材，许可**未查到**：音效 wav（`apple-money-count`、`blue-sweater-intro-video`）、`blue-sweater-intro-video` 里的真人头像 `joe-sai-avatar.png`、`ios26-liquid-glass`、`macos-tahoe-liquid-glass`、`vfx-iphone-device` 的 iPhone / MacBook 三维模型、各块的演示背景图（54 张 jpg）。
- 含第三方真实品牌或人物的块不要直接进我们的库：`chatgpt-exchange`、`claude-exchange`、`x-post`、`spotify-card`、`reddit-post`、`instagram-follow`、`tiktok-follow`、`yt-*`、`macos-notification`、`heygen-avatar-promo-card`、`slack-notification-ad`、`nyc-paris-flight`、`north-korea-locked-down`（商标与肖像风险，是我们的判断；这些块对第三方商标的授权说明未查到）。
- CREDITS 还列了两项**不随条目分发**的第三方：`mediabunny`（MPL-2.0，仅 Studio 用）、Parakeet 语音识别模型（CC-BY-4.0，`models install parakeet` 才下载）（[credits]）。
- GSAP 在示例中从 jsDelivr CDN 引入（`gsap@3.14.2`，[html-schema]）；GSAP 本身的许可不是 OSI 协议，我们的站点页要不要加声明，需另行判断，**未查到**官方结论。

---

## 7. 性能与确定性的坑

### 7.1 慢的 CSS（[performance]）

- 大面积 `backdrop-filter` 和 `filter: blur()`、大量带阴影的元素同时动、遮罩（mask）、大尺寸图片。官方实测：同一合成，仅差一条 CSS 声明，渲染 25.0 秒对 9.8 秒（1920×1080，300 帧，三次中位数），像素对比画面无差别。具体是哪一条声明，文档没说，**未查到**。
- 静态模糊、纹理堆叠预先渲染成图；图片按交付尺寸缩放（1080p 合成用 3840×2160 以内的图就够）；动画回调里不要同时读写布局。
- 诊断：`npx hyperframes preview` 配 Chrome DevTools Performance，看 Paint、Layout、Script。
- 透明 WebM 走 VP9，CPU 重；`--vp9-cpu-used`（−8 到 8）换速度（[performance]）。
- 全屏线性渐变在深色底上会在 H.264 下出现色带，改用径向渐变、纯色或「纯色加局部光晕」；强调色透明度 5% 会在压缩里消失，做氛围用 15 到 25%（[look]）。

### 7.2 确定性（[determinism]、[help]、[motion-blur]）

- 禁：墙钟、无种子随机、渲染中 fetch。所有资源要在第一帧前加载好。
- 不同机器的字体和 Chrome 版本会让像素偏一格；要完全一致就 `render --docker`。
- 不同 worker 数、分块边界不影响像素（截图模式下）；**运动模糊是例外**，不同 worker 数输出不逐位相同（约 60 dB PSNR）。
- 用 `window.__hf.buildReady["<key>"]` 登记重型初始化（大模型、着色器编译）（[runtimes]）。
- 其他常见故障：空白或冻结场景＝时间线先于异步构建注册、`.clip` 被 tween `visibility`、宿主 id 与场景 id 不同；回拖残留＝嵌套层用了 `visibility`；接缝跳变＝出入场状态不一致（[motion-ref]）。

### 7.3 已知限制

- 渲染一次只跑一个（同账号排队）；多 worker 每个是一个 Chrome，约 256 MB；内存 8 GB 以下自动进入低内存模式（单 worker）（[cli]）。
- WSL2 里 Chrome 可能用不上显卡，渲染变慢数倍；在 Windows 原生 PowerShell 下运行（[help]）。
- HLS 不支持 HDR 和 `--gpu`；云渲染（`lambda`、`cloudrun`）暂不支持 HLS；4:4:4 不支持分布式渲染；HDR 不能与 4K 同用（[rendering]、[cli]）。
- 超大合成会被拒：单文件 16 MB、挂载合计 64 MB、10000 个挂载、100000 个元素；编译超时 10 分钟（[rendering]）。
- `frame adapter` 接口是实验性 v0 API，v1 前可能改（[frame-adapters]）。
- 运动模糊 `capture` 档会丢失移动物前面的任何东西、忽略 `mix-blend-mode`；`filter` 档对旋转和缩放只会变软不会拉丝（[motion-blur]）。
- 不要往 `<video>` 的宽高上直接做动画（会冻结），动包装层（[help]）。

---

## 8. 官方关于「看起来专业」的说法

- **真实胜过特效**：官方影片里，靠真实结果做的片，播放量约是重特效片的 10 倍；界面必须是真产品，一个虚构按钮就失去所有真用户（[launch-ref]）。
- **产品画面三步**：先交代工作区，再把要讲的动作隔离出来（放大到真实尺寸的 1.6 到 2 倍，1080p 下文字不小于 26 px），最后把结果放回原位；不要把一堆整页截图加标题当发布片（[launch-ref]）。
- **运动手艺**（[motion-ref]）：快速移动 0.3 到 0.6 秒，带运动模糊；到达用长尾缓出（`expo.out`、`power4.out`），相机运动和色彩泛起用 `power2.inOut`，穿越和退场用 `power3.in`；全片每处都用 0.5 秒的 `power2.out` 就是「像生成的」；弹簧阻尼比 0.7 到 0.85 显高级，低于 0.3 像卡通；位置和大小可以弹，透明度和颜色不弹；退场比入场短 40 到 50%；交错：字母相隔一帧、词 60 到 120 毫秒、列表项 40 到 80 毫秒；下一个元素在上一个完成 30 到 50% 时启动。
- **标题**：落定后保持完全静止；同一部片里入场方式要变化；文字高度占画面 4 到 9%，主角词占宽度 60 到 90%，强调色只给一个词；一行需要读的话停留约 0.5 秒加每词 0.3 秒，最后一句至少 2 秒（[motion-ref]）。
- **节奏**：蒙太奇每 0.13 到 0.8 秒一切；演示类一个构图停留 7 到 10 秒；平均镜头 1.8 到 3 秒；转场要有「原因」，整片用 3 到 5 种，硬切只用在场景内部，至多三分之一的接缝是硬切（[motion-ref]）。
- **光标**：占画面 4 到 7%，从画面外进入，点击当帧就引发下一件事（[launch-ref]）。
- **收尾**：标志在最后 5% 到 10% 落下，居中，占画面宽度 15 到 30%，「演」出来而不是淡入，再给真实的行动按钮或命令，停留 1.5 到 3 秒（[launch-ref]）。
- **「像生成出来的」清单**（要避免）：在标题和 UI 上用呼吸、漂浮、脉冲循环代替运动；标题落定后还在滑动缩放；每个场景同样的入场；所有元素都淡入加上滑；UI 上的弹跳；点击光圈；Logo 贴在角落；开场往输入框里打字；功能列表做成三张卡；标题压在变暗的截图上（[motion-ref]、[launch-ref]）。
- **造型**：先定下来再动手，数字化写进 `SPEC.md` 的 LOOK 行；Inter、Space Grotesk、Instrument Serif、Geist、JetBrains Mono 是「生成式设计的落点」，品牌用才用；品牌取自设计规范（`frame.md`、`design.md`、`DESIGN.md`）、真实网站（`npx hyperframes capture <url>`）、参考片的语法（只学语法不抄内容）（[look]）。
- **评审流程**：`check` 抓坏的，评审抓弱的。用手机宽度（360 px）的联系表检查所有要读的字能不能读；问题按 P0（读不懂、坏了）、P1（削弱）、P2（打磨）分级；不要给影片打分；写 `REVIEW.md`；失败时只剥离到最简再逐层加（[review-ref]）。

---

## 9. 给我们流水线的 10 条落地建议

1. **一条条目就是一个标准 HyperFrames 工程**：`index.html`、`compositions/`、`assets/`、`hyperframes.json`，根上写死 `data-composition-id`、`data-width`、`data-height`、`data-duration`、`data-fps="30"`；每个场景放进 `<template>`，宿主 id、场景根 id、时间线键三者同名。
2. **生产 agent 必须先装官方核心 skill**：`npx hyperframes skills update`，并在提示里固定写 `/hyperframes`；每次最后一步固定跑 `lint` 加 `check --json`（有警告也要在笔记里交代），整片再加 `snapshot --review`。
3. **门禁照搬官方三连**：`npx hyperframes doctor`、`lint`、`check --strict`，全绿才进下一步；`check` 与 `lint` 轻量，可在本机跑，渲染交给 cicd mac（按全局规则）。
4. **渲染命令固定**：`npx hyperframes render --output renders/<slug>.mp4 --fps 30 --quality looks`；评审稿用 `--quality draft`；要跨机器完全一致或在 CI 里跑，加 `--docker`；不要对社交成片开 4K、60fps。
5. **FFmpeg 的责任落在我们**：它不自带、不下载。cicd mac 和任何渲染机都要预装并在 `PATH` 里，或设 `HYPERFRAMES_FFMPEG_PATH` 与 `HYPERFRAMES_FFPROBE_PATH` 指向绝对路径；cicd mac 上是否已装：未查到，需向你确认（缺工具先问你，不自己装）。Chrome 用 `npx hyperframes browser ensure` 预热一次，避免渲染时首次下载。
6. **先搜注册表再手写**：agent 用 `npx hyperframes catalog --query "<英文描述>" --json`，选「最大且合适的单元」改写；我们的库只取第 5.4 节那类 Apache-2.0 且无第三方品牌的条目作种子，保留条目 id 前缀。
7. **版权清单入库**：每个我们产出的条目文件头写来源条目名、协议、「已修改」说明；站点带一份 Apache-2.0 全文；凡含 `Apache-2.0 AND MIT`（着色器块）、OFL（字体）的条目，把随附的 LICENSE 文本一起复制；七个 3D 条目、带真实品牌的块、带真人头像和不明来源贴图的块一律不入库。
8. **字体只用自带或本地文件**：自带的 18 个字体直接按名字用；其他字体放 `assets/fonts/` 并写 `@font-face`；不要写 `local()`，不要靠 Google Fonts 在线加载。素材一律 `assets/...` 相对路径，不依赖网络。GSAP 当前示例都是 jsDelivr 引入，渲染时断网是否仍可用：未查到，建议我们把 GSAP 固定版本（`gsap@3.14.2`）并随工程放一份本地副本，再自测断网渲染。
9. **用「变量」承载可复制的部分**：文案、品牌色、字体、素材路径做成 `data-composition-variables`，用户的 AI 工具只要改默认值或 `data-variable-values`，就能得到自己的版本；批量产出走 `render --variables-file` 或 `--batch`。
10. **专业感写进验收表**：按第 8 节把数字落进每条的 `SPEC.md`（缓动按角色选、转场要有原因且 3 到 5 种、标题落定即静止、文字高度 4 到 9%、最后一句停留不少于 2 秒），评审时必看手机宽度联系表；开场不用「往输入框打字」，结尾不用「Logo 贴角落」；每条先出一版 `draft` 给人看，再出定稿。

---

## 引用来源

[license]: https://github.com/heygen-com/hyperframes/blob/main/LICENSE
[credits]: https://github.com/heygen-com/hyperframes/blob/main/CREDITS.md
[readme]: https://github.com/heygen-com/hyperframes/blob/main/README.md
[readme-skills]: https://github.com/heygen-com/hyperframes#skills
[cli-package]: https://github.com/heygen-com/hyperframes/blob/main/packages/cli/package.json
[llms-full]: https://hyperframes.heygen.com/llms-full.txt
[html-schema]: https://hyperframes.heygen.com/reference/html-schema
[compositions]: https://hyperframes.heygen.com/concepts/compositions
[data-attributes]: https://hyperframes.heygen.com/concepts/data-attributes
[determinism]: https://hyperframes.heygen.com/concepts/determinism
[frame-adapters]: https://hyperframes.heygen.com/concepts/frame-adapters
[gsap-guide]: https://hyperframes.heygen.com/guides/gsap-animation
[performance]: https://hyperframes.heygen.com/guides/performance
[rendering]: https://hyperframes.heygen.com/guides/rendering
[media]: https://hyperframes.heygen.com/guides/media
[motion-blur]: https://hyperframes.heygen.com/guides/motion-blur
[lint-rules]: https://hyperframes.heygen.com/reference/lint-rules
[cli]: https://hyperframes.heygen.com/packages/cli
[help]: https://hyperframes.heygen.com/help
[faq]: https://hyperframes.heygen.com/faq
[skills-guide]: https://hyperframes.heygen.com/guides/skills
[prompting-overview]: https://hyperframes.heygen.com/prompting/overview
[shader-transitions]: https://hyperframes.heygen.com/packages/shader-transitions
[catalog-index]: https://hyperframes.heygen.com/_llms/catalog/catalog.txt
[push-in-page]: https://hyperframes.heygen.com/catalog/components/push-in
[changelog]: https://hyperframes.heygen.com/changelog
[registry-json]: https://github.com/heygen-com/hyperframes/blob/main/registry/registry.json
[registry-schema]: https://github.com/heygen-com/hyperframes/blob/main/docs/schema/registry-item.json
[registry-items]: https://github.com/heygen-com/hyperframes/tree/main/registry
[push-in-json]: https://github.com/heygen-com/hyperframes/blob/main/registry/components/push-in/registry-item.json
[shaders-license]: https://github.com/heygen-com/hyperframes/blob/main/registry/blocks/aurora/lib/shaders.THIRD-PARTY-LICENSES.txt
[ff-binaries]: https://github.com/heygen-com/hyperframes/blob/main/packages/parsers/src/ffBinaries.ts
[ffmpeg-engine]: https://github.com/heygen-com/hyperframes/blob/main/packages/engine/src/utils/ffmpegBinaries.ts
[skill-hyperframes]: https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/SKILL.md
[skill-registry]: https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes-registry/SKILL.md
[format-ref]: https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/references/format.md
[runtimes]: https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/references/runtimes.md
[motion-ref]: https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/references/motion.md
[look]: https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/references/look.md
[review-ref]: https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/references/review.md
[launch-ref]: https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/references/types/launch.md
[init-ref]: https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes-cli/references/init-and-scaffold.md
[install-locations]: https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes-registry/references/install-locations.md
[wiring-blocks]: https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes-registry/references/wiring-blocks.md
[wiring-components]: https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes-registry/references/wiring-components.md
