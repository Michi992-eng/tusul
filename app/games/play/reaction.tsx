"use client";

import { useEffect, useRef, useState } from "react";
import { randomInt, Result, saveBest } from "../ui";

const ROUNDS = 5;

type Phase = "idle" | "waiting" | "go" | "early" | "hit";

export default function Reaction() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [times, setTimes] = useState<number[]>([]);
  const shownAt = useRef(0);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  function wait() {
    setPhase("waiting");
    timer.current = window.setTimeout(() => {
      shownAt.current = performance.now();
      setPhase("go");
    }, randomInt(1500, 4000));
  }

  function press() {
    if (phase === "waiting") {
      clearTimeout(timer.current);
      setPhase("early");
    } else if (phase === "go") {
      const next = [...times, Math.round(performance.now() - shownAt.current)];
      setTimes(next);
      setPhase("hit");
      if (next.length === ROUNDS) saveBest("reaction", average(next));
    } else {
      wait();
    }
  }

  if (times.length === ROUNDS) {
    return (
      <Result
        score={`${average(times)} мс`}
        note={`5 удаагийн дундаж: ${times.join(", ")}`}
        onAgain={() => {
          setTimes([]);
          setPhase("idle");
        }}
      />
    );
  }

  const text = {
    idle: "Дарж эхэл. Ногоон болмогц дахин дар.",
    waiting: "Хүлээ…",
    go: "ДАР!",
    early: "Эрт дарлаа. Дахин оролдохын тулд дар.",
    hit: `${times.at(-1)} мс — үргэлжлүүлэхийн тулд дар`,
  }[phase];
  const color = phase === "go" ? "bg-[#3f8f63]" : phase === "waiting" ? "bg-[#c25b72]" : "bg-[#96687e]";

  return (
    <button
      // Pointer and key presses are timed on the way down, not on release.
      onPointerDown={press}
      onKeyDown={(e) => {
        if (e.key !== " " && e.key !== "Enter") return;
        e.preventDefault();
        if (!e.repeat) press();
      }}
      className={`flex h-80 w-full cursor-pointer touch-manipulation flex-col items-center justify-center gap-3 rounded-3xl p-6 text-white select-none ${color}`}
    >
      <span className="text-3xl font-extrabold">{text}</span>
      <span className="opacity-80">
        {times.length} / {ROUNDS}
      </span>
    </button>
  );
}

const average = (list: number[]) => Math.round(list.reduce((a, b) => a + b, 0) / list.length);
