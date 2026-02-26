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

## LINE OA setup (Messaging API)
1. In LINE Developers Console, open your channel
2. Copy and set env values in `.env.local`:
   - `LINE_CHANNEL_ID`
   - `LINE_CHANNEL_SECRET`
   - `LINE_CHANNEL_ACCESS_TOKEN`
3. Set Webhook URL to:
   - local test: `https://<your-ngrok-domain>/api/webhooks`
   - deployed: `https://<your-domain>/api/webhooks`
4. Enable **Use webhook** in LINE console
5. Disable Auto-reply in LINE OA Manager (so your app handles replies)
6. Verify webhook from LINE console

### LINE security
- Endpoint verifies `x-line-signature` using `LINE_CHANNEL_SECRET`
- Invalid signatures return HTTP 401

### LINE webhook notes
- Accepts LINE message events (text)
- Stores incoming/outgoing messages in conversation pipeline
- Replies to user via LINE Reply API

## Deploy
```bash
npm run build
vercel
```

