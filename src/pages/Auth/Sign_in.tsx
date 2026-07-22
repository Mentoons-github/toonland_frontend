import { useNavigate } from "react-router-dom";
import FifiAnimation from "../../animations/Fifi.json";
import * as LottieModule from "lottie-react";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { loginUserThunk } from "../../features/redux/auth/authThunk";
import { useEffect, useState } from "react";
import { resetAuthSlice } from "../../features/redux/auth/authSlice";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { getUserThunk } from "../../features/redux/user/userThunk";
import { showErrorToast, showSuccessToast } from "../../utils/toast";

const Lottie = (
  LottieModule as unknown as {
    default: { default: typeof LottieModule.default };
  }
).default.default;

const SignIn = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, message, success, error } = useAppSelector(
    (state) => state.auth,
  );
  const [showPassword, setShowPassword] = useState(false);

  const [user, setUser] = useState({ email: "", password: "" });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (success) {
      showSuccessToast("Wow", message);
      dispatch(resetAuthSlice());
      dispatch(getUserThunk());
      navigate("/", { replace: true });
    }
    if (error) {
      showErrorToast("Oops", error);
    }
  }, [success, error, navigate, message, dispatch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = {
      email: "",
      password: "",
    };

    if (!user.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!user.password) {
      newErrors.password = "Password is required";
    } else if (user.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);

    if (Object.values(newErrors).some((err) => err !== "")) {
      return;
    }
    dispatch(loginUserThunk(user));
  };
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 font-auth">
      {/* Left Image */}
      <div className="hidden lg:block h-screen">
        <img
          src="/Auth/auth2.png"
          alt="ToonLand"
          className="w-full h-full object-cover "
        />
      </div>

      {/* Right Form */}
      <div className="relative flex items-center justify-center bg-gradient-to-br from-yellow-100 via-cyan-200 to-sky-300 overflow-hidden p-6">
        <div className="w-full max-w-md bg-white/95 backdrop-blur-sm rounded-[40px] shadow-[0_10px_40px_rgba(0,0,0,0.2)] p-8 border-[6px] border-yellow-300">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2">
              <h1 className="text-4xl font-extrabold text-[#FF7A00]">
                Welcome Back!
              </h1>
              <Lottie
                animationData={FifiAnimation}
                loop={true}
                className="w-12"
              />
            </div>

            <p className="text-lg text-gray-600 mt-2">
              Sign in to your ToonLand account
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            <div>
              <input
                type="email"
                placeholder="📧 Email"
                className="w-full px-5 py-3 rounded-full bg-pink-50 border-4 border-pink-300 text-lg outline-none focus:border-pink-500"
                name="email"
                value={user.email}
                onChange={handleChange}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 ml-3">{errors.email}</p>
              )}
            </div>

            <div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="🔒 Password"
                  className="w-full px-5 py-3 pr-14 rounded-full bg-yellow-50 border-4 border-yellow-300 text-lg outline-none focus:border-yellow-500"
                  name="password"
                  value={user.password}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-2xl text-pink-500"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1 ml-3">
                  {errors.password}
                </p>
              )}
            </div>

            <button className="w-full py-3 rounded-full bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white text-xl font-bold shadow-xl hover:scale-105 transition-all duration-300">
              🚀 Let's Play!
            </button>
          </form>

          <p className="text-center mt-6 text-gray-600">
            Don't have an account?
            <span
              className="text-pink-500 font-bold cursor-pointer ml-2 hover:underline"
              onClick={() => navigate("/auth/signup")}
            >
              {loading ? "Loading..." : "Sign Up"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
