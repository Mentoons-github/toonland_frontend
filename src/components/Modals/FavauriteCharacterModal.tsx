import { useEffect, useState } from "react";

type Props = {
  onClose: () => void;
};

const characters = [
  { name: "fifi", image: "/characters/fifi.png" },
  { name: "tubby", image: "/characters/tubby.png" },
  { name: "lulu", image: "/characters/lulu.png" },
  { name: "toto", image: "/characters/toto.png" },
  { name: "kuma", image: "/characters/kuma.png" },
  { name: "rio", image: "/characters/rio.png" },
  { name: "nala", image: "/characters/nala.png" },
  { name: "stella_bella", image: "/characters/stella bella.png" },
  { name: "nubby", image: "/characters/nubby.png" },
];

const FavauriteCharacterModal = ({ onClose }: Props) => {
  const [selectedCharacters, setSelectedCharacters] = useState<string[]>([]);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm flex justify-center items-center p-6">
      <div className="bg-[#4BD9FE] p-2 rounded-[48px] shadow-[0_0_25px_#4BD9FE]">
        <div className="bg-[#FFD93D] p-2 rounded-[44px]">
          <button
            onClick={onClose}
            className=" absolute top-6 right-6 w-16 h-16 rounded-full bg-[#FF5C8A] border-[5px] border-[#FFF9D7] shadow-[4px_4px_0px_#D52E5C] text-white text-4xl font-extrabold hover:rotate-12 hover:scale-110 transition-all duration-300 z-50"
          >
            ×
          </button>
          <div className="relative bg-[#FFFBE5] border-[6px] border-[#E22754] rounded-[40px] w-[900px] max-h-[90vh] overflow-y-auto hide-scrollbar p-8">
            <h2 className="text-center text-4xl font-bold text-[#E22754] mb-8">
              🌟 Choose Your Favourite Character 🌟
            </h2>

            <div className="grid grid-cols-3 gap-8">
              {characters.map((item) => (
                <div
                  key={item.name}
                  onClick={() => {
                    if (selectedCharacters.includes(item.name)) {
                      setSelectedCharacters(
                        selectedCharacters.filter((x) => x !== item.name),
                      );
                    } else {
                      setSelectedCharacters([...selectedCharacters, item.name]);
                    }
                  }}
                  className={` cursor-pointer flex flex-col items-center p-4 rounded-3xl transition-all duration-300
                        ${
                          selectedCharacters.includes(item.name)
                            ? "bg-yellow-100 scale-110 shadow-[0_0_30px_#FFD93D]"
                            : "hover:scale-105"
                        }
                      `}
                >
                  <div className="relative">
                    <img src={item.image} className="w-40" />

                    {selectedCharacters.includes(item.name) && (
                      <div className="absolute -top-3 -right-3 text-4xl animate-bounce">
                        ❤️
                      </div>
                    )}
                  </div>

                  <h2 className="mt-3 text-xl font-bold text-[#E22754] capitalize [text-shadow:1px_2px_0_#4BD9FE]">
                    {item.name.replace("_", " & ")}
                  </h2>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-8 mt-8">
              <button
                onClick={onClose}
                className="bg-red-500 text-white px-8 py-3 rounded-full text-xl font-bold hover:scale-110 transition-all duration-300"
              >
                Close
              </button>

              <button className="bg-green-500 text-white px-8 py-3 rounded-full text-xl font-bold hover:scale-110 transition-all duration-300">
                Save ⭐
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FavauriteCharacterModal;
