// File templates for vnew. Headings mirror SKILL.md so writers and reviewers find the same sections.

export const DEFAULTS = {
  film: { duration: 15, label: '剧本' },
  shot: { duration: 5, label: '分镜' },
  motion: { duration: 3, label: '动效' },
};

export function entryJson({ layer, slug, width, height, fps, duration }) {
  return {
    $schema: '../../entry.schema.json',
    id: slug,
    layer,
    status: 'draft',
    title: { zh: '待填写', en: 'To be written' },
    summary: { zh: '待填写：一句话说明它是什么、什么时候用。', en: 'To be written: one sentence on what it is and when to use it.' },
    purposes: ['any'],
    platforms: ['any'],
    fit: { zh: ['待填写'], en: ['To be written'] },
    notFit: { zh: ['待填写'], en: ['To be written'] },
    tags: [],
    canvas: { width, height, fps, duration },
    rhythm: null,
    beats: [
      {
        id: 'main',
        start: 0,
        duration,
        purpose: { zh: '待填写', en: 'To be written' },
        visual: { zh: '待填写', en: 'To be written' },
      },
    ],
    params: [],
    uses: [],
    variables: [],
    sources: [],
    poster: Math.round((duration / 2) * 10) / 10,
    license: 'Apache-2.0',
  };
}

export const briefMd = (slug, layer, canvas) => `# BRIEF：${slug}

> 总控填写，写手不改。

## 层与用途
- 层：${layer}
- 用途：
- 平台：
- 时长与画幅：${canvas.duration} 秒，${canvas.width}x${canvas.height}，${canvas.fps} fps

## 这条要让 AI 学会什么

## 起点
- HyperFrames 目录条目：
- 引用的分镜 / 动效：

## 产品截图
- 用 \`content/videos/_assets/ui/\` 里的哪一张：

## 参考片
- 链接（只放链接，不搬运）：

## 必须做

## 不许做
`;

export const specMd = (slug, layer) => `# SPEC：${slug}

> 先写这份，再写代码。每个形容词落成数字。

## LOOK
- 色值（中性色最多 5 个，强调色 1 个）：
- 字体（最多 2 个族；用本地 @font-face，见 SKILL.md 第 3 节第 6 条：assets/fonts/noto-sans-sc.woff2、ibm-plex-sans.woff2；可选 noto-serif-sc、hanken-grotesk、instrument-sans、schibsted-grotesk）：
- 字号（最多 4 档，最小 28px，竖屏 32px）：
- 圆角（只用 0 / 8 / 16 / 24 和圆形，最多 3 档）：
- 阴影（两档）：

## MOTION
- 每类动作的缓动和时长：

## 逐拍节拍表
| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |
| --- | --- | --- | --- | --- | --- |
| main | 0 - | | | | |
${layer === 'film' ? '\n## 节奏\n- BPM：\n- 剪辑点落在第几拍：\n' : ''}
## 参数接线
> entry.json 里每个 param 一行：变量名、默认值、范围、声明在哪个场景根上、改它画面哪里变。没做成变量的，写明改哪个文件的哪个常量。

## 禁用项

## 已知取舍
> 门禁的警告不修就写在这里，一条一句理由（例如入场动效的 first_frame_empty）。
`;

export const promptMd = (slug) => `# PROMPT：${slug}

## 照抄复刻
> 给用户的 AI。告诉它用 \`/hyperframes\` 按本条目的节拍和参数复刻。

需要替换的地方：
-

## 只学手法
> 一句话说明手法本身和关键数字。
`;

export const noticeMd = (slug) => `# NOTICE：${slug}

条目本身按 Apache-2.0 发布。

## HyperFrames 目录条目
（用了哪些，写条目名；改过的文件头已写「来源：HyperFrames <条目名>，Apache-2.0，已修改」。没有就写「无」。）

## 字体
（自带字体写名称；放在 assets/fonts/ 的字体写名称、来源、许可。没有就写「无」。）

## 素材
（截图、图片、音频的来源与授权。没有就写「无」。）

## GSAP
动画使用 GSAP，遵循 GSAP 自己的免费许可（https://gsap.com/standard-license/）。
`;

/** `ground` / `ink` come from the brief's palette when vbrief scaffolds (plan.json), dark defaults otherwise. */
export function indexHtml({ width, height, fps, duration, ground = '#0e0f11', ink = '#f4f4f2' }) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${width}, height=${height}" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      :root {
        --ground: ${ground};
        --ink: ${ink};
      }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: ${width}px; height: ${height}px; overflow: hidden; background: var(--ground); }
      #root { position: relative; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-start="0"
      data-duration="${duration}"
      data-width="${width}"
      data-height="${height}"
      data-fps="${fps}"
    >
      <div
        id="intro"
        class="clip"
        data-composition-id="intro"
        data-composition-src="compositions/intro.html"
        data-start="0"
        data-duration="${duration}"
        data-track-index="0"
        data-width="${width}"
        data-height="${height}"
      ></div>
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`;
}

export function introHtml({ width, height, duration, ground = '#0e0f11', ink = '#f4f4f2' }) {
  const d = Math.max(0.6, Math.min(1.2, duration / 3));
  return `<template id="intro-template">
  <div data-composition-id="intro" data-width="${width}" data-height="${height}" data-duration="${duration}">
    <h1 id="intro-title">占位标题：换成本条的场景</h1>
    <p id="intro-sub">这个场景只是能过门禁的起点，写手用自己的场景文件替换它</p>
    <style>
      @font-face {
        font-family: "Noto Sans SC";
        src: url("assets/fonts/noto-sans-sc.woff2");
        font-weight: 100 900;
      }
      @font-face {
        font-family: "IBM Plex Sans";
        src: url("assets/fonts/ibm-plex-sans.woff2");
        font-weight: 100 700;
      }
      [data-composition-id="intro"] {
        position: relative;
        width: ${width}px;
        height: ${height}px;
        background: ${ground};
        overflow: hidden;
        font-family: "IBM Plex Sans", "Noto Sans SC", sans-serif;
      }
      [data-composition-id="intro"] #intro-title {
        position: absolute;
        left: 160px;
        top: 440px;
        color: ${ink};
        font-size: 120px;
        font-weight: 600;
        letter-spacing: -0.02em;
      }
      [data-composition-id="intro"] #intro-sub {
        position: absolute;
        left: 160px;
        top: 600px;
        color: ${ink};
        font-size: 64px;
        font-weight: 400;
      }
    </style>
    <script>
      (function () {
        const tl = gsap.timeline({ paused: true });
        tl.fromTo("#intro-title", { y: 40 }, { y: 0, duration: ${d}, ease: "expo.out" }, 0.1);
        window.__timelines = window.__timelines || {};
        window.__timelines["intro"] = tl;
      })();
    </script>
  </div>
</template>
`;
}

export const hyperframesJson = `{
  "$schema": "https://hyperframes.heygen.com/schema/hyperframes.json",
  "registry": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry",
  "paths": {
    "blocks": "compositions",
    "components": "compositions/components",
    "assets": "assets"
  },
  "media": {
    "autoProxy": true
  }
}
`;
