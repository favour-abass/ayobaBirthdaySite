import React from "react";
import photoBg from "./assets/images/photo-bg.jpg";
import children from "./assets/images/children.jpeg";
import postcardImg from "./assets/images/msg-card.jpg";
function Postcard() {
  return (
    <div className="grid grid-cols-1 gap-y-7 py-3">
      <div className="relative w-full max-w-md mx-auto ">
        <img
          className="w-lg"
          loading="eager"
          src={photoBg}
          alt="childhood image of the couple"
        />
        <img
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/5"
          loading="eager"
          src={children}
          alt="background image"
        />
      </div>
      <div className="relative w-full max-w-md mx-auto">
        <img className="" loading="eager" src={postcardImg} alt="postcard" />
        <p className="absolute left-[25%] bottom-[65%] translate-x-4 w-2/5 translate-y-28 primaryAccent-text text-4xl">
          always find time for the things that make you feel happy to be alive
        </p>
      </div>
    </div>
  );
}

export default Postcard;
