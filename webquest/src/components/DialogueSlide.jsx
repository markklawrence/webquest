import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageSquare } from "lucide-react";
import MascotCard from "./MascotCard";

function useTypewriter(text = "", speed = 18) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDisplayed("");
    setDone(false);
    if (!text) { setDone(true); return; }
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) { clearInterval(interval); setDone(true); }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);
  return { displayed, done };
}

function DialogueSlide({
  chapter = "Chapter I",
  title,
  mentor = "Elder Oak",
  image,
  dialogue = "",
  currentSlide,
  totalSlides,
  onBack,
  onNext,
}) {
  const { displayed, done } = useTypewriter(dialogue, 14);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="flex-1 flex items-center justify-center p-6 overflow-hidden"
    >
        <div className="w-full max-w-6xl h-full flex gap-6">

          {/* LEFT: Mascot */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="w-64 flex-shrink-0 flex items-center justify-center"
          >
            <MascotCard mentorName={mentor} image={image} />
          </motion.div>

          {/* RIGHT: Dialogue */}
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="flex-1 flex flex-col justify-center gap-5"
          >
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest">
                {chapter}
              </span>
              {title && <h2 className="text-xl font-cinzel text-white font-bold">{title}</h2>}
            </div>

            <div
              className="relative rounded-3xl bg-[#0e1810] border border-emerald-500/30 p-8"
              style={{ boxShadow: "0 0 40px rgba(16,185,129,0.06)" }}
            >
              {/* Corner decorations */}
              <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-emerald-500/40 rounded-tl-lg" />
              <div className="absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-emerald-500/40 rounded-tr-lg" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-emerald-500/40 rounded-bl-lg" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-emerald-500/40 rounded-br-lg" />

              <div className="flex items-center gap-2 mb-5">
                <MessageSquare size={15} className="text-emerald-400" />
                <span className="text-emerald-400 font-cinzel font-bold text-sm">{mentor}</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 1.2 }}
                  className="w-2 h-2 rounded-full bg-emerald-400"
                />
              </div>

              <p className="text-gray-200 text-lg leading-8 whitespace-pre-line min-h-[120px]">
                {displayed}
                {!done && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.5 }}
                    className="inline-block w-0.5 h-5 bg-emerald-400 ml-0.5 align-middle"
                  />
                )}
              </p>
            </div>

            <div className="flex justify-between">
              <button
                onClick={onBack}
                disabled={currentSlide === 0}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-white font-semibold transition text-sm"
              >
                <ChevronLeft size={16} />
                Back
              </button>
              <button
                onClick={onNext}
                className="flex items-center gap-2 px-8 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition text-sm shadow-lg hover:scale-105"
              >
                Continue
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        </div>
    </motion.div>
  );
}

export default DialogueSlide;