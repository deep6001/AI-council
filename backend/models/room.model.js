
import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true, 
        trim: true, 
    },

   userId:{type: mongoose.Schema.Types.ObjectId , ref: "User",required: true},

   personalities: {
   type: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Personality",
      validate: {
        validator: function (value) {
          return mongoose.Types.ObjectId.isValid(value);
        },
        message: "Invalid Personality ID"
      }
    }
  ],
  default: []
}
},{ timestamps: true });

 const Room = mongoose.model("Room", roomSchema);

export default Room;