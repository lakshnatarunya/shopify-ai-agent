"use client";

import {
  useEffect,
  useRef,
  useState,
  useEffectEvent,
  type FormEvent,
} from "react";

const examplePrompts = [
  "Recommend a laptop under ₹60,000",
  "Compare iPhone vs Samsung",
  "Find birthday gifts",
  "Show trending headphones",
  "Best gaming keyboard",
];

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  text: string;
};

const seedMessages: ChatMessage[] = [
  {
    id: "seed-1",
    role: "assistant",
    text: "Hi! I'm your Aether shopping assistant. Ask me to find products, compare options, or track an order.",
  },
  {
    id: "seed-2",
    role: "user",
    text: "Show trending headphones",
  },
  {
    id: "seed-3",
    role: "assistant",
    text: "Here are standout wireless picks with strong battery life and reviews. Want me to compare noise cancellation vs value?",
  },
];

export default function AiAssistantPreview() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(seedMessages);
  const [isTyping, setIsTyping] = useState(false);
  const [inputFlash, setInputFlash] = useState(false);
  const [activePrompt, setActivePrompt] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const typeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const messageIdRef = useRef(seedMessages.length);

  const scrollToBottom = useEffectEvent(() => {
    const node = scrollRef.current;
    if (!node) return;
    node.scrollTo({ top: node.scrollHeight, behavior: "smooth" });
  });

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (typeIntervalRef.current) clearInterval(typeIntervalRef.current);
    };
  }, []);

  function clearTypewriter() {
    if (typeIntervalRef.current) {
      clearInterval(typeIntervalRef.current);
      typeIntervalRef.current = null;
    }
  }

  function populatePrompt(prompt: string) {
    clearTypewriter();
    setActivePrompt(prompt);
    setInput("");
    setInputFlash(true);
    inputRef.current?.focus();

    let index = 0;
    typeIntervalRef.current = setInterval(() => {
      index += 1;
      setInput(prompt.slice(0, index));
      if (index >= prompt.length) {
        clearTypewriter();
        setInputFlash(false);
      }
    }, 18);
  }

  function sendPrompt(prompt: string) {
    const trimmed = prompt.trim();
    if (!trimmed) return;

    clearTypewriter();
    setInputFlash(false);
    setActivePrompt(null);
    setInput("");
    setIsTyping(true);
    messageIdRef.current += 1;

    const userMessage: ChatMessage = {
      id: `user-${messageIdRef.current}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);

    window.setTimeout(() => {
      messageIdRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${messageIdRef.current}`,
          role: "assistant",
          text: "AI responses will appear here soon. Your assistant UI is ready for the upcoming Commerce Agent — explore products below in the meantime.",
        },
      ]);
      setIsTyping(false);
    }, 900);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendPrompt(input);
  }

  return (
    <section
      id="ai-assistant"
      className="relative overflow-hidden py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-24 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl animate-assistant-glow"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[8%] top-40 h-64 w-64 rounded-full bg-sky-400/15 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-deep">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            AI Powered
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            Your AI shopping centerpiece
          </h2>
          <p className="mt-4 text-base text-muted sm:text-lg">
            Ask naturally. Discover, compare, and decide — the assistant is
            designed as the heart of Aether.
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div className="flex flex-col justify-center space-y-3">
            <div className="mb-1 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-ink">Suggested prompts</p>
              <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-muted ring-1 ring-border">
                Smart Search
              </span>
            </div>
            {examplePrompts.map((prompt) => {
              const isActive = activePrompt === prompt;
              return (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => populatePrompt(prompt)}
                  className={`group flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm transition duration-300 ${
                    isActive
                      ? "border-accent/50 bg-accent-soft/80 text-accent-deep shadow-[0_18px_40px_-24px_rgba(15,118,110,0.45)]"
                      : "border-border bg-surface text-ink shadow-[0_10px_30px_-24px_rgba(11,18,32,0.35)] hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-[0_18px_40px_-24px_rgba(15,118,110,0.35)]"
                  }`}
                >
                  <span>{prompt}</span>
                  <span
                    className={`transition ${
                      isActive
                        ? "text-accent"
                        : "text-muted group-hover:text-accent"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
            <p className="pt-2 text-xs text-muted">
              Click a prompt to fill the chat — ready for the live agent later.
            </p>
          </div>

          <div className="relative">
            <div
              className="pointer-events-none absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-accent/25 via-sky-300/15 to-transparent blur-2xl animate-assistant-glow"
              aria-hidden
            />
            <div className="glass-panel relative overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-36px_rgba(15,118,110,0.55)]">
              <div className="flex items-center justify-between border-b border-white/60 bg-white/50 px-5 py-4 backdrop-blur-xl sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-deep text-white shadow-[0_10px_24px_-12px_rgba(15,118,110,0.8)]">
                    <SparkIcon />
                    <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-status-pulse" />
                    </span>
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-ink sm:text-base">
                      Aether Assistant
                    </p>
                    <p className="flex items-center gap-1.5 text-xs text-muted">
                      <span className="font-medium text-accent-deep">Online</span>
                      <span aria-hidden>·</span>
                      Instant Comparison ready
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent-deep">
                  Preview
                </span>
              </div>

              <div
                ref={scrollRef}
                className="flex h-[420px] flex-col gap-3.5 overflow-y-auto scroll-smooth bg-gradient-to-b from-white/90 via-[#f5faf9]/90 to-[#eef6f5]/95 px-5 py-5 sm:h-[460px] sm:px-6"
              >
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`animate-chat-in max-w-[88%] px-4 py-3 text-sm leading-relaxed sm:text-[15px] ${
                      message.role === "user"
                        ? "ml-auto rounded-[1.25rem] rounded-br-md bg-ink text-white shadow-[0_12px_30px_-18px_rgba(11,18,32,0.55)]"
                        : "rounded-[1.25rem] rounded-bl-md bg-white/90 text-ink shadow-[0_10px_28px_-18px_rgba(11,18,32,0.35)] ring-1 ring-border/80 backdrop-blur"
                    }`}
                  >
                    {message.text}
                  </div>
                ))}

                {isTyping ? (
                  <div className="animate-chat-in flex max-w-[70%] items-center gap-1 rounded-[1.25rem] rounded-bl-md bg-white/90 px-4 py-3 ring-1 ring-border/80">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:0ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:120ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:240ms]" />
                  </div>
                ) : null}
              </div>

              <form
                onSubmit={onSubmit}
                className="border-t border-white/70 bg-white/70 p-4 backdrop-blur-xl sm:p-5"
              >
                <div
                  className={`flex items-center gap-2 rounded-full border bg-white p-1.5 shadow-[0_10px_30px_-20px_rgba(11,18,32,0.35)] transition duration-300 ${
                    inputFlash
                      ? "border-accent/50 ring-4 ring-accent/15"
                      : "border-border focus-within:border-accent/40 focus-within:ring-4 focus-within:ring-accent/10"
                  }`}
                >
                  <label htmlFor="ai-prompt" className="sr-only">
                    Ask the shopping assistant
                  </label>
                  <input
                    ref={inputRef}
                    id="ai-prompt"
                    value={input}
                    onChange={(event) => {
                      setActivePrompt(null);
                      setInput(event.target.value);
                    }}
                    placeholder="Ask anything about products, gifts, or orders..."
                    className="h-11 flex-1 bg-transparent px-4 text-sm text-ink outline-none placeholder:text-muted/80"
                  />
                  <span
                    className="hidden h-5 w-px bg-border sm:block"
                    aria-hidden
                  />
                  <span className="hidden items-center text-muted sm:inline-flex">
                    <span className="typing-caret mr-2" aria-hidden />
                  </span>
                  <button
                    type="submit"
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-white transition hover:bg-accent-deep hover:shadow-[0_12px_28px_-14px_rgba(15,118,110,0.8)] active:scale-[0.98]"
                  >
                    Send
                    <SendIcon />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SparkIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v3M12 18v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M3 12h3M18 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
      />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 12h14M13 6l6 6-6 6"
      />
    </svg>
  );
}
