import Navbar from "../components/layout/Navbar";
import Hero from "../components/landing/Hero";
import FeatureCards from "../components/landing/FeatureCards";
import QuickActions from "../components/landing/QuickActions";
import MadeForYou from "../components/landing/MadeForYou";
import Footer from "../components/layout/Footer";

const Home = () => {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FFF8FB]">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Feature Cards */}
      <FeatureCards />

      {/* Quick Actions */}
      <QuickActions />

      {/* Made For You */}
      <MadeForYou />

      {/* Footer */}
      <Footer />
    </main>
  );
};

export default Home;