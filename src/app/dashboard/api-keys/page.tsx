"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Head, Pending } from "@/components/dashboard/shared";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Confirm, Modal } from "@/components/ui/dialog";
import { Field, Input } from "@/components/ui/field";
import { CopyButton, Empty } from "@/components/ui/misc";
import { api, type ApiKey } from "@/lib/api";
import { useData } from "@/lib/use-data";

export default function ApiKeys() {
  const { data, error, reload } = useData(api.listKeys);
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState("");
  const [secret, setSecret] = useState("");
  const [revoking, setRevoking] = useState<ApiKey>();
  const [busy, setBusy] = useState(false);
  if (!data) return <Pending error={error} retry={reload} />;
  async function create(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 3) return setNameError("Name the key with at least 3 characters.");
    setNameError(""); setBusy(true);
    try { const r = await api.createKey(name.trim()); setSecret(r.secret); setName(""); await reload(); }
    catch { toast.error("The key wasn't created."); }
    setBusy(false);
  }
  return (
    <>
      <Head title="API Keys" text="Keys are for your server only. Never put one in website code." />
      <Card className="mb-4"><form noValidate onSubmit={create} className="flex flex-wrap items-start gap-3">
        <div className="min-w-60 flex-1"><Field label="Key name" error={nameError}><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. ERP integration" /></Field></div>
        <Button type="submit" loading={busy} className="mt-[26px]">Create key</Button>
      </form></Card>
      {!data.length ? <Empty title="No API keys" text="Create a key to call the API from your server." /> : (
        <Card className="divide-y py-1">
          {data.map((k) => (
            <div key={k.id} className="flex flex-wrap items-center gap-3 py-3 text-sm">
              <div className="min-w-40 flex-1"><p className="font-medium">{k.name}</p><p className="text-muted-foreground">Created {new Date(k.createdAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}</p></div>
              <code>{k.preview}</code><Button size="sm" variant="outline" onClick={() => setRevoking(k)}>Revoke</Button>
            </div>
          ))}
        </Card>
      )}
      <Modal open={!!secret} onOpenChange={() => setSecret("")} title="Copy your new key" description="It is shown only once.">
        <code className="mb-3 block break-all rounded-lg bg-muted p-3 text-sm">{secret}</code><CopyButton text={secret} label="Copy key" />
      </Modal>
      <Confirm open={!!revoking} onOpenChange={() => setRevoking(undefined)} title={`Revoke ${revoking?.name}?`} description="Anything using this key stops working immediately." action="Revoke key"
        onConfirm={async () => { await api.revokeKey(revoking!.id); await reload(); toast.success("Key revoked"); }} />
    </>
  );
}
