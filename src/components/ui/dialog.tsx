"use client";
import * as D from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { Button } from "./button";

export function Modal({ open, onOpenChange, title, description, children }: { open: boolean; onOpenChange: (o: boolean) => void; title: string; description?: string; children: React.ReactNode }) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <D.Portal>
        <D.Overlay className="fixed inset-0 z-50 bg-black/50" />
        <D.Content {...(description ? {} : { "aria-describedby": undefined })} className="pop fixed inset-x-3 top-[6vh] z-50 mx-auto max-h-[88vh] max-w-lg overflow-y-auto rounded-2xl border bg-card p-6 shadow-2xl">
          <D.Title className="pr-8 font-display text-xl font-semibold">{title}</D.Title>
          {description && <D.Description className="mt-1 text-sm text-muted-foreground">{description}</D.Description>}
          <div className="mt-5">{children}</div>
          <D.Close asChild><Button variant="ghost" size="icon" className="absolute right-3 top-3" aria-label="Close"><X /></Button></D.Close>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}

export function Confirm({ open, onOpenChange, title, description, action, onConfirm }: { open: boolean; onOpenChange: (o: boolean) => void; title: string; description: string; action: string; onConfirm: () => void }) {
  return (
    <Modal open={open} onOpenChange={onOpenChange} title={title} description={description}>
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
        <Button variant="danger" onClick={() => { onConfirm(); onOpenChange(false); }}>{action}</Button>
      </div>
    </Modal>
  );
}
