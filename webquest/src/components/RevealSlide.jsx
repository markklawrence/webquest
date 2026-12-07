import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles, Eye } from "lucide-react";

function RevealSlide({
  subtitle = "Discovery",
  title,
  description,
  hiddenTitle,
  hiddenContent,
  onBack,
  onNext,
  currentSlide,
  totalSlides,
  mentor,
}) {
  const [revealed, setRevealed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex-1 flex items-center justify-center p-8 overflow-hidden"
    >
      <div className="w-full max-w-4xl flex flex-col gap-6">
        {/* Header */}
        <div>
          <span className="px-3 py-1 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-bold uppercase tracking-widest">
            {subtitle}
          </span>
          <h1 className="mt-3 text-3xl font-cinzel text-white font-bold">{title}</h1>
          {description && (
            <p className="mt-3 text-gray-300 text-base leading-7">{description}</p>
          )}
        </div>

        {/* Reveal trigger */}
        {!revealed && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setRevealed(true)}
            className="self-start flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-emerald-600 text-white font-bold shadow-xl hover:shadow-violet-900/50 transition"
          >
            <Sparkles size={20} />
            Reveal the Secret
            <Eye size={18} />
          </motion.button>
        )}

        {/* Revealed content */}
        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, type: "spring" }}
              className="rounded-2xl bg-[#0e1810] border border-emerald-500/30 p-6 overflow-hidden"
              style={{ boxShadow: "0 0 40px rgba(16,185,129,0.12)" }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={16} className="text-emerald-400" />
                <h2 className="text-lg font-bold text-emerald-300 font-cinzel">{hiddenTitle}</h2>
              </div>
              <pre className="whitespace-pre-wrap text-green-300 text-sm leading-7 font-mono">
                {hiddenContent}
              </pre>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between pt-2">
          <button
            onClick={onBack}
            disabled={currentSlide === 0}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-white font-semibold transition text-sm"
          >
            <ChevronLeft size={16} />
            Back
          </button>
          <button
            disabled={!revealed}
            onClick={onNext}
            className="flex items-center gap-2 px-7 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold transition text-sm shadow-lg hover:scale-105"
          >
            {revealed ? "Continue" : "Reveal First!"}
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default RevealSlide;