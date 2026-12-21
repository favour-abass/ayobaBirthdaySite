import React, { useLayoutEffect, useRef } from "react";
import paper from "../assets/images/paper.png"; // 736 x 1308, transparent background
import { LETTER } from "../reasons";

// where the text goes, in % of paper.png: below the bow, inside the torn edges
const PAPER_TEXT = { left: "13%", top: "25%", width: "74%", height: "58%" };

const LetterPaper = ({ children }) => {
  const boxRef = useRef(null);
  const textRef = useRef(null);

  // find the biggest font size at which the whole letter fits on the paper
  useLayoutEffect(() => {
    const box = boxRef.current;
    const text = textRef.current;
    if (!box || !text) return;
    let active = true;

    const fit = () => {
      if (!active) return;
      let lo = 4;
      let hi = 24; // largest body size in px, for short letters
      for (let i = 0; i < 12; i++) {
        const mid = (lo + hi) / 2;
        text.style.fontSize = `${mid}px`;
        const fits =
          text.offsetHeight <= box.clientHeight &&
          text.scrollWidth <= box.clientWidth;
        if (fits) lo = mid;
        else hi = mid;
      }
      text.style.fontSize = `${lo}px`;
    };

    fit();
    document.fonts?.ready.then(fit); // fit again once custom fonts load
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => {
      active = false;
      ro.disconnect();
    };
  }, []);

  return (
    <div className="relative mx-auto aspect-736/1308 w-[min(96vw,34rem)] @container lg:w-[min(100%,calc((100svh-3.5rem)*0.5627))]">
      {children}
      <img
        src={paper}
        alt=""
        draggable="false"
        className="absolute inset-0 h-full w-full"
        style={{ filter: "drop-shadow(0 14px 20px rgba(0,0,0,0.45))" }}
      />
      <div
        ref={boxRef}
        className="absolute flex flex-col justify-center text-[#172343]"
        style={PAPER_TEXT}
      >
        {/* every size below is in em, so it all scales together */}
        <div ref={textRef} className="wrap-break-word">
          <p className="text-[1.9em] leading-none text-[#b8860b]">
            {LETTER.greeting}
          </p>
          <div className="mt-[0.8em] space-y-[0.7em] font-serif leading-normal">
            {LETTER.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <p className="mt-[0.7em] text-[1.45em] leading-tight">
            {LETTER.closing}
          </p>
          {LETTER.signature && (
            <p className="text-[1.6em] leading-tight text-[#b8860b]">
              {LETTER.signature}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LetterPaper;
