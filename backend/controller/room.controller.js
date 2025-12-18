import Room from "../models/room.model.js";
import User from "../models/auth.model.js";
import mongoose from "mongoose";

// --------------------------
// CREATE ROOM
// --------------------------
export const createRoom = async (req, res) => {
  try {
    const { name} = req.body;
    const userId = req.user.id;



    if (!name) {
      return res.status(400).json({ message: "Room name is required" });
    }

    // Create room
    const room = await Room.create({
      name,
      userId,
    });

    // Add room to user's rooms array
    await User.findByIdAndUpdate(userId, {
      $push: { rooms: room._id }
    });

    res.status(201).json({
      message: "Room created successfully",
      room
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// --------------------------
// GET SINGLE ROOM
// --------------------------
export const getRoom = async (req, res) => {
  try {
    const { roomId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(roomId)) {
      return res.status(400).json({ message: "Invalid Room ID" });
    }

    const room = await Room.findById(roomId)
      .populate("personalities")
      .populate("userId", "username email");
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    res.json({ room });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// --------------------------
// UPDATE ROOM
// --------------------------
export const updateRoom = async (req, res) => {
  try {
    const { roomId } = req.params;
    const { name } = req.body;
    const userId = req.user.id;

    if (!mongoose.Types.ObjectId.isValid(roomId)) {
      return res.status(400).json({ message: "Invalid Room ID" });
    }

    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    // Only owner can update room
    if (room.userId.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized action" });
    }

    // Update fields
    if (name) room.name = name;

    await room.save();

    res.json({
      message: "Room updated successfully",
      room
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// --------------------------
// GET ALL USER ROOMS
// --------------------------
export const getAllUserRooms = async (req, res) => {
  try {
    const userId = req.user.id;

    const rooms = await Room.find({ userId }).populate("personalities")
      .sort({ createdAt: -1 });

    res.status(200).json({ rooms });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
