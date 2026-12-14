"use client";

import { useRef, useState } from "react";
import { FaArrowPointer } from "react-icons/fa6";
import { randomInt, Result, saveBest, Start } from "../ui";

const TARGETS = 20;

/** Position in percent of the free space, so the target never leaves the board. */
const spot = () => ({ x: randomInt(0, 100), y: randomInt(0, 100) });

export default function Aim() {
  const [target, setTarget] = useState<{ x: number; y: number } | null>(null);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [average, setAverage] = useState<number | null>(null);
  const startedAt = useRef(0);

  function start() {
    setHits(0);
    setMisses(0);
    setAverage(null);
    setTarget(spot());
  }

  function hit() {
    // The clock starts on the first hit, so finding the first target is free.
    if (hits === 0) startedAt.current = performance.now();
    if (hits + 1 === TARGETS) {
      const result = Math.round((performance.now() - startedAt.current) / (TARGETS - 1));
      setAverage(result);
      setTarget(null);
      saveBest("aim", result);
    } else {
      setHits(hits + 1);
      setTarget(spot());
    }
  }

  if (average !== null) return <Result score={`${average} мс`} note={`Нэг байд зарцуулсан дундаж хугацаа · алдсан: ${misses}`} onAgain={start} />;
  if (!target) return <Start text={`${TARGETS} байг аль болох хурдан дар.`} onStart={start} />;

  return (
    <div className="space-y-3">
      <p role="status" className="font-semibold">
        Үлдсэн: {TARGETS - hits} · Алдсан: {misses}
      </p>
      <div
        onPointerDown={() => setMisses((m) => m + 1)}
        className="relative h-96 cursor-crosshair touch-manipulation overflow-hidden rounded-3xl border border-[#ead9cb] bg-[#fffaf4]"
      >
        <button
          aria-label="Бай"
          onPointerDown={(e) => {
            e.stopPropagation();
            hit();
          }}
          className="absolute grid size-14 cursor-crosshair place-items-center rounded-full bg-[#c25b72] text-2xl text-white shadow-lg"
          style={{ left: `calc((100% - 3.5rem) * ${target.x / 100})`, top: `calc((100% - 3.5rem) * ${target.y / 100})` }}
        >
          <FaArrowPointer aria-hidden />
        </button>
      </div>
    </div>
  );
}
