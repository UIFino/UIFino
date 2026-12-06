"use client";

import { useState, type CSSProperties } from "react";
import { Award, Check, Flame, Music2, Sparkles, Trophy, Volume2 } from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import { BEAT_PADS, LEAGUE_PLAYERS, QUEST_ISLANDS, type QuestIsland } from "./data";

export function GamifiedDuoShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  const [islandId, setIslandId] = useState<QuestIsland["id"]>("syncopation");
  const [pads, setPads] = useState<readonly boolean[]>([true, false, true, true]);
  const [xp, setXp] = useState<number>(1395);
  const [streakDays, setStreakDays] = useState<number>(18);
  const [checkState, setCheckState] = useState<"idle" | "correct" | "retry">("idle");
  const [dailyMinutes, setDailyMinutes] = useState<5 | 15 | 25>(15);

  const activeIsland = QUEST_ISLANDS.find((q) => q.id === islandId) ?? QUEST_ISLANDS[0]!;

  const selectIsland = (q: QuestIsland) => {
    setIslandId(q.id);
    setPads(q.targetPattern);
    setCheckState("idle");
  };

  const togglePad = (index: number) => {
    setPads((prev) => prev.map((on, i) => (i === index ? !on : on)));
    setCheckState("idle");
  };

  const verifyGroove = () => {
    const matched = pads.every((val, idx) => val === activeIsland.targetPattern[idx]);
    if (matched) {
      if (checkState !== "correct") {
        setXp((v) => v + activeIsland.xpReward);
        setStreakDays((d) => (d === 18 ? 19 : d));
      }
      setCheckState("correct");
    } else {
      setCheckState("retry");
    }
  };

  const chunkyCardStyle: CSSProperties = {
    backgroundColor: palette.surface,
    border: `2px solid ${palette.border}`,
    borderRadius: `${p.cardRadiusPx}px`,
    boxShadow: p.cardShadow
  };

  const primaryLipBtnStyle: CSSProperties = {
    backgroundColor: p.actionBg,
    color: p.actionFg,
    border: `2px solid ${p.actionBg}`,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: p.buttonShadow
  };

  const secondaryLipBtnStyle: CSSProperties = {
    backgroundColor: palette.surface,
    color: palette.ink,
    border: `2px solid ${palette.border}`,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: `0 3px 0px ${palette.border}`
  };

  return (
    <div
      className="flex min-h-full w-full shrink-0 flex-1 flex-col"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily: p.fontBodyCss
      }}
    >
      <div className="mx-auto flex w-full max-w-[1180px] flex-1 flex-col gap-6 px-4 py-5 @3xl:gap-8 @3xl:px-8 @3xl:py-7">
        <header
          className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 @3xl:px-6"
          style={chunkyCardStyle}
        >
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-9 w-9 items-center justify-center font-extrabold"
                style={{
                  backgroundColor: p.signalBg,
                  color: p.signalFg,
                  borderRadius: `${p.ctrlRadiusPx}px`,
                  boxShadow: p.buttonShadow
                }}
              >
                <Music2 className="h-4 w-4 stroke-[2.5]" />
              </span>
              <span className="text-[18px] font-extrabold tracking-[-0.02em]">POLYBEAT</span>
            </div>

            <nav
              className="hidden items-center gap-6 text-[13.5px] font-bold @3xl:flex"
              style={{ color: palette.muted }}
            >
              <span style={{ color: palette.ink }}>{isZh ? "课程地图" : "Learn"}</span>
              <span>{isZh ? "听音靶场" : "Practice"}</span>
              <span>{isZh ? "翡翠联赛" : "Leagues"}</span>
              <span>{isZh ? "家庭会员" : "Super"}</span>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className="inline-flex h-9 items-center gap-1.5 px-3 text-[13px] font-extrabold tabular-nums"
              style={{
                backgroundColor: isDark ? "#3B2610" : "#FFF7ED",
                color: isDark ? "#FDBA74" : "#C2410C",
                border: `2px solid ${isDark ? "#9A3412" : "#FDBA74"}`,
                borderRadius: "999px"
              }}
            >
              <Flame className="h-4 w-4 fill-current" />
              {isZh ? `${streakDays} 天连胜` : `${streakDays}d Streak`}
            </span>

            <span
              className="inline-flex h-9 items-center gap-1.5 px-3 text-[13px] font-extrabold tabular-nums"
              style={{
                backgroundColor: isDark ? "#132F20" : "#F0FDF4",
                color: p.accentText,
                border: `2px solid ${p.accentBorder}`,
                borderRadius: "999px"
              }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {xp} XP
            </span>
          </div>
        </header>

        <section className="overflow-hidden" style={chunkyCardStyle}>
          <div className="grid grid-cols-1 @3xl:grid-cols-[1.06fr_0.94fr]">
            <div className="flex flex-col justify-between gap-6 p-6 @3xl:p-8">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 text-[12px] font-extrabold"
                    style={{
                      backgroundColor: "#FEF08A",
                      color: "#713F12",
                      border: "2px solid #EAB308",
                      borderRadius: "999px"
                    }}
                  >
                    <Trophy className="h-3.5 w-3.5" />
                    {isZh ? "每日五分钟闯关学乐理" : "5-Minute Bite-Sized Music Quests"}
                  </span>
                </div>

                <h1 className="text-[27px] leading-[1.18] font-extrabold tracking-[-0.025em] text-balance @3xl:text-[36px]">
                  {isZh
                    ? "告别枯燥五线谱，像玩节奏积木一样练出敏锐好耳朵！"
                    : "Master groove, chords, and ear training through playful hands-on beats."}
                </h1>

                <p className="text-[14.5px] leading-[1.65] font-medium" style={{ color: palette.muted }}>
                  {isZh
                    ? "每一关只需拍击四颗清脆厚边鼓垫，即时听辨波萨诺瓦切分、爵士七和弦与合成器音色，轻松守住每日连胜火苗。"
                    : "Tap tactile rhythm pads, solve visual chord puzzles, and climb the weekly Emerald League without dry textbook drills."}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <span className="text-[12.5px] font-extrabold" style={{ color: palette.muted }}>
                  {isZh ? "设定每日闯关目标" : "Pick Your Daily Rhythm Goal"}
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {([
                    { min: 5 as const, zh: "轻松 · 5 分钟", en: "Casual · 5m" },
                    { min: 15 as const, zh: "进阶 · 15 分钟", en: "Steady · 15m" },
                    { min: 25 as const, zh: "狂热 · 25 分钟", en: "Intense · 25m" }
                  ]).map((goal) => {
                    const active = dailyMinutes === goal.min;
                    return (
                      <button
                        key={goal.min}
                        type="button"
                        onClick={() => setDailyMinutes(goal.min)}
                        className="cursor-pointer px-3 py-2.5 text-[12.5px] font-extrabold transition-transform active:translate-y-[2px]"
                        style={
                          active
                            ? {
                                backgroundColor: p.accentSoft,
                                color: p.accentText,
                                border: `2px solid ${palette.accent}`,
                                borderRadius: `${p.ctrlRadiusPx}px`,
                                boxShadow: `0 3px 0px ${palette.accent}`
                              }
                            : secondaryLipBtnStyle
                        }
                      >
                        {isZh ? goal.zh : goal.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={verifyGroove}
                  className="inline-flex h-12 cursor-pointer items-center gap-2 px-6 text-[14.5px] font-extrabold tracking-wide transition-transform active:translate-y-[2px]"
                  style={primaryLipBtnStyle}
                >
                  <span>{isZh ? "立即开始今日闯关" : "Start Today's Quest"}</span>
                </button>
                <span className="text-[12.5px] font-bold" style={{ color: palette.muted }}>
                  {isZh
                    ? `已完成今日目标 80%（${dailyMinutes} 分钟档）`
                    : `80% toward your ${dailyMinutes}-min daily chest`}
                </span>
              </div>
            </div>

            <div
              className="flex flex-col justify-between gap-4 overflow-hidden border-t p-6 @3xl:border-t-0 @3xl:border-l @3xl:p-7"
              style={{
                borderColor: palette.border,
                backgroundColor: palette.elevated,
                color: palette.ink
              }}
            >
              <div className="flex items-center justify-between text-[12.5px] font-extrabold">
                <span style={{ color: palette.muted }}>
                  {isZh ? "第三章 · 浮空合成器群岛" : "Unit 3 · Floating Synth Archipelago"}
                </span>
                <span
                  className="px-2.5 py-0.5 text-[11.5px]"
                  style={{
                    backgroundColor: p.accentSoft,
                    color: p.accentText,
                    border: `2px solid ${p.accentBorder}`,
                    borderRadius: "999px"
                  }}
                >
                  {isZh ? "双倍经验时段" : "2x XP Boost"}
                </span>
              </div>

              <div className="flex items-center justify-center overflow-hidden py-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/styles/gamified-duo/hero-rhythm-island.png"
                  alt={isZh ? "音乐节拍闯关浮空小岛" : "3D musical rhythm quest island"}
                  className="block aspect-[16/9] w-full object-contain drop-shadow-sm"
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {QUEST_ISLANDS.map((q) => {
                  const selected = q.id === islandId;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => selectIsland(q)}
                      className="flex cursor-pointer flex-col items-start gap-1 p-2.5 text-left transition-transform active:translate-y-[2px]"
                      style={{
                        backgroundColor: selected ? p.accentSoft : palette.surface,
                        border: `2px solid ${selected ? palette.accent : palette.border}`,
                        borderRadius: `${p.ctrlRadiusPx}px`,
                        boxShadow: `0 3px 0px ${selected ? palette.accent : palette.border}`
                      }}
                    >
                      <span className="text-[12px] font-extrabold" style={{ color: palette.ink }}>
                        {isZh ? q.title.zh : q.title.en}
                      </span>
                      <span className="text-[11px] font-bold tabular-nums" style={{ color: palette.muted }}>
                        {q.completedLessons}/{q.totalLessons} · +{q.xpReward} XP
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 @3xl:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col justify-between gap-5 overflow-hidden p-6" style={chunkyCardStyle}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <Volume2 className="h-4 w-4" style={{ color: p.accentText }} />
                  <h2 className="text-[19px] font-extrabold">
                    {isZh
                      ? `互动闯关台 · ${activeIsland.title.zh}`
                      : `Interactive Beat Check · ${activeIsland.title.en}`}
                  </h2>
                </div>
                <p className="mt-1 text-[13.5px] font-medium" style={{ color: palette.muted }}>
                  {isZh ? activeIsland.prompt.zh : activeIsland.prompt.en}
                </p>
              </div>

              <span
                className="px-3 py-1 text-[12px] font-extrabold tabular-nums"
                style={{
                  backgroundColor: p.accentSoft,
                  color: p.accentText,
                  border: `2px solid ${p.accentBorder}`,
                  borderRadius: "999px"
                }}
              >
                +{activeIsland.xpReward} XP
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 @2xl:grid-cols-4">
              {BEAT_PADS.map((pad) => {
                const active = pads[pad.idx] ?? false;
                return (
                  <button
                    key={pad.idx}
                    type="button"
                    onClick={() => togglePad(pad.idx)}
                    className="flex cursor-pointer flex-col items-center justify-between gap-2 p-4 text-center transition-transform active:translate-y-[2px]"
                    style={{
                      backgroundColor: active
                        ? isDark
                          ? "#1E3A2A"
                          : pad.tintLight
                        : palette.elevated,
                      border: `2px solid ${active ? pad.borderLight : palette.border}`,
                      borderRadius: `${p.cardRadiusPx}px`,
                      boxShadow: `0 4px 0px ${active ? pad.borderLight : palette.border}`
                    }}
                  >
                    <span
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-extrabold"
                      style={{
                        backgroundColor: active ? pad.borderLight : palette.surface,
                        color: active ? "#FFFFFF" : palette.muted
                      }}
                    >
                      {pad.idx + 1}
                    </span>
                    <span className="font-mono text-[15px] font-black tracking-wide">
                      {pad.syllable}
                    </span>
                    <span className="text-[12px] font-bold" style={{ color: palette.muted }}>
                      {isZh ? pad.voice.zh : pad.voice.en}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-3 border-t-2 pt-4"
              style={{ borderColor: palette.border }}
            >
              <div className="text-[13.5px] font-extrabold">
                {checkState === "correct" ? (
                  <span className="inline-flex items-center gap-1.5" style={{ color: p.accentText }}>
                    <Check className="h-4 w-4 stroke-[3]" />
                    {isZh
                      ? `节拍全中！获得 +${activeIsland.xpReward} XP 连胜奖励！`
                      : `Spot on! +${activeIsland.xpReward} XP added to your chest!`}
                  </span>
                ) : checkState === "retry" ? (
                  <span style={{ color: isDark ? "#FCA5A5" : "#DC2626" }}>
                    {isZh
                      ? "差一点点！对照上方题目提示调整亮起的鼓垫吧"
                      : "Almost! Match the highlighted pads in the prompt above"}
                  </span>
                ) : (
                  <span style={{ color: palette.muted }}>
                    {isZh
                      ? `当前已点亮 ${pads.filter(Boolean).length} / 4 颗节拍垫`
                      : `${pads.filter(Boolean).length} of 4 rhythm pads active`}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={verifyGroove}
                className="inline-flex h-11 cursor-pointer items-center gap-2 px-5 text-[13.5px] font-extrabold transition-transform active:translate-y-[2px]"
                style={primaryLipBtnStyle}
              >
                <span>{isZh ? "核对节拍答案" : "Check Answer"}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 overflow-hidden p-6" style={chunkyCardStyle}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4" style={{ color: "#EAB308" }} />
                <h2 className="text-[18px] font-extrabold">
                  {isZh ? "本周翡翠晋级榜" : "Weekly Emerald League"}
                </h2>
              </div>
              <span className="text-[12px] font-bold" style={{ color: palette.muted }}>
                {isZh ? "前 3 名晋级红宝石榜" : "Top 3 advance"}
              </span>
            </div>

            <div
              className="flex items-center gap-3 p-2.5"
              style={{
                backgroundColor: palette.elevated,
                border: `2px solid ${palette.border}`,
                borderRadius: `${p.ctrlRadiusPx}px`
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/styles/gamified-duo/mascot-metronome-totem.png"
                alt={isZh ? "几何节拍器吉祥物雕像" : "Rounded emerald metronome mascot"}
                className="h-14 w-18 shrink-0 object-contain"
              />
              <div className="text-[12.5px] leading-[1.45]">
                <div className="font-extrabold" style={{ color: palette.ink }}>
                  {isZh ? "节拍器队长提示" : "Coach Tempo Tip"}
                </div>
                <div className="font-medium" style={{ color: palette.muted }}>
                  {isZh
                    ? "再拿 85 XP 就能超越第一名登顶本周冠军！"
                    : "Earn 85 more XP today to claim #1 on the podium!"}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {LEAGUE_PLAYERS.map((pl) => {
                const liveXp = pl.highlight ? xp : pl.xp;
                return (
                  <div
                    key={pl.rank}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                    style={{
                      backgroundColor: pl.highlight ? p.accentSoft : palette.elevated,
                      border: `2px solid ${pl.highlight ? palette.accent : palette.border}`,
                      borderRadius: `${p.ctrlRadiusPx}px`
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[11.5px] font-black"
                        style={{
                          backgroundColor: pl.rank === 1 ? "#FACC15" : palette.surface,
                          color: pl.rank === 1 ? "#713F12" : palette.ink,
                          border: `1.5px solid ${palette.border}`
                        }}
                      >
                        {pl.rank}
                      </span>
                      <span className="text-[13px] font-extrabold">
                        {isZh ? pl.name.zh : pl.name.en}
                      </span>
                    </div>

                    <span className="font-mono text-[12.5px] font-extrabold tabular-nums" style={{ color: p.accentText }}>
                      {liveXp} XP
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
