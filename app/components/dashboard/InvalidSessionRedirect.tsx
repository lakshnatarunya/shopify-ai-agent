"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function InvalidSessionRedirect() {
  const router = useRouter();

  useEffect(() => {
    void fetch("/api/session", { method: "DELETE" }).finally(() => {
      router.replace("/login");
      router.refresh();
    });
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="glass-panel max-w-md rounded-[1.75rem] p-8 text-center">
        <p className="font-display text-lg font-semibold text-ink">
          Session expired
        </p>
        <p className="mt-2 text-sm text-muted">
          Redirecting you to identify your customer profile…
        </p>
      </div>
    </main>
  );
}
