import { svgDataUri } from "@/core/tools";
import type { ToolStudioId } from "./studios";
import type { StaticCover, ToolCategoryId } from "./types";

const CURVE_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150"><path d="M20 130 C 90 130, 80 20, 180 20" fill="none" stroke="#e5e5e5" stroke-width="3"/><circle cx="20" cy="130" r="5" fill="#e5e5e5"/><circle cx="180" cy="20" r="5" fill="#e5e5e5"/></svg>';

/** Wall covers and categories for the five hand-built studios. */
export const STUDIO_CARDS: Readonly<
  Record<ToolStudioId, { readonly category: ToolCategoryId; readonly cover: StaticCover }>
> = {
  background: {
    category: "patterns",
    cover: {
      tone: "dark",
      stage: [
        ["background-color", "#101114"],
        [
          "background-image",
          "linear-gradient(rgb(255 255 255 / 0.08) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.08) 1px, transparent 1px)"
        ],
        ["background-size", "28px 28px"]
      ]
    }
  },
  shadow: {
    category: "surfaces",
    cover: {
      tone: "light",
      stage: [["background-color", "#e9e7e1"]],
      subject: {
        declarations: [
          ["width", "56%"],
          ["height", "52%"],
          ["border-radius", "14px"],
          ["background-color", "#ffffff"],
          [
            "box-shadow",
            "0 1px 2px rgb(27 26 23 / 0.06), 0 4px 8px rgb(27 26 23 / 0.06), 0 16px 32px rgb(27 26 23 / 0.08)"
          ]
        ]
      }
    }
  },
  colors: {
    category: "colors",
    cover: {
      tone: "light",
      stage: [
        [
          "background-image",
          "linear-gradient(90deg, #eef4ff 0 9.09%, #dbe7ff 0 18.18%, #bfd3ff 0 27.27%, #93b4fd 0 36.36%, #6690f8 0 45.45%, #4a6cf0 0 54.54%, #3a52dd 0 63.63%, #3042b4 0 72.72%, #2c3b8e 0 81.81%, #283670 0 90.9%, #1b2244 0)"
        ]
      ]
    }
  },
  typography: {
    category: "type",
    cover: {
      tone: "light",
      stage: [["background-color", "#f5f4f0"]],
      subject: {
        declarations: [
          ["font-size", "56px"],
          ["font-weight", "600"],
          ["letter-spacing", "-0.03em"],
          ["color", "#1b1a17"]
        ],
        text: "Aa 字"
      }
    }
  },
  motion: {
    category: "motion",
    cover: {
      tone: "dark",
      stage: [
        ["background-color", "#161618"],
        ["background-image", svgDataUri(CURVE_SVG)],
        ["background-repeat", "no-repeat"],
        ["background-position", "center"],
        ["background-size", "60% auto"]
      ]
    }
  }
};
