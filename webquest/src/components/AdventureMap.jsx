import adventureMap from "../assets/images/adventure-map.png";
import KingdomNode from "./KingdomNode";

function AdventureMap() {
  return (
    <div
  className="
  relative
  w-full
  max-w-[1600px]
  mx-auto
  "
>

      {/* Background Map */}
      <img
        src={adventureMap}
        alt="Adventure Map"
        draggable={false}
        className="
        w-full
        h-auto
        block
        select-none
        "
      />

      {/* Kingdom Nodes */}

      <KingdomNode
        id="html"
        name="HTML Forest"
        unlocked={true}
        top="50%"
        left="19%"
      />

      <KingdomNode
        id="css"
        name="CSS River"
        unlocked={true}
        top="57%"
        left="36%"
      />

      <KingdomNode
        id="javascript"
        name="JavaScript Mountains"
        unlocked={true}
        top="46%"
        left="52.5%"
      />

      <KingdomNode
        id="react"
        name="React Castle"
        unlocked={true}
        top="54%"
        left="66.5%"
      />

      <KingdomNode
        id="volcano"
        name="Challenge Volcano"
        unlocked={true}
        top="50%"
        left="84%"
      />

    </div>
  );
}

export default AdventureMap;