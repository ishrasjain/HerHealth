import { Droplets, BookHeart } from "lucide-react";

import DashboardLayout from "../components/dashboard/DashboardLayout";
import StatCard from "../components/dashboard/StatCard";
import CalendarWidget from "../components/dashboard/CalendarWidget";

import { usePeriod } from "../hooks/usePeriod";
import { useMood } from "../hooks/useMood";
import { useWater } from "../hooks/useWater";

const Dashboard = () => {
  const { period } = usePeriod();
  const { mood } = useMood();
  const { water } = useWater();

  const moodEmoji = mood.mood.split(" ")[0];
  const moodText = mood.mood.split(" ").slice(1).join(" ");

  const percentage = Math.round(
    (water.glasses / water.goal) * 100
  );

  const today = new Date();

  let nextPeriod = "--";
  let cycleDay = "--";

  if (period.startDate) {
    const start = new Date(period.startDate);

    const next = new Date(start);
    next.setDate(start.getDate() + period.cycleLength);

    nextPeriod = next.toLocaleDateString();

    const diff = Math.floor(
      (today.getTime() - start.getTime()) /
        (1000 * 60 * 60 * 24)
    );

    cycleDay = `Day ${diff + 1}`;
  }

  return (
    <DashboardLayout>


      {/* Dashboard Grid */}
      <div className="grid grid-cols-3 gap-8">

        {/* Top Cards */}

        <StatCard
          emoji="❤️"
          title="Next Period"
          value={nextPeriod}
          subtitle="Based on your cycle"
        />

        <StatCard
          emoji="📅"
          title="Cycle Day"
          value={cycleDay}
          subtitle={`${period.cycleLength} Day Cycle`}
        />

        <StatCard
          emoji="💧"
          title="Water Goal"
          value={`${water.glasses} / ${water.goal}`}
          subtitle="Keep Hydrated 💧"
        />

        {/* Calendar */}

        <div className="col-span-2">
          <CalendarWidget />
        </div>

        {/* Mood */}

        <div className="rounded-[35px] bg-white p-8 shadow-[0_10px_40px_rgba(255,105,180,0.08)]">

          <h2 className="mb-8 text-3xl font-bold text-[#231942]">
            Today's Mood
          </h2>

          <div className="flex flex-col items-center">

            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-yellow-50 text-6xl">
              {moodEmoji}
            </div>

            <h3 className="mt-6 text-3xl font-bold text-[#231942]">
              {moodText}
            </h3>

            <p className="mt-3 text-center text-gray-500">
              You're glowing today ✨
            </p>

            <button className="mt-8 rounded-full bg-pink-500 px-6 py-3 font-semibold text-white transition hover:bg-pink-600">
              Update Mood
            </button>

          </div>
        </div>

        {/* Water */}

        <div className="rounded-[35px] bg-white p-8 shadow-[0_10px_40px_rgba(255,105,180,0.08)]">

          <h2 className="mb-8 text-3xl font-bold text-[#231942]">
            Water Intake
          </h2>

          <div className="flex items-center gap-5">

            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sky-50">
              <Droplets
                className="text-sky-500"
                size={40}
              />
            </div>

            <div>

              <h2 className="text-4xl font-bold text-[#231942]">
                {water.glasses} / {water.goal}
              </h2>

              <p className="text-gray-500">
                Glasses Today
              </p>

            </div>

          </div>

          <div className="mt-8 h-4 overflow-hidden rounded-full bg-pink-100">

            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 to-sky-500 transition-all duration-500"
              style={{
                width: `${percentage}%`,
              }}
            />

          </div>

        </div>

        {/* Journal */}

        <div className="col-span-2 rounded-[35px] bg-white p-8 shadow-[0_10px_40px_rgba(255,105,180,0.08)]">

          <div className="flex items-center gap-5">

            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-pink-50">

              <BookHeart
                size={38}
                className="text-pink-500"
              />

            </div>

            <div>

              <h2 className="text-3xl font-bold text-[#231942]">
                Recent Journal
              </h2>

              <p className="mt-3 text-gray-500">
                "Feeling energetic today and ready to conquer everything 💕"
              </p>

            </div>

          </div>

          <button className="mt-8 rounded-full bg-pink-500 px-6 py-3 font-semibold text-white transition hover:bg-pink-600">
            Write Today's Journal
          </button>

        </div>

      </div>
    </DashboardLayout>
  );
};

export default Dashboard;