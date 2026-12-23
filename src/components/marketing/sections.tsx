import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Wrap = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto max-w-6xl px-5 ${className}`}>{children}</div>
);

export function PageHead({ title, text }: { title: string; text: string }) {
  return (
    <Wrap className="pb-10 pt-16 sm:pt-20">
      <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] sm:text-5xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{text}</p>
    </Wrap>
  );
}

export function CtaBand() {
  return (
    <Wrap className="py-20">
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0e1b3d] p-8 text-white sm:p-12 md:flex-row md:items-center dark:border dark:bg-card">
        <div><h2 className="text-3xl font-semibold">Put your documents to work</h2><p className="mt-2 text-white/75">Create an agent, add your sources and paste one script tag.</p></div>
        <Button asChild size="lg" className="bg-white text-[#0e1b3d] hover:bg-white/90"><Link href="/login?mode=signup">Start Building Free <ArrowRight /></Link></Button>
      </div>
    </Wrap>
  );
}
