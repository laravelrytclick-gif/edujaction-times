"use client";
import React, { useEffect, useState } from "react";

const ExamGuidance = () => {
  const [exams, setExams] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"study" | "mbbs">("study");

useEffect(() => {
  const fetchExams = async () => {
    try {
      const category =
        activeTab === "study" ? "STUDY_ABROAD" : "MBBS";

      const response = await fetch(
        `/api/exams?category=${category}`
      );

      const data = await response.json();

      console.log("Fetched exams:", data.exams);

      setExams(data.exams?.map((e: any) => e.name) || []);
    } catch (error) {
      console.error("Error fetching exams:", error);
    }
  };

  fetchExams();
}, [activeTab]);


  return (
    <section className="bg-card py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center text-4xl font-bold mb-8">
          Exam <span className="text-primary">Preparation Guidance</span>
        </h2>

        {/* Tabs */}
        <div className="flex justify-center gap-8 mb-12 border-b">
          <button
            onClick={() => setActiveTab("study")}
            className={`pb-3 ${
              activeTab === "study"
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground"
            }`}
          >
            Study Abroad
          </button>

          <button
            onClick={() => setActiveTab("mbbs")}
            className={`pb-3 ${
              activeTab === "mbbs"
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground"
            }`}
          >
            MBBS Abroad
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exams.length ? (
            exams.map((exam) => (
              <div
                key={exam}
                className="px-6 py-4 border rounded-lg text-center font-semibold hover:border-primary"
              >
                {exam}
              </div>
            ))
          ) : (
            <p className="text-center col-span-full text-muted-foreground">
              No exams found
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default ExamGuidance;
