import Country from "@/models/Country";
import Exam from "@/models/Exam";
import College from "@/models/College";
import { connectDB } from "@/lib/db";

export async function getNavigationData() {
  await connectDB();

  /* -------- COUNTRIES -------- */
  const countriesRaw = await Country.find({}, "name category").lean();

  const countries = {
    STUDY_ABROAD: countriesRaw
      .filter(c => c.category === "STUDY_ABROAD")
      .map(c => c.name),

    MBBS: countriesRaw
      .filter(c => c.category === "MBBS")
      .map(c => c.name),
  };

  /* -------- EXAMS -------- */
  const examsRaw = await Exam.find({ is_active: true })
    .select("name slug")
    .lean();

  const exams = examsRaw.map(e => ({
    name: e.name,
    slug: e.slug,
  }));

  /* -------- UNIVERSITIES -------- */
  const universitiesRaw = await College.find({ is_active: true })
    .select("name slug")
    .lean();

  const universities = universitiesRaw.map(u => ({
    name: u.name,
    slug: u.slug,
  }));

  /* -------- RETURN PLAIN OBJECT -------- */
  return {
    countries,
    exams,
    universities,
  };
}
