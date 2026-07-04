import {
  LayoutDashboard,
  CalendarDays,
  Smile,
  Droplets,
  BookHeart,
  Settings,
  LogOut,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentTab = new URLSearchParams(location.search).get("tab");

  return (
    <aside className="sticky top-0 h-screen w-[290px] border-r border-pink-100 bg-white p-8">

      {/* Logo */}

      <div
        className="mb-16 flex cursor-pointer items-center gap-3"
        onClick={() => navigate("/dashboard")}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100">
          🌸
        </div>

        <h2 className="bg-gradient-to-r from-pink-500 to-pink-400 bg-clip-text text-3xl font-bold text-transparent">
          HerHealth
        </h2>
      </div>

      <nav className="space-y-4">

        <SidebarItem
          icon={<LayoutDashboard size={22} />}
          title="Dashboard"
          active={location.pathname === "/dashboard"}
          onClick={() => navigate("/dashboard")}
        />

        <SidebarItem
          icon={<CalendarDays size={22} />}
          title="Period"
          active={
            location.pathname === "/features" &&
            currentTab === "period"
          }
          onClick={() => navigate("/features?tab=period")}
        />

        <SidebarItem
          icon={<Smile size={22} />}
          title="Mood"
          active={
            location.pathname === "/features" &&
            currentTab === "mood"
          }
          onClick={() => navigate("/features?tab=mood")}
        />

        <SidebarItem
          icon={<Droplets size={22} />}
          title="Water"
          active={
            location.pathname === "/features" &&
            currentTab === "water"
          }
          onClick={() => navigate("/features?tab=water")}
        />

        <SidebarItem
          icon={<BookHeart size={22} />}
          title="Journal"
          active={
            location.pathname === "/features" &&
            currentTab === "journal"
          }
          onClick={() => navigate("/features?tab=journal")}
        />

        <SidebarItem
          icon={<Settings size={22} />}
          title="Settings"
          active={location.pathname === "/settings"}
          onClick={() => navigate("/settings")}
        />

      </nav>

      <div className="mt-12">

        <SidebarItem
          icon={<LogOut size={22} />}
          title="Logout"
          onClick={() => {
            localStorage.removeItem("herhealth-user");
            navigate("/login");
          }}
        />

      </div>

    </aside>
  );
};

type Props = {
  icon: React.ReactNode;
  title: string;
  active?: boolean;
  onClick?: () => void;
};

const SidebarItem = ({
  icon,
  title,
  active,
  onClick,
}: Props) => (
  <button
    onClick={onClick}
    className={`flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-lg font-medium transition-all duration-300 ${
      active
        ? "bg-pink-500 text-white shadow-lg"
        : "text-gray-600 hover:bg-pink-50 hover:translate-x-1"
    }`}
  >
    {icon}
    {title}
  </button>
);

export default Sidebar;