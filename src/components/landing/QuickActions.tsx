import {
  CalendarDays,
  Smile,
  Droplets,
  BookHeart,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const actions = [
  {
    title: "Period",
    icon: CalendarDays,
    color: "text-pink-500",
    bg: "bg-pink-100",
    tab: "period",
  },
  {
    title: "Mood",
    icon: Smile,
    color: "text-yellow-500",
    bg: "bg-yellow-100",
    tab: "mood",
  },
  {
    title: "Water",
    icon: Droplets,
    color: "text-sky-500",
    bg: "bg-sky-100",
    tab: "water",
  },
  {
    title: "Journal",
    icon: BookHeart,
    color: "text-purple-500",
    bg: "bg-purple-100",
    tab: "journal",
  },
];

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <section className="mx-auto mt-16 max-w-[1450px] px-8">
      <div className="mb-10 text-center">
        <h2 className="text-5xl font-extrabold text-[#231942]">
          Quick Actions
        </h2>

        <p className="mt-3 text-gray-500">
          Everything you need is just one click away.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              onClick={() => navigate(`/features?tab=${action.tab}`)}
              className="rounded-[28px] bg-white p-8 shadow-[0_12px_35px_rgba(255,79,145,.10)] transition hover:-translate-y-2"
            >
              <div
                className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${action.bg}`}
              >
                <Icon className={action.color} size={32} />
              </div>

              <h3 className="mt-5 text-2xl font-bold text-[#231942]">
                {action.title}
              </h3>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default QuickActions;