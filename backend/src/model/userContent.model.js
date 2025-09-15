import mongoose from "mongoose";

const userContentSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    imageUrl: { type: String, required: true },
    description: { type: String },
    
}, { timestamps: true });

export default mongoose.model("userContent", userContentSchema);