"use client";
import { Bars, Head, Pending, Stat } from "@/components/dashboard/shared";
import { api } from "@/lib/api";
import { useData } from "@/lib/use-data";
import { num } from "@/lib/utils";

export default function Analytics() {
  const { data, error, reload } = useData(api.getUsage);
  if (!data) return <Pending error={error} retry={reload} />;
  const n = data.messages.length, m = data.messages[n - 1];
  const growth = Math.round((m / data.messages[n - 2] - 1) * 100);
  return (
    <>
      <Head title="Analytics" text="The last six months. December is still in progress." />
      <div className="mb-4 grid gap-4 sm:grid-cols-3">
        <Stat label="Messages this month" value={num(m)} note={`${growth >= 0 ? "+" : ""}${growth}% against November`} />
        <Stat label="Messages per conversation" value={(m / data.conversations[n - 1]).toFixed(1)} />
        <Stat label="Tokens per message" value={num(Math.round(data.tokens[n - 1] / m))} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Bars title="Messages" labels={data.months} values={data.messages} />
        <Bars title="Conversations" labels={data.months} values={data.conversations} />
        <Bars title="Tokens used" labels={data.months} values={data.tokens} />
      </div>
    </>
  );
}
