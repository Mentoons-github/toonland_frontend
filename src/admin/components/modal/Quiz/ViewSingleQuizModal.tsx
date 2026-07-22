import { X, HelpCircle, CheckCircle2 } from "lucide-react";
import type { QuizType } from "../../../../Types/QuizTypes";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  singleQuiz?: QuizType | null;
}

const ViewSingleQuizModal = ({ isOpen, onClose, singleQuiz }: Props) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border-4 border-yellow-300 bg-linear-to-br from-sky-100 via-pink-50 to-yellow-100 shadow-2xl">
        {/* Header */}
        <div className="relative bg-linear-to-r from-sky-500 via-cyan-400 to-blue-500 px-8 py-6 text-white">
          <button
            onClick={onClose}
            className="absolute right-5 top-5 rounded-full bg-white/20 p-2 transition hover:bg-white/30"
          >
            <X size={22} />
          </button>

          <div className="flex items-center gap-6">
            <img
              src={singleQuiz?.image?.[0]}
              alt={singleQuiz?.name}
              className="h-28 w-28 rounded-2xl border-4 border-white object-cover shadow-lg"
            />

            <div>
              <h2 className="text-4xl font-extrabold">{singleQuiz?.name}</h2>

              <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1 text-lg">
                {singleQuiz?.animal}
              </div>

              <p className="mt-3 text-sm text-blue-100">
                {singleQuiz?.questions.length} Questions
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-8 overflow-y-auto p-8">
          {/* Images */}
          {singleQuiz?.image && singleQuiz?.image?.length > 1 && (
            <section>
              <h3 className="mb-4 text-2xl font-bold text-sky-700">
                Quiz Images
              </h3>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {singleQuiz?.image.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt=""
                    className="h-56 w-56 rounded-2xl border-2 border-yellow-300 object-cover shadow"
                  />
                ))}
              </div>
            </section>
          )}

          {/* Description */}
          <section>
            <h3 className="mb-4 text-2xl font-bold text-pink-600">
              Story / Description
            </h3>

            <div className="space-y-3">
              {singleQuiz?.description.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border-l-8 border-pink-400 bg-white p-5 shadow"
                >
                  {item}
                </div>
              ))}
            </div>
          </section>

          {/* Questions */}
          <section>
            <h3 className="mb-5 flex items-center gap-2 text-2xl font-bold text-blue-700">
              <HelpCircle />
              Questions
            </h3>

            <div className="space-y-6">
              {singleQuiz?.questions.map((question, index) => (
                <div
                  key={index}
                  className="rounded-3xl border-2 border-sky-200 bg-white p-6 shadow-lg"
                >
                  <h4 className="mb-5 text-lg font-bold text-slate-800">
                    Q{index + 1}. {question.question}
                  </h4>

                  <div className="grid gap-3 md:grid-cols-2">
                    {question.options.map((option, i) => {
                      const correct = option === question.answer;

                      return (
                        <div
                          key={i}
                          className={`flex items-center gap-3 rounded-xl border p-4 font-medium transition
                          ${
                            correct
                              ? "border-green-400 bg-green-100 text-green-700"
                              : "border-gray-200 bg-gray-50"
                          }`}
                        >
                          {correct && (
                            <CheckCircle2
                              size={18}
                              className="text-green-600"
                            />
                          )}

                          {option}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-5 rounded-xl bg-green-50 p-3 font-semibold text-green-700">
                    ✅ Correct Answer : {question.answer}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ViewSingleQuizModal;
