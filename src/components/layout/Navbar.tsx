import { Heart } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: "About", path: "/about" },
    { name: "Login", path: "/login" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-8 pt-6">
      <nav className="mx-auto flex max-w-[1500px] items-center justify-between rounded-full border border-pink-100/70 bg-white/90 px-10 py-5 backdrop-blur-xl shadow-[0_20px_60px_rgba(255,79,145,0.12)]">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-4 transition hover:scale-[1.02]"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink-100 to-pink-200 shadow-md">
            🌸
          </div>

          <div className="flex items-center gap-2">
            <h1 className="bg-gradient-to-r from-pink-500 via-pink-400 to-pink-500 bg-clip-text text-4xl font-extrabold text-transparent">
              HerHealth
            </h1>

            <Heart
              size={18}
              className="fill-pink-400 text-pink-400"
            />
          </div>
        </Link>

        {/* Navigation */}
        <ul className="hidden items-center gap-12 md:flex">
          {navItems.map((item) => {
            const active = location.pathname === item.path;

            return (
              <li key={item.name} className="relative">
                <Link
                  to={item.path}
                  className={`text-lg font-semibold transition-all duration-300 ${
                    active
                      ? "text-pink-500"
                      : "text-[#231942] hover:text-pink-500"
                  }`}
                >
                  {item.name}
                </Link>

                {active && (
                  <span className="absolute -bottom-3 left-1/2 h-[3px] w-8 -translate-x-1/2 rounded-full bg-pink-500"></span>
                )}
              </li>
            );
          })}
        </ul>

        {/* CTA Button */}
        <Link to="/login">
          <button className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-pink-400 px-8 py-4 text-lg font-semibold text-white shadow-[0_18px_40px_rgba(255,79,145,0.28)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_25px_55px_rgba(255,79,145,0.35)]">
            <span>Get Started</span>

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;