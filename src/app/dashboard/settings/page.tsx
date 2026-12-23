"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Head, Pending } from "@/components/dashboard/shared";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, Select, Switch } from "@/components/ui/field";
import { api, type Settings } from "@/lib/api";
import { useData } from "@/lib/use-data";
import { isEmail } from "@/lib/utils";

function Form({ initial }: { initial: Settings }) {
  const [v, setV] = useState(initial);
  const [errors, setErrors] = useState<{ orgName?: string; email?: string }>({});
  async function save(e: React.FormEvent) {
    e.preventDefault();
    const next = { orgName: v.orgName.trim() ? undefined : "Enter your organisation name.", email: isEmail(v.email) ? undefined : "Enter a valid email address." };
    setErrors(next);
    if (next.orgName || next.email) return;
    try { await api.saveSettings(v); toast.success("Settings saved"); } catch { toast.error("Settings weren't saved."); }
  }
  return (
    <Card className="max-w-xl"><form noValidate onSubmit={save} className="grid gap-4">
      <Field label="Organisation name" error={errors.orgName}><Input value={v.orgName} onChange={(e) => setV({ ...v, orgName: e.target.value })} /></Field>
      <Field label="Notification email" error={errors.email}><Input type="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} /></Field>
      <Field label="Keep conversations for"><Select value={v.retentionDays} onChange={(e) => setV({ ...v, retentionDays: +e.target.value })}>{[30, 90, 180, 365].map((d) => <option key={d} value={d}>{d} days</option>)}</Select></Field>
      <label className="flex items-center justify-between gap-3 text-sm font-medium">Email me about unanswered questions<Switch checked={v.alerts} onCheckedChange={(alerts) => setV({ ...v, alerts })} /></label>
      <Button type="submit" className="justify-self-start">Save settings</Button>
    </form></Card>
  );
}

export default function SettingsPage() {
  const { data, error, reload } = useData(api.getSettings);
  return <><Head title="Settings" text="Organisation details and data handling." />{data ? <Form initial={data} /> : <Pending error={error} retry={reload} />}</>;
}
