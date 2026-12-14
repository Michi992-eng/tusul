"use client";

import { useEffect, useState } from "react";
import { card, option, randomInt, Result, saveBest, shuffle, Start } from "../ui";

const SECONDS = 60;

type Task = { text: string; answer: number; choices: number[] };

function makeTask(): Task {
  const sign = ["+", "−", "×"][randomInt(0, 2)];
  const a = sign === "×" ? randomInt(2, 12) : randomInt(10, 90);
  const b = sign === "×" ? randomInt(2, 12) : randomInt(2, sign === "−" ? a : 90);
  const answer = sign === "+" ? a + b : sign === "−" ? a - b : a * b;
  const wrong = new Set<number>();
  while (wrong.size < 3) {
    const near = answer + randomInt(-10, 10);
    if (near !== answer && near >= 0) wrong.add(near);
  }
  return { text: `${a} ${sign} ${b}`, answer, choices: shuffle([answer, ...wrong]) };
}

export default function MathGame() {
  const [task, setTask] = useState<Task | null>(null);
  const [deadline, setDeadline] = useState(0);
  const [left, setLeft] = useState(SECONDS);
  const [score, setScore] = useState(0);
  const [last, setLast] = useState("");

  useEffect(() => {
    if (!deadline) return;
    const id = setInterval(() => setLeft(Math.max(0, Math.ceil((deadline - performance.now()) / 1000))), 200);
    return () => clearInterval(id);
  }, [deadline]);

  const over = task !== null && left === 0;
  useEffect(() => {
    if (over) saveBest("math", score);
  }, [over, score]);

  function start() {
    setScore(0);
    setLeft(SECONDS);
    setLast("");
    setDeadline(performance.now() + SECONDS * 1000);
    setTask(makeTask());
  }

  if (!task) return <Start text="60 секундэд аль болох олон бодлого бод. Буруу хариулбал 1 оноо хасна." onStart={start} />;
  if (over) return <Result score={`${score} оноо`} note="Хугацаа дууслаа." onAgain={start} />;

  function answer(value: number) {
    const right = value === task!.answer;
    setScore((s) => (right ? s + 1 : Math.max(0, s - 1)));
    setLast(right ? "Зөв!" : `Буруу: ${task!.text} = ${task!.answer}`);
    setTask(makeTask());
  }

  return (
    <div className={`${card} space-y-6 text-center`}>
      <div className="flex justify-between font-semibold text-[#7a5f60]">
        <span>Оноо: {score}</span>
        <span>{left} сек</span>
      </div>
      <p className="text-6xl font-extrabold">{task.text}</p>
      <div className="grid grid-cols-2 gap-3">
        {task.choices.map((value) => (
          <button key={`${task.text}-${value}`} className={`${option} text-2xl`} onClick={() => answer(value)}>
            {value}
          </button>
        ))}
      </div>
      <p role="status" className="min-h-6 font-semibold">
        {last}
      </p>
    </div>
  );
}
