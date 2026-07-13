import type { Character } from "../../Types/character";

interface Props {
  onConfirm: () => void;
  onCancel: () => void;
  favCharacter?: (Character | undefined)[];
}

const LogoutModal = ({ onConfirm, onCancel, favCharacter }: Props) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-5 bg-black/50 backdrop-blur-sm">
      {/* Backdrop floaters */}
      <span className="absolute top-12 left-14 text-2xl pointer-events-none animate-[floatA_3s_ease-in-out_infinite]">
        ☁️
      </span>
      <span className="absolute top-16 right-16 text-xl pointer-events-none animate-[floatB_3.4s_ease-in-out_infinite_.4s]">
        ⭐
      </span>
      <span className="absolute bottom-20 left-16 text-xl pointer-events-none animate-[floatA_3.2s_ease-in-out_infinite_.8s]">
        🌙
      </span>
      <span className="absolute bottom-24 right-14 text-xl pointer-events-none animate-[floatB_2.9s_ease-in-out_infinite_.2s]">
        💫
      </span>

      {/* Modal */}
      <div
        className="relative w-full max-w-sm text-center animate-[popup_.35s_ease]"
        style={{ fontFamily: "'Nunito', sans-serif" }}
      >
        {/* Sad face mascot */}
        {/* <div className="absolute -top-14 left-1/2 -translate-x-1/2 z-10 animate-[bobSad_2.8s_ease-in-out_infinite]">
          <svg
            width="82"
            height="82"
            viewBox="0 0 82 82"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="41"
              cy="41"
              r="36"
              fill="#FFE0A0"
              stroke="#FFCA50"
              strokeWidth="4"
            />
            <circle
              cx="41"
              cy="41"
              r="36"
              fill="url(#faceSheen)"
              opacity="0.25"
            />
            <circle cx="29" cy="37" r="7" fill="white" />
            <circle cx="53" cy="37" r="7" fill="white" />
            <circle cx="31" cy="37" r="4" fill="#2C2C2C" />
            <circle cx="55" cy="37" r="4" fill="#2C2C2C" />
            <circle cx="32" cy="35" r="1.5" fill="white" />
            <circle cx="56" cy="35" r="1.5" fill="white" />
            <path
              d="M30 54 Q41 48 52 54"
              stroke="#C08000"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            <ellipse
              cx="25"
              cy="49"
              rx="6"
              ry="4"
              fill="#FFB0B0"
              opacity="0.6"
            />
            <ellipse
              cx="57"
              cy="49"
              rx="6"
              ry="4"
              fill="#FFB0B0"
              opacity="0.6"
            />
            <path
              d="M25 26 Q29 20 33 26"
              stroke="#FFCA50"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M49 26 Q53 20 57 26"
              stroke="#FFCA50"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            <defs>
              <radialGradient id="faceSheen" cx="35%" cy="30%">
                <stop offset="0%" stopColor="white" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>
          </svg>
        </div> */}

        {/* Card */}
        <div
          className="rounded-[32px] bg-white px-7 pt-5 pb-6"
          style={{
            border: "4px solid #A8D8FF",
            boxShadow: "0 8px 0 #70B8F0, 0 14px 36px rgba(0,0,0,0.10)",
          }}
        >
          <div className="  absolute -top-14 left-1/2 -translate-x-1/2 z-10 animate-[bobSad_2.8s_ease-in-out_infinite]">
            <div className="relative  p-3 animate-[bobSad_2.8s_ease-in-out_infinite]">
              {favCharacter && favCharacter?.length > 0 ? (
                <div className="w-32 h-32 rounded-full overflow-hidden bg-white shadow-lg border-4 border-yellow-300">
                  <img
                    src={favCharacter?.[0]?.sadImage}
                    alt={favCharacter?.[0]?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-32 h-32 rounded-full overflow-hidden bg-white shadow-lg border-4 border-yellow-300">
                  <img
                    src="/characters/fifi_sad.png"
                    alt="Fifi"
                    className="w-32 h-32 rounded-full object-contain "
                  />
                </div>
              )}
            </div>
          </div>
          <div className="relative">
            <h2
              className="text-[26px] font-extrabold text-[#1A5F9E] mt-10 leading-tight mb-1"
              style={{ fontFamily: "'Baloo 2', cursive" }}
            >
              Leaving so soon? 😢
            </h2>
            <p className="text-[14px] font-bold text-[#5A8FC0] mb-4">
              Your adventure is still waiting for you!
            </p>

            {/* Progress snapshot */}

            <p className="text-[12px] font-bold text-[#7AAACF] mb-4">
              👋 Come back soon — your toons will miss you!
            </p>

            {/* Stay button — primary */}
            <button
              onClick={onCancel}
              className="w-full flex items-center justify-center gap-2 rounded-full text-white text-[17px] font-extrabold py-[13px] mb-[10px] transition-transform duration-100 hover:scale-[1.04] active:scale-[0.96]"
              style={{
                fontFamily: "'Baloo 2', cursive",
                background: "#42AAFF",
                boxShadow: "0 5px 0 #1A7FD4",
                border: "none",
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5M12 5l-7 7 7 7" />
              </svg>
              Stay & Keep Playing!
            </button>

            {/* Log out button — ghost */}
            <button
              onClick={onConfirm}
              className="w-full flex items-center justify-center gap-2 rounded-full text-[#4A8FC5] text-[17px] font-extrabold py-[13px] bg-white transition-transform duration-100 hover:scale-[1.04] active:scale-[0.96]"
              style={{
                fontFamily: "'Baloo 2', cursive",
                border: "3px solid #A8D8FF",
                boxShadow: "0 5px 0 #C8E4FF",
              }}
            >
              Log Out
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#4A8FC5"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Nunito:wght@700;800&display=swap');

        @keyframes popup {
          0%   { opacity: 0; transform: scale(0.72) translateY(20px); }
          70%  { transform: scale(1.04) translateY(-4px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes bobSad {
          0%,100% { transform: translateX(-50%) translateY(0) rotate(0deg); }
          30%     { transform: translateX(-50%) translateY(-6px) rotate(-3deg); }
          70%     { transform: translateX(-50%) translateY(-3px) rotate(2deg); }
        }
        @keyframes floatA {
          0%,100% { transform: translateY(0) rotate(-5deg); }
          50%     { transform: translateY(-10px) rotate(5deg); }
        }
        @keyframes floatB {
          0%,100% { transform: translateY(0) rotate(3deg); }
          50%     { transform: translateY(-8px) rotate(-4deg); }
        }
      `}</style>
    </div>
  );
};

export default LogoutModal;
