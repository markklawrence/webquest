import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Lock, Sparkles, CheckCircle2, Loader2 } from "lucide-react";

import KingdomData from "../components/KingdomData";
import KingdomHeader from "../components/KingdomHeader";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";

function KingdomPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();

  const kingdom = KingdomData.find(
    (k) => k.id === id?.toLowerCase()
  );

  const [lessons, setLessons] = useState(kingdom ? kingdom.lessons : []);
  const [loading, setLoading] = useState(true);
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    if (!kingdom) return;

    let isMounted = true;
    const fetchKingdomData = async () => {
      try {
        setLoading(true);
        const data = await api.lessons.getKingdomLessons(kingdom.id);
        if (isMounted && data && data.lessons) {
          // Merge API status with local metadata
          const merged = kingdom.lessons.map((localLesson) => {
            const apiLesson = data.lessons.find((l) => l.lesson_number === localLesson.id);
            return {
              ...localLesson,
              completed: apiLesson ? apiLesson.completed : false,
              xp: apiLesson ? apiLesson.xp_reward : localLesson.xp,
            };
          });
          setLessons(merged);
          setCompletedCount(data.completed_count || 0);
        }
      } catch (err) {
        console.warn("Could not load kingdom lessons from API, using local fallback:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchKingdomData();
    return () => {
      isMounted = false;
    };
  }, [kingdom?.id, user]);

  if (!kingdom) {
    return (
      <main className="min-h-screen bg-[#08120b] text-white flex flex-col items-center justify-center p-8 text-center">
        <h1 className="font-cinzel text-5xl text-amber-400">Realm Not Found</h1>
        <p className="mt-4 text-gray-300 text-lg max-w-md">
          This kingdom does not exist on the WebQuest world map.
        </p>
        <button
          onClick={() => navigate("/adventure")}
          className="mt-8 px-8 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-semibold transition cursor-pointer"
        >
          Return to Adventure Map
        </button>
      </main>
    );
  }

  const theme = {
    html: {
      bg: "bg-[#08120b]",
      subtitle: "text-emerald-200",
      badge: "bg-emerald-500/15 border-emerald-500/30 text-emerald-300",
      cardActive: "bg-[#0e2014] border-emerald-600/50 hover:border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.15)]",
      lessonTag: "text-emerald-400",
      cta: "text-emerald-300",
    },
    css: {
      bg: "bg-[#06121d]",
      subtitle: "text-cyan-200",
      badge: "bg-cyan-500/15 border-cyan-500/30 text-cyan-300",
      cardActive: "bg-[#0b1d2e] border-cyan-600/50 hover:border-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.15)]",
      lessonTag: "text-cyan-400",
      cta: "text-cyan-300",
    },
    javascript: {
      bg: "bg-[#141208]",
      subtitle: "text-yellow-200",
      badge: "bg-yellow-500/15 border-yellow-500/30 text-yellow-300",
      cardActive: "bg-[#231e0b] border-yellow-600/50 hover:border-yellow-400 shadow-[0_0_25px_rgba(234,179,8,0.15)]",
      lessonTag: "text-yellow-400",
      cta: "text-yellow-300",
    },
    react: {
      bg: "bg-[#08111e]",
      subtitle: "text-blue-200",
      badge: "bg-blue-500/15 border-blue-500/30 text-blue-300",
      cardActive: "bg-[#0d1e34] border-blue-600/50 hover:border-blue-400 shadow-[0_0_25px_rgba(59,130,246,0.15)]",
      lessonTag: "text-blue-400",
      cta: "text-blue-300",
    },
    volcano: {
      bg: "bg-[#160a06]",
      subtitle: "text-orange-200",
      badge: "bg-orange-500/15 border-orange-500/30 text-orange-300",
      cardActive: "bg-[#27120a] border-orange-600/50 hover:border-orange-400 shadow-[0_0_25px_rgba(234,88,12,0.15)]",
      lessonTag: "text-orange-400",
      cta: "text-orange-300",
    },
  }[kingdom.id] || {
    bg: "bg-[#08120b]",
    subtitle: "text-emerald-200",
    badge: "bg-emerald-500/15 border-emerald-500/30 text-emerald-300",
    cardActive: "bg-[#132516] border-green-700/50 hover:border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.15)]",
    lessonTag: "text-emerald-400",
    cta: "text-emerald-300",
  };

  return (
    <main className={`min-h-screen ${theme.bg} text-white`}>
      <div className="max-w-7xl mx-auto px-8 py-12">
        <KingdomHeader kingdom={kingdom} />

        <div className="flex items-center justify-between mt-4 mb-8">
          <div>
            <p className={`text-xl ${theme.subtitle}`}>
              Welcome, Explorer. Choose your quest below.
            </p>
            {user && (
              <p className="text-xs text-gray-400 mt-1">
                Progress: <span className="font-bold text-white">{completedCount}</span> / 5 Quests Completed in this Realm
              </p>
            )}
          </div>
          <div className="flex items-center gap-3">
            {loading && <Loader2 size={16} className="animate-spin text-gray-400" />}
            <span className={`text-sm px-4 py-1.5 rounded-full border font-semibold ${theme.badge}`}>
              Difficulty {kingdom.difficulty} / 5
            </span>
          </div>
        </div>

        {/* Lessons Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map((lesson) => {
            const isLocked = lesson.locked !== false;
            const isCompleted = lesson.completed === true;

            return (
              <button
                key={lesson.id}
                disabled={isLocked}
                onClick={() =>
                  navigate(`/lesson/${kingdom.id}/${lesson.id}`)
                }
                className={`
                  relative
                  rounded-2xl
                  p-6
                  text-left
                  transition-all
                  duration-300
                  flex
                  flex-col
                  justify-between
                  min-h-[200px]
                  ${
                    isLocked
                      ? "bg-[#0d1710] border border-white/5 opacity-60 cursor-not-allowed"
                      : isCompleted
                      ? "bg-[#0b1f13] border-emerald-500/50 hover:border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.2)] cursor-pointer"
                      : `${theme.cardActive} border hover:scale-[1.02] cursor-pointer`
                  }
                `}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`${theme.lessonTag} text-xs uppercase tracking-widest font-bold`}>
                      Lesson {lesson.id}
                    </span>
                    {isLocked ? (
                      <span className="flex items-center gap-1 text-xs text-gray-400 bg-black/40 px-2.5 py-1 rounded-full border border-white/10">
                        <Lock size={12} /> Locked
                      </span>
                    ) : isCompleted ? (
                      <span className="flex items-center gap-1 text-xs text-emerald-300 bg-emerald-500/20 px-2.5 py-1 rounded-full border border-emerald-500/40 font-bold">
                        <CheckCircle2 size={13} className="text-emerald-400" /> Completed
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs text-yellow-300 bg-yellow-400/10 px-2.5 py-1 rounded-full border border-yellow-400/30 font-semibold">
                        <Sparkles size={12} /> Ready
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 text-2xl font-cinzel text-white font-bold">
                    {lesson.title}
                  </h2>

                  <p className="mt-2 text-gray-300 text-sm">
                    {lesson.quest}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center text-xs text-gray-400">
                  <span className={isCompleted ? "text-emerald-400 font-bold" : ""}>
                    {isCompleted ? "Completed" : `+${lesson.xp || 100} XP`}
                  </span>
                  <span className={`${theme.cta} font-medium`}>
                    {isLocked ? "Complete previous quest" : isCompleted ? "Replay Quest →" : "Begin Quest →"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}

export default KingdomPage;