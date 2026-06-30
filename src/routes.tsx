import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Characters from "./pages/Characters";
import Tour from "./pages/Tour";
import Comics from "./pages/Comics";
import Music from "./pages/Music";
import Quiz from "./pages/Quiz";
import Stories from "./pages/Stories";
import Blog from "./pages/Blog";
import CharacterQuiz from "./pages/Quiz/CharacterQuiz";
import QuizIntro from "./pages/Quiz/QuizIntro";
import QuizResult from "./pages/Quiz/QuizResult";
import SignIn from "./pages/Auth/Sign_in";
import SignUp from "./pages/Auth/Sign_up";
import VerifyOtp from "./pages/Auth/Otp";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const AppRouter = () => {
  return (
    <>
      <Suspense>
        <Routes>
          {/* <Route path="/" element={<Laniding />} /> */}
          <Route path="/" element={<Home />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/tour" element={<Tour />} />
          <Route path="/comics" element={<Comics />} />
          <Route path="/music" element={<Music />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/quiz/:id" element={<QuizIntro />} />
          <Route path="/quiz/:id/play" element={<CharacterQuiz />} />
          <Route path="/quiz/result" element={<QuizResult />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/blogs" element={<Blog />} />
          <Route path="/auth/signup" element={<SignUp />} />
          <Route path="/auth/signin" element={<SignIn />} />
          <Route path="/auth/verify-otp" element={<VerifyOtp />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
};

export default AppRouter;
