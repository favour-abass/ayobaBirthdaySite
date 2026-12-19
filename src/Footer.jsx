import React, { useEffect, useMemo, useRef, useState } from "react";
import img from "./assets/images/footer-img.jpeg";
import { reasonsFor } from "./reasons";

/* Colours of the glowing text. Gold fits the rest of your site.
   For an icy-blue look, use:
     FILL = "#e3f4ff"   GLOW = "rgba(110, 190, 255, 0.95)" */
const FILL = "#fff7dc";
const GLOW = "rgba(242, 193, 78, 0.95)";

// things 22 to 24 from reasons.js: the finale at the bottom of the photo
const [thing22, thing23, thing24] = reasonsFor("footer");

const GOLD = "#d4a017";
const PALE = "#f2c14e";
const WHITE = "#ffffff";

/* ------------------------------------------------------------------
   BACKGROUND DECOR: thin gold and white line icons, tiny white hearts,
   gold confetti, dotted gold waves and a gold frame (same idea as the
   playlist section, with white touches like the inspo photo).
   Positions are % of the section. Use left OR right, and top.
   size = px, rot = tilt, c = colour, o = opacity (0 to 1).
   hideOnMobile hides it on phones. Add, remove or move freely.
   ------------------------------------------------------------------ */
const BG_ICONS = [
  // left side
  { icon: "cake",     top: "9%",  left: "5%",   size: 46, rot: -8,  c: GOLD,  o: 0.55 },
  { icon: "cupcake",  top: "13%", left: "21%",  size: 36, rot: 6,   c: WHITE, o: 0.45, hideOnMobile: true },
  { icon: "balloon",  top: "27%", left: "12%",  size: 36, rot: 10,  c: WHITE, o: 0.5 },
  { icon: "popper",   top: "46%", left: "3%",   size: 48, rot: -6,  c: GOLD,  o: 0.55 },
  { icon: "candle",   top: "66%", left: "11%",  size: 34, rot: 8,   c: WHITE, o: 0.5,  hideOnMobile: true },
  { icon: "gift",     top: "85%", left: "5%",   size: 46, rot: -8,  c: GOLD,  o: 0.55 },
  { icon: "hat",      top: "82%", left: "20%",  size: 38, rot: 12,  c: WHITE, o: 0.45, hideOnMobile: true },

  // top and bottom edges
  { icon: "streamer", top: "4%",  left: "37%",  size: 36, rot: 0,   c: GOLD,  o: 0.5,  hideOnMobile: true },
  { icon: "balloon",  top: "7%",  left: "64%",  size: 40, rot: -8,  c: GOLD,  o: 0.55, hideOnMobile: true },
  { icon: "cupcake",  top: "90%", left: "36%",  size: 38, rot: -6,  c: GOLD,  o: 0.5,  hideOnMobile: true },
  { icon: "streamer", top: "88%", left: "52%",  size: 36, rot: 0,   c: WHITE, o: 0.45, hideOnMobile: true },
  { icon: "candle",   top: "90%", left: "66%",  size: 34, rot: 6,   c: GOLD,  o: 0.5,  hideOnMobile: true },

  // right side
  { icon: "cake",     top: "12%", right: "6%",  size: 46, rot: 8,   c: WHITE, o: 0.5 },
  { icon: "popper",   top: "30%", right: "4%",  size: 48, rot: 8,   c: GOLD,  o: 0.55 },
  { icon: "candle",   top: "48%", right: "11%", size: 34, rot: -8,  c: WHITE, o: 0.5,  hideOnMobile: true },
  { icon: "gift",     top: "62%", right: "4%",  size: 46, rot: 8,   c: GOLD,  o: 0.55 },
  { icon: "balloon",  top: "78%", right: "13%", size: 36, rot: -6,  c: WHITE, o: 0.5 },
  { icon: "hat",      top: "86%", right: "5%",  size: 40, rot: -10, c: GOLD,  o: 0.55 },
];

const ICONS = {
  heart: (
    <path d="M12 21s-7-4.6-9.3-9.1C1.2 8.8 3 5 6.6 5c2 0 3.5 1.1 5.4 3 1.9-1.9 3.4-3 5.4-3 3.6 0 5.4 3.8 3.9 6.9C19 16.4 12 21 12 21z" />
  ),
  cake: (
    <>
      <rect x="3.5" y="15" width="17" height="6" rx="1.2" />
      <rect x="6.5" y="10.5" width="11" height="4.5" rx="1.2" />
      <path d="M3.5 18q2 2 4 0t4 0 4 0 4 0" />
      <path d="M9.5 10.5V8M12 10.5V7.5M14.5 10.5V8" />
      <path d="M9.5 5.2c.8.9.8 1.6 0 2.1-.8-.5-.8-1.2 0-2.1zM12 4.2c.8.9.8 1.6 0 2.1-.8-.5-.8-1.2 0-2.1zM14.5 5.2c.8.9.8 1.6 0 2.1-.8-.5-.8-1.2 0-2.1z" />
    </>
  ),
  cupcake: (
    <>
      <path d="M6.5 12l1.5 8.5h8l1.5-8.5" />
      <path d="M9.5 12l.8 8.5M14.5 12l-.8 8.5" />
      <path d="M5 12c0-4 3-6 7-6s7 2 7 6z" />
      <path d="M12 6V3.5" />
      <path d="M12 .8c.9 1 .9 1.8 0 2.4-.9-.6-.9-1.4 0-2.4z" />
    </>
  ),
  candle: (
    <>
      <rect x="9.5" y="9.5" width="5" height="12" rx="1" />
      <path d="M9.5 14l5-2M9.5 18l5-2" />
      <path d="M12 9.5V7.5" />
      <path d="M12 2.2c2 2.2 2 4 0 5.2-2-1.2-2-3 0-5.2z" />
    </>
  ),
  popper: (
    <>
      <path d="M3.5 20.5L8.5 8.5l7 7z" />
      <path d="M5.8 15.5l3.2 3.2" />
      <path d="M11 6.5c.5-2 2-3 4-3M14 10c1.5-1 3.5-1 5 0M10.5 5V2.5" />
      <path d="M18.5 6.5h.01M6 4.5h.01M20.5 15h.01M17 19h.01" strokeWidth="2.2" />
    </>
  ),
  balloon: (
    <>
      <ellipse cx="12" cy="9" rx="6" ry="7.5" />
      <path d="M12 16.5l-1.5 2h3z" />
      <path d="M12 18.5c-1 1.2 1 2.2 0 3.5" />
    </>
  ),
  gift: (
    <>
      <rect x="4" y="10" width="16" height="10" rx="1" />
      <rect x="3" y="7" width="18" height="3" rx="1" />
      <path d="M12 7v13" />
      <path d="M12 7c-2-4-6-3-5 0 .5 1.3 3 1 5 0zM12 7c2-4 6-3 5 0-.5 1.3-3 1-5 0z" />
    </>
  ),
  hat: (
    <>
      <path d="M12 3.5l7 16.5H5z" />
      <path d="M9 12h6M7.2 16h9.6" />
      <circle cx="12" cy="2.8" r="1.3" />
    </>
  ),
  streamer: <path d="M12 1.5c6 3-6 6.5 0 10s6 7 0 10" />,
};

// white curly flourish ending in two little hearts (like the one in the inspo photo)
const Flourish = () => (
  <svg viewBox="0 0 120 50" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="block h-auto w-full">
    <path d="M3 40 C14 16 30 44 43 28 S68 8 82 22 S92 34 98 26" />
    <g transform="translate(94 3) scale(0.72)">
      <path d="M12 21s-7-4.6-9.3-9.1C1.2 8.8 3 5 6.6 5c2 0 3.5 1.1 5.4 3 1.9-1.9 3.4-3 5.4-3 3.6 0 5.4 3.8 3.9 6.9C19 16.4 12 21 12 21z" />
    </g>
    <g transform="translate(103 17) scale(0.55)">
      <path d="M12 21s-7-4.6-9.3-9.1C1.2 8.8 3 5 6.6 5c2 0 3.5 1.1 5.4 3 1.9-1.9 3.4-3 5.4-3 3.6 0 5.4 3.8 3.9 6.9C19 16.4 12 21 12 21z" />
    </g>
  </svg>
);

const FLOURISHES = [
  { bottom: "20%", right: "20%", w: [90, 12, 190], rot: -4, o: 0.6 },
  { top: "22%", left: "17%", w: [80, 10, 160], rot: 176, o: 0.5, hideOnMobile: true },
];

// the middle of the section, where the text is: the tiny hearts and confetti stay out of it
const TEXT_ZONE = { x1: 22, x2: 78, y1: 34, y2: 68 };
const inTextZone = (x, y) => x > TEXT_ZONE.x1 && x < TEXT_ZONE.x2 && y > TEXT_ZONE.y1 && y < TEXT_ZONE.y2;

const Footer = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  // Tiny white hearts (outline or filled) scattered over the photo, like the inspo
  const hearts = useMemo(() => {
    let seed = 33;
    const rnd = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    const out = [];
    for (let i = 0; i < 80 && out.length < 16; i++) {
      const x = 3 + rnd() * 94;
      const y = 8 + rnd() * 86;
      if (inTextZone(x, y)) continue;
      out.push({
        x,
        y,
        size: 12 + rnd() * 14,
        filled: rnd() < 0.35,
        o: 0.4 + rnd() * 0.25,
        rot: -20 + rnd() * 40,
        delay: rnd() * 4,
      });
    }
    return out;
  }, []);

  // Tiny gold and white confetti
  const confetti = useMemo(() => {
    let seed = 21;
    const rnd = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    const colors = [PALE, GOLD, "#b8860b", WHITE];
    const out = [];
    for (let i = 0; i < 90 && out.length < 34; i++) {
      const x = rnd() * 100;
      const y = rnd() * 100;
      if (inTextZone(x, y)) continue;
      out.push({
        x,
        y,
        size: 5 + rnd() * 6,
        rot: rnd() * 90,
        color: colors[out.length % colors.length],
        o: 0.3 + rnd() * 0.3,
      });
    }
    return out;
  }, []);

  // Everything plays once, when this section scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative isolate min-h-screen overflow-hidden ${visible ? "ft-visible" : ""}`}
      style={{ "--ft-fill": FILL, "--ft-glow": GLOW }}
    >
      <style>{`
        @keyframes ft-rise {
          from { opacity: 0; translate: 0 40px; }
          to   { opacity: 1; translate: 0 0; }
        }
        @keyframes ft-zoom {
          from { scale: 1; }
          to   { scale: 1.07; }
        }
        @keyframes ft-pulse {
          0%, 100% {
            text-shadow:
              0 0 4px rgba(255,255,255,.9),
              0 0 14px var(--ft-glow),
              0 0 30px var(--ft-glow),
              0 0 54px var(--ft-glow);
          }
          50% {
            text-shadow:
              0 0 6px rgba(255,255,255,1),
              0 0 20px var(--ft-glow),
              0 0 42px var(--ft-glow),
              0 0 78px var(--ft-glow);
          }
        }
        @keyframes ft-drift {
          0%, 100% { translate: 0 0; }
          50%      { translate: 0 -10px; }
        }
        @keyframes ft-twinkle {
          0%, 100% { scale: 1;    opacity: calc(var(--o) * 0.55); }
          50%      { scale: 1.18; opacity: var(--o); }
        }

        .ft-bg { animation: ft-zoom 24s ease-in-out infinite alternate; }

        /* glowing text */
        .ft-text {
          color: var(--ft-fill);
          text-shadow:
            0 0 4px rgba(255,255,255,.9),
            0 0 14px var(--ft-glow),
            0 0 30px var(--ft-glow),
            0 0 54px var(--ft-glow);
          animation: ft-pulse 4.5s ease-in-out infinite;
        }

        .ft-line { opacity: 0; }
        .ft-visible .ft-line  { animation: ft-rise 1000ms cubic-bezier(.2,.8,.3,1) forwards; }
        .ft-visible .ft-l2 { animation-delay: 250ms; }
        .ft-visible .ft-l3 { animation-delay: 700ms; }
        .ft-visible .ft-l4 { animation-delay: 950ms; }
        .ft-visible .ft-l5 { animation-delay: 1250ms; }

        /* line icons and flourishes fade in once, then icons drift */
        .ft-el {
          opacity: 0;
          scale: 0.6;
          transition: opacity 900ms ease-out, scale 800ms cubic-bezier(.34,1.56,.64,1);
        }
        .ft-visible .ft-el { opacity: var(--o); scale: 1; }
        .ft-drift { animation: ft-drift 8s ease-in-out infinite; }

        /* tiny hearts twinkle */
        .ft-tiny {
          opacity: 0;
          animation: ft-twinkle 4.5s ease-in-out infinite;
          animation-play-state: paused;
        }
        .ft-visible .ft-tiny { animation-play-state: running; }

        .ft-conf { opacity: 0; transition: opacity 900ms ease-out; }
        .ft-visible .ft-conf { opacity: var(--o); }

        @media (prefers-reduced-motion: reduce) {
          .ft-bg, .ft-text, .ft-drift, .ft-tiny { animation: none; }
          .ft-line { opacity: 1; animation: none !important; }
          .ft-el { opacity: var(--o); scale: 1; transition: none; }
          .ft-tiny { opacity: var(--o); }
          .ft-conf { opacity: var(--o); transition: none; }
        }
      `}</style>

      {/* The image is the background of the whole section */}
      <img
        src={img}
        alt=""
        className="ft-bg absolute inset-0 -z-20 h-full w-full object-cover object-[50%_25%]"
      />

      {/* Blue tint over the photo (change the /40 for a stronger or lighter tint) */}
      <div className="absolute inset-0 -z-10 bg-[#080f2b]/40" aria-hidden="true" />

      {/* Fades the photo into the playlist section above it (same colour as that section) */}
      <div
        className="absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-[#172343] to-transparent"
        aria-hidden="true"
      />

      {/* ---------- Decorations ---------- */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        {/* thin gold frame, like the one around the playlist screenshot */}
        <div className="absolute inset-3 rounded-[1.4rem] border border-[#d4a017]/55 md:inset-5" />
        <div className="absolute inset-[18px] rounded-[1.2rem] border border-[#f2c14e]/25 md:inset-[28px]" />

        {/* two dotted gold waves */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 600" preserveAspectRatio="none">
          <path
            d="M-10 70 C140 20 260 120 420 70 S700 20 860 75 S960 100 1010 60"
            fill="none"
            stroke="#d4a017"
            strokeOpacity=".4"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="2 12"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-10 545 C130 500 280 585 450 545 S720 480 870 545 S970 575 1010 540"
            fill="none"
            stroke="#d4a017"
            strokeOpacity=".4"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="2 12"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* tiny gold and white confetti */}
        {confetti.map((c, i) => (
          <span
            key={i}
            className="ft-conf absolute"
            style={{
              left: `${c.x}%`,
              top: `${c.y}%`,
              width: c.size,
              height: c.size * 0.6,
              backgroundColor: c.color,
              rotate: `${c.rot}deg`,
              borderRadius: 1,
              "--o": c.o,
            }}
          />
        ))}

        {/* tiny white hearts, outline or filled */}
        {hearts.map((h, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            className="ft-tiny absolute"
            style={{
              left: `${h.x}%`,
              top: `${h.y}%`,
              width: h.size,
              height: h.size,
              rotate: `${h.rot}deg`,
              color: WHITE,
              fill: h.filled ? "currentColor" : "none",
              stroke: "currentColor",
              strokeWidth: 1.6,
              strokeLinejoin: "round",
              "--o": h.o,
              animationDelay: `${h.delay}s`,
            }}
          >
            {ICONS.heart}
          </svg>
        ))}

        {/* white flourishes */}
        {FLOURISHES.map((f, i) => (
          <div
            key={i}
            className={`ft-el absolute ${f.hideOnMobile ? "hidden md:block" : ""}`}
            style={{
              top: f.top,
              bottom: f.bottom,
              left: f.left,
              right: f.right,
              width: `clamp(${f.w[0]}px, ${f.w[1]}vw, ${f.w[2]}px)`,
              rotate: `${f.rot}deg`,
              color: WHITE,
              "--o": f.o,
              transitionDelay: "900ms",
            }}
          >
            <Flourish />
          </div>
        ))}

        {/* thin gold and white party line icons */}
        {BG_ICONS.map((b, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`ft-el ft-drift absolute ${b.hideOnMobile ? "hidden md:block" : ""}`}
            style={{
              top: b.top,
              left: b.left,
              right: b.right,
              width: b.size,
              height: b.size,
              color: b.c,
              rotate: `${b.rot}deg`,
              "--o": b.o,
              transitionDelay: `${300 + i * 60}ms`,
              animationDelay: `${(i % 6) * 0.9}s`,
            }}
          >
            {ICONS[b.icon]}
          </svg>
        ))}
      </div>

      {/* Two lines of text, centred both ways */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-4 text-center">
        <h1 className="leading-[1.05]">
          <span className="ft-line ft-text block whitespace-nowrap text-[clamp(2.25rem,6.5vw,7rem)]">
            Happy Birthday
          </span>
          <span className="ft-line ft-l2 ft-text block whitespace-nowrap text-[clamp(2.25rem,6.5vw,7rem)]">
            My Love
          </span>
        </h1>
      </div>

      {/* The finale: things 22, 23 and 24, on a soft dark fade so they're easy to read */}
      <div
        className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-4 pb-14 pt-32 text-center md:pb-16"
        style={{
          background:
            "linear-gradient(to top, rgba(8,15,43,0.92), rgba(8,15,43,0.6) 55%, rgba(8,15,43,0))",
        }}
      >
        <div className="mb-5 flex flex-wrap items-start justify-center gap-x-12 gap-y-4">
          {[thing22, thing23].map(
            (r, i) =>
              r && (
                <div key={r.n} className={`ft-line ${i ? "ft-l4" : "ft-l3"} max-w-xs`}>
                  <span className="mx-auto mb-1 grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#f2c14e] to-[#b8860b] font-sans text-[13px] font-bold text-[#080f2b]">
                    {r.n}
                  </span>
                  <p className="text-[1.35rem] leading-tight text-[#fff7dc] md:text-[1.9rem]">
                    {r.title}
                  </p>
                  {r.note && (
                    <p className="font-sans text-sm text-[#fff7dc]/75">{r.note}</p>
                  )}
                </div>
              ),
          )}
        </div>

        {thing24 && (
          <div className="ft-line ft-l5">
            <span className="mx-auto mb-1 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#f2c14e] to-[#b8860b] font-sans text-sm font-bold text-[#080f2b]">
              {thing24.n}
            </span>
            <p className="ft-text text-4xl leading-none md:text-6xl">{thing24.title}</p>
            {thing24.note && (
              <p className="mx-auto mt-3 max-w-2xl font-sans text-sm leading-relaxed text-[#fff7dc]/90 md:text-base">
                {thing24.note}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Footer;