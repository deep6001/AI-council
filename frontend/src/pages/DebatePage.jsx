import React, { useState, useEffect } from "react";
import DebateChat from "../component/DebateChat";
import PersonalitySelector from "../component/PersonalitySelector";
// import { personalities } from "../data/personalities"; // from your backend
import { personalityMeta } from "../data/personalityMeta";
import { useDispatch } from "react-redux";
import axiosInstance from "../Axios/Axios";

export default function DebatePage() {
  const [topic, setTopic] = useState("");
  const [selected, setSelected] = useState([]);
  const [messages, setMessages] = useState([]);
  const [streaming, setStreaming] = useState(false);

  // toggle personality selection (max 4)
  function toggle(p) {
    if (selected.find((s) => s.name === p.name)) {
      return setSelected(selected.filter((s) => s.name !== p.name));
    }
    if (selected.length < 4) {
      setSelected([...selected, p]);
    }
  }

  function startDebate() {
    if (!topic) return alert("Please enter a debate topic!");
    if (selected.length === 0) return alert("Select at least 1 personality!");

    setMessages([]);
    setStreaming(true);

    const personalitiesString = JSON.stringify(selected);

    const eventSource = new EventSource(
      `http://localhost:3000/debate-stream?topic=${encodeURIComponent(topic)}&selectedPersonalities=${encodeURIComponent(personalitiesString)}`
    );

    eventSource.onmessage = (e) => {
      const msg = JSON.parse(e.data);
      setMessages((prev) => [...prev, msg]);
    };

    eventSource.onerror = () => {
      eventSource.close();
      setStreaming(false);
    };
  }

  

  async function handleLogout() {
    const res= await axiosInstance.post("/auth/logout", {}, { withCredentials: true });
    if (res.status === 200) {
      window.location.href = "/login";
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-5 py-10">

      <h1 className="text-4xl font-bold text-center mb-8">
        AI International Debate Arena
      </h1>

      {/* Topic Input */}
      <div className="flex gap-3 mb-6">
        <input
          className="flex-1 px-4 py-3 border rounded-xl shadow focus:ring-2"
          placeholder="Enter debate topic..."
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
        <button
          onClick={startDebate}
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl 
                     shadow hover:bg-blue-700"
        >
          Start
        </button>

        <button onClick={handleLogout} className="px-6 py-3 bg-red-600 text-white font-semibold rounded-xl shadow hover:bg-red-700">Logout</button>
      </div>

      {/* Personality Selector */}
      <h2 className="text-xl font-semibold mb-3">Select up to 4 Representatives:</h2>
      <PersonalitySelector
        all={Object.keys(personalityMeta).map((key) => ({
          name:personalityMeta[key].name,
          sytem: personalityMeta[key].sytem,
        }))}
        selected={selected}
        toggle={toggle}
      />

      {/* Chat Area */}
      <div className="mt-8">
        <DebateChat messages={messages} />
      </div>
    </div>
  );
}
