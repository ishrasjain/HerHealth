import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-24 border-t border-pink-100 bg-white">

      <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-8 px-8 py-12 md:flex-row">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-pink-100">
            <Heart
              className="fill-pink-500 text-pink-500"
              size={18}
            />
          </div>

          <h2 className="bg-gradient-to-r from-pink-500 to-pink-400 bg-clip-text text-3xl font-bold text-transparent">
            HerHealth
          </h2>
        </Link>

        {/* Copyright */}
        <p className="text-center text-gray-500">
          © 2026 HerHealth. Made with ❤️ for women's wellness.
        </p>

        {/* Links */}
        <div className="flex items-center gap-8 text-gray-600">

          <Link
            to="/"
            className="transition hover:text-pink-500"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="transition hover:text-pink-500"
          >
            About
          </Link>

          <Link
            to="/login"
            className="transition hover:text-pink-500"
          >
            Login
          </Link>

        </div>

      </div>

    </footer>
  );
};

export default Footer;