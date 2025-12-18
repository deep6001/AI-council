import express from 'express';
import { authenticateToken } from '../middleware/auth.middleware.js';
import { createRoom, getAllUserRooms, getRoom, updateRoom } from '../controller/room.controller.js';

const router = express.Router();


router.post("/createRoom",authenticateToken,createRoom)
router.get("/room/:roomId",authenticateToken,getRoom)
router.get("/updateRoom/:roomId",authenticateToken,updateRoom)
router.get("/getALlUserRooms",authenticateToken,getAllUserRooms)

export default router