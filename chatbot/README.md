# Ask about Rana: the site's AI assistant

Not live yet. The panel (`components/chat-panel.tsx`) stays hidden until `data/chat.ts` has `enabled: true` and an `endpoint`.

## What it knows

Only what is already public on ranahammad.me:

- `chatbot/knowledge.md`: the generated profile (`public/rana-hammad-hussain-profile.md`) plus the published journal entries. Read this file to see everything the assistant can say.
- `chatbot/system-prompt.md`: the rules. It answers only from the knowledge, says when it doesn't know, never shares private details, and suggests emailing Rana for more.

Both are rebuilt into `chatbot/worker/src/knowledge.ts` on every site build, or with `npm run chatbot:knowledge`. Redeploy the Worker after content changes so it picks them up.

## How it works

The page posts the conversation to a Cloudflare Worker (`chatbot/worker`). The Worker adds the rules and the knowledge, asks Claude, and streams the reply back. The API key lives only in the Worker as a secret. The Worker also:

- accepts requests only from ranahammad.me (and localhost);
- limits each visitor to 8 questions a minute;
- keeps the last 12 messages, cuts each question at 1,000 characters and caps each answer at 1,500 tokens;
- caches the rules and knowledge, so repeat questions cost less.

## Preview locally

```bash
NEXT_PUBLIC_CHAT_PREVIEW=1 npm run dev
```

The panel then shows sample replies; nothing is sent anywhere.

## Going live (needs Rana's approval)

1. Create an Anthropic API key, and set a monthly spend limit for it in the Claude Console.
2. Deploy the Worker to Rana's Cloudflare account. This creates a `*.workers.dev` address and changes no DNS:

   ```bash
   cd chatbot/worker && npm install
   npx wrangler login
   npx wrangler secret put ANTHROPIC_API_KEY
   npx wrangler deploy
   ```

3. Put the Worker's URL, ending in `/chat`, in `data/chat.ts` as `endpoint`, set `enabled: true`, and push.
