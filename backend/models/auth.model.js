import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Username is required"],
    trim: true,
    minlength: [3, "Username must be at least 3 characters long"]
  },

  password: {
    type: String,
    minlength: [6, "Password must be at least 6 characters long"]
  },

  googleId: {
    type: String,
    unique: true,
    sparse: true,
  },

  avatar: {type: String, default: ""},


  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      "Please provide a valid email address"
    ]
  },

 rooms: {
  type: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      validate: {
        validator: function (value) {
          return mongoose.Types.ObjectId.isValid(value);
        },
        message: "Invalid Room ID"
      }
    }
  ],
  default: []
}
}, { timestamps: true });

const User = mongoose.model("User", authSchema);

export default User;