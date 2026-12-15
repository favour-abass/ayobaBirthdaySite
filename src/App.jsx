import "./App.css";
import Hero from "./Hero";
import Polaroid from "./Polaroid";
import Postcard from "./Postcard";
import VideoTape from "./VideoTape";
import Wishes from "./Wishes";

function App() {
  return (
    <div>
      <audio id="song" loop preload="auto" playsInline>
        <source src="images/song.mpeg" type="audio/mpeg" />
      </audio>
      <Hero />
      <Postcard />
      <Wishes />
      <Polaroid />
      <VideoTape />
    </div>
  );
}

export default App;
