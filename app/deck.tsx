"use client";

import { useCallback, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  FaBasketball, FaBookOpen, FaCameraRetro, FaExpand, FaFaceLaughBeam, FaGift, FaGraduationCap,
  FaCalculator, FaLanguage, FaHandshake, FaHeart, FaIdCard, FaLock, FaReceipt,
  FaShieldHeart, FaStar, FaTicket, FaUser, FaUserCheck, FaUsers,
  FaChevronLeft, FaChevronRight, FaClock,
} from "react-icons/fa6";
import "./deck.css";

const ORANGE = "#ff7a1a", YELLOW = "#ffc93c", PINK = "#ff4f8b", TEAL = "#2ec4b6", PURPLE = "#7b6cf6", INDIGO = "#3a3f85";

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

const SLIDES: (() => ReactNode)[] = [
  // Cover
  () => (
    <>
      <div className="cover" style={{ top: 195 }}>
        <h1>
          {["ТЭДНИЙ", "БАМБАЙ", "БОЛЪЁ"].map((line, l) => (
            <span key={line} className="line">
              {[...line].map((c, i) => (
                <span key={i} className="letter" style={{ animationDelay: `${l * 0.4 + i * 0.06}s` }}>{c === " " ? " " : c}</span>
              ))}
            </span>
          ))}
        </h1>
      </div>
      {[[<FaBasketball key="a" />, INDIGO], [<FaBookOpen key="b" />, TEAL], [<FaHeart key="c" />, PINK], [<FaCameraRetro key="d" />, PURPLE]].map(([icon, color], i) => (
        <div key={i} className="orbit" style={{ animationDelay: `${-i * 4}s` }}>
          <A fx="zoom" d={0.8 + i * 0.2}><Badge color={color as string} size={84}>{icon}</Badge></A>
        </div>
      ))}
    </>
  ),
  // Overview
  () => (
    <>
      <Head title="Дөрвөн арга хэмжээ, нэг зорилго" sub="Оролцогч бүр оролцооны хураамж төлнө" />
      <div className="row" style={{ top: 225 }}>
        {[
          [<FaBasketball key="i" />, ORANGE, "3×3 сагс", "Сагсан бөмбөгийн тэмцээн"],
          [<FaBookOpen key="i" />, TEAL, "Сургалт", "1–5-р ангийн хоцрогдол арилгах хичээл"],
          [<FaHeart key="i" />, PINK, "Үдэшлэгийн хос", "Үдэшлэгийн хосоо олох вэбсайт"],
          [<FaCameraRetro key="i" />, PURPLE, "Polaroid зураг", "Шууд хэвлэгдэх дурсгалын зураг"],
        ].map(([icon, color, h, t], i) => (
          <A key={i} fx="up" d={0.4 + i * 0.2} className="card solid" style={{ background: color as string }}>
            <div className="spin-in" style={{ animationDelay: `${0.8 + i * 0.2}s` }}><Badge color="#fff" ink={color as string} size={130}>{icon}</Badge></div>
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
      {[["Бүртгүүлэх", "4 хүртэл тоглогчтой баг бүрдүүлж, багийн хураамж төлнө"], ["Өрсөлдөх", "3×3 тэмцээн явагдана"], ["Баяраа тэмдэглэх", "Ялагчид шагнал, хүүхдүүд дэмжлэг хүртэнэ"], ["Зураг авахуулах", "Тэмцээний үеэр Polaroid зураг дарна"]].map(([h, t], i) => (
        <A key={h} fx="left" d={0.4 + i * 0.3} className="step" style={{ top: 208 + i * 115 }}>
          <Badge color={ORANGE} ink="#14163a" size={76}><b style={{ fontSize: 30 }}>{i + 1}</b></Badge>
          <div><h3>{h}</h3><p>{t}</p></div>
        </A>
      ))}
      <A fx="zoom" d={0.3} className="court">
        <svg viewBox="0 0 540 440" width="540" height="440" fill="none" stroke="#fff" strokeWidth="4" role="img" aria-label="Сагсан бөмбөгийн талбай">
          <rect className="draw" x="25" y="25" width="490" height="390" pathLength="1" />
          <rect className="draw" x="185" y="225" width="170" height="190" pathLength="1" />
          <circle className="draw" cx="270" cy="225" r="85" pathLength="1" />
          <circle cx="270" cy="370" r="24" stroke={YELLOW} strokeWidth="8" />
        </svg>
        <div className="ball"><FaBasketball /></div>
        <div className="swish">+3</div>
      </A>
    </>
  ),
  // Course
  () => (
    <>
      <Head title="2. Хоцрогдол арилгах сургалт" sub="1–5 дугаар ангийн сурагчдад чиглэсэн" />
      {[
        [<FaCalculator key="i" />, TEAL, "Математикийн суурь чадвар", "Суурь чадварыг сайжруулж, хичээлийн хоцрогдлыг арилгана"],
        [<FaLanguage key="i" />, PINK, "Англи хэлний хэрэглээ", "Англи хэлний хэрэглээний мэдлэгийг нэмэгдүүлнэ"],
      ].map(([icon, color, h, t], i) => (
        <A key={i} fx="left" d={0.4 + i * 0.35} className="lesson" style={{ top: 215 + i * 145, left: 70 + i * 70 }}>
          <Badge color={color as string} ink="#14163a" size={82}>{icon}</Badge>
          <div><h3>{h}</h3><p>{t}</p></div>
        </A>
      ))}
      <A fx="drop" d={1.2} className="cap"><FaGraduationCap /></A>
      <A fx="wipe" d={1.3} className="who">Хэнд чиглэсэн бэ: 1–5-р ангийн хүүхдүүд</A>
      <A fx="zoom" d={1.8} className="hours"><FaClock />Хичээлийн дараа 2 цаг тулж ажиллана</A>
    </>
  ),
  // Prom Match
  () => (
    <>
      <Head title="3. Үдэшлэгийн хос олох вэбсайт" sub="Хосоо олж, хүүхдэд дэмжлэг үзүүлээрэй" />
      <A fx="up" d={0.3} className="browser">
        <div className="url"><i /><i /><i />prommatch · үдэшлэгийн хосоо олоорой</div>
        <A fx="left" d={0.8} className="profile" style={{ left: 45 }}>
          <Badge color={PURPLE} size={130}><FaUser /></Badge><h3>Та</h3><p>Хөгжим, бүжигт дуртай</p>
        </A>
        <A fx="right" d={0.8} className="profile" style={{ right: 45 }}>
          <Badge color={ORANGE} size={130}><FaUser /></Badge><h3>Таны хос</h3><p>Бүжиг, гэрэл зурагт дуртай</p>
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
            <Badge color={INDIGO} size={54}>{icon}</Badge><p>{t}</p>
          </A>
        ))}
      </div>
    </>
  ),
  // Polaroid
  () => (
    <>
      <Head title="4. Polaroid зургийн булан" sub="Зургаа авахуулж, дурсамжаа үлдээгээрэй" />
      <div className="flash" />
      {[[<FaFaceLaughBeam key="i" />, TEAL, "Анд нөхөд", -8], [<FaUsers key="i" />, ORANGE, "Манай баг", 5], [<FaStar key="i" />, PURPLE, "Үдэшлэг", -4], [<FaHeart key="i" />, PINK, "Хүүхдүүддээ", 8]].map(([icon, color, t, rot], i) => (
        <A key={i} fx="polaroid" d={0.5 + i * 0.45} className="polaroid" style={{ left: 90 + i * 290, top: 235 + (i % 2) * 25, "--r": `${rot}deg` } as CSSProperties}>
          <div className="photo" style={{ background: color as string }}>{icon}</div>
          <span>{t}</span>
        </A>
      ))}
      <A fx="wipe" d={2.6} className="punch">Сагсны тэмцээн болон үдэшлэг дээр байрлуулна</A>
    </>
  ),
  // Money flow
  () => (
    <>
      <Head title="Таны хураамж юунд зарцуулагдах вэ" sub="Энгийн, нээлттэй, хянахад хялбар" />
      <div className="flow">
        {[[<FaTicket key="i" />, ORANGE, "Та оролцоно", "Дөрвөн арга хэмжээний аль нэгний хураамжийг төлнө"], [<FaReceipt key="i" />, PURPLE, "Зардлаа нөхнө", "Талбай, хэвлэл, зургийн хальс, материал"], [<FaGift key="i" />, PINK, "Хүүхдэд хүрнэ", "Үлдсэн бүх хөрөнгийг хүүхдүүдэд олгоно"]].map(([icon, color, h, t], i) => (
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
        {[["Бэлтгэл", "Сургуулиас зөвшөөрөл авч, хандив хүлээн авагчийг тогтооно", TEAL], ["Сурталчилгаа", "Зурагт хуудас тарааж, бүртгэл нээнэ", YELLOW], ["Хэрэгжилт", "Сагс, сургалт, хос олох вэбсайт, зургийн булан", ORANGE], ["Тайлагнал", "Тусламжийг гардуулж, үр дүнг тайлагнана", PINK]].map(([h, t, color], i) => (
          <A key={h} fx="zoom" d={0.4 + i * 0.5} className="milestone">
            <Badge color={color} ink="#14163a" size={96}><b style={{ fontSize: 34 }}>{i + 1}</b></Badge><h3>{h}</h3><p>{t}</p>
          </A>
        ))}
      </div>
    </>
  ),
  // Closing
  () => (
    <>
      <div className="cover">
        <h1 style={{ fontSize: 86 }}>
          {["Хэн нэгний", "бамбай", "болъё"].map((line, l) => (
            <span key={line} className="line">
              {[...line].map((c, i) => (
                <span key={i} className="letter" style={{ animationDelay: `${l * 0.5 + i * 0.05}s` }}>{c === " " ? " " : c}</span>
              ))}
            </span>
          ))}
        </h1>
        <A d={1.1} className="lead">Тоглож, сурч, танилцаж, дурсамж үлдээгээрэй.<br />Хураамж бүр хүүхдийг хамгаалахад тусална.</A>
        <A fx="zoom" d={1.6} className="cta">Өнөөдөр нэгдээрэй</A>
      </div>
      {Array.from({ length: 70 }, (_, i) => (
        <span key={i} className="confetti" style={{ left: (i * 137) % 1280, background: [ORANGE, YELLOW, PINK, TEAL, PURPLE][i % 5], animationDelay: `${(i % 23) * 0.17}s`, animationDuration: `${3 + (i % 7) * 0.4}s` }} />
      ))}
    </>
  ),
];

/* Where the shield sits on each slide; CSS glides it between positions. */
const CORNER = { left: 1150, top: 45, size: 80 };
const shieldAt = (i: number) => (i === 0 ? { left: 800, top: 190, size: 320 } : i === SLIDES.length - 1 ? { left: 760, top: 150, size: 400 } : CORNER);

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
