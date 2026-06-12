import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import { QUIZDATA } from "../constants/quizData";

const Quiz = () => {
  const navigate = useNavigate();

  return (
    <div
      className=" w-full min-h-screen bg-cover bg-center  "
      style={{
        backgroundImage: "url('/Quiz/bg3.jpg')",
        backgroundSize: "100% 100%",
      }}
    >
      <BackButton />

      <div className="pt-10 pb-10">
        <h1 className="text-center text-6xl font-black text-[#FFD93D] drop-shadow-[5px_5px_0_#421E26]">
          Choose Your Friend
        </h1>

        <p className="text-center mt-4 text-2xl font-bold text-pink-700">
          🎈 Tap any character to start playing 🎈
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {QUIZDATA.map((item) => (
            <div
              key={item.id}
              className="relative bg-white/70 backdrop-blur-sm rounded-[45px] border-[8px] border-white shadow-[0_10px_0_#ffd84d] hover:-translate-y-3 hover:rotate-2 duration-300 cursor-pointer p-5"
            >
              <div
                className="w-44 h-44 mx-auto rounded-full bg-gradient-to-b from-pink-200 to-yellow-200 flex justify-center items-center shadow-lg
              "
              >
                <img
                  src={item.image}
                  alt=""
                  className="
                  w-36
                  h-36
                  object-contain
                  hover:scale-110
                  duration-300
                "
                />
              </div>

              {/* Name */}

              <h2 className="mt-5 text-center text-4xl font-black text-[#603913] capitalize">
                {item.name}
              </h2>

              {/* Questions */}

              <p className="mt-2 text-center text-lg font-bold text-purple-700">
                🎯 {item.questions.length} Questions
              </p>

              {/* Play */}

              <button
                onClick={() => navigate(`/quiz/${item.id}`)}
                className="
                mt-6
                w-full
                rounded-full
                py-4
                text-2xl
                font-black
                text-white
                bg-gradient-to-r
                from-pink-400
                via-yellow-400
                to-orange-400
                border-[5px]
                border-white
                shadow-lg
                hover:scale-105
                active:scale-95
                duration-200
              "
              >
                🎮 PLAY
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
