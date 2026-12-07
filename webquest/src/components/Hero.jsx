import heroBg from "../assets/images/hero-bg.png";
import logo from "../assets/images/webquest-logo.png";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();
  return (
    <section
      className="
      relative min-h-screen 
      flex items-center justify-center
      bg-cover bg-center
      "
      style={{ 
        backgroundImage: `
        linear-gradient(
        rgba(0,0,0,0.45),
        rgba(0,0,0,0.75)
        ),
        url(${heroBg})
        `
      }}
    >

      {/* cinematic glow */}
      <div className="
      absolute inset-0 
      bg-gradient-to-b 
      from-black/20 
      via-transparent 
      to-black/80
      "></div>


      {/* Hero Content */}
      <div
        className="
        relative z-10 
        flex flex-col 
        items-center 
        text-center 
        px-6
        pt-32
        "
        >


        {/* Main Logo */}
        <img
        src={logo}
        alt="WebQuest Logo"
        className="
        w-20 md:w-28
        mb-4
        drop-shadow-2xl
        "
        />

        {/* Title */}
        <h1
        className="
        font-cinzel
        text-6xl 
        md:text-8xl
        font-black
        tracking-normal
        text-white
        drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]
        "
        >
          WEBQUEST
        </h1>

        {/* Subtitle */}
        <p
        className="
        mt-4
        text-lg
        md:text-2xl
        font-semibold
        text-amber-400
        tracking-wide
        "
        >
          Every Great Developer Starts with a Quest
        </p>



        {/* Description */}
        <p
        className="
        mt-5
        max-w-3xl
        text-lg
        md:text-xl
        text-gray-200
        leading-relaxed
        "
        >
          Master Web Development through an immersive fantasy adventure.
        </p>



{/* Buttons */}
<div
className="
mt-12
flex
flex-col
sm:flex-row
gap-6
"
>

<button
onClick={() => navigate("/adventure")}

className="
px-12
py-5
rounded-xl
text-white
text-lg
font-bold
transition-all
duration-300
hover:-translate-y-2
hover:scale-105

bg-gradient-to-r
from-emerald-500
to-green-800

border
border-yellow-400/70

shadow-[0_0_30px_rgba(0,255,120,0.3)]
hover:shadow-[0_0_45px_rgba(255,200,50,0.7)]
"
>
⚔ Begin Adventure
</button>


<button
onClick={() => {
  document
    .getElementById("worlds")
    ?.scrollIntoView({
      behavior: "smooth",
    });
}}

className="
px-12
py-5
rounded-xl
text-white
text-lg
font-bold
transition-all
duration-300
hover:-translate-y-2
hover:scale-105

border
border-yellow-300

bg-black/30
backdrop-blur

hover:bg-yellow-500/20

shadow-[0_0_20px_rgba(255,220,80,0.2)]
hover:shadow-[0_0_40px_rgba(255,220,80,0.6)]
"
>
🧭 Explore Kingdom
</button>

</div>



        {/* Scroll */}
        <div
        className="
        mt-4
        text-yellow-300
        text-5xl
        animate-bounce
        "
        >
          ↓
        </div>


      </div>

    </section>
  );
}

export default Hero;