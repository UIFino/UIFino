import { Dices } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState, type KeyboardEvent, type ReactNode } from "react";
import { EmptyState } from "@/components/patterns/state-views";
import { Button } from "@/components/primitives/button";
import { SegmentedControl } from "@/components/primitives/segmented";
import { NativeSelect } from "@/components/primitives/select";
import { RangeSlider } from "@/components/primitives/slider";
import { bool, num, str } from "@/core/tools/params";
import type { ToolParamDef, ToolParamValue, ToolParamValues } from "@/core/tools/types";
import { randomSeed } from "./use-tool-values";

type Lang = "zh" | "en";

type ToggleLabels = Readonly<{ on: string; off: string }>;

const FIELD_CLASS = "font-mono-ui h-7 w-full min-w-0 border border-hairline bg-code px-2 text-xs text-ink focus-visible:border-accent-border";

function commitOnEnter(event: KeyboardEvent<HTMLInputElement>) {
  if (event.key === "Enter" && !event.nativeEvent.isComposing) {
    event.preventDefault();
    event.currentTarget.blur();
  }
}

interface ValueFieldProps<T> {
  readonly label: string;
  readonly value: T;
  readonly onChange: (value: T) => void;
}

function ColorField({ label, value, onChange }: ValueFieldProps<string>) {
  const [draft, setDraft] = useState<{ readonly base: string; readonly text: string }>();
  const text = draft?.base === value ? draft.text : value;

  function commit() {
    const hex = text.trim().replace(/^#/, "");
    if (/^[0-9a-f]{6}$/i.test(hex)) onChange(`#${hex.toLowerCase()}`);
    setDraft(undefined);
  }

  return (
    <div className="flex min-w-0 items-center gap-2">
      <div
        className="relative size-7 shrink-0 border border-hairline focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-accent-text"
        style={{ backgroundColor: value }}
      >
        <input
          type="color"
          aria-label={label}
          value={value}
          onChange={(event) => {
            setDraft(undefined);
            onChange(event.target.value);
          }}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
        />
      </div>
      <input
        aria-label={`${label} (HEX)`}
        spellCheck={false}
        autoComplete="off"
        pattern="#?[0-9a-fA-F]{6}"
        className={FIELD_CLASS}
        value={text}
        onChange={(event) => setDraft({ base: value, text: event.target.value })}
        onBlur={commit}
        onKeyDown={commitOnEnter}
      />
    </div>
  );
}

function SeedField({ label, value, onChange }: ValueFieldProps<number>) {
  const t = useTranslations("tools");
  const [draft, setDraft] = useState<{ readonly base: number; readonly text: string }>();

  return (
    <div className="flex min-w-0 items-center gap-2">
      <input
        type="number"
        aria-label={label}
        inputMode="numeric"
        min={0}
        max={999_999}
        step={1}
        className={FIELD_CLASS}
        value={draft?.base === value ? draft.text : value}
        onChange={(event) => setDraft({ base: value, text: event.target.value })}
        onBlur={(event) => {
          const number = event.currentTarget.valueAsNumber;
          if (Number.isFinite(number)) onChange(number);
          setDraft(undefined);
        }}
        onKeyDown={commitOnEnter}
      />
      <Button
        size="icon"
        className="size-7 shrink-0"
        aria-label={`${t("generator.shuffle")} · ${label}`}
        title={`${t("generator.shuffle")} · ${label}`}
        onClick={() => onChange(randomSeed(value))}
      >
        <Dices className="size-4" aria-hidden="true" />
      </Button>
    </div>
  );
}

interface ParamRowProps {
  readonly def: ToolParamDef;
  readonly values: ToolParamValues;
  readonly lang: Lang;
  readonly toggleLabels: ToggleLabels;
  readonly onChange: (value: ToolParamValue) => void;
}

function ParamRow({ def, values, lang, toggleLabels, onChange }: ParamRowProps) {
  const label = def.label[lang];
  if (def.kind === "number") {
    const value = num(values, def.id);
    return (
      <RangeSlider
        label={label}
        title={label}
        value={value}
        valueDisplay={`${value}${def.unit ?? ""}`}
        min={def.min}
        max={def.max}
        step={def.step}
        onChange={onChange}
        className="min-w-0 text-xs [&>div>span:first-child]:truncate [&>div>span:last-child]:shrink-0"
      />
    );
  }

  let display: string;
  let control: ReactNode;
  switch (def.kind) {
    case "color": {
      const value = str(values, def.id);
      display = value;
      control = <ColorField label={label} value={value} onChange={onChange} />;
      break;
    }
    case "select": {
      const value = str(values, def.id);
      const options = def.options.map((option) => ({ value: option.value, label: option.label[lang] }));
      display = options.find((option) => option.value === value)?.label ?? value;
      control = options.length > 0 && options.length <= 4 ? (
        <SegmentedControl
          ariaLabel={label}
          className="justify-self-start"
          options={options.map((option) => ({
            value: option.value,
            label: <span className="truncate" title={option.label}>{option.label}</span>
          }))}
          value={value}
          onChange={onChange}
          itemClassName="min-w-0 max-w-full"
        />
      ) : (
        <NativeSelect
          aria-label={label}
          className="w-full min-w-0 truncate text-xs"
          value={value}
          disabled={!options.length}
          onChange={(event) => onChange(event.target.value)}
        >
          {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </NativeSelect>
      );
      break;
    }
    case "toggle": {
      const value = bool(values, def.id) ? "on" : "off";
      display = toggleLabels[value];
      control = (
        <SegmentedControl
          ariaLabel={label}
          className="justify-self-start"
          options={[
            { value: "on", label: toggleLabels.on },
            { value: "off", label: toggleLabels.off }
          ]}
          value={value}
          onChange={(next) => onChange(next === "on")}
        />
      );
      break;
    }
    case "seed": {
      const value = num(values, def.id);
      display = String(value);
      control = <SeedField label={label} value={value} onChange={onChange} />;
      break;
    }
  }

  return (
    <div className="grid min-w-0 gap-1.5">
      <div className="flex min-w-0 justify-between gap-2 text-xs">
        <span className="min-w-0 truncate text-muted" title={label}>{label}</span>
        <span className="font-mono-ui max-w-1/2 truncate text-ink" title={display}>{display}</span>
      </div>
      {control}
    </div>
  );
}

interface ParamPanelProps {
  readonly defs: readonly ToolParamDef[];
  readonly values: ToolParamValues;
  readonly onChange: (def: ToolParamDef, value: ToolParamValue) => void;
}

export function ParamPanel({ defs, values, onChange }: ParamPanelProps) {
  const lang = useLocale() === "zh" ? "zh" : "en";
  const t = useTranslations("tools");
  const tCommon = useTranslations("common");
  const toggleLabels = { on: t("generator.toggleOn"), off: t("generator.toggleOff") };

  if (defs.length === 0) return <EmptyState title={tCommon("emptyResult")} />;

  return (
    <div className="grid min-w-0 content-start gap-4 p-5">
      {defs.map((def) => (
        <ParamRow
          key={def.id}
          def={def}
          values={values}
          lang={lang}
          toggleLabels={toggleLabels}
          onChange={(value) => onChange(def, value)}
        />
      ))}
    </div>
  );
}
