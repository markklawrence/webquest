import { User, Star } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function PlayerHUD() {
  const { user } = useAuth();

  const totalXP = user ? user.total_xp || 0 : 0;
  const level = user ? Math.floor(totalXP / 200) + 1 : 1;
  const xpInCurrentLevel = totalXP % 200;
  const xpPct = Math.min(Math.round((xpInCurrentLevel / 200) * 100), 100);

  const getRank = (lvl) => {
    if (lvl >= 6) return "Grandmaster";
    if (lvl >= 4) return "Sovereign";
    if (lvl >= 3) return "Adept";
    if (lvl >= 2) return "Apprentice";
    return "Novice";
  };

  const rank = getRank(level);

  return (
    <div
      className="
      fixed
      top-5
      right-5
      z-50

      flex
      items-center
      gap-5

      px-5
      py-3

      rounded-2xl

      bg-black/55
      backdrop-blur-xl

      border
      border-yellow-400/20

      shadow-[0_0_25px_rgba(255,215,0,0.12)]
      "
    >
      {/* Avatar */}
      <div
        className="
        w-11
        h-11

        rounded-full

        bg-yellow-500/20

        flex
        items-center
        justify-center
        "
      >
        <User
          size={22}
          className="text-yellow-300"
        />
      </div>

      {/* Player Info */}
      <div className="min-w-[120px]">
        <p className="text-white font-semibold leading-none truncate max-w-[140px]">
          {user ? user.username : "Guest"}
        </p>

        <p className="text-gray-400 text-xs mt-1">
          Level {level} • {rank}
        </p>
      </div>

      {/* XP */}
      <div className="w-36">
        <div className="flex justify-between text-[11px] text-gray-300 mb-1">
          <span>XP</span>
          <span>{totalXP} ({xpInCurrentLevel}/200)</span>
        </div>

        <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
          <div
            className="
            h-full
            rounded-full
            bg-gradient-to-r
            from-yellow-400
            to-amber-500
            transition-all
            duration-500
            "
            style={{
              width: `${Math.max(xpPct, 5)}%`,
            }}
          />
        </div>
      </div>

      {/* Rank */}
      <div
        className="
        flex
        items-center
        gap-1

        text-yellow-300
        "
      >
        <Star size={16} fill="currentColor" />

        <span className="text-sm font-medium">
          {rank}
        </span>
      </div>
    </div>
  );
}

export default PlayerHUD;