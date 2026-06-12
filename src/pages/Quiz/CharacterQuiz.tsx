import { useParams, useNavigate } from "react-router-dom";
import { QUIZDATA } from "../../constants/quizData";
import { useState } from "react";
import BackButton from "../../components/BackButton";

const OPTION_THEMES = [
  { bg: "#FF8FAB", emoji: "🎈" },
  { bg: "#e8a89b", emoji: "🍭" },
  { bg: "#FFD93D", emoji: "⭐" },
  { bg: "#9BE89B", emoji: "🌈" },
];

const CharacterQuiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const quiz = QUIZDATA.find((item) => item.id === Number(id));

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");

  const question = quiz?.questions[index];

  if (!quiz) {
    return <div>Quiz not found</div>;
  }

  const handleAnswer = (option: string) => {
    setSelected(option);

    if (option === question?.answer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (index === quiz?.questions?.length - 1) {
        navigate("/quiz/result", {
          state: {
            score: option === question?.answer ? score + 1 : score,
            total: quiz?.questions.length,
            character: quiz?.name,
          },
        });
      } else {
        setIndex(index + 1);
        setSelected("");
      }
    }, 800);
  };

  return (
    <div className="h-screen w-full overflow-hidden relative flex items-center justify-center font-quiz">
      {/* ===== Cartoon sky background ===== */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, #BFEBFF 0%, #E6F8FF 45%, #FFF6D8 100%)",
        }}
      />

      {/* Sun */}
      <div className="sun" />

      {/* Floating clouds */}
      <div className="cloud cloud-1" />
      <div className="cloud cloud-2" />
      <div className="cloud cloud-3" />

      {/* Twinkling stars / sparkles */}
      <span className="sparkle s1">✦</span>
      <span className="sparkle s2">✧</span>
      <span className="sparkle s3">✦</span>
      <span className="sparkle s4">✧</span>

      {/* Floating balloons */}
      <div className="balloon balloon-1">🎈</div>
      <div className="balloon balloon-2">🎈</div>
      <div className="balloon balloon-3">🎈</div>

      <BackButton />

      {/* Score badge */}
      <div className="absolute top-5 right-5 z-20 bg-white/90 backdrop-blur rounded-full px-5 py-2 shadow-[0_4px_0_#FFB6C1] flex items-center gap-2 border-4 border-[#FFD93D]">
        <span className="text-2xl">⭐</span>
        <span className="text-xl font-extrabold text-[#5B3A8E]">{score}</span>
      </div>

      {/* ===== Main card ===== */}
      <div className="relative z-10 w-[92%] max-w-[800px]  max-h-[94vh] flex flex-col items-center justify-center">
        {/* Character name ribbon */}
        <div className="ribbon">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.15)]">
            {quiz?.name}
          </h1>
        </div>

        {/* Progress dots */}
        <div className="flex gap-2 mt-4 mb-4">
          {quiz?.questions.map((_, i) => (
            <div
              key={i}
              className={`h-3 sm:h-4 rounded-full transition-all duration-300 ${
                i === index
                  ? "w-8 sm:w-10 bg-[#FF6FB5]"
                  : i < index
                    ? "w-3 sm:w-4 bg-[#FFD93D]"
                    : "w-3 sm:w-4 bg-[#6FD3FF]"
              }`}
            />
          ))}
        </div>

        {/* Question bubble */}
        <div className="speech-bubble w-full px-6 sm:px-8 py-5 sm:py-6 ">
          <h2 className="text-lg sm:text-2xl text-center font-bold text-[#5B3A8E] leading-snug ">
            {question?.question}
          </h2>
        </div>

        {/* Answer options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-6 w-full">
          {question?.options.map((option, i) => {
            const theme = OPTION_THEMES[i % OPTION_THEMES.length];
            const isSelected = selected === option;
            const isCorrect = option === question.answer;

            let stateClass = "";
            let bg = theme.bg;
            if (isSelected) {
              if (isCorrect) {
                stateClass = "correct-pop";
                bg = "#7BE495";
              } else {
                stateClass = "wrong-shake";
                bg = "#FF8A80";
              }
            }

            return (
              <button
                key={i}
                onClick={() => handleAnswer(option)}
                disabled={!!selected}
                className={`option-btn flex items-center justify-center gap-2 rounded-3xl py-4 sm:py-5 px-4 text-base sm:text-xl font-extrabold text-[#4A3470] transition-all duration-200 ${stateClass}`}
                style={{ backgroundColor: bg }}
              >
                <span className="text-xl sm:text-2xl">
                  {isSelected ? (isCorrect ? "✅" : "❌") : theme.emoji}
                </span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CharacterQuiz;
