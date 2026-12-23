# Backend contract (FastAPI)

Set `NEXT_PUBLIC_API_URL` and the UI switches from mock data to these routes (all under `/v1`).
JSON field names match `src/lib/api/types.ts`.

| Method | Path | Returns |
|---|---|---|
| GET | /agents | Agent[] |
| POST | /agents | Agent (server assigns the id) |
| PUT | /agents/{id} | Agent |
| DELETE | /agents/{id} | 204 |
| GET | /sources | Source[] (`addedAt` in ms) |
| POST | /agents/{id}/files | 204, multipart field `file` |
| POST | /agents/{id}/urls | 204, `{url}` |
| DELETE | /sources/{id} | 204 |
| POST | /sources/{id}/reprocess | 204 |
| GET | /conversations | Conversation[] |
| GET | /usage | Usage |
| GET / POST | /keys | ApiKey[] / `{key, secret}` (POST body `{name}`) |
| DELETE | /keys/{id} | 204 |
| GET / PUT | /settings | Settings / 204 |
| POST | /contact | 204 |
| POST | /agents/{id}/chat | SSE: `data: {"text"}`, `data: {"source"}`, `data: [DONE]` |

## Must be built before real customers
- **Auth.** `src/lib/auth.ts` is a placeholder. Use httpOnly, Secure, SameSite cookies with CSRF protection, and check every request server-side.
- **Public widget routes.** Visitors are anonymous: add `GET /public/agents/{id}` (branding only) and a public chat route with rate limits. Update `src/app/widget/page.tsx` and `httpStream`.
- **Tenant isolation.** Put `tenant_id` on every row and vector, filter in the query, and consider PostgreSQL row-level security. Never take the tenant id from the client.
- **Domain allow-list.** Enforce on the server, plus a `frame-ancestors` CSP on `/widget`. Block framing on all other pages.
- **URL crawling.** Block private and metadata IP ranges, including after redirects (SSRF).
- **Uploads.** Check real file type and size server-side; treat document text as untrusted (prompt injection).
- **Model keys** (OpenAI, Gemini, Anthropic) live only in backend environment variables.

## Suggested backend layout
    app/api/        routers
    app/core/       auth, config, tenancy
    app/ingest/     parse -> chunk -> embed (background worker)
    app/agents/     LangGraph graph: retrieve -> answer -> cite
    app/models/     SQLAlchemy + pgvector
