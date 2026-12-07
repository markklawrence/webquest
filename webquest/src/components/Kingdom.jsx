import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import worldMap from "../assets/images/world-map.png";

import KingdomData from "./KingdomData";
import KingdomCard from "./KingdomCard";

function Kingdom() {
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="worlds"
      className="
      relative
      min-h-screen
      overflow-hidden
      bg-gradient-to-b
      from-[#070707]
      via-[#0d0d0d]
      to-[#111111]
      px-8
      py-32
      "
    >
      {/* ================= Heading ================= */}

      <div className="text-center mb-20">

        <p
          className="
          uppercase
          tracking-[0.45em]
          text-amber-400
          text-sm
          font-bold
          "
        >
          Explore
        </p>

        <h2
          className="
          font-cinzel
          text-white
          text-6xl
          mt-4
          "
        >
          The Five Realms
        </h2>

        <p
          className="
          mt-5
          text-gray-300
          text-xl
          "
        >
          Every great developer begins somewhere.
        </p>

      </div>

      {/* ================= Map ================= */}

      <div
        className="
        relative
        max-w-6xl
        mx-auto
        "
      >

        <img
          src={worldMap}
          alt="Fantasy World Map"
          draggable={false}
          className="
          w-full
          select-none
          "
        />

        {/* ================= Overlay Kingdom Images ================= */}

        {KingdomData.map((kingdom) => (

          <motion.img
            key={kingdom.id}
            src={kingdom.image}
            alt={kingdom.name}
            draggable={false}
            className="
            absolute
            pointer-events-none
            select-none
            "
            style={{
              top: `${kingdom.map.top}%`,
              left: `${kingdom.map.left}%`,
              width: `${kingdom.map.width}%`,
              height: `${kingdom.map.height}%`,
              objectFit: "contain",
              zIndex:
                hovered === kingdom.id ||
                selected?.id === kingdom.id
                  ? 15
                  : 2,
            }}
            animate={
              hovered === kingdom.id ||
              selected?.id === kingdom.id
                ? {
                    opacity: 1,
                    scale: 1.05,
                    y: -12,
                    filter: `drop-shadow(0 0 35px ${kingdom.color})`,
                  }
                : {
                    opacity: 0,
                    scale: 0.97,
                    y: 0,
                    filter: "drop-shadow(0 0 0px transparent)",
                  }
            }
          />

        ))}

        {/* ================= Hover Zones ================= */}

        {KingdomData.map((kingdom) => (

          <div
            key={kingdom.id}
            className="absolute"
            style={{
              top: `${kingdom.map.top}%`,
              left: `${kingdom.map.left}%`,
              width: `${kingdom.map.width}%`,
              height: `${kingdom.map.height}%`,
              zIndex:
                hovered === kingdom.id
                  ? 20
                  : 5,
            }}
            onMouseEnter={() => setHovered(kingdom.id)}
            onMouseLeave={() => setHovered(null)}
          >
                        <AnimatePresence>

              {hovered === kingdom.id && (

                <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 8 }}
                transition={{ duration: 0.18 }}
                className={`
  absolute
  top-1/2
  left-1/2
  -translate-x-1/2
  -translate-y-1/2

  ${
    kingdom.id === "javascript"
      ? "w-[300px]"
      : kingdom.id === "volcano"
      ? "w-[310px]"
      : "w-[240px]"
  }

  h-[78px]

  rounded-2xl

  bg-black/90
  backdrop-blur-xl

  border
  border-white/10

  shadow-2xl

  flex
  items-center
  justify-between

  px-5
  z-30
`}
              >
                {/* Left Side */}
                <div>
                  <div className="flex items-center gap-3">
                    <img
                      src={kingdom.logo}
                      alt={kingdom.name}
                      className="w-8 h-8 object-contain"
                      draggable={false}
                    />

                    <p className="text-white font-semibold text-[15px]">
                      {kingdom.name}
                    </p>
                  </div>

                  <p className="text-gray-400 text-xs mt-1">
                    {kingdom.tagline}
                  </p>
                </div>

                {/* Right Side */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected(kingdom);
                  }}
                  className="
                    px-4
                    py-2

                    rounded-full

                    text-xs
                    font-bold
                    uppercase
                    tracking-wider

                    text-black

                    transition
                    hover:scale-105
                  "
                  style={{
                    background: kingdom.color,
                  }}
                >
                  Explore
                </button>
              </motion.div>
                

              )}

            </AnimatePresence>

          </div>

        ))}

      </div>
            {/* ================= Full Screen Card ================= */}

      <AnimatePresence>

        {selected && (

          <>

            {/* Dark Overlay */}

            <motion.div
              className="
              fixed
              inset-0
              z-40
              bg-black/70
              backdrop-blur-sm
              "
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            />

            {/* Card */}

            <KingdomCard
              kingdom={selected}
              onClose={() => setSelected(null)}
            />

          </>

        )}

      </AnimatePresence>

    </section>
  );
}

export default Kingdom;