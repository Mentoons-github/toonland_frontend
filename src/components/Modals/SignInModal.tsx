import { MdArrowForward } from "react-icons/md";
import "../../css/signinModal.css";
import { useNavigate } from "react-router-dom";

interface Props {
  onClose: () => void;
}

const SignInModal = ({ onClose }: Props) => {
  const navigate = useNavigate();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-5 backdrop-blur-sm bg-black/50">
      <span className="absolute top-10 left-10 text-3xl pointer-events-none animate-[floatA_3s_ease-in-out_infinite]">
        ⭐
      </span>
      <span className="absolute top-14 right-12 text-2xl pointer-events-none animate-[floatB_3.5s_ease-in-out_infinite]">
        ✨
      </span>
      <span className="absolute bottom-20 left-12 text-2xl pointer-events-none animate-[floatA_3.2s_ease-in-out_infinite_.7s]">
        🌈
      </span>
      <span className="absolute bottom-24 right-10 text-xl pointer-events-none animate-[floatB_3s_ease-in-out_infinite_.3s]">
        ☁️
      </span>

      <div
        className="relative w-full max-w-md overflow-visible animate-[popup_.35s_ease]"
        style={{ fontFamily: "'Nunito', sans-serif" }}
      >
        <div
          className="rounded-[32px] bg-white text-center px-7 pt-10 pb-7 relative"
          style={{
            border: "4px solid #FFDA6A",
            boxShadow: "0 8px 0 #F5C400, 0 12px 32px rgba(0,0,0,0.12)",
          }}
        >
          {/* Card bg gradient */}
          <div className="absolute inset-0 rounded-[28px] bg-gradient-to-b from-[#FFFBEB] via-white to-[#FFF0FA] pointer-events-none" />

          <div className="relative">
            {/* Title */}
            <h2
              className="text-3xl font-extrabold text-[#7B3F00] leading-tight"
              style={{ fontFamily: "'Baloo 2', cursive" }}
            >
              Unlock the Fun!
            </h2>
            <p className="mt-1 mb-4 text-[15px] font-bold text-[#A0522D]">
              Join the{" "}
              <span className="text-[#FF6B00]">ToonLand Adventure</span> 🚀
            </p>

            {/* Perks box */}
            <div
              className="rounded-[20px] p-4 text-left mb-4"
              style={{
                background: "#FFF9E0",
                border: "3px dashed #FFDA6A",
              }}
            >
              <p
                className="text-[15px] font-extrabold text-[#7B3F00] text-center mb-3 flex items-center justify-center gap-2"
                style={{ fontFamily: "'Baloo 2', cursive" }}
              >
                <span className="inline-block animate-[spinStar_5s_linear_infinite]">
                  ⭐
                </span>
                Sign up FREE to get:
                <span className="inline-block animate-[spinStar_5s_linear_infinite]">
                  ⭐
                </span>
              </p>
              {[
                { bg: "#FFF0C0", icon: "🎮", text: "Cool games & challenges" },
                { bg: "#FFE0F0", icon: "📚", text: "Magical stories to read" },
                { bg: "#E0F8FF", icon: "🎨", text: "Coloring & activities" },
                { bg: "#FFF9C0", icon: "⭐", text: "Earn stars & XP rewards" },
                {
                  bg: "#FFE8E0",
                  icon: "❤️",
                  text: "Save your favourite characters",
                },
              ].map(({ bg, icon, text }) => (
                <div key={text} className="flex items-center gap-3 mb-[6px]">
                  <span
                    className="w-[22px] h-[22px] rounded-full flex items-center justify-center text-xs flex-shrink-0"
                    style={{ background: bg }}
                  >
                    {icon}
                  </span>
                  <span className="text-[14px] font-bold text-[#6A4A1E]">
                    {text}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-[12px] font-semibold text-[#B08060] mb-4">
              💛 Ask a parent or guardian to help if you need it!
            </p>

            <button
              onClick={() => navigate("/auth/signin")}
              className="w-full flex items-center justify-center gap-2 rounded-full text-white text-lg font-extrabold py-[14px] mb-[10px] transition-transform duration-100 hover:scale-[1.04] active:scale-[0.97]"
              style={{
                fontFamily: "'Baloo 2', cursive",
                background: "#FFB703",
                boxShadow: "0 5px 0 #D48A00",
              }}
            >
              Sign In
              <MdArrowForward size={22} />
            </button>

            {/* Join */}
            <button
              onClick={() => navigate("/auth/signup")}
              className="w-full flex items-center justify-center gap-2 rounded-full text-white text-lg font-extrabold py-[14px] mb-[10px] transition-transform duration-100 hover:scale-[1.04] active:scale-[0.97]"
              style={{
                fontFamily: "'Baloo 2', cursive",
                background: "#FF5BAA",
                boxShadow: "0 5px 0 #C02F77",
              }}
            >
              Join FREE Now!
              <MdArrowForward size={22} />
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="text-[14px] font-bold text-[#B08060] transition-colors hover:text-[#7B3F00] mt-1"
            >
              Maybe later 👋
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInModal;
