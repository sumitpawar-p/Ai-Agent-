"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Brand } from "@/components/marketing/header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input } from "@/components/ui/field";
import { signIn } from "@/lib/auth";
import { isEmail } from "@/lib/utils";

export default function Login() {
  const router = useRouter();
  const [signup, setSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [busy, setBusy] = useState(false);
  useEffect(() => setSignup(new URLSearchParams(location.search).get("mode") === "signup"), []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next = { email: isEmail(email) ? undefined : "Enter a valid email address.", password: password.length >= 8 ? undefined : "Use at least 8 characters." };
    setErrors(next);
    if (next.email || next.password) return;
    setBusy(true); signIn(email); router.push("/dashboard");
  }

  return (
    <main className="grid min-h-screen place-items-center bg-muted px-5">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex justify-center"><Brand /></div>
        <Card className="p-7">
          <h1 className="text-2xl font-semibold">{signup ? "Create your account" : "Sign in"}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Demo: any email and an 8-character password works. Don&apos;t use a real password.</p>
          <form noValidate onSubmit={submit} className="mt-6 grid gap-4">
            <Field label="Email" error={errors.email}><Input type="email" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
            <Field label="Password" error={errors.password}><Input type="password" autoComplete="off" value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
            <Button type="submit" loading={busy}>{signup ? "Create account" : "Sign in"}</Button>
          </form>
          <button className="mt-4 w-full text-sm font-medium text-primary" onClick={() => setSignup(!signup)}>{signup ? "I already have an account" : "Create an account"}</button>
        </Card>
      </div>
    </main>
  );
}
