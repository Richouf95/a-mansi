"use client";

import { useEffect, useRef, useState } from "react";

type Stat = { val: string; label: string; note?: string };

export default function StatsTicker({ stats }: { stats: Stat[] }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const startX = useRef<number | null>(null);
  const n = stats.length;

  const go = (next: number) => {
    setAuto(false);
    setI(((next % n) + n) % n);
  };

  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((c) => (c + 1) % n), 3000);
    return () => clearInterval(t);
  }, [auto, n]);

  const onTouchEnd = (e: React.TouchEvent) => {
    if (startX.current === null) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
  };

  const s = stats[i];

  return (
    <div
      className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl px-4 py-2.5 shadow-lg"
      aria-live="off"
      style={{ touchAction: "pan-y" }}
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      <div key={i} className="flex items-center gap-2.5 min-h-11 animate-stat-in">
        <span className="text-yellow-300 text-3xl font-bold leading-none shrink-0">{s.val}</span>
        <span className="text-sm text-white/90 font-medium leading-tight">
          {s.label}
          {s.note && <span className="block text-xs text-white/70 font-normal">{s.note}</span>}
        </span>
      </div>
      <div className="flex gap-1.5 mt-2">
        {stats.map((_, k) => (
          <button
            key={k}
            type="button"
            aria-label={`Chiffre ${k + 1}`}
            onClick={() => go(k)}
            className="py-2 -my-2"
          >
            <span className={`block h-1 rounded-full transition-all ${k === i ? "w-5 bg-yellow-300" : "w-1.5 bg-white/40"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
