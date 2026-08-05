"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Shop", href: "#featured-products" },
  { label: "Categories", href: "#categories" },
  { label: "Ask AI", href: "#ai-assistant" },
  { label: "Why Aether", href: "#why-aether" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-white shadow-sm transition group-hover:bg-accent-deep">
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
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.5 14.5c.8 1.2 1.9 1.9 2.5 1.9s1.7-.7 2.5-1.9"
              />
            </svg>
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            Aether
          </span>
        </Link>

        <nav className="ml-4 hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-black/[0.03] hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <div
            className={`hidden items-center overflow-hidden rounded-full border border-border bg-background transition-all duration-300 md:flex ${
              searchOpen ? "w-64" : "w-48 focus-within:w-64"
            }`}
          >
            <label htmlFor="site-search" className="sr-only">
              Search products
            </label>
            <span className="pl-3 text-muted" aria-hidden>
              <SearchIcon />
            </span>
            <input
              id="site-search"
              type="search"
              placeholder="Search products..."
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setSearchOpen(false)}
              className="w-full bg-transparent px-2 py-2 text-sm text-ink outline-none placeholder:text-muted/80"
            />
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition hover:border-ink/20 hover:text-ink md:hidden"
            aria-label="Search"
          >
            <SearchIcon />
          </button>

          <a
            href="#wishlist"
            className="hidden h-10 items-center gap-2 rounded-full border border-border px-3 text-sm font-medium text-muted transition hover:border-ink/20 hover:text-ink sm:inline-flex"
            aria-label="Wishlist"
          >
            <HeartIcon />
            <span className="hidden lg:inline">Wishlist</span>
          </a>

          <a
            href="#cart"
            className="relative inline-flex h-10 items-center gap-2 rounded-full border border-border px-3 text-sm font-medium text-muted transition hover:border-ink/20 hover:text-ink"
            aria-label="Cart"
          >
            <CartIcon />
            <span className="hidden lg:inline">Cart</span>
            <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
              0
            </span>
          </a>

          <Link
            href="/login"
            className="inline-flex h-10 items-center rounded-full bg-ink px-4 text-sm font-semibold text-white transition hover:bg-accent-deep"
          >
            Login
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-border bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-ink hover:bg-background"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex items-center gap-2 rounded-full border border-border bg-background px-3">
            <SearchIcon />
            <input
              type="search"
              placeholder="Search products..."
              className="w-full bg-transparent py-2.5 text-sm outline-none"
            />
          </div>
        </div>
      ) : null}
    </header>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="11" cy="11" r="6.5" />
      <path strokeLinecap="round" d="m16.5 16.5 3 3" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 7.5a3.8 3.8 0 0 1 7 3.3C19 15.6 12 20 12 20Z"
      />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h2l1.4 9.2a2 2 0 0 0 2 1.7h7.3a2 2 0 0 0 2-1.6L20 8H7" />
      <circle cx="10" cy="20" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="17" cy="20" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path strokeLinecap="round" d="M5 7h14M5 12h14M5 17h14" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path strokeLinecap="round" d="m7 7 10 10M17 7 7 17" />
    </svg>
  );
}
