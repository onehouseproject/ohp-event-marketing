import { checkBotId } from "botid/server";
import { signUp, type Audience } from "./signup";

// The POST handler both signup routes share: bot check, JSON body, then the signup with the real
// network, environment and clock. Every response is one of the JSON shapes SignupForm reads.

const json = (body: unknown, status: number) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** Four characters a caller can read aloud: no 0/o, 1/l/i. */
const ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";
function randomId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
}

export function signupHandler(audience: Audience) {
  return async function POST(request: Request) {
    // BotID only really checks on a Vercel deployment; elsewhere it reports a human.
    const verification = await checkBotId({
      developmentOptions: { isDevelopment: process.env.VERCEL !== "1" },
    });
    if (verification.isBot) return json({ status: "blocked" }, 403);

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return json({ status: "error" }, 400);
    }

    const result = await signUp(audience, body, {
      fetch,
      env: {
        highLevelToken: process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN,
        highLevelLocationId: process.env.HIGHLEVEL_LOCATION_ID,
        givebutterApiKey: process.env.GIVEBUTTER_API_KEY,
        resendApiKey: process.env.RESEND_API_KEY,
        notifyTo: process.env.SIGNUP_NOTIFY_TO,
      },
      now: Date.now,
      randomId,
      warn: (message) => console.error(message),
    });
    return json(result.body, result.status);
  };
}
