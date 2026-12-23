import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
export const num = (n: number) => new Intl.NumberFormat("en-IN").format(n);
export const compact = (n: number) => new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);

export async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const isUrl = (v: string) => {
  try { const u = new URL(v); return (u.protocol === "https:" || u.protocol === "http:") && u.hostname.includes("."); } catch { return false; }
};
export const isDomain = (v: string) => /^(localhost(:\d+)?|(\*\.)?([a-z0-9-]+\.)+[a-z]{2,})$/i.test(v);
