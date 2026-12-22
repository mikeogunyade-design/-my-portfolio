import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { createHash } from "node:crypto";
export async function POST(request: Request) {
  if (Number(request.headers.get("content-length")) > 12000)
    return NextResponse.json({ error: "Too large" }, { status: 413 });
  const text = await request.text();
  if (text.length > 12000)
    return NextResponse.json({ error: "Too large" }, { status: 413 });
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success || parsed.data.website)
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const {
    RESEND_API_KEY,
    CONTACT_EMAIL,
    CONTACT_FROM_EMAIL,
    UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN,
  } = process.env;
  if (
    !RESEND_API_KEY ||
    !CONTACT_EMAIL ||
    !CONTACT_FROM_EMAIL ||
    !UPSTASH_REDIS_REST_URL ||
    !UPSTASH_REDIS_REST_TOKEN
  )
    return NextResponse.json(
      { error: "Delivery unavailable" },
      { status: 503 },
    );
  try {
    const ip =
      request.headers.get("x-vercel-forwarded-for") ||
      request.headers.get("x-forwarded-for") ||
      "local";
    const key =
      "contact:" +
      createHash("sha256").update(ip).digest("hex") +
      ":" +
      Math.floor(Date.now() / 3600000);
    const rate = await fetch(UPSTASH_REDIS_REST_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${UPSTASH_REDIS_REST_TOKEN}` },
      body: JSON.stringify([
        "EVAL",
        "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],3600) end; return n",
        1,
        key,
      ]),
    });
    if (!rate.ok) throw Error();
    const count = await rate.json();
    if (typeof count.result !== "number") throw Error();
    if (count.result > 5)
      return NextResponse.json({ error: "Try again later" }, { status: 429 });
    const d = parsed.data;
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_EMAIL],
        reply_to: d.email,
        subject: d.subject,
        text: `${d.name} (${d.category || "Enquiry"})\n\n${d.message}`,
      }),
    });
    if (!sent.ok) throw Error();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Delivery unavailable" },
      { status: 503 },
    );
  }
}
