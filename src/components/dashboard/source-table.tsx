"use client";
import { useEffect, useState } from "react";
import { RefreshCw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Confirm } from "@/components/ui/dialog";
import { Status } from "./shared";
import { api, type Agent, type Source } from "@/lib/api";

const size = (b: number) => (!b ? "Web page" : b > 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.ceil(b / 1e3)} KB`);

export function SourceTable({ sources, agents, reload }: { sources: Source[]; agents: Agent[]; reload: () => void }) {
  const [removing, setRemoving] = useState<Source>();
  const busy = sources.some((s) => s.status === "queued" || s.status === "processing");
  useEffect(() => { if (!busy) return; const t = setInterval(reload, 1500); return () => clearInterval(t); }, [busy, reload]);
  return (
    <div className="overflow-x-auto rounded-2xl border bg-card">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b text-muted-foreground"><tr>{["Source", "Agent", "Size", "Status", "Chunks", "Actions"].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
        <tbody>
          {sources.map((s) => (
            <tr key={s.id} className="border-b last:border-0">
              <td className="max-w-64 truncate px-4 py-3 font-medium" title={s.name}>{s.name}</td>
              <td className="px-4 py-3 text-muted-foreground">{agents.find((a) => a.id === s.agentId)?.name ?? "—"}</td>
              <td className="px-4 py-3">{s.type === "url" ? "Web page" : size(s.size)}</td>
              <td className="px-4 py-3"><Status status={s.status} /></td>
              <td className="px-4 py-3">{s.chunks || "—"}</td>
              <td className="whitespace-nowrap px-4 py-2">
                <Button size="icon" variant="ghost" aria-label={`Reprocess ${s.name}`} onClick={async () => { await api.reprocessSource(s.id); reload(); toast.success("Reprocessing started"); }}><RefreshCw /></Button>
                <Button size="icon" variant="ghost" aria-label={`Delete ${s.name}`} onClick={() => setRemoving(s)}><Trash2 /></Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Confirm open={!!removing} onOpenChange={() => setRemoving(undefined)} title="Delete this source?" description={`The agent will stop answering from ${removing?.name}.`} action="Delete source"
        onConfirm={async () => { await api.deleteSource(removing!.id); reload(); toast.success("Source deleted"); }} />
    </div>
  );
}
