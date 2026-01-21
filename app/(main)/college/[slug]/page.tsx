"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Breadcrumb from "../components/Breadcrumb";
import CollegeHeader from "../components/CollegeHeader";
import NavigationTabs from "../components/NavigationTabs";
import WhatsNew from "../components/WhatsNew";
import LatestNews from "../components/LatestNews";
import AboutSection from "../components/AboutSection";
import HighlightsTable from "../components/HighlightsTable";
import GetStartedCard from "../components/GetStartedCard";
import ContactInfo from "../components/ContactInfo";
import { BookOpen, Calendar1, ChevronRight, Download, GraduationCap, MapPin, Phone, FileText, AlertCircle } from "lucide-react";

// Empty State Component
const EmptyState: React.FC<{ message?: string; icon?: React.ReactNode }> = ({ 
  message = "No information available", 
  icon = <FileText className="w-12 h-12" /> 
}) => {
  return (
    <div className="text-center py-12 text-muted-foreground">
      <div className="opacity-50 mb-4">{icon}</div>
      <p className="text-sm">{message}</p>
    </div>
  );
};

const CollegeDetailPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState("info");
  const [collegeData, setCollegeData] = useState<Record<string, any> | null>(null);
  const [availableTabs, setAvailableTabs] = useState<string[]>([]);

  // Mock data structure - replace with actual API call
  const mockCollegeData = {
    info: {
      name: "IIM Ahmedabad (IIMA): Fees, Cut Off, Placements 2025",
      location: "Ahmedabad, Gujarat",
      courseCount: 19,
      type: "Public/Government",
      established: "1961",
      ranking: "NIRF #1 (Management) 2025"
    },
    courses: {
      hasData: true,
      courses: [
        { name: "MBA", duration: "2 years", fees: "INR 30 LPA" },
        { name: "PGDM", duration: "1 year", fees: "INR 25 LPA" }
      ]
    },
    admissions: {
      hasData: true,
      exams: ["CAT", "GMAT"],
      lastDate: "December 31, 2025"
    },
    placements: {
      hasData: true,
      highest: "INR 1.1 Crore",
      average: "INR 30 LPA",
      companies: ["BCG", "TCS", "Goldman Sachs"]
    },
    cutoffs: {
      hasData: true,
      cat: "99.5 percentile",
      gmat: "700+"
    },
    scholarships: {
      hasData: false
    },
    rankings: {
      hasData: true,
      nirf: "#1",
      ft: "#43"
    },
    hostel: {
      hasData: true,
      capacity: "500+ students",
      facilities: ["WiFi", "Mess", "Gym"]
    },
    reviews: {
      hasData: false
    },
    gallery: {
      hasData: false
    },
    facilities: {
      hasData: true,
      items: ["Library", "Computer Lab", "Auditorium"]
    },
    faculty: {
      hasData: true,
      count: "100+",
      phd: "90%"
    },
    news: {
      hasData: true,
      articles: [
        { title: "New MBA program launched", date: "2025-01-01" }
      ]
    },
    compare: {
      hasData: false
    }
  };

  // Determine available tabs based on data availability
  const getAvailableTabs = (data: Record<string, any> | null) => {
    const allTabs = [
      { id: "info", label: "Info", required: true },
      { id: "courses", label: "Courses & Fees", required: false },
      { id: "admissions", label: "Admissions", required: false },
      { id: "placements", label: "Placements", required: false },
      { id: "cutoffs", label: "Cutoffs", required: false },
      { id: "scholarships", label: "Scholarships", required: false },
      { id: "rankings", label: "Rankings", required: false },
      { id: "hostel", label: "Hostel", required: false },
      { id: "reviews", label: "Reviews", required: false },
      { id: "gallery", label: "Gallery", required: false },
      { id: "facilities", label: "Facilities", required: false },
      { id: "faculty", label: "Faculty", required: false },
      { id: "news", label: "News", required: false },
      { id: "compare", label: "Compare", required: false }
    ];

    return allTabs.filter(tab => {
      if (tab.required) return true;
      if (!data) return false;
      
      const tabData = data[tab.id];
      if (!tabData) return false;
      
      // Check if tab has meaningful data
      if (tabData.hasData === false) return false;
      if (Array.isArray(tabData) && tabData.length === 0) return false;
      if (typeof tabData === 'object' && Object.keys(tabData).length === 0) return false;
      
      return true;
    }).map(tab => tab.label);
  };

  // Function to generate dummy data for testing
  const generateDummyData = () => {
    return {
      info: {
        name: "Sample College",
        location: "Sample Location",
        courseCount: 0,
        type: "Private",
        established: "2020",
        ranking: "Not Ranked"
      },
      courses: { hasData: false },
      admissions: { hasData: false },
      placements: { hasData: false },
      cutoffs: { hasData: false },
      scholarships: { hasData: false },
      rankings: { hasData: false },
      hostel: { hasData: false },
      reviews: { hasData: false },
      gallery: { hasData: false },
      facilities: { hasData: false },
      faculty: { hasData: false },
      news: { hasData: false },
      compare: { hasData: false }
    };
  };

  // Function to demonstrate different tab scenarios
  const getDemoData = (scenario: string) => {
    switch (scenario) {
      case 'minimal':
        return generateDummyData();
      case 'partial':
        return {
          ...generateDummyData(),
          info: mockCollegeData.info,
          courses: mockCollegeData.courses,
          news: mockCollegeData.news
        };
      case 'full':
        return mockCollegeData;
      default:
        return mockCollegeData;
    }
  };

  useEffect(() => {
    // Simulate API call - you can change the scenario here
    const scenario = 'partial'; // Change to 'minimal', 'partial', or 'full'
    const dataToLoad = getDemoData(scenario);
    
    setTimeout(() => {
      setCollegeData(dataToLoad);
      const tabs = getAvailableTabs(dataToLoad);
      setAvailableTabs(tabs);
    }, 500);
  }, []);

  const breadcrumbItems = [
    { label: "Home", href: "#" },
    { label: "IIMA", href: "#" },
    { label: "College Info", isActive: true },
  ];

  const whatsNewItems = [
    {
      date: "26 Dec, 2025",
      content: "CAT 2025 Result has been announced. Candidates can download their scorecards from <a href='#' class='text-primary hover:underline'>iimcat.ac.in</a>. Also, students can use the KollegeApply's <a href='#' class='text-primary hover:underline font-semibold'>CAT College Predictor</a> to check their admission chances.",
    },
    {
      date: "13 Nov, 2025",
      content: "IIM Ahmedabad has introduced India's first two-year Blended MBA Programme in Business Analytics & AI. For the 2026 session (Round 1), the last date to apply is December 7, and the admit cards will be released on December 11. The IIMA test is scheduled to take place on December 14, 2025.",
    },
  ];

  const newsArticles = [
    {
      title: "Is XAT Tougher Than CAT? Check Full Comparison, Key...",
      date: "10 Nov, 2025",
    },
    {
      title: "Top MBA Colleges in India 2025 - Fees, Ranking, Exa...",
      date: "22 Sept, 2025",
    },
    {
      title: "IIM Ahmedabad MBA Placements 2025: BFSI Offers...",
      date: "20 Sept, 2025",
    },
    {
      title: "Top 10 IIMs in India: Rankings, Courses and Fee...",
      date: "16 Sept, 2025",
    },
  ];

  const aboutParagraphs = [
    "Indian Institute of Management Ahmedabad, famously known as IIM Ahmedabad or IIMA. It was established in <span class='font-semibold'>1961</span> under the Government of India in Vastrapur, Ahmedabad. IIMA is an institute of National Importance and has been accredited by the European Foundation for Management Development (EFMD) as the first B School in the year of 2003.",
    "IIM Ahmedabad Ranks #1 in India by the NIRF Ranking 2025, #1 amongst B-Schools in India by the Businessworld since 2024, #43 for IIMA Executive Education by Financial Times in 2024, #1 for IIMA 1 Year MBA program by Financial Times Times Global MBA Ranking 2025.",
    "IIMA offers an MBA course with 4 different specialisations, such as Food and Agriculture Management, Post Graduate Program in Management for Executive, and Blended Postgraduate Program in Management. Additionally, IIM Ahmedabad also offers an ePost Graduate Diploma in Advanced Business Analytics. IIM Ahmedabad Free Courses include online courses at EDX in Marketing, Finance, HR, Product Development, operations, and Analytics.",
    "Admission to IIM Ahmedabad is based on CAT entrance exam scores. IIM Ahmedabad PGP 2023-25 Batch size is <span class='font-semibold'>404 students</span> and <span class='font-semibold'>47</span> for the FABM program, with an average work experience of 26 months. IIM Ahmedabad Highest Package reached this year is <span class='font-semibold'>INR 1.1 Crore Per Annum</span>, while the average package stood at <span class='font-semibold'>INR 30 LPA</span>. Some of the IIMA Top Recruiters were Boston Consulting Group, TCS, Goldman Sachs, etc.",
  ];

  const highlights = [
    { parameter: "Founded Year", value: "1961" },
    {
      parameter: "Exams Accepted",
      value: "UGC NET, GRE, GMAT +2 more",
      isLink: true,
      links: [
        { text: "UGC NET", href: "#" },
        { text: "GRE", href: "#" },
        { text: "GMAT", href: "#" },
      ],
    },
    {
      parameter: "Courses Offered",
      value: "5 Degrees (19 Courses)",
      isLink: true,
      links: [{ text: "5 Degrees (19 Courses)", href: "#" }],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Breadcrumb items={breadcrumbItems} />

      <CollegeHeader
        name="IIM Ahmedabad (IIMA): Fees, Cut Off, Placements 2025"
        location="Ahmedabad, Gujarat"
        courseCount={19}
        type="Public/Government"
        established="1961"
        ranking="NIRF #1 (Management) 2025"
        onBrochureClick={() => console.log("Brochure clicked")}
        onApplyClick={() => console.log("Apply clicked")}
      />

      <NavigationTabs
        tabs={availableTabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Loading State */}
      {availableTabs.length === 0 && (
        <div className="max-w-7xl mx-auto px-8 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading college information...</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      {availableTabs.length > 0 && (
        <div className="max-w-7xl mx-auto px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Tab-specific content */}
              {activeTab === "info" && (
                <>
                  {/* Last Updated */}
                  <div className="text-sm text-foreground">
                    • Updated on <span className="font-semibold">26 Dec, 2025</span>{" "}
                    by{" "}
                    <span className="text-primary font-semibold">Shivam Kumar</span>
                  </div>

                  <WhatsNew newsItems={whatsNewItems} />

                  <LatestNews articles={newsArticles} />

                  <AboutSection paragraphs={aboutParagraphs} />

                  <HighlightsTable highlights={highlights} />
                </>
              )}

              {activeTab === "courses & fees" && (
                <div className="bg-card rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-4">Courses & Fees</h3>
                  {collegeData?.courses?.courses ? (
                    <div className="space-y-4">
                      {collegeData.courses.courses.map((course: Record<string, string>, index: number) => (
                        <div key={index} className="border rounded-lg p-4">
                          <h4 className="font-semibold text-lg">{course.name}</h4>
                          <p className="text-muted-foreground">Duration: {course.duration}</p>
                          <p className="text-primary font-semibold">Fees: {course.fees}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState message="No course information available" />
                  )}
                </div>
              )}

              {activeTab === "admissions" && (
                <div className="bg-card rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-4">Admissions</h3>
                  {collegeData?.admissions?.hasData ? (
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Accepted Exams</h4>
                        <div className="flex gap-2">
                          {collegeData.admissions.exams?.map((exam: string, index: number) => (
                            <span key={index} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                              {exam}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Last Date to Apply</h4>
                        <p className="text-muted-foreground">{collegeData.admissions.lastDate}</p>
                      </div>
                    </div>
                  ) : (
                    <EmptyState message="No admission information available" />
                  )}
                </div>
              )}

              {activeTab === "placements" && (
                <div className="bg-card rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-4">Placements</h3>
                  {collegeData?.placements?.hasData ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-primary/10 p-4 rounded-lg">
                          <h4 className="font-semibold text-primary">Highest Package</h4>
                          <p className="text-2xl font-bold">{collegeData.placements.highest}</p>
                        </div>
                        <div className="bg-primary/10 p-4 rounded-lg">
                          <h4 className="font-semibold text-primary">Average Package</h4>
                          <p className="text-2xl font-bold">{collegeData.placements.average}</p>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Top Recruiters</h4>
                        <div className="flex flex-wrap gap-2">
                          {collegeData.placements.companies?.map((company: string, index: number) => (
                            <span key={index} className="bg-background border px-3 py-1 rounded-full text-sm">
                              {company}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <EmptyState message="No placement information available" />
                  )}
                </div>
              )}

              {/* Add more tab content as needed */}
              {!["info", "courses & fees", "admissions", "placements"].includes(activeTab) && (
                <div className="bg-card rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-4 capitalize">{activeTab}</h3>
                  <EmptyState message={`Detailed ${activeTab} information coming soon...`} />
                </div>
              )}
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              <GetStartedCard
                onEnquiryClick={() => console.log("Enquiry clicked")}
                onBrochureClick={() => console.log("Brochure clicked")}
                onApplyClick={() => console.log("Apply clicked")}
              />

              <ContactInfo
                mapImageUrl="https://maps.googleapis.com/maps/api/staticmap?center=Vastrapur,Ahmedabad,Gujarat&zoom=13&size=400x300&key=YOUR_API_KEY"
                address="Vastrapur, Ahmedabad, Gujarat - 380015"
                pincode="380015"
                phone="79XXXXXXX56"
                phoneNote="for general query"
                onViewMapClick={() => console.log("View map clicked")}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollegeDetailPage;