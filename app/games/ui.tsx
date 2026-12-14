"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { GAMES, type Slug } from "./list";

export const card = "rounded-3xl border border-[#ead9cb] bg-[#fffaf4] p-6 shadow-[0_18px_40px_#7a3f4c17]";
export const primary =
  "cursor-pointer rounded-full bg-[#c25b72] px-8 py-3 text-lg font-bold text-white shadow-[0_14px_30px_#c25b7244] transition hover:brightness-110 active:scale-95";
export const option =
  "cursor-pointer rounded-2xl border-2 border-[#ead9cb] bg-white px-4 py-4 text-lg font-semibold transition enabled:hover:border-[#c25b72] disabled:cursor-default";

/** Uniform random integer from min to max, both included. */
export const randomInt = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));

export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/* Best scores stay in this browser only. */
const EVENT = "tusul-best";
const key = (slug: Slug) => `tusul-best-${slug}`;

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function read(slug: Slug): number | null {
  try {
    const value = localStorage.getItem(key(slug));
    return value === null ? null : Number(value);
  } catch {
    return null;
  }
}

export function saveBest(slug: Slug, score: number) {
  const game = GAMES.find((g) => g.slug === slug)!;
  const best = read(slug);
  if (best !== null && (game.better === "low" ? score >= best : score <= best)) return;
  try {
    localStorage.setItem(key(slug), String(score));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // Storage can be blocked; the game still works without a saved record.
  }
}

export function Best({ slug }: { slug: Slug }) {
  const best = useSyncExternalStore(subscribe, () => read(slug), () => null);
  const { unit } = GAMES.find((g) => g.slug === slug)!;
  return <>{best === null ? "Рекорд алга" : `Рекорд: ${best} ${unit}`}</>;
}

export function Panel({ children }: { children: ReactNode }) {
  return <div className={`${card} flex min-h-80 flex-col items-center justify-center gap-5 text-center`}>{children}</div>;
}

export function Start({ text, onStart, label = "Эхлэх" }: { text: string; onStart: () => void; label?: string }) {
  return (
    <Panel>
      <p className="max-w-md text-lg">{text}</p>
      <button className={primary} onClick={onStart}>
        {label}
      </button>
    </Panel>
  );
}

export function Result({ score, note, onAgain }: { score: string; note: string; onAgain: () => void }) {
  return (
    <Panel>
      <p className="text-5xl font-extrabold text-[#a4455d]">{score}</p>
      <p className="text-lg text-[#7a5f60]">{note}</p>
      <button className={primary} onClick={onAgain}>
        Дахин тоглох
      </button>
    </Panel>
  );
}
