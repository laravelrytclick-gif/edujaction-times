"use client";

import React, { useEffect, useState } from "react";

type TabType = "mbbs" | "study";

const PopularDestinations = () => {
  const [mbbsDestinations, setMbbsDestinations] = useState<string[]>([]);
  const [studyDestinations, setStudyDestinations] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<TabType>("mbbs");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 🔒 SESSION CACHE (prevents repeat API hits)
    const cached = sessionStorage.getItem("popular-destinations");

    if (cached) {
      const parsed = JSON.parse(cached);
      setMbbsDestinations(parsed.mbbs);
      setStudyDestinations(parsed.study);
      setLoading(false);
      return;
    }

    const fetchDestinations = async () => {
      try {
        const res = await fetch("/api/colleges");
        const data = await res.json();

        const colleges = Array.isArray(data.colleges)
          ? data.colleges
          : [];

        const mbbs = colleges
          .filter(
            (c: any) =>
              c.college_type?.toLowerCase() === "mbbs abroad"
          )
          .map((c: any) => c.name);

        const study = colleges
          .filter(
            (c: any) =>
              c.college_type?.toLowerCase() === "study abroad"
          )
          .map((c: any) => c.name);

        setMbbsDestinations(mbbs);
        setStudyDestinations(study);

        // 💾 save to session cache
        sessionStorage.setItem(
          "popular-destinations",
          JSON.stringify({ mbbs, study })
        );
      } catch (err) {
        console.error("Error fetching destinations:", err);
        setMbbsDestinations([]);
        setStudyDestinations([]);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  const activeDestinations =
    activeTab === "mbbs" ? mbbsDestinations : studyDestinations;

  return (
    <section className="py-16 px-4 bg-card text-center">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-8">
          Popular <span className="text-primary">Destinations</span>
        </h2>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-6 mb-10 border-b w-fit mx-auto px-4">
          {(["mbbs", "study"] as const).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`pb-3 text-lg font-medium relative transition ${
                activeTab === key
                  ? "text-primary"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              {key === "mbbs" ? "MBBS Abroad" : "Study Abroad"}
              {activeTab === key && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" />
              )}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
          {loading ? (
            <p className="col-span-full text-muted-foreground">
              Loading destinations...
            </p>
          ) : activeDestinations.length === 0 ? (
            <p className="col-span-full text-muted-foreground">
              No destinations found
            </p>
          ) : (
            activeDestinations.map((destination, index) => (
              <div
                key={`${activeTab}-${index}`}
                className="px-6 py-4 rounded-lg border bg-background text-base font-medium hover:bg-primary hover:text-primary-foreground transition cursor-pointer shadow-sm hover:shadow-md"
              >
                {destination}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;
