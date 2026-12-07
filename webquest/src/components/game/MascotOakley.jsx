import { motion } from "framer-motion";

function MascotOakley({
  mood = "idle", // 'idle' | 'happy' | 'thinking' | 'worried' | 'celebrate'
  speech = "",
  size = "md", // 'sm' | 'md' | 'lg'
  name = "Elder Oak",
  title = "Forest Spirit",
}) {
  const isHappy = mood === "happy" || mood === "celebrate";
  const isThinking = mood === "thinking";
  const isWorried = mood === "worried";

  const sizeClasses = {
    sm: "w-16 h-16 text-3xl",
    md: "w-24 h-24 text-5xl",
    lg: "w-32 h-32 text-7xl",
  }[size] || "w-24 h-24 text-5xl";

  return (
    <div className="flex items-center gap-4 select-none">
      {/* Animated Character Avatar */}
      <motion.div
        animate={
          isHappy
            ? { y: [0, -10, 0], scale: [1, 1.1, 1] }
            : isWorried
            ? { x: [-3, 3, -3, 3, 0] }
            : { y: [0, -4, 0] }
        }
        transition={{
          repeat: Infinity,
          duration: isHappy ? 1.2 : 3,
          ease: "easeInOut",
        }}
        className="relative shrink-0"
      >
        {/* Glow Halo */}
        <div
          className={`absolute inset-0 rounded-full blur-xl transition-all duration-500 ${
            isHappy
              ? "bg-amber-400/40 scale-125"
              : isWorried
              ? "bg-red-500/30"
              : "bg-emerald-500/25 scale-110"
          }`}
        />

        {/* Character Face / Body SVG Canvas */}
        <div
          className={`
            relative
            ${sizeClasses}
            rounded-3xl
            bg-gradient-to-b
            from-[#1f4427]
            to-[#0a180e]
            border-2
            ${isHappy ? "border-amber-400 shadow-[0_0_25px_rgba(251,191,36,0.5)]" : "border-emerald-400/60 shadow-[0_0_20px_rgba(16,185,129,0.3)]"}
            flex
            flex-col
            items-center
            justify-center
          `}
        >
          {/* Animated SVG Face */}
          <svg viewBox="0 0 100 100" className="w-4/5 h-4/5">
            {/* Wooden Texture Grain */}
            <circle cx="50" cy="50" r="42" fill="#1b3d22" stroke="#22c55e" strokeWidth="2.5" />
            <path d="M 30 18 Q 50 8 70 18 Q 85 30 80 50 Q 75 75 50 85 Q 25 75 20 50 Z" fill="#14301a" opacity="0.6" />

            {/* Glowing Sprout Leaf on head */}
            <motion.path
              d="M 50 16 Q 40 4 52 2 Q 62 8 50 16"
              fill={isHappy ? "#facc15" : "#4ade80"}
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              style={{ originX: "50px", originY: "16px" }}
            />

            {/* Eyes */}
            {isHappy ? (
              // Happy Arc Eyes (^^)
              <g stroke="#fef08a" strokeWidth="4" strokeLinecap="round" fill="none">
                <path d="M 32 46 Q 38 38 44 46" />
                <path d="M 56 46 Q 62 38 68 46" />
              </g>
            ) : isWorried ? (
              // Worried Eyes
              <g fill="#f87171">
                <circle cx="38" cy="46" r="4.5" />
                <circle cx="62" cy="46" r="4.5" />
                <line x1="32" y1="36" x2="44" y2="40" stroke="#f87171" strokeWidth="3" strokeLinecap="round" />
                <line x1="68" y1="36" x2="56" y2="40" stroke="#f87171" strokeWidth="3" strokeLinecap="round" />
              </g>
            ) : isThinking ? (
              // Thinking Eyes (Looking up)
              <g fill="#a7f3d0">
                <circle cx="38" cy="42" r="4" />
                <circle cx="62" cy="42" r="4" />
                <circle cx="40" cy="40" r="1.5" fill="#ffffff" />
                <circle cx="64" cy="40" r="1.5" fill="#ffffff" />
              </g>
            ) : (
              // Default Eyes with blinking animation
              <motion.g
                animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                transition={{ repeat: Infinity, duration: 4.5, times: [0, 0.88, 0.92, 0.96, 1] }}
                style={{ originX: "50px", originY: "46px" }}
                fill="#86efac"
              >
                <circle cx="38" cy="46" r="5" />
                <circle cx="62" cy="46" r="5" />
                <circle cx="40" cy="44" r="2" fill="#ffffff" />
                <circle cx="64" cy="44" r="2" fill="#ffffff" />
              </motion.g>
            )}

            {/* Mouth */}
            {isHappy ? (
              <path d="M 38 62 Q 50 74 62 62" stroke="#fef08a" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            ) : isWorried ? (
              <path d="M 40 68 Q 50 60 60 68" stroke="#f87171" strokeWidth="3" strokeLinecap="round" fill="none" />
            ) : isThinking ? (
              <ellipse cx="50" cy="64" rx="4" ry="5" fill="#34d399" />
            ) : (
              <path d="M 42 64 Q 50 70 58 64" stroke="#86efac" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            )}

            {/* Rosy Cheeks */}
            <circle cx="28" cy="54" r="4" fill="#22c55e" opacity="0.4" />
            <circle cx="72" cy="54" r="4" fill="#22c55e" opacity="0.4" />
          </svg>
        </div>

        {/* Level badge */}
        <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-emerald-500 text-black text-[9px] font-black uppercase tracking-wider shadow">
          LV.1
        </span>
      </motion.div>

      {/* Optional Speech Bubble */}
      {speech && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: -10 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          className="relative max-w-sm rounded-2xl bg-[#142318] border border-emerald-500/30 p-3.5 shadow-xl text-left"
        >
          {/* Arrow pointing to mascot */}
          <div className="absolute top-1/2 -left-2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-r-[8px] border-r-[#142318]" />

          <p className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold mb-0.5">
            {name} • <span className="text-gray-400 font-normal">{title}</span>
          </p>
          <p className="text-xs text-emerald-100 font-medium leading-relaxed">
            "{speech}"
          </p>
        </motion.div>
      )}
    </div>
  );
}

export default MascotOakley;
