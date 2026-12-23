"use client";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import { Head, Pending } from "@/components/dashboard/shared";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/field";
import { CodeBlock, Empty } from "@/components/ui/misc";
import { api, type Agent } from "@/lib/api";
import { useData } from "@/lib/use-data";
import { isDomain } from "@/lib/utils";

export default function Integrations() {
  const { data, error, reload } = useData(api.listAgents);
  const [picked, setPicked] = useState("");
  const [domain, setDomain] = useState("");
  const [domainError, setDomainError] = useState("");
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(location.origin), []);
  if (!data) return <Pending error={error} retry={reload} />;
  if (!data.length) return <Empty title="Create an agent first" text="Embed code is generated per agent." />;
  const agent = data.find((a) => a.id === picked) ?? data[0];
  const apiBase = process.env.NEXT_PUBLIC_API_URL || "https://api.example.com";
  const snippet = `<script\n  src="${origin}/widget.js"\n  data-agent="${agent.id}"\n  data-color="${agent.color}"\n  async></script>`;
  const update = async (next: Agent, message: string) => { await api.saveAgent(next); await reload(); toast.success(message); };

  function addDomain(e: React.FormEvent) {
    e.preventDefault();
    const d = domain.trim().toLowerCase();
    if (!isDomain(d)) return setDomainError("Enter a domain only, such as college.example or *.college.example.");
    if (agent.domains.includes(d)) return setDomainError("That domain is already on the list.");
    setDomainError(""); setDomain(""); update({ ...agent, domains: [...agent.domains, d] }, "Domain added");
  }

  return (
    <>
      <Head title="Integrations" text="Put an agent on your website or call it from your own system.">
        <div className="w-64"><Field label="Agent"><Select value={agent.id} onChange={(e) => setPicked(e.target.value)}>{data.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</Select></Field></div>
      </Head>
      <div className="grid gap-4 lg:grid-cols-2">
        <CodeBlock title="JavaScript embed code" code={snippet} />
        <CodeBlock title="API endpoint" code={`POST ${apiBase}/v1/agents/${agent.id}/chat`} />
        <Card><CardTitle>Allowed website domains</CardTitle>
          <p className="mt-1 text-sm text-muted-foreground">The backend must enforce this list; in the demo it is only saved.</p>
          <form noValidate onSubmit={addDomain} className="mt-3 flex items-start gap-2"><div className="flex-1"><Field label="Domain" error={domainError}><Input value={domain} onChange={(e) => setDomain(e.target.value)} placeholder="college.example" /></Field></div><Button type="submit" className="mt-[26px]">Add domain</Button></form>
          <ul className="mt-3 space-y-2">
            {agent.domains.map((d) => <li key={d} className="flex items-center justify-between rounded-lg bg-muted px-3 py-1.5 text-sm">{d}<Button size="icon" variant="ghost" aria-label={`Remove ${d}`} onClick={() => update({ ...agent, domains: agent.domains.filter((x) => x !== d) }, "Domain removed")}><X /></Button></li>)}
            {!agent.domains.length && <li className="text-sm text-muted-foreground">No domains added yet.</li>}
          </ul>
        </Card>
        <Card><CardTitle>How to install</CardTitle>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
            <li>Add your website&apos;s domain to the allowed list.</li><li>Copy the embed code.</li><li>Paste it just before the closing body tag on each page.</li><li>Open the page and ask the agent a test question.</li>
          </ol>
        </Card>
      </div>
    </>
  );
}
