import { motion } from "framer-motion";

function KingdomMarker({
  name,
  color,
  top,
  left,
  onClick,
}) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.4 }}

      whileHover={{
        scale: 1.12,
        y: -8,
      }}

      onClick={onClick}

      className="
      absolute
      cursor-pointer
      group
      "
      style={{
        top,
        left,
      }}
    >
      {/* Glow */}

      <div
        className="
        absolute
        inset-0
        rounded-full
        blur-xl
        opacity-0
        group-hover:opacity-100
        transition
        duration-300
        "
        style={{
          background: color,
        }}
      />

      {/* Marker */}

      <motion.div
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
        }}

        className="
        relative

        w-7
        h-7

        rounded-full

        border-4
        border-white

        shadow-2xl
        "
        style={{
          background: color,
        }}
      />

      {/* Name */}

      <div
        className="
        absolute

        left-1/2
        -translate-x-1/2

        top-10

        whitespace-nowrap

        opacity-0
        group-hover:opacity-100

        transition

        bg-black/80

        backdrop-blur

        px-4
        py-2

        rounded-xl

        text-white
        text-sm
        font-semibold
        "
      >
        {name}
      </div>

    </motion.div>
  );
}

export default KingdomMarker;