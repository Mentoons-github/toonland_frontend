import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import {
  getQuizThunk,
  getSingleQuizThunk,
} from "../../features/redux/quiz/quizThunk";
import { Eye, PenSquare, Trash2 } from "lucide-react";

import type { QuizType } from "../../Types/QuizTypes";
import ViewSingleQuizModal from "../components/modal/Quiz/ViewSingleQuizModal";
import AddNewQuizModal from "../components/modal/Quiz/AddNewQuizModal";

const AdminQuiz = () => {
  const dispatch = useAppDispatch();

  const { quiz, loading, singleQuiz } = useAppSelector((state) => state.quiz);
  const [viewSingleQuiz, setViewSingleQuiz] = useState<boolean>(false);
  const [editQuizModalOpen, setEditQuizModalOpen] = useState<boolean>(false);
  const [addQuizModalOpen, setAddQuizModalOpen] = useState<boolean>(false);
  const [selectedQuiz, setSelectedQuiz] = useState<QuizType | null>(null);

  useEffect(() => {
    dispatch(getQuizThunk());
  }, [dispatch]);

  const handleViewSingleQuiz = (quizId: string) => {
    if (!quizId) return;
    dispatch(getSingleQuizThunk(quizId)).unwrap();
    setViewSingleQuiz(true);
  };

  const handleEditModal = (quiz: QuizType) => {
    setSelectedQuiz(quiz);
    setEditQuizModalOpen(true);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Quizzes</h1>
          <p className="text-gray-500">Total Quizzes: {quiz.length}</p>
        </div>
        <div>
          <button
            onClick={() => setAddQuizModalOpen(true)}
            className="px-5 py-2 bg-[#45A8C7] hover:bg-[#29afd7] rounded-md text-white"
          >
            Add Quiz +
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl bg-white shadow">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-4 py-3 text-left">Image</th>
                <th className="px-4 py-3 text-left">Quiz Name</th>
                <th className="px-4 py-3 text-left">Animal</th>
                <th className="px-4 py-3 text-center">Questions</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center">
                    Loading quizzes...
                  </td>
                </tr>
              ) : quiz.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-gray-500">
                    No quizzes found.
                  </td>
                </tr>
              ) : (
                quiz.map((item) => (
                  <tr
                    key={item._id}
                    className="border-b transition hover:bg-gray-50"
                  >
                    <td className="px-4 py-3">
                      <img
                        src={item.image?.[0]}
                        alt={item.name}
                        className="h-14 w-14 rounded-lg border object-cover"
                      />
                    </td>

                    <td className="px-4 py-3 font-medium">{item.name}</td>

                    <td className="px-4 py-3 capitalize text-gray-600">
                      {item.animal}
                    </td>

                    <td className="px-4 py-3 text-center">
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                        {item.questions.length} Questions
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-3 h-full">
                        <button
                          className="font-semibold text-blue-800 hover:text-blue-600"
                          onClick={() => handleViewSingleQuiz(item._id)}
                        >
                          <Eye size={20} />
                        </button>

                        <button
                          className="font-semibold text-yellow-400 hover:text-yellow-600"
                          onClick={() => handleEditModal(item)}
                        >
                          <PenSquare size={20} />
                        </button>

                        <button className="font-semibold text-red-600 hover:text-red-700">
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ViewSingleQuizModal
        isOpen={viewSingleQuiz}
        onClose={() => setViewSingleQuiz(false)}
        singleQuiz={singleQuiz}
      />

      {addQuizModalOpen && (
        <AddNewQuizModal
          key="add"
          isOpen={addQuizModalOpen}
          onClose={() => setAddQuizModalOpen(false)}
        />
      )}

      {editQuizModalOpen && selectedQuiz && (
        <AddNewQuizModal
          key={selectedQuiz._id}
          isOpen={editQuizModalOpen}
          onClose={() => {
            setEditQuizModalOpen(false);
            setSelectedQuiz(null);
          }}
          singleQuiz={selectedQuiz}
        />
      )}
    </div>
  );
};

export default AdminQuiz;
