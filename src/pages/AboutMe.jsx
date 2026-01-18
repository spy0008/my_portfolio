import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import Footer from "../components/common/Footer";

const skills = [
  {
    name: "React",
    logo: "https://cdn.simpleicons.org/react/61DAFB",
    color: "#61DAFB",
  },
  {
    name: "Node.js",
    logo: "https://cdn.simpleicons.org/nodedotjs/339933",
    color: "#339933",
  },
  {
    name: "MongoDB",
    logo: "https://cdn.simpleicons.org/mongodb/47A248",
    color: "#47A248",
  },
  {
    name: "Express",
    logo: "https://cdn.simpleicons.org/express/000000",
    color: "#000000",
  },
  {
    name: "GSAP",
    logo: "https://cdn.simpleicons.org/greensock/88CE02",
    color: "#88CE02",
  },
  {
    name: "Framer Motion",
    logo: "https://cdn.simpleicons.org/framer/FF0055",
    color: "#FF0055",
  },
  {
    name: "Next.js",
    logo: "https://cdn.simpleicons.org/nextdotjs/000000",
    color: "#000000",
  },
  {
    name: "TypeScript",
    logo: "https://cdn.simpleicons.org/typescript/3178C6",
    color: "#3178C6",
  },
  {
    name: "Tailwind",
    logo: "https://cdn.simpleicons.org/tailwindcss/06B6D4",
    color: "#06B6D4",
  },
  {
    name: "JavaScript",
    logo: "https://cdn.simpleicons.org/javascript/F7DF1E",
    color: "#F7DF1E",
  },
];

const AboutMe = () => {
  gsap.registerPlugin(ScrollTrigger);

  const imageDivRef = useRef(null);
  const skillItemsRef = useRef([]);
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.matchMedia({
      "(min-width: 1024px)": () => {
        gsap.to(imageDivRef.current, {
          scrollTrigger: {
            trigger: imageDivRef.current,
            start: "top 4vw",
            end: "top -185%",
            pin: true,
            pinSpacing: true,
            pinReparent: true,
            pinType: "transform",
            scrub: 2.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      },

      "(max-width: 1023px)": () => {
        ScrollTrigger.getAll().forEach((st) => st.kill());
      },
    });

    skillItemsRef.current.forEach((item) => {
      if (item) {
        gsap.fromTo(
          item,
          { opacity: 0, y: 100, scale: 0.8 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              end: "top 50%",
              scrub: 1,
            },
          },
        );
      }
    });
  });

  return (
    <div className="parent">
      <div id="page1" className="py-1 ">
        <div
          ref={imageDivRef}
          className="absolute overflow-hidden lg:h-[20vw] h-[30vw] lg:rounded-3xl rounded-xl lg:w-[15vw] w-[25vw] top-[20vw] lg:top-[8vw] lg:left-[31vw] left-[30vw]"
        >
          <img
            className="h-full object-cover w-full"
            src="./src/assets/images/image3.webp"
            alt=""
          />
        </div>
        <div className="relative font-semibold font-serif">
          <div className="lg:mt-[50vh] mt-[30vh]">
            <h1 className="text-[20vw] text-center uppercase leading-[20vw]">
              About Me
              <br />& Skils
            </h1>
          </div>
          <div className="lg:pl-[40%] lg:mt-20 mt-4 p-3">
            <p className="lg:text-4xl text-xl leading-tight">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;I&apos;m
              Naman, a passionate web developer from India crafting modern web
              experiences with MERN stack and Next.js. From building responsive
              UIs to deploying scalable web apps, I thrive on turning ideas into
              clean, performant code. Driven to become an exceptional developer,
              I&apos;m always learning, debugging, and shipping projects that
              make an impact.
            </p>
          </div>
        </div>
      </div>

      <div id="page2" className="py-26 px-4 lg:px-20">
        <h2 className="text-[10vw] lg:text-[6vw] font-semibold font-serif text-center uppercase mb-12">
          Tech Stack
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-10">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              ref={(el) => (skillItemsRef.current[index] = el)}
              className="group"
            >
              <div
                className="relative w-full aspect-square rounded-3xl flex flex-col items-center justify-center gap-4 border-2 border-current/20 backdrop-blur-sm transition-all duration-500 group-hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${skill.color}15, ${skill.color}05)`,
                  boxShadow: `0 20px 60px ${skill.color}20`,
                }}
              >
                <img
                  src={skill.logo}
                  alt={skill.name}
                  className="w-[12vw] h-[12vw] lg:w-[5vw] lg:h-[5vw] object-contain filter drop-shadow-lg"
                />

                <span
                  className="text-[4vw] lg:text-[1.2vw] font-semibold font-[MyFont] uppercase tracking-wider"
                  style={{ color: skill.color }}
                >
                  {skill.name}
                </span>
                <div
                  className="absolute bottom-4 w-[60%] h-1 rounded-full opacity-50"
                  style={{ background: skill.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AboutMe;
