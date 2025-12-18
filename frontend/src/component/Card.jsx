import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function Card({ room }) {
  const avatarColors = [
    "#F87171",
    "#FB923C",
    "#FBBF24",
    "#34D399",
    "#60A5FA",
    "#818CF8",
    "#A78BFA",
    "#F472B6",
  ];

  const getColorFromName = (name) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return avatarColors[Math.abs(hash) % avatarColors.length];
  };

  const navigate = useNavigate();
  const personalityCount = room.personalities?.length || 0;

  return (
    <div
      className="
        relative p-5 rounded-2xl
        bg-[#e0e0e0]
        shadow-neumorphism
        hover:shadow-neumorphism-inset
        transition-all duration-300
      "
    >
      {/* LEFT ACCENT */}
      <div className="absolute left-0 top-0 h-full w-1 rounded-l-2xl bg-amber-400" />

      {/* TITLE */}
      <h2 className="text-lg font-semibold text-gray-800 truncate">
        {room.name}
      </h2>

      {/* SUB TEXT */}
      <p className="mt-1 text-sm text-gray-500">
        {personalityCount} personality
        {personalityCount !== 1 && "ies"} available
      </p>

      {/* AVATARS (supporting, not primary) */}
      <div className="flex items-center mt-3">
        {room.personalities?.slice(0, 5).map((p, i) => (
          <div key={i} className="-ml-2 first:ml-0">
            <div
              className="
                w-8 h-8 rounded-full
                shadow-neumorphism
                flex items-center justify-center
                text-xs font-bold text-white
                ring-2 ring-[#e0e0e0]
              "
              style={{ backgroundColor: getColorFromName(p.name) }}
              title={p.name} // simple native tooltip
            >
              {p.name.charAt(0).toUpperCase()}
            </div>
          </div>
        ))}

        {personalityCount > 5 && (
          <span className="-ml-2 text-xs text-gray-600 font-medium">
            +{personalityCount - 5} more
          </span>
        )}
      </div>

      {/* HELPER TEXT */}
      <p className="mt-3 text-sm text-gray-600 leading-snug">
        Start a discussion by adding a topic and let the personalities respond.
      </p>

      {/* CTA */}
      <button
        onClick={() => navigate(`/room/${room._id}`)}
        className="
          mt-4 w-full
          py-2.5 rounded-xl
          shadow-neumorphism
          bg-amber-300
          hover:shadow-neumorphism-inset
          flex items-center justify-center gap-2
          text-sm font-semibold text-gray-800
          cursor-pointer 
        "
      >
        Enter Room
        <ArrowRight size={15} />
      </button>
    </div>
  );
}

export default Card;
