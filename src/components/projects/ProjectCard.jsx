import { Link } from "react-router-dom";

const ProjectCard = ({ row }) => {
  return (
    <>
      <div className="group w-full lg:w-1/2 relative h-full hover:rounded-[30px] overflow-hidden transition-all duration-200">
        <img
          className="h-full group-hover:scale-105 transition-all duration-200 w-full object-cover"
          src={row.left.image}
          alt="image"
        />
        <Link
          to={row.left.link}
          target="_blank"
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute flex items-center justify-center top-0 w-full h-full left-0 bg-black/40"
        >
          <h2 className="uppercase px-5 font-semibold text-white text-4xl font-[myFont] border-2 rounded-full">
            view project
          </h2>
        </Link>
      </div>

      <div className="group w-full lg:w-1/2 relative h-full hover:rounded-[30px] overflow-hidden transition-all duration-200">
        <img
          className="h-full group-hover:scale-105 transition-all duration-200 w-full object-cover"
          src={row.right.image}
          alt="image"
        />
        <Link
          to={row.right.link}
          target="_blank"
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute flex items-center justify-center top-0 w-full h-full left-0 bg-black/40"
        >
          <h2 className="uppercase px-5 font-semibold text-white text-4xl font-[myFont] border-2 rounded-full">
            view project
          </h2>
        </Link>
      </div>
    </>
  );
};

export default ProjectCard;
