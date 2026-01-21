"use client";

import Image from "next/image";
import { useState } from "react";

// Countries for MBBS Abroad
const mbbsCountries = [
  "Russia",
  "Georgia",
  "Kazakhstan",
  "Kyrgyzstan",
  "Egypt",
  "Uzbekistan",
  "Philippines",
  "Bangladesh",
];

// Countries for Study Abroad
const studyCountries = [
  "USA",
  "UK",
  "Canada",
  "Australia",
  "Germany",
  "Ireland",
];

// MBBS Abroad colleges (Medical colleges)
const mbbsColleges = [
  {
    name: "Omsk State Medical University",
    image:
      "https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg",
  },
  {
    name: "Kazan State Medical University",
    image:
      "https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg",
  },
  {
    name: "Irkutsk State Medical University",
    image:
      "https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg",
  },
  {
    name: "North Ossetian State Medical Academy",
    image:
      "https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg",
  },
  {
    name: "Kemerovo State Medical University",
    image:
      "https://images.pexels.com/photos/207684/pexels-photo-207684.jpeg",
  },
  {
    name: "Tambov State University",
    image:
      "https://images.pexels.com/photos/210617/pexels-photo-210617.jpeg",
  },
];

// Study Abroad colleges (General universities)
const studyColleges = [
  {
    name: "Harvard University",
    image:
      "https://images.pexels.com/photos/37347/office-sky-building-work.jpg",
  },
  {
    name: "Stanford University",
    image:
      "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg",
  },
  {
    name: "MIT - Massachusetts Institute of Technology",
    image:
      "https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg",
  },
  {
    name: "University of Oxford",
    image:
      "https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg",
  },
  {
    name: "University of Cambridge",
    image:
      "https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg",
  },
  {
    name: "ETH Zurich",
    image:
      "https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg",
  },
];

export default function PopularColleges() {
  const [activeTab, setActiveTab] = useState("MBBS Abroad");

  // Determine which countries to display based on active tab
  const displayedCountries = activeTab === "MBBS Abroad" ? mbbsCountries : studyCountries;

  return (
    <section className="bg-card py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <h2 className="text-center text-4xl font-bold text-foreground">
          Popular <span className="text-primary">Colleges</span>
        </h2>

        {/* Tabs */}
        <div className="mt-6 flex justify-center gap-8 border-b border-border">
          { ["MBBS Abroad", "Study Abroad"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium ${
                activeTab === tab
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Countries */}
        <div className="mt-10 flex items-center justify-center gap-6 flex-wrap">
          {displayedCountries.map((country) => (
            <div
              key={country}
              className="px-4 py-2 rounded-full border border-border bg-background text-sm font-medium text-foreground hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
            >
              {country}
            </div>
          ))}
        </div>

        {/* Colleges Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {(activeTab === "MBBS Abroad" ? mbbsColleges : studyColleges).map((college) => (
            <div
              key={college.name}
              className="rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition"
            >
              <div className="relative h-40 w-full">
                <Image
                  src={college.image}
                  alt={college.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 text-center text-sm font-medium">
                {college.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
