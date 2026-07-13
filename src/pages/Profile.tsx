import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import ChooseAvatharModal from "../components/Modals/ChooseAvatarModal";
import BackButton from "../components/BackButton";
import { CHARACTERS } from "../constants/characters";
import FavouriteCharacterModal from "../components/Modals/FavouriteCharacterModal";
import { logoutThunk } from "../features/redux/auth/authThunk";
import { useNavigate } from "react-router-dom";
import { getUserXpPointHistoryThunk } from "../features/redux/xpPoints/xpPointThunk";
import XpHistoryModal from "../components/Modals/XpHistoryModal";
import LogoutModal from "../components/Modals/LogoutModal";
import { avatars } from "../constants/avatar";
import { BiCheck, BiPencil, BiX } from "react-icons/bi";
import { editUserNameThunk } from "../features/redux/user/userThunk";
import { showErrorToast, showSuccessToast } from "../utils/toast";

const XP_PER_LEVEL = 1000;

const Profile = () => {
  const [avatarModalOpen, setAvatarModalOpen] = useState<boolean>(false);
  const [favouriteModalOpen, setFavouriteModalOpen] = useState<boolean>(false);
  const dispatch = useAppDispatch();
  const { logoutSuccess } = useAppSelector((state) => state.auth);
  const { userEditLoading } = useAppSelector((state) => state.user);
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.user);
  const { userXpHistroy } = useAppSelector((state) => state.xp_points);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [logoutModal, setLogoutModal] = useState<boolean>(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState(user?.userName || "");

  const handleEditName = () => {
    setEditedName(user?.userName ?? "");
    setIsEditingName(true);
  };

  const handleSaveName = async () => {
    const result = await dispatch(editUserNameThunk(editedName));

    if (editUserNameThunk.fulfilled.match(result)) {
      showSuccessToast("Amazing", result.payload);
      setIsEditingName(false);
    } else {
      showErrorToast("Oops", result.payload as string);
    }
  };
  useEffect(() => {
    dispatch(getUserXpPointHistoryThunk());
  }, []);

  useEffect(() => {
    if (logoutSuccess) {
      navigate("/", { replace: true });
    }
  }, [logoutSuccess, navigate]);

  const totalXP = user?.xp || 0;
  const level = Math.floor(totalXP / XP_PER_LEVEL) + 1;
  const xpInLevel = totalXP % XP_PER_LEVEL;
  const xpToNext = XP_PER_LEVEL - xpInLevel;
  const fillPct = (xpInLevel / XP_PER_LEVEL) * 100;

  const favouriteCharacters =
    user?.favouriteCharacters
      ?.map((id) => CHARACTERS.find((char) => char.id === id))
      .filter(Boolean) || [];

  const favouriteSlots = [...favouriteCharacters];
  while (favouriteSlots.length < 3) favouriteSlots.push(undefined);

  const handleLogout = () => {
    setLogoutModal(true);
    // dispatch(logoutThunk());
  };

  const avatar = avatars.find((ava) => ava.id === user?.avatar);

  return (
    <div
      className="min-h-screen md:p-8 font-auth"
      style={{
        backgroundImage: "url('/Quiz/bg6.avif')",
        backgroundSize: "100% 100%",
      }}
    >
      <BackButton />
      <div className="max-w-7xl mx-auto bg-[#604B58] md:rounded-[30px] px-0 pb-10">
        <div className="relative w-full mb-20">
          <div
            className="relative overflow-hidden h-[180px] md:h-[220px] bg-gradient-to-r from-[#483BA2] via-[#2132b1] to-[#381c71] shadow-2xl md:rounded-t-[30px]"
            style={{
              clipPath:
                "polygon(0% 0%,100% 0%,100% 100%,72% 100%,65% 78%,0% 78%)",
            }}
          >
            <button
              onClick={handleLogout}
              className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-full shadow-lg transition"
            >
              Logout
            </button>
          </div>

          <div className="absolute left-4 md:left-8 top-10 md:top-14 flex items-center gap-3 md:gap-8 w-[calc(100%-30px)] md:w-[calc(100%-64px)] ">
            {/* Avatar */}
            <div className="relative shrink-0">
              <div className="group cursor-pointer">
                <img
                  src={avatar?.image || "/characters/default_avatar.png"}
                  alt="avatar"
                  className="w-14 h-14 md:w-40 md:h-40 rounded-full border-2 md:border-[6px] border-white object-cover shadow-2xl bg-gradient-to-r from-blue-400 to-cyan-400"
                />
                <div
                  className="absolute inset-0 rounded-full bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  onClick={() => setAvatarModalOpen(true)}
                >
                  <button className="text-white font-bold px-4 py-2 rounded-full shadow-lg hover:scale-105 transition">
                    Change Avatar
                  </button>
                </div>
              </div>

              {/* Level badge */}
              <div className="absolute -bottom-2 md:bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-yellow-400 text-xs md:text-base px-2 md:px-5 py-1 rounded-full font-bold shadow-lg whitespace-nowrap">
                ⭐ Lv {level}
              </div>
            </div>

            {/* User Details */}
            <div className="flex-1 text-white mt-10 pt-4 ">
              <div className="flex justify-between  ">
                <div className="flex items-center gap-3">
                  {isEditingName ? (
                    <>
                      <input
                        value={editedName}
                        onChange={(e) => setEditedName(e.target.value)}
                        className="bg-white w-2/3 text-black rounded-lg px-1 md:px-3 py- text- md:text-2xl font-bold outline-none border-2 border-yellow-400"
                        autoFocus
                      />

                      {userEditLoading ? (
                        <div className="flex items-center justify-center">
                          <div className="h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600"></div>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            onClick={handleSaveName}
                            className="w-7 h-7 md:w-9 md:h-9 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center transition"
                          >
                            <BiCheck className="text-white text-xl" />
                          </button>

                          <button
                            onClick={() => {
                              setEditedName(user?.userName || "");
                              setIsEditingName(false);
                            }}
                            className="w-7 h-7 md:w-9 md:h-9 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center transition"
                          >
                            <BiX className="text-white text-xl" />
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <h1 className="text-xl md:text-4xl  font-black">
                        {user?.userName || "Fifi"}
                      </h1>

                      <button
                        onClick={handleEditName}
                        className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition"
                      >
                        <BiPencil className="text-white text-sm md:text-lg" />
                      </button>
                    </>
                  )}
                </div>
                <div
                  className={`flex items-center justify-end gap-3 ${isEditingName ? "hidden lg:block" : ""}`}
                >
                  <button
                    onClick={() => setShowHistory(true)}
                    className="bg-[#FFD93D] hover:scale-105 transition border-4 border-white shadow-lg rounded-full px-2 md:px-5 py-1 md:py-2 text-xs md:text-base font-black text-[#5B2C6F]"
                  >
                    ⭐ Toon Points Log
                  </button>
                </div>
              </div>

              {/* XP bar */}
              <div className="lg:mt-4 ">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm font-bold text-yellow-200">
                    Level {level} → {level + 1}
                  </span>
                  <span className="text-sm font-bold text-white/80">
                    {xpInLevel} / {XP_PER_LEVEL} TP
                  </span>
                </div>

                <div className="h-4 md:h-5 bg-white/20 rounded-full overflow-hidden border border-white/20">
                  <div
                    className="h-full rounded-full relative overflow-hidden transition-all duration-1000"
                    style={{
                      width: `${fillPct}%`,
                      background: "linear-gradient(90deg, #facc15, #f59e0b)",
                    }}
                  >
                    {/* shine strip */}
                    <div className="absolute top-1 left-0 right-0 h-1.5 bg-white/30 rounded-full" />
                  </div>
                </div>

                <div className="flex justify-between mt-1.5">
                  <span className="text-xs text-white/60">
                    Total: {totalXP} TP
                  </span>
                  <span className="text-xs font-bold text-yellow-300">
                    🚀 {xpToNext} TP to next level
                  </span>
                </div>
              </div>

              {/* Stat pills
              <div className="flex gap-3 mt-5 flex-wrap">
                <div className="bg-white/20 backdrop-blur-md rounded-xl px-4 py-2">
                  ⭐ 1200 Stars
                </div>
                <div className="bg-white/20 backdrop-blur-md rounded-xl px-4 py-2">
                  🏆 18 Badges
                </div>
                <div className="bg-white/20 backdrop-blur-md rounded-xl px-4 py-2">
                  🔥 12 Day Streak
                </div>
              </div> */}
            </div>
          </div>
        </div>

        {/* Bottom grid */}
        <div className="grid lg:grid-cols-2 gap-5 md:gap-8 md:mt-32 px-3 md:px-10">
          {/* Achievements */}
          <div className="bg-[#FFD93D] rounded-3xl md:rounded-[35px] p-4 md:p-8 border-3 md:border-[5px] border-[#421E26] shadow-[8px_8px_0px_#421E26] hover:scale-102 transition-all duration-300 hover:-translate-y-2 cursor-pointer">
            <h2 className="text-xl md:text-3xl font-bold text-blue-700 mb-6">
              🏅 Achievement Badges
            </h2>
            <div className="grid grid-cols-4 gap-5 text-4xl md:text-6xl">
              <div>⭐</div>
              <div>🎨</div>
              <div>📚</div>
              <div>🎁</div>
              <div>🦁</div>
              <div>🐼</div>
              <div>🦊</div>
              <div>🏆</div>
            </div>
          </div>

          {/* Favourite Friends */}
          <div className="bg-[#95E1D3] rounded-3xl md:rounded-[35px] p-3 md:p-8 border-3 md:border-[5px] border-[#421E26] shadow-[8px_8px_0px_#421E26] hover:scale-102 transition-all duration-300 hover:-translate-y-2 cursor-pointer">
            <h2 className="text-xl md:text-3xl font-bold text-pink-500 mb-6">
              ❤️ My Favourite Friends
            </h2>
            <div className="grid grid-cols-3 gap-2 md:gap-5">
              {favouriteSlots.map((character, index) =>
                character ? (
                  <div
                    key={character.id}
                    onClick={() => setFavouriteModalOpen(true)}
                    className="bg-[#FF8FAB] border-2 md:border-4 border-[#FFD93D] rounded-xl md:rounded-3xl p-2 md:p-4 flex flex-col items-center shadow-lg hover:scale-105 transition"
                  >
                    <img
                      src={character.image}
                      alt={character.name}
                      className="w-20 h-20 md:w-28 md:h-28 rounded-full"
                    />
                    <h3 className="mt-3 text-xl font-bold text-white">
                      {character.name}
                    </h3>
                  </div>
                ) : (
                  <div
                    key={index}
                    onClick={() => setFavouriteModalOpen(true)}
                    className="bg-yellow-100 border-2 md:border-4 border-dashed border-pink-300 rounded-xl md:rounded-3xl p-2 md:p-4 flex flex-col items-center justify-center hover:scale-105 transition cursor-pointer"
                  >
                    <div className="text-2xl md:text-4xl">➕</div>
                    <p className="mt-2 text-sm md:text-lg font-bold text-pink-500">
                      Add Favorite
                    </p>
                    <p className="text-[10px] md:text-xs text-gray-500 md:text-center mt-1">
                      Pick your favourite ToonLand friend!
                    </p>
                  </div>
                ),
              )}
            </div>
            {favouriteCharacters.length === 0 && (
              <p className="text-center mt-6 text-lg font-bold text-purple-700">
                🌈 You haven't picked any favourite friends yet!
              </p>
            )}
          </div>
        </div>

        {/* Next Reward */}
        <div className="bg-gradient-to-r from-purple-500 relative to-pink-500 rounded-3xl md:rounded-[35px] shadow-2xl mt-8 p-4 md:p-8 text-white mb-10 mx-4 md:mx-10">
          <div>
            <button></button>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold">🎁 Next Reward</h2>
          <p className="mt-3 text-base md:text-xl">
            Collect <b>{xpToNext} more XP</b> to reach{" "}
            <span className="text-yellow-300">Level {level + 1} 🚀</span>
          </p>
          <div className="w-full h-5 bg-white/30 rounded-full mt-6 overflow-hidden border border-white/20">
            <div
              className="h-full rounded-full relative overflow-hidden"
              style={{
                width: `${fillPct}%`,
                background: "linear-gradient(90deg, #facc15, #f59e0b)",
              }}
            >
              <div className="absolute top-1 left-0 right-0 h-1.5 bg-white/30 rounded-full" />
            </div>
          </div>
          <div className="flex justify-between mt-2 text-sm text-white/70">
            <span>{xpInLevel} XP</span>
            <span>{XP_PER_LEVEL} XP</span>
          </div>
        </div>
      </div>

      {avatarModalOpen && (
        <ChooseAvatharModal onClose={() => setAvatarModalOpen(false)} />
      )}
      {favouriteModalOpen && (
        <FavouriteCharacterModal
          alreadySelected={favouriteCharacters.map((char) => char?.id)}
          onClose={() => setFavouriteModalOpen(false)}
        />
      )}

      {showHistory && (
        <XpHistoryModal
          onClose={() => setShowHistory(false)}
          level={level}
          totalXp={user?.xp}
          userXpHistroy={userXpHistroy}
        />
      )}

      {logoutModal && (
        <LogoutModal
          onCancel={() => setLogoutModal(false)}
          onConfirm={() => dispatch(logoutThunk())}
          favCharacter={favouriteCharacters}
        />
      )}
    </div>
  );
};

export default Profile;
