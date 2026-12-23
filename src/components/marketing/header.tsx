"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FileCheck2, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/misc";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Brand = () => (
  <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold">
    <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><FileCheck2 className="size-4.5" /></span>{site.name}
  </Link>
);

const links = [["/features", "Features"], ["/solutions", "Solutions"], ["/pricing", "Pricing"], ["/docs", "Docs"], ["/contact", "Contact"]];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const items = links.map(([href, label]) => (
    <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className={cn("rounded-md px-3 py-2 text-sm font-medium hover:bg-muted", path === href ? "text-primary" : "text-muted-foreground")}>{label}</Link>
  ));
  return (
    <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5">
        <Brand />
        <nav className="ml-4 hidden gap-1 lg:flex" aria-label="Main">{items}</nav>
        <div className="ml-auto flex items-center gap-1.5">
          <ThemeToggle />
          <Button asChild variant="ghost" className="hidden sm:inline-flex"><Link href="/login">Sign in</Link></Button>
          <Button asChild className="hidden sm:inline-flex"><Link href="/login?mode=signup">Start Building Free</Link></Button>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
        </div>
      </div>
      {open && <nav className="grid border-t p-3 lg:hidden" aria-label="Mobile">{items}<Link href="/login" className="rounded-md px-3 py-2 text-sm font-semibold text-primary">Sign in or start free</Link></nav>}
    </header>
  );
}
