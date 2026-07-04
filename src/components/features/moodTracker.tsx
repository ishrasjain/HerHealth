import { useState } from "react";
import toast from "react-hot-toast";
import { useMood } from "../../hooks/useMood";

const moods = [
  { emoji: "😊", name: "Happy" },
  { emoji: "🥰", name: "Loved" },
  { emoji: "😌", name: "Calm" },
  { emoji: "😴", name: "Tired" },
  { emoji: "😢", name: "Sad" },
  { emoji: "😡", name: "Angry" },
];

const MoodTracker = () => {
  const { mood, saveMood } = useMood();

  const [selectedMood, setSelectedMood] = useState(mood.mood);

  const save = () => {
    saveMood({
      mood: selectedMood,
    });

    toast.success("Mood Saved 💖");
  };

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="rounded-[32px] bg-gradient-to-r from-pink-500 to-pink-400 p-8 text-white shadow-lg">

        <h1 className="text-4xl font-black">
          😊 Mood Tracker
        </h1>

        <p className="mt-3 text-pink-100">
          Track how you're feeling every day and discover emotional patterns.
        </p>

      </div>

      {/* Mood Selection */}

      <div className="rounded-[32px] bg-white p-8 shadow-[0_10px_40px_rgba(255,105,180,.08)]">

        <h2 className="text-3xl font-bold text-[#231942]">
          How are you feeling today?
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3">

          {moods.map((item) => (

            <button
              key={item.name}
              onClick={() =>
                setSelectedMood(`${item.emoji} ${item.name}`)
              }
              className={`rounded-3xl p-6 transition-all duration-300

              ${
                selectedMood === `${item.emoji} ${item.name}`
                  ? "bg-gradient-to-r from-pink-500 to-pink-400 text-white shadow-lg scale-105"
                  : "bg-pink-50 hover:bg-pink-100"
              }`}
            >
              <div className="text-5xl">
                {item.emoji}
              </div>

              <h3 className="mt-4 text-xl font-semibold">
                {item.name}
              </h3>

            </button>

          ))}

        </div>

      </div>

      {/* Current Mood */}

      <div className="rounded-[32px] bg-white p-8 shadow-[0_10px_40px_rgba(255,105,180,.08)]">

        <h2 className="text-3xl font-bold text-[#231942]">
          Today's Mood
        </h2>

        <div className="mt-8 flex flex-col items-center">

          <div className="text-7xl">
            {selectedMood.split(" ")[0]}
          </div>

          <h2 className="mt-5 text-4xl font-bold text-[#231942]">
            {selectedMood.split(" ").slice(1).join(" ")}
          </h2>

        </div>

      </div>

      <div className="flex justify-end">

        <button
          onClick={save}
          className="rounded-full bg-gradient-to-r from-pink-500 to-pink-400 px-10 py-4 text-lg font-semibold text-white shadow-lg transition hover:scale-105"
        >
          💖 Save Mood
        </button>

      </div>

    </div>
  );
};

export default MoodTracker;