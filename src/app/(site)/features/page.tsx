import type { Metadata } from "next";
import { features } from "@/components/marketing/features";
import { CtaBand, PageHead, Wrap } from "@/components/marketing/sections";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "Features" };

export default function Features() {
  return (
    <>
      <PageHead title="Everything between your files and a good answer" text="Bring in your content, control how the agent responds, and see how it is used." />
      <Wrap className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <Card key={f.title} className={i === 0 ? "bg-accent sm:col-span-2 lg:col-span-1" : ""}>
            <f.icon className="size-6 text-primary" /><h2 className="mt-4 text-lg font-semibold">{f.title}</h2><p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
          </Card>
        ))}
      </Wrap>
      <CtaBand />
    </>
  );
}
