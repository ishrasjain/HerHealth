import { motion } from "framer-motion";

type StatCardProps = {
  emoji: string;
  title: string;
  value: string;
  subtitle: string;
};

const StatCard = ({
  emoji,
  title,
  value,
  subtitle,
}: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      className="rounded-[30px] bg-white p-7 shadow-[0_10px_35px_rgba(255,105,180,0.08)] transition-all duration-300 hover:shadow-[0_25px_55px_rgba(255,105,180,0.18)]"
    >
      <div className="flex items-center gap-4">
        <motion.div
          whileHover={{
            rotate: 8,
            scale: 1.12,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
          }}
          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-100 text-3xl"
        >
          {emoji}
        </motion.div>

        <div>
          <p className="text-gray-500">{title}</p>

          <h2 className="mt-1 text-3xl font-bold text-[#231942]">
            {value}
          </h2>

          <p className="mt-1 text-sm font-medium text-pink-500">
            {subtitle}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;