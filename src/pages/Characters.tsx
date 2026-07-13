import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import "../css/Character.css";
import FavouriteCharacterModal from "../components/Modals/FavouriteCharacterModal";
import CharacterIntro from "../components/Character/CharacterIntro";
import { useAppSelector } from "../hooks/reduxHooks";
import SignInModal from "../components/Modals/SignInModal";

const Characters = () => {
  const [showFavouriteModal, setShowFavouriteModal] = useState(false);
  const [singinModal, setSigninModal] = useState<boolean>(false);
  const { user } = useAppSelector((state) => state.user);
  const navigate = useNavigate();

  const handleTakeQuiz = (characterId: string) => {
    if (user) {
      navigate(`/quiz/${characterId}`);
    } else {
      setSigninModal(true);
    }
  };

  const handleFavouriteCharacter = () => {
    if (user) {
      setShowFavouriteModal(true);
    } else {
      setSigninModal(true);
    }
  };

  return (
    <div
      className="w-full min-h-screen bg-cover bg-center p-2"
      style={{
        backgroundImage: "url('/Home/jungle.jpeg')",
        backgroundSize: "100% 100%",
      }}
    >
      <BackButton />

      <div className=" w-full z-10">
        <div className="flex justify-center">
          <img
            src="/Logo/logo.png"
            alt=""
            className="w-40 lg:w-72"
            onClick={() => navigate("/")}
          />
        </div>

        <CharacterIntro handleTakeQuiz={handleTakeQuiz} />

        <div className="mt-6 lg:mt-16 grid grid-cols-2 md:flex justify-center gap-4 md:gap-6 lg:gap-12 pb-10 ">
          <div
            onClick={handleFavouriteCharacter}
            className="cursor-pointer bg-[#FFF5A5] border-2 md:border-[3px] lg:border-[5px] border-[#E22754] rounded-[15px] lg:rounded-[35px] px-4 py-2 md:px-6 lg:px-10 lg:py-6 shadow-[4px_4px_0px_#D4A017] md:shadow-[6px_6px_0px_#D4A017] lg:shadow-[8px_8px_0px_#D4A017] hover:scale-105 hover:rotate-2 transition"
          >
            <div className="flex flex-col items-center">
              <h2 className="md:text-2xl lg:text-3xl font-bold text-[#E22754]">
                My Favourite
              </h2>

              <p className="text-sm md:text-lg lg:text-xl font-semibold text-[#7A4B00]">
                Pick Your Hero!
              </p>
            </div>
          </div>

          <div
            onClick={() => navigate("/blogs")}
            className="cursor-pointer bg-[#A8F3FF] border-2 md:border-[3px] lg:border-[5px] border-[#0088CC] rounded-[15px] lg:rounded-[35px] px-4 py-2 lg:px-10 lg:py-6 shadow-[4px_4px_0px_#3AB9E6] md:shadow-[6px_6px_0px_#3AB9E6] lg:shadow-[8px_8px_0px_#3AB9E6] hover:scale-105 transition"
          >
            <div className="flex flex-col items-center">
              {/* <img src="/common/book.png" className="w-20" alt="" /> */}

              <h2 className="md:text-2xl lg:text-3xl font-bold text-[#0088CC]">
                Toonland Blog
              </h2>

              <p className="text-sm md:text-lg lg:text-xl font-semibold text-[#004D73]">
                Fun And Interactions!
              </p>
            </div>
          </div>

          <div
            onClick={() => navigate("/stories")}
            className="cursor-pointer col-span-2 bg-[#FFD6F5] border-2 md:border-[3px] lg:border-[5px] border-[#B63FA8] rounded-[15px] lg:rounded-[35px] px-4 py-2 lg:px-10 lg:py-6 shadow-[4px_4px_0px_#E88FDD] md:shadow-[6px_6px_0px_#E88FDD] lg:shadow-[8px_8px_0px_#E88FDD] hover:scale-105 hover:-rotate-2 transition-all duration-300"
          >
            <div className="flex flex-col items-center">
              {/* <img
                src="/common/story_book.png"
                className="w-20 hover:rotate-6 transition-all duration-300"
                alt=""
              /> */}

              <h2 className="md:text-2xl lg:text-3xl font-bold text-[#B63FA8] ">
                Toonland Stories
              </h2>

              <p className="text-sm md:text-lg lg:text-xl font-semibold text-[#7B2C74]">
                Magical Tales & Adventures!
              </p>
            </div>
          </div>
        </div>
      </div>
      {showFavouriteModal && (
        <FavouriteCharacterModal
          alreadySelected={user?.favouriteCharacters}
          onClose={() => setShowFavouriteModal(false)}
        />
      )}
      {singinModal && <SignInModal onClose={() => setSigninModal(false)} />}
    </div>
  );
};

export default Characters;
