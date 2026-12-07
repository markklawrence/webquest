import { motion } from "framer-motion";
import { Zap, Star, ArrowLeft, Map, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Reusable Game HUD bar shown at top of every lesson screen
function GameHUD({ chapter, lessonTitle, currentSlide, totalSlides, xp = 0, kingdom = "html" }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const progress = Math.round(((currentSlide + 1) / totalSlides) * 100);

  const kingdomColors = {
    html:       { bar: "from-emerald-500 to-green-400",  text: "text-emerald-400",  border: "border-emerald-500/30",  bg: "bg-emerald-500/10" },
    css:        { bar: "from-cyan-500 to-blue-400",      text: "text-cyan-400",     border: "border-cyan-500/30",     bg: "bg-cyan-500/10" },
    javascript: { bar: "from-yellow-500 to-amber-400",  text: "text-yellow-400",   border: "border-yellow-500/30",   bg: "bg-yellow-500/10" },
    react:      { bar: "from-blue-500 to-sky-400",       text: "text-blue-400",     border: "border-blue-500/30",     bg: "bg-blue-500/10" },
    volcano:    { bar: "from-orange-500 to-red-400",     text: "text-orange-400",   border: "border-orange-500/30",   bg: "bg-orange-500/10" },
  };

  const theme = kingdomColors[kingdom] || kingdomColors.html;

  return (
    <header className="flex-shrink-0 flex items-center justify-between px-5 py-2.5 border-b border-white/10 bg-black/50 backdrop-blur-md z-30">
      {/* Left: Return to Kingdom Map button + Chapter + Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(`/kingdom/${kingdom}`)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-xs border border-white/15 transition hover:scale-105 cursor-pointer shadow-sm group"
          title="Return to Kingdom Map"
        >
          <ArrowLeft size={13} className="text-gray-300 group-hover:-translate-x-0.5 transition-transform" />
          <span className="hidden sm:inline font-cinzel font-semibold">Return to Kingdom Map</span>
          <span className="sm:hidden font-cinzel">Kingdom</span>
        </button>

        <div className={`px-2.5 py-1 rounded-lg ${theme.bg} border ${theme.border}`}>
          <span className={`text-xs font-bold uppercase tracking-widest ${theme.text}`}>{chapter}</span>
        </div>
        <h1 className="text-sm font-semibold text-white/80 hidden lg:block truncate max-w-[220px]">{lessonTitle}</h1>
      </div>

      {/* Center: Progress Bar */}
      <div className="flex-1 mx-6 hidden md:flex flex-col items-center">
        <div className="w-full max-w-xs">
          <div className="flex justify-between text-[11px] text-gray-400 mb-1">
            <span>Progress</span>
            <span>{currentSlide + 1} / {totalSlides}</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${theme.bar}`}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      {/* Right: World Map + XP Badge */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={() => navigate("/adventure")}
          className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white text-xs transition cursor-pointer"
          title="Adventure World Map"
        >
          <Map size={12} />
          <span>World Map</span>
        </button>

        <motion.div
          key={user ? user.total_xp : xp}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30"
          title={user ? `Logged in as ${user.username} - Total XP` : "Quest Reward XP"}
        >
          <Zap size={13} className="text-amber-400" />
          <span className="text-amber-300 text-xs font-bold">
            {user ? `${user.total_xp} XP` : `${xp} XP`}
          </span>
        </motion.div>
        <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/10" title="Player Level">
          <Star size={13} className="text-purple-400" />
          <span className="text-purple-300 text-xs font-bold">
            Lv.{user ? Math.floor((user.total_xp || 0) / 200) + 1 : 1}
          </span>
        </div>
      </div>
    </header>
  );
}

export default GameHUD;
