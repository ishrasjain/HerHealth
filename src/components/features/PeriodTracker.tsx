import { useMemo, useState } from "react";
import toast from "react-hot-toast";

import { usePeriod } from "../../hooks/usePeriod";

import PeriodHeader from "./PeriodHeader";
import PeriodSummary from "./PeriodSummary";
import PeriodForm from "./PeriodForm";
import FlowSelector from "./FlowSelector";
import CycleCalendar from "./CycleCalendar";
import SymptomsSelector from "./SymptomsSelector";
import NotesCard from "./NotesCard";

const PeriodTracker = () => {
  const { period, savePeriod } = usePeriod();

  const [startDate, setStartDate] = useState(period.startDate);
  const [cycleLength, setCycleLength] = useState(period.cycleLength);
  const [periodLength, setPeriodLength] = useState(period.periodLength);
  const [flow, setFlow] = useState(period.flow || "Medium");
  const [symptoms, setSymptoms] = useState<string[]>(period.symptoms || []);
  const [notes, setNotes] = useState(period.notes || "");

  const summary = useMemo(() => {
    if (!startDate) {
      return {
        nextPeriod: "--",
        cycleDay: 0,
        ovulation: "--",
      };
    }

    const start = new Date(startDate);

    const nextPeriod = new Date(start);
    nextPeriod.setDate(start.getDate() + cycleLength);

    const ovulation = new Date(start);
    ovulation.setDate(start.getDate() + cycleLength - 14);

    const today = new Date();

    const cycleDay =
      Math.floor(
        (today.getTime() - start.getTime()) /
          (1000 * 60 * 60 * 24)
      ) + 1;

    return {
      nextPeriod: nextPeriod.toLocaleDateString(),
      cycleDay,
      ovulation: ovulation.toLocaleDateString(),
    };
  }, [startDate, cycleLength]);

  const save = () => {
    savePeriod({
      startDate,
      cycleLength,
      periodLength,
      flow,
      symptoms,
      notes,
    });

    toast.success("💖 Cycle Saved Successfully!");
  };

  return (
    <div className="space-y-8">
      <PeriodHeader />

      <PeriodSummary
        nextPeriod={summary.nextPeriod}
        cycleDay={summary.cycleDay}
        ovulation={summary.ovulation}
      />

      <CycleCalendar />

      <PeriodForm
        startDate={startDate}
        cycleLength={cycleLength}
        periodLength={periodLength}
        setStartDate={setStartDate}
        setCycleLength={setCycleLength}
        setPeriodLength={setPeriodLength}
      />

      <FlowSelector
        flow={flow}
        setFlow={setFlow}
      />

      <SymptomsSelector
        selected={symptoms}
        setSelected={setSymptoms}
      />

      <NotesCard
        notes={notes}
        setNotes={setNotes}
      />

      <div className="flex justify-end">
        <button
          onClick={save}
          className="rounded-full bg-gradient-to-r from-pink-500 via-pink-400 to-pink-500 px-10 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105"
        >
          💖 Save Cycle
        </button>
      </div>
    </div>
  );
};

export default PeriodTracker;