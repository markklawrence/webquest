import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import htmlLogo from "../assets/icons/html.png";
import cssLogo from "../assets/icons/css.png";
import jsLogo from "../assets/icons/javascript.png";
import reactLogo from "../assets/icons/react.png";
import volcanoLogo from "../assets/icons/volcano.png";

function KingdomNode({
  id,
  name,
  unlocked,
  top,
  left,
}) {
  const navigate = useNavigate();
  const logos = {
    html: htmlLogo,
    css: cssLogo,
    javascript: jsLogo,
    react: reactLogo,
    volcano: volcanoLogo,
  };

  const nodeStyles = {
    html: "bg-emerald-500/25 border-emerald-400 shadow-[0_0_35px_rgba(16,185,129,0.8)]",
    css: "bg-cyan-500/25 border-cyan-400 shadow-[0_0_35px_rgba(6,182,212,0.8)]",
    javascript: "bg-yellow-500/25 border-yellow-400 shadow-[0_0_35px_rgba(234,179,8,0.8)]",
    react: "bg-blue-500/25 border-blue-400 shadow-[0_0_35px_rgba(59,130,246,0.8)]",
    volcano: "bg-orange-500/25 border-orange-400 shadow-[0_0_35px_rgba(234,88,12,0.8)]",
  };

  const activeStyle = nodeStyles[id] || "bg-emerald-500/25 border-emerald-300 shadow-[0_0_35px_rgba(16,185,129,0.8)]";

  return (
    <motion.div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{
        top,
        left,
      }}
      whileHover={{
        scale: unlocked ? 1.12 : 1.05,
      }}
    >
      {/* Kingdom Circle */}
      <button
        onClick={() => {
          navigate(`/kingdom/${id}`);
        }}
        className={`
          relative
          w-20
          h-20
          rounded-full
          border-4
          transition-all
          duration-300
          flex
          items-center
          justify-center
          cursor-pointer

          ${
            unlocked
              ? activeStyle
              : "bg-[#1b1b1b] border-gray-600"
          }
        `}
      >
        <>
  {/* Logo */}
  <img
    src={logos[id]}
    alt={name}
    draggable={false}
    className="
      w-20
      h-20
      object-contain
      select-none
      pointer-events-none
    "
  />

  {/* Locked Overlay */}
  {!unlocked && (
    <>
      {/* Dark vignette */}
            <div
        className="
            absolute
            inset-0
            rounded-full
            bg-black/20
        "
        />

      {/* Lock */}
            <Lock
        size={22}
        strokeWidth={2}
        className="
            absolute
            text-white/90
            drop-shadow-md
        "
        />
    </>
  )}
</>

      </button>

      {/* Kingdom Name */}
      <p
        className={`
          mt-3
          text-center
          font-cinzel
          font-bold
          text-sm
          whitespace-nowrap

          ${
            unlocked
              ? "text-white"
              : "text-gray-400"
          }
        `}
      >
        {name}
      </p>
    </motion.div>
  );
}

export default KingdomNode;