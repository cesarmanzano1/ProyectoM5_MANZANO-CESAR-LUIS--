// src/pages/AdminPage.tsx
import type { JSX } from "react";

export function AdminPage(): JSX.Element {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center shadow-sm">
        <p className="text-2xl font-extrabold text-[var(--text)]">admin</p>
      </div>
    </main>
  );
}