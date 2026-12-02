import { ClientSetup } from "./client-setup";
import { PlainUrls } from "./plain-urls";
import { QuickStart } from "./quick-start";
import { RulePacks } from "./rule-packs";
import { Sandbox } from "./sandbox";
import { SectionSpacer } from "./section-frame";
import { ToolList } from "./tool-list";
import { Troubleshooting } from "./troubleshooting";

export function McpFeatureView() {
  return (
    <div>
      <QuickStart />
      <SectionSpacer />
      <ClientSetup />
      <SectionSpacer />
      <ToolList />
      <SectionSpacer />
      <Sandbox />
      <SectionSpacer />
      <RulePacks />
      <SectionSpacer />
      <PlainUrls />
      <SectionSpacer />
      <Troubleshooting />
    </div>
  );
}
