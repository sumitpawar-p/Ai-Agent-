"use client";
import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/field";
import { Card } from "@/components/ui/card";
import { plans } from "@/lib/site";
import { cn, num } from "@/lib/utils";

export function Plans() {
  const [yearly, setYearly] = useState(false);
  return (
    <>
      <label className="mb-8 flex items-center gap-3 text-sm font-medium"><Switch checked={yearly} onCheckedChange={setYearly} />Pay yearly (2 months free)</label>
      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map((p) => {
          const featured = "featured" in p;
          return (
            <Card key={p.id} className={cn("flex flex-col p-7", featured && "border-2 border-primary")}>
              <div className="flex items-center justify-between"><h2 className="text-xl font-semibold">{p.name}</h2>{featured && <span className="rounded-md bg-highlight px-2 py-1 text-xs font-semibold text-highlight-foreground">Recommended</span>}</div>
              <p className="mt-2 text-sm text-muted-foreground">{p.blurb}</p>
              <p className="mt-5 font-display text-4xl font-bold">{p.price === null ? "Custom" : `₹${num(yearly ? p.price * 10 : p.price)}`}<span className="font-sans text-sm font-normal text-muted-foreground">{p.price === null ? "" : yearly ? " / year" : " / month"}</span></p>
              <ul className="my-6 flex-1 space-y-3 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2.5"><Check className="size-4 shrink-0 text-success" />{f}</li>)}</ul>
              <Button asChild variant={featured ? "default" : "outline"}><Link href={p.price === null ? "/contact" : `/login?mode=signup&plan=${p.id}`}>{p.price === null ? "Contact sales" : `Choose ${p.name}`}</Link></Button>
            </Card>
          );
        })}
      </div>
    </>
  );
}
