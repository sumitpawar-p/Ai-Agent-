"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import * as D from "@radix-ui/react-dialog";
import { BarChart3, BookOpen, Bot, CreditCard, Files, KeyRound, LayoutDashboard, LogOut, Menu, MessagesSquare, Plug, Settings } from "lucide-react";
import { Brand } from "@/components/marketing/header";
import { Button } from "@/components/ui/button";
import { Skeleton, ThemeToggle } from "@/components/ui/misc";
import { usingMock } from "@/lib/api";
import { getSession, signOut } from "@/lib/auth";
import { cn } from "@/lib/utils";

const nav = [
  ["/dashboard", "Overview", LayoutDashboard], ["/dashboard/agents", "My AI Agents", Bot], ["/dashboard/knowledge", "Knowledge Base", BookOpen],
  ["/dashboard/documents", "Documents", Files], ["/dashboard/conversations", "Conversations", MessagesSquare], ["/dashboard/analytics", "Analytics", BarChart3],
  ["/dashboard/api-keys", "API Keys", KeyRound], ["/dashboard/integrations", "Integrations", Plug], ["/dashboard/settings", "Settings", Settings], ["/dashboard/billing", "Billing", CreditCard],
] as const;

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [email, setEmail] = useState<string>();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const session = getSession();
    if (session) setEmail(session.email); else router.replace("/login");
  }, [router]);
  useEffect(() => setOpen(false), [path]);

  if (!email) return <div className="space-y-4 p-8"><Skeleton className="h-10 w-48" /><Skeleton className="h-64" /></div>;

  const menu = (
    <nav aria-label="Dashboard" className="grid gap-0.5">
      {nav.map(([href, label, Icon]) => (
        <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className={cn("flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium", path === href ? "bg-accent text-primary" : "text-muted-foreground hover:bg-muted")}>
          <Icon className="size-4" />{label}
        </Link>
      ))}
    </nav>
  );
  return (
    <div className="min-h-screen bg-muted lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col gap-6 overflow-y-auto border-r bg-card p-4 lg:flex"><Brand />{menu}</aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b bg-card px-4 sm:px-6">
          <D.Root open={open} onOpenChange={setOpen}>
            <D.Trigger asChild><Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu"><Menu /></Button></D.Trigger>
            <D.Portal><D.Overlay className="fixed inset-0 z-40 bg-black/50" /><D.Content aria-describedby={undefined} className="fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto border-r bg-card p-4"><D.Title className="sr-only">Menu</D.Title>{menu}</D.Content></D.Portal>
          </D.Root>
          <div className="lg:hidden"><Brand /></div>
          {usingMock && <span className="hidden rounded-md bg-highlight px-2 py-1 text-xs font-semibold text-highlight-foreground sm:inline">Sample data</span>}
          <span className="ml-auto hidden truncate text-sm text-muted-foreground md:block">{email}</span>
          <div className="ml-auto flex md:ml-0"><ThemeToggle /><Button variant="ghost" size="icon" aria-label="Sign out" onClick={() => { signOut(); router.replace("/"); }}><LogOut /></Button></div>
        </header>
        <main className="mx-auto max-w-6xl p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
