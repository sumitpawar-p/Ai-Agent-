"use client";
import * as React from "react";
import * as S from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

const base = "w-full rounded-lg border bg-card px-3 text-sm placeholder:text-muted-foreground aria-invalid:border-danger";
export const Input = ({ className, ...p }: React.ComponentProps<"input">) => <input className={cn(base, "h-10", className)} {...p} />;
export const Textarea = ({ className, ...p }: React.ComponentProps<"textarea">) => <textarea className={cn(base, "min-h-24 py-2", className)} {...p} />;
export const Select = ({ className, ...p }: React.ComponentProps<"select">) => <select className={cn(base, "h-10", className)} {...p} />;

/** Label, control and error message, wired together for screen readers. */
export function Field({ label, error, hint, children }: { label: string; error?: string; hint?: string; children: React.ReactElement<{ id?: string; "aria-invalid"?: boolean; "aria-describedby"?: string }> }) {
  const id = React.useId();
  const note = error || hint;
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      {React.cloneElement(children, { id, "aria-invalid": !!error, "aria-describedby": note ? `${id}-note` : undefined })}
      {note && <p id={`${id}-note`} className={cn("text-[13px]", error ? "text-danger" : "text-muted-foreground")}>{note}</p>}
    </div>
  );
}

export function Switch(props: React.ComponentProps<typeof S.Root>) {
  return (
    <S.Root {...props} className="relative h-6 w-11 shrink-0 rounded-full bg-border transition-colors data-[state=checked]:bg-primary">
      <S.Thumb className="block size-5 translate-x-0.5 rounded-full bg-white shadow transition-transform data-[state=checked]:translate-x-[22px]" />
    </S.Root>
  );
}
