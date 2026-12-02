import { SITE_NAME } from "@/core/site";
import { buildSetupGuideMarkdown, SETUP_GUIDE_PATH } from "./setup";
import { buildDesignRulesMarkdown, buildVideoRulesMarkdown, GUIDE_PATHS } from "./skill";

export interface AiGuide {
  readonly id: string;
  readonly title: string;
  /** Site path of the Markdown document. */
  readonly path: string;
  readonly markdown: string;
}

/** Long-form guides published under `/md/guides/`. */
export function getAiGuides(): readonly AiGuide[] {
  return [
    {
      id: "setup",
      title: `Connect ${SITE_NAME} to a project`,
      path: SETUP_GUIDE_PATH,
      markdown: buildSetupGuideMarkdown()
    },
    {
      id: "design-rules",
      title: `${SITE_NAME} design rules`,
      path: GUIDE_PATHS.designRules,
      markdown: buildDesignRulesMarkdown()
    },
    {
      id: "video-rules",
      title: `${SITE_NAME} code-video rules`,
      path: GUIDE_PATHS.videoRules,
      markdown: buildVideoRulesMarkdown()
    }
  ];
}

export function findAiGuide(id: string): AiGuide | undefined {
  return getAiGuides().find((guide) => guide.id === id);
}
