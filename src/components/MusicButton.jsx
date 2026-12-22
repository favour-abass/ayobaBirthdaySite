import React from "react";

/* A round music button for the hero. Browsers usually block sound until the visitor taps
   something, so this is how they switch the music on (and off again).
     playing  = true while the song is playing
     needsTap = true when the browser blocked autoplay (the button pulses to say "tap me")
     onToggle = plays or pauses the song */
const MusicButton = ({ playing, needsTap, onToggle }) => (
  <div className="absolute right-4 top-4 z-30 flex items-center gap-3 md:right-8 md:top-8">
    <style>{`
      @keyframes music-ping {
        0%   { transform: scale(1);   opacity: 0.8; }
        100% { transform: scale(1.9); opacity: 0; }
      }
      @keyframes music-bob {
        0%, 100% { translate: 0 0; rotate: -6deg; }
        50%      { translate: 0 -3px; rotate: 6deg; }
      }
      .music-ping { animation: music-ping 1.8s ease-out infinite; }
      .music-bob  { animation: music-bob 1.2s ease-in-out infinite; }
      @media (prefers-reduced-motion: reduce) {
        .music-ping, .music-bob { animation: none; }
      }
    `}</style>

    {!playing && (
      <span className="rounded-full bg-[#080f2b]/70 px-3 py-1 font-sans text-xs text-[#fff7dc] backdrop-blur-sm md:text-sm">
        {needsTap ? "Tap for music" : "Play music"}
      </span>
    )}

    <button
      type="button"
      data-music-button
      onClick={onToggle}
      aria-label={playing ? "Pause the music" : "Play the music"}
      aria-pressed={playing}
      className="relative grid h-14 w-14 cursor-pointer place-items-center rounded-full border border-[#d4a017]/70 bg-[#080f2b]/70 text-3xl shadow-[0_0_18px_rgba(212,160,23,0.35)] backdrop-blur-sm transition hover:scale-105 hover:border-[#f2c14e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2c14e] md:h-16 md:w-16 md:text-4xl"
    >
      {/* a ring that pulses outward while the browser is waiting for a tap */}
      {needsTap && !playing && (
        <span
          className="music-ping absolute inset-0 rounded-full border-2 border-[#f2c14e]"
          aria-hidden="true"
        />
      )}
      <span className={playing ? "music-bob" : ""} aria-hidden="true">
        {playing ? "🎶" : "🎵"}
      </span>
    </button>
  </div>
);

export default MusicButton;
