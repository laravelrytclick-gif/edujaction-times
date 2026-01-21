import mongoose from "mongoose";

const countrySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
  },
  { timestamps: true }
);

const Country = mongoose.models.Country || mongoose.model("Country", countrySchema);

export default Country;
