import { demos } from "./demo";
import { snrAnswer, type Reply } from "./snr";
import { seed, type Db } from "./seed";
import type { Api } from "./index";
import type { Source, SourceType } from "./types";

const KEY = "citewise-mock-v3";
let memory: Db | null = null;

function db(): Db {
  if (memory) return memory;
  try { const raw = localStorage.getItem(KEY); if (raw) return (memory = JSON.parse(raw)); } catch {}
  return (memory = seed());
}
function commit() { try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch {} }
const wait = (ms = 250) => new Promise((r) => setTimeout(r, ms));
async function read<T>(pick: (d: Db) => T): Promise<T> { await wait(); return structuredClone(pick(db())); }
async function write<T>(change: (d: Db) => T): Promise<T> { await wait(); const out = change(db()); commit(); return out; }
const uid = (p: string) => `${p}_${crypto.getRandomValues(new Uint32Array(1))[0].toString(36)}`;

/** Simulates ingestion: queued for 2s, processing for 4s, then indexed. */
function advance(s: Source): Source {
  if (s.status === "indexed" || s.status === "failed") return s;
  const age = Date.now() - s.addedAt;
  s.status = age < 2000 ? "queued" : age < 6000 ? "processing" : "indexed";
  if (s.status === "indexed") s.chunks = Math.max(3, Math.round(s.size / 20_000));
  return s;
}
const addSource = (agentId: string, name: string, type: SourceType, size: number) =>
  write((d) => { d.sources.unshift({ id: uid("src"), agentId, name, type, size, chunks: 0, status: "queued", addedAt: Date.now() }); });

export const mock: Api = {
  listAgents: () => read((d) => d.agents),
  saveAgent: (a) => write((d) => {
    const agent = { ...a, id: a.id || uid("agt") };
    const i = d.agents.findIndex((x) => x.id === agent.id);
    if (i < 0) d.agents.push(agent); else d.agents[i] = agent;
    return agent;
  }),
  deleteAgent: (id) => write((d) => {
    d.agents = d.agents.filter((a) => a.id !== id);
    d.sources = d.sources.filter((s) => s.agentId !== id);
    d.conversations = d.conversations.filter((c) => c.agentId !== id);
  }),
  listSources: async () => { const out = await read((d) => d.sources.map(advance)); commit(); return out; },
  uploadFile: (agentId, file) => {
    const ext = file.name.split(".").pop()!.toLowerCase();
    const type: SourceType = ext === "pdf" || ext === "docx" || ext === "txt" ? ext : ext === "html" || ext === "htm" ? "html" : "image";
    return addSource(agentId, file.name, type, file.size);
  },
  addUrl: (agentId, url) => addSource(agentId, url, "url", 120_000),
  deleteSource: (id) => write((d) => { d.sources = d.sources.filter((s) => s.id !== id); }),
  reprocessSource: (id) => write((d) => { const s = d.sources.find((x) => x.id === id); if (s) Object.assign(s, { status: "queued", chunks: 0, addedAt: Date.now() }); }),
  listConversations: () => read((d) => d.conversations),
  getUsage: () => read((d) => d.usage),
  listKeys: () => read((d) => d.keys),
  createKey: (name) => write((d) => {
    const secret = "cw_demo_" + Array.from(crypto.getRandomValues(new Uint8Array(18)), (b) => b.toString(16).padStart(2, "0")).join("");
    const key = { id: uid("key"), name, preview: `cw_demo_••••${secret.slice(-4)}`, createdAt: new Date().toISOString() };
    d.keys.unshift(key);
    return { key, secret };
  }),
  revokeKey: (id) => write((d) => { d.keys = d.keys.filter((k) => k.id !== id); }),
  getSettings: () => read((d) => d.settings),
  saveSettings: (s) => write((d) => { d.settings = s; }),
  sendContact: async () => { await wait(700); },
};

export async function* mockStream(agentId: string, question: string, signal?: AbortSignal) {
  if (agentId === "agt_snr") return yield* typeOut(snrAnswer(question), signal);
  const words = (q: string) => new Set(q.toLowerCase().match(/[a-z]{3,}/g)?.filter((w) => !["the", "what", "how", "you", "there", "does", "are", "can"].includes(w)));
  const asked = words(question);
  const pool = agentId === "agt_catalogue" ? [demos[1]] : agentId === "agt_support" ? [demos[2]] : agentId === "agt_admissions" ? [demos[0]] : [];
  let best: { score: number; answer: string; file: string } = { score: 0, answer: "", file: "" };
  for (const set of pool) for (const [q, answer] of set.qa) {
    const score = [...words(q)].filter((w) => asked.has(w)).length;
    if (score > best.score) best = { score, answer, file: set.file };
  }
  const reply = best.answer || "I couldn't find that in this agent's knowledge base. Try one of the suggested questions, or upload a document that covers it.";
  yield* typeOut({ text: reply, source: best.file || undefined }, signal);
}

async function* typeOut({ text, source, image, items }: Reply, signal?: AbortSignal) {
  await wait(500);
  for (const token of text.split(/(?<=\s)/)) {
    if (signal?.aborted) return;
    await wait(18);
    yield { text: token };
  }
  if (source || image || items) yield { source, image, items };
}
