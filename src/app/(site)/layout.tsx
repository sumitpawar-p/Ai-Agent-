import Link from "next/link";
import { FloatingWidget } from "@/components/chat/floating-widget";
import { Brand, Header } from "@/components/marketing/header";
import { site } from "@/lib/site";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-10 pb-24 text-sm text-muted-foreground">
          <Brand />
          <nav className="flex flex-wrap gap-5" aria-label="Footer">
            {["features", "solutions", "pricing", "docs", "contact"].map((p) => <Link key={p} href={`/${p}`} className="capitalize hover:text-foreground">{p}</Link>)}
          </nav>
          <p>© 2026 {site.company}</p>
        </div>
      </footer>
      <FloatingWidget />
    </>
  );
}
