import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { addAvatarThunk } from "../../features/redux/user/userThunk";
import { toast } from "sonner";
import { resetUserSlice } from "../../features/redux/user/userSlice";
import type { Avatar } from "../../Types/character";
import { avatars } from "../../constants/avatar";

const ChooseAvatharModal = ({ onClose }: { onClose: () => void }) => {
  const dispatch = useAppDispatch();
  const { error, loading, message, success } = useAppSelector(
    (state) => state.user,
  );
  const [selectedCharacter, setSelectedCharacter] = useState<Avatar | null>(
    null,
  );

  useEffect(() => {
    if (success) {
      toast.success(message);
      dispatch(resetUserSlice());
      onClose();
    }
    if (error) {
      toast.error(error);
    }
  }, [dispatch, error, message, success]);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const onSelect = () => {
    dispatch(addAvatarThunk(selectedCharacter?.url as string));
  };
  return (
    <div className="fixed inset-0 z-[9999] bg-black/40 backdrop-blur-sm flex justify-center items-center p-6">
      <div className="bg-[#4BD9FE] p-2 rounded-[48px] shadow-[0_0_25px_#4BD9FE]">
        <div className="bg-[#FFD93D] p-2 rounded-[44px]">
          <button
            onClick={onClose}
            className=" absolute top-6 right-6 w-16 h-16 rounded-full bg-[#FF5C8A] border-[5px] border-[#FFF9D7] shadow-[4px_4px_0px_#D52E5C] text-white text-4xl font-extrabold hover:rotate-12 hover:scale-110 transition-all duration-300 "
          >
            ×
          </button>
          <div className="relative bg-[#FFFBE5] border-[6px] border-[#E22754] rounded-[40px] w-[900px] max-h-[90vh] overflow-y-auto hide-scrollbar p-8">
            <h2 className="text-center text-4xl font-bold text-[#E22754] mb-8">
              🌟 Choose Your Avatar 🌟
            </h2>

            <div className="grid grid-cols-4 gap-8">
              {avatars.map((item) => (
                <div
                  key={item.name}
                  onClick={() => setSelectedCharacter(item)}
                  className={` cursor-pointer flex flex-col items-center p-4 rounded-3xl transition-all duration-300
                        ${
                          selectedCharacter?.name === item.name
                            ? "bg-yellow-100 scale-110 shadow-[0_0_30px_#FFD93D]"
                            : "hover:scale-105"
                        }
                      `}
                >
                  <div className="relative ">
                    <img
                      src={item.image}
                      className="w-40 h-40 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400"
                    />

                    {selectedCharacter?.name === item.name && (
                      <div className="absolute -top-3 -right-3 text-4xl animate-bounce">
                        ❤️
                      </div>
                    )}
                  </div>

                  <h2 className="mt-3 text-xl font-bold text-[#E22754] capitalize [text-shadow:1px_2px_0_#4BD9FE]">
                    {item.name.replace("_", " & ")}
                  </h2>
                  <h4 className=" font-semibold text-[#E22754]">
                    The {item.animal}
                  </h4>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-8 mt-8">
              <button
                onClick={onClose}
                className="bg-red-500 text-white px-8 py-3 rounded-full text-xl font-bold hover:scale-110 transition-all duration-300"
              >
                Select Later
              </button>

              <button
                className="bg-green-500 text-white px-8 py-3 rounded-full text-xl font-bold hover:scale-110 transition-all duration-300"
                onClick={onSelect}
              >
                {loading ? "Saving..." : "Save ⭐"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChooseAvatharModal;
