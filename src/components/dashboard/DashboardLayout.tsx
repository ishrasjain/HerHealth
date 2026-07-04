import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

type DashboardLayoutProps = {
  children: React.ReactNode;
};

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div className="min-h-screen bg-[#FFF8FB]">

      <div className="mx-auto flex max-w-[1700px]">

        <Sidebar />

        <main className="flex-1 p-8">

          <Topbar />

          <div className="mt-8">
            {children}
          </div>

        </main>

      </div>

    </div>
  );
};

export default DashboardLayout;