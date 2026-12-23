import Link from "next/link";
import { Button } from "@/components/ui/button";
import { features } from "@/components/marketing/features";
import { HeroDemo } from "@/components/marketing/hero-demo";
import { CtaBand, Wrap } from "@/components/marketing/sections";

const steps = [
  ["Add your sources", "Upload brochures, catalogues and images, or paste your website address."],
  ["Set how it behaves", "Pick a model and language, write instructions and apply your branding."],
  ["Paste one script tag", "The chat button appears on your existing website. No rebuild needed."],
];

export default function Home() {
  return (
    <>
      <div className="bg-[radial-gradient(70%_60%_at_80%_0%,var(--accent),transparent)]">
        <Wrap className="pb-16 pt-16 sm:pt-24">
          <h1 className="max-w-4xl text-[2.6rem] font-bold leading-[1.04] sm:text-6xl lg:text-7xl">Build Your Own AI Agent. Transform Every Website.</h1>
          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-xl text-lg text-muted-foreground">Turn your documents, websites, product catalogues and images into intelligent AI agents that answer questions 24/7.</p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg"><Link href="/login?mode=signup">Start Building Free</Link></Button>
              <Button asChild size="lg" variant="outline"><Link href="/features">Explore Features</Link></Button>
            </div>
          </div>
          <div className="mt-12"><HeroDemo /></div>
        </Wrap>
      </div>
      <Wrap className="py-16">
        <h2 className="text-3xl font-semibold sm:text-4xl">Live on your site in three steps</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title} className="border-t-2 border-foreground pt-5"><span className="font-display text-2xl font-bold text-primary">{i + 1}</span><h3 className="mt-2 text-xl font-semibold">{title}</h3><p className="mt-2 text-muted-foreground">{text}</p></li>
          ))}
        </ol>
      </Wrap>
      <Wrap className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div><h2 className="text-3xl font-semibold sm:text-4xl">Answers you can trace</h2><p className="mt-4 text-muted-foreground">Each reply points back to the file it came from, so your team can check it and fix the source when something is wrong.</p>
            <Button asChild variant="outline" className="mt-6"><Link href="/features">See all capabilities</Link></Button></div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {features.slice(0, 6).map((f) => <li key={f.title} className="border-t py-5"><f.icon className="size-5 text-primary" /><h3 className="mt-3 text-lg font-semibold">{f.title}</h3><p className="mt-1 text-sm text-muted-foreground">{f.text}</p></li>)}
          </ul>
        </div>
      </Wrap>
      <CtaBand />
    </>
  );
}
