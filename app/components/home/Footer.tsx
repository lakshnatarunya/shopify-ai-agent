export default function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-white">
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
                  d="M12 3.5c-2.8 2.4-4.5 5.2-4.5 8.2a4.5 4.5 0 0 0 9 0c0-3-1.7-5.8-4.5-8.2Z"
                />
              </svg>
            </span>
            <span className="font-display text-lg font-semibold text-ink">
              Aether
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            An AI commerce assistant for discovering products, comparing
            options, and shopping with confidence.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div>
            <p className="text-sm font-semibold text-ink">Explore</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <a href="#featured-products" className="hover:text-ink">
                  Products
                </a>
              </li>
              <li>
                <a href="#categories" className="hover:text-ink">
                  Categories
                </a>
              </li>
              <li>
                <a href="#ai-assistant" className="hover:text-ink">
                  Ask AI
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">Support</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <a href="#why-aether" className="hover:text-ink">
                  Why Aether
                </a>
              </li>
              <li>
                <span className="text-muted/70">Help Center</span>
              </li>
              <li>
                <span className="text-muted/70">Returns</span>
              </li>
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="text-sm font-semibold text-ink">Coming soon</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>Full AI chat</li>
              <li>Accounts & wishlist sync</li>
              <li>Checkout</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Aether. Built for AI-first commerce.</p>
          <p>UI preview · No auth or payments yet</p>
        </div>
      </div>
    </footer>
  );
}
