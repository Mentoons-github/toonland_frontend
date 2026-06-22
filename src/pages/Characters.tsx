import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import "../css/Character.css";
import FavouriteCharacterModal from "../components/Modals/FavouriteCharacterModal";

const Characters = () => {
  const [showFavouriteModal, setShowFavouriteModal] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="w-full min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url('/Home/jungle.jpeg')",
        backgroundSize: "100% 100%",
      }}
    >
      <BackButton />

      <div className=" w-full z-10">
        <div className="flex justify-center">
          <img
            src="/Logo/logo.png"
            alt=""
            className="w-72"
            onClick={() => navigate("/")}
          />
        </div>

        <div className="mt-5 space-y-10">
          <div className="flex justify-center gap-16 ">
            <div className="relative flex flex-col items-center justify-center">
              <img
                src="/characters/character cards-09.png"
                alt=""
                className="w-72"
              />
              <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
                <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                  Inter Personal Intelligence
                </p>
              </div>
            </div>

            <div className="relative flex flex-col items-center justify-center">
              <img
                src="/characters/character cards-10.png"
                alt=""
                className="w-72"
              />
              <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
                <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                  Naturalistic Intelligence
                </p>
              </div>
            </div>
            <div className="relative flex flex-col items-center justify-center">
              <img
                src="/characters/character cards-11.png"
                alt=""
                className="w-72"
              />
              <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
                <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                  Musical Intelligence
                </p>
              </div>
            </div>

            <div className="relative flex flex-col items-center justify-center">
              <img
                src="/characters/character cards-12.png"
                alt=""
                className="w-72"
              />
              <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
                <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                  Linguistic Intelligence
                </p>
              </div>
            </div>
          </div>
          <div className="flex justify-center items-center gap-14">
            <div className="relative flex flex-col items-center justify-center">
              <img
                src="/characters/character cards-13.png"
                alt=""
                className="w-72"
              />
              <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
                <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                  Logical Intelligence
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="title text-5xl text-center font-bold text-[#ED1E54]">
                Meet Our <br />
                <span className="subtitle text-[#FEBF11]">Characters</span>
              </h2>
              {/* <div className="bg-white p-4 rounded-[30px] border-4 border-[#421E26] shadow-xl">
                <video
                  src="/characters/video.mp4"
                  controls
                  autoPlay
                  muted
                  loop
                  className="w-[500px] rounded-[20px]"
                ></video>
              </div> */}
            </div>

            <div className="relative flex flex-col items-center justify-center">
              <img
                src="/characters/character cards-14.png"
                alt=""
                className="w-72"
              />
              <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
                <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                  Intra Personal Intelligence
                </p>
              </div>
            </div>
          </div>
          <div className="flex justify-center items-center gap-28">
            <div className="relative flex flex-col items-center justify-center">
              <img
                src="/characters/character cards-15.png"
                alt=""
                className="w-72"
              />
              <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
                <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                  Spatial Intelligence
                </p>
              </div>
            </div>

            <div className="relative flex flex-col items-center justify-center">
              <img
                src="/characters/character cards-16.png"
                alt=""
                className="w-72"
              />
              <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
                <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                  Existential Intelligence
                </p>
              </div>
            </div>

            <div className="relative flex flex-col items-center justify-center">
              <img
                src="/characters/character cards-17.png"
                alt=""
                className="w-72"
              />
              <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
                <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                  Body Kinesthetic Intelligence
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 flex justify-center gap-12 pb-16">
          {/* Favourite Character */}
          <div
            onClick={() => setShowFavouriteModal(true)}
            className="cursor-pointer bg-[#FFF5A5] border-[5px] border-[#E22754] rounded-[35px] px-10 py-6 shadow-[8px_8px_0px_#D4A017] hover:scale-105 hover:rotate-2 transition"
          >
            <div className="flex flex-col items-center">
              <img src="/common/star.png" className="w-20" alt="" />

              <h2 className="text-3xl font-bold text-[#E22754] mt-2">
                My Favourite
              </h2>

              <p className="text-xl font-semibold text-[#7A4B00]">
                Pick Your Hero!
              </p>
            </div>
          </div>

          {/* Toonland Blog */}

          <div
            onClick={() => navigate("/blogs")}
            className="cursor-pointer bg-[#A8F3FF] border-[5px] border-[#0088CC] rounded-[35px] px-10 py-6 shadow-[8px_8px_0px_#3AB9E6] hover:scale-105 transition"
          >
            <div className="flex flex-col items-center">
              <img src="/common/book.png" className="w-20" alt="" />

              <h2 className="text-3xl font-bold text-[#0088CC]">
                Toonland Blog
              </h2>

              <p className="text-xl font-semibold text-[#004D73]">
                Fun And Interactions!
              </p>
            </div>
          </div>

          <div
            onClick={() => navigate("/stories")}
            className="cursor-pointer bg-[#FFD6F5] border-[5px] border-[#B63FA8] rounded-[35px] px-10 py-6 shadow-[8px_8px_0px_#E88FDD] hover:scale-105 hover:-rotate-2 transition-all duration-300"
          >
            <div className="flex flex-col items-center">
              <img
                src="/common/story_book.png"
                className="w-20 hover:rotate-6 transition-all duration-300"
                alt=""
              />

              <h2 className="text-3xl font-bold text-[#B63FA8] mt-2">
                Toonland Stories
              </h2>

              <p className="text-xl font-semibold text-[#7B2C74]">
                Magical Tales & Adventures!
              </p>
            </div>
          </div>
        </div>
      </div>
      {showFavouriteModal && (
        <FavouriteCharacterModal onClose={() => setShowFavouriteModal(false)} />
      )}
    </div>
  );
};

export default Characters;
