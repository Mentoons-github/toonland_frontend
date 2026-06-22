import { useLocation, useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import LaughAnimation from "../animations/laugh.json";
import FifiAnimation from "../animations/Fifi.json";
import "../css/Home.css";
import * as LottieModule from "lottie-react";
import ChooseAvatharModal from "../components/Modals/ChooseAvatarModal";
import { useAppSelector } from "../hooks/reduxHooks";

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
  const location = useLocation();
  const { user } = useAppSelector((state) => state.user);
  const [avatarModalOpen, setAvatarModalOpen] = useState(
    Boolean(location.state?.fromRegister),
  );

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
      className="min-h-screen bg-cover bg-center lg:px-10 px-2 pt-2 relative"
      style={{
        backgroundImage: "url('/Home/home_bg.png')",
        fontFamily: "Fredoka, sans-serif",
      }}
    >
      {/* <BackButton /> */}

      <audio ref={audioRef} src="/common/theme_song.mp3" loop />

      <Lottie
        animationData={FifiAnimation}
        loop={true}
        className=" hidden md:block absolute lg:top-36 lg:left-56 md:left-40 md:bottom-0 w-60"
      />
      <img
        src="/characters/nala.png"
        className="hidden md:block absolute lg:top-48 lg:right-52 md:right-72 md:bottom-60 w-40 wobble z-10"
      />
      <img
        src="/characters/toto.png"
        className="hidden md:block absolute lg:top-0 md:top-10 md:left-0 lg:left-40 w-40 hover:scale-110 transition"
      />
      <img
        src="/characters/lulu.png"
        className="hidden md:block absolute lg:bottom-2/3 md:top-12 md:right-0 lg:right-10 w-40 hover:scale-110 transition"
      />
      <img
        src="/characters/stella bella.png"
        className="hidden md:block absolute lg:top-52 md:top-6 left-10 w-40 hover:scale-110 transition z-10"
      />
      <img
        src="/characters/nubby.png"
        className="hidden md:block absolute bottom-40 left-20 w-40 hover:drop-shadow-[0_0_20px_#FFD93D] transition-all duration-300 "
      />
      <img
        src="/characters/tubby.png"
        className="hidden md:block absolute bottom-0 right-32 w-40 float delay-700 z-10"
      />
      <img
        src="/characters/kuma.png"
        className="hidden md:block absolute bottom-4 left-5 w-40 wobble"
      />
      <img
        src="/characters/rio.png"
        className="hidden md:block absolute lg:bottom-5 md:bottom-60 right-5 w-40 hover:drop-shadow-[0_0_20px_#FFD93D] transition-all duration-300"
      />
      <div className="absolute bottom-5 right-0 lg:top-2/5 lg:right-5">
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
          className="w-32 md:w-40 rounded-3xl cursor-pointer border-4 border-[#421E26] shadow-[5px_5px_0px_#421E26] hover:scale-105 transition"
        />
      </div>

      {/* <div className="absolute top-5 right-10 z-50"></div> */}
      <div className="">
        {/* Hero */}
        <div className="flex mb-3 justify-between">
          <div
            onClick={toggleMusic}
            className=" w-10 h-10 md:h-14 md:w-14 p-2 bg-white rounded-full cursor-pointer hover:scale-110 transition z-50"
          >
            <img
              src={isPlaying ? "/common/Pause.png" : "/common/Play.png"}
              alt=""
            />
          </div>
          <div className="text-center mb-4 hidden md:block">
            <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-[#ffde59] drop-shadow-[4px_4px_0px_#000]">
              Welcome To Toonland
            </h1>

            <p className="text-lg md:text-xl lg:text-2xl text-[#E22754] font-bold">
              Land Of Stroies
            </p>
          </div>
          <div className="flex">
            {user ? (
              <div>
                <img
                  src={user.avatar || "/characters/default_avatar.png"}
                  alt="Info"
                  className="w-10 h-10 lg:h-14 lg:w-14 rounded-full cursor-pointer hover:scale-110 transition-all duration-300 bg-gradient-to-r from-blue-400 to-cyan-400"
                  onClick={() => navigate("/profile")}
                />
              </div>
            ) : (
              <div className="flex items-start gap-5">
                <button
                  onClick={() => navigate("/auth/signup")}
                  className="bg-gradient-to-r from-pink-400 to-orange-400 border-4 border-[#421E26] rounded-full px-3 lg:px-6 py-2 text-sm md:text-lg font-bold text-white shadow-[4px_4px_0px_#421E26] hover:scale-105 transition"
                >
                  Join ToonLand{" "}
                  <img
                    src="/Home/plus.png"
                    alt=""
                    className="ml-1 inline w-6 md:w-8"
                  />
                </button>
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
                    className="w-15 h-15 hidden lg:block rounded-full cursor-pointer hover:scale-110 transition-all duration-300"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="text-center mb-4 block md:hidden">
          <h1 className="text-3xl lg:text-6xl font-bold text-[#ffde59] drop-shadow-[4px_4px_0px_#000]">
            Welcome To Toonland
          </h1>

          <p className="text-lg lg:text-2xl text-[#E22754] font-bold">
            Land Of Stroies
          </p>
        </div>

        <div className="mb-6 space-y-6">
          <div className="flex justify-center gap-3 md:gap-6 lg:gap-10">
            {LandItems.slice(0, 2).map((item, index) => (
              <button
                key={item.url}
                onClick={() => navigate(`/${item.url}`)}
                className={`
          ${index === 0 ? "bg-[#FFD93D]" : "bg-[#FF8FAB]"}
          hover:scale-110 transition-all duration-300 border-[5px] border-[#421E26] rounded-full px-3 md:px-6 lg:px-10 py-2 md:py-3 lg:py-5 md:text-lg font-bold text-[#421E26] shadow-[8px_8px_0px_#421E26] hover:-translate-y-2
        `}
              >
                {item.title}
              </button>
            ))}
          </div>

          {/* Second Row */}
          <div className="flex justify-center gap-3 md:gap-6 lg:gap-8 ">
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
            }  hover:scale-110  transition-all  duration-300 leading-5 md:leading-normal border-[5px]  border-[#421E26]  rounded-full px-2 md:px-6 lg:px-8 py-2 md:py-3 lg:py-4  md:text-lg lg:text-xl font-bold  text-[#421E26]  shadow-[8px_8px_0px_#421E26]  hover:-translate-y-2
            `}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* Video Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-center ">
          <div className="bg-white p-4 rounded-[30px] border-4 border-[#421E26] shadow-xl">
            <video
              src="/Home/toonVideo.mp4"
              controls
              autoPlay
              muted
              loop
              className="w-[450px] md:w-[400px] lg:w-[450px] rounded-[20px]"
            />
          </div>

          <img
            src="common/arrow2.png"
            alt=""
            className="w-20 h-20 lg:w-40 lg:-ml-10 lg:-mr-10 z-20 rotate-90 md:rotate-0"
          />

          <div
            className="relative w-[200px] h-[250px] md:w-[300px] md:h-[350px] cursor-pointer perspective-[1200px]"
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
      {avatarModalOpen && (
        <ChooseAvatharModal
          onClose={() => {
            setAvatarModalOpen(false);

            navigate("/", {
              replace: true,
              state: {},
            });
          }}
        />
      )}
    </div>
  );
};

export default Home;
