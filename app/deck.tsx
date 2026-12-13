"use client";

import { useCallback, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  FaBasketball, FaBookOpen, FaExpand, FaGift, FaGraduationCap,
  FaCalculator, FaLanguage, FaHandshake, FaHeart, FaIdCard, FaLock, FaReceipt,
  FaShieldHeart, FaTicket, FaUser, FaUserCheck, 
  FaChevronLeft, FaChevronRight, FaClock, FaFilm, FaBolt, FaKeyboard, FaBrain, FaMusic, FaArrowPointer, FaBowlFood, FaGlassWater, FaCandyCane, FaPlay, FaCircleInfo,
} from "react-icons/fa6";
import "./deck.css";

const ROSE = "#c25b72", PEACH = "#d99a7e", BLUSH = "#d9828f", TAN = "#a98066", MAUVE = "#96687e", CLAY = "#c08a8f";

/** Animated wrapper: `fx` picks the entrance, `d` is the delay in seconds. */
function A({ fx = "up", d = 0, className = "", style, children }: { fx?: string; d?: number; className?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <div className={`fx fx-${fx} ${className}`} style={{ "--d": `${d}s`, ...style } as CSSProperties}>
      {children}
    </div>
  );
}

function Head({ title, sub }: { title: string; sub: string }) {
  return (
    <header className="head">
      <h2>
        {title.split(" ").map((w, i) => (
          <span key={i} className="word" style={{ animationDelay: `${i * 0.08}s` }}>{w}&nbsp;</span>
        ))}
      </h2>
      <A d={0.4} className="sub">{sub}</A>
    </header>
  );
}

function Badge({ color, size = 90, ink = "#fff", children }: { color: string; size?: number; ink?: string; children: ReactNode }) {
  return <span className="badge" style={{ background: color, color: ink, width: size, height: size, fontSize: size * 0.48 }}>{children}</span>;
}

/* The two closing buttons only show a reply; nothing is sent or saved. */
function Choice() {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);
  return (
    <div className="choices" onClick={(e) => e.stopPropagation()}>
      <button className="yes" aria-pressed={answer === "yes"} onClick={() => setAnswer("yes")}>Биднийг дэмжих</button>
      <button className="no" aria-pressed={answer === "no"} onClick={() => setAnswer("no")}>Татгалзлаа</button>
      <p role="status">
        {answer === "yes" && "Баярлалаа! Таны дэмжлэг бидэнд үнэ цэнтэй."}
        {answer === "no" && "Ойлголоо. Анхаарал хандуулсанд баярлалаа."}
      </p>
    </div>
  );
}

const SLIDES: (() => ReactNode)[] = [
  // Cover
  () => (
    <>
      <div className="cover" style={{ top: 280 }}>
        <h1 style={{ fontSize: 68 }}>
          {["ТӨСЛИЙН", "ТАНИЛЦУУЛГА"].map((line, l) => (
            <span key={line} className="line">
              {[...line].map((c, i) => (
                <span key={i} className="letter" style={{ animationDelay: `${l * 0.4 + i * 0.06}s` }}>{c === " " ? " " : c}</span>
              ))}
            </span>
          ))}
        </h1>
      </div>
      {[[<FaBasketball key="a" />, CLAY], [<FaBookOpen key="b" />, TAN], [<FaHeart key="c" />, BLUSH], [<FaFilm key="d" />, MAUVE]].map(([icon, color], i) => (
        <div key={i} className="orbit" style={{ animationDelay: `${-i * 4}s` }}>
          <A fx="zoom" d={0.8 + i * 0.2}><Badge color={color as string} size={84}>{icon}</Badge></A>
        </div>
      ))}
    </>
  ),
  // Overview
  () => (
    <>
      <Head title="Арга хэмжээнүүд, нэг зорилго" sub="Оролцогч бүр оролцооны хураамж төлнө" />
      <div className="row" style={{ top: 225 }}>
        {[
          [<FaBasketball key="i" />, ROSE, "3×3 сагс", "Сагсан бөмбөгийн тэмцээн"],
          [<FaBookOpen key="i" />, TAN, "Сургалт", "Бага ангийн хоцрогдол арилгах хичээл"],
          [<FaHeart key="i" />, BLUSH, "Дотоод вэбсайт", "Ахлах сургуулийн доторх вэбсайт"],
          [<FaFilm key="i" />, MAUVE, "Movie night", "Хамтдаа кино үзэх үдэш"],
        ].map(([icon, color, h, t], i) => (
          <A key={i} fx="up" d={0.4 + i * 0.2} className="card solid">
            <div className="spin-in" style={{ animationDelay: `${0.8 + i * 0.2}s` }}><Badge color={color as string} size={130}>{icon}</Badge></div>
            <h3>{h}</h3>
            <p>{t}</p>
          </A>
        ))}
      </div>
    </>
  ),
  // Basketball
  () => (
    <>
      <Head title="1. 3×3 сагсан бөмбөгийн тэмцээн" sub="Шударгаар өрсөлдөж, сайн үйлд нэгдэе" />
      {[["Бүртгүүлэх", "4 хүртэл тоглогчтой баг бүрдүүлж, багийн хураамж төлнө"], ["Өрсөлдөх", "3×3 тэмцээн явагдана"], ["Шагнал гардуулах", "Ялагчид шагнал, хүүхдүүд дэмжлэг хүртэнэ"], ["Ус, ундаа", "Тэмцээний үеэр ус, ундаа зарна"]].map(([h, t], i) => (
        <A key={h} fx="left" d={0.4 + i * 0.3} className="step" style={{ top: 202 + i * 118 }}>
          <Badge color={ROSE} ink="#fff" size={76}><b style={{ fontSize: 30 }}>{i + 1}</b></Badge>
          <div><h3>{h}</h3><p>{t}</p></div>
        </A>
      ))}
      <A fx="zoom" d={0.3} className="court">
        <svg viewBox="0 0 540 440" width="540" height="440" fill="none" stroke="#fff" strokeWidth="4" role="img" aria-label="Сагсан бөмбөгийн талбай">
          <rect className="draw" x="25" y="25" width="490" height="390" pathLength="1" />
          <rect className="draw" x="185" y="225" width="170" height="190" pathLength="1" />
          <circle className="draw" cx="270" cy="225" r="85" pathLength="1" />
          <circle cx="270" cy="370" r="24" stroke="#ffe3c2" strokeWidth="8" />
        </svg>
        <div className="ball"><FaBasketball /></div>
        <div className="swish">+3</div>
      </A>
    </>
  ),
  // Course
  () => (
    <>
      <Head title="2. Хоцрогдол арилгах сургалт" sub="Бага ангийн сурагчдад зориулсан" />
      {[
        [<FaCalculator key="i" />, TAN, "Математикийн суурь чадвар", "Суурь чадварыг сайжруулж, хичээлийн хоцрогдлыг арилгана"],
        [<FaLanguage key="i" />, BLUSH, "Англи хэлний хэрэглээ", "Англи хэлний хэрэглээний мэдлэгийг нэмэгдүүлнэ"],
      ].map(([icon, color, h, t], i) => (
        <A key={i} fx="left" d={0.4 + i * 0.35} className="lesson" style={{ top: 215 + i * 145, left: 70 + i * 70 }}>
          <Badge color={color as string} ink="#fff" size={82}>{icon}</Badge>
          <div><h3>{h}</h3><p>{t}</p></div>
        </A>
      ))}
      <A fx="drop" d={1.2} className="cap"><FaGraduationCap /></A>
      <A fx="zoom" d={1.4} className="hours"><FaClock />Хичээлийн дараа 2 цаг тулж ажиллана</A>
    </>
  ),
  // Prom Match
  () => (
    <>
      <Head title="3. Ахлах сургуулийн дотоод вэбсайт" sub="Сургуулийнхаа сэнпай, кохай нартайгаа танилцах боломж" />
      <A fx="up" d={0.3} className="browser">
        <div className="url"><i /><i /><i />Ахлах сургуулийн доторх вэбсайт</div>
        <A fx="left" d={0.8} className="profile" style={{ left: 45 }}>
          <Badge color={MAUVE} size={130}><FaUser /></Badge><h3>Та</h3><p>Хөгжим, бүжигт дуртай</p>
        </A>
        <A fx="right" d={0.8} className="profile" style={{ right: 45 }}>
          <Badge color={ROSE} size={130}><FaUser /></Badge><h3>Шинэ найз</h3><p>Бүжиг, гэрэл зурагт дуртай</p>
        </A>
        <A fx="zoom" d={1.6} className="bigheart"><FaHeart /></A>
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="float-heart" style={{ left: 300 + ((i * 37) % 130), animationDelay: `${2 + i * 0.4}s` }}><FaHeart /></span>
        ))}
      </A>
      <div className="safety">
        <A fx="fade" d={1.6}><h3>Аюулгүй байдал</h3></A>
        {[[<FaIdCard key="i" />, "Зөвхөн манай сургуулийн баталгаажсан сурагчид"], [<FaHandshake key="i" />, "Хоёр талын зөвшөөрөл заавал шаардана"], [<FaLock key="i" />, "Утасны дугаар, гэрийн хаяг харагдахгүй"], [<FaUserCheck key="i" />, "Профайл бүрийг багш хянана"]].map(([icon, t], i) => (
          <A key={i} fx="right" d={1.9 + i * 0.2} className="rule">
            <Badge color={CLAY} size={54}>{icon}</Badge><p>{t}</p>
          </A>
        ))}
      </div>
    </>
  ),
  // Games
  () => (
    <>
      <A d={0.2} className="games-intro">Дотоод вэбсайт дээр байрлаж болох тоглоомнууд</A>
      <div className="games">
        {[
          [<FaBolt key="i" />, "Reaction Test", "Хариу үйлдлийн хурд"],
          [<FaKeyboard key="i" />, "Typing Race", "Бичих хурд"],
          [<FaBrain key="i" />, "Memory Test", "Ой тогтоолт"],
          [<FaMusic key="i" />, "Guess the Song", "Дуу таах"],
          [<FaArrowPointer key="i" />, "Aim Trainer", "Оновчтой дарах"],
          [<FaCalculator key="i" />, "Speed Math", "Түргэн бодолт"],
        ].map(([icon, h, t], i) => (
          <A key={i} fx="up" d={0.4 + i * 0.15} className="card game">
            <Badge color={[ROSE, TAN, BLUSH, MAUVE, PEACH, CLAY][i]} size={88}>{icon}</Badge>
            <div><h3>{h}</h3><p>{t}</p></div>
          </A>
        ))}
      </div>
    </>
  ),
  // Movie night
  () => (
    <>
      <Head title="4. Movie Night" sub="Кино театрын уур амьсгалтай өдөрлөг" />
      <A fx="left" d={0.4} className="card movie-text">
        <p>Сургуулийн заал эсвэл танхимыг кино театр шиг тохижуулж, найз нөхөд, хосууд ирж кино үздэг өдөрлөг зохион байгуулах.</p>
        <p>Тасалбараас гадна попкорн, ундаа, амттангаас ашиг олно.</p>
      </A>
      <div className="income">
        {[[<FaTicket key="i" />, "Тасалбар"], [<FaBowlFood key="i" />, "Попкорн"], [<FaGlassWater key="i" />, "Ундаа"], [<FaCandyCane key="i" />, "Амттан"]].map(([icon, t], i) => (
          <A key={i} fx="zoom" d={1.2 + i * 0.15} className="source">
            <Badge color={[ROSE, TAN, BLUSH, MAUVE, PEACH][i]} size={72}>{icon}</Badge><span>{t}</span>
          </A>
        ))}
      </div>
      <A fx="right" d={0.6} className="cinema">
        <div className="screen"><FaPlay /></div>
        <div className="beam" />
        {[0, 1].map((row) => (
          <div key={row} className="seats">{Array.from({ length: 7 - row }, (_, i) => <i key={i} />)}</div>
        ))}
      </A>
      <A fx="up" d={2.1} className="license"><FaCircleInfo />Киног олон нийтэд үзүүлэх эрхийн зөвшөөрлийг шийдэх шаардлагатай.</A>
    </>
  ),
  // Money flow
  () => (
    <>
      <Head title="Таны хураамж юунд зарцуулагдах вэ" sub="Энгийн, нээлттэй, хянахад хялбар" />
      <div className="flow">
        {[[<FaTicket key="i" />, ROSE, "Та оролцоно", "Арга хэмжээнүүдийн аль нэгний хураамжийг төлнө"], [<FaReceipt key="i" />, MAUVE, "Зардлаа нөхнө", "Талбай, хэвлэл, материал"], [<FaGift key="i" />, BLUSH, "Хүүхдэд хүрнэ", "Үлдсэн бүх хөрөнгийг хүүхдүүдэд олгоно"]].map(([icon, color, h, t], i) => (
          <div key={i} className="flow-part">
            <A fx="zoom" d={0.4 + i * 0.8} className="node">
              <Badge color={color as string} size={190}>{icon}</Badge><h3>{h}</h3><p>{t}</p>
            </A>
            {i < 2 && <A fx="wipe" d={0.9 + i * 0.8} className="arrow"><span>➜</span></A>}
          </div>
        ))}
      </div>
      <A fx="up" d={2.6} className="punch">Бидний амлалт: орлого, зарлагын дүн бүрийг ил тод тайлагнана</A>
    </>
  ),
  // Roadmap
  () => (
    <>
      <Head title="Хэрэгжүүлэх төлөвлөгөө" sub="Багийн дараагийн алхмууд" />
      <div className="track" />
      <div className="row" style={{ top: 310 }}>
        {[["Бэлтгэл", "Сургуулиас зөвшөөрөл авч, хандив хүлээн авагчийг тогтооно", TAN], ["Сурталчилгаа", "Зурагт хуудас тарааж, бүртгэл нээнэ", PEACH], ["Хэрэгжилт", "Сагс, сургалт, вэбсайт, movie night", ROSE], ["Тайлан", "Тусламжийг гардуулж, үр дүнг тайлагнана", BLUSH]].map(([h, t, color], i) => (
          <A key={h} fx="zoom" d={0.4 + i * 0.5} className="milestone">
            <Badge color={color} ink="#fff" size={96}><b style={{ fontSize: 34 }}>{i + 1}</b></Badge><h3>{h}</h3><p>{t}</p>
          </A>
        ))}
      </div>
    </>
  ),
  // Closing
  () => (
    <>
      <div className="closing">
        <A d={1.1} className="lead">Хураамж бүр хүүхдийг хамгаалахад тусална.</A>
        <A fx="zoom" d={1.6}><Choice /></A>
      </div>
      {Array.from({ length: 70 }, (_, i) => (
        <span key={i} className="confetti" style={{ left: (i * 137) % 1280, background: [ROSE, PEACH, BLUSH, TAN, MAUVE][i % 5], animationDelay: `${(i % 23) * 0.17}s`, animationDuration: `${3 + (i % 7) * 0.4}s` }} />
      ))}
    </>
  ),
];

/* Where the shield sits on each slide; CSS glides it between positions. */
const CORNER = { left: 1150, top: 45, size: 80 };
const shieldAt = (i: number) => (i === 0 ? { left: 800, top: 190, size: 320 } : i === SLIDES.length - 1 ? { left: 510, top: 90, size: 260 } : CORNER);

function fullscreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.();
}

export default function Deck() {
  const [i, setI] = useState(0);
  const [scale, setScale] = useState(1);
  const go = useCallback((n: number) => setI(Math.max(0, Math.min(SLIDES.length - 1, n))), []);

  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 1280, window.innerHeight / 720));
    const fromHash = () => go((Number(window.location.hash.slice(1)) || 1) - 1);
    fit();
    fromHash();
    window.addEventListener("resize", fit);
    window.addEventListener("hashchange", fromHash);
    return () => {
      window.removeEventListener("resize", fit);
      window.removeEventListener("hashchange", fromHash);
    };
  }, [go]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLButtonElement && (e.key === " " || e.key === "Enter")) return;
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); go(i + 1); }
      if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); go(i - 1); }
      if (e.key === "Home") go(0);
      if (e.key === "End") go(SLIDES.length - 1);
      if (e.key === "f") fullscreen();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [i, go]);

  const s = shieldAt(i);
  const Slide = SLIDES[i];

  return (
    <main className="deck" onClick={() => go(i + 1)}>
      <div className="stage" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        <div className="glow g1" />
        <div className="glow g2" />
        <div className="shield" style={{ left: s.left, top: s.top, fontSize: s.size }}><FaShieldHeart aria-label="Зүрх бүхий бамбай" /></div>
        <section key={i} className="slide">{Slide()}</section>
      </div>
      <div className="progress" style={{ width: `${((i + 1) / SLIDES.length) * 100}%` }} />
      <nav onClick={(e) => e.stopPropagation()}>
        <button onClick={() => go(i - 1)} disabled={i === 0} aria-label="Өмнөх слайд"><FaChevronLeft /></button>
        <span>{i + 1} / {SLIDES.length}</span>
        <button onClick={() => go(i + 1)} disabled={i === SLIDES.length - 1} aria-label="Дараагийн слайд"><FaChevronRight /></button>
        <button onClick={fullscreen} aria-label="Бүтэн дэлгэц"><FaExpand /></button>
      </nav>
    </main>
  );
}
