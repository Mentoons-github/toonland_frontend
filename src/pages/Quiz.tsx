import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { useEffect, useState } from "react";
import {
  completedQuizThunk,
  getQuizThunk,
} from "../features/redux/quiz/quizThunk";
import "../css/quiz.css";
import SignInModal from "../components/Modals/SignInModal";

const getStars = (score: number, total: number): number => {
  if (total === 0 || score === 0) return 0;
  const pct = (score / total) * 100;
  if (pct >= 80) return 3;
  if (pct >= 50) return 2;
  return 1;
};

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

const Quiz = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { quiz, loading, completed } = useAppSelector((state) => state.quiz);
  const { user } = useAppSelector((state) => state.user);
  const [openScore, setOpenScore] = useState<string | null>(null);
  const [singinModal, setSigninModal] = useState<boolean>(false);

  useEffect(() => {
    dispatch(getQuizThunk());
    dispatch(completedQuizThunk());
  }, []);

  const completedQuizMap = new Map(
    completed.map((quiz) => [quiz.characterId, quiz]),
  );

  const handleStart = (quizId: string) => {
    if (user) {
      navigate(`/quiz/${quizId}`);
    } else {
      setSigninModal(true);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <span className="text-7xl animate-bounce">🎠</span>
        <p
          className="text-3xl font-black text-[#9B59B6]"
          style={{ fontFamily: "'Baloo 2', cursive" }}
        >
          Loading Fun…
        </p>
      </div>
    );
  }

  return (
    <>
      <div
        className="w-full min-h-screen bg-cover bg-center py-6"
        style={{
          backgroundImage: "url('/Quiz/bg3.jpg')",
          backgroundSize: "100% 100%",
          fontFamily: "'Nunito', sans-serif",
        }}
      >
        <BackButton />

        {/* ── Header ── */}
        <div className="pb-8 px-4 text-center">
          <h1
            className="text-4xl md:text-7xl font-black text-[#FFD93D] drop-shadow-[4px_4px_0_#6B1E3A]"
            style={{ fontFamily: "'Baloo 2', cursive" }}
          >
            🎪 Toonland Quiz
          </h1>
          <p className="mt-2 text-base md:text-2xl font-extrabold text-white drop-shadow-[2px_2px_0_#9B59B6]">
            🎈 Pick your favourite character and play! 🎈
          </p>
        </div>

        {/* ── Grid ── */}
        <div className="max-w-7xl mx-auto px-3 md:px-10 pb-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
            {quiz.length === 0 ? (
              <div>
                <h2 className="text-2xl">No quiz available</h2>
              </div>
            ) : (
              quiz.map((item, idx) => {
                const completedData = completedQuizMap.get(item._id);
                const isCompleted = !!completedData;
                const stars = isCompleted
                  ? getStars(completedData.highestScore, item.questions.length)
                  : 0;

                /* pastel card accent colours cycle through 4 options */
                const accents = [
                  {
                    bg: "from-pink-100 to-rose-50",
                    border: "#FF6B9D",
                    shadow: "#d63a73",
                    btn: "from-pink-400 via-rose-400 to-red-400",
                  },
                  {
                    bg: "from-yellow-100 to-amber-50",
                    border: "#FFD93D",
                    shadow: "#c9a100",
                    btn: "from-yellow-400 via-amber-400 to-orange-400",
                  },
                  {
                    bg: "from-sky-100 to-cyan-50",
                    border: "#4ECDC4",
                    shadow: "#2a9d8f",
                    btn: "from-sky-400 via-cyan-400 to-teal-400",
                  },
                  {
                    bg: "from-purple-100 to-violet-50",
                    border: "#9B59B6",
                    shadow: "#6c3483",
                    btn: "from-purple-400 via-violet-400 to-fuchsia-400",
                  },
                ];
                const ac = accents[idx % 4];

                return (
                  <div
                    key={item._id}
                    className={`card-float group relative flex flex-col items-center bg-gradient-to-b ${ac.bg} rounded-[28px] md:rounded-[36px] border-[5px] md:border-[7px] cursor-pointer overflow-visible`}
                    style={{
                      borderColor: ac.border,
                      boxShadow: `0 8px 0 ${ac.shadow}, 0 12px 20px rgba(0,0,0,0.12)`,
                      transition: "box-shadow 0.2s, transform 0.2s",
                    }}
                    onClick={() => handleStart(item._id)}
                  >
                    {isCompleted && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();

                          if (openScore === item._id) {
                            setOpenScore(null);
                          } else {
                            setOpenScore(item._id);
                          }
                        }}
                        className="absolute top-0 right-0 md:right-2 z-20 "
                      >
                        <div className="flex items-center justify-center">
                          <div className="bg-yellow-300 rounded-full px-1 py-1 text-xs md:text-base md:px-2 md:py-2 border-2 md:border-[3px] border-white shadow-lg hover:scale-110 transition">
                            🏆
                          </div>
                        </div>

                        <p className="mt-1 text-[7px] md:text-[10px] font-black text-center text-white bg-pink-500 rounded-full px-2">
                          My Score
                        </p>
                      </button>
                    )}

                    {/* ── Character bubble ── */}
                    <div
                      className="mt-5 w-28 h-28 md:w-40 md:h-40 rounded-full flex items-center justify-center shadow-inner"
                      style={{
                        background: `radial-gradient(circle at 35% 35%, white, ${ac.border}55)`,
                        border: `4px solid ${ac.border}`,
                      }}
                    >
                      <img
                        src={item.image[0]}
                        alt={item.name}
                        className="w-24 h-24 md:w-36 md:h-36 object-contain group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>

                    {/* ── Name ── */}
                    <h2
                      className="mt-4 text-2xl md:text-3xl font-black capitalize text-center px-2"
                      style={{
                        fontFamily: "'Baloo 2', cursive",
                        color: ac.shadow,
                      }}
                    >
                      {item.name}
                    </h2>

                    {/* ── Stars (shown always; filled only if completed) ── */}
                    <StarRow filled={stars} />

                    {/* ── Question count pill ── */}
                    <div
                      className="mt-3 px-4 py-1 rounded-full text-sm md:text-base font-extrabold text-white shadow-md"
                      style={{ background: ac.border }}
                    >
                      🎯 {item.questions.length} Questions
                    </div>

                    {isCompleted && openScore === item._id && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-44 md:w-60 rounded-3xl bg-white border-4 border-yellow-300 shadow-2xl p-2 md:p-4"
                      >
                        <button
                          onClick={() => setOpenScore(null)}
                          className="absolute top-2 right-2"
                        >
                          ✖
                        </button>

                        <div className="text-center text-2xl md:text-4xl">
                          🏆
                        </div>

                        <h3 className="text-center text-sm md:text-base font-black text-pink-600">
                          My Score
                        </h3>

                        <div className="mt-2 md:mt-4 space-y-2 text-xs md:text-sm font-quiz">
                          <div className="bg-yellow-100 rounded-xl p-2 ">
                            🏆 Best
                            <br className="hidde" />
                            {completedData.highestScore}/{item.questions.length}
                          </div>

                          <div className="bg-blue-100 rounded-xl p-2">
                            🎯 Latest
                            <br />
                            {completedData.latestScore}/{item.questions.length}
                          </div>

                          <div className="bg-green-100 rounded-xl p-2">
                            🔄 Attempts
                            <br />
                            {completedData.attempts}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ── Play button ── */}
                    <button
                      className={`mt-4 mb-5 w-4/5 rounded-full py-2 md:py-3 text-base md:text-xl font-black text-white bg-gradient-to-r ${ac.btn} border-4 border-white shadow-md active:scale-95 transition-transform duration-150`}
                      style={{ letterSpacing: "0.03em" }}
                    >
                      {isCompleted ? "🔄 REPLAY" : "🎮 PLAY!"}
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
      {singinModal && <SignInModal onClose={() => setSigninModal(false)} />}
    </>
  );
};

export default Quiz;
