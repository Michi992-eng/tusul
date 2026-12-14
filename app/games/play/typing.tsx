"use client";

import { useEffect, useState } from "react";
import { card, primary, randomInt, Result, saveBest, Start } from "../ui";

const TEXTS = {
  Монгол: [
    "Сайн үйл бүхэн нэг хүүхдийн инээмсэглэлээс эхэлдэг",
    "Бид хамтдаа бол илүү их зүйлийг хийж чадна",
    "Өнөөдөр сурсан зүйл маргаашийн том боломж болно",
    "Найз нөхөд бие биенээ дэмжвэл амжилт ойрхон байдаг",
  ],
  English: [
    "Every small act of kindness can change a childs day",
    "Practice a little every day and you will get faster",
    "Good friends help each other learn and grow together",
    "The school team played with courage until the very end",
  ],
};

/** Speed of the rival you race, in words per minute (five characters each). */
const RIVAL_WPM = 25;

type Race = { text: string; input: string; start: number; now: number; errors: number };

export default function Typing() {
  const [language, setLanguage] = useState<keyof typeof TEXTS>("Монгол");
  const [race, setRace] = useState<Race | null>(null);
  const done = race !== null && race.input === race.text;
  const running = race !== null && race.start > 0 && !done;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setRace((r) => r && { ...r, now: performance.now() }), 100);
    return () => clearInterval(id);
  }, [running]);

  function begin() {
    const list = TEXTS[language];
    setRace({ text: list[randomInt(0, list.length - 1)], input: "", start: 0, now: 0, errors: 0 });
  }

  function type(value: string) {
    if (!race || done) return;
    const now = performance.now();
    const added = value.length > race.input.length;
    const wrong = added && !race.text.startsWith(value);
    const next = { ...race, input: value, start: race.start || now, now, errors: race.errors + (wrong ? 1 : 0) };
    setRace(next);
    if (value === race.text) saveBest("typing", wpm(next));
  }

  if (!race) {
    return (
      <div className="space-y-4">
        <div className="flex justify-center gap-2" role="group" aria-label="Хэл">
          {(Object.keys(TEXTS) as (keyof typeof TEXTS)[]).map((name) => (
            <button
              key={name}
              aria-pressed={name === language}
              onClick={() => setLanguage(name)}
              className={`cursor-pointer rounded-full border-2 px-5 py-2 font-semibold ${name === language ? "border-[#c25b72] bg-[#c25b72] text-white" : "border-[#ead9cb] bg-white"}`}
            >
              {name}
            </button>
          ))}
        </div>
        <Start text={`Өгүүлбэрийг алдаагүй бичиж, минутад ${RIVAL_WPM} үг бичдэг өрсөлдөгчөө гүйц.`} onStart={begin} />
      </div>
    );
  }

  if (done) {
    const accuracy = Math.round((race.text.length / (race.text.length + race.errors)) * 100);
    const speed = wpm(race);
    return (
      <Result
        score={`${speed} үг/мин`}
        note={`${speed > RIVAL_WPM ? "Та түрүүллээ!" : "Өрсөлдөгч түрүүллээ."} Нарийвчлал ${accuracy}%`}
        onAgain={() => setRace(null)}
      />
    );
  }

  const correct = [...race.input].findIndex((c, i) => c !== race.text[i]);
  const typed = correct === -1 ? race.input.length : correct;
  const rival = race.start ? (((race.now - race.start) / 60000) * RIVAL_WPM * 5) / race.text.length : 0;

  return (
    <div className={`${card} space-y-5`}>
      <Lane name="Та" share={typed / race.text.length} color="#c25b72" />
      <Lane name="Өрсөлдөгч" share={Math.min(1, rival)} color="#a98066" />
      <p className="text-2xl leading-relaxed select-none">
        <span className="text-[#3f8f63]">{race.text.slice(0, typed)}</span>
        <span className="bg-[#f3b4b4] text-[#8a1f1f]">{race.text.slice(typed, race.input.length)}</span>
        <span>{race.text.slice(race.input.length)}</span>
      </p>
      <input
        autoFocus
        value={race.input}
        onChange={(e) => type(e.target.value)}
        onPaste={(e) => e.preventDefault()}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label="Энд бич"
        placeholder="Энд бичиж эхэл…"
        className="w-full rounded-2xl border-2 border-[#ead9cb] bg-white px-4 py-3 text-lg outline-none focus:border-[#c25b72]"
      />
      <button className={primary} onClick={() => setRace(null)}>
        Болих
      </button>
    </div>
  );
}

function Lane({ name, share, color }: { name: string; share: number; color: string }) {
  return (
    <div>
      <p className="mb-1 text-sm font-semibold text-[#7a5f60]">{name}</p>
      <div className="h-3 overflow-hidden rounded-full bg-[#ead9cb]">
        <div className="h-full rounded-full" style={{ width: `${share * 100}%`, background: color }} />
      </div>
    </div>
  );
}

function wpm({ text, start, now }: Race) {
  return Math.round(text.length / 5 / (Math.max(now - start, 1000) / 60000));
}
