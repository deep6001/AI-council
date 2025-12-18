import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../component/Navbar";
import {
  Plus,
  LogOut,
  LayoutGrid,
  Settings,
  User,
  Menu,
  X,
} from "lucide-react";
import axiosInstance from "../Axios/Axios";
import Card from "../component/Card";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";

function Home() {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [roomName, setRoomName] = useState("");
  const [rooms, setRooms] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);



  // Fetch rooms
  const fetchRooms = async () => {
    try {
      const res = await axiosInstance.get(
        `${import.meta.env.VITE_BASE_URL}/rooms/getALlUserRooms`
      );
      setRooms(res.data.rooms || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const [profile, setProfile] = useState(null);

  useEffect(() => {
    axiosInstance
      .get("/auth/profile", { withCredentials: true })
      .then((res) => setProfile(res.data))
      .catch(() => setProfile(null));
  }, []);

  // Create room
  const createRoom = async () => {
    if (!roomName.trim()) return;

    await axiosInstance.post(
      `${import.meta.env.VITE_BASE_URL}/rooms/createRoom`,
      { name: roomName }
    );

    setShowModal(false);
    setRoomName("");
    fetchRooms();
  };
  console.log(profile)
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="h-screen w-screen flex bg-[#e0e0e0] overflow-hidden">
      {/* MOBILE OVERLAY */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed md:static z-50 md:z-auto
          top-0 left-0 h-full w-64
          bg-[#EAE9E7] p-4
          flex flex-col justify-between
          shadow-neumorphism
          transform transition-transform duration-300
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* TOP */}
        <div>
          {/* MOBILE CLOSE */}
          <div className="flex justify-between items-center md:hidden mb-4">
            <span className="font-semibold text-gray-700">Menu</span>
            <button onClick={() => setIsSidebarOpen(false)}>
              <X />
            </button>
          </div>

          {/* PROFILE */}
          <div className="flex items-center gap-3 p-4 rounded-2xl shadow-neumorphism mb-6">
            <img src={profile?.user.avatar} className="w-12 h-12 rounded-full shadow-neumorphism-inset flex items-center justify-center font-bold text-gray-700">

            </img>
            <div>
              <p className="text-gray-700 font-semibold">{profile?.user.username}</p>
              <p className="text-sm text-gray-500">Online</p>
            </div>
          </div>

          {/* NAV */}

          <div className="space-y-3">

            <button className="w-full flex items-center gap-3 p-3 rounded-xl shadow-neumorphism hover:shadow-neumorphism-inset transition">
              <LayoutGrid size={18} />
              Rooms
            </button>

            <button className="w-full flex items-center gap-3 p-3 rounded-xl shadow-neumorphism hover:shadow-neumorphism-inset transition">
              <Settings size={18} />
              Settings
            </button>
          </div>
        </div>

        {/* LOGOUT */}
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 p-3 rounded-xl shadow-neumorphism hover:shadow-neumorphism-inset text-red-600"
        >
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      {/* MAIN */}
      <div className="flex-1  flex flex-col">
        <Navbar />
        {/* HEADER */}
        {/* CREATE ROOM MODAL */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* OVERLAY */}
            <div
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* MODAL */}
            <div
              className="
        relative w-[90%] max-w-md
        rounded-2xl p-6
        bg-[#e0e0e0]
        shadow-neumorphism
        z-10
        animate-in fade-in zoom-in-95 duration-200
      "
            >
              {/* TITLE */}
              <h2 className="text-xl font-semibold text-gray-700 mb-2">
                Create New Room
              </h2>
              <p className="text-sm text-gray-500 mb-5">
                Give your room a name to start discussions.
              </p>

              {/* INPUT */}
              <input
                type="text"
                placeholder="Enter room name"
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                autoFocus
                className="
          w-full px-4 py-3
          rounded-xl
          bg-[#e0e0e0]
          shadow-neumorphism-inset
          outline-none
          text-gray-700
          placeholder-gray-400
        "
              />

              {/* ACTIONS */}
              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="
            px-4 py-2 rounded-xl
            
            hover:shadow-neumorphism-inset
            text-gray-600
          "
                >
                  Cancel
                </button>

                <button
                  onClick={createRoom}
                  className="
            px-5 py-2 rounded-xl
            shadow-neumorphism
            bg-amber-300
            hover:shadow-neumorphism-inset
            font-semibold text-gray-800
            disabled:opacity-50
          "
                  disabled={!roomName.trim()}
                >
                  Create
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col relative h-full ">

          <div className="flex items-center justify-between px-4 md:px-8 mt-6">
            {/* MOBILE MENU */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-3 rounded-full shadow-neumorphism"
            >
              <Menu />
            </button>

            <h1 className="text-2xl md:text-3xl font-semibold text-gray-700">
              Your Rooms
            </h1>

            <button
              onClick={() => setShowModal(true)}
              className="p-4 rounded-full shadow-neumorphism hover:shadow-neumorphism-inset"
            >
              <Plus />
            </button>
          </div>

          {/* ROOMS GRID */}
          <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-8 mt-8">

            {rooms.map((room) => (
              <Card key={room._id} room={room} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
