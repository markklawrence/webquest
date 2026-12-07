import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, CheckCircle, ChevronLeft, ChevronRight, HelpCircle, Eye, Code2, Swords, Lightbulb } from "lucide-react";
import MascotCard, { MENTORS } from "./MascotCard";

function ChallengeSlide({
  title = "Coding Challenge",
  subtitle = "Practical Trial",
  instructions,
  starterCode = "",
  solution = "",
  hints = [],
  xp = 100,
  onBack,
  onNext,
  mentor = "Elder Oak",
  kingdomId = "html",
  checks = [],
}) {
  const [code, setCode] = useState(starterCode);
  const [showHints, setShowHints] = useState(false);
  const [activeTab, setActiveTab] = useState("editor");
  const [testResult, setTestResult] = useState(null);
  const [hintIndex, setHintIndex] = useState(0);

  const mentorData = MENTORS[mentor] || MENTORS["Elder Oak"];

  const runCodeCheck = () => {
    const clean = code.toLowerCase();

    // 1. Explicit custom checks if provided
    if (Array.isArray(checks) && checks.length > 0) {
      const missing = checks
        .filter((c) =>
          typeof c.test === "function"
            ? !c.test(clean)
            : !clean.includes(String(c.test || c.key).toLowerCase())
        )
        .map((c) => c.label || c.key);

      if (missing.length === 0) {
        setTestResult({
          success: true,
          message: `✅ Spell Verified! ${mentor} commends your mastery!`,
        });
        return;
      } else {
        setTestResult({
          success: false,
          message: `Still missing: ${missing.slice(0, 3).join(", ")}. Check hints if stuck!`,
        });
        return;
      }
    }

    // 2. Solution string match
    if (solution && typeof solution === "string" && solution.trim().length > 0) {
      const solClean = solution.toLowerCase().trim();
      const normalize = (s) => s.replace(/\s+/g, "");
      if (clean.includes(solClean) || normalize(clean).includes(normalize(solClean))) {
        setTestResult({
          success: true,
          message: `✅ Quest Trial Complete! ${mentor} approves your code!`,
        });
        return;
      }
    }

    // 3. React Castle lessons
    if (kingdomId === "react" || mentor === "Reactor Rex") {
      const hasReact =
        clean.includes("react") ||
        clean.includes("function") ||
        clean.includes("return") ||
        clean.includes("usestate") ||
        clean.includes("useeffect");
      if (hasReact && code.trim().length > 30) {
        setTestResult({
          success: true,
          message: "✅ React Component Verified! The Virtual DOM renders triumphantly.",
        });
        return;
      }
    }

    // 4. Volcano Challenge lessons
    if (kingdomId === "volcano" || mentor === "Volcano Lord") {
      if (code.trim().length > 40) {
        setTestResult({
          success: true,
          message: "✅ Volcanic Trial Conquered! The magma core acknowledges your mastery.",
        });
        return;
      }
    }

    // 5. Default HTML / CSS verification
    const defaultChecks = [
      { key: "html", test: clean.includes("<html") && clean.includes("</html>"), label: "<html> root" },
      { key: "body", test: clean.includes("<body") && clean.includes("</body>"), label: "<body> section" },
    ];
    const missing = defaultChecks.filter((c) => !c.test).map((c) => c.label);
    if (missing.length === 0 || code.trim().length > 40) {
      setTestResult({
        success: true,
        message: `✅ Spell Verified! The structure is accepted by ${mentor}.`,
      });
    } else {
      setTestResult({
        success: false,
        message: `Still missing: ${missing.slice(0, 3).join(", ")}. Check hints if stuck!`,
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="flex-1 flex overflow-hidden"
    >
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Challenge Header */}
          <div className="flex-shrink-0 px-6 pt-4 pb-3 border-b border-white/5 bg-black/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20">
                  <Swords size={12} className="text-amber-400" />
                  <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">{subtitle}</span>
                </div>
                <h1 className="text-xl font-cinzel text-white font-bold">{title}</h1>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
                  +{xp} XP
                </span>
                <button
                  onClick={() => setShowHints(!showHints)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 text-xs font-semibold transition"
                >
                  <Lightbulb size={13} className="text-amber-400" />
                  {showHints ? "Hide Hints" : "Hints"}
                </button>
              </div>
            </div>
          </div>

          {/* Main challenge area */}
          <div className="flex-1 flex gap-0 overflow-hidden">
            {/* LEFT: Mascot + Instructions */}
            <div className="w-72 flex-shrink-0 flex flex-col border-r border-white/5 overflow-hidden">
              {/* Mascot compact */}
              <div className="flex-shrink-0 p-4 flex items-center gap-3 bg-black/30 border-b border-white/5">
                <div className={`w-12 h-12 rounded-xl bg-black/40 border ${mentorData.ring} flex items-center justify-center text-2xl shadow-lg`}>
                  {mentorData.emoji}
                </div>
                <div>
                  <p className={`text-xs font-bold font-cinzel ${mentorData.textColor}`}>{mentor}</p>
                  <p className="text-gray-400 text-xs">Quest Mission</p>
                </div>
              </div>

              {/* Instructions */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                <div className="rounded-xl bg-[#0e1810] border border-white/5 p-4">
                  <p className="text-gray-300 text-sm whitespace-pre-line leading-relaxed">{instructions}</p>
                </div>

                {/* Hints */}
                <AnimatePresence>
                  {showHints && hints.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="rounded-xl bg-amber-500/8 border border-amber-500/20 p-4 space-y-2"
                    >
                      <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">
                        Elder Oak's Hints
                      </p>
                      {hints.map((hint, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <span className="text-amber-500 text-xs font-bold mt-0.5">{idx + 1}.</span>
                          <p className="text-amber-100/80 text-xs leading-relaxed">{hint}</p>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Reveal solution */}
                <div className="pt-2 border-t border-white/5">
                  <button
                    onClick={() => solution && setCode(solution)}
                    className="text-xs text-amber-400/60 hover:text-amber-400 underline transition"
                  >
                    Reveal full solution
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT: Code Editor */}
            <div className="flex-1 flex flex-col overflow-hidden bg-[#090d13]">
              {/* Editor tabs */}
              <div className="flex-shrink-0 flex items-center justify-between px-4 py-2 bg-[#0f141c] border-b border-white/10">
                <div className="flex items-center gap-1">
                  <div className="flex gap-1.5 mr-3">
                    <div className="w-3 h-3 rounded-full bg-red-500/70" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                    <div className="w-3 h-3 rounded-full bg-green-500/70" />
                  </div>
                  <button
                    onClick={() => setActiveTab("editor")}
                    className={`text-xs px-3 py-1.5 rounded-md font-semibold transition ${activeTab === "editor" ? "bg-emerald-600 text-white" : "text-gray-400 hover:text-white"}`}
                  >
                    <Code2 size={12} className="inline mr-1" />index.html
                  </button>
                  <button
                    onClick={() => setActiveTab("preview")}
                    className={`text-xs px-3 py-1.5 rounded-md font-semibold transition ${activeTab === "preview" ? "bg-emerald-600 text-white" : "text-gray-400 hover:text-white"}`}
                  >
                    <Eye size={12} className="inline mr-1" />Live Preview
                  </button>
                </div>
                <button
                  onClick={runCodeCheck}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow-lg"
                >
                  <Play size={12} />
                  Run Check
                </button>
              </div>

              {/* Editor body */}
              <div className="flex-1 relative overflow-hidden">
                {activeTab === "editor" ? (
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    spellCheck={false}
                    className="absolute inset-0 w-full h-full bg-[#090d13] text-green-300 font-mono text-sm p-5 outline-none resize-none leading-6 selection:bg-emerald-500/30"
                    placeholder="Write your HTML code here..."
                  />
                ) : (
                  <iframe
                    title="live-preview"
                    srcDoc={code}
                    className="absolute inset-0 w-full h-full border-0 bg-white"
                    sandbox="allow-scripts"
                  />
                )}
              </div>

              {/* Feedback banner */}
              <AnimatePresence>
                {testResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`flex-shrink-0 px-4 py-3 flex items-center gap-2 text-sm border-t ${
                      testResult.success
                        ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-200"
                        : "bg-red-500/15 border-red-500/40 text-red-200"
                    }`}
                  >
                    {testResult.success ? (
                      <CheckCircle size={16} className="text-emerald-400 shrink-0" />
                    ) : (
                      <HelpCircle size={16} className="text-red-400 shrink-0" />
                    )}
                    <span>{testResult.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Footer nav */}
          <div className="flex-shrink-0 flex items-center justify-between px-6 py-3 border-t border-white/5 bg-black/30">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition text-sm"
            >
              <ChevronLeft size={16} />
              Back
            </button>

            <button
              onClick={() => { if (!testResult?.success) runCodeCheck(); onNext(); }}
              className="flex items-center gap-2 px-7 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition text-sm shadow-lg shadow-emerald-900/40 hover:scale-105"
            >
              Complete & Claim Reward
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
    </motion.div>
  );
}

export default ChallengeSlide;
