type Props = {
  nextPeriod: string;
  cycleDay: number;
  ovulation: string;
};

const PeriodSummary = ({
  nextPeriod,
  cycleDay,
  ovulation,
}: Props) => {
  return (
    <div className="grid gap-6 md:grid-cols-3">

      <SummaryCard
        title="❤️ Next Period"
        value={nextPeriod}
        color="bg-pink-50"
      />

      <SummaryCard
        title="🌸 Cycle Day"
        value={`Day ${cycleDay}`}
        color="bg-purple-50"
      />

      <SummaryCard
        title="🌼 Ovulation"
        value={ovulation}
        color="bg-yellow-50"
      />

    </div>
  );
};

type CardProps = {
  title: string;
  value: string;
  color: string;
};

const SummaryCard = ({
  title,
  value,
  color,
}: CardProps) => (
  <div
    className={`rounded-[28px] ${color} p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)]`}
  >
    <h3 className="text-sm font-semibold text-gray-500">
      {title}
    </h3>

    <h2 className="mt-3 text-3xl font-bold text-[#231942]">
      {value}
    </h2>
  </div>
);

export default PeriodSummary;