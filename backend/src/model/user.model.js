import mongoose from "mongoose";

let userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, min: 6 },
    state: { type: String, required: true },
    city: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },//enum is used to restrict the value of role to either user or admin. other than that will be validation error.
  },
  { timestamps: true }
);

export default mongoose.model("user", userSchema);
