import "./App.css";
import { useCallback, useEffect, useRef, useState } from "react";
import Footer from "./Footer";
import Hero from "./Hero";
import Letter from "./Letter";
import Playlist from "./Playlist";
import Polaroid from "./Polaroid";
import Postcard from "./Postcard";
import VideoTape from "./VideoTape";
import song from "./assets/audio/song.mp3";

const VOLUME = 0.6; 
const START_ON_FIRST_TAP = true;

function App() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [needsTap, setNeedsTap] = useState(false); // autoplay was blocked

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    let fade;

    // fade the volume up so the music doesn't start with a jolt
    const fadeIn = () => {
      clearInterval(fade);
      audio.volume = 0;
      fade = setInterval(() => {
        audio.volume = Math.min(VOLUME, audio.volume + VOLUME / 30);
        if (audio.volume >= VOLUME) clearInterval(fade);
      }, 50);
    };
    const onPlay = () => {
      setPlaying(true);
      setNeedsTap(false);
      fadeIn();
    };
    const onPause = () => setPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    // try to start straight away; browsers usually refuse until the visitor has tapped something
    audio.play().catch(() => setNeedsTap(true));

    // otherwise the first tap, click or key press starts it (the music button handles its own click)
    const events = ["pointerdown", "keydown"];
    const stopListening = () =>
      events.forEach((e) => window.removeEventListener(e, onFirst));
    function onFirst(e) {
      stopListening();
      if (
        e.target instanceof Element &&
        e.target.closest("[data-music-button]")
      )
        return;
      if (START_ON_FIRST_TAP) audio.play().catch(() => {});
    }
    events.forEach((e) => window.addEventListener(e, onFirst));

    return () => {
      clearInterval(fade);
      stopListening();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => setNeedsTap(true));
    else audio.pause();
  }, []);

  return (
    <div>
      <audio ref={audioRef} src={song} loop preload="auto" />
      <Hero music={{ playing, needsTap, onToggle: toggleMusic }} />
      <Postcard />
      <Polaroid />
      <VideoTape />
      <Letter />
      <Playlist />
      <Footer />
    </div>
  );
}

export default App;
