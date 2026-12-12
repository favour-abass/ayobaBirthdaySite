import "./App.css";
import Hero from "./Hero";
import Postcard from "./postcard";

function App() {
  return (
    <div>
      <audio id="song" loop preload="auto" playsInline>
        <source src="images/song.mpeg" type="audio/mpeg" />
      </audio>
      <Hero />
      <Postcard />
    </div>
  );
}

export default App;
