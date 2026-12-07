import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, ArrowLeft, Map, Star, Zap, Sparkles, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";
import gameAudio from "../utils/gameAudio";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";

// Simple confetti particles
function Particle({ delay, themeColor }) {
  const colors = themeColor === "cyan" 
    ? ["#38bdf8", "#06b6d4", "#3b82f6", "#f59e0b", "#ec4899", "#a855f7"]
    : ["#10b981", "#f59e0b", "#8b5cf6", "#3b82f6", "#ef4444", "#ec4899"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const x = Math.random() * 100;
  const size = Math.random() * 8 + 4;
  const duration = Math.random() * 2 + 2;

  return (
    <motion.div
      className="absolute top-0 rounded-sm pointer-events-none"
      style={{ left: `${x}%`, width: size, height: size, backgroundColor: color }}
      initial={{ y: -20, opacity: 1, rotate: 0 }}
      animate={{ y: "110vh", opacity: [1, 1, 0], rotate: 360 * 3 }}
      transition={{ duration, delay, ease: "easeIn" }}
    />
  );
}

function RewardSlide({
  title = "Quest Complete!",
  subtitle = "Congratulations, Explorer!",
  mentor = "Elder Oak",
  dialogue,
  rewards = [],
  kingdomId = "html",
  lessonId = 1,
  xpReward = 100,
}) {
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();
  const [showParticles, setShowParticles] = useState(true);
  const [unlockedAchievement, setUnlockedAchievement] = useState(null);
  const [particles] = useState(() =>
    Array.from({ length: 70 }, (_, i) => ({ id: i, delay: Math.random() * 1.5 }))
  );

  const THEMES = {
    react: {
      mentorEmoji: "⚛️",
      border: "border-blue-500/30",
      cardBg: "bg-[#091524]",
      shadow: "shadow-[0_0_80px_rgba(59,130,246,0.25)]",
      sub: "text-blue-400",
      grad: "from-blue-500 via-cyan-400 to-blue-500",
      btn: "bg-blue-600 hover:bg-blue-500 shadow-blue-900/50",
      glowBg: "bg-blue-500/10",
      particleColor: "cyan",
      mentorText: "text-blue-300",
      glowGradient: "radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.12) 0%, transparent 65%)",
      badge: "bg-blue-500/15 border-blue-400/30 text-blue-200",
    },
    volcano: {
      mentorEmoji: "🌋",
      border: "border-orange-500/30",
      cardBg: "bg-[#180a06]",
      shadow: "shadow-[0_0_80px_rgba(249,115,22,0.25)]",
      sub: "text-orange-400",
      grad: "from-orange-500 via-red-400 to-orange-500",
      btn: "bg-orange-600 hover:bg-orange-500 shadow-orange-900/50",
      glowBg: "bg-orange-500/10",
      particleColor: "emerald",
      mentorText: "text-orange-300",
      glowGradient: "radial-gradient(ellipse at 50% 0%, rgba(249,115,22,0.12) 0%, transparent 65%)",
      badge: "bg-orange-500/15 border-orange-400/30 text-orange-200",
    },
    javascript: {
      mentorEmoji: "⚡",
      border: "border-yellow-500/30",
      cardBg: "bg-[#161307]",
      shadow: "shadow-[0_0_80px_rgba(234,179,8,0.25)]",
      sub: "text-yellow-400",
      grad: "from-yellow-400 via-amber-300 to-yellow-400",
      btn: "bg-yellow-600 hover:bg-yellow-500 shadow-yellow-900/50",
      glowBg: "bg-yellow-500/10",
      particleColor: "cyan",
      mentorText: "text-yellow-300",
      glowGradient: "radial-gradient(ellipse at 50% 0%, rgba(234,179,8,0.12) 0%, transparent 65%)",
      badge: "bg-yellow-500/15 border-yellow-400/30 text-yellow-200",
    },
    css: {
      mentorEmoji: "🌊",
      border: "border-cyan-500/30",
      cardBg: "bg-[#071520]",
      shadow: "shadow-[0_0_80px_rgba(6,182,212,0.25)]",
      sub: "text-cyan-400",
      grad: "from-cyan-400 via-sky-300 to-cyan-400",
      btn: "bg-cyan-600 hover:bg-cyan-500 shadow-cyan-900/50",
      glowBg: "bg-cyan-500/10",
      particleColor: "cyan",
      mentorText: "text-cyan-300",
      glowGradient: "radial-gradient(ellipse at 50% 0%, rgba(6,182,212,0.12) 0%, transparent 65%)",
      badge: "bg-cyan-500/15 border-cyan-400/30 text-cyan-200",
    },
    html: {
      mentorEmoji: "🌳",
      border: "border-emerald-500/30",
      cardBg: "bg-[#0c160f]",
      shadow: "shadow-[0_0_80px_rgba(16,185,129,0.25)]",
      sub: "text-emerald-400",
      grad: "from-emerald-500 via-amber-400 to-emerald-500",
      btn: "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/50",
      glowBg: "bg-emerald-500/10",
      particleColor: "emerald",
      mentorText: "text-emerald-300",
      glowGradient: "radial-gradient(ellipse at 50% 0%, rgba(16,185,129,0.12) 0%, transparent 65%)",
      badge: "bg-emerald-500/15 border-emerald-400/30 text-emerald-200",
    },
  };

  const themeKey =
    kingdomId?.toLowerCase() ||
    (mentor === "Reactor Rex"
      ? "react"
      : mentor === "Volcano Lord"
      ? "volcano"
      : mentor === "Thunder Peak"
      ? "javascript"
      : mentor === "River Sage"
      ? "css"
      : "html");

  const theme = THEMES[themeKey] || THEMES.html;

  useEffect(() => {
    try {
      gameAudio.playVictory();
    } catch {
      // Audio fallback
    }
    const t = setTimeout(() => setShowParticles(false), 4500);

    // Persist progress and XP to FastAPI + PostgreSQL
    const recordProgress = async () => {
      try {
        const res = await api.progress.complete(kingdomId, lessonId, xpReward);
        if (refreshUser) refreshUser();
        if (res && res.new_achievements && res.new_achievements.length > 0) {
          setUnlockedAchievement(res.new_achievements[0]);
        }
      } catch (err) {
        // If not logged in, silently fallback or log
        console.info("Progress saved locally (login to sync with PostgreSQL):", err.message);
      }
    };

    recordProgress();

    return () => clearTimeout(t);
  }, [kingdomId, lessonId, xpReward]);

  const mentorEmoji = theme.mentorEmoji;
  const themeBorder = theme.border;
  const themeCardBg = theme.cardBg;
  const themeShadow = theme.shadow;
  const themeSub = theme.sub;
  const themeGrad = theme.grad;
  const themeBtn = theme.btn;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 flex items-center justify-center p-6 relative overflow-hidden"
    >
      {/* Confetti */}
      <AnimatePresence>
        {showParticles && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
            {particles.map((p) => (
              <Particle key={p.id} delay={p.delay} themeColor={theme.particleColor} />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Achievement Toast Banner if unlocked */}
      <AnimatePresence>
        {unlockedAchievement && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-6 z-30 flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-amber-500/20 border border-amber-400/50 backdrop-blur-xl text-amber-200 shadow-[0_0_30px_rgba(245,158,11,0.4)]"
          >
            <div className="p-2 rounded-xl bg-amber-500/30 text-amber-300">
              <Award size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-widest text-amber-400">
                Achievement Unlocked!
              </p>
              <h4 className="font-bold text-white text-sm font-cinzel">{unlockedAchievement.title}</h4>
              <p className="text-xs text-amber-100/80">{unlockedAchievement.description}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background ambient glows */}
      <div className={`absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full ${theme.glowBg} blur-[100px] pointer-events-none`} />

      {/* Main card */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className={`relative z-20 w-full max-w-2xl rounded-3xl ${themeCardBg} border ${themeBorder} ${themeShadow} p-8 md:p-12 text-center text-white`}
      >
        {/* Kingdom badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 text-xs uppercase tracking-widest text-gray-300 font-semibold">
          <span>{mentorEmoji}</span>
          <span>{kingdomId.toUpperCase()} KINGDOM QUEST</span>
        </div>

        {/* Trophy icon */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 15 }}
          className="relative inline-flex items-center justify-center mb-6"
        >
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-amber-600 via-yellow-400 to-amber-300 flex items-center justify-center shadow-[0_0_50px_rgba(245,158,11,0.5)]">
            <Trophy size={48} className="text-black" />
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-2 rounded-3xl border border-yellow-400/40 pointer-events-none"
          />
        </motion.div>

        {/* Title & subtitle */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-5xl font-cinzel font-black tracking-tight"
        >
          <span className={`bg-gradient-to-r ${themeGrad} bg-clip-text text-transparent`}>
            {title}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className={`mt-2 text-base font-semibold ${themeSub}`}
        >
          {subtitle}
        </motion.p>

        {/* Mentor dialogue speech bubble */}
        {dialogue && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="my-6 p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-left relative"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{mentorEmoji}</span>
              <span className={`text-xs font-bold uppercase tracking-wider ${theme.mentorText}`}>
                {mentor}'s Blessing
              </span>
            </div>
            <p className="text-gray-300 text-sm italic leading-relaxed">
              "{dialogue}"
            </p>
          </motion.div>
        )}

        {/* Rewards badges */}
        {rewards && rewards.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mb-8"
          >
            <p className="text-xs uppercase tracking-widest text-amber-400 mb-4 font-bold flex items-center justify-center gap-2">
              <Sparkles size={13} className="text-amber-400" />
              Spoils of Victory
              <Sparkles size={13} className="text-amber-400" />
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {rewards.map((reward, i) => {
                const isObj = typeof reward === "object" && reward !== null;
                const label = isObj ? reward.label : null;
                const val = isObj ? reward.value : String(reward);

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.65 + i * 0.08, type: "spring" }}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl ${theme.badge} border text-sm font-semibold shadow-md`}
                  >
                    <Zap size={14} className="text-amber-400" />
                    {label && <span className="text-gray-400 text-xs font-normal">{label}:</span>}
                    <span className="font-bold">{val}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <button
            onClick={() => navigate(`/kingdom/${kingdomId}`)}
            className={`flex items-center gap-2 px-8 py-3.5 rounded-xl ${themeBtn} text-white font-bold transition shadow-lg hover:scale-105 text-sm cursor-pointer`}
          >
            <ArrowLeft size={16} />
            Return to Kingdom
          </button>
          <button
            onClick={() => navigate("/adventure")}
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold transition border border-white/15 hover:scale-105 text-sm cursor-pointer"
          >
            <Map size={16} />
            World Map
          </button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default RewardSlide;
