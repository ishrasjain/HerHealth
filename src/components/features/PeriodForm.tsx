import { Minus, Plus } from "lucide-react";

type PeriodFormProps = {
  startDate: string;
  cycleLength: number;
  periodLength: number;

  setStartDate: (value: string) => void;
  setCycleLength: (value: number) => void;
  setPeriodLength: (value: number) => void;
};

const PeriodForm = ({
  startDate,
  cycleLength,
  periodLength,
  setStartDate,
  setCycleLength,
  setPeriodLength,
}: PeriodFormProps) => {
  return (
    <div className="rounded-[32px] bg-white p-8 shadow-[0_10px_40px_rgba(255,105,180,0.08)]">

      <h2 className="mb-8 text-3xl font-bold text-[#231942]">
        Cycle Information
      </h2>

      {/* Last Period */}
      <div className="mb-8">

        <label className="mb-3 block text-lg font-semibold text-[#231942]">
          ❤️ Last Period Date
        </label>

        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50 px-5 py-4 outline-none transition focus:border-pink-400"
        />

      </div>

      {/* Cycle Length */}

      <Counter
        title="🌸 Cycle Length"
        subtitle="Average menstrual cycle"
        value={cycleLength}
        decrease={() =>
          cycleLength > 20 &&
          setCycleLength(cycleLength - 1)
        }
        increase={() =>
          cycleLength < 40 &&
          setCycleLength(cycleLength + 1)
        }
      />

      {/* Period Length */}

      <div className="mt-8">

        <Counter
          title="🩸 Period Length"
          subtitle="Average bleeding days"
          value={periodLength}
          decrease={() =>
            periodLength > 2 &&
            setPeriodLength(periodLength - 1)
          }
          increase={() =>
            periodLength < 10 &&
            setPeriodLength(periodLength + 1)
          }
        />

      </div>

    </div>
  );
};

type CounterProps = {
  title: string;
  subtitle: string;
  value: number;
  decrease: () => void;
  increase: () => void;
};

const Counter = ({
  title,
  subtitle,
  value,
  decrease,
  increase,
}: CounterProps) => {
  return (
    <div className="rounded-3xl border border-pink-100 p-6">

      <div className="flex items-center justify-between">

        <div>

          <h3 className="text-xl font-bold text-[#231942]">
            {title}
          </h3>

          <p className="mt-2 text-gray-500">
            {subtitle}
          </p>

        </div>

        <div className="flex items-center gap-4">

          <button
            onClick={decrease}
            className="rounded-full bg-pink-100 p-3 transition hover:bg-pink-500 hover:text-white"
          >
            <Minus size={18} />
          </button>

          <div className="w-16 text-center text-3xl font-bold text-pink-500">
            {value}
          </div>

          <button
            onClick={increase}
            className="rounded-full bg-pink-100 p-3 transition hover:bg-pink-500 hover:text-white"
          >
            <Plus size={18} />
          </button>

        </div>

      </div>

    </div>
  );
};

export default PeriodForm;