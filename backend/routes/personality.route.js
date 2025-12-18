import express from "express";
import {
  createPersonality,
  getRoomPersonalities,
  updatePersonality,
  deletePersonality,
} from "../controller/personality.controller.js";
import { authenticateToken } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/create", authenticateToken, createPersonality);
router.get("/room/:roomId", authenticateToken, getRoomPersonalities);
router.put("/:id", authenticateToken, updatePersonality);
router.delete("/:id", authenticateToken, deletePersonality);

export default router;
