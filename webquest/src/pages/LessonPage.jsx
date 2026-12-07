import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Map, Compass } from "lucide-react";

import KingdomData from "../components/KingdomData";
import LessonContent from "../components/LessonContent";
import { getLesson } from "../data/lessons/index";

function LessonPage() {
  const { kingdom, lesson } = useParams();
  const navigate = useNavigate();

  const kingdomKey = kingdom?.toLowerCase();
  const kingdomData = KingdomData.find((k) => k.id === kingdomKey);

  // Load lesson content from the modular lesson registry
  const fullLesson = getLesson(kingdomKey, lesson);

  // Fallback: lesson not yet authored
  if (!fullLesson) {
    const metaLesson = kingdomData?.lessons?.find(
      (l) => String(l.id) === String(lesson)
    );

    return (
      <main className="h-screen bg-[#08110a] text-white flex flex-col overflow-hidden">
        <header className="flex justify-between items-center px-8 py-5 border-b border-white/10">
          <button
            onClick={() => navigate(kingdomData ? `/kingdom/${kingdomData.id}` : "/adventure")}
            className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition font-medium"
          >
            <ArrowLeft size={16} />
            Back to {kingdomData?.name || "Kingdom"}
          </button>
          <button
            onClick={() => navigate("/adventure")}
            className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition font-medium"
          >
            <Map size={16} />
            Adventure Map
          </button>
        </header>

        <div className="flex-1 flex items-center justify-center p-8">
          <div className="max-w-xl text-center p-10 rounded-3xl bg-[#111c14] border border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.15)]">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 mb-6">
              <Compass size={32} />
            </div>
            <p className="uppercase tracking-[0.35em] text-emerald-400 text-xs font-bold">
              {kingdomData?.name || "WebQuest Realm"} • Quest {lesson}
            </p>
            <h1 className="mt-3 text-4xl font-cinzel text-white font-bold">
              {metaLesson?.title || "Quest In Preparation"}
            </h1>
            <p className="mt-4 text-gray-300 text-base leading-relaxed">
              {metaLesson?.quest
                ? `The trial for "${metaLesson.quest}" is currently being enchanted by the mentors.`
                : "This quest scroll is still sealed in the archives."}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate(`/kingdom/${kingdomData?.id || "html"}`)}
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition"
              >
                Return to Kingdom
              </button>
              <button
                onClick={() => navigate("/adventure")}
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition"
              >
                World Map
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // LessonContent owns the full h-screen layout — no wrapper needed
  return (
    <LessonContent
      lesson={fullLesson}
      lessonId={Number(lesson)}
      kingdomId={kingdomKey}
      onComplete={() => navigate(`/kingdom/${kingdomKey}`)}
    />
  );
}

export default LessonPage;