const benefits = [
  {
    title: "Personalized recommendations",
    description:
      "Get product suggestions tailored to your budget, taste, and shopping goals.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3.5 13.8 9H20l-5 3.6L16.8 18 12 14.8 7.2 18 9 12.6 4 9h6.2L12 3.5Z"
      />
    ),
  },
  {
    title: "Product comparison",
    description:
      "Compare specs, price, and reviews side by side before you decide.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 7h4v10H7V7Zm6 4h4v6h-4v-6ZM5 21h14M5 3h14"
      />
    ),
  },
  {
    title: "Smart search",
    description:
      "Describe what you need in natural language — skip keyword guessing.",
    icon: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path strokeLinecap="round" d="m16.5 16.5 3 3" />
      </>
    ),
  },
  {
    title: "Instant FAQ answers",
    description:
      "Shipping, returns, sizing, and policies — answered in seconds.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 9h8M8 13h5M7 5h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4 3v-3H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
      />
    ),
  },
  {
    title: "Order tracking",
    description:
      "Ask where your package is and get clear status updates instantly.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 7h11l5 4v6H4V7Zm11 0v4h5M8 19.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm9 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"
      />
    ),
  },
];

export default function WhyChooseAi() {
  return (
    <section id="why-aether" className="bg-ink py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
            Why Aether
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Why choose AI shopping
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/65 sm:text-lg">
            Commerce that thinks with you — less scrolling, more confident
            decisions.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-200">
              AI Recommended
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-200">
              Personalized
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {benefits.map((benefit) => (
            <article
              key={benefit.title}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:bg-white/[0.07]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-400/15 text-teal-200">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden
                >
                  {benefit.icon}
                </svg>
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
