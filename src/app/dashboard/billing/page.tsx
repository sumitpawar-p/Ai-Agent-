"use client";
import Link from "next/link";
import { Head, Pending } from "@/components/dashboard/shared";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Empty } from "@/components/ui/misc";
import { api } from "@/lib/api";
import { plans } from "@/lib/site";
import { useData } from "@/lib/use-data";
import { num } from "@/lib/utils";

export default function Billing() {
  const { data, error, reload } = useData(api.getUsage);
  if (!data) return <Pending error={error} retry={reload} />;
  const plan = plans[1], used = data.messages.at(-1)!, limit = 25000;
  return (
    <>
      <Head title="Billing" text="Plan and usage. Payments are not connected yet." />
      <Card className="mb-4 max-w-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><CardTitle>{plan.name} plan</CardTitle><p className="text-sm text-muted-foreground">₹{num(plan.price!)} a month (placeholder price)</p></div><Button asChild variant="outline"><Link href="/pricing">Compare plans</Link></Button></div>
        <p className="mt-5 text-sm">{num(used)} of {num(limit)} messages used</p>
        <div role="progressbar" aria-valuenow={used} aria-valuemin={0} aria-valuemax={limit} aria-label="Messages used" className="mt-2 h-2 rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, (used / limit) * 100)}%` }} /></div>
      </Card>
      <Empty title="No invoices yet" text="Invoices will appear here after a payment provider is connected." />
    </>
  );
}
