import {
  CalendarDays,
  Droplets,
  Smile,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

const FeatureCards = () => {
  return (
    <section className="mx-auto mt-20 grid max-w-[1450px] gap-8 px-8 lg:grid-cols-3">

      <FeatureCard
        icon={<CalendarDays size={38} className="text-pink-500" />}
        title="Period Tracker"
        value="Stay on Track"
        subtitle="Predict cycles and log periods effortlessly."
      />

      <FeatureCard
        icon={<Droplets size={38} className="text-pink-500" />}
        title="Water Tracker"
        value="Stay Hydrated"
        subtitle="Track your daily water intake and build healthy habits."
      />

      <FeatureCard
        icon={<Smile size={38} className="text-pink-500" />}
        title="Mood Tracker"
        value="Know Yourself"
        subtitle="Monitor your moods and discover meaningful patterns."
      />

    </section>
  );
};

export default FeatureCards;