import { useState } from "react";
import toast from "react-hot-toast";

import { useJournal } from "../../hooks/useJournal";

const JournalTracker = () => {
  const { journal, saveJournal } = useJournal();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const addEntry = () => {
    if (!title.trim() || !content.trim()) {
      toast.error("Please fill in both fields 💕");
      return;
    }

    const newEntry = {
      id: Date.now(),
      title,
      content,
      date: new Date().toLocaleDateString(),
    };

    saveJournal({
      entries: [newEntry, ...journal.entries],
    });

    setTitle("");
    setContent("");

    toast.success("Journal Saved 💖");
  };

  const deleteEntry = (id: number) => {
    saveJournal({
      entries: journal.entries.filter((entry) => entry.id !== id),
    });

    toast.success("Entry Deleted 🗑");
  };

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="rounded-[32px] bg-gradient-to-r from-pink-500 to-pink-400 p-8 text-white shadow-lg">

        <h1 className="text-4xl font-black">
          📖 Journal
        </h1>

        <p className="mt-3 text-pink-100">
          Capture your thoughts, memories and emotions every day.
        </p>

      </div>

      {/* Write Journal */}

      <div className="rounded-[32px] bg-white p-8 shadow-lg">

        <h2 className="text-3xl font-bold text-[#231942]">
          New Entry
        </h2>

        <div className="mt-8 space-y-6">

          <input
            type="text"
            placeholder="Title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-2xl border border-pink-100 p-4 outline-none focus:border-pink-400"
          />

          <textarea
            rows={6}
            placeholder="Write today's thoughts..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full rounded-2xl border border-pink-100 p-4 outline-none focus:border-pink-400"
          />

        </div>

        <div className="mt-8 flex justify-end">

          <button
            onClick={addEntry}
            className="rounded-full bg-gradient-to-r from-pink-500 to-pink-400 px-10 py-4 font-semibold text-white shadow-lg transition hover:scale-105"
          >
            💖 Save Entry
          </button>

        </div>

      </div>

      {/* Recent Entries */}

      <div className="rounded-[32px] bg-white p-8 shadow-lg">

        <h2 className="mb-8 text-3xl font-bold text-[#231942]">
          Recent Entries
        </h2>

        {journal.entries.length === 0 ? (

          <div className="rounded-3xl bg-pink-50 p-10 text-center">

            <div className="text-6xl">
              🌸
            </div>

            <h3 className="mt-4 text-2xl font-bold text-[#231942]">
              No Journal Entries Yet
            </h3>

            <p className="mt-3 text-gray-500">
              Start writing your first journal entry today.
            </p>

          </div>

        ) : (

          <div className="space-y-6">

            {journal.entries.map((entry) => (

              <div
                key={entry.id}
                className="rounded-3xl border border-pink-100 p-6"
              >

                <div className="flex items-start justify-between">

                  <div>

                    <h3 className="text-2xl font-bold text-[#231942]">
                      {entry.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-400">
                      {entry.date}
                    </p>

                  </div>

                  <button
                    onClick={() => deleteEntry(entry.id)}
                    className="rounded-full bg-red-50 px-4 py-2 text-red-500 transition hover:bg-red-100"
                  >
                    🗑 Delete
                  </button>

                </div>

                <p className="mt-6 whitespace-pre-line text-gray-600">
                  {entry.content}
                </p>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default JournalTracker;