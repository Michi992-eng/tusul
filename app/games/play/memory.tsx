"use client";

import { useEffect, useRef, useState } from "react";
import { card, randomInt, Result, saveBest, Start } from "../ui";

type Phase = "idle" | "show" | "input" | "over";

export default function Memory() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [sequence, setSequence] = useState<number[]>([]);
  const [lit, setLit] = useState<number | null>(null);
  const [position, setPosition] = useState(0);
  const timers = useRef<number[]>([]);

  const later = (ms: number, run: () => void) => timers.current.push(window.setTimeout(run, ms));
  const clear = () => timers.current.splice(0).forEach(clearTimeout);
  useEffect(() => clear, []);

  function play(next: number[]) {
    clear();
    setSequence(next);
    setPosition(0);
    setLit(null);
    setPhase("show");
    next.forEach((tile, i) => {
      later(700 + i * 650, () => setLit(tile));
      later(700 + i * 650 + 420, () => setLit(null));
    });
    later(700 + next.length * 650, () => setPhase("input"));
  }

  function tap(tile: number) {
    if (phase !== "input") return;
    setLit(tile);
    later(180, () => setLit(null));
    if (tile !== sequence[position]) {
      saveBest("memory", sequence.length - 1);
      setPhase("over");
    } else if (position + 1 === sequence.length) {
      saveBest("memory", sequence.length);
      play([...sequence, randomInt(0, 8)]);
    } else {
      setPosition(position + 1);
    }
  }

  if (phase === "idle") {
    return <Start text="Асах дөрвөлжнүүдийн дарааллыг тогтоож, яг тэр дарааллаар нь дар." onStart={() => play([randomInt(0, 8)])} />;
  }
  if (phase === "over") {
    return <Result score={`${sequence.length - 1} түвшин`} note="Дараалал буруу боллоо." onAgain={() => play([randomInt(0, 8)])} />;
  }

  return (
    <div className={`${card} space-y-5 text-center`}>
      <p role="status" className="text-lg font-semibold">
        Түвшин {sequence.length} · {phase === "show" ? "Ажигла…" : "Таны ээлж"}
      </p>
      <div className="mx-auto grid max-w-sm grid-cols-3 gap-3">
        {Array.from({ length: 9 }, (_, i) => (
          <button
            key={i}
            aria-label={`Дөрвөлжин ${i + 1}${lit === i ? ", аслаа" : ""}`}
            onClick={() => tap(i)}
            className={`aspect-square cursor-pointer rounded-2xl transition ${lit === i ? "scale-95 bg-[#c25b72]" : "bg-[#ead9cb]"}`}
          />
        ))}
      </div>
    </div>
  );
}
