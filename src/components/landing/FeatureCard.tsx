import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type FeatureCardProps = {
  icon: ReactNode;
  title: string;
  value: string;
  subtitle: string;
};

const FeatureCard = ({
  icon,
  title,
  value,
  subtitle,
}: FeatureCardProps) => {
  return (
    <div className="group flex items-center justify-between rounded-[32px] bg-white p-7 shadow-[0_12px_35px_rgba(255,79,145,.12)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(255,79,145,.20)]">

      <div className="flex items-center gap-5">

        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-pink-50">
          {icon}
        </div>

        <div>
          <h3 className="text-[28px] font-bold text-[#231942]">
            {title}
          </h3>

          <p className="mt-2 text-[20px] font-semibold text-pink-500">
            {value}
          </p>

          <p className="mt-1 text-gray-500">
            {subtitle}
          </p>
        </div>

      </div>

      <button className="flex h-14 w-14 items-center justify-center rounded-full bg-pink-100 text-pink-500 transition group-hover:bg-pink-500 group-hover:text-white">
        <ArrowRight size={22} />
      </button>

    </div>
  );
};

export default FeatureCard;

