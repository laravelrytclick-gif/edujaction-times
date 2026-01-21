import mongoose, { Schema, Types } from "mongoose";

const CollegeSchema = new Schema(
  {
    name: String,
    slug: { type: String, unique: true },
    city: String, 
    state: String,
    college_type: {type: String, enum: ["Mbbs Abroad" , "Study Abroad"]},
    type: { type: String, enum: ["Govt", "Private"] },
    approved_by: [String], 
    overview: String,
    fees: String,
    study_type:{type: Types.ObjectId, ref: "Country"},
    admission_process: String,
    is_active: { type: Boolean, default: true },
    created_by: { type: Types.ObjectId, ref: "User" },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
);

export default mongoose.models.College ||
  mongoose.model("College", CollegeSchema);
