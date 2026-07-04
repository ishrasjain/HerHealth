import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const HeroContent = () => {
  const navigate = useNavigate();

  const handleStartTracking = () => {
    const user = localStorage.getItem("herhealth-user");

    if (user) {
      try {
        const parsed = JSON.parse(user);

        if (parsed.loggedIn) {
          navigate("/dashboard");
          return;
        }
      } catch {
        localStorage.removeItem("herhealth-user");
      }
    }

    navigate("/login");
  };

  return (
    <div className="max-w-[650px]">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 rounded-full border border-pink-100 bg-pink-50 px-6 py-3 text-sm font-semibold text-pink-500 shadow-sm">
        <span>🌸</span>
        <span>Your Personal Wellness Companion</span>
      </div>

      {/* Heading */}
      <h1 className="mt-8 leading-[1.05]">
        <span className="block text-[88px] font-black text-[#231942]">
          Track Your
        </span>

        <span className="block bg-gradient-to-r from-pink-500 via-pink-400 to-pink-500 bg-clip-text text-[88px] font-black text-transparent">
          Wellness Journey
        </span>
      </h1>

      {/* Description */}
      <p className="mt-8 max-w-[560px] text-[21px] leading-10 text-gray-500">
        Empowering women with personalized period tracking,
        cycle predictions, mood monitoring, hydration reminders,
        and wellness insights—all in one beautiful place.
      </p>

      {/* Buttons */}
      <div className="mt-12 flex items-center gap-6">

        {/* Start Tracking */}
        <motion.button
          whileHover={{ scale: 1.05, y: -4 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleStartTracking}
          className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-pink-500 via-pink-400 to-pink-500 px-9 py-4 text-lg font-semibold text-white shadow-[0_20px_45px_rgba(255,79,145,0.30)] transition-all duration-300"
        >
          <span>Start Tracking</span>

          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </motion.button>

        {/* Learn More */}
        <motion.button
          whileHover={{ scale: 1.05, y: -4 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => navigate("/about")}
          className="group flex items-center gap-3 rounded-full border border-pink-100 bg-white px-9 py-4 text-lg font-semibold text-[#231942] shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all duration-300"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-pink-50">
            🌸
          </div>

          <span>Learn More</span>
        </motion.button>

      </div>
    </div>
  );
};

export default HeroContent;