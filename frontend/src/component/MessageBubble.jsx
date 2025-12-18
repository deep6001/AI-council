import React from "react";
import { personalityMeta } from "../data/personalityMeta";

export default function MessageBubble({ speaker, text }) {
  const meta = personalityMeta[speaker] || {};

  return (
    <div className="flex items-start gap-3 my-4 animate-fadeIn">
      {/* Avatar Circle */}
      <div
        className={`w-12 h-12 flex items-center justify-center rounded-full text-2xl ${meta.color || "bg-gray-600"}`}
      >
        {meta.flag || "🌍"}
      </div>

      {/* Bubble */}
      <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-2xl shadow-md max-w-[70%]">
        <div className="font-semibold text-lg text-gray-900 dark:text-gray-200 mb-1">
          {speaker}
        </div>
        <div className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
          {text}
        </div>
      </div>
    </div>
  );
}
