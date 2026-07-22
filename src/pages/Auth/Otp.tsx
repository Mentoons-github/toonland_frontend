import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaCircleInfo } from "react-icons/fa6";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import {
  registerUserThunk,
  sendOtpThunk,
  verifyOtpThunk,
} from "../../features/redux/auth/authThunk";
import { toast } from "sonner";
import { getUserThunk } from "../../features/redux/user/userThunk";
import { setXpReward } from "../../features/redux/user/userSlice";
import { showErrorToast, showSuccessToast } from "../../utils/toast";

const VerifyOtp = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, otpSuccess, verifyOtpError } = useAppSelector(
    (state) => state.auth,
  );
  const location = useLocation();
  const { userData } = location.state || {};

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const registerUser = async () => {
      if (otpSuccess && userData) {
        const result = await dispatch(registerUserThunk(userData));

        if (registerUserThunk.fulfilled.match(result)) {
          dispatch(setXpReward(result.payload.xp));
          await dispatch(getUserThunk());
          showSuccessToast("Wow", result.payload.message);
          navigate("/", { replace: true, state: { fromRegister: true } });
        } else {
          showErrorToast(
            "Oops",
            (result.payload as string) || "Registration failed",
          );
        }
      }
    };

    registerUser();

    if (verifyOtpError) {
      showErrorToast("Oops", verifyOtpError);
    }
  }, [otpSuccess, userData, verifyOtpError, dispatch, navigate]);

  const handleChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleOtp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const otpString = otp.join("");

    if (otpString.length !== 6) {
      toast.error("Please enter a valid OTP");
      return;
    }

    await dispatch(
      verifyOtpThunk({
        otp: otpString,
        email: userData.email,
      }),
    );
  };

  const handleResendOtp = async () => {
    dispatch(sendOtpThunk(userData.email));
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 font-auth">
      {/* Left Image */}
      <div className="hidden lg:block h-screen">
        <img
          src="/Auth/auth2.png"
          alt="ToonLand"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center bg-gradient-to-br from-yellow-100 via-cyan-200 to-sky-300 p-6">
        <div className="w-full max-w-lg bg-white rounded-[40px] border-[6px] border-yellow-300 shadow-2xl p-8">
          <div className="flex justify-center items-center gap-2">
            <h1 className="text-4xl font-bold text-[#FF7A00]">Verify Email</h1>
          </div>

          <p className="text-center mt-3 text-gray-600">
            Enter the 6-digit OTP sent to your email 📧
          </p>

          <div className="mt-4 bg-yellow-50 border-2 border-yellow-300 rounded-xl p-3 flex gap-2">
            <FaCircleInfo className="text-yellow-500 mt-1" />

            <p className="text-xs text-gray-700">
              Parents or guardians, please verify your email to activate your
              child's ToonLand account! 🌈
            </p>
          </div>

          <form onSubmit={handleOtp}>
            <div className="flex justify-center gap-3 mt-8">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputs.current[index] = el;
                  }}
                  value={digit}
                  maxLength={1}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={(e) => handleBackspace(e, index)}
                  className="w-14 h-14 rounded-2xl text-center text-2xl font-bold border-4 border-pink-300 bg-pink-50 outline-none focus:border-pink-500"
                />
              ))}
            </div>

            <button
              type="submit"
              className="w-full mt-8 py-4 rounded-full bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white text-xl font-bold shadow-lg hover:scale-105 transition"
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-gray-600">Didn't receive the code?</p>

            <button
              className="mt-2 font-bold text-pink-500 hover:underline"
              onClick={handleResendOtp}
            >
              🔄 Resend OTP
            </button>
          </div>

          <p
            className="text-center mt-6 text-sky-600 font-bold cursor-pointer hover:underline"
            onClick={() => navigate("/auth/signup")}
          >
            ← Back to Sign Up
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtp;
