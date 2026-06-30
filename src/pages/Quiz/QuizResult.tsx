import { useLocation, useNavigate } from "react-router-dom";

const StarRow = ({ filled }: { filled: number }) => (
  <div className="flex justify-center gap-1 mt-1">
    {[1, 2, 3].map((n) => (
      <span
        key={n}
        className={`text-2xl md:text-3xl transition-transform duration-200 ${
          n <= filled
            ? "drop-shadow-[0_2px_4px_rgba(255,180,0,0.6)] animate-[starPop_0.4s_ease_both]"
            : "opacity-25 grayscale"
        }`}
        style={{ animationDelay: `${(n - 1) * 0.12}s` }}
      >
        ⭐
      </span>
    ))}
  </div>
);

const QuizResult = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const score = state?.score || 0;
  const total = state?.total || 0;
  const character = state?.character || "";

  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  let emoji = "😊";
  let title = "Good Job!";
  let message = "Read again and Take Quiz again!";
  let ringColor = "#6FD3FF";

  if (percentage === 100) {
    emoji = "🏆";
    title = "WOW! PERFECT!";
    message = "You answered every question correctly!";
    ringColor = "#FFD166";
  } else if (percentage >= 80) {
    emoji = "🌟";
    title = "Amazing!";
    message = "You're super smart!";
    ringColor = "#9BE89B";
  } else if (percentage >= 60) {
    emoji = "🎉";
    title = "Great Work!";
    message = "You did really well!";
    ringColor = "#FF9ECF";
  } else if (percentage === 0) {
    emoji = "😶";
    title = "Well Try!";
    message = "Read again and Take Quiz again!";
    ringColor = "#6FD3FF";
  }

  const getStars = (): number => {
    if (total === 0 || score === 0) return 0;
    const pct = (score / total) * 100;
    if (pct >= 80) return 3;
    if (pct >= 50) return 2;
    return 1;
  };
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="h-screen w-full overflow-hidden relative flex items-center justify-center font-quiz">
      {/* ===== Background ===== */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #BDEBFF 0%, #EAF9FF 50%, #FFF7D7 100%)",
        }}
      />

      {/* Floating decorations */}
      <div className="absolute top-[6%] left-[8%] text-5xl sm:text-6xl float-slow">
        ☁️
      </div>
      <div className="absolute top-[10%] right-[8%] text-5xl sm:text-6xl float-fast">
        🌈
      </div>
      <div className="absolute bottom-[8%] left-[6%] text-4xl sm:text-5xl float-fast">
        🎈
      </div>
      <div className="absolute bottom-[10%] right-[10%] text-4xl sm:text-5xl float-slow">
        ⭐
      </div>

      {/* ===== Card ===== */}
      <div className="relative z-10 w-[92%] max-w-3xl max-h-[94vh] bg-[#FFF9E8] rounded-[40px] border-[8px] border-[#FFCB47] shadow-[0_10px_0_#E6A800] px-4 md:px-10 py-6 sm:py-8 text-center overflow-y-auto">
        {/* Emoji + Title */}
        <div className="text-6xl sm:text-7xl emoji-pop">{emoji}</div>
        <h1 className="text-3xl sm:text-4xl font-black text-[#5B3A8E] mt-2">
          {title}
        </h1>
        <p className="text-base sm:text-xl font-bold text-pink-500 mt-1">
          {message}
        </p>

        {/* Score ring + character */}
        <div className="mt-4 sm:mt-6 bg-white rounded-[28px] border-4 border-pink-300 shadow-lg p-4 sm:p-6">
          <h2 className="text-xl sm:text-2xl font-black text-[#5B3A8E] capitalize">
            {character}
          </h2>

          <div className="relative w-32 h-32 sm:w-36 sm:h-36 mx-auto mt-3">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="#F0F0F0"
                strokeWidth="12"
              />
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke={ringColor}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                className="ring-fill"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl sm:text-3xl font-black text-[#FF5DA2]">
                {score}/{total}
              </span>
              <span className="text-xs sm:text-sm font-bold text-gray-500">
                {percentage}%
              </span>
            </div>
          </div>

          {/* Stars */}
          <StarRow filled={getStars()} />
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-3 sm:gap-5 mt-5 sm:mt-6 flex-wrap">
          <button
            onClick={() => navigate(-1)}
            className="action-btn px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-[#FFD93D] text-[#5B3A8E] text-lg sm:text-xl font-black shadow-lg"
          >
            🔄 Play Again
          </button>

          <button
            onClick={() => navigate("/quiz")}
            className="action-btn px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-[#9BE89B] text-[#5B3A8E] text-lg sm:text-xl font-black shadow-lg"
          >
            ❓ More Quiz
          </button>

          <button
            onClick={() => navigate("/")}
            className="action-btn px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-pink-400 text-white text-lg sm:text-xl font-black shadow-lg"
          >
            🏠 Home
          </button>
        </div>
      </div>

      <style>{`

        /* Action buttons */
        .action-btn {
          transition: transform 0.2s ease;
        }
        .action-btn:hover {
          transform: translateY(-3px) scale(1.05);
        }
        .action-btn:active {
          transform: translateY(2px) scale(0.97);
        }

        /* Emoji pop-in */
        @keyframes emoji-pop {
          0% { transform: scale(0) rotate(-20deg); opacity: 0; }
          60% { transform: scale(1.2) rotate(8deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        .emoji-pop {
          animation: emoji-pop 0.6s ease-out;
        }

        /* Score ring fill animation */
        .ring-fill {
          transition: stroke-dashoffset 1s ease-out;
        }

        /* Star pop-in */
        @keyframes star-pop {
          0% { transform: scale(0) rotate(-30deg); opacity: 0; }
          70% { transform: scale(1.3) rotate(10deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        .star-pop {
          display: inline-block;
          animation: star-pop 0.5s ease-out both;
        }

        /* Floating decorations */
        .float-slow {
          animation: float 6s ease-in-out infinite;
        }
        .float-fast {
          animation: float 4s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-16px); }
        }

        /* Confetti */
        .confetti {
          position: absolute;
          top: -8%;
          font-size: 1.6rem;
          z-index: 1;
          animation: confetti-fall 5s linear infinite;
          opacity: 0.9;
        }
        @keyframes confetti-fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 0.9; }
          100% { transform: translateY(110vh) rotate(360deg); opacity: 0.3; }
        }
      `}</style>
    </div>
  );
};

export default QuizResult;
