# NOVARA — FreshChoice CEO control tower (pitch prototype)

*Intelligence that moves FreshChoice forward.* A clickable prototype for the Calibrax AI PM case study, covering the four demo steps: the morning brief, the answer with "How this was calculated", the margin drivers ("Why?"), and regional escalations.

**All data is synthetic** and planted to match the PRD-lite (D2). The numbers always come from `lib/data.ts`, never from the LLM.

## Run locally

```bash
npm install
npm run dev   # http://localhost:3000
```

## Deploy to Vercel (about 10 minutes)

1. Push this folder to a new GitHub repo:
   ```bash
   git init && git add . && git commit -m "NOVARA prototype"
   git branch -M main
   git remote add origin https://github.com/<you>/novara-demo.git
   git push -u origin main
   ```
2. In Vercel: **Add New → Project → Import** the repo. The defaults (framework: Next.js) are correct.
3. Optional: under **Settings → Environment Variables**, add `ANTHROPIC_API_KEY` (and `ANTHROPIC_MODEL` if you want a different model). With a key, Claude rewrites the narrative text from the verified figures. Without one, the pre-written narratives are used and everything still works.
4. Deploy, then test the link on your phone and in a private window.

## How the AI is used

- `app/api/narrative/route.ts` sends the **verified facts** to Claude and asks for a 2–3 sentence executive narrative. The system prompt forbids adding numbers. It has a 5 s timeout and falls back to the pre-written text.
- Questions typed into the ask bar are routed by keyword (`routeQuestion` in `lib/data.ts`) to the matching screen. A question outside the demo gets "I don't have that data yet" instead of a made-up answer.
- The API key stays on the server (a Vercel environment variable) and is never sent to the browser.

## Demo path

`/` morning brief → click the high-impact flag or type the margin question → `/answer` → "Why?" → `/why` → "What are my NZ managers saying?" → `/escalations`.

## Structure

```
app/            pages: / (brief), /answer, /why, /escalations, api/narrative
components/     Sidebar, AskBar, Narrative, TrendChart, Waterfall
lib/data.ts     planted synthetic data + question router
```
