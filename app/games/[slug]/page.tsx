import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { GAMES, type Slug } from "../list";
import Aim from "../play/aim";
import MathGame from "../play/math";
import Memory from "../play/memory";
import Reaction from "../play/reaction";
import Song from "../play/song";
import Typing from "../play/typing";
import { Best } from "../ui";

const PLAY: Record<Slug, ComponentType> = {
  reaction: Reaction,
  typing: Typing,
  memory: Memory,
  song: Song,
  aim: Aim,
  math: MathGame,
};

export function generateStaticParams() {
  return GAMES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/games/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: GAMES.find((g) => g.slug === slug)?.name };
}

export default async function Page({ params }: PageProps<"/games/[slug]">) {
  const { slug } = await params;
  const game = GAMES.find((g) => g.slug === slug);
  if (!game) notFound();
  const Play = PLAY[game.slug];

  return (
    <main className="mx-auto w-full max-w-2xl space-y-5 px-4 py-8">
      <Link href="/games" className="inline-block font-semibold text-[#a4455d] hover:underline">
        ← Бүх тоглоом
      </Link>
      <header className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="font-(family-name:--font-lora) text-3xl font-bold">{game.name}</h1>
          <p className="text-[#7a5f60]">{game.about}</p>
        </div>
        <p className="font-semibold text-[#a4455d]">
          <Best slug={game.slug} />
        </p>
      </header>
      <Play />
    </main>
  );
}
