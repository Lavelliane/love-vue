import Link from "next/link";
import { challenges } from "@/src/data/challenges";

export default function DojoIndexPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] px-6 py-10 text-[var(--text-primary)]">
      <header className="mx-auto max-w-5xl">
        <p className="text-xs uppercase tracking-wide text-[var(--accent-warning)]">
          Layer 3
        </p>
        <h1 className="mt-2 text-3xl font-bold">The Dojo</h1>
        <p className="mt-2 max-w-2xl text-[var(--text-muted)]">
          Practical challenges: spot bugs, fill gaps, build from a spec. Hints cost points. Use them
          wisely.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block text-sm text-[var(--accent-vue)] hover:underline"
        >
          ← Back home
        </Link>
      </header>

      <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {challenges.map((c) => (
          <Link
            key={c.id}
            href={`/dojo/${c.id}`}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 transition hover:border-[var(--accent-vue)]"
          >
            <p className="text-xs uppercase text-[var(--text-muted)]">{c.type}</p>
            <h2 className="mt-2 text-lg font-semibold">{c.title}</h2>
            <p className="mt-2 line-clamp-3 text-sm text-[var(--text-muted)]">{c.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
