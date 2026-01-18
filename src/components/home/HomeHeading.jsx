import Video from "./Video";

const HomeHeading = () => {
  return (
    <div className="font-[myFont] pt-80  lg:pt-5 text-start text-white font-semibold">
      <div className="text-[12vw] lg:text-[10vw] flex justify-center items-center  uppercase leading-10 lg:leading-[8vw]">
        Hey, I'm{" "}
      </div>
      <div className="text-[12vw] lg:text-[9.5vw]  flex justify-center items-center uppercase leading-10 lg:leading-[8vw]">
        <span className="text-orange-500">Naman</span>,
        <div className="h-[7vw] w-[18vw] rounded-full overflow-hidden object-cover mr-2">
          <Video />
        </div>
        {"  "}A
      </div>
      <div className="text-[9.5vw] flex justify-center items-center  uppercase leading-[8vw]">
        Web Developer.
      </div>
    </div>
  );
};

export default HomeHeading;
