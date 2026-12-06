import mongoose from "mongoose";
import { verifyPassword } from "../utils/passwordHash.js";

// Requirement 15: Mongoose schema stores a salted password hash, never a plain-text password.
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
    password: { type: String, required: true, select: false, minlength: 8 },
    language: { type: String, enum: ["en", "hi"], default: "en" },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return verifyPassword(candidate, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
