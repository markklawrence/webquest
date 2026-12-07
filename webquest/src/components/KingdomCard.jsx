import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star } from "lucide-react";

function KingdomCard({ kingdom, onClose }) {
  const navigate = useNavigate();
  if (!kingdom) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        transition={{ duration: 0.2 }}
        className="
          fixed
          inset-0
          z-[60]
          flex
          items-center
          justify-center
          pointer-events-none
        "
      >
        {/* Background Glow */}
        <div
          className="absolute inset-0 bg-black/65 backdrop-blur-sm pointer-events-auto"
          onClick={onClose}
        />

        {/* CARD */}
        <div
          className="
            relative
            pointer-events-auto
            z-10

            w-[360px]
            max-w-[92vw]

            rounded-2xl

            border
            border-amber-400/25

            bg-[#111111]

            shadow-[0_0_45px_rgba(0,0,0,.65)]

            overflow-hidden
          "
        >
          {/* Glow */}
          <div
            className="absolute inset-0 opacity-15"
            style={{
              background: `radial-gradient(circle at top, ${kingdom.color}, transparent 75%)`,
            }}
          />

          <div className="relative p-7">
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-gray-400 hover:text-white transition"
            >
              <X size={18} />
            </button>

            <img
              src={kingdom.logo}
              alt={kingdom.name}
              className="w-16 h-16 object-contain mb-4"
              draggable={false}
            />

            <h2 className="font-cinzel text-3xl text-white">
              {kingdom.name}
            </h2>

            <div
              className="w-16 h-[3px] rounded-full mt-4 mb-5"
              style={{
                background: kingdom.color,
              }}
            />

            <p className="italic text-gray-300 text-sm">
              "{kingdom.tagline}"
            </p>

            <p className="mt-4 text-gray-400 text-sm leading-7">
              {kingdom.description}
            </p>

            <div className="mt-7">
              <p className="uppercase tracking-[0.35em] text-xs text-amber-400 mb-5">
                Lessons
              </p>

              <div className="grid grid-cols-2 gap-x-5 gap-y-4">
                {kingdom.lessons.map((lesson, index) => {
                  const lessonTitle =
                    typeof lesson === "object"
                      ? lesson.title || lesson.quest
                      : lesson;
                  const lessonKey =
                    typeof lesson === "object" ? lesson.id || index : lesson;

                  return (
                    <div
                      key={lessonKey}
                      className="flex items-center gap-3"
                    >
                      <div
                        className="
                          w-7
                          h-7
                          rounded-full
                          flex
                          items-center
                          justify-center
                          text-xs
                          font-bold
                          shrink-0
                        "
                        style={{
                          background: `${kingdom.color}25`,
                          color: kingdom.color,
                        }}
                      >
                        {index + 1}
                      </div>

                      <span className="text-sm text-gray-200">
                        {lessonTitle}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex justify-between items-center">
              <span className="text-gray-400 text-sm">
                Difficulty
              </span>

              <div className="flex gap-1">
                {[1,2,3,4,5].map((star)=>(
                  <Star
                    key={star}
                    size={16}
                    fill={
                      star<=kingdom.difficulty
                        ? "#FBBF24"
                        : "transparent"
                    }
                    color="#FBBF24"
                  />
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                navigate(`/kingdom/${kingdom.id}`);
              }}
              className="
                w-full
                mt-6
                py-3
                rounded-xl
                font-cinzel
                font-bold
                text-sm
                uppercase
                tracking-widest
                text-black
                transition
                hover:scale-105
                shadow-lg
                cursor-pointer
              "
              style={{
                background: kingdom.color,
              }}
            >
              Enter {kingdom.name} →
            </button>
            
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default KingdomCard;