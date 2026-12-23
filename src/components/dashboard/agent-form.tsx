"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { api, type Agent } from "@/lib/api";

export const blankAgent: Agent = {
  id: "", name: "", description: "", model: "Claude", language: "English", enabled: true, color: "#2f4be0", logoUrl: "",
  instructions: "Answer only from the knowledge base. If the answer is not there, say so.", welcome: "Hello! How can I help?", suggestions: [], domains: [],
};

export function AgentForm({ agent, onDone }: { agent: Agent; onDone: () => void }) {
  const [v, setV] = useState(agent);
  const [suggestions, setSuggestions] = useState(agent.suggestions.join("\n"));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const bind = (k: "name" | "description" | "model" | "language" | "instructions" | "welcome" | "color" | "logoUrl") =>
    ({ value: v[k], onChange: (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value }) });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (v.name.trim().length < 3) next.name = "Use at least 3 characters.";
    if (v.instructions.trim().length < 10) next.instructions = "Describe how the agent should answer (10+ characters).";
    if (v.logoUrl && !/^https:\/\//.test(v.logoUrl)) next.logoUrl = "Use an https:// image address.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setBusy(true);
    try {
      await api.saveAgent({ ...v, name: v.name.trim(), suggestions: suggestions.split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 4) });
      toast.success(agent.id ? "Agent saved" : "Agent created"); onDone();
    } catch { toast.error("The agent wasn't saved. Try again."); setBusy(false); }
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-4">
      <Field label="Agent name" error={errors.name}><Input maxLength={60} {...bind("name")} /></Field>
      <Field label="Description"><Input maxLength={120} {...bind("description")} /></Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="AI model" hint="Exact model versions are set on the backend."><Select {...bind("model")}>{["Claude", "GPT", "Gemini"].map((m) => <option key={m}>{m}</option>)}</Select></Field>
        <Field label="Response language"><Select {...bind("language")}>{["English", "Hindi", "Marathi", "Tamil", "Same as visitor"].map((m) => <option key={m}>{m}</option>)}</Select></Field>
      </div>
      <Field label="System instructions" error={errors.instructions}><Textarea {...bind("instructions")} /></Field>
      <Field label="Welcome message"><Input {...bind("welcome")} /></Field>
      <Field label="Suggested questions" hint="One per line, up to four."><Textarea value={suggestions} onChange={(e) => setSuggestions(e.target.value)} /></Field>
      <div className="grid gap-4 sm:grid-cols-[120px_1fr]">
        <Field label="Brand colour" hint="Pick a dark shade."><Input type="color" className="p-1" {...bind("color")} /></Field>
        <Field label="Logo URL (optional)" error={errors.logoUrl}><Input placeholder="https://" {...bind("logoUrl")} /></Field>
      </div>
      <Button type="submit" loading={busy}>{agent.id ? "Save agent" : "Create agent"}</Button>
    </form>
  );
}
