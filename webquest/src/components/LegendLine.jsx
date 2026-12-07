import { motion } from "framer-motion";

function LegendLine({
  children,
  delay = 0,
  title = false,
  final = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{
        duration: 0.8,
        delay,
        ease: "easeOut",
      }}
      className="text-center"
    >
      <div
        className={`
          ${
            final
              ? `
                font-cinzel
                text-4xl
                md:text-5xl
                font-black
                text-[#7B1E00]
                tracking-wide
                leading-tight
                drop-shadow-[0_2px_2px_rgba(255,255,255,0.2)]
              `
              : title
              ? `
                font-cinzel
                text-3xl
                md:text-4xl
                font-bold
                text-[#7A3E00]
                tracking-wide
              `
              : `
                text-xl
                md:text-2xl
                font-medium
                text-[#3B2415]
                leading-relaxed
              `
          }
        `}
      >
        {children}
      </div>
    </motion.div>
  );
}

export default LegendLine;