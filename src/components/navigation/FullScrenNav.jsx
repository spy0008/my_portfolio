import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useContext, useRef } from "react";
import { NavbarContext } from "../../context/NavContext";
import { Link } from "react-router-dom";

const FullScreenNav = () => {
  const fullNavLinksRef = useRef(null);
  const fullscreennRef = useRef(null);

  const [navOpen, setNavOpen] = useContext(NavbarContext);

  function gsapAnimation() {
    const tl = gsap.timeline();

    tl.to("#fullscreennav", {
      display: "block",
    });
    tl.to(".stairing", {
      height: "100%",
      stagger: {
        amount: 0.22,
      },
    });

    tl.to(".link", {
      rotateX: 0,
      opacity: 1,
      stagger: {
        amount: 0.2,
      },
    });

    tl.to(".navLink", {
      opacity: 1,
    });
  }

  function gsapAnimationReverse() {
    const tl = gsap.timeline();

    tl.to(".link", {
      rotateX: 90,
      opacity: 0,
      stagger: {
        amount: 0.2,
      },
    });
    tl.to(".stairing", {
      height: 0,
      stagger: {
        amount: -0.22,
      },
    });

    tl.to(".navLink", {
      opacity: 0,
    });

    tl.to("#fullscreennav", {
      display: "none",
    });
  }

  useGSAP(
    function () {
      if (navOpen) {
        gsapAnimation();
      } else {
        gsapAnimationReverse();
      }
    },
    [navOpen]
  );

  return (
    <div
      ref={fullscreennRef}
      id="fullscreennav"
      className="h-screen hidden z-50 overflow-hidden w-full text-white absolute"
    >
      <div className="h-screen w-screen fixed">
        <div className="h-full flex w-full">
          <div className="stairing h-full w-1/5 bg-black"> </div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div ref={fullNavLinksRef} className="relative">
        <div className="navLink flex p-2 w-full justify-between items-start">
          <div className="p-3">
            <div className="lg:w-36 w-18">
              <img className="w-full" src="./src/assets/text.svg" alt="" />
            </div>
          </div>
          <div
            onClick={() => {
              setNavOpen(false);
            }}
            className="lg:h-32 h-16 select-none relative lg:w-32 w-16 cursor-pointer
        "
          >
            <div className="lg:h-44 h-22 -rotate-45 origin-top absolute w-px bg-orange-500 transition-colors"></div>
            <div className="lg:h-44 h-22 right-0 rotate-45 origin-top absolute w-px bg-orange-500 transition-colors"></div>
          </div>
        </div>
        <div className="lg:py-20 py-50">
          <Link
            onClick={() => {
              setNavOpen(false);
            }}
            to="/projects"
          >
            <div className="link cursor-pointer origin-top relative border-y border-gray-400">
              <h1 className="font-[myFont] text-center leading-none font-semibold text-5xl lg:text-[8.5vw] uppercase">
                Projects
              </h1>
              <div className="absolute moveLink text-black bg-orange-500 top-0 flex ">
                <div className="move-x gap-3 flex items-center">
                  <h2 className="font-[myFont] mx-2 whitespace-nowrap text-center leading-none font-semibold text-5xl  lg:text-[8.5vw] uppercase">
                    SEE MY WORk
                  </h2>
                  <img
                    className="h-[9vw] lg:h-[6vw]  shrink-0 rounded-full object-cover w-[17vw]"
                    src="./src/assets/images/project1.jpg"
                    alt="image"
                  />
                  <h2 className="font-[myFont] mx-2 whitespace-nowrap text-center leading-none font-semibold text-5xl lg:text-[8.5vw] uppercase">
                    SEE MY WORk
                  </h2>
                  <img
                    className="h-[9vw] lg:h-[6vw]  shrink-0 rounded-full object-cover w-[17vw]"
                    src="./src/assets/images/project4.jpg"
                    alt="image"
                  />
                </div>
                <div className="move-x  gap-3 flex items-center">
                  <h2 className="font-[myFont]  whitespace-nowrap text-center leading-none font-semibold text-5xl lg:text-[8.5vw] uppercase">
                    SEE MY WORk
                  </h2>
                  <img
                    className="h-[9vw] lg:h-[6vw] shrink-0 rounded-full object-cover w-[17vw]"
                    src="./src/assets/images/project2.jpg"
                    alt="image"
                  />
                  <h2 className="font-[myFont]  whitespace-nowrap text-center leading-none font-semibold text-5xl lg:text-[8.5vw] uppercase">
                    SEE MY WORk
                  </h2>
                  <img
                    className="h-[9vw] lg:h-[6vw]  shrink-0 rounded-full object-cover w-[17vw]"
                    src="./src/assets/images/project3.jpg"
                    alt="image"
                  />
                </div>
              </div>
            </div>
          </Link>

          <Link
            onClick={() => {
              setNavOpen(false);
            }}
            to="/about"
          >
            <div className="link cursor-pointer origin-top relative border-y border-gray-400">
              <h1 className="font-[myFont] text-center leading-none font-semibold  text-5xl lg:text-[8.5vw] uppercase">
                About
              </h1>
              <div className="absolute moveLink text-black bg-orange-500 top-0 flex ">
                <div className="move-x gap-3 flex items-center">
                  <h2 className="font-[myFont] mx-2 whitespace-nowrap text-center leading-none font-semibold text-5xl lg:text-[8.5vw] uppercase">
                    know me
                  </h2>
                  <img
                    className="h-[9vw] lg:h-[6vw]  shrink-0 rounded-full object-cover w-[17vw]"
                    src="./src/assets/images/project2.jpg"
                    alt="image"
                  />
                  <h2 className="font-[myFont] mx-2 whitespace-nowrap text-center leading-none font-semibold text-5xl lg:text-[8.5vw] uppercase">
                    know me
                  </h2>
                  <img
                    className="h-[9vw] lg:h-[6vw]  shrink-0 rounded-full object-cover w-[17vw]"
                    src="./src/assets/images/project5.jpg"
                    alt="image"
                  />
                </div>
                <div className="move-x  gap-3 flex items-center">
                  <h2 className="font-[myFont]  whitespace-nowrap text-center leading-none font-semibold text-5xl lg:text-[8.5vw] uppercase">
                    know me
                  </h2>
                  <img
                    className="h-[9vw] lg:h-[6vw] shrink-0 rounded-full object-cover w-[17vw]"
                    src="./src/assets/images/project3.jpg"
                    alt="image"
                  />
                  <h2 className="font-[myFont]  whitespace-nowrap text-center leading-none font-semibold text-5xl lg:text-[8.5vw] uppercase">
                    know me
                  </h2>
                  <img
                    className="h-[9vw] lg:h-[6vw]  shrink-0 rounded-full object-cover w-[17vw]"
                    src="./src/assets/images/project8.jpg"
                    alt="image"
                  />
                </div>
              </div>
            </div>
          </Link>

          <Link
            onClick={() => {
              setNavOpen(false);
            }}
            to="/contect"
          >
            <div className="link cursor-pointer origin-top relative border-y border-gray-400">
              <h1 className="font-[myFont] text-center leading-none font-semibold  text-5xl lg:text-[8.5vw] uppercase">
                Contect
              </h1>
              <div className="absolute moveLink text-black bg-orange-500 top-0 flex ">
                <div className="move-x gap-3 flex items-center">
                  <h2 className="font-[myFont] mx-2 whitespace-nowrap text-center leading-none font-semibold text-5xl lg:text-[8.5vw] uppercase">
                    say hey!
                  </h2>
                  <img
                    className="h-[9vw] lg:h-[6vw]  shrink-0 rounded-full object-cover w-[17vw]"
                    src="./src/assets/images/project7.png"
                    alt="image"
                  />
                  <h2 className="font-[myFont] mx-2 whitespace-nowrap text-center leading-none font-semibold text-[8.5vw] uppercase">
                    say hey!
                  </h2>
                  <img
                    className="h-[9vw] lg:h-[6vw]  shrink-0 rounded-full object-cover w-[17vw]"
                    src="./src/assets/images/project1.jpg"
                    alt="image"
                  />
                </div>
                <div className="move-x  gap-3 flex items-center">
                  <h2 className="font-[myFont]  whitespace-nowrap text-center leading-none font-semibold text-[8.5vw] uppercase">
                    say hey!
                  </h2>
                  <img
                    className="h-[9vw] lg:h-[6vw] shrink-0 rounded-full object-cover w-[17vw]"
                    src="./src/assets/images/project3.jpg"
                    alt="image"
                  />
                  <h2 className="font-[myFont]  whitespace-nowrap text-center leading-none font-semibold text-[8.5vw] uppercase">
                    say hey!
                  </h2>
                  <img
                    className="h-[9vw] lg:h-[6vw]  shrink-0 rounded-full object-cover w-[17vw]"
                    src="./src/assets/images/project4.jpg"
                    alt="image"
                  />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FullScreenNav;
