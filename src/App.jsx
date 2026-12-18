import "./App.css";
import Footer from "./Footer";
import Hero from "./Hero";
import Playlist from "./Playlist";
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
      <Polaroid />
      <VideoTape />
      <Playlist />
      <Footer />
    </div>
  );
}

export default App;
