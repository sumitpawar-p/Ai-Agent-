"use client";
import Link from "next/link";
import { useState } from "react";
import { Head, Pending } from "@/components/dashboard/shared";
import { SourceTable } from "@/components/dashboard/source-table";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/field";
import { Empty } from "@/components/ui/misc";
import { api } from "@/lib/api";
import { useData } from "@/lib/use-data";

export default function Documents() {
  const a = useData(api.listAgents), s = useData(api.listSources);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  if (!a.data || !s.data) return <Pending error={a.error ?? s.error} retry={() => { a.reload(); s.reload(); }} />;
  const shown = s.data.filter((x) => (status === "all" || x.status === status) && x.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <Head title="Documents" text={`${s.data.filter((x) => x.status === "indexed").length} of ${s.data.length} sources indexed across all agents.`}><Button asChild><Link href="/dashboard/knowledge">Add sources</Link></Button></Head>
      <div className="mb-4 flex flex-wrap gap-3">
        <Input className="max-w-xs" placeholder="Search by name" aria-label="Search documents" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Select className="w-44" aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>{["all", "indexed", "processing", "queued", "failed"].map((x) => <option key={x} value={x}>{x === "all" ? "All statuses" : x[0].toUpperCase() + x.slice(1)}</option>)}</Select>
      </div>
      {shown.length ? <SourceTable sources={shown} agents={a.data} reload={s.reload} /> : <Empty title="Nothing matches" text="Change the search or status filter." />}
    </>
  );
}
