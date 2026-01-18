import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useLocation } from "react-router-dom";

const Transition = ({ children }) => {
  const TransitionRef = useRef(null);
  const pageRef = useRef(null);
  const location = useLocation();

  useGSAP(
    function () {
      const tl = gsap.timeline();

      tl.to(TransitionRef.current, {
        display: "block",
      });

      tl.from(".stair", {
        height: 1,
        stagger: {
          amount: 0.22,
        },
      });

      tl.to(".stair", {
        y: "100%",
        stagger: {
          amount: 0.22,
        },
      });

      tl.to(TransitionRef.current, {
        display: "none",
      });

      tl.to(".stair", {
        y: "0%",
      });

      gsap.from(pageRef.current, {
        opacity: 0,
        delay: 1.3,
        scale: 1.2,
      });
    },
    [location.pathname]
  );
  return (
    <div>
      <div ref={TransitionRef} className="h-screen top-0 w-full fixed z-20">
        <div className="h-full flex w-full">
          <div className="stair h-full w-1/5 bg-black"> </div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div ref={pageRef}>{children}</div>
    </div>
  );
};

export default Transition;
