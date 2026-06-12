import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import LaughAnimation from "../animations/laugh.json";
import FifiAnimation from "../animations/Fifi.json";
import "../css/Home.css";
import * as LottieModule from "lottie-react";

const Lottie = (
  LottieModule as unknown as {
    default: { default: typeof LottieModule.default };
  }
).default.default;

const memes = [
  "/Memes/1.png",
  "/Memes/2.png",
  "/Memes/3.png",
  "/Memes/4.png",
  "/Memes/5.png",
  "/Memes/6.png",
  "/Memes/7.png",
  "/Memes/8.png",
];

const Home = () => {
  const navigate = useNavigate();
  const today = new Date().getDate();
  const memeOfTheDay = memes[(today - 1) % memes.length];
  const [openMeme, setOpenMeme] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [flipCard, setFlipCard] = useState(false);
  const LandItems = [
    { title: "Take a Tour", url: "tour" },
    { title: "Meet Our Characters", url: "characters" },
    { title: "Read Our Comics", url: "comics" },
    { title: "Listen Our Music", url: "music" },
    { title: "Take Our Quiz", url: "quiz" },
  ];

  // useEffect(() => {
  //   if (audioRef.current) {
  //     audioRef.current.play().catch(() => {});
  //   }
  // }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center px-10 pt-2 relative"
      style={{
        backgroundImage: "url('/Home/home_bg.png')",
        fontFamily: "Fredoka, sans-serif",
      }}
    >
      {/* <BackButton /> */}
      <div
        onClick={toggleMusic}
        className="absolute top-5 left-5 w-14 p-2 bg-white rounded-full cursor-pointer hover:scale-110 transition z-50"
      >
        <img
          src={isPlaying ? "/common/Pause.png" : "/common/Play.png"}
          alt=""
        />
      </div>
      <audio ref={audioRef} src="/common/theme_song.mp3" loop />

      <Lottie
        animationData={FifiAnimation}
        loop={true}
        className=" absolute top-36 left-56 w-60"
      />
      <img
        src="/characters/nala.png"
        className="absolute top-48 right-52 w-40 wobble z-10"
      />
      <img
        src="/characters/toto.png"
        className="absolute top-0 left-40 w-40 hover:scale-110 transition"
      />
      <img
        src="/characters/lulu.png"
        className="absolute bottom-2/3 right-10 w-40 hover:scale-110 transition"
      />
      <img
        src="/characters/stella bella.png"
        className="absolute top-52 left-10 w-40 hover:scale-110 transition z-10"
      />
      <img
        src="/characters/nubby.png"
        className="absolute bottom-40 left-20 w-40 hover:drop-shadow-[0_0_20px_#FFD93D] transition-all duration-300 "
      />
      <img
        src="/characters/tubby.png"
        className="absolute bottom-0 right-32 w-40 float delay-700 z-10"
      />
      <img
        src="/characters/kuma.png"
        className="absolute bottom-4 left-5 w-40 wobble"
      />
      <img
        src="/characters/rio.png"
        className="absolute bottom-5 right-5 w-40 hover:drop-shadow-[0_0_20px_#FFD93D] transition-all duration-300"
      />
      <div className="absolute top-2/5 right-5">
        <div className="flex  items-center ">
          <h2 className="text-center text-white font-bold">Toonland Memes</h2>
          <Lottie
            animationData={LaughAnimation}
            loop={true}
            className="w-8 h-8"
          />
        </div>

        <img
          src={memeOfTheDay}
          onClick={() => setOpenMeme(true)}
          className="w-40 rounded-3xl cursor-pointer border-4 border-[#421E26] shadow-[5px_5px_0px_#421E26] hover:scale-105 transition"
        />
      </div>

      <div className="absolute top-5 right-10 z-50">
        <div className="relative group ">
          {/* Hover Content */}
          <div className="absolute right-5 top-20 -translate-y-1/2 flex items-center  opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300 ">
            <div className="bg-[#FFF8D6] flex items-center justify-center w-44 h-60 mt-20 -mr-5 border-3 border-[#421E26] rounded -rotate-12 shadow-[5px_5px_0px_#421E26] z-10">
              <img
                src="/common/coloring_book.png"
                alt=""
                className="w-40 rounded"
              />
            </div>

            <div className="relative bg-[#FFF8D6] border-4 border-[#421E26] rounded-[25px] px-5 py-3 shadow-[5px_5px_0px_#421E26] whitespace-nowrap">
              <p className="text-[#E22754] font-bold text-lg leading-tight">
                📚 Login to unlock
                <br />
                FREE Coloring Books!
              </p>

              {/* <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-5 h-5 bg-[#FFF8D6] border-r-4 border-b-4 border-[#421E26] rotate-[-45deg]" /> */}
            </div>
          </div>

          {/* Info Icon */}
          <img
            src="/common/i1.png"
            alt="Info"
            className="w-15 h-15 rounded-full cursor-pointer hover:scale-110 transition-all duration-300"
          />
        </div>
      </div>
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-4">
          <h1 className="text-6xl font-bold text-[#ffde59] drop-shadow-[4px_4px_0px_#000]">
            Welcome To Toonland
          </h1>

          <p className="text-2xl text-[#E22754] font-bold">Land Of Stroies</p>
        </div>

        <div className="mb-6 space-y-6">
          <div className="flex justify-center gap-10">
            {LandItems.slice(0, 2).map((item, index) => (
              <button
                key={item.url}
                onClick={() => navigate(`/${item.url}`)}
                className={`
          ${index === 0 ? "bg-[#FFD93D]" : "bg-[#FF8FAB]"}
          hover:scale-110 transition-all duration-300 border-[5px] border-[#421E26] rounded-full px-10 py-5 text-2xl font-bold text-[#421E26] shadow-[8px_8px_0px_#421E26] hover:-translate-y-2
        `}
              >
                {item.title}
              </button>
            ))}
          </div>

          {/* Second Row */}
          <div className="flex justify-center gap-8 ">
            {LandItems.slice(2).map((item, index) => (
              <button
                key={item.url}
                onClick={() => navigate(`/${item.url}`)}
                className={`
            ${
              index === 0
                ? "bg-[#95E1D3]"
                : index === 1
                  ? "bg-[#A8E6CF]"
                  : "bg-[#FFCC70]"
            }  hover:scale-110  transition-all  duration-300  border-[5px]  border-[#421E26]  rounded-full  px-8  py-4  text-xl  font-bold  text-[#421E26]  shadow-[8px_8px_0px_#421E26]  hover:-translate-y-2
            `}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* Video Section */}
        <div className="flex flex-col lg:flex-row items-center justify-center ">
          <div className="bg-white p-4 rounded-[30px] border-4 border-[#421E26] shadow-xl">
            <video
              src="/Home/toonVideo.mp4"
              controls
              autoPlay
              muted
              loop
              className="w-[450px] rounded-[20px]"
            />
          </div>

          <img
            src="common/arrow2.png"
            alt=""
            className="w-40 -ml-10 -mr-10 z-20"
          />

          <div
            className="relative w-[300px] h-[350px] cursor-pointer perspective-[1200px]"
            onClick={() => setFlipCard(!flipCard)}
          >
            <div
              className={`relative w-full h-full duration-700 transform-style-preserve-3d ${
                flipCard ? "rotate-y-180" : ""
              }`}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden ">
                <img
                  src="/Home/Voice_over_artists.png"
                  alt=""
                  className="w-full h-full object-contain rounded-2xl"
                />

                <div className="absolute bottom-0 right-0  bg-yellow-300 px-2 py- rounded-full border-4 border-[#421E26] font-bold text-sm">
                  👆 Tap to Flip
                </div>
              </div>

              {/* Back */}
              <div className="absolute inset-0 rotate-y-180 backface-hidden">
                <img
                  src="/Home/young_musicians.png"
                  alt=""
                  className="w-full h-full object-contain rounded-2xl"
                />

                <div className="absolute bottom-0 right-0 bg-pink-300 px-2 py-1 rounded-full border-4 border-[#421E26] text-sm font-bold">
                  🔄 Tap to Flip Back
                </div>
              </div>
            </div>
          </div>

          {/* <div className=" bg-gradient-to-b from-[#FFF8D6] to-[#FFE6A7] rounded-[35px] border-[5px] border-[#421E26] p-6 max-w-2xl shadow-[8px_8px_0px_#421E26] text-center hover:scale-105 transition-all duration-300">
            <div className="text-6xl mb-3 "></div>

            <h2 className="text-4xl font-bold text-[#E22754] leading-tight">
              🎙️ Child Voice Over <br />
              <span className=" text-[#F6BD22]"> Artist</span>
              <span className=" text-[#421E26]"> Needed!</span>
            </h2>

            <p className="mt-5 text-lg font-semibold text-[#421E26] leading-relaxed">
              🎭 Become the voice of your favourite Toonland character!
              <br />
              <span className="text-[#E22754] font-bold">
                Record & Share your magical voice with us!
              </span>
            </p>

            <button className="mt-6 animate-pulse bg-[#FF8FAB] hover:bg-[#FF6B93] border-[4px] border-[#421E26] rounded-full px-8 py-3 text-xl font-bold text-white shadow-[5px_5px_0px_#421E26] hover:-translate-y-1 transition-all duration-300">
              🌟 Apply Now
            </button>
          </div> */}
        </div>
      </div>
      {openMeme && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-[999]"
          onClick={() => setOpenMeme(false)}
        >
          <img
            src={memeOfTheDay}
            alt="Meme"
            className="max-w-[90vw] max-h-[90vh] rounded-xl"
          />

          <button
            onClick={() => setOpenMeme(false)}
            className="absolute top-5 right-5 text-white text-5xl"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;
