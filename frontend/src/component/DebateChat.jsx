import React, { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

export default function DebateChat({ messages }) {
  const ref = useRef();

  useEffect(() => {
    ref.current?.scrollTo({
      top: ref.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div
      ref={ref}
      className="h-[70vh] overflow-y-auto p-5 rounded-xl border 
                 shadow-inner bg-white dark:bg-gray-900 
                 border-gray-300 dark:border-gray-700"
    >
      {messages.map((msg, i) => (
        <MessageBubble key={i} speaker={msg.speaker} text={msg.text} />
      ))}
    </div>
  );
}
