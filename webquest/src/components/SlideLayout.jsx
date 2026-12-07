import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

function SlideLayout({
  chapter,
  title,
  currentSlide,
  totalSlides,
  onBack,
  onNext,
  children,
  nextText = "Continue",
  hideBack = false,
}) {
  const progress = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="
        h-screen
        bg-[#08110a]
        text-white

        flex
        flex-col
      "
    >
      {/* ================= HEADER ================= */}

      <header
        className="
          px-12
          pt-8
          pb-6
          border-b
          border-white/10
        "
      >
        <p
          className="
            uppercase
            tracking-[0.35em]
            text-emerald-400
            text-sm
          "
        >
          {chapter}
        </p>

        <h1
          className="
            mt-2
            text-4xl
            font-cinzel
          "
        >
          {title}
        </h1>

        {/* Progress */}

        <div className="mt-6">

          <div className="flex justify-between text-sm text-gray-400">

            <span>
              Progress
            </span>

            <span>
              {currentSlide + 1} / {totalSlides}
            </span>

          </div>

          <div
            className="
              mt-2
              h-2
              rounded-full
              bg-white/10
              overflow-hidden
            "
          >
            <div
              className="
                h-full
                bg-emerald-500
                transition-all
                duration-500
              "
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

        </div>

      </header>

      {/* ================= CONTENT ================= */}

      <section
        className="
          flex-1

          overflow-hidden

          px-12
          py-8
        "
      >
        {children}
      </section>

      {/* ================= FOOTER ================= */}

      <footer
        className="
          px-12
          py-6

          border-t
          border-white/10

          flex
          justify-between
        "
      >
        <button
          disabled={hideBack}
          onClick={onBack}
          className="
            flex
            items-center
            gap-2

            px-6
            py-3

            rounded-xl

            bg-white/10

            hover:bg-white/20

            disabled:opacity-30
            disabled:cursor-not-allowed

            transition
          "
        >
          <ChevronLeft size={18} />

          Back
        </button>

        <button
          onClick={onNext}
          className="
            flex
            items-center
            gap-2

            px-8
            py-3

            rounded-xl

            bg-emerald-600

            hover:bg-emerald-500

            transition
          "
        >
          {nextText}

          <ChevronRight size={18} />
        </button>

      </footer>

    </motion.main>
  );
}

export default SlideLayout;