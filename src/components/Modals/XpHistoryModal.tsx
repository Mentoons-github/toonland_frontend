import { useEffect } from "react";
import { XP_MESSAGES } from "../../constants/xpConstants";
import type { UserXpHistory } from "../../Types/xpTypes";

interface Props {
  onClose: () => void;
  userXpHistroy: UserXpHistory[];
  totalXp?: number;
  level: number;
}

const XpHistoryModal = ({ onClose, userXpHistroy, totalXp, level }: Props) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center px-5 bg-black/50 backdrop-blur-sm">
      <div className="relative bg-white rounded-[35px] w-[95%] max-w-lg max-h-[85vh] overflow-y-auto border-[6px] border-yellow-300 hide-scrollbar animate-[popup_.35s_ease]">
        <button
          onClick={onClose}
          className=" absolute top-0 right-0  w-10 h-10  rounded-full bg-[#FF5C8A] border-3  border-[#FFF9D7] shadow-[4px_4px_0px_#D52E5C] text-white text-3xl  font-bold  hover:rotate-12 hover:scale-110 transition-all duration-300 z-50"
        >
          ×
        </button>

        <div className="bg-gradient-to-r from-yellow-300 to-orange-300 py-5 md:text-center">
          <h2 className="text-2xl md:text-3xl font-black text-purple-700">
            📜 Toon Points History
          </h2>
        </div>

        <div className="p-5 overflow-y-auto max-h-[500px] space-y-4 hide-scrollbar">
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white p-3 text-center shadow-md">
              <div className="text-3xl">⭐</div>
              <p className="text-xs font-bold text-gray-500">Total TP</p>
              <h3 className="text-2xl font-black text-yellow-500">
                {totalXp ?? 0}
              </h3>
            </div>

            <div className="rounded-2xl bg-white p-3 text-center shadow-md">
              <div className="text-3xl">🏅</div>
              <p className="text-xs font-bold text-gray-500">Level</p>
              <h3 className="text-2xl font-black text-purple-600">{level}</h3>
            </div>

            <div className="rounded-2xl bg-white p-3 text-center shadow-md">
              <div className="text-3xl">📖</div>
              <p className="text-xs font-bold text-gray-500">Activities</p>
              <h3 className="text-2xl font-black text-green-600">
                {userXpHistroy.length}
              </h3>
            </div>
          </div>
          {userXpHistroy.length === 0 ? (
            <p className="text-center font-bold">No XP earned yet!</p>
          ) : (
            userXpHistroy?.map((item, index) => {
              const actionData = XP_MESSAGES[
                item.action as keyof typeof XP_MESSAGES
              ] || {
                title: "Toon Points",
                icon: "⭐",
              };
              return (
                <div
                  key={index}
                  className="bg-yellow-50 border-4 border-yellow-300 rounded-3xl p-4 shadow-md"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-black text-lg">
                        {actionData.icon} {actionData.title}
                      </h3>

                      {item.character && (
                        <p className="text-pink-600 font-bold">
                          Character: {item.character}
                        </p>
                      )}

                      <p className="text-gray-500 text-sm">
                        {new Date(item.createdAt)
                          .toLocaleDateString("en-GB")
                          .replace(/\//g, "-")}
                      </p>
                    </div>

                    <div className="text-2xl font-black text-green-600">
                      +{item.points} XP
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default XpHistoryModal;
