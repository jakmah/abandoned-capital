import { createChallenge, randomInt } from "altcha-lib";
import { deriveKey } from "altcha-lib/algorithms/pbkdf2";

export const dynamic = "force-dynamic";

export async function GET() {
  const secret = process.env.ALTCHA_HMAC_KEY;
  const keySecret = process.env.ALTCHA_HMAC_KEY_SECRET;
  if (!secret || !keySecret) {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
  const challenge = await createChallenge({
    algorithm: "PBKDF2/SHA-256",
    cost: 5_000,
    counter: randomInt(5_000, 10_000),
    deriveKey,
    hmacSignatureSecret: secret,
    hmacKeySignatureSecret: keySecret,
    expiresAt: new Date(Date.now() + 10 * 60 * 1000),
  });
  return Response.json(challenge, { headers: { "Cache-Control": "no-store" } });
}
