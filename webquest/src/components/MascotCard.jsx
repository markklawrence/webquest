import { motion } from "framer-motion";

// Kingdom mentor mascots with their lore
const MENTORS = {
  "Elder Oak": {
    emoji: "🌳",
    title: "Guardian of HTML Forest",
    color: "emerald",
    gradient: "from-[#0d2010] to-[#091208]",
    glow: "rgba(16,185,129,0.25)",
    ring: "border-emerald-400/50",
    textColor: "text-emerald-300",
    subtitleColor: "text-emerald-500/70",
    quote: "Every great webpage begins with a single tag.",
  },
  "River Sage": {
    emoji: "💧",
    title: "Master of CSS River",
    color: "cyan",
    gradient: "from-[#0a1e2a] to-[#050e15]",
    glow: "rgba(6,182,212,0.25)",
    ring: "border-cyan-400/50",
    textColor: "text-cyan-300",
    subtitleColor: "text-cyan-500/70",
    quote: "Style flows like water — find your current.",
  },
  "Thunder Peak": {
    emoji: "⚡",
    title: "Lord of JS Mountains",
    color: "yellow",
    gradient: "from-[#1f1a05] to-[#100d02]",
    glow: "rgba(234,179,8,0.25)",
    ring: "border-yellow-400/50",
    textColor: "text-yellow-300",
    subtitleColor: "text-yellow-500/70",
    quote: "Logic is the mountain; conquer it step by step.",
  },
  "Reactor Rex": {
    emoji: "⚛️",
    title: "Architect of React Castle",
    color: "blue",
    gradient: "from-[#071528] to-[#040b17]",
    glow: "rgba(59,130,246,0.25)",
    ring: "border-blue-400/50",
    textColor: "text-blue-300",
    subtitleColor: "text-blue-500/70",
    quote: "Components are bricks; build your castle.",
  },
  "Volcano Lord": {
    emoji: "🌋",
    title: "Master of the Macro Volcano",
    color: "orange",
    gradient: "from-[#1f0a03] to-[#100502]",
    glow: "rgba(234,88,12,0.25)",
    ring: "border-orange-400/50",
    textColor: "text-orange-300",
    subtitleColor: "text-orange-500/70",
    quote: "True mastery is forged in challenge's fire.",
  },
};

// Float animation variants
const floatVariants = {
  animate: {
    y: [0, -10, 0],
    rotate: [0, 1, -1, 0],
    transition: { repeat: Infinity, duration: 4, ease: "easeInOut" },
  },
};

const glowVariants = {
  animate: {
    opacity: [0.4, 0.8, 0.4],
    scale: [1, 1.05, 1],
    transition: { repeat: Infinity, duration: 3, ease: "easeInOut" },
  },
};

function MascotCard({ mentorName, image, compact = false }) {
  const mentor = MENTORS[mentorName] || MENTORS["Elder Oak"];
  const size = compact ? "w-16 h-16 text-3xl" : "w-28 h-28 text-6xl";

  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-3xl p-6 bg-gradient-to-b ${mentor.gradient} border ${mentor.ring} overflow-hidden`}
      style={{ boxShadow: `0 0 40px ${mentor.glow}` }}
    >
      {/* Ambient glow */}
      <motion.div
        variants={glowVariants}
        animate="animate"
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 50%, ${mentor.glow} 0%, transparent 70%)` }}
      />

      {/* Mentor avatar */}
      <motion.div
        variants={floatVariants}
        animate="animate"
        className={`relative ${size} rounded-full border-2 ${mentor.ring} bg-black/40 flex items-center justify-center shadow-2xl`}
        style={{ boxShadow: `0 0 30px ${mentor.glow}` }}
      >
        {image ? (
          <img src={image} alt={mentorName} className="w-full h-full object-cover rounded-full" />
        ) : (
          <span className={compact ? "text-3xl" : "text-5xl"} role="img" aria-label={mentorName}>
            {mentor.emoji}
          </span>
        )}
      </motion.div>

      {!compact && (
        <>
          <h3 className={`mt-4 font-cinzel text-xl font-bold ${mentor.textColor} text-center`}>
            {mentorName}
          </h3>
          <p className={`mt-1 text-xs uppercase tracking-widest font-semibold ${mentor.subtitleColor} text-center`}>
            {mentor.title}
          </p>
          <div className={`mt-4 w-12 h-0.5 bg-gradient-to-r from-transparent via-current to-transparent ${mentor.textColor} opacity-40`} />
          <p className={`mt-3 text-xs text-center italic ${mentor.textColor} opacity-60 max-w-[180px] leading-relaxed`}>
            "{mentor.quote}"
          </p>
        </>
      )}
    </div>
  );
}

export { MENTORS };
export default MascotCard;
