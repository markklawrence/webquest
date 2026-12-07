import { Link } from "react-router-dom";
import { Sparkles, User, LogOut } from "lucide-react";
import logo from "../assets/images/webquest-logo.png";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, openAuth, logout } = useAuth();

  return (
    <nav className="fixed top-7 left-8 right-8 z-50 rounded-2xl border border-white/20 bg-black/40 backdrop-blur-xl">
      <div className="h-24 flex items-center justify-between px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-4 hover:opacity-95 transition">
          <img src={logo} className="w-16 h-16 object-contain translate-y-2" alt="WebQuest Logo" />
          <div>
            <h1 className="font-cinzel text-4xl font-black tracking-tight">
              <span className="text-white">Web</span>
              <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                Quest
              </span>
            </h1>
            <p className="text-gray-300 text-sm">Learn • Explore • Build</p>
          </div>
        </Link>

        {/* Menu */}
        <ul className="hidden md:flex gap-12 text-white text-lg">
          <li>
            <Link to="/adventure" className="hover:text-emerald-400 transition font-medium">
              World Map
            </Link>
          </li>
          <li>
            <a href="#worlds" className="hover:text-emerald-400 transition">
              Kingdoms
            </a>
          </li>
          <li>
            <a href="#features" className="hover:text-emerald-400 transition">
              Features
            </a>
          </li>
        </ul>

        {/* Auth / Profile Area */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              {/* User XP Badge */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-sm font-bold shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                <Sparkles size={16} className="text-amber-400" />
                <span>{user.total_xp || 0} XP</span>
              </div>

              {/* User Tag */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm font-semibold">
                <User size={15} />
                <span>{user.username}</span>
              </div>

              {/* Logout button */}
              <button
                onClick={logout}
                title="Sign Out"
                className="p-2.5 rounded-xl border border-white/10 hover:border-red-500/30 text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition cursor-pointer"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div className="flex gap-4">
              <button
                onClick={() => openAuth("login")}
                className="px-7 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 font-semibold transition cursor-pointer"
              >
                Login
              </button>

              <button
                onClick={() => openAuth("register")}
                className="px-7 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-500 transition shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:scale-105 cursor-pointer"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;