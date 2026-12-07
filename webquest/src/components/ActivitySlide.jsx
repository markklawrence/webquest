import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
  Play,
  RotateCcw,
  CheckCircle2,
  Sliders,
  Palette,
  Type,
  Box,
  Compass,
  LayoutGrid,
  Code2,
  List,
  Image,
  Send,
  Building,
  Cpu,
  Flame,
  Swords,
  MousePointer,
} from "lucide-react";
import MascotCard from "./MascotCard";
import gameAudio from "../utils/gameAudio";

/**
 * Universal Gamified Activity Slide
 * Provides hands-on interactive labs for HTML, CSS, and JS Kingdoms.
 * Manipulate real code attributes and see visual game elements respond in real time!
 */
function ActivitySlide({
  activityType = "colorLab",
  title = "Hands-on Activity",
  subtitle = "Interactive Lab",
  instructions,
  mentor = "River Sage",
  kingdomId = "css",
  targetGoal,
  currentSlide,
  totalSlides,
  onBack,
  onNext,
}) {
  // CSS LABS STATE
  const [selectedColor, setSelectedColor] = useState("#38bdf8");
  const [bgShade, setBgShade] = useState("#0b1929");
  const [fontFamily, setFontFamily] = useState("sans-serif");
  const [fontSize, setFontSize] = useState(24);
  const [isUppercase, setIsUppercase] = useState(false);
  const [letterSpacing, setLetterSpacing] = useState(1);
  const [paddingVal, setPaddingVal] = useState(16);
  const [marginVal, setMarginVal] = useState(20);
  const [borderRadius, setBorderRadius] = useState(12);
  const [borderBox, setBorderBox] = useState(true);
  const [justifyContent, setJustifyContent] = useState("flex-start");
  const [alignItems, setAlignItems] = useState("center");
  const [flexGap, setFlexGap] = useState(16);
  const [gridCols, setGridCols] = useState(2);
  const [gridGap, setGridGap] = useState(16);

  // HTML LABS STATE
  const [htmlTag, setHtmlTag] = useState("h1");
  const [htmlContent, setHtmlContent] = useState("Ancient Forest Proclamation");
  const [listType, setListType] = useState("ul");
  const [listItems, setListItems] = useState(["Elder Oak Leaf", "Sunstone Compass", "Moon Water Vial"]);
  const [selectedImg, setSelectedImg] = useState("🌲");
  const [imgAlt, setImgAlt] = useState("Enchanted Pine");
  const [linkHref, setLinkHref] = useState("river-sanctuary.html");
  const [linkClicked, setLinkClicked] = useState(false);
  const [formName, setFormName] = useState("");
  const [formPledge, setFormPledge] = useState(true);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [semanticParts, setSemanticParts] = useState({ header: true, main: true, footer: false });

  // JAVASCRIPT LABS STATE
  const [jsMana, setJsMana] = useState(85);
  const [heroName, setHeroName] = useState("Stormbringer");
  const [isShieldActive, setIsShieldActive] = useState(false);
  const [keysCount, setKeysCount] = useState(2);
  const [selectedSpell, setSelectedSpell] = useState("ThunderStrike");
  const [spellPower, setSpellPower] = useState(3);
  const [spellLog, setSpellLog] = useState([]);
  const [statueAwakened, setStatueAwakened] = useState(false);
  const [statueColor, setStatueColor] = useState("#e2e8f0");
  const [eventCount, setEventCount] = useState(0);
  const [lastEvent, setLastEvent] = useState("None");

  // REACT LABS STATE
  const [activeComponent, setActiveComponent] = useState("HeroCard");
  const [propTitle, setPropTitle] = useState("Sir Arthur");
  const [propRole, setPropRole] = useState("Paladin");
  const [reactCount, setReactCount] = useState(1);
  const [hookActive, setHookActive] = useState(true);
  const [currentRoute, setCurrentRoute] = useState("/throne");

  // VOLCANO LABS STATE
  const [volcanoTheme, setVolcanoTheme] = useState("Magma");
  const [volcanoBugFixed, setVolcanoBugFixed] = useState(false);
  const [volcanoDeployed, setVolcanoDeployed] = useState(false);
  const [bossHealth, setBossHealth] = useState(100);

  // Global completed status
  const [completed, setCompleted] = useState(false);

  const markGoalAchieved = () => {
    if (!completed) {
      setCompleted(true);
      try {
        gameAudio.playCorrect();
      } catch {
        // audio fallback
      }
    }
  };

  const PRESET_COLORS = [
    { name: "Cyan Current", hex: "#38bdf8" },
    { name: "Aquamarine Depth", hex: "#06b6d4" },
    { name: "River Sapphire", hex: "#3b82f6" },
    { name: "Emerald Shore", hex: "#10b981" },
    { name: "Sunlight Rapids", hex: "#f59e0b" },
    { name: "Coral Bloom", hex: "#f43f5e" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="flex-1 flex overflow-hidden bg-[#060c14]"
    >
        {/* Left Mascot Panel */}
        <div className="w-48 flex-shrink-0 flex flex-col items-center justify-center p-4 border-r border-white/5 bg-black/25">
          <MascotCard mentorName={mentor} compact={false} />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex-shrink-0 px-8 pt-5 pb-3 border-b border-white/5 bg-black/10 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  <Sliders size={12} />
                  {subtitle}
                </span>
                {completed && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/40"
                  >
                    <CheckCircle2 size={12} />
                    Trial Completed (+50 XP)
                  </motion.span>
                )}
              </div>
              <h1 className="text-2xl font-cinzel text-white font-bold">{title}</h1>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 font-mono">Interactive WebQuest Lab</span>
            </div>
          </div>

          {/* Activity Body */}
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5 custom-scroll">
            {/* Instruction banner */}
            <div className="rounded-2xl bg-amber-950/20 border border-amber-500/20 p-4 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 flex-shrink-0 mt-0.5">
                <Sparkles size={18} />
              </div>
              <div className="flex-1">
                <p className="text-white text-sm font-semibold mb-1">Your Objective:</p>
                <p className="text-amber-100 text-sm leading-relaxed">{instructions}</p>
              </div>
            </div>

            {/* Split Screen: Controls on Left, Live Canvas on Right */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 min-h-[380px]">
              {/* LEFT: Controls (5 cols) */}
              <div className="lg:col-span-5 rounded-2xl bg-[#0b1624] border border-white/10 p-5 flex flex-col justify-between">
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-4 flex items-center gap-2">
                    <Sliders size={14} />
                    Interactive Console
                  </h3>

                  {/* ==================== 1. CSS COLOR LAB ==================== */}
                  {activityType === "colorLab" && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs text-gray-300 font-medium block mb-2">Pick a Color Swatch:</label>
                        <div className="grid grid-cols-3 gap-2">
                          {PRESET_COLORS.map((c) => (
                            <button
                              key={c.hex}
                              onClick={() => { setSelectedColor(c.hex); markGoalAchieved(); }}
                              className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                                selectedColor === c.hex ? "border-cyan-400 bg-cyan-500/20 scale-[1.03]" : "border-white/10 bg-black/30"
                              }`}
                            >
                              <div className="w-full h-5 rounded-md border border-white/20" style={{ backgroundColor: c.hex }} />
                              <span className="text-[11px] font-bold text-white truncate block mt-1">{c.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ==================== 2. CSS TYPOGRAPHY LAB ==================== */}
                  {activityType === "typographyLab" && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs text-gray-300 font-medium block mb-1">font-family:</label>
                        <div className="grid grid-cols-3 gap-2">
                          {[{ label: "Cinzel", val: "'Cinzel', serif" }, { label: "Sans-Serif", val: "sans-serif" }, { label: "Monospace", val: "monospace" }].map((f) => (
                            <button
                              key={f.label}
                              onClick={() => { setFontFamily(f.val); markGoalAchieved(); }}
                              className={`py-1.5 px-2 rounded-xl border text-xs cursor-pointer ${fontFamily === f.val ? "border-cyan-400 bg-cyan-500/20 text-white font-bold" : "border-white/10 bg-black/30 text-gray-400"}`}
                            >
                              {f.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-gray-300 mb-1">
                          <span>font-size:</span>
                          <span className="font-mono text-cyan-300 font-bold">{fontSize}px</span>
                        </div>
                        <input type="range" min="16" max="44" value={fontSize} onChange={(e) => { setFontSize(Number(e.target.value)); markGoalAchieved(); }} className="w-full accent-cyan-400 cursor-pointer" />
                      </div>
                    </div>
                  )}

                  {/* ==================== 3. CSS BOX MODEL LAB ==================== */}
                  {activityType === "boxModelLab" && (
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs text-gray-300 mb-1">
                          <span className="text-emerald-400 font-bold">padding (inner cushion):</span>
                          <span className="font-mono text-emerald-300 font-bold">{paddingVal}px</span>
                        </div>
                        <input type="range" min="8" max="40" value={paddingVal} onChange={(e) => { setPaddingVal(Number(e.target.value)); markGoalAchieved(); }} className="w-full accent-emerald-400 cursor-pointer" />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-gray-300 mb-1">
                          <span className="text-amber-400 font-bold">margin (outer push):</span>
                          <span className="font-mono text-amber-300 font-bold">{marginVal}px</span>
                        </div>
                        <input type="range" min="8" max="40" value={marginVal} onChange={(e) => { setMarginVal(Number(e.target.value)); markGoalAchieved(); }} className="w-full accent-amber-400 cursor-pointer" />
                      </div>
                    </div>
                  )}

                  {/* ==================== 4. CSS FLEXBOX LAB ==================== */}
                  {activityType === "flexboxLab" && (
                    <div className="space-y-4">
                      <label className="text-xs text-gray-300 font-medium block">justify-content (Main Axis):</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[{ label: "flex-start", desc: "Dock Left" }, { label: "center", desc: "Midstream" }, { label: "space-between", desc: "Full Patrol 🏆" }, { label: "space-around", desc: "Spaced" }].map((j) => (
                          <button
                            key={j.label}
                            onClick={() => { setJustifyContent(j.label); if (j.label === "space-between") markGoalAchieved(); }}
                            className={`p-2 rounded-xl border text-left cursor-pointer ${justifyContent === j.label ? "border-cyan-400 bg-cyan-500/20 text-white font-bold" : "border-white/10 bg-black/30 text-gray-400"}`}
                          >
                            <div className="text-xs font-mono">{j.label}</div>
                            <div className="text-[10px] text-cyan-300/80">{j.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ==================== 5. CSS GRID LAB ==================== */}
                  {activityType === "gridLab" && (
                    <div className="space-y-4">
                      <label className="text-xs text-gray-300 font-medium block">Columns (grid-template-columns):</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[1, 2, 3].map((cols) => (
                          <button
                            key={cols}
                            onClick={() => { setGridCols(cols); if (cols === 3) markGoalAchieved(); }}
                            className={`py-2 rounded-xl border text-center text-xs cursor-pointer ${gridCols === cols ? "border-cyan-400 bg-cyan-500/20 text-white font-bold" : "border-white/10 bg-black/30 text-gray-400"}`}
                          >
                            {cols} Columns
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ==================== 6. HTML TAG BUILDER LAB ==================== */}
                  {activityType === "tagBuilderLab" && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs text-gray-300 font-medium block mb-1.5">Select HTML Tag:</label>
                        <div className="grid grid-cols-3 gap-2">
                          {["h1", "p", "button"].map((t) => (
                            <button
                              key={t}
                              onClick={() => { setHtmlTag(t); markGoalAchieved(); }}
                              className={`py-1.5 px-3 rounded-xl border text-xs font-mono cursor-pointer ${htmlTag === t ? "border-emerald-400 bg-emerald-500/20 text-emerald-200 font-bold" : "border-white/10 bg-black/30 text-gray-400"}`}
                            >
                              &lt;{t}&gt;
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="text-xs text-gray-300 font-medium block mb-1">Tag Content:</label>
                        <input
                          type="text"
                          value={htmlContent}
                          onChange={(e) => { setHtmlContent(e.target.value); markGoalAchieved(); }}
                          className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-white text-xs font-mono"
                        />
                      </div>
                    </div>
                  )}

                  {/* ==================== 7. HTML LIST LAB ==================== */}
                  {activityType === "listBuilderLab" && (
                    <div className="space-y-4">
                      <label className="text-xs text-gray-300 font-medium block mb-1">List Type:</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[{ type: "ul", label: "<ul> Unordered (Bullets)" }, { type: "ol", label: "<ol> Ordered (Numbered)" }].map((l) => (
                          <button
                            key={l.type}
                            onClick={() => { setListType(l.type); markGoalAchieved(); }}
                            className={`p-2 rounded-xl border text-xs cursor-pointer ${listType === l.type ? "border-emerald-400 bg-emerald-500/20 text-emerald-200 font-bold" : "border-white/10 bg-black/30 text-gray-400"}`}
                          >
                            {l.label}
                          </button>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => { setListItems([...listItems, "Mystic Amber Shard"]); markGoalAchieved(); }}
                          className="w-full py-2 rounded-xl bg-emerald-600/30 hover:bg-emerald-600/50 border border-emerald-500/40 text-emerald-200 text-xs font-bold cursor-pointer"
                        >
                          + Add Item &lt;li&gt;
                        </button>
                      </div>
                    </div>
                  )}

                  {/* ==================== 8. HTML MEDIA & LINK LAB ==================== */}
                  {activityType === "mediaLinkLab" && (
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs text-gray-300 font-medium block mb-1">Image Source (src):</label>
                        <div className="grid grid-cols-3 gap-2">
                          {[{ icon: "🌲", name: "Forest" }, { icon: "💧", name: "River" }, { icon: "🏔️", name: "Mountain" }].map((img) => (
                            <button
                              key={img.name}
                              onClick={() => { setSelectedImg(img.icon); setImgAlt(`Scenic ${img.name}`); markGoalAchieved(); }}
                              className={`p-2 rounded-xl border text-center cursor-pointer ${selectedImg === img.icon ? "border-emerald-400 bg-emerald-500/20" : "border-white/10 bg-black/30"}`}
                            >
                              <span className="text-xl">{img.icon}</span>
                              <span className="text-[10px] block text-gray-300">{img.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="text-xs text-gray-300 font-medium block mb-1">Hyperlink href destination:</label>
                        <input
                          type="text"
                          value={linkHref}
                          onChange={(e) => { setLinkHref(e.target.value); markGoalAchieved(); }}
                          className="w-full px-3 py-1.5 rounded-lg bg-black/40 border border-white/15 text-white text-xs font-mono"
                        />
                      </div>
                    </div>
                  )}

                  {/* ==================== 9. HTML FORM LAB ==================== */}
                  {activityType === "formBuilderLab" && (
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs text-gray-300 font-medium block mb-1">&lt;input type="text"&gt; Explorer Name:</label>
                        <input
                          type="text"
                          placeholder="Enter your name..."
                          value={formName}
                          onChange={(e) => { setFormName(e.target.value); markGoalAchieved(); }}
                          className="w-full px-3 py-1.5 rounded-lg bg-black/40 border border-white/15 text-white text-xs"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="pledge"
                          checked={formPledge}
                          onChange={(e) => setFormPledge(e.target.checked)}
                          className="accent-emerald-500 cursor-pointer"
                        />
                        <label htmlFor="pledge" className="text-xs text-gray-300 cursor-pointer">&lt;input type="checkbox"&gt; Pledge to WebQuest</label>
                      </div>
                    </div>
                  )}

                  {/* ==================== 10. HTML SEMANTIC LAB ==================== */}
                  {activityType === "semanticBuilderLab" && (
                    <div className="space-y-3">
                      <label className="text-xs text-gray-300 font-medium block mb-1">Toggle Semantic Elements:</label>
                      {["header", "main", "footer"].map((part) => (
                        <button
                          key={part}
                          onClick={() => {
                            setSemanticParts({ ...semanticParts, [part]: !semanticParts[part] });
                            markGoalAchieved();
                          }}
                          className={`w-full py-1.5 px-3 rounded-lg border text-xs flex justify-between items-center cursor-pointer ${
                            semanticParts[part] ? "border-emerald-400 bg-emerald-500/20 text-white font-bold" : "border-white/10 bg-black/30 text-gray-500"
                          }`}
                        >
                          <span className="font-mono">&lt;{part}&gt;</span>
                          <span>{semanticParts[part] ? "Active ✓" : "Off"}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* ==================== 11. JS VARIABLES LAB ==================== */}
                  {activityType === "jsVariablesLab" && (
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs text-gray-300 mb-1">
                          <span className="font-mono text-yellow-300">let heroMana:</span>
                          <span className="font-mono text-yellow-400 font-bold">{jsMana}</span>
                        </div>
                        <input type="range" min="0" max="100" value={jsMana} onChange={(e) => { setJsMana(Number(e.target.value)); markGoalAchieved(); }} className="w-full accent-yellow-400 cursor-pointer" />
                      </div>
                      <div>
                        <label className="text-xs text-gray-300 font-medium block mb-1 font-mono text-yellow-300">const heroName:</label>
                        <input
                          type="text"
                          value={heroName}
                          onChange={(e) => { setHeroName(e.target.value); markGoalAchieved(); }}
                          className="w-full px-3 py-1.5 rounded-lg bg-black/40 border border-white/15 text-white text-xs font-mono"
                        />
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-xs font-mono text-yellow-300">const hasShield:</span>
                        <button
                          onClick={() => { setIsShieldActive(!isShieldActive); markGoalAchieved(); }}
                          className={`px-3 py-1 rounded-lg border text-xs font-mono cursor-pointer ${isShieldActive ? "border-yellow-400 bg-yellow-500/20 text-yellow-200 font-bold" : "border-white/10 bg-black/30 text-gray-400"}`}
                        >
                          {isShieldActive ? "true" : "false"}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* ==================== 12. JS CONDITIONS LAB ==================== */}
                  {activityType === "jsConditionLab" && (
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs text-gray-300 mb-1">
                          <span className="font-mono text-yellow-300">keysFound count:</span>
                          <span className="font-mono text-yellow-400 font-bold">{keysCount} / 5</span>
                        </div>
                        <input type="range" min="0" max="5" value={keysCount} onChange={(e) => { setKeysCount(Number(e.target.value)); markGoalAchieved(); }} className="w-full accent-yellow-400 cursor-pointer" />
                      </div>
                      <div className="p-2.5 rounded-xl bg-black/40 border border-white/10 text-[11px] font-mono text-gray-300">
                        <code>if (keysFound &gt;= 3) &#123; openGate(); &#125; else &#123; lockGate(); &#125;</code>
                      </div>
                    </div>
                  )}

                  {/* ==================== 13. JS FUNCTIONS LAB ==================== */}
                  {activityType === "jsFunctionLab" && (
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs text-gray-300 font-medium block mb-1">Spell Name argument:</label>
                        <div className="grid grid-cols-3 gap-2">
                          {["ThunderStrike", "Blizzard", "SolarFlare"].map((s) => (
                            <button
                              key={s}
                              onClick={() => setSelectedSpell(s)}
                              className={`py-1.5 px-2 rounded-xl border text-[11px] font-mono truncate cursor-pointer ${selectedSpell === s ? "border-yellow-400 bg-yellow-500/20 text-yellow-200 font-bold" : "border-white/10 bg-black/30 text-gray-400"}`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-gray-300 mb-1">
                          <span>Power Multiplier:</span>
                          <span className="font-mono text-yellow-400 font-bold">{spellPower}x</span>
                        </div>
                        <input type="range" min="1" max="5" value={spellPower} onChange={(e) => setSpellPower(Number(e.target.value))} className="w-full accent-yellow-400 cursor-pointer" />
                      </div>
                      <button
                        onClick={() => {
                          const dmg = spellPower * 45;
                          setSpellLog([`castSpell("${selectedSpell}", ${spellPower}) => ${dmg} DMG!`, ...spellLog.slice(0, 2)]);
                          markGoalAchieved();
                        }}
                        className="w-full py-2 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-black font-bold text-xs uppercase tracking-wider cursor-pointer shadow-lg"
                      >
                        ⚡ Execute castSpell()
                      </button>
                    </div>
                  )}

                  {/* ==================== 14. JS DOM LAB ==================== */}
                  {activityType === "jsDomLab" && (
                    <div className="space-y-2">
                      <label className="text-xs text-gray-300 font-medium block mb-1">DOM Mutation Methods:</label>
                      <button
                        onClick={() => { setStatueAwakened(!statueAwakened); markGoalAchieved(); }}
                        className="w-full py-2 px-3 rounded-xl bg-yellow-500/15 border border-yellow-400/40 hover:bg-yellow-500/30 text-left text-xs font-mono text-yellow-200 cursor-pointer"
                      >
                        statue.textContent = "{statueAwakened ? 'Dormant' : 'AWAKENED!'}"
                      </button>
                      <button
                        onClick={() => { setStatueColor(statueColor === "#facc15" ? "#e2e8f0" : "#facc15"); markGoalAchieved(); }}
                        className="w-full py-2 px-3 rounded-xl bg-amber-500/15 border border-amber-400/40 hover:bg-amber-500/30 text-left text-xs font-mono text-amber-200 cursor-pointer"
                      >
                        statue.style.color = "{statueColor === '#facc15' ? '#e2e8f0' : '#facc15'}"
                      </button>
                    </div>
                  )}

                  {/* ==================== 15. JS EVENTS LAB ==================== */}
                  {activityType === "jsEventLab" && (
                    <div className="space-y-3">
                      <p className="text-xs text-gray-300">
                        An event listener is attached to the Storm Orb on the right:
                      </p>
                      <pre className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-[11px] font-mono text-yellow-300">
                        {`orb.addEventListener('click', () => {\n  triggerLightning();\n});`}
                      </pre>
                      <div className="text-xs text-gray-400">
                        Click or hover over the orb on the stage to fire events!
                      </div>
                    </div>
                  )}

                  {/* ==================== 16. REACT COMPONENT LAB ==================== */}
                  {activityType === "reactComponentLab" && (
                    <div className="space-y-3">
                      <label className="text-xs text-gray-300 font-medium block mb-1">Select React Component:</label>
                      <div className="grid grid-cols-3 gap-2">
                        {["HeroCard", "CastleGate", "ThroneBadge"].map((c) => (
                          <button
                            key={c}
                            onClick={() => { setActiveComponent(c); markGoalAchieved(); }}
                            className={`py-1.5 px-2 rounded-xl border text-[11px] font-mono cursor-pointer ${activeComponent === c ? "border-blue-400 bg-blue-500/20 text-blue-200 font-bold" : "border-white/10 bg-black/30 text-gray-400"}`}
                          >
                            &lt;{c} /&gt;
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ==================== 17. REACT PROPS LAB ==================== */}
                  {activityType === "reactPropsLab" && (
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs text-gray-300 font-medium block mb-1">Pass 'title' prop:</label>
                        <input
                          type="text"
                          value={propTitle}
                          onChange={(e) => { setPropTitle(e.target.value); markGoalAchieved(); }}
                          className="w-full px-3 py-1.5 rounded-lg bg-black/40 border border-white/15 text-white text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-300 font-medium block mb-1">Pass 'role' prop:</label>
                        <input
                          type="text"
                          value={propRole}
                          onChange={(e) => { setPropRole(e.target.value); markGoalAchieved(); }}
                          className="w-full px-3 py-1.5 rounded-lg bg-black/40 border border-white/15 text-white text-xs font-mono"
                        />
                      </div>
                    </div>
                  )}

                  {/* ==================== 18. REACT STATE LAB ==================== */}
                  {activityType === "reactStateLab" && (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-mono text-blue-300">const [count, setCount] = useState({reactCount});</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => { setReactCount(reactCount + 1); markGoalAchieved(); }}
                          className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs cursor-pointer shadow-md"
                        >
                          + Increment State (setCount)
                        </button>
                        <button
                          onClick={() => setReactCount(0)}
                          className="px-3 py-2 rounded-xl bg-white/10 text-gray-300 text-xs cursor-pointer"
                        >
                          Reset
                        </button>
                      </div>
                    </div>
                  )}

                  {/* ==================== 19. REACT HOOKS LAB ==================== */}
                  {activityType === "reactHooksLab" && (
                    <div className="space-y-3">
                      <p className="text-xs text-gray-300">
                        useEffect synchronizes component lifecycle with outside world:
                      </p>
                      <button
                        onClick={() => { setHookActive(!hookActive); markGoalAchieved(); }}
                        className={`w-full py-2 rounded-xl border text-xs font-mono cursor-pointer ${hookActive ? "border-blue-400 bg-blue-500/20 text-blue-200 font-bold" : "border-white/10 bg-black/30 text-gray-400"}`}
                      >
                        Hook Status: {hookActive ? "Running [Active]" : "Unmounted [Cleanup]"}
                      </button>
                    </div>
                  )}

                  {/* ==================== 20. REACT ROUTER LAB ==================== */}
                  {activityType === "reactRouterLab" && (
                    <div className="space-y-2">
                      <label className="text-xs text-gray-300 font-medium block mb-1">Single-Page Navigation (&lt;Link to="..."&gt;):</label>
                      {["/throne", "/armory", "/library"].map((r) => (
                        <button
                          key={r}
                          onClick={() => { setCurrentRoute(r); markGoalAchieved(); }}
                          className={`w-full py-2 px-3 rounded-xl border text-xs font-mono text-left cursor-pointer ${currentRoute === r ? "border-blue-400 bg-blue-500/20 text-blue-200 font-bold" : "border-white/10 bg-black/30 text-gray-400"}`}
                        >
                          &lt;Link to="{r}"&gt;
                        </button>
                      ))}
                    </div>
                  )}

                  {/* ==================== 21. VOLCANO MINI PROJECT LAB ==================== */}
                  {activityType === "volcanoMiniProjectLab" && (
                    <div className="space-y-3">
                      <label className="text-xs text-gray-300 font-medium block mb-1">Volcano Forge Theme:</label>
                      <div className="grid grid-cols-2 gap-2">
                        {["Magma", "Obsidian"].map((t) => (
                          <button
                            key={t}
                            onClick={() => { setVolcanoTheme(t); markGoalAchieved(); }}
                            className={`py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${volcanoTheme === t ? "border-orange-500 bg-orange-500/20 text-orange-200" : "border-white/10 bg-black/30 text-gray-400"}`}
                          >
                            {t} Theme
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ==================== 21.5. VOLCANO PORTFOLIO LAB ==================== */}
                  {activityType === "volcanoPortfolioLab" && (
                    <div className="space-y-3">
                      <label className="text-xs text-gray-300 font-medium block mb-1">Portfolio Layout Style:</label>
                      <div className="grid grid-cols-2 gap-2">
                        {["Mastery Grid", "Volcanic Hero"].map((s) => (
                          <button
                            key={s}
                            onClick={() => { setVolcanoTheme(s); markGoalAchieved(); }}
                            className={`py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${volcanoTheme === s ? "border-orange-500 bg-orange-500/20 text-orange-200" : "border-white/10 bg-black/30 text-gray-400"}`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ==================== 22. VOLCANO DEBUG LAB ==================== */}
                  {activityType === "volcanoDebugLab" && (
                    <div className="space-y-3">
                      <p className="text-xs text-gray-300">Bug detected in volcanic core: <code className="text-red-400">conosle.log(overlord)</code></p>
                      <button
                        onClick={() => { setVolcanoBugFixed(true); markGoalAchieved(); }}
                        className={`w-full py-2.5 rounded-xl border font-bold text-xs cursor-pointer ${volcanoBugFixed ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" : "bg-red-500/20 border-red-500 text-red-200 hover:bg-red-500/30"}`}
                      >
                        {volcanoBugFixed ? "✓ Bug Fixed: console.log()" : "🛠️ Fix Typo in DevTools"}
                      </button>
                    </div>
                  )}

                  {/* ==================== 23. VOLCANO DEPLOY LAB ==================== */}
                  {activityType === "volcanoDeployLab" && (
                    <div className="space-y-3">
                      <p className="text-xs text-gray-300">Execute production build pipeline:</p>
                      <button
                        onClick={() => { setVolcanoDeployed(true); markGoalAchieved(); }}
                        className={`w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider cursor-pointer shadow-lg ${volcanoDeployed ? "bg-emerald-500 text-black font-extrabold" : "bg-orange-500 hover:bg-orange-400 text-black"}`}
                      >
                        {volcanoDeployed ? "🚀 Deployed to Production Edge!" : "⚡ Run 'vite build' & Deploy"}
                      </button>
                    </div>
                  )}

                  {/* ==================== 24. VOLCANO BOSS LAB ==================== */}
                  {activityType === "volcanoBossLab" && (
                    <div className="space-y-2">
                      <label className="text-xs text-gray-300 font-medium block mb-1">Overlord Boss Battle Commands:</label>
                      <button
                        onClick={() => {
                          const nextHp = Math.max(0, bossHealth - 35);
                          setBossHealth(nextHp);
                          if (nextHp === 0) markGoalAchieved();
                          try { gameAudio.playCorrect(); } catch {}
                        }}
                        className="w-full py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-wider cursor-pointer shadow-lg"
                      >
                        💥 Integrated Web Attack (HTML+CSS+JS)
                      </button>
                    </div>
                  )}
                </div>

                {/* Live Code Synchronizer Footer */}
                <div className="mt-4 pt-3 border-t border-white/10">
                  <div className="flex items-center justify-between text-[11px] text-gray-400 font-mono mb-1">
                    <span>DOM / Script Inspector:</span>
                    <span className="text-emerald-400">Active</span>
                  </div>
                  <pre className="p-2.5 rounded-xl bg-black/60 border border-white/5 text-[11px] font-mono text-gray-300 overflow-x-auto leading-relaxed">
                    {activityType === "colorLab" && `.river-shrine {\n  color: ${selectedColor};\n  background: ${bgShade};\n}`}
                    {activityType === "typographyLab" && `.tablet {\n  font-family: ${fontFamily};\n  font-size: ${fontSize}px;\n}`}
                    {activityType === "boxModelLab" && `.box {\n  padding: ${paddingVal}px;\n  margin: ${marginVal}px;\n}`}
                    {activityType === "flexboxLab" && `.fleet {\n  display: flex;\n  justify-content: ${justifyContent};\n}`}
                    {activityType === "gridLab" && `.watermill {\n  display: grid;\n  grid-template-columns: repeat(${gridCols}, 1fr);\n}`}
                    {activityType === "tagBuilderLab" && `<${htmlTag}>${htmlContent}</${htmlTag}>`}
                    {activityType === "listBuilderLab" && `<${listType}>\n${listItems.map(i => `  <li>${i}</li>`).join('\n')}\n</${listType}>`}
                    {activityType === "mediaLinkLab" && `<img src="${selectedImg}" alt="${imgAlt}">\n<a href="${linkHref}">Jump</a>`}
                    {activityType === "formBuilderLab" && `<form>\n  <input type="text" value="${formName}">\n  <button type="submit">Send</button>\n</form>`}
                    {activityType === "semanticBuilderLab" && `<header>...</header>\n<main>...</main>\n<footer>...</footer>`}
                    {activityType === "jsVariablesLab" && `let mana = ${jsMana};\nconst hero = "${heroName}";\nconst shield = ${isShieldActive};`}
                    {activityType === "jsConditionLab" && `if (${keysCount} >= 3) {\n  status = "GATE UNLOCKED";\n}`}
                    {activityType === "jsFunctionLab" && `function castSpell(name, power) {\n  return power * 45;\n}`}
                    {activityType === "jsDomLab" && `const el = document.querySelector('#statue');\nel.textContent = "${statueAwakened ? 'AWAKENED!' : 'Dormant'}";`}
                    {activityType === "jsEventLab" && `Event: '${lastEvent}' | Count: ${eventCount}`}
                    {activityType === "reactComponentLab" && `function ${activeComponent}() {\n  return <div className="castle-card">Royal Realm</div>;\n}`}
                    {activityType === "reactPropsLab" && `<HeroCard\n  title="${propTitle}"\n  role="${propRole}"\n/>`}
                    {activityType === "reactStateLab" && `const [count, setCount] = useState(${reactCount});\n// Virtual DOM diffed & re-rendered!`}
                    {activityType === "reactHooksLab" && `useEffect(() => {\n  console.log("Mounted / Synced");\n  return () => console.log("Cleaned up");\n}, []);`}
                    {activityType === "reactRouterLab" && `<Routes>\n  <Route path="${currentRoute}" element={<RoomView />} />\n</Routes>`}
                    {activityType === "volcanoMiniProjectLab" && `<div className="volcano-${volcanoTheme.toLowerCase()}">\n  <h1>Integrated Forge</h1>\n</div>`}
                    {activityType === "volcanoPortfolioLab" && `<section id="portfolio" className="${volcanoTheme}">\n  <h2>Web Developer Showcase</h2>\n</section>`}
                    {activityType === "volcanoDebugLab" && `console.log("Volcano Overlord status: ACTIVE");`}
                    {activityType === "volcanoDeployLab" && `vite build\n=> Generated dist/ [production ready]`}
                    {activityType === "volcanoBossLab" && `if (bossHealth <= 0) {\n  unlockGrandMastery();\n}`}
                  </pre>
                </div>
              </div>

              {/* RIGHT: Live Visual Stage (7 cols) */}
              <div className="lg:col-span-7 rounded-2xl border border-white/10 p-6 flex flex-col justify-between relative overflow-hidden bg-[#071320] shadow-2xl">
                <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#facc15_1px,transparent_1px)] [background-size:16px_16px]" />

                {/* Stage Header */}
                <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-bold text-gray-300 font-cinzel">WebQuest Visual Game Stage</span>
                  </div>
                  <span className="text-[11px] text-amber-400 bg-amber-950/60 px-2.5 py-0.5 rounded-full border border-amber-500/30 font-mono">
                    Live Reactive Canvas
                  </span>
                </div>

                {/* STAGE CANVAS */}
                <div className="relative z-10 my-auto py-4 flex items-center justify-center min-h-[220px]">
                  {/* CSS: Color Lab */}
                  {activityType === "colorLab" && (
                    <motion.div animate={{ scale: [0.99, 1, 0.99] }} transition={{ duration: 4, repeat: Infinity }} className="w-full max-w-sm p-6 rounded-2xl border border-white/10 text-center shadow-xl" style={{ backgroundColor: bgShade }}>
                      <div className="text-4xl mb-3">🌊</div>
                      <h2 className="text-2xl font-cinzel font-bold mb-2 transition-colors duration-300" style={{ color: selectedColor }}>River Shrine</h2>
                      <p className="text-sm transition-colors duration-300" style={{ color: selectedColor, opacity: 0.9 }}>"Style washes over static stone."</p>
                    </motion.div>
                  )}

                  {/* CSS: Typography Lab */}
                  {activityType === "typographyLab" && (
                    <div className="w-full max-w-md p-6 rounded-2xl bg-[#0b1c2d] border border-cyan-500/20 text-center shadow-xl">
                      <h2 className="text-white font-bold mb-2 transition-all duration-300" style={{ fontFamily, fontSize: `${fontSize}px`, textTransform: isUppercase ? "uppercase" : "none" }}>Cascading Glyphs</h2>
                      <p className="text-gray-300 text-xs" style={{ fontFamily }}>The ancient tablet reflects your typographic power.</p>
                    </div>
                  )}

                  {/* CSS: Box Model Lab */}
                  {activityType === "boxModelLab" && (
                    <div className="border-2 border-dashed border-amber-500/70 p-3 rounded-2xl bg-amber-500/10 text-center transition-all duration-300" style={{ margin: `${marginVal}px` }}>
                      <span className="text-[10px] uppercase font-bold text-amber-300 block mb-1">Margin: {marginVal}px</span>
                      <div className="border-2 border-cyan-400 rounded-xl bg-cyan-500/15 p-4 text-center transition-all duration-300" style={{ padding: `${paddingVal}px` }}>
                        <span className="text-[10px] uppercase font-bold text-emerald-300 block mb-1">Padding: {paddingVal}px</span>
                        <div className="bg-[#0f2742] border border-white/20 p-3 rounded-lg text-xs font-bold text-white">📦 Content Box</div>
                      </div>
                    </div>
                  )}

                  {/* CSS: Flexbox Lab */}
                  {activityType === "flexboxLab" && (
                    <div className="w-full h-44 rounded-2xl bg-[#092238] border border-cyan-500/30 p-4 flex flex-col justify-between">
                      <span className="text-[10px] text-cyan-300 uppercase font-mono">River Confluence Harbor</span>
                      <div className="w-full border-2 border-dashed border-cyan-400/40 rounded-xl p-3 flex" style={{ justifyContent, alignItems, gap: `${flexGap}px` }}>
                        {[{ emoji: "🛶", name: "Raft" }, { emoji: "⛵", name: "Skiff" }, { emoji: "🛥️", name: "Flagship" }].map((b) => (
                          <div key={b.name} className="flex flex-col items-center bg-[#0e2d4d] border border-cyan-400/50 p-2 rounded-xl">
                            <span className="text-2xl">{b.emoji}</span>
                            <span className="text-[9px] font-bold text-white">{b.name}</span>
                          </div>
                        ))}
                      </div>
                      <span className="text-[10px] text-cyan-300 uppercase font-mono text-right">Flow ➡️</span>
                    </div>
                  )}

                  {/* CSS: Grid Lab */}
                  {activityType === "gridLab" && (
                    <div className="w-full p-4 rounded-2xl bg-[#081b2e] border border-cyan-500/20" style={{ display: "grid", gridTemplateColumns: `repeat(${gridCols}, 1fr)`, gap: `${gridGap}px` }}>
                      {[1, 2, 3].map((cell) => (
                        <div key={cell} className="bg-[#0f2e4e] border border-cyan-400/40 rounded-xl p-4 text-center">
                          <span className="text-2xl">⚙️</span>
                          <span className="text-xs font-bold text-white block mt-1 font-cinzel">Watermill #{cell}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* HTML: Tag Builder Lab */}
                  {activityType === "tagBuilderLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#0a1a12] border border-emerald-500/30 text-center shadow-xl">
                      <span className="text-xs text-emerald-400 font-mono block mb-2">Rendered &lt;{htmlTag}&gt; element:</span>
                      {htmlTag === "h1" && <h1 className="text-2xl font-cinzel text-white font-bold">{htmlContent}</h1>}
                      {htmlTag === "p" && <p className="text-sm text-gray-200 leading-relaxed">{htmlContent}</p>}
                      {htmlTag === "button" && <button className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs">{htmlContent}</button>}
                    </div>
                  )}

                  {/* HTML: List Builder Lab */}
                  {activityType === "listBuilderLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#0a1a12] border border-emerald-500/30 shadow-xl">
                      <span className="text-xs text-emerald-400 font-mono block mb-3 font-bold">Adventurer's Backpack:</span>
                      {listType === "ul" ? (
                        <ul className="list-disc list-inside space-y-1.5 text-sm text-gray-200">
                          {listItems.map((item, idx) => <li key={idx}>{item}</li>)}
                        </ul>
                      ) : (
                        <ol className="list-decimal list-inside space-y-1.5 text-sm text-gray-200">
                          {listItems.map((item, idx) => <li key={idx}>{item}</li>)}
                        </ol>
                      )}
                    </div>
                  )}

                  {/* HTML: Media & Link Lab */}
                  {activityType === "mediaLinkLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#0a1a12] border border-emerald-500/30 text-center shadow-xl">
                      <div className="text-6xl mb-3">{selectedImg}</div>
                      <p className="text-xs text-emerald-300 font-mono mb-4">alt="{imgAlt}"</p>
                      <button
                        onClick={() => { setLinkClicked(true); markGoalAchieved(); }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs cursor-pointer shadow-md"
                      >
                        Visit Hyperlink: {linkHref} ↗
                      </button>
                      {linkClicked && <p className="text-xs text-emerald-400 mt-2 font-bold">Portal Traversed! ✨</p>}
                    </div>
                  )}

                  {/* HTML: Form Builder Lab */}
                  {activityType === "formBuilderLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#0a1a12] border border-emerald-500/30 text-center shadow-xl">
                      <h3 className="text-sm font-bold text-white mb-3">Messenger's Dispatch Scroll</h3>
                      <p className="text-xs text-gray-300 mb-2">Explorer: {formName || "Anonymous Adventurer"}</p>
                      <p className="text-xs text-emerald-400 mb-4">{formPledge ? "Pledge Signed ✓" : "Unsigned"}</p>
                      <button
                        onClick={() => { setFormSubmitted(true); markGoalAchieved(); }}
                        className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs cursor-pointer shadow-lg"
                      >
                        Dispatch Form Message
                      </button>
                      {formSubmitted && <p className="text-xs text-amber-300 mt-2 font-bold">Message Delivered to Elder Oak! 🕊️</p>}
                    </div>
                  )}

                  {/* HTML: Semantic Builder Lab */}
                  {activityType === "semanticBuilderLab" && (
                    <div className="w-full max-w-sm space-y-2">
                      {semanticParts.header && <div className="p-2.5 rounded-xl bg-emerald-900/40 border border-emerald-500/40 text-center text-xs font-mono text-emerald-200">&lt;header&gt; Temple Entrance & Banner &lt;/header&gt;</div>}
                      {semanticParts.main && <div className="p-5 rounded-xl bg-[#0c2217] border border-emerald-500/40 text-center text-xs font-mono text-white">&lt;main&gt; Sanctum of Core Knowledge &lt;/main&gt;</div>}
                      {semanticParts.footer && <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-center text-xs font-mono text-emerald-300">&lt;footer&gt; Base Foundations & Copyright &lt;/footer&gt;</div>}
                    </div>
                  )}

                  {/* JS: Variables Lab */}
                  {activityType === "jsVariablesLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#1c1806] border border-yellow-500/30 text-center shadow-xl">
                      <div className="text-4xl mb-3">⚡</div>
                      <h3 className="text-xl font-cinzel font-bold text-yellow-300">{heroName}</h3>
                      <div className="w-full bg-black/50 h-3 rounded-full mt-3 overflow-hidden border border-white/10">
                        <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-300" style={{ width: `${jsMana}%` }} />
                      </div>
                      <span className="text-xs font-mono text-yellow-200 mt-1 block">Mana Reserve: {jsMana} / 100</span>
                      {isShieldActive && <span className="inline-block mt-3 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400 text-xs font-bold">Arcane Shield Active 🛡️</span>}
                    </div>
                  )}

                  {/* JS: Conditions Lab */}
                  {activityType === "jsConditionLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#1c1806] border border-yellow-500/30 text-center shadow-xl">
                      <div className="text-5xl mb-3">{keysCount >= 3 ? "🔓" : "🔒"}</div>
                      <h3 className={`text-lg font-cinzel font-bold ${keysCount >= 3 ? "text-emerald-400" : "text-red-400"}`}>
                        {keysCount >= 3 ? "MOUNTAIN GATE OPEN" : "BARRIER SEALED"}
                      </h3>
                      <p className="text-xs text-gray-300 mt-2">
                        {keysCount >= 3 ? "Keys criteria met! Path unlocked." : `Requires 3 keys to open. (${keysCount}/3 found)`}
                      </p>
                    </div>
                  )}

                  {/* JS: Functions Lab */}
                  {activityType === "jsFunctionLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#1c1806] border border-yellow-500/30 text-center shadow-xl">
                      <div className="text-4xl mb-2">🪄</div>
                      <h3 className="text-sm font-bold text-yellow-300 font-cinzel uppercase tracking-wider">Spell Matrix Console</h3>
                      <div className="mt-3 space-y-1.5 text-left font-mono text-xs text-gray-300 bg-black/40 p-3 rounded-xl border border-white/10">
                        {spellLog.length === 0 ? <p className="text-gray-500">Awaiting castSpell() call...</p> : spellLog.map((log, i) => <p key={i} className="text-yellow-400">{log}</p>)}
                      </div>
                    </div>
                  )}

                  {/* JS: DOM Lab */}
                  {activityType === "jsDomLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#1c1806] border border-yellow-500/30 text-center shadow-xl">
                      <motion.div animate={statueAwakened ? { scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] } : {}} className="text-5xl mb-3">
                        {statueAwakened ? "🧙‍♂️" : "🗿"}
                      </motion.div>
                      <h3 className="text-xl font-cinzel font-bold transition-colors duration-300" style={{ color: statueColor }}>
                        {statueAwakened ? "Thunder Archmage" : "Dormant Stone Statue"}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">id="statue"</p>
                    </div>
                  )}

                  {/* JS: Events Lab */}
                  {activityType === "jsEventLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#1c1806] border border-yellow-500/30 text-center shadow-xl">
                      <motion.button
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                          setEventCount(eventCount + 1);
                          setLastEvent("click");
                          markGoalAchieved();
                          try { gameAudio.playCorrect(); } catch {}
                        }}
                        onMouseEnter={() => {
                          setEventCount(eventCount + 1);
                          setLastEvent("mouseenter");
                        }}
                        className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 border-4 border-yellow-300 flex items-center justify-center text-4xl shadow-[0_0_40px_rgba(250,204,21,0.5)] cursor-pointer"
                      >
                        ⚡
                      </motion.button>
                      <p className="text-xs font-mono text-yellow-300 mt-4">Last Event: '{lastEvent}'</p>
                      <p className="text-xs font-bold text-white mt-1">Total Signals Heard: {eventCount}</p>
                    </div>
                  )}

                  {/* React: Component Lab */}
                  {activityType === "reactComponentLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#09172c] border border-blue-500/30 text-center shadow-xl">
                      <div className="text-4xl mb-3">⚛️</div>
                      <h3 className="text-xl font-cinzel font-bold text-blue-300">&lt;{activeComponent} /&gt;</h3>
                      <p className="text-xs text-gray-300 mt-2">Reusable JSX Component rendered into React Virtual DOM.</p>
                    </div>
                  )}

                  {/* React: Props Lab */}
                  {activityType === "reactPropsLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#09172c] border border-blue-500/30 text-center shadow-xl">
                      <div className="text-4xl mb-2">🛡️</div>
                      <h3 className="text-xl font-cinzel font-bold text-blue-300">{propTitle}</h3>
                      <p className="text-xs text-cyan-300 font-mono mt-1">Role: {propRole}</p>
                      <span className="inline-block mt-3 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-[11px] font-bold">Props Received</span>
                    </div>
                  )}

                  {/* React: State Lab */}
                  {activityType === "reactStateLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#09172c] border border-blue-500/30 text-center shadow-xl">
                      <div className="text-5xl font-mono font-bold text-blue-400 mb-2">{reactCount}</div>
                      <p className="text-xs text-gray-300">Reactive State Counter: UI re-renders on every setCount()!</p>
                    </div>
                  )}

                  {/* React: Hooks Lab */}
                  {activityType === "reactHooksLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#09172c] border border-blue-500/30 text-center shadow-xl">
                      <div className="text-4xl mb-2">⏳</div>
                      <h3 className="text-sm font-bold text-blue-300 font-mono">useEffect Lifecycle Observer</h3>
                      <p className="text-xs text-emerald-400 mt-2 font-bold">{hookActive ? "Running side-effect cycle..." : "Cleanup function ran!"}</p>
                    </div>
                  )}

                  {/* React: Router Lab */}
                  {activityType === "reactRouterLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#09172c] border border-blue-500/30 text-center shadow-xl">
                      <div className="text-4xl mb-2">{currentRoute === "/throne" ? "👑" : currentRoute === "/armory" ? "⚔️" : "📚"}</div>
                      <h3 className="text-lg font-cinzel font-bold text-blue-300">
                        {currentRoute === "/throne" ? "The Royal Throne Room" : currentRoute === "/armory" ? "Castle Armory" : "Ancient Archives"}
                      </h3>
                      <p className="text-xs text-gray-400 font-mono mt-1">URL: {currentRoute} (Zero Page Reload!)</p>
                    </div>
                  )}

                  {/* Volcano: Mini Project Lab */}
                  {activityType === "volcanoMiniProjectLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#230d06] border border-orange-500/30 text-center shadow-xl">
                      <div className="text-4xl mb-2">🌋</div>
                      <h3 className="text-lg font-cinzel font-bold text-orange-400">Integrated Volcanic Project</h3>
                      <p className="text-xs text-gray-300 mt-1">Theme: {volcanoTheme} | HTML + CSS + JS in harmony</p>
                    </div>
                  )}

                  {/* Volcano: Portfolio Lab */}
                  {activityType === "volcanoPortfolioLab" && (
                    <div className="w-full max-w-sm p-5 rounded-2xl bg-[#230d06] border border-orange-500/30 text-center shadow-xl">
                      <div className="text-3xl mb-2">📜</div>
                      <h3 className="text-base font-cinzel font-bold text-orange-400">Developer Portfolio Scroll</h3>
                      <p className="text-[11px] text-gray-400 mb-2">Layout: {volcanoTheme}</p>
                      <div className="grid grid-cols-2 gap-2 text-left">
                        <div className="p-2 rounded-lg bg-black/40 border border-orange-500/20 text-[10px] text-gray-300">
                          <span className="font-bold text-orange-300 block">🌲 HTML Forest</span>
                          Semantic & Forms
                        </div>
                        <div className="p-2 rounded-lg bg-black/40 border border-orange-500/20 text-[10px] text-gray-300">
                          <span className="font-bold text-orange-300 block">💧 CSS River</span>
                          Flexbox & Grids
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Volcano: Debug Lab */}
                  {activityType === "volcanoDebugLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#230d06] border border-orange-500/30 text-center shadow-xl">
                      <div className="text-4xl mb-2">{volcanoBugFixed ? "✅" : "🐛"}</div>
                      <h3 className={`text-base font-mono font-bold ${volcanoBugFixed ? "text-emerald-400" : "text-red-400"}`}>
                        {volcanoBugFixed ? "Console Error Extinguished!" : "TypeError: conosle is not a function"}
                      </h3>
                    </div>
                  )}

                  {/* Volcano: Deploy Lab */}
                  {activityType === "volcanoDeployLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#230d06] border border-orange-500/30 text-center shadow-xl">
                      <div className="text-4xl mb-2">{volcanoDeployed ? "🌐" : "📦"}</div>
                      <h3 className="text-sm font-mono font-bold text-orange-300">
                        {volcanoDeployed ? "Live URL: https://webquest-realm.app" : "Production Bundle: Ready for deploy"}
                      </h3>
                    </div>
                  )}

                  {/* Volcano: Boss Lab */}
                  {activityType === "volcanoBossLab" && (
                    <div className="w-full max-w-sm p-6 rounded-2xl bg-[#230d06] border border-orange-500/30 text-center shadow-xl">
                      <div className="text-5xl mb-2">{bossHealth > 0 ? "👹" : "🏆"}</div>
                      <h3 className="text-lg font-cinzel font-bold text-orange-400">
                        {bossHealth > 0 ? "Volcano Overlord" : "OVERLORD DEFEATED!"}
                      </h3>
                      <div className="w-full bg-black/60 h-3 rounded-full mt-2 overflow-hidden border border-white/10">
                        <div className="h-full bg-gradient-to-r from-red-600 to-orange-400 transition-all duration-300" style={{ width: `${bossHealth}%` }} />
                      </div>
                      <span className="text-xs font-mono text-orange-200 mt-1 block">Boss Health: {bossHealth} / 100</span>
                    </div>
                  )}
                </div>

                {/* Stage Footer Status */}
                <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                  <span>Interactive Playground: Adjust controls to trigger changes</span>
                  {completed ? (
                    <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                      <Sparkles size={14} /> Objective Achieved! Continue to proceed
                    </span>
                  ) : (
                    <span className="text-amber-400">Interact with controls to achieve objective</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Footer Navigation */}
          <div className="flex-shrink-0 flex items-center justify-between px-8 py-4 border-t border-white/5 bg-black/30">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition text-sm cursor-pointer"
            >
              <ChevronLeft size={16} />
              Back
            </button>

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">
                Slide {currentSlide + 1} of {totalSlides}
              </span>
            </div>

            <button
              onClick={() => {
                if (!completed) markGoalAchieved();
                onNext();
              }}
              className={`flex items-center gap-2 px-7 py-2.5 rounded-xl font-bold transition text-sm cursor-pointer shadow-lg ${
                completed
                  ? "bg-amber-400 hover:bg-amber-300 text-black shadow-amber-500/30 scale-105"
                  : "bg-white/10 hover:bg-white/15 text-white"
              }`}
            >
              <span>Continue Quest</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
    </motion.div>
  );
}

export default ActivitySlide;
