import React from "react";
import { Link } from "react-router-dom";

const HomeBottom = () => {
  const d = new Date();

  const date = d.toLocaleString("en-IN", {
    month: "short",
    day: "numeric",
  });

  const time = d.toLocaleString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <div className="font-[myFont] flex justify-around items-center text-white mb-1 font-bold gap-2">
      <Link to="/projects" className="text-[6vw] sm:text-[6.2vw] md:text-[6.5vw] hover:text-orange-500 transition-all duration-300 hover:border-orange-500 uppercase border-5 border-white rounded-full px-8 ">
        Projects
      </Link>
      <div className="text-center hidden sm:block hover:text-orange-500 transition-all duration-300">
        <div>{date}</div>
        <div>{time}</div>
      </div>
      <Link to="/about" className="text-[6vw] sm:text-[6.2vw] md:text-[6.5vw] hover:text-orange-500 transition-all duration-300 hover:border-orange-500 uppercase border-5 border-white rounded-full px-8 ">
        About Me
      </Link>
    </div>
  );
};

export default HomeBottom;
