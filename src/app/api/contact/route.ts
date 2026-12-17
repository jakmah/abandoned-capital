import { verifySolution } from "altcha-lib";
import { deriveKey } from "altcha-lib/algorithms/pbkdf2";
import nodemailer from "nodemailer";

export const dynamic = "force-dynamic";

// Best-effort replay guard (per serverless instance; challenges also expire after 10 min).
const used = new Set<string>();

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\r/g, "").trim().slice(0, max) : "";

export async function POST(request: Request) {
  const secret = process.env.ALTCHA_HMAC_KEY;
  const keySecret = process.env.ALTCHA_HMAC_KEY_SECRET;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!secret || !keySecret || !SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return Response.json({ ok: false, error: "unavailable" }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 200).replace(/\n/g, " ");
  const email = clean(body.email, 200).replace(/\n/g, "");
  const subject = clean(body.subject, 200).replace(/\n/g, " ");
  const message = clean(body.message, 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const raw = clean(body.altcha, 20_000);
  let verified = false;
  try {
    const payload = JSON.parse(Buffer.from(raw, "base64").toString("utf8"));
    const sig = String(payload?.challenge?.signature ?? "");
    if (sig && !used.has(sig)) {
      const result = await verifySolution({
        challenge: payload.challenge,
        solution: payload.solution,
        deriveKey,
        hmacSignatureSecret: secret,
        hmacKeySignatureSecret: keySecret,
      });
      verified = result.verified;
      if (verified) {
        used.add(sig);
        if (used.size > 5000) used.clear();
      }
    }
  } catch {
    verified = false;
  }
  if (!verified) {
    return Response.json({ ok: false, error: "captcha" }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: Number(SMTP_PORT) === 465,
    requireTLS: Number(SMTP_PORT || 587) !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: { name: "Abandoned Capital website", address: SMTP_USER },
      to: CONTACT_TO || "info@abandoned.capital",
      replyTo: { name, address: email },
      subject: `[Website] ${subject || "Contact form"}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}\n`,
    });
  } catch {
    return Response.json({ ok: false, error: "send" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
