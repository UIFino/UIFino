"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { callMcpTool, type McpToolCallOutcome } from "@/core/mcp/client";
import { MCP_ENDPOINT_PATH } from "@/core/site";

export interface SandboxCall {
  readonly outcome: McpToolCallOutcome | null;
  readonly unreachable: boolean;
  readonly loading: boolean;
  readonly run: (tool: string, args: Readonly<Record<string, unknown>>) => Promise<void>;
}

export function useSandboxCall(): SandboxCall {
  const [outcome, setOutcome] = useState<McpToolCallOutcome | null>(null);
  const [unreachable, setUnreachable] = useState(false);
  const [loading, setLoading] = useState(false);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const run = useCallback(async (tool: string, args: Readonly<Record<string, unknown>>) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setLoading(true);
    try {
      const next = await callMcpTool(MCP_ENDPOINT_PATH, tool, args, controller.signal);
      if (controller.signal.aborted) return;
      setOutcome(next);
      setUnreachable(false);
      setLoading(false);
    } catch {
      if (controller.signal.aborted) return;
      setUnreachable(true);
      setLoading(false);
    }
  }, []);

  return { outcome, unreachable, loading, run };
}
