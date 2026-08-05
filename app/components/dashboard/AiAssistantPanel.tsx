"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import type { DashboardData } from "@/app/lib/dashboard";
import type {
  AgentConversationMessage,
  AgentResponse,
} from "@/app/lib/agent/types";

type AiAssistantPanelProps = {
  customerName: string;
  aiContext: DashboardData["aiContext"];
};

const suggestions = [
  "Where is my latest order?",
  "Recommend products similar to my purchases.",
  "Show items from my wishlist.",
  "Compare products before I buy.",
  "What are your return policies?",
];

export default function AiAssistantPanel({
  customerName,
  aiContext,
}: AiAssistantPanelProps) {
  const [messages, setMessages] = useState<
    Array<AgentConversationMessage & { id: string; localOnly?: boolean }>
  >([
    {
      id: "welcome",
      role: "assistant",
      content: `Hi ${customerName.split(" ")[0]} — I'm Aether, your shopping assistant. Ask about orders, wishlist, recommendations, product comparisons, or store policies and I'll help in natural language.`,
      localOnly: true,
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  async function sendMessage(message: string) {
    const content = message.trim();
    if (!content || isLoading) return;

    const history = messages
      .filter((item) => !item.localOnly)
      .map(({ role, content: previousContent }) => ({
        role,
        content: previousContent,
      }));
    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user" as const,
      content,
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId: aiContext.customerId,
          message: content,
          history,
        }),
      });
      const result = (await response.json()) as AgentResponse;

      if (!response.ok) {
        throw new Error(
          result.response || "Aether couldn't complete that request."
        );
      }

      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: result.response,
        },
      ]);
    } catch (requestError) {
      setMessages((current) =>
        current.map((item) =>
          item.id === userMessage.id ? { ...item, localOnly: true } : item
        )
      );
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Aether is temporarily unavailable. Please try again."
      );
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    <section
      id="dashboard-ai"
      className="relative overflow-hidden rounded-[2rem] border border-border"
    >
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl animate-assistant-glow"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-sky-400/15 blur-3xl"
        aria-hidden
      />

      <div className="glass-panel relative rounded-[2rem] p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-deep">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              AI Commerce Assistant
            </span>
            <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Your personalized shopping assistant
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Hi {customerName.split(" ")[0]} — I use your live shopping data
              for orders, wishlist, recommendations, and FAQs, then reply in
              natural language with Gemini.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-white/80 px-4 py-3 text-xs text-muted backdrop-blur">
            <p className="font-semibold uppercase tracking-[0.14em] text-ink">
              Active customer context
            </p>
            <ul className="mt-2 space-y-1">
              <li>Customer · {aiContext.customerName}</li>
              <li>Orders · {aiContext.recentOrderNumbers.length} recent</li>
              <li>Wishlist · {aiContext.wishlistProductIds.length} items</li>
              <li>Reviews · {aiContext.reviewCount}</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-ink">Try asking</p>
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => {
                  setInput(suggestion);
                  setError(null);
                  inputRef.current?.focus();
                }}
                className="w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-left text-sm text-ink shadow-[0_10px_28px_-22px_rgba(11,18,32,0.35)] transition hover:-translate-y-0.5 hover:border-accent/30 hover:bg-white"
              >
                {suggestion}
              </button>
            ))}
          </div>

          <div className="overflow-hidden rounded-[1.5rem] border border-border bg-white/70 shadow-[0_20px_50px_-30px_rgba(15,118,110,0.4)]">
            <div className="flex items-center justify-between border-b border-border/80 px-5 py-4">
              <div>
                <p className="font-display text-sm font-semibold text-ink">
                  Aether Assistant
                </p>
                <p className="text-xs text-muted">
                  Gemini connected · tools + conversation
                </p>
              </div>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-700 ring-1 ring-emerald-100">
                Commerce live
              </span>
            </div>

            <div
              ref={scrollRef}
              aria-live="polite"
              className="flex h-80 flex-col gap-3 overflow-y-auto scroll-smooth bg-gradient-to-b from-white to-[#f3f7f7] px-5 py-5"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`animate-chat-in max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "ml-auto rounded-br-md bg-ink text-white"
                      : "rounded-bl-md bg-white text-ink ring-1 ring-border/70"
                  }`}
                >
                  {message.content}
                </div>
              ))}

              {isLoading ? (
                <div className="flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-md bg-white px-4 py-3 ring-1 ring-border/70">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:0ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:120ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:240ms]" />
                  <span className="sr-only">Aether is typing</span>
                </div>
              ) : null}
            </div>

            <form
              onSubmit={handleSubmit}
              className="border-t border-border/80 bg-white/80 p-4"
            >
              <div className="flex items-center gap-2 rounded-full border border-border bg-background p-1.5 transition focus-within:border-accent/40 focus-within:ring-4 focus-within:ring-accent/10">
                <label htmlFor="dashboard-agent-input" className="sr-only">
                  Message Aether
                </label>
                <input
                  ref={inputRef}
                  id="dashboard-agent-input"
                  type="text"
                  value={input}
                  onChange={(event) => {
                    setInput(event.target.value);
                    if (error) setError(null);
                  }}
                  disabled={isLoading}
                  maxLength={1_000}
                  placeholder="Ask Aether a shopping question..."
                  className="h-11 min-w-0 flex-1 bg-transparent px-4 text-sm text-ink outline-none placeholder:text-muted/70 disabled:cursor-wait"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="inline-flex h-11 shrink-0 items-center rounded-full bg-accent px-5 text-sm font-semibold text-white transition hover:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isLoading ? "Thinking…" : "Send"}
                </button>
              </div>
              {error ? (
                <p
                  role="alert"
                  className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-center text-xs text-rose-700 ring-1 ring-rose-100"
                >
                  {error}
                </p>
              ) : (
                <p className="mt-3 text-center text-xs text-muted">
                  Natural replies powered by Gemini · tools stay factual
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Chat sends customerId, message, and history. The agent runs
            commerce tools then asks Gemini to narrate verified results. */}
        <div className="sr-only" data-aether-customer-id={aiContext.customerId}>
          AI context ready for {aiContext.customerName}
        </div>
      </div>
    </section>
  );
}
