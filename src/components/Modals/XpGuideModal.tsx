type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const XPGuideModal = ({ isOpen, onClose }: Props) => {
  if (!isOpen) return null;

  const rewards = [
    { icon: "🎉", title: "Join ToonLand", xp: 100 },
    { icon: "🎨", title: "Create Avatar", xp: 20 },
    { icon: "⭐", title: "Pick Favorites", xp: 30 },
    { icon: "🧠", title: "Complete Quizzes", xp: 40 },
    { icon: "🔥", title: "Daily Login", xp: 10 },
  ];

  return (
    <div className="fixed inset-0 z-[100000] flex items-center justify-center bg-black/60">
      <div className="w-[420px] rounded-[30px] bg-white p-6 border-4 border-yellow-300 shadow-xl">
        <h2 className="text-center text-3xl font-bold text-purple-600">
          🌟 XP Adventure Guide
        </h2>

        <p className="text-center text-gray-500 mt-2">
          Complete activities and collect XP!
        </p>

        <div className="mt-5 space-y-3">
          {rewards.map((reward) => (
            <div
              key={reward.title}
              className="flex items-center justify-between rounded-xl bg-purple-50 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{reward.icon}</span>
                <span className="font-bold text-[#421E26]">{reward.title}</span>
              </div>

              <span className="font-extrabold text-green-600">
                +{reward.xp} XP
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-xl bg-yellow-100 p-4 text-center">
          <p className="font-bold text-orange-600">
            🚀 Every 1000 XP unlocks a new level!
          </p>
        </div>

        <button
          onClick={onClose}
          className="mt-5 w-full rounded-full bg-purple-600 py-3 text-white font-bold"
        >
          Let's Play! 🎉
        </button>
      </div>
    </div>
  );
};

export default XPGuideModal;
