import React from "react";
import frame from "./assets/images/white-frame.png";
import lace from "./assets/images/white-lace.png";
import couple from "./assets/images/framed-img.jpeg";

const Wishes = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 overflow-x-clip">
      {/* heart-shaped clip used to trim the photo (invisible, takes no space) */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="wishes-heart" clipPathUnits="objectBoundingBox">
            <path
              transform="translate(0.04 0.04) scale(0.92)"
              d="M0.5,0.95 C0.5,0.95 0.04,0.64 0.04,0.32
                 C0.04,0.14 0.17,0.04 0.3,0.04
                 C0.4,0.04 0.47,0.1 0.5,0.19
                 C0.53,0.1 0.6,0.04 0.7,0.04
                 C0.83,0.04 0.96,0.14 0.96,0.32
                 C0.96,0.64 0.5,0.95 0.5,0.95 Z"
            />
          </clipPath>
        </defs>
      </svg>

      <div className="hidden md:block md:col-span-8 px-5">
        <h1 className="secondary-text text-7xl text-center">Birthday wishes</h1>
        <p className="secondary-text text-2xl">
          1. Wishing you a fantastic birthday! <br /> 2. Wishing you the best{" "}
          <br /> 3.'' Wishing you a day filled with love, laughter, and joy. <br /> 4. Wishing you a year filled with happiness and success. <br /> 5. Wishing you a birthday that's as special as you are. <br /> 6. Wishing you a day filled with love, laughter, and joy. <br /> 7. Wishing you a year filled with happiness and success. 
        </p>
      </div>

      <div className="md:col-span-4 px-4 py-6">
        {/* one box that all three layers share. w-3/4 is the "size" knob */}
        <div className="relative mx-auto w-4/5 md:w-3/4">
          <img
            src={frame}
            alt="white frame"
            className="relative z-30 block w-full"
          />

          <img
            src={lace}
            alt="white lace frame"
            className="absolute left-0 top-0 z-20 w-full"
            style={{
              transform: "perspective(600px) rotateX(20deg)",
              transformOrigin: "center top",
            }}
          />

          <img
            src={couple}
            alt="framed couple"
            className="absolute inset-0 z-10 h-full w-full object-cover object-[50%_20%]"
            style={{ clipPath: "url(#wishes-heart)" }}
          />
        </div>
      </div>
    </div>
  );
};

export default Wishes;
