"use client";
import { useState } from "react";
import { MessageCircle, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ChatWindow } from "@/components/chat/chat-window";
import { AgentForm, blankAgent } from "@/components/dashboard/agent-form";
import { Head, Pending } from "@/components/dashboard/shared";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Confirm, Modal } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/field";
import { Badge, Empty } from "@/components/ui/misc";
import { api, type Agent } from "@/lib/api";
import { useData } from "@/lib/use-data";

export default function Agents() {
  const { data, error, reload } = useData(api.listAgents);
  const [editing, setEditing] = useState<Agent>();
  const [testing, setTesting] = useState<Agent>();
  const [removing, setRemoving] = useState<Agent>();
  if (!data) return <Pending error={error} retry={reload} />;
  const create = <Button onClick={() => setEditing(blankAgent)}><Plus />Create agent</Button>;
  return (
    <>
      <Head title="My AI Agents" text="Each agent has its own knowledge, instructions and look.">{create}</Head>
      {!data.length && <Empty title="No agents yet" text="Create your first agent, then add documents for it to answer from.">{create}</Empty>}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.map((a) => (
          <Card key={a.id} className="flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <span className="grid size-10 place-items-center rounded-xl font-display font-bold text-white" style={{ background: a.color }}>{a.name[0]}</span>
              <Switch checked={a.enabled} aria-label={`Enable ${a.name}`} onCheckedChange={async (enabled) => { await api.saveAgent({ ...a, enabled }); await reload(); toast.success(enabled ? "Agent enabled" : "Agent disabled"); }} />
            </div>
            <h2 className="mt-3 font-semibold">{a.name}</h2><p className="mt-1 flex-1 text-sm text-muted-foreground">{a.description || "No description"}</p>
            <div className="mt-3 flex gap-2"><Badge tone="primary">{a.model}</Badge><Badge>{a.language}</Badge><Badge tone={a.enabled ? "success" : "neutral"}>{a.enabled ? "Enabled" : "Disabled"}</Badge></div>
            <div className="mt-4 flex gap-2 border-t pt-4">
              <Button size="sm" variant="outline" onClick={() => setEditing(a)}><Pencil />Edit</Button>
              <Button size="sm" variant="outline" onClick={() => setTesting(a)}><MessageCircle />Test chat</Button>
              <Button size="icon" variant="ghost" className="ml-auto size-8" aria-label={`Delete ${a.name}`} onClick={() => setRemoving(a)}><Trash2 /></Button>
            </div>
          </Card>
        ))}
      </div>
      <Modal open={!!editing} onOpenChange={() => setEditing(undefined)} title={editing?.id ? "Edit agent" : "Create agent"}>
        {editing && <AgentForm agent={editing} onDone={() => { setEditing(undefined); reload(); }} />}
      </Modal>
      <Modal open={!!testing} onOpenChange={() => setTesting(undefined)} title="Test chat">
        {testing && <div className="h-[60vh] overflow-hidden rounded-xl border"><ChatWindow agent={testing} /></div>}
      </Modal>
      <Confirm open={!!removing} onOpenChange={() => setRemoving(undefined)} title={`Delete ${removing?.name}?`} description="Its sources and conversations are deleted too. This can't be undone." action="Delete agent"
        onConfirm={async () => { await api.deleteAgent(removing!.id); await reload(); toast.success("Agent deleted"); }} />
    </>
  );
}
