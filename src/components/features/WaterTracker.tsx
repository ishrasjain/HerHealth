import { useState } from "react";
import toast from "react-hot-toast";

import { useWater } from "../../hooks/useWater";

const WaterTracker = () => {
  const { water, saveWater } = useWater();

  const [glasses, setGlasses] = useState(water.glasses);
  const [goal] = useState(water.goal);

  const percentage = Math.min((glasses / goal) * 100, 100);

  const increase = () => {
    if (glasses < goal) {
      setGlasses(glasses + 1);
    }
  };

  const decrease = () => {
    if (glasses > 0) {
      setGlasses(glasses - 1);
    }
  };

  const save = () => {
    saveWater({
      glasses,
      goal,
    });

    toast.success("💧 Water Progress Saved!");
  };

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="rounded-[32px] bg-gradient-to-r from-sky-500 to-cyan-400 p-8 text-white shadow-lg">

        <h1 className="text-4xl font-black">
          💧 Water Tracker
        </h1>

        <p className="mt-3 text-sky-100">
          Stay hydrated and keep track of your daily water intake.
        </p>

      </div>

      {/* Counter */}

      <div className="rounded-[32px] bg-white p-10 shadow-[0_10px_40px_rgba(0,170,255,.08)]">

        <div className="flex flex-col items-center">

          <div className="text-8xl">
            💧
          </div>

          <h2 className="mt-6 text-5xl font-black text-[#231942]">
            {glasses} / {goal}
          </h2>

          <p className="mt-2 text-gray-500">
            Glasses Today
          </p>

          <div className="mt-10 flex gap-6">

            <button
              onClick={decrease}
              className="h-14 w-14 rounded-full bg-pink-100 text-3xl font-bold transition hover:scale-110"
            >
              −
            </button>

            <button
              onClick={increase}
              className="h-14 w-14 rounded-full bg-sky-500 text-3xl font-bold text-white transition hover:scale-110"
            >
              +
            </button>

          </div>

        </div>

      </div>

      {/* Progress */}

      <div className="rounded-[32px] bg-white p-8 shadow-[0_10px_40px_rgba(0,170,255,.08)]">

        <div className="flex items-center justify-between">

          <h2 className="text-2xl font-bold text-[#231942]">
            Progress
          </h2>

          <span className="font-semibold text-sky-500">
            {Math.round(percentage)}%
          </span>

        </div>

        <div className="mt-6 h-5 overflow-hidden rounded-full bg-sky-100">

          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-400 to-cyan-500 transition-all duration-500"
            style={{
              width: `${percentage}%`,
            }}
          />

        </div>

      </div>

      {/* Save */}

      <div className="flex justify-end">

        <button
          onClick={save}
          className="rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 px-10 py-4 text-lg font-semibold text-white shadow-lg transition hover:scale-105"
        >
          💧 Save Progress
        </button>

      </div>

    </div>
  );
};

export default WaterTracker;