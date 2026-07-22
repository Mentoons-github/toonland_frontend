import { Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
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
import AdminLayout from "./admin/layout/adminLayout";
import AdminDashboard from "./admin/pages/AdminDashboard";
import AdminUser from "./admin/pages/AdminUser";
import AdminBlogs from "./admin/pages/AdminBlogs";
import AdminProducts from "./admin/pages/AdminProducts";
import AdminQuiz from "./admin/pages/AdminQuiz";
import AdminMusic from "./admin/pages/AdminMusic";
import AdminComics from "./admin/pages/AdminComics";
import AdminBadges from "./admin/pages/AdminBadges";
import ProtectedRoute from "./admin/components/ProtectedRoutes";
import Products from "./pages/Products";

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
          <Route path="/products" element={<Products />} />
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

          {/* admin routes */}
          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<AdminUser />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="blogs" element={<AdminBlogs />} />
              <Route path="quiz" element={<AdminQuiz />} />
              <Route path="music" element={<AdminMusic />} />
              <Route path="comics" element={<AdminComics />} />
              <Route path="badges" element={<AdminBadges />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </>
  );
};

export default AppRouter;
