"use client";

import { useCallback, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  FaBasketball, FaBookOpen, FaBoxOpen, FaCameraRetro, FaExpand, FaFaceLaughBeam, FaGift, FaGraduationCap,
  FaHandHoldingHeart, FaHandshake, FaHeart, FaHeartCrack, FaIdCard, FaLock, FaPalette, FaReceipt,
  FaShieldHalved, FaShieldHeart, FaStar, FaTicket, FaUser, FaUserCheck, FaUserShield, FaUsers,
  FaChevronLeft, FaChevronRight,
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

function CountUp({ to }: { to: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let frame = 0, start = 0;
    const tick = (t: number) => {
      start ||= t;
      const p = Math.min((t - start) / 1800, 1);
      setN(Math.round(to * (1 - (1 - p) ** 3)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return <>{n.toLocaleString("en-US")} ₮</>;
}

/* Sample numbers: replace with the real fees and sign-ups. */
const PLAN = [
  { name: "3×3 Basketball", count: 20, unit: "teams", fee: 40000, color: ORANGE },
  { name: "Kids' Course", count: 30, unit: "students", fee: 20000, color: TEAL },
  { name: "Prom Match", count: 100, unit: "members", fee: 5000, color: PINK },
  { name: "Polaroid Booth", count: 150, unit: "photos", fee: 5000, color: PURPLE },
];
const TOTAL = PLAN.reduce((sum, p) => sum + p.count * p.fee, 0);
const MAX = Math.max(...PLAN.map((p) => p.count * p.fee));

const SLIDES: (() => ReactNode)[] = [
  // Cover
  () => (
    <>
      <div className="cover">
        <h1>
          {["BE THEIR", "SHIELD"].map((line, l) => (
            <span key={line} className="line">
              {[...line].map((c, i) => (
                <span key={i} className="letter" style={{ animationDelay: `${l * 0.4 + i * 0.06}s` }}>{c === " " ? " " : c}</span>
              ))}
            </span>
          ))}
        </h1>
        <A d={1.2} className="lead">Raising money for kids who have no one to protect them</A>
      </div>
      {[[<FaBasketball key="a" />, INDIGO], [<FaBookOpen key="b" />, TEAL], [<FaHeart key="c" />, PINK], [<FaCameraRetro key="d" />, PURPLE]].map(([icon, color], i) => (
        <div key={i} className="orbit" style={{ animationDelay: `${-i * 4}s` }}>
          <A fx="zoom" d={0.8 + i * 0.2}><Badge color={color as string} size={84}>{icon}</Badge></A>
        </div>
      ))}
    </>
  ),
  // Problem
  () => (
    <>
      <Head title="Some kids face the world alone" sub="No parent or guardian standing between them and harm" />
      <div className="row" style={{ top: 220 }}>
        {[
          [<FaUserShield key="i" />, PINK, "Nobody to call", "When something goes wrong, there is no trusted adult to call"],
          [<FaBoxOpen key="i" />, ORANGE, "Missing the basics", "Warm clothes, school supplies and good food are not guaranteed"],
          [<FaHeartCrack key="i" />, PURPLE, "Feeling forgotten", "Every child needs to hear that someone is on their side"],
        ].map(([icon, color, h, t], i) => (
          <A key={i} fx="flip" d={0.5 + i * 0.3} className="card">
            <Badge color={color as string}>{icon}</Badge>
            <h3>{h}</h3>
            <p>{t}</p>
          </A>
        ))}
      </div>
      <A fx="wipe" d={1.6} className="punch">We want to be their shield.</A>
    </>
  ),
  // Overview
  () => (
    <>
      <Head title="Four events, one mission" sub="Everyone who joins pays a participation fee" />
      <div className="row" style={{ top: 225 }}>
        {[
          [<FaBasketball key="i" />, ORANGE, "3×3 Basketball", "Teams compete on a half court"],
          [<FaBookOpen key="i" />, TEAL, "Kids' Course", "Lessons for elementary school students"],
          [<FaHeart key="i" />, PINK, "Prom Match", "A website to find your prom date"],
          [<FaCameraRetro key="i" />, PURPLE, "Polaroid Booth", "Instant photos you can take home"],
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
      <Head title="1. 3×3 Basketball Competition" sub="Play hard. Give back." />
      {[["Sign up", "Build a team of up to 4 players and pay the team fee"], ["Compete", "Fast half-court games, three against three"], ["Celebrate", "Winners get a prize, the kids get support"]].map(([h, t], i) => (
        <A key={h} fx="left" d={0.4 + i * 0.3} className="step" style={{ top: 220 + i * 135 }}>
          <Badge color={ORANGE} ink="#14163a" size={76}><b style={{ fontSize: 30 }}>{i + 1}</b></Badge>
          <div><h3>{h}</h3><p>{t}</p></div>
        </A>
      ))}
      <A fx="zoom" d={0.3} className="court">
        <svg viewBox="0 0 540 440" width="540" height="440" fill="none" stroke="#fff" strokeWidth="4" role="img" aria-label="Basketball court">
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
      <Head title="2. Course for Elementary Students" sub="Older students teach, younger students shine" />
      {[
        [<FaShieldHalved key="i" />, TEAL, "Staying safe", "Knowing who to ask for help and how to speak up"],
        [<FaHandHoldingHeart key="i" />, PINK, "Kindness", "Friendship, teamwork and standing up for others"],
        [<FaPalette key="i" />, YELLOW, "Creativity", "Drawing, crafts and games that build confidence"],
      ].map(([icon, color, h, t], i) => (
        <A key={i} fx="left" d={0.4 + i * 0.35} className="lesson" style={{ top: 220 + i * 145, left: 70 + i * 70 }}>
          <Badge color={color as string} ink="#14163a" size={82}>{icon}</Badge>
          <div><h3>{h}</h3><p>{t}</p></div>
        </A>
      ))}
      <A fx="drop" d={1.5} className="cap"><FaGraduationCap /></A>
    </>
  ),
  // Prom Match
  () => (
    <>
      <Head title="3. Prom Match Website" sub="Find your prom partner and support a child" />
      <A fx="up" d={0.3} className="browser">
        <div className="url"><i /><i /><i />prommatch · find your prom partner</div>
        <A fx="left" d={0.8} className="profile" style={{ left: 45 }}>
          <Badge color={PURPLE} size={130}><FaUser /></Badge><h3>You</h3><p>Likes music and dancing</p>
        </A>
        <A fx="right" d={0.8} className="profile" style={{ right: 45 }}>
          <Badge color={ORANGE} size={130}><FaUser /></Badge><h3>Your match</h3><p>Likes dancing and photos</p>
        </A>
        <A fx="zoom" d={1.6} className="bigheart"><FaHeart /></A>
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="float-heart" style={{ left: 300 + ((i * 37) % 130), animationDelay: `${2 + i * 0.4}s` }}><FaHeart /></span>
        ))}
      </A>
      <div className="safety">
        <A fx="fade" d={1.6}><h3>Safe by design</h3></A>
        {[[<FaIdCard key="i" />, "Verified students from our school only"], [<FaHandshake key="i" />, "Both people must say yes"], [<FaLock key="i" />, "No phone numbers or addresses shown"], [<FaUserCheck key="i" />, "A teacher moderates every profile"]].map(([icon, t], i) => (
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
      <Head title="4. Polaroid Photo Booth" sub="Pay, pose and keep the memory" />
      <div className="flash" />
      {[[<FaFaceLaughBeam key="i" />, TEAL, "Best friends", -8], [<FaUsers key="i" />, ORANGE, "Our team", 5], [<FaStar key="i" />, PURPLE, "Prom night", -4], [<FaHeart key="i" />, PINK, "For the kids", 8]].map(([icon, color, t, rot], i) => (
        <A key={i} fx="polaroid" d={0.5 + i * 0.45} className="polaroid" style={{ left: 90 + i * 290, top: 235 + (i % 2) * 25, "--r": `${rot}deg` } as CSSProperties}>
          <div className="photo" style={{ background: color as string }}>{icon}</div>
          <span>{t}</span>
        </A>
      ))}
      <A fx="wipe" d={2.6} className="punch">Set it up at the basketball games and at prom</A>
    </>
  ),
  // Money flow
  () => (
    <>
      <Head title="Where your fee goes" sub="Simple, open and easy to check" />
      <div className="flow">
        {[[<FaTicket key="i" />, ORANGE, "You join", "Pay the fee for any of our four events"], [<FaReceipt key="i" />, PURPLE, "We cover costs", "Court, printing, film and materials"], [<FaGift key="i" />, PINK, "Kids get support", "Everything left goes to children in need"]].map(([icon, color, h, t], i) => (
          <div key={i} className="flow-part">
            <A fx="zoom" d={0.4 + i * 0.8} className="node">
              <Badge color={color as string} size={190}>{icon}</Badge><h3>{h}</h3><p>{t}</p>
            </A>
            {i < 2 && <A fx="wipe" d={0.9 + i * 0.8} className="arrow"><span>➜</span></A>}
          </div>
        ))}
      </div>
      <A fx="up" d={2.6} className="punch">Our promise: we publish every amount we raise and spend</A>
    </>
  ),
  // Target
  () => (
    <>
      <Head title="Our fundraising target" sub="Sample plan: replace with our real fees and sign-ups" />
      <div className="chart">
        {PLAN.map((p, i) => (
          <div key={p.name} className="col">
            <A fx="fade" d={1 + i * 0.2} className="val">{(p.count * p.fee).toLocaleString("en-US")} ₮</A>
            <div className="bar" style={{ height: (p.count * p.fee * 340) / MAX, background: p.color, animationDelay: `${0.4 + i * 0.2}s` }} />
            <b>{p.name}</b>
            <small>{p.count} {p.unit} × {p.fee.toLocaleString("en-US")} ₮</small>
          </div>
        ))}
      </div>
      <A fx="zoom" d={1} className="total"><span>Sample total</span><strong><CountUp to={TOTAL} /></strong><small>before costs</small></A>
    </>
  ),
  // Roadmap
  () => (
    <>
      <Head title="How we make it happen" sub="Next steps for our team" />
      <div className="track" />
      <div className="row" style={{ top: 310 }}>
        {[["Prepare", "Get school approval and choose who receives the money", TEAL], ["Announce", "Share posters and open sign-ups", YELLOW], ["Run events", "Basketball, course, Prom Match and photo booth", ORANGE], ["Deliver", "Hand over support and report the results", PINK]].map(([h, t, color], i) => (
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
        <h1 style={{ fontSize: 92 }}>
          {["Be someone's", "shield"].map((line, l) => (
            <span key={line} className="line">
              {[...line].map((c, i) => (
                <span key={i} className="letter" style={{ animationDelay: `${l * 0.5 + i * 0.05}s` }}>{c === " " ? " " : c}</span>
              ))}
            </span>
          ))}
        </h1>
        <A d={1.1} className="lead">Play. Learn. Match. Snap.<br />Every fee helps a child feel protected.</A>
        <A fx="zoom" d={1.6} className="cta">Join us today</A>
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
        <div className="shield" style={{ left: s.left, top: s.top, fontSize: s.size }}><FaShieldHeart aria-label="Shield with a heart" /></div>
        <section key={i} className="slide">{Slide()}</section>
      </div>
      <div className="progress" style={{ width: `${((i + 1) / SLIDES.length) * 100}%` }} />
      <nav onClick={(e) => e.stopPropagation()}>
        <button onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous slide"><FaChevronLeft /></button>
        <span>{i + 1} / {SLIDES.length}</span>
        <button onClick={() => go(i + 1)} disabled={i === SLIDES.length - 1} aria-label="Next slide"><FaChevronRight /></button>
        <button onClick={fullscreen} aria-label="Full screen"><FaExpand /></button>
      </nav>
    </main>
  );
}
