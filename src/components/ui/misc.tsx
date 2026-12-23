"use client";
import { useEffect, useState } from "react";
import { Check, Copy, Inbox, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { cn, copyText } from "@/lib/utils";
import { Button } from "./button";

const tones = { neutral: "bg-muted text-muted-foreground", success: "bg-success/12 text-success", warning: "bg-warning/12 text-warning", danger: "bg-danger/12 text-danger", primary: "bg-accent text-primary" };
export const Badge = ({ tone = "neutral", children }: { tone?: keyof typeof tones; children: React.ReactNode }) => (
  <span className={cn("inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold", tones[tone])}>{children}</span>
);

export const Skeleton = ({ className }: { className?: string }) => <div className={cn("animate-pulse rounded-lg bg-muted", className)} />;

export function Empty({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed px-6 py-14 text-center">
      <Inbox className="size-7 text-muted-foreground" />
      <h3 className="mt-3 text-lg font-semibold">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{text}</p>
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <Button size="sm" variant="outline" onClick={async () => {
      if (!(await copyText(text))) return void toast.error("Couldn't copy. Select the text and copy it manually.");
      setDone(true); toast.success("Copied to clipboard"); setTimeout(() => setDone(false), 1500);
    }}>
      {done ? <Check /> : <Copy />}{done ? "Copied" : label}
    </Button>
  );
}

export function CodeBlock({ code, title }: { code: string; title?: string }) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-xl border bg-muted">
      <figcaption className="flex items-center justify-between border-b px-4 py-2 text-[13px] font-medium">
        {title ?? "Code"}<CopyButton text={code} />
      </figcaption>
      <pre className="overflow-x-auto p-4 text-[13px] leading-6" tabIndex={0}><code>{code}</code></pre>
    </figure>
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  return (
    <Button variant="ghost" size="icon" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={() => setTheme(dark ? "light" : "dark")}>
      {dark ? <Sun /> : <Moon />}
    </Button>
  );
}
