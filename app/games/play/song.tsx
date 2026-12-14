"use client";

import { useEffect, useRef, useState } from "react";
import { FaPlay } from "react-icons/fa6";
import { card, option, primary, Result, saveBest, shuffle, Start } from "../ui";

/* Only public-domain melodies, synthesised in the browser: no audio files, no licensing.
   Each note is "pitch:beats". */
const SONGS = [
  { name: "Twinkle Twinkle Little Star", notes: "C4:1 C4:1 G4:1 G4:1 A4:1 A4:1 G4:2 F4:1 F4:1 E4:1 E4:1 D4:1 D4:1 C4:2" },
  { name: "Ode to Joy", notes: "E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 E4:1.5 D4:.5 D4:2" },
  { name: "Jingle Bells", notes: "E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4" },
  { name: "Happy Birthday", notes: "G4:.75 G4:.25 A4:1 G4:1 C5:1 B4:2 G4:.75 G4:.25 A4:1 G4:1 D5:1 C5:2" },
  { name: "Für Elise", notes: "E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1.5 C4:.5 E4:.5 A4:.5 B4:1.5" },
  { name: "Frère Jacques", notes: "C4:1 D4:1 E4:1 C4:1 C4:1 D4:1 E4:1 C4:1 E4:1 F4:1 G4:2 E4:1 F4:1 G4:2" },
  { name: "Mary Had a Little Lamb", notes: "E4:1 D4:1 C4:1 D4:1 E4:1 E4:1 E4:2 D4:1 D4:1 D4:2 E4:1 G4:1 G4:2" },
];

const STEPS: Record<string, number> = { C: -9, "C#": -8, D: -7, "D#": -6, E: -5, F: -4, "F#": -3, G: -2, "G#": -1, A: 0, "A#": 1, B: 2 };
const ROUNDS = 5;
const BEAT = 0.38;

function frequency(pitch: string) {
  const name = pitch.slice(0, -1);
  const octave = Number(pitch.slice(-1));
  return 440 * 2 ** ((STEPS[name] + (octave - 4) * 12) / 12);
}

type Round = { song: (typeof SONGS)[number]; choices: string[] };

export default function Song() {
  const [rounds, setRounds] = useState<Round[] | null>(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const audio = useRef<AudioContext | null>(null);

  const stop = () => {
    void audio.current?.close();
    audio.current = null;
  };
  useEffect(() => stop, []);

  function play(notes: string) {
    stop();
    const context = new AudioContext();
    audio.current = context;
    let at = context.currentTime + 0.05;
    for (const note of notes.split(" ")) {
      const [pitch, beats] = note.split(":");
      const length = Number(beats) * BEAT;
      const oscillator = context.createOscillator();
      const volume = context.createGain();
      oscillator.type = "triangle";
      oscillator.frequency.value = frequency(pitch);
      volume.gain.setValueAtTime(0, at);
      volume.gain.linearRampToValueAtTime(0.3, at + 0.02);
      volume.gain.exponentialRampToValueAtTime(0.001, at + length);
      oscillator.connect(volume).connect(context.destination);
      oscillator.start(at);
      oscillator.stop(at + length);
      at += length;
    }
  }

  function start() {
    const next = shuffle(SONGS)
      .slice(0, ROUNDS)
      .map((song) => ({
        song,
        choices: shuffle([song.name, ...shuffle(SONGS.filter((s) => s !== song)).slice(0, 3).map((s) => s.name)]),
      }));
    setRounds(next);
    setIndex(0);
    setScore(0);
    setPicked(null);
    play(next[0].song.notes);
  }

  if (!rounds) return <Start text="Аяыг сонсоод дууны нэрийг таа. Дуугаа нээгээрэй." onStart={start} />;
  if (index === ROUNDS) return <Result score={`${score} / ${ROUNDS}`} note="Зөв таасан дуу" onAgain={start} />;

  const { song, choices } = rounds[index];

  function choose(name: string) {
    setPicked(name);
    if (name === song.name) setScore(score + 1);
  }

  function next() {
    const following = index + 1;
    setIndex(following);
    setPicked(null);
    if (following < ROUNDS) play(rounds![following].song.notes);
    else {
      stop();
      saveBest("song", score);
    }
  }

  return (
    <div className={`${card} space-y-5 text-center`}>
      <p className="font-semibold text-[#7a5f60]">
        {index + 1} / {ROUNDS} · Оноо {score}
      </p>
      <button className={`${primary} inline-flex items-center gap-3`} onClick={() => play(song.notes)}>
        <FaPlay aria-hidden /> Дахин сонсох
      </button>
      <div className="grid gap-3 sm:grid-cols-2">
        {choices.map((name) => (
          <button
            key={name}
            disabled={picked !== null}
            onClick={() => choose(name)}
            className={`${option} ${picked && name === song.name ? "border-[#3f8f63]! bg-[#dff1e6]!" : picked === name ? "border-[#b03a3a]! bg-[#f8dede]!" : ""}`}
          >
            {name}
          </button>
        ))}
      </div>
      {picked && (
        <>
          <p role="status" className="font-bold">
            {picked === song.name ? "Зөв!" : `Зөв хариулт: ${song.name}`}
          </p>
          <button className={primary} onClick={next}>
            Дараагийнх →
          </button>
        </>
      )}
    </div>
  );
}
