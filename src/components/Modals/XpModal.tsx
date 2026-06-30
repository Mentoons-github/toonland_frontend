/* eslint-disable react-hooks/purity */
import { XP_MESSAGES } from "../../constants/xpConstants";
import "../../css/xpModal.css";
import { useEffect, useRef, useState } from "react";
import XPGuideModal from "./XpGuideModal";
import type { XpData } from "../../Types/xpTypes";

const XP_PER_LEVEL = 1000;

function getXPInLevel(totalXP: number) {
  return totalXP % XP_PER_LEVEL;
}
function getXPToNext(totalXP: number) {
  return XP_PER_LEVEL - getXPInLevel(totalXP);
}

type Props = {
  isOpen: boolean;
  xpReward: XpData;
  onClose: () => void;
};

const XPRewardModal = ({ isOpen, xpReward, onClose }: Props) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const xpInLevel = getXPInLevel(xpReward.totalXp);
  const xpToNext = getXPToNext(xpReward.totalXp);
  const fillPct = Math.min((xpInLevel / XP_PER_LEVEL) * 100, 100);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const actionData = XP_MESSAGES[
    xpReward.action as keyof typeof XP_MESSAGES
  ] || {
    title: "XP Reward",
    icon: "⭐",
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  // animate bar on open
  useEffect(() => {
    if (!isOpen || !barRef.current) return;
    const bar = barRef.current;
    bar.style.width = "0%";

    const timer = setTimeout(() => {
      if (xpReward.levelUp) {
        // fill to 100% → flash → reset to remainder
        bar.style.transition = "width 1.1s cubic-bezier(.22,1,.36,1)";
        bar.style.width = "100%";
        setTimeout(() => {
          bar.style.transition = "width 0.05s";
          bar.style.width = `${fillPct}%`;
        }, 1200);
      } else {
        bar.style.transition = "width 1.1s cubic-bezier(.22,1,.36,1)";
        bar.style.width = `${fillPct}%`;
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [isOpen, xpReward.levelUp, fillPct]);

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[99999] flex items-center justify-center"
      style={{ background: "rgba(30, 10, 60, 0.72)" }}
      onClick={(e) => e.target === overlayRef.current && onClose()}
    >
      {/* Confetti dots */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-bounce"
            style={{
              width: `${8 + Math.random() * 10}px`,
              height: `${8 + Math.random() * 10}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: [
                "#F7C75A",
                "#A855F7",
                "#34D399",
                "#F472B6",
                "#60A5FA",
              ][i % 5],
              animationDelay: `${Math.random() * 1.5}s`,
              opacity: 0.6,
            }}
          />
        ))}
      </div>

      {/* Modal card */}
      <div
        className="relative w-[400px] rounded-[32px] bg-white px-7 py-9 text-center"
        style={{
          border: "4px solid #F7C75A",
          boxShadow: "0 8px 0 #C88A10, 0 0 0 8px rgba(247,199,90,0.18)",
          animation: "popIn 0.45s cubic-bezier(.36,1.6,.5,1) both",
        }}
      >
        <button
          onClick={() => setShowGuide(true)}
          className="absolute top-4 right-5 w-10 h-10 rounded-full
             bg-yellow-300 border-2 border-yellow-500
             text-xl hover:scale-110 transition"
        >
          🎁
        </button>
        {/* Star badge */}
        <div
          className="absolute left-1/2 flex items-center justify-center rounded-full"
          style={{
            top: "-38px",
            width: "76px",
            height: "76px",
            background: "linear-gradient(135deg, #FFD700 60%, #FFA500)",
            border: "4px solid #fff",
            boxShadow: "0 4px 0 #C88A10, 0 0 0 5px rgba(255,215,0,0.25)",
            animation: "starPulse 1.2s ease-in-out infinite alternate",
          }}
        >
          <span style={{ fontSize: "36px" }}>⭐</span>
        </div>

        {/* Level-up banner */}
        {xpReward.levelUp && (
          <div
            className="flex items-center justify-center gap-2 rounded-full mt-5"
            style={{
              background: "linear-gradient(135deg, #FFD700, #FFA500)",
              border: "3px solid #fff",
              boxShadow: "0 4px 0 #C88A10",
              padding: "7px 18px",
              animation: "badgePop 0.5s 1.3s cubic-bezier(.36,1.6,.5,1) both",
              opacity: 0,
              animationFillMode: "forwards",
            }}
          >
            <span style={{ fontSize: "20px" }}>🎊</span>
            <span
              style={{
                fontFamily: "'Baloo 2', cursive",
                fontSize: "18px",
                fontWeight: 800,
                color: "#7C2D12",
              }}
            >
              LEVEL UP!
            </span>
            <span style={{ fontSize: "20px" }}>🎊</span>
          </div>
        )}

        <h2
          className="mt-5 font-extrabold"
          style={{
            fontFamily: "'Baloo 2', cursive",
            fontSize: "28px",
            color: "#7C3AED",
            textShadow: "2px 3px 0 #C4B5FD",
          }}
        >
          {xpReward.levelUp ? "Level Up!! 🚀" : "Awesome!!"}
        </h2>

        <h2
          className=" font-extrabold"
          style={{
            fontFamily: "'Baloo 2', cursive",
            fontSize: "18px",
            color: "#FF6F02",
            textShadow: "1px 2px 0 #C4B5FD",
          }}
        >
          {actionData.icon} {actionData.title}{" "}
          {actionData.title === "Quiz Completed" && (
            <span className="text-[#72c810]">({xpReward.characterName})</span>
          )}
        </h2>

        <p
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 700,
            color: "#6B7280",
            fontSize: "14px",
          }}
        >
          You earned
        </p>

        <div
          style={{
            fontFamily: "'Baloo 2', cursive",
            fontSize: "52px",
            fontWeight: 800,
            color: "#16A34A",
            lineHeight: 1,
            textShadow: "3px 4px 0 #86EFAC",
            animation: "xpBounce 0.7s 0.4s cubic-bezier(.36,1.8,.5,1) both",
          }}
        >
          +{xpReward.earnedXp} <span style={{ fontSize: "26px" }}>XP</span>
        </div>

        {/* Stats */}
        <div
          className="my-4 flex items-center justify-around rounded-[20px] px-4 py-3"
          style={{
            background: "linear-gradient(135deg, #EDE9FE, #DDD6FE)",
            border: "3px solid #C4B5FD",
          }}
        >
          <div className="flex flex-col items-center gap-0.5">
            <img src="/xp/total_xp.png" alt="" className="w-8 h-8" />
            <span
              style={{
                fontFamily: "'Baloo 2', cursive",
                fontSize: "20px",
                fontWeight: 800,
                color: "#5B21B6",
              }}
            >
              {xpReward.totalXp}
            </span>
            <span
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "11px",
                fontWeight: 800,
                color: "#7C3AED",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Total XP
            </span>
          </div>
          <div
            style={{
              width: "2px",
              height: "44px",
              background: "#C4B5FD",
              borderRadius: "4px",
            }}
          />
          <div className="flex flex-col items-center gap-0.5">
            <img src="/xp/level.png" alt="" className="w-8 h-8" />
            <span
              style={{
                fontFamily: "'Baloo 2', cursive",
                fontSize: "20px",
                fontWeight: 800,
                color: "#5B21B6",
              }}
            >
              {xpReward.level}
            </span>
            <span
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "11px",
                fontWeight: 800,
                color: "#7C3AED",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Level
            </span>
          </div>
        </div>

        {/* XP Progress bar */}
        <div className="mb-5 text-left">
          <div className="flex justify-between items-center mb-1.5">
            <span
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "11px",
                fontWeight: 800,
                color: "#7C3AED",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              {xpReward.levelUp
                ? `🎉 Level ${xpReward.level} Unlocked!`
                : `Progress to Level ${xpReward.level + 1}`}
            </span>
            <span
              style={{
                fontFamily: "'Baloo 2', cursive",
                fontSize: "13px",
                fontWeight: 800,
                color: "#5B21B6",
              }}
            >
              {xpInLevel} / {XP_PER_LEVEL}
            </span>
          </div>
          <div
            className="w-full overflow-hidden relative"
            style={{
              height: "18px",
              background: "#E9D5FF",
              borderRadius: "50px",
              border: "2px solid #C4B5FD",
            }}
          >
            <div
              ref={barRef}
              className={
                xpReward.levelUp ? "xp-bar-fill levelup-flash" : "xp-bar-fill"
              }
              style={{
                height: "100%",
                borderRadius: "50px",
                width: "0%",
                background: "linear-gradient(90deg, #A855F7, #7C3AED)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* shine */}
              <div
                style={{
                  position: "absolute",
                  top: "2px",
                  left: 0,
                  right: 0,
                  height: "5px",
                  background: "rgba(255,255,255,0.35)",
                  borderRadius: "50px",
                }}
              />
            </div>
          </div>
          {!xpReward.levelUp && (
            <p
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "11px",
                fontWeight: 700,
                color: "#9333EA",
                marginTop: "5px",
                textAlign: "right",
              }}
            >
              {xpToNext} XP to next level
            </p>
          )}
        </div>

        <button
          onClick={onClose}
          className="w-full rounded-full text-white font-extrabold transition-all active:translate-y-[3px]"
          style={{
            fontFamily: "'Baloo 2', cursive",
            fontSize: "19px",
            padding: "12px 40px",
            background: "linear-gradient(180deg, #A855F7 0%, #7C3AED 100%)",
            border: "none",
            boxShadow: "0 5px 0 #5B21B6",
            cursor: "pointer",
          }}
        >
          Keep Going! 🎉
        </button>
        {showGuide && (
          <XPGuideModal
            isOpen={showGuide}
            onClose={() => setShowGuide(false)}
          />
        )}
      </div>
    </div>
  );
};

export default XPRewardModal;
