import mongoose, { Schema, Types } from "mongoose";

const ExamSchema = new Schema(
  {
    name: { type: String, required: true },
    fullName: String,

    slug: {
      type: String,
      unique: true,
      index: true,
      required: true,
    },

    logo: String,

    examDate: String,
    test1Date: String,
    test2Date: String,
    admitCardDate: String,
    resultDate: String,

    weightage: {
      type: Map,
      of: String,
    },

    overview: String,
    eligibility: String,
    exam_pattern: String,
    syllabus: String,
    important_dates: String,

    colleges: [
      {
        name: String,
        location: String,
        rank: String,
        cutoff: String,
      },
    ],

    exam_type: { type: String, enum: ["National", "State"] },

    country_type: { type: Types.ObjectId, ref: "Country" },

    is_active: { type: Boolean, default: true },

    created_by: { type: Types.ObjectId, ref: "User" },
    updatedBy: String,
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
);

export default mongoose.models.Exam ||
  mongoose.model("Exam", ExamSchema);
