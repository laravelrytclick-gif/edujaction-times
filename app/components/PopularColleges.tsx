"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type TabType = "mbbs" | "study";

type College = {
  _id: string;
  name: string;
  image?: string;
  college_type?: string;
};

// same helper you already use elsewhere
const getImageSrc = (image?: string) => {
  if (!image) return "/placeholder.jpg";
  if (image.startsWith("http")) return image;
  if (image.startsWith("/")) return image;
  return `/uploads/${image}`;
};

export default function PopularColleges() {
  const [activeTab, setActiveTab] = useState<TabType>("mbbs");
  const [mbbsColleges, setMbbsColleges] = useState<College[]>([]);
  const [studyColleges, setStudyColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 🔒 session cache
    const cached = sessionStorage.getItem("popular-colleges");

    if (cached) {
      const parsed = JSON.parse(cached);
      setMbbsColleges(parsed.mbbs);
      setStudyColleges(parsed.study);
      setLoading(false);
      return;
    }

    const fetchColleges = async () => {
      try {
        const res = await fetch("/api/colleges");
        const data = await res.json();

        const colleges: College[] = Array.isArray(data.colleges)
          ? data.colleges
          : [];

        const mbbs = colleges.filter(
          (c) => c.college_type?.toLowerCase() === "mbbs abroad"
        );

        const study = colleges.filter(
          (c) => c.college_type?.toLowerCase() === "study abroad"
        );

        setMbbsColleges(mbbs);
        setStudyColleges(study);

        // 💾 cache
        sessionStorage.setItem(
          "popular-colleges",
          JSON.stringify({ mbbs, study })
        );
      } catch (err) {
        console.error("Failed to fetch colleges", err);
        setMbbsColleges([]);
        setStudyColleges([]);
      } finally {
        setLoading(false);
      }
    };

    fetchColleges();
  }, []);

  const activeColleges =
    activeTab === "mbbs" ? mbbsColleges : studyColleges;

  return (
    <section className="bg-card py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <h2 className="text-center text-4xl font-bold text-foreground">
          Popular <span className="text-primary">Colleges</span>
        </h2>

        {/* Tabs */}
        <div className="mt-6 flex justify-center gap-8 border-b border-border">
          {(["mbbs", "study"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium ${
                activeTab === tab
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground"
              }`}
            >
              {tab === "mbbs" ? "MBBS Abroad" : "Study Abroad"}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? (
            <p className="col-span-full text-center text-muted-foreground">
              Loading colleges...
            </p>
          ) : activeColleges.length === 0 ? (
            <p className="col-span-full text-center text-muted-foreground">
              No colleges found
            </p>
          ) : (
            activeColleges.slice(0, 8).map((college) => (
              <div
                key={college._id}
                className="rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition"
              >
                <div className="relative h-40 w-full">
                  <Image
                    src={getImageSrc(college.image)}
                    alt={college.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4 text-center text-sm font-medium">
                  {college.name}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
