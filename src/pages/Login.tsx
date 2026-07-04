
import { useMemo, useState } from "react";
import toast from "react-hot-toast";

import OTPVerification from "../components/auth/OTPVerification";

const Login = () => {
  const [input, setInput] = useState("");
  const [showOTP, setShowOTP] = useState(false);

  const isPhone = /^\d+$/.test(input);

  const isValidPhone = /^\d{10}$/.test(input);

  const isValidEmail =
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(input);

  const isValid = isValidPhone || isValidEmail;

  const error = useMemo(() => {
    if (input.length === 0) return "";

    if (isPhone && !isValidPhone) {
      return "Phone number must contain exactly 10 digits.";
    }

    if (!isPhone && !isValidEmail) {
      return "Please enter a valid email address.";
    }

    return "";
  }, [input, isPhone, isValidPhone, isValidEmail]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.trim();

    if (/^\d*$/.test(value)) {
      value = value.slice(0, 10);
    }

    setInput(value);
  };

  const sendOTP = () => {
    toast.success("OTP Sent Successfully 💖");
    setShowOTP(true);
  };

  const verifySuccess = () => {
    localStorage.setItem(
      "herhealth-user",
      JSON.stringify({
        login: input,
        loggedIn: true,
      })
    );

    toast.success("Welcome to HerHealth 🌸");

    // For now just return to Home.
    // We'll add protected routes later if needed.
   window.location.href = "/home";
  };

  if (showOTP) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFF8FB] px-6">
        <div className="w-full max-w-md rounded-[40px] bg-white p-10 shadow-[0_20px_60px_rgba(255,105,180,0.15)]">
          <OTPVerification
            destination={input}
            onBack={() => setShowOTP(false)}
            onVerify={verifySuccess}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FFF8FB] px-6">
      <div className="w-full max-w-md rounded-[40px] bg-white p-10 shadow-[0_20px_60px_rgba(255,105,180,0.15)]">

        <div className="text-center">
          <div className="text-6xl">🌸</div>

          <h1 className="mt-4 text-5xl font-black text-[#231942]">
            HerHealth
          </h1>

          <p className="mt-3 text-gray-500">
            Welcome Back 💕
          </p>
        </div>

        <div className="mt-10">
          <label className="mb-2 block font-medium text-[#231942]">
            Email or Phone Number
          </label>

          <input
            value={input}
            onChange={handleChange}
            type="text"
            placeholder="Enter Email or 10-digit Phone Number"
            className={`w-full rounded-2xl border p-4 outline-none transition ${
              error
                ? "border-red-400"
                : "border-pink-200 focus:border-pink-500"
            }`}
          />

          {error && (
            <p className="mt-2 text-sm text-red-500">
              {error}
            </p>
          )}
        </div>

        {isValid && (
          <p className="mt-3 text-sm font-medium text-green-600">
            {isValidEmail
              ? "✓ Valid Email"
              : "✓ Valid Phone Number"}
          </p>
        )}

        <button
          onClick={sendOTP}
          disabled={!isValid}
          className={`mt-8 w-full rounded-2xl py-4 text-lg font-bold transition ${
            isValid
              ? "bg-pink-500 text-white hover:bg-pink-600"
              : "cursor-not-allowed bg-pink-200 text-white"
          }`}
        >
          Continue →
        </button>

        <p className="mt-8 text-center text-gray-500">
          Don't have an account?

          <button
            type="button"
            className="ml-2 font-semibold text-pink-500 hover:underline"
          >
            Create Account
          </button>
        </p>

      </div>
    </div>
  );
};

export default Login;