import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Lightbulb, Code2, BookOpen, Sparkles, Layers } from "lucide-react";
import MascotCard from "./MascotCard";

function ExplanationSlide({
  subtitle,
  title,
  image,
  text,
  cards,
  code,
  tip,
  diagram,
  currentSlide,
  totalSlides,
  onBack,
  onNext,
  mentor = "Elder Oak",
  kingdomId = "html",
}) {
  const THEMES = {
    react: {
      text: "text-blue-400",
      badgeBg: "bg-blue-500/10 border-blue-500/20",
      cardBorder: "border-blue-500/20",
      cardHover: "hover:border-blue-400 hover:shadow-blue-900/30",
      cardTitle: "text-blue-300",
      btn: "bg-blue-600 hover:bg-blue-500 shadow-blue-900/40",
      textBoxBg: "bg-[#071528]/90",
      cardBg: "bg-[#091e38]",
      codeFileName: "App.jsx",
    },
    volcano: {
      text: "text-orange-400",
      badgeBg: "bg-orange-500/10 border-orange-500/20",
      cardBorder: "border-orange-500/20",
      cardHover: "hover:border-orange-400 hover:shadow-orange-900/30",
      cardTitle: "text-orange-300",
      btn: "bg-orange-600 hover:bg-orange-500 shadow-orange-900/40",
      textBoxBg: "bg-[#1f0a03]/90",
      cardBg: "bg-[#2d0e04]",
      codeFileName: "volcano.js",
    },
    javascript: {
      text: "text-yellow-400",
      badgeBg: "bg-yellow-500/10 border-yellow-500/20",
      cardBorder: "border-yellow-500/20",
      cardHover: "hover:border-yellow-400 hover:shadow-yellow-900/30",
      cardTitle: "text-yellow-300",
      btn: "bg-yellow-600 hover:bg-yellow-500 shadow-yellow-900/40",
      textBoxBg: "bg-[#181504]/90",
      cardBg: "bg-[#252006]",
      codeFileName: "script.js",
    },
    css: {
      text: "text-cyan-400",
      badgeBg: "bg-cyan-500/10 border-cyan-500/20",
      cardBorder: "border-cyan-500/20",
      cardHover: "hover:border-cyan-400 hover:shadow-cyan-900/30",
      cardTitle: "text-cyan-300",
      btn: "bg-cyan-600 hover:bg-cyan-500 shadow-cyan-900/40",
      textBoxBg: "bg-[#091624]/90",
      cardBg: "bg-[#0b1b2d]",
      codeFileName: "style.css",
    },
    html: {
      text: "text-emerald-400",
      badgeBg: "bg-emerald-500/10 border-emerald-500/20",
      cardBorder: "border-emerald-500/15",
      cardHover: "hover:border-emerald-400 hover:shadow-emerald-900/30",
      cardTitle: "text-emerald-300",
      btn: "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/40",
      textBoxBg: "bg-[#0e1810]/80",
      cardBg: "bg-[#151d16]",
      codeFileName: "index.html",
    },
  };

  const themeKey =
    kingdomId?.toLowerCase() ||
    (mentor === "Reactor Rex"
      ? "react"
      : mentor === "Volcano Lord"
      ? "volcano"
      : mentor === "Thunder Peak"
      ? "javascript"
      : mentor === "River Sage"
      ? "css"
      : "html");

  const theme = THEMES[themeKey] || THEMES.html;
  const isCSS = themeKey === "css";
  const hasCards = cards && cards.length > 0;

  const themeText = theme.text;
  const themeBadgeBg = theme.badgeBg;
  const themeCardBorder = theme.cardBorder;
  const themeCardHover = theme.cardHover;
  const themeCardTitle = theme.cardTitle;
  const themeBtn = theme.btn;
  const textBoxBg = theme.textBoxBg;
  const cardBg = theme.cardBg;
  const codeFileName = theme.codeFileName;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex-1 flex overflow-hidden"
    >
        <div className="flex-1 flex gap-0 overflow-hidden">
          {/* LEFT PANEL: Mascot sidebar */}
          <div className="w-48 flex-shrink-0 flex flex-col items-center justify-center p-4 border-r border-white/5 bg-black/20">
            <MascotCard mentorName={mentor} compact={false} />
          </div>

          {/* MAIN CONTENT AREA */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex-shrink-0 px-8 pt-6 pb-4 border-b border-white/5">
              <div className="flex items-center gap-3 mb-2">
                <div className={`flex items-center gap-2 px-3 py-1 rounded-lg ${themeBadgeBg} border`}>
                  <BookOpen size={12} className={themeText} />
                  <span className={`${themeText} text-xs font-bold uppercase tracking-widest`}>{subtitle}</span>
                </div>
              </div>
              <h1 className="text-3xl font-cinzel text-white font-bold leading-tight">{title}</h1>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-8 py-5 space-y-5 custom-scroll">
              {/* Main text */}
              {text && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className={`rounded-2xl ${textBoxBg} border border-white/5 p-5 shadow-lg`}
                >
                  <p className="text-gray-200 text-base leading-7 whitespace-pre-line">{text}</p>
                </motion.div>
              )}

              {/* Visual Diagram Banner if provided */}
              {diagram === "boxModel" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.12 }}
                  className="rounded-2xl border border-cyan-500/30 bg-[#06121f] p-5 text-center shadow-lg"
                >
                  <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">
                    <Layers size={14} />
                    Interactive Architectural Diagram
                  </div>
                  {/* Visual 4-layer box model infographic */}
                  <div className="max-w-md mx-auto border-2 border-dashed border-amber-500/80 rounded-2xl p-4 bg-amber-500/10">
                    <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block mb-2">Margin (Outer Push)</span>
                    <div className="border-2 border-cyan-400 rounded-xl p-4 bg-cyan-500/15">
                      <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider block mb-2">Border (Boundary Wall)</span>
                      <div className="border border-emerald-400/80 rounded-lg p-4 bg-emerald-500/20">
                        <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider block mb-1">Padding (Inner Cushion)</span>
                        <div className="bg-[#0b1f36] rounded p-3 border border-white/20 mt-2">
                          <span className="text-xs font-bold text-white font-mono">📦 Content (Text, Images, Children)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Visual Diagram for CSS Rule Anatomy */}
              {diagram === "cssSyntax" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.12 }}
                  className="rounded-2xl border border-cyan-500/30 bg-[#06121f] p-5 shadow-lg"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">CSS Rule Anatomy Breakdown</span>
                    <span className="text-[11px] font-mono text-gray-400">Syntax Blueprint</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-purple-500/15 border border-purple-400/30 text-center">
                      <span className="text-xs font-mono font-bold text-purple-300 block mb-1">1. Selector</span>
                      <code className="text-white font-bold text-sm bg-black/40 px-2 py-1 rounded">h1</code>
                      <p className="text-[11px] text-gray-400 mt-2">Points to elements to style</p>
                    </div>
                    <div className="p-3 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-center">
                      <span className="text-xs font-mono font-bold text-cyan-300 block mb-1">2. Property</span>
                      <code className="text-white font-bold text-sm bg-black/40 px-2 py-1 rounded">color:</code>
                      <p className="text-[11px] text-gray-400 mt-2">The feature to modify</p>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-center">
                      <span className="text-xs font-mono font-bold text-emerald-300 block mb-1">3. Value</span>
                      <code className="text-white font-bold text-sm bg-black/40 px-2 py-1 rounded">#38bdf8;</code>
                      <p className="text-[11px] text-gray-400 mt-2">The new setting applied</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Feature Cards */}
              {hasCards && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className={`grid gap-3 ${
                    cards.length === 2 ? "grid-cols-2" : cards.length >= 3 ? "grid-cols-3" : "grid-cols-1"
                  }`}
                >
                  {cards.map((card, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + i * 0.08 }}
                      whileHover={{ scale: 1.03, y: -2 }}
                      className={`rounded-2xl ${cardBg} border ${themeCardBorder} p-4 text-center cursor-default transition-all shadow-md ${themeCardHover}`}
                    >
                      <div className="text-4xl mb-3">{card.icon}</div>
                      <h3 className={`text-sm font-bold ${themeCardTitle} font-mono`}>{card.title}</h3>
                      <p className="text-xs text-gray-400 mt-2 leading-relaxed">{card.description}</p>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Code block */}
              {code && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="rounded-2xl overflow-hidden border border-white/10 shadow-xl"
                >
                  {/* Editor chrome */}
                  <div className="flex items-center gap-2 px-4 py-2.5 bg-[#161f2c] border-b border-white/10">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/80" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    </div>
                    <div className="flex items-center gap-1.5 ml-2">
                      <Code2 size={12} className="text-gray-400" />
                      <span className="text-xs text-gray-400 font-mono">
                        {codeFileName}
                      </span>
                    </div>
                  </div>
                  <pre className="bg-[#090d13] text-cyan-300 font-mono text-sm p-5 overflow-x-auto leading-6">
                    {code}
                  </pre>
                </motion.div>
              )}

              {/* Tip box */}
              {tip && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 }}
                  className="flex items-start gap-3 rounded-2xl bg-amber-500/8 border border-amber-500/25 p-4"
                >
                  <div className="w-8 h-8 flex-shrink-0 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
                    <Lightbulb size={16} className="text-amber-400" />
                  </div>
                  <div>
                    <p className="text-amber-300 font-bold text-xs uppercase tracking-widest mb-1">
                      {mentor}'s Wisdom
                    </p>
                    <p className="text-amber-100/80 text-sm leading-relaxed">{tip}</p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Footer nav */}
            <div className="flex-shrink-0 flex items-center justify-between px-8 py-4 border-t border-white/5 bg-black/20">
              <button
                onClick={onBack}
                disabled={currentSlide === 0}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-white font-semibold transition text-sm cursor-pointer"
              >
                <ChevronLeft size={16} />
                Back
              </button>

              <div className="flex items-center gap-2">
                <Sparkles size={14} className={themeText} />
                <span className="text-xs text-gray-500">
                  Slide {currentSlide + 1} of {totalSlides}
                </span>
              </div>

              <button
                onClick={onNext}
                className={`flex items-center gap-2 px-7 py-2.5 rounded-xl ${themeBtn} text-white font-bold transition text-sm shadow-lg hover:scale-105 cursor-pointer`}
              >
                Continue
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
    </motion.div>
  );
}

export default ExplanationSlide;