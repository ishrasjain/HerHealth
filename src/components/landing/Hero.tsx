import { motion } from "framer-motion";
import HeroContent from "./HeroContent";
import HeroIllustration from "./HeroIllustration";

const Hero = () => {
  return (
  <section className="relative w-full overflow-hidden pt-20 pb-16">
    {/* Background Glow */}
    <div className="absolute left-[-150px] top-[-100px] h-[450px] w-[450px] rounded-full bg-pink-100/40 blur-[120px]" />
    <div className="absolute right-[-150px] top-[50px] h-[500px] w-[500px] rounded-full bg-pink-200/30 blur-[120px]" />

    <div className="relative mx-auto flex max-w-[1500px] items-center justify-between gap-20 px-8">

      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
      >
        <HeroContent />
      </motion.div>

      {/* Right Illustration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1,
          delay: 0.2,
          ease: "easeOut",
        }}
      >
        <HeroIllustration />
      </motion.div>

    </div>
  </section>
);
};

export default Hero;