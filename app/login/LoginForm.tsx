"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type LoginFormProps = {
  sampleEmails: string[];
};

export default function LoginForm({ sampleEmails }: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function identify(nextEmail: string) {
    const trimmed = nextEmail.trim();
    if (!trimmed) {
      setError("Please enter an email address.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = (await response.json()) as {
        message?: string;
        redirectTo?: string;
      };

      if (!response.ok) {
        setError(
          data.message ??
            "Customer not found. Please use one of the existing customer email addresses."
        );
        return;
      }

      router.push(data.redirectTo ?? "/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void identify(email);
  }

  return (
    <div className="w-full">
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-semibold text-ink"
          >
            Email address
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError(null);
            }}
            placeholder="you@example.com"
            className="h-12 w-full rounded-2xl border border-border bg-white px-4 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-accent/40 focus:ring-4 focus:ring-accent/10"
            disabled={loading}
          />
        </div>

        {error ? (
          <div
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {error}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-12 w-full items-center justify-center rounded-full bg-ink text-sm font-semibold text-white transition hover:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Finding your profile…" : "Continue"}
        </button>
      </form>

      {sampleEmails.length > 0 ? (
        <div className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Try a demo email
          </p>
          <div className="mt-3 flex flex-col gap-2">
            {sampleEmails.map((sample) => (
              <button
                key={sample}
                type="button"
                disabled={loading}
                onClick={() => {
                  setEmail(sample);
                  void identify(sample);
                }}
                className="group flex items-center justify-between rounded-2xl border border-border bg-background/80 px-4 py-3 text-left text-sm text-ink transition hover:border-accent/35 hover:bg-accent-soft/40 disabled:opacity-60"
              >
                <span className="truncate">{sample}</span>
                <span className="shrink-0 text-muted transition group-hover:text-accent">
                  Use →
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
