import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../Axios/Axios";
import { Plus, ArrowLeft, Send } from "lucide-react";

function Roompage() {
  const { roomId } = useParams();
  const navigate = useNavigate();

  // ===== EXISTING STATE =====
  const [personalities, setPersonalities] = useState([]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [newPersonality, setNewPersonality] = useState({
    name: "",
    system: "",
  });

  // ===== NEW (SAFE ADDITION) =====
  const [streaming, setStreaming] = useState(false);
  const eventSourceRef = useRef(null);
  const chatRef = useRef(null);

  // ===== AUTO SCROLL =====
  useEffect(() => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  // ===== FETCH PERSONALITIES (UNCHANGED) =====
  const fetchRoom = async () => {
    try {
      const res = await axiosInstance.get(
        `${import.meta.env.VITE_BASE_URL}/personalities/room/${roomId}`
      );
      setPersonalities(res.data.personalities || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRoom();
  }, [roomId]);

  // ===== CREATE PERSONALITY (UNCHANGED) =====
  const createPersonality = async () => {
    if (!newPersonality.name || !newPersonality.system) return;

    await axiosInstance.post(
      `${import.meta.env.VITE_BASE_URL}/personalities/create`,
      { ...newPersonality, roomId }
    );

    setShowModal(false);
    setNewPersonality({ name: "", system: "" });
    fetchRoom();
  };
  console.log(messages)
  // ===== AI DEBATE STREAM (NEW) =====
  const startDebateStream = (topic) => {
    if (!topic.trim()) return;

    // push user message
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: topic },
    ]);

    setStreaming(true);

    const payload = personalities.map((p) => ({
      name: p.name,
      system: p.system,
    }));

    const url =
      `${import.meta.env.VITE_BASE_URL}/api/debate-stream` +
      `?topic=${encodeURIComponent(topic)}` +
      `&personalities=${encodeURIComponent(
        JSON.stringify(payload)
      )}`;

    const es = new EventSource(url);
    eventSourceRef.current = es;

    es.onmessage = (e) => {
      const data = JSON.parse(e.data);

      // FINAL RESULT
      if (data.type === "final") {
        setMessages((prev) => [
          ...prev,
          {
            sender: "system",
            text: `🏆 Winner: ${data.winner}`,
          },
        ]);
        setStreaming(false);
        es.close();
        return;
      }

      // AI MESSAGE
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          name: data.speaker,
          text: data.text,
        },
      ]);
    };

    es.onerror = () => {
      setStreaming(false);
      es.close();
    };
  };

  // ===== SEND MESSAGE (MODIFIED INTERNALLY ONLY) =====
  const sendMessage = () => {
    startDebateStream(input);
    setInput("");
  };

  return (
    <div className="h-screen flex flex-col bg-[#e0e0e0]">
      {/* TOP BAR */}
      <div className="flex items-center justify-between px-6 py-4">
        <button
          onClick={() => navigate(-1)}
          className="p-3 rounded-full bg-[#e0e0e0]
          shadow-[6px_6px_12px_#bebebe,-6px_-6px_12px_#ffffff]
          hover:shadow-[inset_4px_4px_8px_#bebebe,inset_-4px_-4px_8px_#ffffff]"
        >
          <ArrowLeft size={18} />
        </button>

        <h1 className="text-2xl font-semibold text-gray-700">
          Debate Room
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="p-3 rounded-full bg-[#e0e0e0]
          shadow-[6px_6px_12px_#bebebe,-6px_-6px_12px_#ffffff]
          hover:shadow-[inset_4px_4px_8px_#bebebe,inset_-4px_-4px_8px_#ffffff]"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* BODY */}
      <div className="flex flex-1 overflow-hidden border border-gray-300">
        {/* LEFT SIDEBAR */}
        <div className="w-72 p-4 overflow-y-auto border-r">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            Personalities
          </h2>

          {personalities.length === 0 && (
            <p className="text-sm text-gray-500">No personalities</p>
          )}

          <div className="space-y-4">
            {personalities.map((p) => (
              <div
                key={p._id}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#e0e0e0]
                shadow-[4px_4px_8px_#bebebe,-4px_-4px_8px_#ffffff]"
              >
                <div
                  className="w-10 h-10 rounded-full bg-[#e0e0e0]
                  shadow-[inset_3px_3px_6px_#bebebe,inset_-3px_-3px_6px_#ffffff]
                  flex items-center justify-center font-bold text-gray-700"
                >
                  {p.name.charAt(0).toUpperCase()}
                </div>

                <span className="font-medium truncate text-gray-700">
                  {p.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CHAT AREA */}
        <div className="flex-1 flex flex-col p-6">
          {/* MESSAGES */}
          <div
            ref={chatRef}
            className="flex-1 overflow-y-auto space-y-4"
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-xl px-4 py-3 rounded-2xl bg-[#e0e0e0]
                text-gray-700 ${
                  msg.sender === "user"
                    ? "ml-auto shadow-[inset_4px_4px_8px_#bebebe,inset_-4px_-4px_8px_#ffffff]"
                    : "shadow-[4px_4px_8px_#bebebe,-4px_-4px_8px_#ffffff]"
                }`}
              >
                {msg.name && (
                  <p className="text-xs font-semibold text-gray-500 mb-1">
                    {msg.name}
                  </p>
                )}
                <p className="text-sm whitespace-pre-line">
                  {msg.text}
                </p>
              </div>
            ))}

            {streaming && (
              <p className="text-sm italic text-gray-500">
                AI personalities are debating…
              </p>
            )}
          </div>

          {/* INPUT */}
          <div
            className="mt-4 flex items-center gap-3 p-3 rounded-2xl
            bg-[#e0e0e0]
            shadow-[inset_4px_4px_8px_#bebebe,inset_-4px_-4px_8px_#ffffff]"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter debate topic..."
              className="flex-1 bg-transparent outline-none text-gray-700"
            />
            <button
              onClick={sendMessage}
              className="p-3 rounded-xl bg-[#e0e0e0]
              shadow-[4px_4px_8px_#bebebe,-4px_-4px_8px_#ffffff]"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* CREATE PERSONALITY MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
          <div className="w-96 p-6 rounded-2xl bg-[#e0e0e0]">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">
              Add Personality
            </h2>

            <input
              placeholder="Name"
              value={newPersonality.name}
              onChange={(e) =>
                setNewPersonality({ ...newPersonality, name: e.target.value })
              }
              className="w-full mb-3 px-4 py-2 rounded-xl bg-[#e0e0e0]
              shadow-[inset_3px_3px_6px_#bebebe,inset_-3px_-3px_6px_#ffffff]"
            />

            <textarea
              rows="3"
              placeholder="System prompt"
              value={newPersonality.system}
              onChange={(e) =>
                setNewPersonality({ ...newPersonality, system: e.target.value })
              }
              className="w-full mb-4 px-4 py-2 rounded-xl bg-[#e0e0e0]
              shadow-[inset_3px_3px_6px_#bebebe,inset_-3px_-3px_6px_#ffffff]"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-xl shadow-neumorphism"
              >
                Cancel
              </button>
              <button
                onClick={createPersonality}
                className="px-4 py-2 rounded-xl shadow-neumorphism font-semibold"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Roompage;

