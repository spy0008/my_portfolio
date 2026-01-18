import { Link, useLocation } from "react-router-dom";

const Footer = () => {
  const path = useLocation();

  return (
    <footer className="font-serif font-semibold flex flex-col lg:flex-row items-start p-2 justify-between bg-black h-30 lg:h-25 w-full">
      <div className="flex ml-12 lg:ml-0 lg:flex-row items-center gap-3 lg:gap-2">
        <Link to="https://github.com/spy0008" target="_blank">
          <h4 className="text-white border-2 px-5 hover:text-orange-500 rounded-4xl lg:text-7xl">
            GH
          </h4>
        </Link>
        <Link to="https://www.instagram.com/namanjr11/" target="_blank">
          <h4 className="text-white border-2 px-5 hover:text-orange-500 rounded-4xl lg:text-7xl">
            IG
          </h4>
        </Link>
        <Link to="https://x.com/namanje8_52228" target="_blank">
          <h4 className="text-white border-2 px-5 hover:text-orange-500 rounded-4xl lg:text-7xl">
            X
          </h4>
        </Link>
        <Link to="https://www.linkedin.com/in/naman-sompura-395567312/" target="_blank">
          <h4 className="text-white border-2 px-5 hover:text-orange-500 rounded-4xl lg:text-7xl">
            IN
          </h4>
        </Link>
      </div>
      <div>
        <Link to={path.pathname === "/contect" ? "/" : "/contect"}>
          <h4 className="text-white border-2 px-5 hover:text-orange-500 rounded-4xl text-2xl ml-30 lg:ml-0 lg:text-7xl">
            {path.pathname === "/contect" ? "Home ❤︎" : "Contect ❤︎"}
          </h4>
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
