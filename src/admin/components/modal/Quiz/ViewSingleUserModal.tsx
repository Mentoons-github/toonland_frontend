import { X, Shield, Star, Trophy, Ban, CheckCircle } from "lucide-react";
import type { User } from "../../../../Types/userTypes";
import { CHARACTERS } from "../../../../constants/characters";

interface ViewSingleUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
}

const ViewSingleUserModal = ({
  isOpen,
  onClose,
  user,
}: ViewSingleUserModalProps) => {
  if (!isOpen || !user) return null;

  const favouriteCharacters =
    user?.favouriteCharacters
      ?.map((id) => CHARACTERS.find((char) => char.id === id))
      .filter(Boolean) || [];

  const favouriteSlots = [...favouriteCharacters];
  while (favouriteSlots.length < 3) favouriteSlots.push(undefined);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border-4 border-yellow-300 bg-linear-to-br from-sky-100 via-pink-100 to-yellow-100 shadow-2xl">
        {/* Header */}
        <div className="relative bg-linear-to-r from-sky-500 via-cyan-400 to-blue-500 px-8 py-8 text-white">
          <button
            onClick={onClose}
            className="absolute right-5 top-5 rounded-full bg-white/20 p-2 transition hover:bg-white/30"
          >
            <X size={20} />
          </button>

          <div className="flex flex-col items-center">
            <div className="rounded-full border-4 border-white bg-white p-1 shadow-lg">
              <img
                src={user.avatar || "/default-avatar.png"}
                alt={user.userName}
                className="h-28 w-28 rounded-full object-cover"
              />
            </div>

            <h2 className="mt-4 text-3xl font-extrabold">{user.userName}</h2>

            <p className="text-blue-100">{user.email}</p>
          </div>
        </div>

        {/* Body */}
        <div className="grid gap-5 p-8 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-5 shadow">
            <h3 className="mb-4 text-lg font-bold text-sky-600">Player Info</h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>🎖 Level</span>
                <span className="font-bold">{user.level}</span>
              </div>

              <div className="flex items-center justify-between">
                <span>
                  <Trophy className="mr-1 inline" size={18} />
                  XP
                </span>
                <span className="font-bold">{user.xp}</span>
              </div>

              <div className="flex items-center justify-between">
                <span>
                  <Shield className="mr-1 inline" size={18} />
                  Role
                </span>

                <span
                  className={`rounded-full px-4 py-1 text-sm font-bold ${
                    user.role === "admin"
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {user.role}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span>Status</span>

                {user.isBlocked ? (
                  <span className="flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-red-600">
                    <Ban size={16} />
                    Blocked
                  </span>
                ) : (
                  <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-green-600">
                    <CheckCircle size={16} />
                    Active
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-pink-600">
              <Star size={20} />
              Favourite Characters
            </h3>

            {user.favouriteCharacters.length > 0 ? (
              <div className="flex  gap-3">
                {favouriteCharacters.map((character) => (
                  <span
                    key={character?.id}
                    className="rounded-full flex flex-col items-center justify-center  px-4 py-2 text-sm font-semibold text-yellow-800 "
                  >
                    <img
                      src={character?.image}
                      alt={character?.name}
                      className="w-16 h-16  rounded-full"
                    />
                    <h3 className="mt-3  font-bold ">
                       {character?.name}
                    </h3>
                  </span>
                ))}
              </div>
            ) : (
              <div className="rounded-xl bg-gray-100 p-4 text-center text-gray-500">
                No favourite characters yet.
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t bg-white px-8 py-5">
          <button
            onClick={onClose}
            className="rounded-xl bg-sky-500 px-6 py-2 font-semibold text-white transition hover:bg-sky-600"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewSingleUserModal;
