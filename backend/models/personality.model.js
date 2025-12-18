import mongoose from "mongoose";

const personalitySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true, 
        trim: true, 
    },
    system: {
        type: String,
        required: true, 
        trim: true, 
    },
    roomId:{type: mongoose.Schema.Types.ObjectId,ref: "Room", required: true},


}, { timestamps: true });

const Personality = mongoose.model("Personality", personalitySchema);

export default Personality;