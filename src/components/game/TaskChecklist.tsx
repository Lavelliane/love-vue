"use client";

type Task = { label: string; done: boolean };

export function TaskChecklist({ tasks }: { tasks: Task[] }) {
  return (
    <ul className="space-y-2">
      {tasks.map((t) => (
        <li key={t.label} className="flex items-start gap-2 text-sm">
          <span
            className="mt-0.5 shrink-0 font-mono text-base leading-none"
            style={{
              color: t.done ? "var(--vt-vue)" : "var(--vt-subtle)",
            }}
            aria-hidden
          >
            {t.done ? "[x]" : "[ ]"}
          </span>
          <span
            className={`font-serif leading-snug ${
              t.done
                ? "text-[var(--vt-muted)] line-through"
                : "text-[var(--vt-text)]"
            }`}
          >
            {t.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
