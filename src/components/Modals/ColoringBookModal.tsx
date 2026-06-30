const ColoringBookModal = ({ onClose }: { onClose: () => void }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className=" relative bg-[#FFF8E7] border-[8px] border-[#FFD93D] rounded-[40px] shadow-[0_12px_0_#F59E0B] p-6 md:p-8 w-[92%] max-w-2xl flex flex-col md:flex-row items-center gap-6 animate-[popup_.40s_ease]">
        {/* Floating Stars */}
        <span className="absolute top-3 left-4 text-2xl animate-pulse">✨</span>

        <span className="absolute top-4 right-5 text-3xl animate-pulse">
          ⭐
        </span>

        <span className="absolute bottom-4 left-8 text-2xl animate-pulse">
          🌈
        </span>

        {/* Preview */}
        <div className="relative">
          <img
            src="/common/coloring_book.png"
            alt="Coloring Book"
            className="w-40 md:w-56 rounded-3xl border-4 border-white shadow-lg rotate-[-5deg]"
          />

          <div className="absolute -top-3 -right-3 text-4xl animate-pulse">
            🎨
          </div>
        </div>

        {/* Content */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-black text-[#FF6B6B]">
            🎁 FREE Coloring Book!
          </h2>

          <p className="mt-3 text-lg font-bold text-[#5B3A8E]">
            Color your favorite ToonLand characters and create amazing artwork!
          </p>

          <div className="mt-4 space-y-2 text-left font-bold text-[#603913]">
            <p>🎨 Meet your favorite ToonLand friends</p>
            <p>🖍️ Fill them with amazing colors</p>
            <p>⭐ Create your own colorful adventures</p>
            <p>🌈 Every page is waiting for your imagination!</p>
          </div>

          <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-6">
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-full bg-gray-200 font-black hover:scale-105 transition-all
            "
            >
              Maybe Later
            </button>

            <a
              href="/downloads/toonland-coloring-book.pdf"
              download="ToonLand-Coloring-Book.pdf"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#FFD93D] to-[#FFB703] text-[#421E26] font-black border-4 border-white shadow-[0_4px_0_#E76F51] hover:scale-110 transition-all"
            >
              🎁 Download Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColoringBookModal;
