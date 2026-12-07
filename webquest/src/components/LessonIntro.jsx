function LessonIntro({
  kingdom,
  lesson,
}) {
  return (
    <section
      className="
      relative

      overflow-hidden

      rounded-3xl

      border
      border-emerald-500/20

      bg-gradient-to-br
      from-[#102417]
      via-[#0f1d13]
      to-[#08110a]

      p-10

      shadow-[0_0_40px_rgba(16,185,129,.15)]
      "
    >

      {/* Glow */}

      <div
        className="
        absolute

        -top-24
        -right-24

        w-80
        h-80

        rounded-full

        bg-emerald-500/10

        blur-[120px]
        "
      />

      {/* Lesson */}

      <p
        className="
        uppercase

        tracking-[0.35em]

        text-sm

        text-emerald-300

        font-bold
        "
      >
        {kingdom ? `${kingdom.name || kingdom} • ` : ""}Lesson {lesson?.id}
      </p>

      <h1
        className="
        mt-3

        font-cinzel

        text-5xl

        text-white
        "
      >
        {lesson.quest}
      </h1>

      <h2
        className="
        mt-2

        text-2xl

        text-gray-300
        "
      >
        {lesson.title}
      </h2>

      {/* NPC */}

      <div
        className="
        mt-10

        rounded-2xl

        bg-black/25

        border
        border-white/10

        p-6
        "
      >

        <p
          className="
          text-emerald-300

          font-semibold

          mb-3
          "
        >
          🌳 Elder Oak
        </p>

        <p
          className="
          text-gray-200

          leading-8

          text-lg
          "
        >
          Welcome, young explorer.

          The HTML Forest has been forgotten by time.

          Restore the Ancient Scroll and awaken the first webpage.

          Only then will the forest reveal its secrets.
        </p>

      </div>

    </section>
  );
}

export default LessonIntro;