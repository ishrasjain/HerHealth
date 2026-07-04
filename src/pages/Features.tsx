import DashboardLayout from "../components/dashboard/DashboardLayout";
import FeatureTabs from "../components/features/FeatureTabs";

const Features = () => {
  return (
  <DashboardLayout>

      {/* Hero */}
      <div className="mx-auto max-w-7xl px-8 pt-14">

        <h1 className="text-6xl font-black text-[#231942]">
          Your Wellness Hub 🌸
        </h1>

        <p className="mt-4 max-w-2xl text-xl leading-9 text-gray-500">
          Everything you need to understand your body, build healthy habits,
          and take care of yourself—all in one beautiful place.
        </p>

      </div>

      <FeatureTabs />

    return (
  </DashboardLayout>
  );
};

export default Features;