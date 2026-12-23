"use client";
import { useState } from "react";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import { Head, Pending } from "@/components/dashboard/shared";
import { SourceTable } from "@/components/dashboard/source-table";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/field";
import { Empty } from "@/components/ui/misc";
import { api, usingMock } from "@/lib/api";
import { useData } from "@/lib/use-data";
import { cn, isUrl } from "@/lib/utils";

const allowed = /\.(pdf|docx|html?|txt|png|jpe?g|webp)$/i;

export default function Knowledge() {
  const a = useData(api.listAgents), s = useData(api.listSources);
  const [picked, setPicked] = useState("");
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState("");
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  if (!a.data || !s.data) return <Pending error={a.error ?? s.error} retry={() => { a.reload(); s.reload(); }} />;
  if (!a.data.length) return <Empty title="Create an agent first" text="Sources belong to an agent. Create one under My AI Agents." />;
  const agentId = picked || a.data[0].id;

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    let added = 0;
    for (const f of Array.from(files)) {
      if (!allowed.test(f.name)) toast.error(`${f.name}: use PDF, DOCX, HTML, TXT, PNG, JPG or WEBP.`);
      else if (f.size > 20 * 1024 * 1024 || !f.size) toast.error(`${f.name}: files must be between 1 byte and 20 MB.`);
      else try { await api.uploadFile(agentId, f); added++; } catch { toast.error(`${f.name} didn't upload.`); }
    }
    if (added) toast.success(`${added} file${added > 1 ? "s" : ""} added`);
    setBusy(false); s.reload();
  }
  async function addUrl(e: React.FormEvent) {
    e.preventDefault();
    if (!isUrl(url)) return setUrlError("Enter a full address such as https://college.example/admissions");
    setUrlError(""); await api.addUrl(agentId, url); setUrl(""); s.reload(); toast.success("URL added");
  }
  const mine = s.data.filter((x) => x.agentId === agentId);

  return (
    <>
      <Head title="Knowledge Base" text="Add the content an agent should answer from.">
        <div className="w-64"><Field label="Agent"><Select value={agentId} onChange={(e) => setPicked(e.target.value)}>{a.data.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</Select></Field></div>
      </Head>
      <div className="mb-6 grid gap-4 lg:grid-cols-[3fr_2fr]">
        <label onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); upload(e.dataTransfer.files); }}
          className={cn("flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed bg-card p-8 text-center focus-within:border-primary", drag && "border-primary bg-accent")}>
          <Upload className="size-6 text-primary" /><span className="mt-2 font-semibold">{busy ? "Uploading…" : "Drop files here or browse"}</span>
          <span className="mt-1 text-sm text-muted-foreground">PDF, DOCX, HTML, TXT and images, up to 20 MB each</span>
          <input type="file" multiple className="sr-only" accept=".pdf,.docx,.html,.htm,.txt,.png,.jpg,.jpeg,.webp" disabled={busy} onChange={(e) => { upload(e.target.files); e.target.value = ""; }} />
        </label>
        <Card><CardTitle className="mb-3">Add a website page</CardTitle>
          <form noValidate onSubmit={addUrl} className="grid gap-3"><Field label="Page URL" error={urlError}><Input type="url" placeholder="https://" value={url} onChange={(e) => setUrl(e.target.value)} /></Field><Button type="submit">Add URL</Button></form>
          {usingMock && <p className="mt-3 text-xs text-muted-foreground">Demo mode: processing is simulated and file contents are not read.</p>}
        </Card>
      </div>
      {mine.length ? <SourceTable sources={mine} agents={a.data} reload={s.reload} /> : <Empty title="No sources yet" text="Upload a file or add a URL so this agent has something to answer from." />}
    </>
  );
}
