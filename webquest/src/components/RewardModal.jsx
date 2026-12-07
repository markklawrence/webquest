import { useNavigate } from "react-router-dom";
import { Lock, CheckCircle, Circle } from "lucide-react";

function LessonSidebar({
  kingdomId,
  lessons,
  currentLesson,
}) {
  const navigate = useNavigate();

  return (
    <aside
      className="
      w-[300px]
      min-h-screen

      bg-[#0f1720]

      border-r
      border-white/10

      p-6
      "
    >
      <h2
        className="
        font-cinzel
        text-3xl
        text-white
        mb-8
        "
      >
        Lessons
      </h2>

      <div className="space-y-5">

        {lessons.map((lesson) => {

          const active =
            lesson.id === currentLesson;

          return (

            <button
              key={lesson.id}
              disabled={lesson.locked}
              onClick={() =>
                navigate(
                  `/lesson/${kingdomId}/${lesson.id}`
                )
              }
              className={`
              w-full

              flex
              items-center
              gap-4

              p-4

              rounded-xl

              transition-all

              ${
                active
                  ? "bg-emerald-700"
                  : "bg-white/5 hover:bg-white/10"
              }

              ${
                lesson.locked
                  ? "opacity-60 cursor-not-allowed"
                  : ""
              }
              `}
            >

              {/* Icon */}

              {lesson.completed ? (

                <CheckCircle
                  className="text-green-400"
                  size={22}
                />

              ) : lesson.locked ? (

                <Lock
                  className="text-gray-400"
                  size={20}
                />

              ) : (

                <Circle
                  className="text-amber-400"
                  size={20}
                />

              )}

              {/* Lesson */}

              <div className="text-left">

                <p
                  className="
                  text-xs
                  uppercase
                  tracking-widest
                  text-gray-400
                  "
                >
                  Lesson {lesson.id}
                </p>

                <h3
                  className="
                  text-white
                  font-semibold
                  "
                >
                  {lesson.title}
                </h3>

              </div>

            </button>

          );

        })}

      </div>
    </aside>
  );
}

export default LessonSidebar;