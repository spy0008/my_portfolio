import React, { useContext, useRef } from "react";
import { NavbarContext } from "../../context/NavContext";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const navRef = useRef(null);
  const [navOpen, setNavOpen] = useContext(NavbarContext);

  const path = useLocation();

  return (
    <div className="flex fixed top-0 w-full items-start z-9 justify-between">
      <div className="p-2">
        <div className="lg:w-36 w-18">
          {path.pathname === "/projects" || path.pathname === "/about"  ? (
            <Link to="/">
              <img className="w-full" src="./src/assets/images/textBlack.svg" alt="image" />
            </Link>
          ) : (
            <Link to="/">
              <img className="w-full" src="./src/assets/text.svg" alt="image" />
            </Link>
          )}
        </div>
      </div>

      <div
        onMouseEnter={() => {
          navRef.current.style.height = "100%";
        }}
        onMouseLeave={() => {
          navRef.current.style.height = "0%";
        }}
        className="lg:h-10 h-8 bg-black relative w-35 lg:w-[16.5vw]"
      >
        <div
          ref={navRef}
          className="bg-orange-500 transition-all ease-in duration-100 absolute top-0 w-full h-0"
        ></div>
        <div
          onClick={() => {
            setNavOpen(true);
          }}
          className="relative cursor-pointer select-none gap-1.5 px-6 justify-center h-full flex flex-col items-end "
        >
          <div className="bg-white w-[4vw] h-px"></div>
          <div className="bg-white w-[2vw] h-px"></div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
