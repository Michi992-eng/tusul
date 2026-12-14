import Link from "next/link";
import { FaShieldHeart } from "react-icons/fa6";
import { ICONS } from "./icons";
import { GAMES } from "./list";
import { Best, card } from "./ui";

export default function Games() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <header className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-(family-name:--font-lora) text-3xl font-bold text-[#a4455d] sm:text-4xl">Тоглоомууд</h1>
          <p className="mt-2 text-[#7a5f60]">Нэгийг сонгоод өөрийгөө сориорой.</p>
        </div>
        <FaShieldHeart aria-hidden className="shrink-0 text-6xl text-[#c25b72]" />
      </header>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GAMES.map((game) => {
          const Icon = ICONS[game.slug];
          return (
            <li key={game.slug}>
              <Link href={`/games/${game.slug}`} className={`${card} flex h-full items-center gap-4 transition hover:-translate-y-1.5`}>
                <span className="grid size-16 shrink-0 place-items-center rounded-full text-3xl text-white" style={{ background: game.color }}>
                  <Icon aria-hidden />
                </span>
                <span>
                  <span className="block font-(family-name:--font-lora) text-xl font-bold">{game.name}</span>
                  <span className="block text-[#7a5f60]">{game.about}</span>
                  <span className="mt-1 block text-sm font-semibold text-[#a4455d]">
                    <Best slug={game.slug} />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 text-sm text-[#7a5f60]">Рекорд зөвхөн энэ төхөөрөмж дээр хадгалагдана.</p>
    </main>
  );
}
