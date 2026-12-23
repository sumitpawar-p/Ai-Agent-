import type { Metadata } from "next";
import { PageHead, Wrap } from "@/components/marketing/sections";
import { CodeBlock } from "@/components/ui/misc";

export const metadata: Metadata = { title: "Documentation" };

const endpoints = [["GET", "/v1/agents", "List agents"], ["PUT", "/v1/agents/{id}", "Create or update an agent"], ["POST", "/v1/agents/{id}/files", "Upload a file"], ["POST", "/v1/agents/{id}/urls", "Index a website URL"], ["DELETE", "/v1/sources/{id}", "Delete a source"], ["POST", "/v1/agents/{id}/chat", "Ask a question (streamed)"], ["GET", "/v1/conversations", "Read conversation history"]];

const sections = [
  { id: "start", title: "Getting started", text: "Create an agent in the dashboard, add at least one source and wait until it shows Indexed. Then embed the widget or call the API." },
  { id: "api", title: "API documentation", text: "The API is JSON over HTTPS. The routes below are the planned contract for the backend; they are not live yet." },
  { id: "widget", title: "JavaScript widget integration", text: "Paste this before the closing body tag, and add your domain under Integrations.", code: `<script\n  src="https://app.example.com/widget.js"\n  data-agent="agt_admissions"\n  data-color="#2f4be0"\n  async></script>` },
  { id: "auth", title: "Authentication", text: "Server requests send a secret key in the Authorization header. Keep keys on your server, never in browser code. The widget uses only the agent ID, restricted to your allowed domains.", code: `Authorization: Bearer $CITEWISE_API_KEY` },
  { id: "rest", title: "REST API examples", text: "Ask a question from your server.", code: `curl -N https://api.example.com/v1/agents/agt_admissions/chat \\\n  -H "Authorization: Bearer $CITEWISE_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{"question": "When do applications close?"}'\n\n# Streamed response\ndata: {"text": "Applications close "}\ndata: {"text": "on 30 June 2027."}\ndata: {"source": "Admission brochure.pdf"}\ndata: [DONE]` },
  { id: "webhooks", title: "Webhook documentation", text: "Events: conversation.created, question.unanswered and source.indexed. Verify the X-Signature header (HMAC-SHA256 of the raw body) before trusting a request.", code: `import hmac, hashlib\n\ndef is_valid(raw_body: bytes, signature: str, secret: str) -> bool:\n    expected = hmac.new(secret.encode(), raw_body, hashlib.sha256).hexdigest()\n    return hmac.compare_digest(expected, signature)` },
];

export default function Docs() {
  return (
    <>
      <PageHead title="Documentation" text="Set up an agent, embed it and connect your own systems." />
      <Wrap className="grid gap-10 pb-20 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav aria-label="On this page" className="flex flex-wrap gap-1 self-start lg:sticky lg:top-24 lg:grid">
          {sections.map((s) => <a key={s.id} href={`#${s.id}`} className="rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted">{s.title}</a>)}
        </nav>
        <div className="min-w-0 space-y-14">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="text-2xl font-semibold">{s.title}</h2><p className="mb-4 mt-2 max-w-2xl text-muted-foreground">{s.text}</p>
              {s.id === "api" && <div className="overflow-x-auto rounded-xl border"><table className="w-full min-w-[480px] text-left text-sm"><tbody>{endpoints.map(([m, p, d]) => <tr key={m + p} className="border-b last:border-0"><td className="px-4 py-2.5 font-semibold text-primary">{m}</td><td className="px-4 py-2.5"><code>{p}</code></td><td className="px-4 py-2.5 text-muted-foreground">{d}</td></tr>)}</tbody></table></div>}
              {s.code && <CodeBlock code={s.code} />}
            </section>
          ))}
        </div>
      </Wrap>
    </>
  );
}
