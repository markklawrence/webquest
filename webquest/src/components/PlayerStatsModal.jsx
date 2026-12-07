import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trophy, Sparkles, User, Shield, CheckCircle2, Lock, Flame, Trees, Waves, Mountain, Castle, Award, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../api/client";

const KINGDOM_ICONS = {
  html: <Trees size={16} className="text-emerald-400" />,
  css: <Waves size={16} className="text-cyan-400" />,
  javascript: <Mountain size={16} className="text-yellow-400" />,
  react: <Castle size={16} className="text-blue-400" />,
  volcano: <Flame size={16} className="text-orange-400" />,
};

export default function PlayerStatsModal({ isOpen, onClose, initialTab = "stats" }) {
  const { user, openAuth } = useAuth();
  const [tab, setTab] = useState(initialTab); // "stats" | "achievements"
  const [stats, setStats] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [availableAchievements, setAvailableAchievements] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    setTab(initialTab);

    if (!user) return;

    let isMounted = true;
    const loadData = async () => {
      setLoading(true);
      try {
        const [statsData, userAch, availAch] = await Promise.all([
          api.progress.getStats().catch(() => null),
          api.achievements.getMyAchievements().catch(() => []),
          api.achievements.getAvailable().catch(() => []),
        ]);
        if (isMounted) {
          setStats(statsData);
          setAchievements(userAch || []);
          setAvailableAchievements(availAch || []);
        }
      } catch (err) {
        console.warn("Could not load stats:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadData();
    return () => {
      isMounted = false;
    };
  }, [isOpen, user, initialTab]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl max-h-[85vh] flex flex-col rounded-3xl bg-[#0c1410] border border-amber-500/30 p-6 md:p-8 shadow-[0_0_60px_rgba(245,158,11,0.2)] text-white overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-gray-400 hover:text-white transition p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
          >
            <X size={20} />
          </button>

          {/* Modal Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-600 via-yellow-500 to-amber-300 flex items-center justify-center text-black font-bold shadow-[0_0_20px_rgba(245,158,11,0.4)]">
              {user ? <User size={28} /> : <Shield size={28} />}
            </div>
            <div>
              <h2 className="text-2xl font-cinzel font-bold text-white">
                {user ? user.username : "Guest Explorer"}
              </h2>
              <p className="text-xs text-gray-400">
                {user ? user.email : "Sign in to persist your progress in PostgreSQL"}
              </p>
            </div>
          </div>

          {!user ? (
            <div className="p-8 text-center my-auto rounded-2xl bg-white/[0.02] border border-white/10">
              <Sparkles size={36} className="mx-auto text-amber-400 mb-3" />
              <h3 className="text-lg font-cinzel font-bold text-white mb-2">
                Save Your Adventure
              </h3>
              <p className="text-sm text-gray-400 max-w-sm mx-auto mb-6">
                Log in or create an account to record your completed quests, track your XP, and earn achievements stored in PostgreSQL.
              </p>
              <button
                onClick={() => {
                  onClose();
                  openAuth("register");
                }}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-sm shadow-lg hover:scale-105 transition cursor-pointer"
              >
                Sign In / Register
              </button>
            </div>
          ) : (
            <>
              {/* Tab Selector */}
              <div className="flex border-b border-white/10 mb-6">
                <button
                  onClick={() => setTab("stats")}
                  className={`flex items-center gap-2 pb-3 px-4 font-semibold text-sm transition cursor-pointer border-b-2 ${
                    tab === "stats"
                      ? "border-amber-400 text-amber-300"
                      : "border-transparent text-gray-400 hover:text-white"
                  }`}
                >
                  <Sparkles size={16} />
                  Kingdom Progress & XP
                </button>
                <button
                  onClick={() => setTab("achievements")}
                  className={`flex items-center gap-2 pb-3 px-4 font-semibold text-sm transition cursor-pointer border-b-2 ${
                    tab === "achievements"
                      ? "border-amber-400 text-amber-300"
                      : "border-transparent text-gray-400 hover:text-white"
                  }`}
                >
                  <Trophy size={16} />
                  Achievements ({achievements.length})
                </button>
              </div>

              {/* Scrollable Tab Content */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-1 custom-scroll">
                {loading ? (
                  <div className="py-12 flex flex-col items-center justify-center text-gray-400">
                    <Loader2 size={28} className="animate-spin text-amber-400 mb-2" />
                    <p className="text-xs">Fetching player records from PostgreSQL...</p>
                  </div>
                ) : tab === "stats" ? (
                  <>
                    {/* XP & Level Summary */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25">
                        <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Total XP</span>
                        <p className="text-2xl font-bold text-white mt-0.5">{user.total_xp || 0}</p>
                      </div>
                      <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/25">
                        <span className="text-[10px] uppercase font-bold text-purple-400 tracking-wider">Level</span>
                        <p className="text-2xl font-bold text-white mt-0.5">
                          Lv.{Math.floor((user.total_xp || 0) / 200) + 1}
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 col-span-2 sm:col-span-1">
                        <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">Quests Done</span>
                        <p className="text-2xl font-bold text-white mt-0.5">
                          {stats ? stats.completed_lessons : 0} / 25
                        </p>
                      </div>
                    </div>

                    {/* Kingdoms breakdown */}
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-4 mb-2">
                      Kingdom Mastery
                    </h4>
                    <div className="space-y-2.5">
                      {stats &&
                        stats.kingdom_progress &&
                        Object.entries(stats.kingdom_progress).map(([realm, info]) => {
                          const pct = Math.round((info.completed / info.total) * 100);
                          return (
                            <div
                              key={realm}
                              className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between"
                            >
                              <div className="flex items-center gap-3">
                                {KINGDOM_ICONS[realm] || <Sparkles size={16} />}
                                <span className="text-sm font-semibold capitalize text-white">{realm}</span>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="w-24 h-2 rounded-full bg-white/10 overflow-hidden hidden sm:block">
                                  <div
                                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                                <span className="text-xs font-mono font-bold text-gray-300">
                                  {info.completed} / {info.total}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </>
                ) : (
                  <>
                    {/* Achievements List */}
                    <div className="space-y-3">
                      {availableAchievements.length > 0 ? (
                        availableAchievements.map((ach) => {
                          const isUnlocked = achievements.some((a) => a.badge_key === ach.badge_key);
                          return (
                            <div
                              key={ach.badge_key}
                              className={`p-4 rounded-2xl border transition flex items-center gap-4 ${
                                isUnlocked
                                  ? "bg-amber-500/10 border-amber-500/30 text-white shadow-[0_0_20px_rgba(245,158,11,0.15)]"
                                  : "bg-black/40 border-white/5 opacity-50"
                              }`}
                            >
                              <div
                                className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                                  isUnlocked ? "bg-amber-500/20 text-amber-400" : "bg-white/5 text-gray-500"
                                }`}
                              >
                                {isUnlocked ? <Award size={22} /> : <Lock size={20} />}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <h4 className="font-bold text-sm font-cinzel">{ach.title}</h4>
                                  <span className="text-xs font-bold text-amber-400 font-mono">+{ach.xp_reward} XP</span>
                                </div>
                                <p className="text-xs text-gray-400 mt-0.5">{ach.description}</p>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <p className="text-xs text-gray-500 text-center py-6">
                          Complete lessons across kingdoms to earn badges!
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
