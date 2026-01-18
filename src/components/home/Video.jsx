import React from "react";

const Video = () => {
  return (
    <div className="h-full w-fulls">
      <video
        className="h-full w-full object-cover"
        autoPlay
        loop
        muted
        src="./src/assets/myHero.mp4"
      ></video>
    </div>
  );
};

export default Video;
