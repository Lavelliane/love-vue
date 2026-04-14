"use client";

type Props = {
  label: string;
  hpPercent: number;
};

export function HPBar({ label, hpPercent }: Props) {
  return (
    <div className="w-full min-w-[140px]">
      <div className="mb-1 flex justify-between">
        <span className="rpg-label">{label}</span>
        <span className="rpg-label">{Math.round(hpPercent)}%</span>
      </div>
      {/* wood-frame track */}
      <div
        className="h-4 overflow-hidden rounded"
        style={{
          background: "var(--vt-hp-track)",
          border: "2px solid var(--vt-border-wood)",
        }}
      >
        <div
          className="h-full rounded transition-[width] duration-500"
          style={{
            width: `${hpPercent}%`,
            background:
              hpPercent > 50
                ? "var(--vt-vue)"
                : hpPercent > 20
                  ? "var(--vt-miniboss)"
                  : "var(--vt-danger)",
          }}
        />
      </div>
    </div>
  );
}
