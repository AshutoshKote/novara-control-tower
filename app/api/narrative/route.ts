import { NextResponse } from "next/server";

// Optional: turns verified figures into a 2–3 sentence executive narrative with Claude.
// Without ANTHROPIC_API_KEY it returns 204 and the page keeps its pre-written text.
// The model only rephrases the facts it is given; it never produces numbers of its own.

export const runtime = "nodejs";

const ALLOWED_TOPICS = new Set(["answer", "why", "escalations"]);

export async function POST(req: Request) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return new NextResponse(null, { status: 204 });

  let body: { topic?: string; facts?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
  const topic = String(body.topic ?? "");
  const facts = String(body.facts ?? "").slice(0, 2000);
  if (!ALLOWED_TOPICS.has(topic) || !facts) return NextResponse.json({ error: "bad request" }, { status: 400 });

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5",
        max_tokens: 220,
        system:
          "You are Novara, an executive analyst for a grocery retailer's CEO. Write 2-3 short, plain sentences for the CEO. Use ONLY the facts and numbers provided, exactly as given. Do not add numbers, causes or recommendations that are not in the facts. No preamble, no bullet points.",
        messages: [{ role: "user", content: `Facts:\n${facts}` }],
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!r.ok) return new NextResponse(null, { status: 204 });
    const data = await r.json();
    const text = Array.isArray(data?.content)
      ? data.content.filter((c: { type: string }) => c.type === "text").map((c: { text: string }) => c.text).join(" ").trim()
      : "";
    if (!text) return new NextResponse(null, { status: 204 });
    return NextResponse.json({ text });
  } catch {
    return new NextResponse(null, { status: 204 });
  }
}
