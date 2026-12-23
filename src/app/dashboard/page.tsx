"use client";
import Link from "next/link";
import { Bars, Head, Pending, Stat } from "@/components/dashboard/shared";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";
import { useData } from "@/lib/use-data";
import { compact, num } from "@/lib/utils";

export default function Overview() {
  const a = useData(api.listAgents), u = useData(api.getUsage), c = useData(api.listConversations);
  if (!a.data || !u.data || !c.data) return <Pending error={a.error ?? u.error ?? c.error} retry={() => { a.reload(); u.reload(); c.reload(); }} />;
  const usage = u.data, last = <T,>(x: T[]) => x[x.length - 1];
  const open = c.data.filter((x) => !x.resolved);
  return (
    <>
      <Head title="Overview" text="Usage for December 2026."><Button asChild><Link href="/dashboard/agents">Create an agent</Link></Button></Head>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Stat label="Total AI agents" value={String(a.data.length)} note={`${a.data.filter((x) => x.enabled).length} enabled`} />
        <Stat label="Total conversations" value={num(usage.conversations.reduce((s, n) => s + n, 0))} note="Last 6 months" />
        <Stat label="Monthly messages" value={num(last(usage.messages))} note="of 25,000 in your plan" />
        <Stat label="Token consumption" value={compact(last(usage.tokens))} note="This month" />
        <Stat label="API requests" value={num(usage.apiCalls)} note="This month" />
        <Stat label="Estimated model cost" value={`₹${num(usage.costInr)}`} note="Estimate, not an invoice" />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[3fr_2fr]">
        <Bars title="Messages per month" labels={usage.months} values={usage.messages} />
        <Card><CardTitle>Needs attention</CardTitle>
          {open.length ? open.map((x) => <Link key={x.id} href="/dashboard/conversations" className="mt-3 block rounded-lg border p-3 text-sm hover:bg-muted"><span className="font-medium">{x.messages[0].content}</span><span className="block text-muted-foreground">Unanswered, {x.visitor}</span></Link>)
            : <p className="mt-3 text-sm text-muted-foreground">No unanswered questions.</p>}
        </Card>
      </div>
    </>
  );
}
