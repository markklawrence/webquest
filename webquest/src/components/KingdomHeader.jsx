import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

function KingdomHeader({ kingdom }) {
  const navigate = useNavigate();

  return (
    <div className="mb-12">

      <button
        onClick={() => navigate("/adventure")}
        className="
        flex
        items-center
        gap-2

        text-gray-300
        hover:text-white

        transition
        "
      >
        <ArrowLeft size={18} />

        Back to Adventure
      </button>

      <div className="mt-8 flex items-center gap-5">

        <img
          src={kingdom.logo}
          alt={kingdom.name}
          className="w-20 h-20 object-contain"
        />

        <div>

          <h1
            className="
            font-cinzel
            text-6xl
            text-white
            "
          >
            {kingdom.name}
          </h1>

          <p
            className="
            mt-3
            text-xl
            text-gray-300
            "
          >
            {kingdom.tagline}
          </p>

        </div>

      </div>

    </div>
  );
}

export default KingdomHeader;