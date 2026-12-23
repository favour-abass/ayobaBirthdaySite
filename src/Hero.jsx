import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import MusicButton from "./components/MusicButton";

const CONFETTI_COLORS = ["#d4a017", "#f2c14e", "#b8860b", "#ffffff", "#172343"];
const CONFETTI_COUNT = 110;

/* Emoji decorations: one cluster on each side of the text */
const LEFT_CLUSTER = { main: "🥳", small: ["🎈", "🎀"] };
const RIGHT_CLUSTER = { main: "🎉", small: ["🎁", "🎊"] };

function EmojiCluster({ main, small, side }) {
  const flip = side === "right";
  return (
    <div
      className="hero-pop relative h-24 w-24 shrink-0 select-none md:h-28 md:w-28 lg:h-40 lg:w-40 xl:h-52 xl:w-52"
      aria-hidden="true"
    >
      <span className="hero-bob absolute inset-0 flex items-center justify-center text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
        {main}
      </span>
      <span
        className="hero-bob absolute text-2xl md:text-3xl lg:text-4xl xl:text-5xl"
        style={{
          top: "-4%",
          [flip ? "right" : "left"]: "-6%",
          transform: `rotate(${flip ? 14 : -14}deg)`,
          animationDelay: "0.8s",
        }}
      >
        {small[0]}
      </span>
      <span
        className="hero-bob absolute text-2xl md:text-3xl lg:text-4xl xl:text-5xl"
        style={{
          bottom: "-2%",
          [flip ? "left" : "right"]: "-8%",
          transform: `rotate(${flip ? -10 : 10}deg)`,
          animationDelay: "1.6s",
        }}
      >
        {small[1]}
      </span>
    </div>
  );
}

/* Confetti bursts from the top-centre once, then stays where it lands. */
function Confetti({ width, height }) {
  const count = Math.min(CONFETTI_COUNT, Math.max(60, Math.round(width / 12)));
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const size = 6 + Math.random() * 8;
        const xPct = 2 + Math.random() * 96;
        const yPct = 4 + Math.random() * 92;
        return {
          id: i,
          color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
          w: size,
          h: Math.random() < 0.15 ? size : size * 0.6,
          round: false,
          xPct,
          yPct,
          // where the piece starts, relative to where it ends up
          dx: width / 2 - (xPct / 100) * width,
          dy: -(yPct / 100) * height - 20,
          rot: Math.random() * 720 - 360,
          delay: 500 + Math.random() * 300,
          dur: 1800 + Math.random() * 1400,
        };
      }),
    [width, height, count],
  );

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          className="hero-confetti"
          style={{
            left: `${p.xPct}%`,
            top: `${p.yPct}%`,
            width: p.w,
            height: p.h,
            backgroundColor: p.color,
            "--dx": `${p.dx}px`,
            "--dy": `${p.dy}px`,
            "--r": `${p.rot}deg`,
            animationDelay: `${p.delay}ms`,
            animationDuration: `${p.dur}ms`,
          }}
        />
      ))}
    </div>
  );
}

function Hero({ music }) {
  const ref = useRef(null);
  const [size, setSize] = useState(null);

  // Measure once so the confetti knows where the top-centre is relative to
  // each piece's final resting spot. Pieces then rest at % positions.
  useLayoutEffect(() => {
    if (ref.current) {
      setSize({
        width: ref.current.offsetWidth,
        height: ref.current.offsetHeight,
      });
    }
  }, []);

  return (
    <section ref={ref} className="primary-bg relative isolate overflow-hidden">
      <style>{`
        @keyframes hero-drop {
          0%   { opacity: 0; transform: translateY(-140px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes hero-pop {
          0%   { opacity: 0; transform: scale(0.3) rotate(-12deg); }
          100% { opacity: 1; transform: scale(1) rotate(0); }
        }
        @keyframes hero-bob {
          0%, 100% { translate: 0 0; }
          50%      { translate: 0 -10px; }
        }
        @keyframes hero-confetti {
          0%   { opacity: 0; transform: translate(var(--dx), var(--dy)) rotate(0deg) scale(.4); }
          10%  { opacity: 1; }
          100% { opacity: 1; transform: translate(0, 0) rotate(var(--r)) scale(1); }
        }

        .hero-line   { opacity: 0; animation: hero-drop 900ms cubic-bezier(.34,1.45,.64,1) forwards; }
        .hero-line-2 { animation-delay: 250ms; }
        .hero-pop    { opacity: 0; animation: hero-pop 700ms cubic-bezier(.34,1.56,.64,1) 700ms forwards; }
        .hero-bob    { animation: hero-bob 4.5s ease-in-out infinite; }
        .hero-confetti {
          position: absolute;
          opacity: 0;
          border-radius: 1px;
          animation-name: hero-confetti;
          animation-timing-function: cubic-bezier(.2,.8,.3,1);
          animation-fill-mode: both;
          animation-iteration-count: 1;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-line, .hero-pop { animation: none; opacity: 1; }
          .hero-bob { animation: none; }
          .hero-confetti { animation: none; opacity: 1; }
        }
      `}</style>

      {/* Gold lines in the background */}
      <svg
        className="absolute inset-0 -z-10 h-full w-full"
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* top-left corner */}
        <line
          x1="0"
          y1="330"
          x2="330"
          y2="0"
          stroke="#d4a017"
          strokeOpacity=".35"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="0"
          y1="450"
          x2="450"
          y2="0"
          stroke="#b8860b"
          strokeOpacity=".25"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="0"
          y1="570"
          x2="570"
          y2="0"
          stroke="#b8860b"
          strokeOpacity=".15"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        {/* bottom-right corner */}
        <line
          x1="1000"
          y1="270"
          x2="670"
          y2="600"
          stroke="#d4a017"
          strokeOpacity=".35"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="1000"
          y1="150"
          x2="550"
          y2="600"
          stroke="#b8860b"
          strokeOpacity=".25"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="1000"
          y1="30"
          x2="430"
          y2="600"
          stroke="#b8860b"
          strokeOpacity=".15"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Confetti (plays once, then stays) */}
      {size && <Confetti width={size.width} height={size.height} />}

      {music && <MusicButton {...music} />}

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-[110rem] flex-col items-center justify-center gap-2 px-4 py-12 sm:px-8 md:flex-row md:gap-6 md:pt-24">
        <EmojiCluster {...LEFT_CLUSTER} side="left" />

        <h1 className="secondary-text text-center text-[clamp(2.5rem,10vw,8rem)] leading-none py-8">
          Happy 24<sup>th</sup> <p className="pt-5">Birthday My Love</p>
        </h1>

        <EmojiCluster {...RIGHT_CLUSTER} side="right" />
      </div>
    </section>
  );
}

export default Hero;
