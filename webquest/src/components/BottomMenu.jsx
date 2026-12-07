import { useState } from "react";
import { Backpack, Trophy, Settings, UserCircle } from "lucide-react";
import PlayerStatsModal from "./PlayerStatsModal";

function BottomMenu() {
  const [statsModalOpen, setStatsModalOpen] = useState(false);
  const [initialTab, setInitialTab] = useState("stats");

  const handleAction = (label) => {
    if (label === "Profile") {
      setInitialTab("stats");
      setStatsModalOpen(true);
    } else if (label === "Achievements") {
      setInitialTab("achievements");
      setStatsModalOpen(true);
    } else if (label === "Inventory") {
      setInitialTab("stats");
      setStatsModalOpen(true);
    }
  };

  const items = [
    {
      icon: <Backpack size={24} />,
      label: "Inventory",
    },
    {
      icon: <Trophy size={24} />,
      label: "Achievements",
    },
    {
      icon: <UserCircle size={24} />,
      label: "Profile",
    },
    {
      icon: <Settings size={24} />,
      label: "Settings",
    },
  ];

  return (
    <>
      <PlayerStatsModal
        isOpen={statsModalOpen}
        onClose={() => setStatsModalOpen(false)}
        initialTab={initialTab}
      />
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
        <div className="flex items-center gap-5 px-8 py-4 rounded-2xl bg-black/60 backdrop-blur-xl border border-yellow-400/20 shadow-[0_0_35px_rgba(255,215,0,0.15)]">
          {items.map((item) => (
            <button
              key={item.label}
              onClick={() => handleAction(item.label)}
              className="group flex flex-col items-center gap-2 text-gray-300 hover:text-yellow-300 transition duration-300 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-yellow-400/20 group-hover:scale-110 transition duration-300">
                {item.icon}
              </div>

              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

export default BottomMenu;