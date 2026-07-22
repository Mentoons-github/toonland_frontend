import { useNavigate } from "react-router-dom";
import FifiAnimation from "../../animations/Fifi.json";
import * as LottieModule from "lottie-react";
import { FaCircleInfo, FaEye, FaEyeSlash } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { sendOtpThunk } from "../../features/redux/auth/authThunk";
import type { RegisterPayload } from "../../Types/authTypes";
import { resetAuthSlice } from "../../features/redux/auth/authSlice";
import { showErrorToast, showSuccessToast } from "../../utils/toast";

const Lottie = (
  LottieModule as unknown as {
    default: { default: typeof LottieModule.default };
  }
).default.default;

const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, sendOtpError, message, success } = useAppSelector(
    (state) => state.auth,
  );
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [user, setUser] = useState<RegisterPayload>({
    userName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({
    userName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    if (success) {
      showSuccessToast("Wow", message);
      navigate("/auth/verify-otp", {
        replace: true,
        state: { userData: user },
      });
      dispatch(resetAuthSlice());
    }
    if (sendOtpError) {
      showErrorToast("Oops", sendOtpError);
      dispatch(resetAuthSlice());
    }
  }, [success, sendOtpError, navigate, message, dispatch, user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = {
      userName: "",
      email: "",
      password: "",
      confirmPassword: "",
    };

    if (!user.userName.trim()) {
      newErrors.userName = "Username is required";
    }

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

    if (!user.confirmPassword) {
      newErrors.confirmPassword = "Confirm Password is required";
    } else if (user.password !== user.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.values(newErrors).some((err) => err !== "")) {
      return;
    }

    dispatch(sendOtpThunk(user.email));
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 font-auth">
      {/* Left Image */}
      <div className="hidden lg:block ">
        <img
          src="/Auth/auth2.png"
          alt="ToonLand"
          className="w-full h-full object-cover "
        />
      </div>

      {/* Right Form */}
      <div className="relative flex items-center justify-center bg-gradient-to-br from-yellow-100 via-cyan-200 to-sky-300 overflow-hidden p-6">
        <div className="w-full max-w-lg bg-white/95 backdrop-blur-sm rounded-[40px] shadow-[0_10px_40px_rgba(0,0,0,0.2)] py-6 px-8 border-[6px] border-yellow-300">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2">
              <h1 className="text-4xl font-extrabold text-[#FF7A00]">
                Welcome!
              </h1>
              <Lottie
                animationData={FifiAnimation}
                loop={true}
                className="w-12"
              />
            </div>

            <p className="text-lg text-gray-600 mt-">
              Create your ToonLand account
            </p>
            <div className=" p-2 bg-yellow-50 border-2 border-yellow-300 rounded-lg flex items-start gap-1 justify-center animate-pulse">
              <FaCircleInfo className="text-yellow-500" />
              <p className=" text-gray-700 text-start text-xs">
                Parents or guardians, please create an account to help your
                little one explore ToonLand! 🌟
              </p>
            </div>
          </div>

          <form className="space-y-5" onSubmit={handleSignUp}>
            <div>
              <input
                name="userName"
                type="text"
                placeholder="👦 Username"
                value={user.userName}
                onChange={handleChange}
                className="w-full px-5 py-3 rounded-full bg-sky-50 border-4 border-sky-300 text-lg outline-none focus:border-sky-500"
              />
              {errors.userName && (
                <p className="text-red-500 text-xs mt-1 ml-3">
                  {errors.userName}
                </p>
              )}
            </div>

            <div>
              <input
                name="email"
                type="email"
                placeholder="📧 Email"
                value={user.email}
                onChange={handleChange}
                className="w-full px-5 py-3 rounded-full bg-pink-50 border-4 border-pink-300 text-lg outline-none focus:border-pink-500"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 ml-3">{errors.email}</p>
              )}
            </div>

            <div>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="🔒 Password"
                  value={user.password}
                  onChange={handleChange}
                  className="w-full px-5 py-3 rounded-full bg-yellow-50 border-4 border-yellow-300 text-lg outline-none focus:border-yellow-500"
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

            <div>
              <div className="relative">
                <input
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="🔒 Confirm Password"
                  value={user.confirmPassword}
                  onChange={handleChange}
                  className="w-full px-5 py-3 rounded-full bg-green-50 border-4 border-green-300 text-lg outline-none focus:border-green-500"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-2xl text-pink-500"
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1 ml-3">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white text-xl font-bold shadow-xl hover:scale-105 transition-all duration-300"
            >
              {loading ? "Sending OTP..." : "Send OTP to Mail!"}
            </button>
          </form>

          <p className="text-center mt-6 text-gray-600">
            Already have an account?
            <span
              className="text-pink-500 font-bold cursor-pointer ml-2 hover:underline"
              onClick={() => navigate("/auth/signin")}
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
