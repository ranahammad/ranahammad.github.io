/**
 * Chat endpoint for ranahammad.me. The page posts the conversation; this Worker adds
 * the system prompt and Rana's public profile, asks Claude, and streams the answer
 * back as server-sent events. The Anthropic API key stays here, never in the page.
 *
 *   POST /chat  { messages: [{ role: "user" | "assistant", content: string }, ...] }
 *   ->  text/event-stream: data: {"text": "..."} ... then data: {"done": true}
 */
import Anthropic from "@anthropic-ai/sdk";
import { knowledge, systemPrompt } from "./knowledge";

interface Env {
  ANTHROPIC_API_KEY: string;
  ALLOWED_ORIGINS: string;
  RATE_LIMITER: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const MODEL = "claude-opus-5-6";
const MAX_TURNS = 12; // messages kept from the conversation
const MAX_CHARS = 1000; // per visitor message
const EMAIL = "rana.hammad@live.com";

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const origin = request.headers.get("Origin") ?? "";
    const allowed = env.ALLOWED_ORIGINS.split(",").map((o) => o.trim());
    const cors: Record<string, string> = allowed.includes(origin)
      ? { "Access-Control-Allow-Origin": origin, Vary: "Origin" }
      : {};

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: { ...cors, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" },
      });
    }
    const url = new URL(request.url);
    if (request.method !== "POST" || url.pathname !== "/chat") return json({ error: "Not found" }, 404, cors);
    if (!cors["Access-Control-Allow-Origin"]) return json({ error: "Origin not allowed" }, 403, cors);

    const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
    const { success } = await env.RATE_LIMITER.limit({ key: ip });
    if (!success) return json({ error: `Too many questions in a short time. Please wait a minute, or email ${EMAIL}.` }, 429, cors);

    const messages = parseMessages(await request.json().catch(() => null));
    if (!messages) return json({ error: "Invalid request" }, 400, cors);

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
    const { readable, writable } = new TransformStream<Uint8Array>();
    const writer = writable.getWriter();
    const encoder = new TextEncoder();
    const send = (data: object) => writer.write(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));

    const run = async () => {
      try {
        const stream = client.beta.messages.stream({
          model: MODEL,
          // Short answers by design; also caps what one question can cost.
          max_tokens: 1500,
          // Chat answers from a fixed document: low effort keeps replies quick and cheap.
          output_config: { effort: "low" },
          // If a safety classifier declines, retry on a fallback model chosen by the API.
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          // The rules and the profile are identical on every request, so they are cached.
          system: [
            { type: "text", text: systemPrompt },
            { type: "text", text: `<knowledge>\n${knowledge}\n</knowledge>`, cache_control: { type: "ephemeral", ttl: "1h" } },
          ],
          messages,
        });
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            await send({ text: event.delta.text });
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") {
          await send({ text: `I can't help with that one. For anything else about Rana's work, please email ${EMAIL}.` });
        }
        await send({ done: true });
      } catch (error) {
        const busy = error instanceof Anthropic.RateLimitError || (error instanceof Anthropic.APIError && error.status === 529);
        console.error("chat error", error instanceof Anthropic.APIError ? error.status : error);
        await send({ error: busy ? "The assistant is busy right now. Please try again in a moment." : `Something went wrong. You can email Rana at ${EMAIL}.` });
      } finally {
        await writer.close();
      }
    };
    // Keep the Worker alive until the stream finishes.
    ctx.waitUntil(run());

    return new Response(readable, {
      headers: { ...cors, "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-store" },
    });
  },
};

/** Keeps only well-formed text turns, starting with a visitor message and alternating. */
function parseMessages(body: unknown): Anthropic.Beta.BetaMessageParam[] | null {
  if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) return null;
  const raw = (body as { messages: unknown[] }).messages.slice(-MAX_TURNS);
  const out: Anthropic.Beta.BetaMessageParam[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_CHARS);
    if (!text) continue;
    if (out.length === 0 && role !== "user") continue;
    if (out.length && out[out.length - 1].role === role) return null;
    out.push({ role, content: text });
  }
  return out.length && out[out.length - 1].role === "user" ? out : null;
}

function json(data: object, status: number, headers: Record<string, string>) {
  return new Response(JSON.stringify(data), { status, headers: { ...headers, "Content-Type": "application/json" } });
}
