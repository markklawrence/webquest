import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, CheckCircle2, XCircle, Zap, HelpCircle } from "lucide-react";
import MascotCard from "./MascotCard";
import gameAudio from "../utils/gameAudio";

const ANSWER_LETTERS = ["A", "B", "C", "D", "E"];

function QuizSlide({
  subtitle = "Quiz Time",
  title,
  question,
  options = [],
  answer,
  explanation,
  currentSlide,
  totalSlides,
  onBack,
  onNext,
  mentor = "Elder Oak",
}) {
  const [selected, setSelected] = useState(null);
  const correct = selected === answer;

  const handleSelect = (index) => {
    if (selected === answer) return;
    setSelected(index);
    try {
      if (index === answer) {
        gameAudio.playCorrect();
      } else {
        gameAudio.playWrong();
      }
    } catch {}
  };

  const getStyle = (index) => {
    if (selected === null) {
      return "border-white/10 bg-[#151515] hover:bg-[#1d2b1e] hover:border-emerald-500/40 cursor-pointer";
    }
    if (index === answer && selected === answer) return "border-emerald-500 bg-emerald-500/15";
    if (selected === index && index !== answer) return "border-red-500 bg-red-500/15";
    if (!correct) return "border-white/10 bg-[#151515] hover:bg-[#1d2b1e] hover:border-emerald-500/40 cursor-pointer";
    return "border-white/5 bg-[#111] opacity-40";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex-1 flex overflow-hidden"
    >
        <div className="flex-1 flex gap-0 overflow-hidden">
          {/* LEFT: Mascot */}
          <div className="w-48 flex-shrink-0 flex flex-col items-center justify-center p-4 border-r border-white/5 bg-black/20">
            <MascotCard mentorName={mentor} compact={false} />
          </div>

          {/* MAIN */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex-shrink-0 px-8 pt-6 pb-4 border-b border-white/5">
              <div className="flex items-center gap-3 mb-2">
                <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-rose-500/10 border border-rose-500/20">
                  <HelpCircle size={12} className="text-rose-400" />
                  <span className="text-rose-400 text-xs font-bold uppercase tracking-widest">{subtitle}</span>
                </div>
              </div>
              <h1 className="text-2xl font-cinzel text-white font-bold">{title}</h1>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-8 py-5 space-y-4">
              {/* Question */}
              <div className="rounded-2xl bg-[#17101a] border border-rose-500/10 p-5">
                <p className="text-white text-lg leading-relaxed font-medium">{question}</p>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {options.map((option, index) => (
                  <motion.button
                    key={index}
                    whileHover={!correct ? { x: 4 } : {}}
                    whileTap={!correct ? { scale: 0.99 } : {}}
                    onClick={() => handleSelect(index)}
                    className={`w-full rounded-2xl border p-4 text-left transition-all duration-200 flex items-center gap-4 ${getStyle(index)}`}
                  >
                    <div className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                      selected !== null && index === answer
                        ? "bg-emerald-500 text-white"
                        : selected === index && index !== answer
                        ? "bg-red-500 text-white"
                        : "bg-white/10 text-gray-300"
                    }`}>
                      {ANSWER_LETTERS[index]}
                    </div>
                    <span className="text-white font-medium text-base flex-1">{option}</span>
                    {selected !== null && index === answer && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                        <CheckCircle2 size={20} className="text-emerald-400" />
                      </motion.div>
                    )}
                    {selected === index && index !== answer && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                        <XCircle size={20} className="text-red-400" />
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Feedback */}
              <AnimatePresence>
                {selected !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-2xl p-5 border ${correct ? "bg-emerald-500/10 border-emerald-500/40" : "bg-red-500/10 border-red-500/40"}`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      {correct ? (
                        <>
                          <Zap size={18} className="text-emerald-400" />
                          <span className="text-emerald-300 font-bold">Correct! Well done, Adventurer!</span>
                        </>
                      ) : (
                        <>
                          <XCircle size={18} className="text-red-400" />
                          <span className="text-red-300 font-bold">Incorrect — review the lesson and try again!</span>
                        </>
                      )}
                    </div>
                    {explanation && (
                      <p className="text-gray-300 text-sm leading-relaxed">{explanation}</p>
                    )}
                    {!correct && (
                      <button
                        onClick={() => setSelected(null)}
                        className="mt-3 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition"
                      >
                        Try Again
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="flex-shrink-0 flex items-center justify-between px-8 py-4 border-t border-white/5 bg-black/20">
              <button
                onClick={onBack}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition text-sm"
              >
                <ChevronLeft size={16} />
                Back
              </button>

              <button
                disabled={!correct}
                onClick={onNext}
                className="flex items-center gap-2 px-7 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold transition text-sm shadow-lg hover:scale-105"
              >
                {correct ? "Next Quest!" : selected !== null ? "Keep Trying!" : "Choose an Answer"}
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
    </motion.div>
  );
}

export default QuizSlide;