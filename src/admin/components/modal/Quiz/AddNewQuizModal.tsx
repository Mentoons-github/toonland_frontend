import { Plus, Trash2, Upload, X } from "lucide-react";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../../hooks/reduxHooks";
import { toast } from "sonner";
import {
  addNewQuizThunk,
  editQuizThunk,
} from "../../../../features/redux/quiz/quizThunk";
import { fileUploadThunk } from "../../../../features/redux/upload/uploadTunk";
import type { QuizType } from "../../../../Types/QuizTypes";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  singleQuiz?: QuizType | null;
}

const AddNewQuizModal = ({ isOpen, onClose, singleQuiz }: Props) => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.quiz);


  const emptyQuestion = {
    question: "",
    options: ["", "", "", ""],
    answer: "",
  };

  const [quiz, setQuiz] = useState(() => ({
    name: singleQuiz?.name ?? "",
    animal: singleQuiz?.animal ?? "",
    descriptions: singleQuiz?.description ?? [""],
  }));

  const [questions, setQuestions] = useState(() =>
    singleQuiz
      ? singleQuiz.questions.map((q) => ({
          question: q.question,
          options: [...q.options],
          answer: q.answer,
        }))
      : [emptyQuestion],
  );

  const [existingImages, setExistingImages] = useState(
    () => singleQuiz?.image ?? [],
  );

  const [images, setImages] = useState<File[]>([]);

  if (!isOpen) return null;

  const handleQuizChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setQuiz((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      {
        question: "",
        options: ["", "", "", ""],
        answer: "",
      },
    ]);
  };

  const removeQuestion = (index: number) => {
    setQuestions((prev) => prev.filter((_, i) => i !== index));
  };

  const updateDescription = (index: number, value: string) => {
    setQuiz((prev) => {
      const descriptions = [...prev.descriptions];
      descriptions[index] = value;

      return {
        ...prev,
        descriptions,
      };
    });
  };

  const addDescription = () => {
    setQuiz((prev) => ({
      ...prev,
      descriptions: [...prev.descriptions, ""],
    }));
  };

  const removeDescription = (index: number) => {
    setQuiz((prev) => ({
      ...prev,
      descriptions: prev.descriptions.filter((_, i) => i !== index),
    }));
  };

  const handleImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;

    if (!files) return;

    setImages((prev) => [...prev, ...Array.from(files)]);
  };

  const handleSubmit = async () => {
    try {
      if (!quiz.name.trim()) {
        return toast.error("Quiz name is required");
      }

      if (!quiz.animal.trim()) {
        return toast.error("Animal is required");
      }

      if (quiz.descriptions.every((desc) => desc.trim() === "")) {
        return toast.error("Add at least one description");
      }

      if (images.length === 0 && existingImages.length === 0) {
        return toast.error("Upload at least one image");
      }

      for (const question of questions) {
        if (!question.question.trim()) {
          return toast.error("Every question is required");
        }

        if (question.options.some((option) => option.trim() === "")) {
          return toast.error("Please fill all options");
        }

        if (!question.answer) {
          return toast.error("Select the correct answer");
        }
      }

      let imageUrls = [...existingImages];

      if (images.length > 0) {
        try {
          const uploadResult = await dispatch(
            fileUploadThunk({
              file: images,
              category: "quiz",
            }),
          ).unwrap();

          const uploadedUrls = Array.isArray(uploadResult)
            ? uploadResult.map((img) => img.url)
            : [uploadResult];

          imageUrls = [...imageUrls, ...uploadedUrls];
        } catch (err) {
          toast.error("File upload failed" + err);
          return;
        }
      }

      const quizData = {
        name: quiz.name,
        animal: quiz.animal,
        description: quiz.descriptions,
        questions,
        image: imageUrls,
      };

      const response = singleQuiz
        ? await dispatch(
            editQuizThunk({ quizId: singleQuiz?._id, quizData }),
          ).unwrap()
        : await dispatch(addNewQuizThunk(quizData)).unwrap();

      toast.success(response.message);

      // Reset
      setQuiz({
        name: "",
        animal: "",
        descriptions: [""],
      });

      setQuestions([
        {
          question: "",
          options: ["", "", "", ""],
          answer: "",
        },
      ]);

      setImages([]);

      onClose();
    } catch (error) {
      toast.error(error as string);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
      <div className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-4xl border-[5px] border-yellow-300 bg-linear-to-br from-sky-100 via-pink-50 to-yellow-100 shadow-[0_20px_80px_rgba(0,0,0,0.35)]">
        {/* Header */}
        <div className="relative bg-linear-to-r from-sky-500 via-cyan-400 to-blue-500 px-8 py-6">
          <button
            onClick={onClose}
            className="absolute right-6 top-5 rounded-full bg-white/20 p-2 hover:bg-white/30"
          >
            <X size={22} className="text-white" />
          </button>

          <h2 className="text-3xl font-extrabold text-white">
            ✨ Add New Quiz
          </h2>

          <p className="mt-1 text-sm text-sky-100">
            Create a fun quiz for Toonland kids.
          </p>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-8 space-y-8">
          {/* Basic Information */}
          <div className="rounded-3xl bg-white p-6 shadow-lg">
            <h3 className="mb-5 text-xl font-bold text-sky-700">
              Quiz Details
            </h3>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block font-semibold">
                  Quiz/Character Name
                </label>

                <input
                  name="name"
                  value={quiz.name}
                  onChange={handleQuizChange}
                  placeholder="Rio"
                  className="w-full rounded-xl border-2 border-sky-200 px-4 py-3 outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold">Animal</label>

                <input
                  name="animal"
                  value={quiz.animal}
                  onChange={handleQuizChange}
                  placeholder="Lion"
                  className="w-full rounded-xl border-2 border-sky-200 px-4 py-3 outline-none focus:border-sky-500"
                />
              </div>
            </div>
          </div>

          {/* Images */}
          {/* Images */}
          <div className="space-y-5">
            <label className="flex h-40 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-pink-300 bg-pink-50 hover:bg-pink-100">
              <Upload className="mb-3 text-pink-500" size={36} />

              <span className="font-semibold">
                {singleQuiz ? "Add More Images" : "Upload Images"}
              </span>

              <input
                hidden
                multiple
                type="file"
                accept="image/*"
                onChange={handleImages}
              />
            </label>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {/* Existing Images */}
              {existingImages.map((image, index) => (
                <div key={`existing-${index}`} className="relative">
                  <img
                    src={image}
                    alt=""
                    className="h-32 w-full rounded-xl object-cover"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setExistingImages((prev) =>
                        prev.filter((_, i) => i !== index),
                      )
                    }
                    className="absolute right-2 top-2 rounded-full bg-red-500 p-1 text-white"
                  >
                    <X size={15} />
                  </button>
                </div>
              ))}

              {/* Newly Selected Images */}
              {images.map((image, index) => (
                <div key={`new-${index}`} className="relative">
                  <img
                    src={URL.createObjectURL(image)}
                    alt=""
                    className="h-32 w-full rounded-xl object-cover"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setImages((prev) => prev.filter((_, i) => i !== index))
                    }
                    className="absolute right-2 top-2 rounded-full bg-red-500 p-1 text-white"
                  >
                    <X size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-5">
            <div className="rounded-3xl ">
              <h3 className="mb-5 text-2xl font-bold text-orange-600">
                Description
              </h3>

              <div className="space-y-5">
                {quiz.descriptions.map((desc, index) => (
                  <div
                    key={index}
                    className="rounded-3xl border-2 border-orange-200 bg-white p-6 shadow-lg"
                  >
                    <div className="flex justify-between mb-5">
                      <h4 className="text-lg font-bold text-sky-600">
                        Description {index + 1}
                      </h4>
                      {quiz.descriptions.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeDescription(index)}
                          className="rounded-full bg-red-100 p-2 text-red-500 hover:bg-red-200"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>

                    <textarea
                      value={desc}
                      onChange={(e) => updateDescription(index, e.target.value)}
                      name="quiz.descriptions"
                      rows={5}
                      placeholder="Write quiz description..."
                      className="w-full rounded-xl border-2 border-orange-200 p-4 outline-none focus:border-orange-500"
                    />
                  </div>
                ))}
              </div>

              <div className="flex justify-end mt-5">
                <button
                  type="button"
                  onClick={addDescription}
                  className="flex items-center gap-2 rounded-full bg-orange-500 px-4 py-3 text-white"
                >
                  <Plus size={18} />
                  Add Description
                </button>
              </div>
            </div>
          </div>

          {/* Questions */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-sky-700">Questions</h3>
            </div>

            {questions.map((question, index) => (
              <div
                key={index}
                className="rounded-3xl border-2 border-sky-200 bg-white p-6 shadow-lg"
              >
                <div className="mb-5 flex items-center justify-between">
                  <h4 className="text-lg font-bold text-sky-600">
                    Question {index + 1}
                  </h4>

                  {questions.length > 1 && (
                    <button
                      onClick={() => removeQuestion(index)}
                      className="rounded-full bg-red-100 p-2 text-red-500 hover:bg-red-200"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>

                <input
                  value={question.question}
                  onChange={(e) => {
                    const updated = [...questions];
                    updated[index].question = e.target.value;
                    setQuestions(updated);
                  }}
                  placeholder="Enter Question"
                  className="mb-5 w-full rounded-xl border-2 border-sky-200 px-4 py-3 outline-none focus:border-sky-500"
                />

                <div className="grid gap-4 md:grid-cols-2">
                  {question.options.map((option, optionIndex) => (
                    <input
                      key={optionIndex}
                      value={option}
                      placeholder={`Option ${optionIndex + 1}`}
                      onChange={(e) => {
                        const updated = [...questions];
                        updated[index].options[optionIndex] = e.target.value;

                        // If the selected answer was edited, update it too
                        if (updated[index].answer === option) {
                          updated[index].answer = e.target.value;
                        }

                        setQuestions(updated);
                      }}
                      className="rounded-xl border-2 border-gray-200 px-4 py-3 outline-none focus:border-pink-400"
                    />
                  ))}
                </div>

                <div className="mt-5">
                  <label className="mb-2 block font-semibold">
                    Correct Answer
                  </label>

                  <select
                    value={question.answer}
                    onChange={(e) => {
                      const updated = [...questions];
                      updated[index].answer = e.target.value;
                      setQuestions(updated);
                    }}
                    className="w-full rounded-xl border-2 border-green-200 px-4 py-3 outline-none focus:border-green-500"
                  >
                    <option value="">Select Correct Answer</option>

                    {question.options
                      .filter((option) => option.trim() !== "")
                      .map((option, optionIndex) => (
                        <option key={optionIndex} value={option}>
                          {option}
                        </option>
                      ))}
                  </select>
                </div>
              </div>
            ))}
            <div className="flex justify-end mt-5">
              <button
                onClick={addQuestion}
                className="flex items-center gap-2 rounded-full bg-green-500 px-5 py-3 font-semibold text-white hover:bg-green-600"
              >
                <Plus size={18} />
                Add Question
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-4 border-t bg-white px-8 py-5">
          <button
            onClick={onClose}
            className="rounded-full border-2 border-gray-300 px-6 py-3 font-semibold hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="rounded-full bg-linear-to-r from-pink-500 to-orange-400 px-8 py-3 font-bold text-white shadow-lg hover:scale-105 transition"
          >
            {loading ? "Saving" : "Save Quiz"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddNewQuizModal;
