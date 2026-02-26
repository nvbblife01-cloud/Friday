# Mission Control Dashboard

AI-powered customer response dashboard (Friday AI class demo).

## Stack
- Next.js 16 + TypeScript + Tailwind CSS
- Supabase (Auth/DB/Storage ready)
- Lucide React icons

## Features
- Dark theme admin UI
- Sidebar navigation
- File Library (upload/search/category/usage/delete UI)
- Pricing manager
- Templates manager (TH/EN)
- Schedule viewer
- Escalations board
- Mock data mode when Supabase env is missing
- API placeholders (`/api/webhooks`, `/api/generate-response`, `/api/escalations`)

## Run locally
```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Optional AI env:
```env
OPENAI_API_KEY=your_key
OPENAI_MODEL=gpt-4o-mini
```

Open: `http://localhost:3000/admin/dashboard`

## Database
Schema file: `supabase/schema.sql`

## Deploy
```bash
npm run build
vercel
```

