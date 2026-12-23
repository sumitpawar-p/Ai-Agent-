"use client";
import { useEffect, useRef, useState } from "react";
import { FileText } from "lucide-react";
import { demos } from "@/lib/api/demo";
import { cn } from "@/lib/utils";

/** The signature moment: ask a question, watch the answer stream and its source line light up. */
export function HeroDemo() {
  const [tab, setTab] = useState(0);
  const [q, setQ] = useState(0);
  const [words, setWords] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval>>(null);
  const demo = demos[tab];
  const [question, answer, line] = demo.qa[q];
  const parts = answer.split(" ");
  const done = words >= parts.length;

  useEffect(() => {
    setWords(0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setWords(99);
    let n = -6; // short pause while "typing"
    timer.current = setInterval(() => { n += 1; setWords(Math.max(0, n)); if (n >= parts.length) clearInterval(timer.current!); }, 70);
    return () => clearInterval(timer.current!);
  }, [tab, q, parts.length]);

  return (
    <div>
      <div className="mb-3 flex gap-1" role="tablist" aria-label="Example industry">
        {demos.map((d, i) => (
          <button key={d.id} role="tab" aria-selected={tab === i} onClick={() => { setTab(i); setQ(0); }}
            className={cn("rounded-lg px-3 py-1.5 text-sm font-semibold", tab === i ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted")}>{d.label}</button>
        ))}
      </div>
      <div className="grid overflow-hidden rounded-2xl border bg-card shadow-[0_30px_60px_-35px_rgba(14,27,61,.45)] md:grid-cols-2">
        <div className="border-b bg-muted p-5 md:border-b-0 md:border-r">
          <p className="flex items-center gap-2 text-sm font-semibold"><FileText className="size-4" />{demo.file}</p>
          <div className="mt-4 space-y-4 rounded-xl bg-card p-5 text-[15px] leading-7 shadow-sm">
            {demo.lines.map((text, i) => <p key={text}><span className={cn("mark", done && line === i && "mark-on")}>{text}</span></p>)}
          </div>
        </div>
        <div className="flex min-h-80 flex-col p-5">
          <div className="flex-1 space-y-3 text-[15px]">
            <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-tr-sm px-4 py-2.5 text-white" style={{ background: demo.color }}>{question}</p>
            <div className="w-fit max-w-[90%] rounded-2xl rounded-tl-sm bg-muted px-4 py-2.5" aria-live="polite">
              {words === 0 ? <span className="flex gap-1 py-2" aria-label="Typing">{[0, 1, 2].map((i) => <span key={i} className="dot size-1.5 rounded-full bg-muted-foreground" style={{ animationDelay: `${i * 0.18}s` }} />)}</span> : parts.slice(0, words).join(" ")}
            </div>
            {done && <p className="pop w-fit rounded-md bg-highlight px-2 py-1 text-xs font-semibold text-highlight-foreground">Source: {demo.file}</p>}
          </div>
          <p className="mb-2 mt-5 text-[13px] text-muted-foreground">Try another question</p>
          <div className="flex flex-wrap gap-2">
            {demo.qa.map(([text], i) => <button key={text} aria-pressed={q === i} onClick={() => setQ(i)} className={cn("rounded-full border px-3 py-1.5 text-[13px] hover:bg-muted", q === i && "border-primary text-primary")}>{text}</button>)}
          </div>
        </div>
      </div>
    </div>
  );
}
