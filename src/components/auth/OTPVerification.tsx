import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

type OTPVerificationProps = {
  onVerify: () => void;
  onBack: () => void;
  destination: string;
};

const OTPVerification = ({
  onVerify,
  onBack,
  destination,
}: OTPVerificationProps) => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  useEffect(() => {
  toast.success("Demo OTP: 123456");
}, []);

  const handleChange = (
    value: string,
    index: number
  ) => {
    if (!/^\d?$/.test(value)) return;

    const updated = [...otp];
    updated[index] = value;

    setOtp(updated);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (
      e.key === "Backspace" &&
      otp[index] === "" &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  };
  const verifyOTP = () => {

  if (otp.join("") === "123456") {
  toast.success("OTP Verified 🎉");
  onVerify();
} else {
  toast.error("Incorrect OTP 💔");
}
  };

  return (
    <div>

      <div className="text-center">

<div className="text-6xl">
🌸
</div>

<h2 className="mt-4 text-4xl font-black text-[#231942]">
Verify OTP
</h2>

</div>

      <p className="mt-3 text-center text-gray-500">
        Code sent to
      </p>

      <p className="mt-2 text-center font-semibold text-pink-500">
        {destination}
      </p>

      <div className="mt-10 flex justify-center gap-3">

        {otp.map((digit, index) => (

          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            value={digit}
            maxLength={1}
            onChange={(e) =>
              handleChange(
                e.target.value,
                index
              )
            }
            onKeyDown={(e) =>
              handleBackspace(
                e,
                index
              )
            }
            className="h-14 w-14 rounded-2xl border border-pink-300 text-center text-2xl outline-none focus:border-pink-500"
          />

        ))}

      </div>

      <button
        onClick={verifyOTP}
        className="mt-10 w-full rounded-2xl bg-pink-500 py-4 font-bold text-white transition hover:bg-pink-600"
      >
        Verify
      </button>

      <button
        onClick={onBack}
        className="mt-4 w-full rounded-2xl border border-pink-300 py-4 font-semibold text-pink-500 transition hover:bg-pink-50"
      >
        Back
      </button>

    </div>
  );
};

export default OTPVerification;