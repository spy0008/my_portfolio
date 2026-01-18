import { useGSAP } from "@gsap/react";
import ProjectCard from "../components/projects/ProjectCard";
import { projects } from "../constant/ProjectConts";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import Footer from "../components/common/Footer";

const Projects = () => {
  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    gsap.to(".hero", {
      height: "480px",
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".parentDiv",
        start: "top 63%",
        end: "+=2000",
        scrub: true,
      },
    });
  });

  return (
    <>
      <div className="p-2">
        <div className="pt-[42vh]">
          <h2 className="relative font-serif font-semibold text-7xl lg:text-[9vw] uppercase">
            Projects
            <span className="absolute top-[1.8vw] lg:top-[1vw] text-3xl  font-semibold font-serif">
              {projects.length * 2}
            </span>
          </h2>
        </div>

        <div className="lg:-mt-2 parentDiv">
          {projects.map(function (row, index) {
            return (
              <div
                key={index}
                className="hero w-full h-[100px] lg:h-[185px] mb-2 flex flex-col lg:flex-row gap-2 overflow-hidden"
              >
                <ProjectCard key={index} row={row} />
              </div>
            );
          })}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Projects;
