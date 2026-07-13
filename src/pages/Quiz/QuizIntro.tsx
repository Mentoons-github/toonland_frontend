import { useParams, useNavigate } from "react-router-dom";
import BackButton from "../../components/BackButton";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { useEffect } from "react";
import { getSingleQuizThunk } from "../../features/redux/quiz/quizThunk";

const LEAF_THEMES = [
  { bg: "#E3F4D7", border: "#9BD86B", tail: "#9BD86B" },
  { bg: "#f4d7d7", border: "#FF8FAB", tail: "#FF8FAB" },
  { bg: "#d7eef4", border: "#6FD3FF", tail: "#6FD3FF" },
  { bg: "#E0F7F4", border: "#7FD9C9", tail: "#7FD9C9" },
];

const QuizIntro = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { singleQuiz } = useAppSelector((state) => state.quiz);

  useEffect(() => {
    dispatch(getSingleQuizThunk(id as string));
  }, []);

  // const quiz = QUIZDATA.find((item) => item._id === id);

  return (
    <div className="relative min-h-screen overflow-hidden flex justify-center items-center p-4 sm:p-8 font-quiz">
      {/* ===== Jungle background ===== */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/Quiz/bg1.avif')",
          backgroundSize: "100% 100%",
        }}
      />

      {/* Leaves drifting */}
      <span className="leaf l1">🍃</span>
      <span className="leaf l2">🍃</span>
      <span className="leaf l3">🍂</span>
      <span className="leaf l4">🍃</span>

      {/* Butterflies */}
      <span className="butterfly b1">🦋</span>
      <span className="butterfly b2">🦋</span>

      <BackButton />

      {/* ===== Main card ===== */}
      <div
        className="relative z-10 w-full max-w-full md:max-w-5xl rounded-[40px] border-[10px] border-[#8B5A2B] shadow-[0_14px_0_#5C3B16] p-2 md:p-5 lg:p-10 mt-6"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.08), rgba(0,0,0,0.08)),
            url("/Quiz/wood.avif")
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Wooden sign title */}
        <div className="flex justify-center -mt-10 md:-mt-18 mb-6">
          <div className="sign-board ">
            <span className="sign-rope left" />
            <span className="sign-rope right" />
            <h1 className=" text-xl md:text-5xl font-extrabold text-white capitalize text-center px-2 md:px-4">
              {singleQuiz?.name}{" "}
              {singleQuiz?.animal ? `– ${singleQuiz.animal}` : ""}
            </h1>
          </div>
        </div>

        {/* Description rows */}
        <div className="space-y-4 md:space-y-8 mt-4 ">
          {singleQuiz?.description.map((desc, index) => {
            const theme = LEAF_THEMES[index % LEAF_THEMES.length];
            const imageLeft = index % 2 === 0;

            const bubble = (
              <div
                className="relative rounded-[30px] p-5 sm:p-6 md:max-w-[68%] border-4"
                style={{ background: theme.bg, borderColor: theme.border }}
              >
                <div
                  className={`hidden md:block speech-tail ${
                    imageLeft ? "tail-left" : "tail-right"
                  }`}
                  style={{ borderColor: `transparent ${theme.tail}` }}
                />
                <p className="text-base sm:text-xl leading-7 sm:leading-9 font-semibold text-[#5A4632]">
                  {desc}
                </p>
              </div>
            );

            const image = (
              <div className="hidden md:block flex-shrink-0">
                <img
                  src={singleQuiz.image[index % singleQuiz.image.length]}
                  alt={`${singleQuiz?.name}-${index}`}
                  className="w-28 sm:w-44 md:w-56 object-contain"
                />
              </div>
            );

            return (
              <div
                key={index}
                className={`md:flex md:items-center gap-4 sm:gap-6 ${
                  imageLeft ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {imageLeft ? (
                  <>
                    {image}
                    {bubble}
                  </>
                ) : (
                  <>
                    {bubble}
                    {image}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Start button */}
        <div className="flex justify-center mt-5 md:mt-12">
          <button
            onClick={() => navigate(`/quiz/${singleQuiz?._id}/play`)}
            className="adventure-btn px-5 py-2 md:px-10 md:py-4"
          >
            🐾 START QUIZ 🐾
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizIntro;
