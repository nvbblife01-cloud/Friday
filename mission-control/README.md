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
- Conversation Inbox UI (timeline + agent reply + escalate action)
- API endpoints (`/api/webhooks`, `/api/generate-response`, `/api/escalations`, `/api/profiles`, `/api/conversations`, `/api/messages`)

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

### Auth + Roles setup
1. Run `supabase/schema.sql` in Supabase SQL Editor
2. Create users in Supabase Auth (email/password)
3. Insert matching row into `profiles` with same `id` and role (`owner` | `admin` | `agent`)
4. Create storage bucket `files` and add storage policies from schema comments

Admin UI guard:
- `/admin/*` requires login
- `/admin/users` requires role `owner` or `admin`

## Webhook test payload
```bash
curl -X POST http://localhost:3000/api/webhooks \
  -H "Content-Type: application/json" \
  -d '{"channel":"line","customerId":"u123","customerName":"May","language":"th","message":"สนใจราคาแพ็กเกจ"}'
```

## Deploy
```bash
npm run build
vercel
```

