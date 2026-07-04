type Props = {
  flow: string;
  setFlow: (flow: string) => void;
};

const flows = [
  {
    label: "Light",
    emoji: "🩷",
  },
  {
    label: "Medium",
    emoji: "❤️",
  },
  {
    label: "Heavy",
    emoji: "🩸",
  },
];

const FlowSelector = ({
  flow,
  setFlow,
}: Props) => {
  return (
    <div className="rounded-[32px] bg-white p-8 shadow-[0_10px_40px_rgba(255,105,180,.08)]">

      <h2 className="text-3xl font-bold text-[#231942]">
        Flow
      </h2>

      <p className="mt-2 text-gray-500">
        Select today's flow.
      </p>

      <div className="mt-8 flex gap-5">

        {flows.map((item) => (

          <button
            key={item.label}
            onClick={() => setFlow(item.label)}
            className={`flex-1 rounded-3xl py-5 text-xl font-semibold transition-all

            ${
              flow === item.label
                ? "bg-gradient-to-r from-pink-500 to-pink-400 text-white shadow-lg"
                : "bg-pink-50 hover:bg-pink-100"
            }
            `}
          >
            <div className="text-3xl">
              {item.emoji}
            </div>

            <div className="mt-3">
              {item.label}
            </div>

          </button>

        ))}

      </div>

    </div>
  );
};

export default FlowSelector;