import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, CheckCircle2, XCircle, Zap, Target } from "lucide-react";
import MascotCard from "./MascotCard";
import gameAudio from "../utils/gameAudio";

const ANSWER_LETTERS = ["A", "B", "C", "D", "E"];

function InteractiveSlide({
  subtitle = "Interactive Trial",
  title,
  question,
  options = [],
  answer,
  success,
  failure,
  explanation,
  onBack,
  onNext,
  mentor = "Elder Oak",
}) {
  const isMultiSelect =
    options.length > 0 && typeof options[0] === "object" && "correct" in options[0];

  const [selectedIndices, setSelectedIndices] = useState(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [singleSelected, setSingleSelected] = useState(null);

  const handleSingleSelect = (index) => {
    if (singleSelected === answer) return;
    setSingleSelected(index);
    try {
      if (index === answer) {
        gameAudio.playCorrect();
      } else {
        gameAudio.playWrong();
      }
    } catch {}
  };

  const handleSubmitMulti = () => {
    setSubmitted(true);
    try {
      if (isMultiCorrect()) {
        gameAudio.playCorrect();
      } else {
        gameAudio.playWrong();
      }
    } catch {}
  };

  const toggleMulti = (idx) => {
    if (submitted) return;
    setSelectedIndices((prev) => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  };

  const isMultiCorrect = () =>
    options.every((opt, i) => {
      const chosen = selectedIndices.has(i);
      return opt.correct ? chosen : !chosen;
    });

  const isSingleCorrect = singleSelected === answer;
  const hasAnswered = isMultiSelect ? submitted : singleSelected !== null;
  const isCorrect = isMultiSelect ? isMultiCorrect() : isSingleCorrect;

  const canContinue = isMultiSelect
    ? submitted && isMultiCorrect()
    : singleSelected !== null && isSingleCorrect;

  const getSingleStyle = (index) => {
    if (singleSelected === null) {
      return "border-white/10 bg-[#151515] hover:bg-[#1e2d1e] hover:border-emerald-500/40 cursor-pointer";
    }
    if (index === answer && singleSelected === answer) return "border-emerald-500 bg-emerald-500/15";
    if (singleSelected === index && index !== answer) return "border-red-500 bg-red-500/15";
    if (!isSingleCorrect) return "border-white/10 bg-[#151515] hover:bg-[#1e2d1e] hover:border-emerald-500/40 cursor-pointer";
    return "border-white/5 bg-[#111] opacity-40";
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 15 }}
      animate={{ opacity: 1, x: 0 }}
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
                <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-violet-500/10 border border-violet-500/20">
                  <Target size={12} className="text-violet-400" />
                  <span className="text-violet-400 text-xs font-bold uppercase tracking-widest">{subtitle}</span>
                </div>
                {isMultiSelect && (
                  <span className="text-xs text-gray-400 px-2 py-0.5 rounded-md bg-white/5 border border-white/10">
                    Select all that apply
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-cinzel text-white font-bold">{title}</h1>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-8 py-5 space-y-4">
              {/* Question box */}
              <div className="rounded-2xl bg-[#131820] border border-white/5 p-5">
                <p className="text-white text-lg leading-relaxed font-medium">{question}</p>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {isMultiSelect
                  ? options.map((opt, index) => {
                      const isSelected = selectedIndices.has(index);
                      let style = "border-white/10 bg-[#151515] hover:border-emerald-500/40 cursor-pointer";
                      if (submitted) {
                        if (opt.correct) style = "border-emerald-500 bg-emerald-500/15";
                        else if (isSelected) style = "border-red-500 bg-red-500/15";
                        else style = "border-white/5 bg-[#111] opacity-40";
                      } else if (isSelected) {
                        style = "border-emerald-400 bg-emerald-500/10";
                      }
                      return (
                        <motion.button
                          key={index}
                          whileHover={!submitted ? { x: 4 } : {}}
                          onClick={() => toggleMulti(index)}
                          className={`w-full rounded-2xl border p-4 text-left transition-all duration-200 flex items-center gap-4 ${style}`}
                        >
                          <div className={`flex-shrink-0 w-6 h-6 rounded-lg border flex items-center justify-center text-xs font-bold transition-colors ${isSelected ? "bg-emerald-500 border-emerald-400 text-black" : "border-white/20 bg-black/40 text-gray-400"}`}>
                            {isSelected ? "✓" : ""}
                          </div>
                          <span className="text-white font-medium text-base flex-1">{opt.text}</span>
                          {submitted && opt.correct && <CheckCircle2 size={18} className="text-emerald-400" />}
                          {submitted && isSelected && !opt.correct && <XCircle size={18} className="text-red-400" />}
                        </motion.button>
                      );
                    })
                  : options.map((optionText, index) => (
                      <motion.button
                        key={index}
                        whileHover={!isSingleCorrect ? { x: 4 } : {}}
                        onClick={() => !isSingleCorrect && handleSingleSelect(index)}
                        className={`w-full rounded-2xl border p-4 text-left transition-all duration-200 flex items-center gap-4 ${getSingleStyle(index)}`}
                      >
                        <div className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm transition-colors ${
                          singleSelected !== null && index === answer
                            ? "bg-emerald-500 text-white"
                            : singleSelected === index && index !== answer
                            ? "bg-red-500 text-white"
                            : "bg-white/10 text-gray-300"
                        }`}>
                          {ANSWER_LETTERS[index]}
                        </div>
                        <span className="text-white font-medium text-base flex-1">{optionText}</span>
                        {singleSelected !== null && index === answer && (
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                            <CheckCircle2 size={20} className="text-emerald-400" />
                          </motion.div>
                        )}
                        {singleSelected === index && index !== answer && (
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                            <XCircle size={20} className="text-red-400" />
                          </motion.div>
                        )}
                      </motion.button>
                    ))}
              </div>

              {/* Multi-select submit button */}
              {isMultiSelect && !submitted && (
                <button
                  disabled={selectedIndices.size === 0}
                  onClick={handleSubmitMulti}
                  className="px-8 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold text-sm transition shadow-lg cursor-pointer"
                >
                  Submit Answers
                </button>
              )}

              {/* Feedback */}
              <AnimatePresence>
                {hasAnswered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-2xl p-5 border ${isCorrect ? "bg-emerald-500/10 border-emerald-500/40" : "bg-red-500/10 border-red-500/40"}`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      {isCorrect ? (
                        <>
                          <Zap size={18} className="text-emerald-400" />
                          <span className="text-emerald-300 font-bold">{success || "Correct! Outstanding!"}</span>
                        </>
                      ) : (
                        <>
                          <XCircle size={18} className="text-red-400" />
                          <span className="text-red-300 font-bold">{failure || "Not quite right — study the scroll!"}</span>
                        </>
                      )}
                    </div>
                    {explanation && (
                      <p className="text-gray-300 text-sm leading-relaxed">{explanation}</p>
                    )}
                    {isMultiSelect && !isCorrect && (
                      <button
                        onClick={() => { setSubmitted(false); setSelectedIndices(new Set()); }}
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
                disabled={!canContinue}
                onClick={onNext}
                className="flex items-center gap-2 px-7 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold transition text-sm shadow-lg hover:scale-105"
              >
                {canContinue ? "Next Quest!" : hasAnswered ? "Keep Trying!" : "Answer to Continue"}
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
    </motion.div>
  );
}

export default InteractiveSlide;
