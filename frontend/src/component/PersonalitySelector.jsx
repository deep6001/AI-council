import React from "react";

export default function PersonalitySelector({ all, selected, toggle }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {all.map((p) => {
        const isSelected = selected.find((s) => s.name === p.name);

        return (
          <button
            key={p.name}
            onClick={() => toggle(p)}
            className={`p-3 rounded-xl border text-center
              ${isSelected ? "bg-blue-600 text-white border-blue-700" : "bg-gray-100 border-gray-300"}`}
          >
            <div className="text-xl mb-1">
              {p.flag}
            </div>
            <div className="font-semibold">{p.name}</div>
          </button>
        );
      })}
    </div>
  );
}
