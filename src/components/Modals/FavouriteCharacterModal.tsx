import { useEffect, useState } from "react";
import { CHARACTERS } from "../../constants/characters";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { addFavouriteCharacterThunk } from "../../features/redux/user/userThunk";
import { resetUserSlice } from "../../features/redux/user/userSlice";
import { showErrorToast, showSuccessToast } from "../../utils/toast";

type Props = {
  onClose: () => void;
  alreadySelected?: (string | undefined)[];
};

const FavouriteCharacterModal = ({ onClose, alreadySelected }: Props) => {
  const [selectedCharacters, setSelectedCharacters] = useState<string[]>(
    alreadySelected?.filter((v): v is string => !!v) || [],
  );
  const dispatch = useAppDispatch();
  const { error, loading, message, success } = useAppSelector(
    (state) => state.user,
  );

  const hasChanges = (() => {
    const original = [...(alreadySelected ?? [])]
      .filter((id): id is string => !!id)
      .sort();

    const current = [...selectedCharacters].sort();

    return JSON.stringify(original) !== JSON.stringify(current);
  })();

  useEffect(() => {
    if (success) {
      showSuccessToast("Wow!", message);
      dispatch(resetUserSlice());
      onClose();
    }
    if (error) {
      showErrorToast("Oops!", error);
      dispatch(resetUserSlice());
    }
  }, [dispatch, error, message, onClose, success]);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const onSave = () => {
    dispatch(addFavouriteCharacterThunk(selectedCharacters));
  };

  return (
    <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm flex justify-center items-center  md:p-6">
      <div className="bg-[#4BD9FE] p-1 md:p-2 rounded-[20px] md:rounded-[48px] shadow-[0_0_25px_#4BD9FE]">
        <div className="bg-[#FFD93D] p-1 md:p-2 rounded-[20px] md:rounded-[44px]">
          <button
            onClick={onClose}
            className=" absolute top-3 right-3 lg:top-6 lg:right-6 w-10 h-10 lg:w-16 lg:h-16 rounded-full bg-[#FF5C8A] border-[5px] border-[#FFF9D7] shadow-[4px_4px_0px_#D52E5C] text-white text-2xl lg:text-4xl font-extrabold hover:rotate-12 hover:scale-110 transition-all duration-300 z-50"
          >
            ×
          </button>
          <div className="relative bg-[#FFFBE5] border-[4px] md:border-[8px] border-[#E22754] rounded-[20px] md:rounded-[40px] w-full max-w-6xl max-h-[90vh] overflow-y-auto hide-scrollbar p-2 md:p-5 lg:p-10 shadow-[0_0_40px_rgba(226,39,84,0.4)]">
            <h2 className="text-center text-xl md:text-3xl lg:text-4xl font-black text-[#E22754] mb-2 ">
              🌟 Choose Your Favourite Characters 🌟
            </h2>

            <p className="text-center text-gray-600 text-sm md:text-lg mb-8">
              Pick up to{" "}
              <span className="font-bold text-pink-500">3 best friends</span> to
              join your adventure!
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 lg:gap-8">
              {CHARACTERS.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    if (selectedCharacters.includes(item.id)) {
                      // Remove if already selected
                      setSelectedCharacters(
                        selectedCharacters.filter((x) => x !== item.id),
                      );
                    } else if (selectedCharacters.length < 3) {
                      // Add only if less than 3 are selected
                      setSelectedCharacters([...selectedCharacters, item.id]);
                    }
                  }}
                  className={`flex flex-col items-center rounded-[15px] lg:rounded-[28px] border-2 lg:border-[5px] p-2 lg:p-5 cursor-pointer transition-all duration-300 shadow-lg hover:-translate-y-2 hover:scale-105 ${
                    selectedCharacters.includes(item.id)
                      ? "border-pink-500 bg-pink-50 scale-105 shadow-[0_0_25px_#FF69B4] "
                      : "border-yellow-300 bg-white"
                  } x`}
                >
                  <div className="relative">
                    <img
                      src={item.image}
                      className="w-32 h-32 object-contain drop-shadow-lg"
                    />

                    {selectedCharacters.includes(item.id) && (
                      <div className="absolute -top-2 -right-2 text-3xl animate-pulse">
                        ❤️
                      </div>
                    )}
                  </div>

                  <h2 className="mt-3 text-2xl font-black text-[#E22754] text-center">
                    {item.name}
                  </h2>

                  <h4 className="text-lg font-bold text-blue-500">
                    The {item.animal}
                  </h4>

                  <p className="text-sm text-gray-600 text-center mt-2 px-2 leading-5">
                    {item.intelligence} Intelligence
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-4 lg:gap-8 mt-4 lg:mt-8">
              <button
                onClick={onClose}
                className="bg-red-500 text-white px-4 py-2 md:px-8 md:py-3 rounded-2xl lg:rounded-full text-xl font-bold hover:scale-110 transition-all duration-300"
              >
                Close
              </button>

              <button
                className="bg-green-500 disabled:bg-green-200 text-white px-4 py-2 md:px-8 md:py-3 rounded-2xl lg:rounded-full text-xl font-bold hover:scale-110 transition-all duration-300"
                onClick={onSave}
                disabled={!hasChanges}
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

export default FavouriteCharacterModal;
