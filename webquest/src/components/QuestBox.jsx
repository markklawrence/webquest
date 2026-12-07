import { Target, Star, Award } from "lucide-react";

function QuestBox({ lesson }) {
  return (
    <section
      className="
      mt-8

      rounded-3xl

      border
      border-amber-400/20

      bg-[#141414]

      p-8
      "
    >

      {/* Heading */}

      <div className="flex items-center gap-3">

        <Target
          size={24}
          className="text-amber-400"
        />

        <h2
          className="
          text-2xl
          font-cinzel
          text-white
          "
        >
          Quest Brief
        </h2>

      </div>

      {/* Objective */}

      <div className="mt-8">

        <p className="text-gray-400 uppercase tracking-widest text-xs">
          Objective
        </p>

        <p
          className="
          text-white
          text-lg
          mt-2
          "
        >
          {lesson.objective}
        </p>

      </div>

      {/* Skills */}

      <div className="mt-8">

        <p className="text-gray-400 uppercase tracking-widest text-xs mb-4">
          Skills You'll Learn
        </p>

        <div className="flex flex-wrap gap-3">

          {lesson.skills.map((skill) => (

            <span
              key={skill}
              className="
              px-4
              py-2

              rounded-full

              bg-emerald-500/15

              border
              border-emerald-500/30

              text-emerald-300
              text-sm
              "
            >
              {skill}
            </span>

          ))}

        </div>

      </div>

      {/* Rewards */}

      <div
        className="
        mt-10

        grid
        grid-cols-2

        gap-5
        "
      >

        <div
          className="
          rounded-2xl

          bg-black/30

          p-5
          "
        >

          <Star
            size={20}
            className="text-yellow-400"
          />

          <p className="text-gray-400 mt-3">
            XP Reward
          </p>

          <h3 className="text-3xl text-white font-bold">
            +{lesson.xp}
          </h3>

        </div>

        <div
          className="
          rounded-2xl

          bg-black/30

          p-5
          "
        >

          <Award
            size={20}
            className="text-emerald-400"
          />

          <p className="text-gray-400 mt-3">
            Unlocks
          </p>

          <h3 className="text-white font-semibold">
            Next Lesson
          </h3>

        </div>

      </div>

    </section>
  );
}

export default QuestBox;