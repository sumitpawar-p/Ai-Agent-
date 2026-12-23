"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/misc";
import { Badge } from "@/components/ui/misc";
import type { SourceStatus } from "@/lib/api";
import { compact, num } from "@/lib/utils";

export function Head({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div><h1 className="text-2xl font-semibold">{title}</h1><p className="mt-1 text-sm text-muted-foreground">{text}</p></div>{children}
    </div>
  );
}

export function Pending({ error, retry }: { error?: string; retry: () => void }) {
  if (error) return <Card><p className="text-sm text-danger">Couldn&apos;t load this page: {error}</p><Button variant="outline" className="mt-3" onClick={retry}>Try again</Button></Card>;
  return <div className="grid gap-4" role="status" aria-label="Loading"><Skeleton className="h-24" /><Skeleton className="h-64" /></div>;
}

export const Stat = ({ label, value, note }: { label: string; value: string; note?: string }) => (
  <Card><p className="text-sm text-muted-foreground">{label}</p><p className="mt-1 font-display text-3xl font-semibold">{value}</p>{note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}</Card>
);

const tone = { indexed: "success", processing: "primary", queued: "neutral", failed: "danger" } as const;
export const Status = ({ status }: { status: SourceStatus }) => <Badge tone={tone[status]}>{status[0].toUpperCase() + status.slice(1)}</Badge>;

/** Single-series column chart with hover/focus readout. */
export function Bars({ title, labels, values }: { title: string; labels: string[]; values: number[] }) {
  const [active, setActive] = useState(values.length - 1);
  const max = Math.max(...values, 1);
  return (
    <Card>
      <CardTitle>{title}</CardTitle>
      <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">{labels[active]}: <strong className="text-foreground">{num(values[active])}</strong></p>
      <div className="mt-4 flex h-44 items-end gap-2 border-b">
        {values.map((v, i) => (
          <button key={labels[i]} aria-label={`${labels[i]}: ${num(v)}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} className="flex h-full flex-1 items-end justify-center">
            <span className={`w-full max-w-9 rounded-t bg-primary ${i === active ? "" : "opacity-55"}`} style={{ height: `${(v / max) * 100}%` }} />
          </button>
        ))}
      </div>
      <div className="mt-2 flex gap-2 text-xs text-muted-foreground">{labels.map((l, i) => <span key={l} className="flex-1 text-center">{l}<span className="block">{compact(values[i])}</span></span>)}</div>
    </Card>
  );
}
