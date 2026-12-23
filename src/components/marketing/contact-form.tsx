"use client";
import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { api, usingMock, type ContactInput } from "@/lib/api";
import { isEmail } from "@/lib/utils";

const blank: ContactInput = { name: "", email: "", organisation: "", message: "" };

export function ContactForm() {
  const [v, setV] = useState(blank);
  const [errors, setErrors] = useState<Partial<ContactInput>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const bind = (k: keyof ContactInput) => ({ value: v[k], onChange: (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value }) });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Partial<ContactInput> = {};
    if (v.name.trim().length < 2) next.name = "Enter your name.";
    if (!isEmail(v.email)) next.email = "Enter an email address like name@company.com.";
    if (v.message.trim().length < 10) next.message = "Write at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setState("sending");
    try { await api.sendContact(v); setState("sent"); }
    catch { setState("idle"); toast.error("Your message wasn't sent. Try again."); }
  }

  if (state === "sent") return (
    <div className="py-10 text-center"><CircleCheck className="mx-auto size-10 text-success" /><h2 className="mt-3 text-xl font-semibold">{usingMock ? "Form checked (demo)" : "Message sent"}</h2>
      <p className="mt-1 text-muted-foreground">{usingMock ? "No backend is connected, so nothing was delivered." : "We'll reply by email."}</p>
      <Button variant="outline" className="mt-5" onClick={() => { setV(blank); setState("idle"); }}>Write another</Button></div>
  );
  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name}><Input autoComplete="name" {...bind("name")} /></Field>
        <Field label="Work email" error={errors.email}><Input type="email" autoComplete="email" {...bind("email")} /></Field>
      </div>
      <Field label="Organisation (optional)"><Input autoComplete="organization" {...bind("organisation")} /></Field>
      <Field label="Message" error={errors.message}><Textarea rows={5} {...bind("message")} /></Field>
      <Button type="submit" loading={state === "sending"} className="justify-self-start">Send message</Button>
    </form>
  );
}
