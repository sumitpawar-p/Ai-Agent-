# Citewise — AI agent platform (frontend)

Next.js, TypeScript, Tailwind CSS, shadcn-style components, Lucide icons. Runs entirely on mock data.

## Run
    npm install
    npm run dev        # http://localhost:3000

Sign in with any email and an 8+ character password (demo only; it protects nothing).
To reset sample data, clear the site's browser storage.

## Structure
    src/app/(site)/      Home, Features, Solutions, Pricing, Docs, Contact
    src/app/dashboard/   10 dashboard sections
    src/app/widget/      Chat page loaded by the embed script
    src/components/      ui/, chat/, marketing/, dashboard/
    src/lib/api/         Types, mock service, HTTP service (the only data layer)
    public/widget.js     Embeddable script for customer websites

## Rename and reprice
Edit `src/lib/site.ts`. "Citewise" is a placeholder name; check domain and trademark availability.
(`public/widget.js` and storage keys also use the name.)

## Connect the backend
Copy `.env.example` to `.env.local`, set `NEXT_PUBLIC_API_URL`, and follow `docs/API_CONTRACT.md`.
