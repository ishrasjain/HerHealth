const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const CycleCalendar = () => {
  const today = new Date();

  const currentMonth = today.toLocaleString("default", {
    month: "long",
  });

  const currentYear = today.getFullYear();

  const firstDay = new Date(currentYear, today.getMonth(), 1).getDay();

  const totalDays = new Date(
    currentYear,
    today.getMonth() + 1,
    0
  ).getDate();

  const cells = [];

  for (let i = 0; i < firstDay; i++) {
    cells.push(null);
  }

  for (let i = 1; i <= totalDays; i++) {
    cells.push(i);
  }

  return (
    <div className="rounded-[32px] bg-white p-8 shadow-[0_10px_40px_rgba(255,105,180,.08)]">

      <div className="mb-8 flex items-center justify-between">

        <h2 className="text-3xl font-bold text-[#231942]">
          📅 {currentMonth} {currentYear}
        </h2>

      </div>

      <div className="grid grid-cols-7 gap-3">

        {weekDays.map((day) => (
          <div
            key={day}
            className="pb-3 text-center font-semibold text-pink-400"
          >
            {day}
          </div>
        ))}

        {cells.map((day, index) => {

          const isToday = day === today.getDate();

          return (
            <div
              key={index}
              className={`flex h-14 items-center justify-center rounded-2xl transition-all

              ${
                day === null
                  ? ""
                  : isToday
                  ? "bg-gradient-to-r from-pink-500 to-pink-400 text-white shadow-lg"
                  : "hover:bg-pink-50"
              }`}
            >
              {day}
            </div>
          );
        })}

      </div>

    </div>
  );
};

export default CycleCalendar;