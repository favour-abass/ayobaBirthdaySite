import React, { useEffect, useMemo, useRef, useState } from "react";
import video1 from "./assets/videos/video1.mp4";
import video2 from "./assets/videos/video2.mp4";
import video3 from "./assets/videos/video3.mp4";
import video4 from "./assets/videos/video4.mp4";
import video5 from "./assets/videos/video5.mp4";
import video6 from "./assets/videos/video6.mp4";
import video7 from "./assets/videos/video7.mp4";
import { reasonsFor } from "./reasons";

const videos = [video1, video2, video3, video4, video5, video6, video7];

// things 15 to 21 from reasons.js, one caption under each video
const reasons = reasonsFor("video");

/* ------------------------------------------------------------------
   DOODLES  (PNGs in  public/doodles/ )
   They're stuck onto the reel like stickers, so they always stay with it.
   m = position on phones, d = position on desktop (md and up)
   top/bottom/left/right are % of the reel; negative = hangs outside it.
   w = [phone, desktop] width as % of the reel width     rot = tilt in degrees
   anim: "float" | "wiggle" (optional)
   A file that isn't in the folder yet is simply hidden.
   ------------------------------------------------------------------ */
const DOODLES = [
  {
    file: "play-heart.png",
    w: [20, 11],
    rot: 10,
    anim: "float",
    m: { top: "-22%", right: "0%" },
    d: { top: "-20%", right: "-1%" },
  },
  {
    file: "clapperboard.png",
    w: [22, 12],
    rot: -10,
    anim: "float",
    m: { bottom: "-24%", left: "0%" },
    d: { bottom: "-20%", left: "-1%" },
  },
  {
    file: "film-reel.png",
    w: [20, 11],
    rot: 12,
    anim: "wiggle",
    m: { bottom: "-22%", right: "2%" },
    d: { bottom: "-17%", right: "3%" },
  },
  {
    file: "hearts-cluster.png",
    w: [14, 9],
    rot: -8,
    anim: "float",
    hideOnMobile: true,
    m: { top: "20%", left: "0%" },
    d: { top: "20%", left: "-3%" },
  },
  {
    file: "love-letter.png",
    w: [16, 10],
    rot: -6,
    hideOnMobile: true,
    m: { bottom: "-22%", left: "26%" },
    d: { bottom: "-19%", left: "27%" },
  },
  {
    file: "kiss-mark.png",
    w: [12, 6],
    rot: 15,
    hideOnMobile: true,
    m: { bottom: "-22%", right: "28%" },
    d: { bottom: "-18%", right: "28%" },
  },
];

/* ------------------------------------------------------------------
   BACKGROUND DECOR  (faint gold line icons + dotted wavy lines + tiny confetti)
   Positions are % of the section. Use left OR right, and top.
   size = px, rot = tilt, o = opacity. Add, remove or move freely.
   ------------------------------------------------------------------ */
const GOLD = "#d4a017";
const PALE = "#f2c14e";
const BG_ICONS = [
  {
    icon: "video",
    top: "8%",
    left: "6%",
    size: 42,
    rot: -8,
    color: GOLD,
    o: 0.32,
  },
  {
    icon: "heart",
    top: "20%",
    left: "15%",
    size: 24,
    rot: 12,
    color: PALE,
    o: 0.3,
    hideOnMobile: true,
  },
  {
    icon: "film",
    top: "40%",
    left: "3%",
    size: 40,
    rot: -6,
    color: GOLD,
    o: 0.28,
    hideOnMobile: true,
  },
  {
    icon: "note",
    top: "62%",
    left: "9%",
    size: 28,
    rot: 10,
    color: GOLD,
    o: 0.3,
    hideOnMobile: true,
  },
  {
    icon: "envelope",
    top: "86%",
    left: "7%",
    size: 32,
    rot: 8,
    color: PALE,
    o: 0.3,
  },

  {
    icon: "play",
    top: "9%",
    right: "6%",
    size: 42,
    rot: 8,
    color: GOLD,
    o: 0.32,
  },
  {
    icon: "camera",
    top: "28%",
    right: "4%",
    size: 34,
    rot: -8,
    color: PALE,
    o: 0.3,
    hideOnMobile: true,
  },
  {
    icon: "heart",
    top: "50%",
    right: "10%",
    size: 24,
    rot: -10,
    color: GOLD,
    o: 0.3,
    hideOnMobile: true,
  },
  {
    icon: "clap",
    top: "66%",
    right: "4%",
    size: 36,
    rot: 6,
    color: GOLD,
    o: 0.28,
    hideOnMobile: true,
  },
  {
    icon: "heart",
    top: "88%",
    right: "9%",
    size: 28,
    rot: 10,
    color: PALE,
    o: 0.3,
  },

  {
    icon: "note",
    top: "4%",
    left: "34%",
    size: 22,
    rot: -10,
    color: GOLD,
    o: 0.26,
    hideOnMobile: true,
  },
  {
    icon: "heart",
    top: "94%",
    left: "40%",
    size: 20,
    rot: 8,
    color: PALE,
    o: 0.26,
    hideOnMobile: true,
  },
  {
    icon: "camera",
    top: "93%",
    left: "66%",
    size: 28,
    rot: -6,
    color: GOLD,
    o: 0.26,
    hideOnMobile: true,
  },
];

const ICONS = {
  heart: (
    <path d="M12 21s-7-4.6-9.3-9.1C1.2 8.8 3 5 6.6 5c2 0 3.5 1.1 5.4 3 1.9-1.9 3.4-3 5.4-3 3.6 0 5.4 3.8 3.9 6.9C19 16.4 12 21 12 21z" />
  ),
  camera: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <circle cx="12" cy="13.5" r="3.5" />
      <path d="M8 7l1.5-2.5h5L16 7" />
    </>
  ),
  envelope: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6.5L12 13l8.5-6.5" />
    </>
  ),
  note: (
    <>
      <path d="M9 18V5l11-2v13" />
      <ellipse cx="6.5" cy="18" rx="2.5" ry="2" />
      <ellipse cx="17.5" cy="16" rx="2.5" ry="2" />
    </>
  ),
  video: (
    <>
      <rect x="2.5" y="6" width="13" height="12" rx="2" />
      <path d="M15.5 10.5l6-3.5v10l-6-3.5z" />
    </>
  ),
  play: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="4" />
      <path d="M10 9l5 3-5 3z" />
    </>
  ),
  clap: (
    <>
      <rect x="3" y="10.5" width="18" height="10" rx="1.5" />
      <path d="M3 10.5L20.3 7l.7 3.5" />
      <path d="M7.5 9.6L6.4 6.4M12.2 8.7l-1.1-3.2M16.9 7.7l-1.1-3.2" />
    </>
  ),
  film: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="1.5" />
      <path d="M4 7.5h3M4 12h3M4 16.5h3M17 7.5h3M17 12h3M17 16.5h3" />
      <rect x="8" y="7.5" width="8" height="9" rx=".5" />
    </>
  ),
};

// turns { top, left } objects into the CSS variables used by .vt-pos below
const posVars = (m, d) => ({
  "--t": m.top,
  "--b": m.bottom,
  "--l": m.left,
  "--r": m.right,
  "--md-t": d.top,
  "--md-b": d.bottom,
  "--md-l": d.left,
  "--md-r": d.right,
});

const VideoTape = () => {
  const filmRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const reelRef = useRef(null);

  // Tiny confetti squares scattered across the background (same on every render)
  const confetti = useMemo(() => {
    let seed = 11;
    const rnd = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    const colors = [GOLD, PALE, "#b8860b", "#ffffff"];
    return Array.from({ length: 26 }, (_, i) => ({
      top: `${rnd() * 100}%`,
      left: `${rnd() * 100}%`,
      size: 5 + rnd() * 5,
      rot: rnd() * 90,
      color: colors[i % colors.length],
      o: 0.22 + rnd() * 0.3,
    }));
  }, []);
  const [visible, setVisible] = useState(false);
  const [missing, setMissing] = useState([]); // doodle files that failed to load

  // Doodles pop in once, when the reel scrolls into view.
  useEffect(() => {
    const el = reelRef.current;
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
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Move the reel by one frame.
  const scrollFilm = (dir) => {
    const film = filmRef.current;
    const first = film?.querySelector("video");
    if (!film || !first) return;
    film.scrollBy({ left: dir * (first.offsetWidth + 8), behavior: "smooth" });
  };

  const updateEnds = () => {
    const film = filmRef.current;
    if (!film) return;
    setAtStart(film.scrollLeft <= 4);
    setAtEnd(film.scrollLeft + film.clientWidth >= film.scrollWidth - 4);
  };

  // Only the frames you can actually see play; the rest pause.
  // (Seven videos playing at once would be heavy, especially on phones.)
  useEffect(() => {
    const film = filmRef.current;
    if (!film) return;
    const vids = Array.from(film.querySelectorAll("video"));
    vids.forEach((v) => {
      v.muted = true; // React doesn't always write the muted attribute
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.play().catch(() => {});
          else e.target.pause();
        });
      },
      { root: film, threshold: 0.4 },
    );
    vids.forEach((v) => io.observe(v));

    updateEnds();
    window.addEventListener("resize", updateEnds);
    return () => {
      io.disconnect();
      window.removeEventListener("resize", updateEnds);
    };
  }, []);

  return (
    <section
      className="bg-red-page relative isolate min-h-[85svh] flex flex-col items-center justify-center px-4 py-24 text-center overflow-hidden"
      data-hearts="8"
    >
      {/* ---------- Background ---------- */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        aria-hidden="true"
      >
        {/* two dotted wavy lines drifting across, like a film leader */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
        >
          <path
            d="M-10 90 C140 30 260 150 420 90 S700 20 860 95 S960 120 1010 80"
            fill="none"
            stroke="#d4a017"
            strokeOpacity=".28"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="2 12"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-10 520 C130 470 280 575 450 520 S720 450 870 520 S970 560 1010 515"
            fill="none"
            stroke="#d4a017"
            strokeOpacity=".28"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="2 12"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* tiny confetti */}
        {confetti.map((c, i) => (
          <span
            key={i}
            className="absolute"
            style={{
              top: c.top,
              left: c.left,
              width: c.size,
              height: c.size * 0.6,
              backgroundColor: c.color,
              opacity: c.o,
              rotate: `${c.rot}deg`,
              borderRadius: 1,
            }}
          />
        ))}

        {/* faint gold line icons */}
        {BG_ICONS.map((b, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`vt-bg absolute ${b.hideOnMobile ? "hidden md:block" : ""}`}
            style={{
              top: b.top,
              left: b.left,
              right: b.right,
              width: b.size,
              height: b.size,
              color: b.color,
              opacity: b.o,
              rotate: `${b.rot}deg`,
              animationDelay: `${(i % 6) * 0.9}s`,
            }}
          >
            {ICONS[b.icon]}
          </svg>
        ))}
      </div>

      <img
        src="images/corner-heart-doodle.png"
        alt=""
        className="doodle to-white absolute left-0 top-0 w-24 md:w-40"
      />

      <img
        src="images/corner-heart-doodle.png"
        alt=""
        className="doodle to-white absolute right-0 top-0 w-24 md:w-40 scale-x-[-1]"
      />

      <h3 className="tracking-widest primaryAccent-text text-lg md:text-6xl mb-10 md:mb-12 reveal">
        My Favourite Person
      </h3>

      <style>{`
        @keyframes vt-float {
          0%, 100% { translate: 0 0; }
          50%      { translate: 0 -8px; }
        }
        @keyframes vt-wiggle {
          0%, 100% { rotate: calc(var(--rot) - 6deg); }
          50%      { rotate: calc(var(--rot) + 6deg); }
        }
        @keyframes vt-drift {
          0%, 100% { translate: 0 0; }
          50%      { translate: 0 -10px; }
        }
        .vt-bg { animation: vt-drift 8s ease-in-out infinite; }
        .vt-pos { top: var(--t); bottom: var(--b); left: var(--l); right: var(--r); }
        .vt-doodle {
          display: block;
          width: calc(var(--w-sm) * 1cqw);
          height: auto;
          max-width: none;
          rotate: var(--rot);
          opacity: 0;
          scale: 0.5;
          transition: opacity 500ms ease-out, scale 600ms cubic-bezier(.34,1.56,.64,1);
          user-select: none;
        }
        .vt-in     { opacity: 1; scale: 1; }
        .vt-float  { animation: vt-float 5s ease-in-out infinite; }
        .vt-wiggle { animation: vt-wiggle 3s ease-in-out infinite; }
        @media (min-width: 768px) {
          .vt-pos { top: var(--md-t); bottom: var(--md-b); left: var(--md-l); right: var(--md-r); }
          .vt-doodle { width: calc(var(--w-md) * 1cqw); }
        }
        @media (prefers-reduced-motion: reduce) {
          .vt-doodle { transition: none; opacity: 1; scale: 1; }
          .vt-float, .vt-wiggle, .vt-bg { animation: none; }
        }
      `}</style>

      {/* The reel: scrolls sideways, snaps to each frame */}
      <div
        ref={reelRef}
        className="relative w-[min(100%,56rem)] reveal @container"
      >
        {/* Doodles stuck onto the reel */}
        {DOODLES.filter((d) => !missing.includes(d.file)).map((d, i) => (
          <div
            key={d.file}
            aria-hidden="true"
            className={`vt-pos absolute z-20 pointer-events-none ${
              d.hideOnMobile ? "hidden md:block" : ""
            }`}
            style={posVars(d.m, d.d)}
          >
            <img
              src={`/doodles/${d.file}`}
              alt=""
              draggable="false"
              loading="lazy"
              onError={() => setMissing((prev) => [...prev, d.file])}
              className={`vt-doodle ${visible ? "vt-in" : ""} ${
                d.anim ? `vt-${d.anim}` : ""
              }`}
              style={{
                "--w-sm": d.w[0],
                "--w-md": d.w[1],
                "--rot": `${d.rot || 0}deg`,
                transitionDelay: `${i * 90}ms`,
                animationDelay: `${(i % 4) * 0.7}s`,
              }}
            />
          </div>
        ))}

        <div
          ref={filmRef}
          className="w-full snap-x snap-mandatory scroll-px-[0.6rem] overflow-x-auto overflow-y-hidden scroll-smooth bg-[#111] scrollbar-none [&::-webkit-scrollbar]:hidden"
          onScroll={updateEnds}
          tabIndex={0}
          role="region"
          aria-label="Video memories. Scroll sideways to see more."
        >
          {/* the long strip of film: the grey dashes along the top and bottom are the sprocket holes */}
          <div
            className="flex w-max min-w-full gap-2 px-[0.6rem] pt-[1.2rem] pb-[1.6rem]"
            style={{
              backgroundColor: "#111",
              backgroundImage:
                "repeating-linear-gradient(90deg, #6b6b6b 0 10px, transparent 10px 20px), repeating-linear-gradient(90deg, #6b6b6b 0 10px, transparent 10px 20px)",
              backgroundSize: "100% 6px, 100% 6px",
              backgroundPosition: "0 0.3rem, 0 calc(100% - 0.3rem)",
              backgroundRepeat: "no-repeat",
            }}
          >
            {videos.map((video, index) => {
              const r = reasons[index];
              return (
                <figure
                  key={index}
                  className="m-0 w-[clamp(11rem,26vw,16rem)] shrink-0 snap-center"
                >
                  <div className="relative">
                    <video
                      className={`block aspect-16/10 w-full bg-black object-cover ${
                        index === 5 ? "object-bottom" : "object-center"
                      }`}
                      muted
                      loop
                      autoPlay
                      playsInline
                      preload="metadata"
                    >
                      <source src={video} type="video/mp4" />
                      Your browser does not support HTML video.
                    </video>
                    {r && (
                      <span className="absolute left-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-linear-to-br from-[#f2c14e] to-[#b8860b] font-sans text-[13px] font-bold text-[#080f2b] shadow-md">
                        {r.n}
                      </span>
                    )}
                  </div>
                  {r && (
                    <figcaption className="flex min-h-[5.2em] flex-col items-center gap-[0.2rem] px-[0.2rem] pt-[0.6rem] text-center text-[#f2c14e]">
                      <span className="block text-[clamp(1rem,1.5vw,1.25rem)] leading-[1.15]">
                        {r.title}
                      </span>
                      {r.note && (
                        <span className="block font-sans text-[0.78rem] leading-[1.3] text-[#fff7dc]/75">
                          {r.note}
                        </span>
                      )}
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollFilm(-1)}
          disabled={atStart}
          aria-label="Previous video"
          className="absolute left-2 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#d4a017]/70 bg-black/60 text-[#d4a017] transition hover:bg-black/80 disabled:pointer-events-none disabled:opacity-0 md:h-12 md:w-12"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => scrollFilm(1)}
          disabled={atEnd}
          aria-label="Next video"
          className="absolute right-2 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#d4a017]/70 bg-black/60 text-[#d4a017] transition hover:bg-black/80 disabled:pointer-events-none disabled:opacity-0 md:h-12 md:w-12"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <p className="tracking-widest primaryAccent-text text-lg md:text-6xl mt-12 md:mt-14 reveal">
        I Love You So Much!
      </p>

      <img
        src="images/heart-doodle.png"
        alt=""
        className="doodle w-40 md:w-56 mt-2"
      />
    </section>
  );
};

export default VideoTape;
