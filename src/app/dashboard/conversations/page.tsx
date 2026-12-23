"use client";
import { useState } from "react";
import { Head, Pending } from "@/components/dashboard/shared";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/field";
import { Badge, Empty } from "@/components/ui/misc";
import { api } from "@/lib/api";
import { useData } from "@/lib/use-data";
import { cn } from "@/lib/utils";

export default function Conversations() {
  const { data, error, reload } = useData(api.listConversations);
  const [query, setQuery] = useState("");
  const [id, setId] = useState("");
  if (!data) return <Pending error={error} retry={reload} />;
  const list = data.filter((c) => c.messages.some((m) => m.content.toLowerCase().includes(query.toLowerCase())));
  const current = list.find((c) => c.id === id) ?? list[0];
  return (
    <>
      <Head title="Conversations" text="What visitors asked and what the agent replied." />
      <Input className="mb-4 max-w-xs" placeholder="Search messages" aria-label="Search messages" value={query} onChange={(e) => setQuery(e.target.value)} />
      {!current ? <Empty title="No conversations found" text="Conversations appear here once visitors use your widget." /> : (
        <div className="grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
          <ul className="space-y-2">
            {list.map((c) => (
              <li key={c.id}><button onClick={() => setId(c.id)} aria-pressed={c.id === current.id} className={cn("w-full rounded-xl border bg-card p-3 text-left text-sm", c.id === current.id && "border-primary")}>
                <span className="line-clamp-1 font-medium">{c.messages[0].content}</span>
                <span className="mt-1 flex justify-between text-muted-foreground">{c.visitor}<Badge tone={c.resolved ? "success" : "warning"}>{c.resolved ? "Answered" : "Unanswered"}</Badge></span>
              </button></li>
            ))}
          </ul>
          <Card className="space-y-3 self-start">
            <p className="border-b pb-3 text-sm text-muted-foreground">{current.channel}, {new Date(current.startedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</p>
            {current.messages.map((m) => (
              <div key={m.id} className={cn("w-fit max-w-[85%] rounded-2xl px-4 py-2.5 text-sm", m.role === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-muted")}>
                {m.content}{m.source && <p className="mt-2 w-fit rounded-md bg-highlight px-2 py-0.5 text-xs font-medium text-highlight-foreground">{m.source}</p>}
              </div>
            ))}
          </Card>
        </div>
      )}
    </>
  );
}
