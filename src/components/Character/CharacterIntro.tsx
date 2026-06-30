const CharacterIntro = ({
  handleTakeQuiz,
}: {
  handleTakeQuiz: (characterId: string) => void;
}) => {

  return (
    <div>
      <div className="mt-5 space-y-10 hidden lg:block">
        <div className="flex justify-center gap-16 ">
          <div className=" flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-09.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae15")}
                className="absolute bottom-5 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-2 px-3 text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[6px_6px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                Inter Personal Intelligence
              </p>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-10.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae18")}
                className="absolute bottom-5 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-2 px-3 text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[6px_6px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                Naturalistic Intelligence
              </p>
            </div>
          </div>
          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-11.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae18")}
                className="absolute bottom-5 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-2 px-3 text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[6px_6px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                Musical Intelligence
              </p>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-12.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae1b")}
                className="absolute bottom-5 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-2 px-3 text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[6px_6px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                Linguistic Intelligence
              </p>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center gap-14">
          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-13.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae1d")}
                className="absolute bottom-5 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-2 px-3 text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[6px_6px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                Logical Intelligence
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="title text-5xl text-center font-bold text-[#ED1E54] drop-shadow-[5px_5px_0_#421E26]">
              Meet Our <br />
              <span className="subtitle text-[#FEBF11] drop-shadow-[5px_5px_0_#421E26]">
                Characters
              </span>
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
            <div className="relative">
              <img
                src="/characters/character cards-14.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae16")}
                className="absolute bottom-5 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-2 px-3 text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[6px_6px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                Intra Personal Intelligence
              </p>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center gap-28">
          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-15.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae19")}
                className="absolute bottom-5 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-2 px-3 text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[6px_6px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                Spatial Intelligence
              </p>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-16.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae1a")}
                className="absolute bottom-5 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-2 px-3 text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[6px_6px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                Existential Intelligence
              </p>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-17.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae17")}
                className="absolute bottom-5 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-2 px-3 text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[6px_6px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-2 -mt-3 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-sm font-extrabold text-[#0088CC] text-center tracking-wide">
                Body Kinesthetic Intelligence
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5  block lg:hidden ">
        <div className="flex flex-col gap-3 ">
          <h2 className="title text-3xl md:text-6xl text-center font-bold text-[#ED1E54] drop-shadow-[5px_5px_0_#421E26]">
            Meet Our <br />
            <span className="subtitle text-[#FEBF11] drop-shadow-[5px_5px_0_#421E26]">
              Characters
            </span>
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

        <div className="grid grid-cols-2 md:grid-cols-3 space-x-4 ">
          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-09.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae15")}
                className="absolute bottom-2 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-1 md:py-2 px-2 md:px-3 text-xs md:text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[5px_5px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-1 md:py-2 -mt-1 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className=" font-extrabold text-[#0088CC] text-center tracking-wide text-xs md:text-sm leading-4">
                Inter Personal Intelligence
              </p>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-10.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae18")}
                className="absolute bottom-2 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-1 md:py-2 px-2 md:px-3 text-xs md:text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[5px_5px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-1 md:py-2 -mt-1 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className=" font-extrabold text-[#0088CC] text-center tracking-wide text-xs md:text-sm leading-4">
                Naturalistic Intelligence
              </p>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-11.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae18")}
                className="absolute bottom-2 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-1 md:py-2 px-2 md:px-3 text-xs md:text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[5px_5px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-1 md:py-2 -mt-1 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-xs md:text-sm leading-4 font-extrabold text-[#0088CC] text-center tracking-wide">
                Musical Intelligence
              </p>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-12.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae1b")}
                className="absolute bottom-2 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-1 md:py-2 px-2 md:px-3 text-xs md:text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[5px_5px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-1 md:py-2 -mt-1 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-xs md:text-sm leading-4 font-extrabold text-[#0088CC] text-center tracking-wide">
                Linguistic Intelligence
              </p>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-13.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae1d")}
                className="absolute bottom-2 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-1 md:py-2 px-2 md:px-3 text-xs md:text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[5px_5px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-1 md:py-2 -mt-1 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-xs md:text-sm leading-4 font-extrabold text-[#0088CC] text-center tracking-wide">
                Logical Intelligence
              </p>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-14.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae16")}
                className="absolute bottom-2 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-1 md:py-2 px-2 md:px-3 text-xs md:text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[5px_5px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-1 md:py-2 -mt-1 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-xs md:text-sm leading-4 font-extrabold text-[#0088CC] text-center tracking-wide">
                Intra Personal Intelligence
              </p>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-15.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae19")}
                className="absolute bottom-2 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-1 md:py-2 px-2 md:px-3 text-xs md:text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[5px_5px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-1 md:py-2 -mt-1 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-xs md:text-sm leading-4 font-extrabold text-[#0088CC] text-center tracking-wide">
                Spatial Intelligence
              </p>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-16.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae1a")}
                className="absolute bottom-2 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-1 md:py-2 px-2 md:px-3 text-xs md:text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[5px_5px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-1 md:py-2 -mt-1 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-xs md:text-sm leading-4 font-extrabold text-[#0088CC] text-center tracking-wide">
                Existential Intelligence
              </p>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="/characters/character cards-17.png"
                alt=""
                className="w-72"
              />
              <button
                onClick={() => handleTakeQuiz("6a3bb4b9d1b8b2c1bd60ae17")}
                className="absolute bottom-2 right-1/2 translate-x-1/2 bg-[#FEBF11] rounded-xl py-1 md:py-2 px-2 md:px-3 text-xs md:text-sm font-bold hover:scale-105 transition-transform duration-150 border-[3px] border-[#421E26] shadow-[5px_5px_0px_#421E26]"
              >
                Take Quiz{" "}
              </button>
            </div>
            <div className="animate-swing bg-white border-[4px] border-[#3AB9E6] rounded-full px-5 py-1 md:py-2 -mt-1 shadow-[0_6px_0_#A7E6FF] origin-top">
              <p className="text-xs md:text-sm leading-4 font-extrabold text-[#0088CC] text-center tracking-wide">
                Body Kinesthetic Intelligence
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterIntro;
