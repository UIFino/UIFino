import { ArtifactsGallery } from "../../components/artifacts-gallery";
import { ParchmentDeskShell } from "../../components/shell";

export function ParchmentArtifactsView({
  mode,
  isZh = false,
  onNavigate
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  return (
    <ParchmentDeskShell activePath="/artifacts" mode={mode} isZh={isZh} onNavigate={onNavigate}>
      <ArtifactsGallery isZh={isZh} onNavigate={onNavigate} />
    </ParchmentDeskShell>
  );
}

export default function ArtifactsPage() {
  return <ParchmentArtifactsView />;
}
