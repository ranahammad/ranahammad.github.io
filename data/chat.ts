/**
 * The "Ask about Rana" assistant (components/chat-panel.tsx). It answers from the
 * public site content through a Cloudflare Worker (chatbot/worker), which holds the
 * API key. Off until the Worker is deployed: set `enabled: true` and `endpoint` then.
 *
 * To preview the panel locally with sample replies (no Worker, no API calls):
 *   NEXT_PUBLIC_CHAT_PREVIEW=1 npm run dev
 */
export const chat = {
  enabled: false,
  /** The Worker's chat URL, e.g. https://ranahammad-chatbot.<account>.workers.dev/chat */
  endpoint: "",
  title: "Ask about Rana",
  subtitle: "AI assistant · answers from this site",
  greeting:
    "Hi! I'm an AI assistant that answers questions about Rana's experience, work and ways of working, from what's on this site. What would you like to know?",
  suggestions: [
    "What does Rana do at Mindvalley?",
    "What AI products has Rana shipped?",
    "How does Rana lead engineering teams?",
    "Is Rana open to relocation?",
  ],
  /** Longest question a visitor can send (the Worker enforces the same). */
  maxLength: 1000,
};
