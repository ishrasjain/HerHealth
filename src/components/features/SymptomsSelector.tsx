type Props = {
  selected: string[];
  setSelected: (value: string[]) => void;
};

const symptoms = [
  "🤕 Cramps",
  "😴 Fatigue",
  "🤢 Nausea",
  "😖 Headache",
  "🍫 Cravings",
  "💖 Tender Breasts",
  "😌 No Symptoms",
];

const SymptomsSelector = ({
  selected,
  setSelected,
}: Props) => {
  const toggle = (symptom: string) => {
    if (selected.includes(symptom)) {
      setSelected(selected.filter((s) => s !== symptom));
    } else {
      setSelected([...selected, symptom]);
    }
  };

  return (
    <div className="rounded-[32px] bg-white p-8 shadow-lg">

      <h2 className="text-3xl font-bold text-[#231942]">
        Today's Symptoms
      </h2>

      <div className="mt-8 flex flex-wrap gap-4">

        {symptoms.map((symptom) => (

          <button
            key={symptom}
            onClick={() => toggle(symptom)}
            className={`rounded-full px-6 py-3 transition

            ${
              selected.includes(symptom)
                ? "bg-pink-500 text-white"
                : "bg-pink-50"
            }
            `}
          >
            {symptom}
          </button>

        ))}

      </div>

    </div>
  );
};

export default SymptomsSelector;