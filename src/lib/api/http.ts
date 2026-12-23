import type { Api } from "./index";

const BASE = `${process.env.NEXT_PUBLIC_API_URL}/v1`;

async function call<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const form = typeof FormData !== "undefined" && body instanceof FormData;
  const res = await fetch(BASE + path, {
    method, credentials: "include", // session lives in an httpOnly cookie set by the backend
    headers: body && !form ? { "Content-Type": "application/json" } : undefined,
    body: form ? (body as FormData) : body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return (res.status === 204 ? undefined : await res.json()) as T;
}

export const http: Api = {
  listAgents: () => call("/agents"),
  saveAgent: (a) => (a.id ? call(`/agents/${a.id}`, "PUT", a) : call("/agents", "POST", a)),
  deleteAgent: (id) => call(`/agents/${id}`, "DELETE"),
  listSources: () => call("/sources"),
  uploadFile: (agentId, file) => { const f = new FormData(); f.append("file", file); return call(`/agents/${agentId}/files`, "POST", f); },
  addUrl: (agentId, url) => call(`/agents/${agentId}/urls`, "POST", { url }),
  deleteSource: (id) => call(`/sources/${id}`, "DELETE"),
  reprocessSource: (id) => call(`/sources/${id}/reprocess`, "POST"),
  listConversations: () => call("/conversations"),
  getUsage: () => call("/usage"),
  listKeys: () => call("/keys"),
  createKey: (name) => call("/keys", "POST", { name }),
  revokeKey: (id) => call(`/keys/${id}`, "DELETE"),
  getSettings: () => call("/settings"),
  saveSettings: (s) => call("/settings", "PUT", s),
  sendContact: (input) => call("/contact", "POST", input),
};

/** Reads server-sent events: lines of `data: {"text": "...", "source": "..."}`, ending with `data: [DONE]`. */
export async function* httpStream(agentId: string, question: string, signal?: AbortSignal) {
  const res = await fetch(`${BASE}/agents/${agentId}/chat`, {
    method: "POST", signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question }),
  });
  if (!res.ok || !res.body) throw new Error(`Chat failed (${res.status})`);
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) return;
    buffer += value;
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      if (!line.startsWith("data: ")) continue;
      const data = line.slice(6).trim();
      if (data === "[DONE]") return;
      yield JSON.parse(data) as { text?: string; source?: string; image?: string; items?: import("./types").MenuItem[] };
    }
  }
}
