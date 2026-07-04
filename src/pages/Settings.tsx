import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import DashboardLayout from "../components/dashboard/DashboardLayout";

type Profile = {
  name: string;
  email: string;
  phone: string;
  bio: string;
  image: string;
};

const STORAGE_KEY = "herhealth-profile";

const Settings = () => {
  const [profile, setProfile] = useState<Profile>({
    name: "",
    email: "",
    phone: "",
    bio: "",
    image: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      setProfile(JSON.parse(saved));
    } else {
      setProfile({
        name: "Ishra",
        email: "",
        phone: "",
        bio: "Frontend Developer 💖",
        image: "",
      });
    }
  }, []);

  const saveProfile = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    toast.success("Profile Updated 💖");
  };

  const uploadImage = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setProfile({
        ...profile,
        image: reader.result as string,
      });
    };

    reader.readAsDataURL(file);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Header */}

        <div className="rounded-[35px] bg-gradient-to-r from-pink-500 via-pink-400 to-pink-300 p-10 text-white shadow-xl">

          <h1 className="text-5xl font-black">
            ⚙️ Settings
          </h1>

          <p className="mt-3 text-lg opacity-90">
            Customize your HerHealth experience
          </p>

        </div>

        <div className="grid grid-cols-2 gap-8">

          {/* Profile */}

          <div className="rounded-[35px] bg-white p-8 shadow-[0_15px_45px_rgba(255,105,180,0.08)]">

            <h2 className="mb-8 text-3xl font-bold text-[#231942]">
              👤 Profile
            </h2>

            <div className="flex flex-col items-center">

              {profile.image ? (
  <img
    src={profile.image}
    alt="Profile"
    className="h-36 w-36 rounded-full border-4 border-pink-200 object-cover shadow-lg"
  />
) : (
  <div className="flex h-36 w-36 items-center justify-center rounded-full border-4 border-pink-200 bg-gradient-to-br from-pink-50 to-pink-100 shadow-lg">
    <span className="text-6xl font-bold text-pink-500">
      she
    </span>
  </div>
)}

              <label className="mt-5 cursor-pointer rounded-full bg-pink-500 px-6 py-3 font-semibold text-white transition hover:bg-pink-600">

                Upload Photo

                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={uploadImage}
                />

              </label>

            </div>

            <div className="mt-8 space-y-5">

              <input
                value={profile.name}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    name: e.target.value,
                  })
                }
                placeholder="Name"
                className="w-full rounded-2xl border border-pink-200 p-4 outline-none focus:border-pink-500"
              />

              <input
                value={profile.email}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    email: e.target.value,
                  })
                }
                placeholder="Email"
                className="w-full rounded-2xl border border-pink-200 p-4 outline-none focus:border-pink-500"
              />

              <input
                value={profile.phone}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    phone: e.target.value,
                  })
                }
                placeholder="Phone"
                className="w-full rounded-2xl border border-pink-200 p-4 outline-none focus:border-pink-500"
              />

              <textarea
                rows={4}
                value={profile.bio}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    bio: e.target.value,
                  })
                }
                placeholder="Bio"
                className="w-full rounded-2xl border border-pink-200 p-4 outline-none focus:border-pink-500"
              />

              <button
                onClick={saveProfile}
                className="w-full rounded-2xl bg-pink-500 py-4 text-lg font-bold text-white transition hover:bg-pink-600"
              >
                Save Changes
              </button>

            </div>

          </div>
                    {/* Right Side */}

          <div className="space-y-8">

            {/* Notifications */}

            <div className="rounded-[35px] bg-white p-8 shadow-[0_15px_45px_rgba(255,105,180,0.08)]">

              <h2 className="mb-8 text-3xl font-bold text-[#231942]">
                🔔 Notifications
              </h2>

              <div className="space-y-5">

                <label className="flex items-center justify-between rounded-2xl border border-pink-100 p-4 hover:bg-pink-50">
                  <span>Period Reminder</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-5 w-5 accent-pink-500"
                  />
                </label>

                <label className="flex items-center justify-between rounded-2xl border border-pink-100 p-4 hover:bg-pink-50">
                  <span>Water Reminder</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-5 w-5 accent-pink-500"
                  />
                </label>

                <label className="flex items-center justify-between rounded-2xl border border-pink-100 p-4 hover:bg-pink-50">
                  <span>Mood Reminder</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-5 w-5 accent-pink-500"
                  />
                </label>

                <label className="flex items-center justify-between rounded-2xl border border-pink-100 p-4 hover:bg-pink-50">
                  <span>Journal Reminder</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-5 w-5 accent-pink-500"
                  />
                </label>

              </div>

            </div>

            {/* About */}

            <div className="rounded-[35px] bg-white p-8 shadow-[0_15px_45px_rgba(255,105,180,0.08)]">

              <h2 className="mb-6 text-3xl font-bold text-[#231942]">
                ❤️ About HerHealth
              </h2>

              <div className="space-y-3 text-gray-600">

                <p>
                  <strong>Version:</strong> 1.0.0
                </p>

                <p>
                  Built with React + TypeScript + Tailwind CSS
                </p>

                <p>
                  Designed & Developed by
                  <span className="font-bold text-pink-500">
                    {" "}Ishra S Jain
                  </span>
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom Cards */}

        <div className="grid grid-cols-2 gap-8">

          {/* Privacy */}

          <div className="rounded-[35px] bg-white p-8 shadow-[0_15px_45px_rgba(255,105,180,0.08)]">

            <h2 className="mb-6 text-3xl font-bold text-[#231942]">
              🔒 Privacy & Data
            </h2>

            <div className="space-y-4">

              <button
                className="w-full rounded-2xl border border-pink-200 p-4 text-left transition hover:bg-pink-50"
              >
                Export My Data
              </button>

              <button
                onClick={() => {
                  localStorage.removeItem("herhealth-period");
                  localStorage.removeItem("herhealth-water");
                  localStorage.removeItem("herhealth-mood");
                  localStorage.removeItem("herhealth-journal");

                  toast.success("App data cleared 💖");
                }}
                className="w-full rounded-2xl border border-red-200 p-4 text-left text-red-500 transition hover:bg-red-50"
              >
                Clear Wellness Data
              </button>

            </div>

          </div>

          {/* Logout */}

          <div className="rounded-[35px] bg-white p-8 shadow-[0_15px_45px_rgba(255,105,180,0.08)]">

            <h2 className="mb-6 text-3xl font-bold text-[#231942]">
              🚪 Account
            </h2>

            <p className="mb-6 text-gray-500">
              Securely logout from your HerHealth account.
            </p>

            <button
              onClick={() => {
                localStorage.removeItem("herhealth-user");
                window.location.href = "/login";
              }}
              className="w-full rounded-2xl bg-pink-500 py-4 text-lg font-bold text-white transition hover:bg-pink-600"
            >
              Logout
            </button>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default Settings;