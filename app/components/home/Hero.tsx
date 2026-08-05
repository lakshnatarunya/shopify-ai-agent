export default function Hero() {
  return (
    <section className="relative overflow-hidden mesh-hero">
      <div
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-accent/20 blur-3xl animate-soft-pulse"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl animate-soft-pulse"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:px-8 lg:pb-28 lg:pt-20">
        <div>
          <p className="animate-fade-up font-display text-sm font-semibold uppercase tracking-[0.22em] text-accent-deep">
            Aether
          </p>
          <h1 className="animate-fade-up-delay-1 mt-4 max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Shop Smarter with AI
          </h1>
          <p className="animate-fade-up-delay-2 mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Chat with an AI shopping assistant that discovers products,
            compares options, and guides every purchase — like Shopify met
            ChatGPT.
          </p>

          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#featured-products"
              className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-6 text-sm font-semibold text-white shadow-[0_12px_30px_-16px_rgba(11,18,32,0.55)] transition duration-300 hover:-translate-y-0.5 hover:bg-accent-deep hover:shadow-[0_16px_34px_-16px_rgba(15,118,110,0.65)] active:scale-[0.98]"
            >
              Start Shopping
            </a>
            <a
              href="#ai-assistant"
              className="inline-flex h-12 items-center justify-center rounded-full border border-ink/15 bg-white/70 px-6 text-sm font-semibold text-ink backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent-deep active:scale-[0.98]"
            >
              Ask AI
            </a>
          </div>

          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap gap-2">
            {["AI Powered", "Smart Search", "Instant Comparison"].map(
              (label) => (
                <span
                  key={label}
                  className="rounded-full border border-border/80 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-wide text-muted backdrop-blur"
                >
                  {label}
                </span>
              )
            )}
          </div>
        </div>

        <div className="relative animate-fade-up-delay-2">
          <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-accent/25 via-sky-300/20 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-ink shadow-[0_30px_80px_-40px_rgba(11,18,32,0.7)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(45,212,191,0.35),transparent_42%),radial-gradient(circle_at_80%_30%,rgba(56,189,248,0.22),transparent_40%),linear-gradient(160deg,#0b1220_0%,#123030_55%,#0b1220_100%)]" />
            <div className="relative flex min-h-[340px] flex-col justify-between p-6 sm:min-h-[400px] sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-teal-200/80">
                    Live assistant
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-white">
                    Your personal shopper
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-teal-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Online
                </span>
              </div>

              <div className="mt-8 space-y-3 animate-float-y">
                <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white/10 px-4 py-3 text-sm text-white/90 backdrop-blur">
                  Find me a lightweight laptop for travel under ₹60,000 with
                  solid battery life.
                </div>
                <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-md bg-teal-300/20 px-4 py-3 text-sm text-teal-50 backdrop-blur">
                  I found 6 strong matches. Top pick: a 1.3kg ultrabook with
                  14-hour battery — want a side-by-side comparison?
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {["Discover", "Compare", "Track"].map((label) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-center"
                  >
                    <p className="font-display text-sm font-semibold text-white">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
