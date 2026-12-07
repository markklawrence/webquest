import { useNavigate } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import AdventureMap from "../components/AdventureMap";
import PlayerHUD from "../components/PlayerHUD";
import BottomMenu from "../components/BottomMenu";

function AdventurePage() {
  const navigate = useNavigate();

  return (
    <main className="relative min-h-screen bg-black overflow-hidden">
      {/* Top Left Back Button to Landing Page */}
      <div className="fixed top-5 left-5 z-50">
        <button
          onClick={() => navigate("/")}
          className="
            group
            flex
            items-center
            gap-2.5
            px-5
            py-3
            rounded-2xl
            bg-black/55
            backdrop-blur-xl
            border
            border-yellow-400/25
            hover:border-yellow-400/60
            text-white
            hover:text-yellow-300
            shadow-[0_0_25px_rgba(255,215,0,0.12)]
            hover:shadow-[0_0_35px_rgba(255,215,0,0.25)]
            transition-all
            duration-300
            hover:scale-105
            cursor-pointer
          "
          title="Return Home"
        >
          <ArrowLeft
            size={18}
            className="text-yellow-400 group-hover:-translate-x-1 transition-transform duration-300"
          />
          <Home size={16} className="text-gray-300 group-hover:text-yellow-300" />
          <span className="font-cinzel font-bold text-sm tracking-wide">
            Home
          </span>
        </button>
      </div>

      <AdventureMap />

      <PlayerHUD />

      <BottomMenu />
    </main>
  );
}

export default AdventurePage;