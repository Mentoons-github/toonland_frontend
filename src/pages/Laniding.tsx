import { Link } from "react-router-dom";

const Laniding = () => {
  return (
    <div className=" relative">
      <img src="Home/bg.jpg" alt="" className="w-full h-screen" />

      <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-10">
        <div className="relative">
          <img src="Home/Button.png" alt="" className="w-56 " />

          <Link
            to="/home"
            className="absolute inset-0 flex items-center justify-center top-12 text-[#421E26] cursor-pointer tracking-tight font-bold text-3xl animate-pulse"
          >
            Take a Tour
          </Link>
        </div>
      </div>
      
    </div>
  );
};

export default Laniding;
