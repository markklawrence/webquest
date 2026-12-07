import Particles from "./Particles";
import LegendLine from "./LegendLine";
import scroll from "../assets/images/legend-scroll.png";

function Legend() {
  return (
    <section
      id="about"
      className="
      relative
      overflow-hidden
      bg-gradient-to-b
      from-[#050505]
      via-[#0c0c0c]
      to-[#16110a]
      px-6
      pt-8
      pb-24
      "
    >
      {/* Background */}

      <div className="absolute inset-0 bg-black/30"></div>

      <div
        className="
        absolute
        top-1/2
        left-1/2
        -translate-x-1/2
        -translate-y-1/2
        w-[900px]
        h-[900px]
        rounded-full
        bg-amber-500/15
        blur-[180px]
        "
      ></div>

      <div
        className="
        absolute
        bottom-0
        left-0
        right-0
        h-80
        bg-gradient-to-t
        from-black
        to-transparent
        opacity-70
        "
      ></div>

      <Particles />

      {/* ================= MAIN CONTENT ================= */}

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-6">

          <p
            className="
            uppercase
            tracking-[0.5em]
            text-yellow-300
            text-sm
            font-bold
            drop-shadow-md
            "
          >
            ANCIENT CHRONICLE
          </p>

         <h2
          className="
          mt-3
          font-cinzel
          text-5xl
          md:text-7xl
          font-bold
          text-white
          drop-shadow-[0_8px_25px_rgba(255,255,255,0.2)]
          "
        >
          The Legend
        </h2>

          <div className="w-56 h-[2px] bg-amber-400 mx-auto mt-5"></div>

        </div>

        {/* Scroll */}

        <div className="relative flex justify-center mt-6">

          <img
            src={scroll}
            alt="Ancient Scroll"
            className="
            w-full
            max-w-[1200px]
            object-contain
            select-none
            pointer-events-none
            "
          />

          {/* Story */}

          <div
            className="
            absolute
            inset-0

            flex
            justify-center
            items-center

            px-20
            md:px-44
            "
          >

            <div className="w-full max-w-xl">

              <div className="space-y-6">

                <LegendLine delay={0.2}>
                  Long ago...
                </LegendLine>

                <LegendLine delay={0.5}>
                  The four kingdoms lived in harmony...
                </LegendLine>

                <LegendLine title delay={0.8}>
                  🌳 HTML Forest
                </LegendLine>

                <LegendLine delay={1}>
                  gave structure to every creation.
                </LegendLine>

                <LegendLine title delay={1.3}>
                  🌊 CSS River
                </LegendLine>

                <LegendLine delay={1.5}>
                  brought beauty and elegance.
                </LegendLine>

                <LegendLine title delay={1.8}>
                  ⛰ JavaScript Mountains
                </LegendLine>

                <LegendLine delay={2}>
                  awakened life and interaction.
                </LegendLine>

                <LegendLine title delay={2.3}>
                  🏰 React Castle
                </LegendLine>

                <LegendLine delay={2.5}>
                  united everything into powerful applications.
                </LegendLine>

                <LegendLine delay={2.8}>
                  But darkness slowly spread across the realm...
                </LegendLine>

                <LegendLine delay={3.1}>
                  Knowledge faded.
                </LegendLine>

                <LegendLine delay={3.4}>
                  Curiosity was lost.
                </LegendLine>

                <LegendLine delay={3.8}>
                  Now...
                </LegendLine>

                <LegendLine delay={4.1}>
                  A new explorer has arrived...
                </LegendLine>

                <LegendLine final delay={4.5}>
                  <>
                    <div>That explorer...</div>
                    <div className="mt-2">is YOU!</div>
                  </>
                </LegendLine>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Legend;