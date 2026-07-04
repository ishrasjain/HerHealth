import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePeriod } from "../../hooks/usePeriod";

const CalendarWidget = () => {
  const { period } = usePeriod();

  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [loggedPeriods, setLoggedPeriods] = useState<string[]>(() => {
  const saved = localStorage.getItem("logged-periods");
  return saved ? JSON.parse(saved) : [];
});

  const monthName = currentMonth.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const firstDay = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  );

  const lastDay = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  );

  const startOffset = (firstDay.getDay() + 6) % 7;

  const totalDays = lastDay.getDate();

  const cells = useMemo(() => {
    const arr: (number | null)[] = [];

    for (let i = 0; i < startOffset; i++) {
      arr.push(null);
    }

    for (let i = 1; i <= totalDays; i++) {
      arr.push(i);
    }

    while (arr.length % 7 !== 0) {
      arr.push(null);
    }

    return arr;
  }, [startOffset, totalDays]);

  const periodStart = period.startDate
    ? new Date(period.startDate)
    : null;

  const previousMonth = () => {
    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() - 1,
        1
      )
    );
  };

  const nextMonth = () => {
    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + 1,
        1
      )
    );
  };
  const togglePeriod = (date: Date) => {
  const key = date.toISOString().split("T")[0];

  let updated: string[];

  if (loggedPeriods.includes(key)) {
    updated = loggedPeriods.filter((d) => d !== key);
  } else {
    updated = [...loggedPeriods, key];
  }

  setLoggedPeriods(updated);

  localStorage.setItem(
    "logged-periods",
    JSON.stringify(updated)
  );
};
    return (
    <div className="rounded-[35px] bg-white p-8 shadow-[0_10px_40px_rgba(255,105,180,0.08)]">

      {/* Header */}

      <div className="mb-8 flex items-center justify-between">

        <div>

          <h2 className="text-3xl font-bold text-[#231942]">
            📅 Cycle Calendar
          </h2>

          <p className="mt-2 text-gray-500">
            {monthName}
          </p>

        </div>

        <div className="flex gap-3">

          <button
            onClick={previousMonth}
            className="rounded-full bg-pink-100 p-3 text-pink-500 transition hover:bg-pink-500 hover:text-white"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={nextMonth}
            className="rounded-full bg-pink-100 p-3 text-pink-500 transition hover:bg-pink-500 hover:text-white"
          >
            <ChevronRight size={18} />
          </button>

        </div>

      </div>

      {/* Week Days */}

      <div className="grid grid-cols-7 gap-3">

        {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((day)=>(
          <div
            key={day}
            className="text-center font-semibold text-gray-400"
          >
            {day}
          </div>
        ))}

        {cells.map((day,index)=>{
                    if(day===null){
            return(
              <div
                key={index}
                className="h-14 w-14"
              />
            );
          }

          const cellDate = new Date(
            currentMonth.getFullYear(),
            currentMonth.getMonth(),
            day
          );
          const dateKey = cellDate.toISOString().split("T")[0];

const isLoggedPeriod =
  loggedPeriods.includes(dateKey);
            const isToday =
  cellDate.toDateString() ===
  today.toDateString();
            let isPeriod = false;
          let isFertile = false;
          let isOvulation = false;

          if (periodStart) {
            const cycleLength = period.cycleLength;
            const periodLength = period.periodLength;

            const diff = Math.floor(
              (cellDate.getTime() - periodStart.getTime()) /
                (1000 * 60 * 60 * 24)
            );

            if (diff >= 0) {
              const cycleDay = diff % cycleLength;

              isPeriod = cycleDay < periodLength;
              isOvulation = cycleDay === 14;
              isFertile =
                cycleDay >= 11 &&
                cycleDay <= 16;
            }
          }

          return (
  <div
    key={index}
    onClick={() => togglePeriod(cellDate)}
    className={`flex h-14 w-14 cursor-pointer items-center justify-center rounded-full text-lg font-semibold transition-all duration-300

              ${
                isLoggedPeriod || isPeriod
                  ? "bg-pink-500 text-white shadow-lg"
                  : isOvulation
                  ? "bg-purple-500 text-white"
                  : isFertile
                  ? "bg-purple-100 text-purple-700"
                  : isToday
                  ? "border-2 border-pink-500 text-pink-500"
                  : "hover:bg-pink-50 cursor-pointer"
              }
              `}
            >
              {day}
            </div>
          );
        })}

      </div>

      <div className="mt-8 flex flex-wrap gap-6">

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded-full bg-pink-500"></div>
          <span className="text-gray-500">
            Period
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded-full bg-purple-100"></div>
          <span className="text-gray-500">
            Fertile Window
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded-full bg-purple-500"></div>
          <span className="text-gray-500">
            Ovulation
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded-full border-2 border-pink-500"></div>
          <span className="text-gray-500">
            Today
          </span>
        </div>

      </div>

    </div>
  );
};

export default CalendarWidget;