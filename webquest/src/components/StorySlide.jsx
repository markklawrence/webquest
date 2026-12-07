import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, MessageSquare } from "lucide-react";
import MascotCard from "./MascotCard";

// Typewriter hook for animated text
function useTypewriter(text = "", speed = 18) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    if (!text) { setDone(true); return; }

    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return { displayed, done };
}

function StorySlide({
  chapter = "Chapter I",
  title,
  mentor = "Elder Oak",
  image,
  dialogue = "",
  currentSlide,
  totalSlides,
  onBack,
  onNext,
  kingdomId,
}) {
  const { displayed, done } = useTypewriter(dialogue, 16);

  const THEMES = {
    "Reactor Rex": {
      badge: "bg-blue-500/10 border-blue-500/30 text-blue-400",
      boxBg: "bg-[#071528]",
      boxBorder: "border-blue-500/30",
      glow: "rgba(59,130,246,0.15)",
      corner: "border-blue-500/40",
      accentText: "text-blue-400",
      cursor: "bg-blue-400",
      btn: "bg-blue-600 hover:bg-blue-500 shadow-blue-900/50 hover:shadow-blue-700/50",
    },
    "Volcano Lord": {
      badge: "bg-orange-500/10 border-orange-500/30 text-orange-400",
      boxBg: "bg-[#1f0a03]",
      boxBorder: "border-orange-500/30",
      glow: "rgba(234,88,12,0.15)",
      corner: "border-orange-500/40",
      accentText: "text-orange-400",
      cursor: "bg-orange-400",
      btn: "bg-orange-600 hover:bg-orange-500 shadow-orange-900/50 hover:shadow-orange-700/50",
    },
    "Thunder Peak": {
      badge: "bg-yellow-500/10 border-yellow-500/30 text-yellow-400",
      boxBg: "bg-[#181504]",
      boxBorder: "border-yellow-500/30",
      glow: "rgba(234,179,8,0.15)",
      corner: "border-yellow-500/40",
      accentText: "text-yellow-400",
      cursor: "bg-yellow-400",
      btn: "bg-yellow-600 hover:bg-yellow-500 shadow-yellow-900/50 hover:shadow-yellow-700/50",
    },
    "River Sage": {
      badge: "bg-cyan-500/10 border-cyan-500/30 text-cyan-400",
      boxBg: "bg-[#081824]",
      boxBorder: "border-cyan-500/30",
      glow: "rgba(6,182,212,0.15)",
      corner: "border-cyan-500/40",
      accentText: "text-cyan-400",
      cursor: "bg-cyan-400",
      btn: "bg-cyan-600 hover:bg-cyan-500 shadow-cyan-900/50 hover:shadow-cyan-700/50",
    },
    "Elder Oak": {
      badge: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
      boxBg: "bg-[#0e1810]",
      boxBorder: "border-emerald-500/30",
      glow: "rgba(16,185,129,0.08)",
      corner: "border-emerald-500/40",
      accentText: "text-emerald-400",
      cursor: "bg-emerald-400",
      btn: "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/50 hover:shadow-emerald-700/50",
    },
  };

  const theme = THEMES[mentor] || THEMES["Elder Oak"];

  // Skip to end of typing
  const handleNext = () => {
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex-1 flex items-center justify-center p-6 overflow-hidden"
    >
        {/* Scene container */}
        <div className="w-full max-w-6xl h-full flex gap-6">

          {/* LEFT: Mascot / Character Panel */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="w-64 flex-shrink-0 flex items-center justify-center"
          >
            <MascotCard mentorName={mentor} image={image} />
          </motion.div>

          {/* RIGHT: Dialogue Panel */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex-1 flex flex-col justify-center gap-6"
          >
            {/* Chapter badge */}
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-lg border text-xs font-bold uppercase tracking-widest ${theme.badge}`}>
                {chapter}
              </span>
              {title && (
                <h2 className="text-2xl font-cinzel text-white font-bold">{title}</h2>
              )}
            </div>

            {/* RPG Dialogue Box */}
            <div
              className={`relative rounded-3xl ${theme.boxBg} border ${theme.boxBorder} p-8 shadow-2xl overflow-hidden`}
              style={{ boxShadow: `0 0 40px ${theme.glow}` }}
            >
              {/* Decorative corner elements */}
              <div className={`absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 ${theme.corner} rounded-tl-lg`} />
              <div className={`absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 ${theme.corner} rounded-tr-lg`} />
              <div className={`absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 ${theme.corner} rounded-bl-lg`} />
              <div className={`absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 ${theme.corner} rounded-br-lg`} />

              {/* Mentor name tag */}
              <div className="flex items-center gap-2 mb-5">
                <MessageSquare size={16} className={theme.accentText} />
                <span className={`font-cinzel font-bold text-base ${theme.accentText}`}>{mentor}</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 1.2 }}
                  className={`w-2 h-2 rounded-full ${theme.cursor}`}
                />
              </div>

              {/* Dialogue text with typewriter */}
              <p className="text-gray-200 text-lg leading-8 whitespace-pre-line min-h-[160px]">
                {displayed}
                {!done && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.5 }}
                    className={`inline-block w-0.5 h-5 ${theme.cursor} ml-0.5 align-middle`}
                  />
                )}
              </p>

              {/* Tap to continue hint */}
              {done && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`flex items-center gap-2 mt-6 ${theme.accentText} opacity-80 text-sm`}
                >
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  >
                    <ChevronRight size={16} />
                  </motion.div>
                  <span className="text-xs uppercase tracking-widest">Click Continue to proceed</span>
                </motion.div>
              )}
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <button
                onClick={onBack}
                disabled={currentSlide === 0}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-white font-semibold transition text-sm"
              >
                <ChevronLeft size={16} />
                Back
              </button>

              <button
                onClick={handleNext}
                className={`flex items-center gap-2 px-8 py-3 rounded-xl text-white font-bold transition text-sm shadow-lg hover:scale-105 ${theme.btn}`}
              >
                {currentSlide === totalSlides - 1 ? "Complete Quest" : "Continue"}
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        </div>
    </motion.div>
  );
}

export default StorySlide;