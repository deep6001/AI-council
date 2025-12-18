import Personality from "../models/personality.model.js";
import Room from "../models/room.model.js";

// ----------------------------------------------------------
// CREATE PERSONALITY
// ----------------------------------------------------------
export const createPersonality = async (req, res) => {
  try {
    const { name, system, roomId } = req.body;
    console.log(req.body)

    if (!name || !system || !roomId) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Check valid Room
    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({ message: "Room not found." });
    }

    const personality = await Personality.create({
      name,
      system,
      roomId,
    });

    // Add room to user's rooms array
    await Room.findByIdAndUpdate(roomId, {
      $push: { personalities: personality._id },
    });

    return res.status(201).json({
      message: "Personality created successfully.",
      personality,
    });
  } catch (error) {
    console.error("Error creating personality:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ----------------------------------------------------------
// GET ALL PERSONALITIES OF A ROOM
// ----------------------------------------------------------
export const getRoomPersonalities = async (req, res) => {
  try {
    const { roomId } = req.params;

    const personalities = await Personality.find({ roomId });

    return res.status(200).json({
      message: "Personalities fetched successfully.",
      personalities,
    });
  } catch (error) {
    console.error("Error fetching personalities:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ----------------------------------------------------------
// UPDATE PERSONALITY
// ----------------------------------------------------------
export const updatePersonality = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, system } = req.body;

    const updatedPersonality = await Personality.findByIdAndUpdate(
      id,
      { name, system },
      { new: true }
    );

    if (!updatedPersonality) {
      return res.status(404).json({ message: "Personality not found." });
    }

    return res.status(200).json({
      message: "Personality updated successfully.",
      personality: updatedPersonality,
    });
  } catch (error) {
    console.error("Error updating personality:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ----------------------------------------------------------
// DELETE PERSONALITY
// ----------------------------------------------------------
export const deletePersonality = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Personality.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Personality not found." });
    }

    return res.status(200).json({
      message: "Personality deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting personality:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};
