"use client";

import { useEffect, useRef, useState } from "react";
import { chat } from "@/data/chat";
import { contact, site } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { ChatIcon, CloseIcon, MailIcon, SendIcon } from "./icons";

type Message = { role: "user" | "assistant"; content: string; error?: boolean };

const preview = process.env.NEXT_PUBLIC_CHAT_PREVIEW === "1";
const live = chat.enabled && chat.endpoint !== "";

/**
 * "Ask about Rana": a launcher at the bottom left that opens a chat with the AI
 * assistant. Renders nothing until the assistant is switched on in data/chat.ts,
 * except in a local preview build, where replies are samples and nothing is sent.
 */
export function ChatPanel() {
  if (!live && !preview) return null;
  return <Chat />;
}

function Chat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const abort = useRef<AbortController | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    // On touch screens, focusing would throw the keyboard up over the panel.
    if (matchMedia("(pointer: fine)").matches) field.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcher.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [messages]);

  useEffect(() => () => abort.current?.abort(), []);

  const close = () => {
    setOpen(false);
    launcher.current?.focus();
  };

  const ask = async (question: string) => {
    const text = question.trim().slice(0, chat.maxLength);
    if (!text || busy) return;
    const history: Message[] = [...messages.filter((m) => !m.error), { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    if (matchMedia("(pointer: fine)").matches) field.current?.focus();
    trackEvent("chat-question");

    const append = (chunk: string) =>
      setMessages((ms) => {
        const last = ms[ms.length - 1];
        return [...ms.slice(0, -1), { ...last, content: last.content + chunk }];
      });
    const fail = (message: string) =>
      setMessages((ms) => [...ms.slice(0, -1), { role: "assistant", content: message, error: true }]);

    const controller = new AbortController();
    abort.current = controller;
    try {
      if (!live) {
        await sampleReply(text, append, controller.signal);
      } else {
        await streamReply(history, append, controller.signal);
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        fail(error instanceof Error && error.message ? error.message : `Something went wrong. You can email Rana at ${contact.email}.`);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-40 print:hidden">
      {open ? (
        <section
          id="chat-panel"
          role="dialog"
          aria-label={chat.title}
          className="fixed inset-x-2 bottom-2 flex max-h-[min(36rem,calc(100dvh-5rem))] flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/30 sm:inset-x-auto sm:bottom-4 sm:left-4 sm:w-[23rem]"
        >
          <header className="flex items-center gap-3 border-b border-border px-4 py-3">
            <Avatar />
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold">{chat.title}</h2>
              <p className="truncate text-xs text-muted">{preview && !live ? "Preview · sample replies only" : chat.subtitle}</p>
            </div>
            <button type="button" onClick={close} aria-label="Close chat" className="rounded-md p-1.5 text-muted hover:bg-surface-2 hover:text-foreground">
              <CloseIcon className="size-4" />
            </button>
          </header>

          <div ref={list} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            <Bubble role="assistant">{chat.greeting}</Bubble>
            {messages.length === 0 ? (
              <ul className="flex flex-wrap gap-2 pt-1" aria-label="Suggested questions">
                {chat.suggestions.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => ask(s)}
                      className="rounded-full border border-border px-3 py-1.5 text-left text-xs text-foreground/90 transition-colors hover:border-accent/60 hover:text-accent"
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            {messages.map((m, i) => (
              <Bubble key={i} role={m.role} error={m.error}>
                {m.content || <Typing />}
              </Bubble>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="border-t border-border px-3 pb-3 pt-3"
          >
            <div className="flex items-end gap-2 rounded-xl border border-border bg-background px-3 py-2 focus-within:border-accent/60">
              <label htmlFor="chat-input" className="sr-only">
                Your question
              </label>
              <textarea
                id="chat-input"
                ref={field}
                rows={1}
                value={input}
                maxLength={chat.maxLength}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    ask(input);
                  }
                }}
                placeholder="Ask a question…"
                className="max-h-28 min-h-6 flex-1 resize-none bg-transparent text-sm outline-none focus-visible:outline-none placeholder:text-muted"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label="Send"
                className="rounded-lg bg-accent p-1.5 text-background transition-opacity disabled:opacity-40"
              >
                <SendIcon />
              </button>
            </div>
            <p className="mt-2 flex items-center justify-between gap-2 text-[11px] text-muted">
              <span>AI answers can be wrong.</span>
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent("Hello from ranahammad.me")}`}
                onClick={() => trackEvent("chat-email")}
                className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
              >
                <MailIcon className="size-3.5" />
                Email Rana to know more
              </a>
            </p>
          </form>
        </section>
      ) : (
        <button
          ref={launcher}
          type="button"
          onClick={() => {
            setOpen(true);
            trackEvent("chat-open");
          }}
          aria-expanded={false}
          aria-controls="chat-panel"
          className="flex items-center gap-2 rounded-full border border-border bg-surface py-1.5 pl-1.5 pr-4 text-sm font-medium shadow-lg shadow-black/20 transition-colors hover:border-accent/60"
        >
          <Avatar small />
          <span className="hidden sm:inline">{chat.title}</span>
          <span className="sm:hidden">Ask</span>
          <ChatIcon className="size-4 text-accent" />
        </button>
      )}
    </div>
  );
}

function Avatar({ small = false }: { small?: boolean }) {
  return (
    <span className={`relative shrink-0 ${small ? "size-8" : "size-10"}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export serves images as-is */}
      <img src={site.photo} alt="" width={80} height={80} className="size-full rounded-full border border-border object-cover" />
      <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-surface bg-emerald-400" aria-hidden="true" />
    </span>
  );
}

function Bubble({ role, error, children }: { role: Message["role"]; error?: boolean; children: React.ReactNode }) {
  const mine = role === "user";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <p
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
          mine
            ? "rounded-br-md bg-accent text-background"
            : error
              ? "rounded-bl-md border border-red-400/40 bg-red-400/10"
              : "rounded-bl-md bg-surface-2"
        }`}
      >
        {mine ? <span className="sr-only">You: </span> : <span className="sr-only">Assistant: </span>}
        {children}
      </p>
    </div>
  );
}

function Typing() {
  return (
    <span className="inline-flex gap-1 py-1" aria-label="Thinking">
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-1.5 animate-pulse rounded-full bg-muted" style={{ animationDelay: `${i * 150}ms` }} />
      ))}
    </span>
  );
}

/** Reads the Worker's server-sent events: {text} chunks, then {done} or {error}. */
async function streamReply(history: Message[], append: (s: string) => void, signal: AbortSignal) {
  const res = await fetch(chat.endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
    signal,
  });
  if (!res.ok || !res.body) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? "");
  }
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) return;
    buffer += value;
    const events = buffer.split("\n\n");
    buffer = events.pop() ?? "";
    for (const event of events) {
      const line = event.split("\n").find((l) => l.startsWith("data: "));
      if (!line) continue;
      const data = JSON.parse(line.slice(6)) as { text?: string; error?: string; done?: boolean };
      if (data.error) throw new Error(data.error);
      if (data.text) append(data.text);
      if (data.done) return;
    }
  }
}

/** Preview only: a canned reply, streamed word by word so the panel behaves as it will live. */
async function sampleReply(question: string, append: (s: string) => void, signal: AbortSignal) {
  const reply =
    `This is a preview, so the assistant isn't connected yet and this reply is a sample. ` +
    `Once it's live, it will answer "${question}" from the content of this site, and suggest emailing Rana at ${contact.email} for anything it can't answer.`;
  for (const word of reply.split(/(?<= )/)) {
    if (signal.aborted) return;
    await new Promise((r) => setTimeout(r, 25));
    append(word);
  }
}
