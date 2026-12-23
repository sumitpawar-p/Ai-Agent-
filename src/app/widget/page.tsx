"use client";
import { useEffect, useState } from "react";
import { ChatWindow, type Branding } from "@/components/chat/chat-window";
import { siteAgent } from "@/components/chat/floating-widget";
import { api, usingMock } from "@/lib/api";

/** Rendered inside the iframe that public/widget.js injects into customer websites. */
export default function WidgetPage() {
  const [agent, setAgent] = useState<Branding>();
  const [problem, setProblem] = useState("");
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("agent") ?? siteAgent.id;
    // With a real backend, replace this with a public GET /v1/public/agents/{id} (branding only).
    api.listAgents().then((list) => {
      const found = list.find((a) => a.id === id);
      if (found?.enabled) setAgent(found);
      else if (usingMock && !found) setAgent(siteAgent);
      else setProblem("This assistant is currently unavailable.");
    }).catch(() => setProblem("This assistant couldn't be loaded."));
  }, []);
  if (problem) return <p className="p-6 text-sm">{problem}</p>;
  if (!agent) return <p className="p-6 text-sm text-muted-foreground">Loading…</p>;
  return <div className="h-dvh"><ChatWindow agent={agent} onClose={() => window.parent.postMessage("citewise:close", "*")} /></div>;
}
