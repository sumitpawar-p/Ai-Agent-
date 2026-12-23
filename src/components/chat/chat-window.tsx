"use client";
import { useEffect, useRef, useState } from "react";
import { FileText, Paperclip, RotateCcw, SendHorizontal, X } from "lucide-react";
import { streamReply, type Agent, type Message } from "@/lib/api";
import { site } from "@/lib/site";

export type Branding = Pick<Agent, "id" | "name" | "color" | "logoUrl" | "welcome" | "suggestions">;

export const Logo = ({ agent }: { agent: Branding }) => (
  <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-xl bg-white/20 font-display font-bold">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {agent.logoUrl ? <img src={agent.logoUrl} alt="" className="size-full object-cover" /> : agent.name.charAt(0)}
  </span>
);

export function ChatWindow({ agent, onClose }: { agent: Branding; onClose?: () => void }) {
  const storageKey = `chat:${agent.id}`;
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [file, setFile] = useState<{ name: string; image?: string }>();
  const [error, setError] = useState("");
  const end = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController>(null);

  useEffect(() => {
    try { setMessages(JSON.parse(localStorage.getItem(storageKey) ?? "[]")); } catch { setMessages([]); }
    return () => abort.current?.abort();
  }, [storageKey]);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [messages, busy]);

  const save = (list: Message[]) => {
    // Object URLs don't survive a reload, so they are not stored.
    try { localStorage.setItem(storageKey, JSON.stringify(list.map((m) => (m.image?.startsWith("blob:") ? { ...m, image: undefined } : m)))); } catch {}
  };

  function pick(f?: File) {
    if (!f) return;
    if (f.size > 10 * 1024 * 1024) return setError("Files must be 10 MB or smaller.");
    setError("");
    setFile({ name: f.name, image: f.type.startsWith("image/") ? URL.createObjectURL(f) : undefined });
  }

  async function send(text: string) {
    const question = text.trim() || (file ? `Sent a file: ${file.name}` : "");
    if (!question || busy) return;
    const user: Message = { id: crypto.randomUUID(), role: "user", content: question, image: file?.image, source: file && !file.image ? file.name : undefined };
    let reply: Message = { id: crypto.randomUUID(), role: "assistant", content: "" };
    const history = [...messages, user];
    setMessages(history); setInput(""); setFile(undefined); setError(""); setBusy(true);
    const controller = (abort.current = new AbortController());
    try {
      for await (const chunk of streamReply(agent.id, question, controller.signal)) {
        reply = { ...reply, content: reply.content + (chunk.text ?? ""), source: chunk.source ?? reply.source, image: chunk.image ?? reply.image, items: chunk.items ?? reply.items };
        setMessages([...history, reply]);
      }
      if (!controller.signal.aborted) save([...history, reply]);
    } catch {
      setError("The reply didn't arrive. Check your connection and send again.");
    } finally { setBusy(false); }
  }

  return (
    <section aria-label={`Chat with ${agent.name}`} className="flex size-full flex-col overflow-hidden bg-card">
      <header className="flex items-center gap-3 px-4 py-3 text-white" style={{ background: agent.color }}>
        <Logo agent={agent} />
        <div className="min-w-0 flex-1"><p className="truncate font-semibold">{agent.name}</p><p className="text-xs opacity-85">Answers from uploaded sources</p></div>
        <button aria-label="Clear conversation" className="rounded-md p-1.5 hover:bg-white/15" onClick={() => { abort.current?.abort(); setMessages([]); save([]); }}><RotateCcw className="size-4" /></button>
        {onClose && <button aria-label="Close chat" className="rounded-md p-1.5 hover:bg-white/15" onClick={onClose}><X className="size-4" /></button>}
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm" aria-live="polite">
        <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-3.5 py-2.5">{agent.welcome}</p>
        {messages.map((m) => (
          <div key={m.id} className={m.role === "user" ? "ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-white" : "w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-3.5 py-2.5"} style={m.role === "user" ? { background: agent.color } : undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {m.image && <img src={m.image} alt={m.role === "user" ? "Attached image" : "Product photo"} referrerPolicy="no-referrer" className="mb-2 max-h-40 rounded-lg bg-white" />}
            <p className="whitespace-pre-wrap break-words">{m.content}</p>
            {m.items && (
              <ul className="mt-2 space-y-1.5">
                {m.items.map((item) => (
                  <li key={item.label}>
                    <button type="button" disabled={busy} onClick={() => send(item.ask)} className="flex w-full items-center gap-2.5 rounded-lg border bg-card p-2 text-left font-medium hover:border-primary disabled:opacity-60">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {item.image && <img src={item.image} alt="" loading="lazy" referrerPolicy="no-referrer" className="size-12 shrink-0 rounded-md bg-white object-contain" onError={(e) => (e.currentTarget.style.display = "none")} />}
                      <span className="min-w-0 break-words">{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {m.source && <p className="mt-2 flex w-fit items-center gap-1.5 rounded-md bg-highlight px-2 py-1 text-xs font-medium text-highlight-foreground"><FileText className="size-3.5" />{m.source}</p>}
          </div>
        ))}
        {busy && messages.at(-1)?.role === "user" && (
          <div className="flex w-fit gap-1 rounded-2xl bg-muted px-4 py-3.5" role="status" aria-label="Typing">
            {[0, 1, 2].map((i) => <span key={i} className="dot size-1.5 rounded-full bg-muted-foreground" style={{ animationDelay: `${i * 0.18}s` }} />)}
          </div>
        )}
        <div ref={end} />
      </div>

      {!messages.length && (
        <div className="flex flex-wrap gap-2 px-4 pb-3">
          {agent.suggestions.map((s) => <button key={s} onClick={() => send(s)} className="rounded-full border px-3 py-1.5 text-left text-[13px] hover:bg-muted">{s}</button>)}
        </div>
      )}
      {error && <p role="alert" className="px-4 pb-2 text-[13px] text-danger">{error}</p>}
      {file && <p className="flex items-center gap-2 px-4 pb-2 text-[13px]"><Paperclip className="size-3.5" /><span className="truncate">{file.name}</span><button aria-label="Remove file" onClick={() => setFile(undefined)}><X className="size-3.5" /></button></p>}
      <form className="flex items-center gap-2 border-t p-3" onSubmit={(e) => { e.preventDefault(); send(input); }}>
        <label className="cursor-pointer rounded-md p-2 hover:bg-muted focus-within:outline-2">
          <Paperclip className="size-4" /><span className="sr-only">Attach a file or image</span>
          <input type="file" className="sr-only" accept="image/*,.pdf,.docx,.txt" onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
        </label>
        <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={1000} placeholder="Type your question" aria-label="Your question" className="min-w-0 flex-1 bg-transparent text-base sm:text-sm" />
        <button aria-label="Send" disabled={busy || (!input.trim() && !file)} className="rounded-lg p-2 text-white disabled:opacity-40" style={{ background: agent.color }}><SendHorizontal className="size-4" /></button>
      </form>
      <p className="pb-2 text-center text-[11px] text-muted-foreground">Powered by {site.name}</p>
    </section>
  );
}
