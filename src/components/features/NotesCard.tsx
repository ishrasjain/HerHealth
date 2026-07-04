type Props = {
  notes: string;
  setNotes: (value: string) => void;
};

const NotesCard = ({
  notes,
  setNotes,
}: Props) => {
  return (
    <div className="rounded-[32px] bg-white p-8 shadow-lg">

      <h2 className="text-3xl font-bold text-[#231942]">
        📝 Notes
      </h2>

      <textarea
        rows={6}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Write today's notes..."
        className="mt-6 w-full rounded-3xl border border-pink-100 p-5 outline-none"
      />

    </div>
  );
};

export default NotesCard;