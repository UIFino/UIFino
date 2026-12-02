"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Repeat } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/primitives/button";
import { SegmentedControl } from "@/components/primitives/segmented";
import { cn } from "@/lib/cn";
import type { VideoLibraryEntry } from "@/registry/videos";
import { formatSeconds } from "../shared/format";

type Speed = 0.5 | 1;

export interface VideoPlayerProps {
  readonly entry: VideoLibraryEntry;
}

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  );
}

/** Native video + frame stepping, 0.5x / 1x, loop, and a key-frame strip that seeks to each beat. */
export function VideoPlayer({ entry }: VideoPlayerProps) {
  const t = useTranslations("videos");
  const isZh = useLocale() === "zh";
  const videoRef = useRef<HTMLVideoElement>(null);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<Speed>(1);
  const [loop, setLoop] = useState(true);
  const [failed, setFailed] = useState(false);

  const { fps, duration } = entry.canvas;

  const seek = useCallback(
    (to: number) => {
      const v = videoRef.current;
      if (!v) return;
      v.currentTime = Math.min(Math.max(0, to), Math.max(0, (v.duration || duration) - 0.001));
      setTime(v.currentTime);
    },
    [duration]
  );

  const step = useCallback(
    (frames: number) => {
      const v = videoRef.current;
      if (!v) return;
      v.pause();
      // land in the middle of the target frame so rounding never shows the neighbour
      const frame = Math.round(v.currentTime * fps) + frames;
      seek((frame + 0.5) / fps);
    },
    [fps, seek]
  );

  useEffect(() => {
    const v = videoRef.current;
    if (v) v.playbackRate = speed;
  }, [speed]);

  // follow the playhead frame by frame while playing
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      const v = videoRef.current;
      if (v) setTime(v.currentTime);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  // ← / → step one frame whenever the focus is on the page body or inside the player
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || isEditable(e.target)) return;
      const target = e.target;
      const inPlayer =
        target instanceof HTMLElement && target.closest("[data-video-player]") !== null;
      if (target !== document.body && !inPlayer) return;
      e.preventDefault();
      step(e.key === "ArrowLeft" ? -1 : 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) void v.play().catch(() => undefined);
    else v.pause();
  };

  const activeBeat =
    entry.beats.find((b) => time >= b.start && time < b.start + b.duration) ?? entry.beats.at(-1);

  return (
    <div data-video-player className="min-w-0">
      <div className="relative border border-hairline bg-code">
        {failed ? (
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={entry.media.poster}
              alt=""
              className="block aspect-video w-full object-contain opacity-40"
            />
            <div
              role="alert"
              className="absolute inset-0 flex items-center justify-center text-sm font-medium text-ink"
            >
              {t("videoFailed")}
            </div>
          </div>
        ) : (
          <video
            ref={videoRef}
            src={entry.media.video}
            poster={entry.media.poster}
            controls
            playsInline
            preload="metadata"
            loop={loop}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onSeeked={(e) => setTime(e.currentTarget.currentTime)}
            onError={() => setFailed(true)}
            className="block max-h-[70vh] w-full bg-code"
            style={{ aspectRatio: `${entry.canvas.width} / ${entry.canvas.height}` }}
          />
        )}
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Button
          size="icon"
          variant="hairline"
          onClick={() => step(-1)}
          aria-label={t("stepBack")}
          title={`${t("stepBack")} (←)`}
          disabled={failed}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          size="icon"
          variant="hairline"
          onClick={togglePlay}
          aria-label={playing ? t("pause") : t("play")}
          disabled={failed}
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
        <Button
          size="icon"
          variant="hairline"
          onClick={() => step(1)}
          aria-label={t("stepForward")}
          title={`${t("stepForward")} (→)`}
          disabled={failed}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
        <span className="min-w-[96px] font-mono text-xs text-muted tabular-nums">
          {formatSeconds(Math.round(time * 100) / 100)}s / {formatSeconds(duration)}s
        </span>
        <span className="font-mono text-xs text-subtle tabular-nums">
          {t("frame")} {Math.min(Math.floor(time * fps + 0.0001), Math.round(duration * fps) - 1)}
        </span>
        <div className="ml-auto flex items-center gap-2">
          <SegmentedControl<Speed>
            ariaLabel={t("speed")}
            options={[
              { value: 0.5, label: "0.5x" },
              { value: 1, label: "1x" }
            ]}
            value={speed}
            onChange={setSpeed}
          />
          <Button
            size="sm"
            variant="hairline"
            aria-pressed={loop}
            onClick={() => setLoop((v) => !v)}
            className={cn(loop && "border-accent-border text-accent-text")}
          >
            <Repeat className="h-3.5 w-3.5" />
            {t("loop")}
          </Button>
        </div>
      </div>

      <ol className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {entry.beats.map((beat) => {
          const active = beat.id === activeBeat?.id;
          const label = isZh ? beat.purpose.zh : beat.purpose.en;
          return (
            <li key={beat.id} className="w-[148px] shrink-0">
              <button
                type="button"
                onClick={() => seek(beat.start + 0.001)}
                aria-current={active}
                title={label}
                className={cn(
                  "block w-full cursor-pointer border text-left transition-colors duration-130",
                  active
                    ? "border-accent-border bg-surface-hover"
                    : "border-hairline bg-surface hover:border-strong"
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={beat.frame}
                  alt=""
                  loading="lazy"
                  className="block aspect-video w-full border-b border-hairline object-cover"
                />
                <span className="block px-2 py-1.5">
                  <span className="block truncate text-[11.5px] font-medium text-ink">{label}</span>
                  <span className="block font-mono text-[10.5px] text-muted tabular-nums">
                    {formatSeconds(beat.start)}–{formatSeconds(beat.start + beat.duration)}s
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
