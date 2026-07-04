import { Bell, Search } from "lucide-react";

const Topbar = () => {
  return (
    <header className="flex items-center justify-between rounded-[30px] bg-white px-8 py-6 shadow-[0_12px_35px_rgba(255,79,145,.08)]">

      <div>

        <p className="text-gray-500">
          Welcome Back 👋
        </p>

        <h1 className="mt-2 text-4xl font-extrabold text-[#231942]">
          Good Morning, Ishra 🌸
        </h1>

      </div>

      <div className="flex items-center gap-5">

        <div className="flex items-center gap-3 rounded-full bg-pink-50 px-5 py-3">

          <Search
            size={20}
            className="text-pink-400"
          />

          <input
            placeholder="Search..."
            className="bg-transparent outline-none"
          />

        </div>

        <button className="rounded-full bg-pink-50 p-4">
          <Bell className="text-pink-500" />
        </button>

        <img
          src="https://i.pravatar.cc/60"
          className="h-12 w-12 rounded-full"
        />

      </div>

    </header>
  );
};

export default Topbar;