import { ChatWorkbench } from "../components/chat-workbench";
import { ParchmentDeskShell } from "../components/shell";

export function ParchmentChatView({
  mode,
  isZh = false,
  onNavigate
}: {
  readonly mode?: "dark" | "light";
  readonly isZh?: boolean;
  readonly onNavigate?: (path: string) => void;
}) {
  return (
    <ParchmentDeskShell activePath="/" mode={mode} isZh={isZh} onNavigate={onNavigate}>
      <ChatWorkbench isZh={isZh} onNavigate={onNavigate} />
    </ParchmentDeskShell>
  );
}

export default function ChatPage() {
  return <ParchmentChatView />;
}
