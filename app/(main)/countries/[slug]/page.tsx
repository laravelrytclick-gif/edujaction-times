"use client";

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { MapPin, Globe, GraduationCap, Users, TrendingUp, Calendar, BookOpen } from 'lucide-react';

interface CountryData {
  name: string;
  fullName: string;
  flag: string;
  capital: string;
  population: string;
  currency: string;
  language: string;
  universities: Array<{
    name: string;
    location: string;
    ranking: string;
  }>;
  popularCourses: string[];
  costOfLiving: {
    monthly: string;
    currency: string;
  };
  visaProcess: string;
  lastUpdated: string;
  updatedBy: string;
}

const countryDataMap: Record<string, CountryData> = {
  "usa": {
    name: "USA",
    fullName: "United States of America",
    flag: "🇺🇸",
    capital: "Washington D.C.",
    population: "331.9 million",
    currency: "USD ($)",
    language: "English",
    universities: [
      { name: "Harvard University", location: "Cambridge, MA", ranking: "#2 Global" },
      { name: "Stanford University", location: "Stanford, CA", ranking: "#3 Global" },
      { name: "MIT", location: "Cambridge, MA", ranking: "#1 Global" },
      { name: "University of California, Berkeley", location: "Berkeley, CA", ranking: "#10 Global" }
    ],
    popularCourses: ["Computer Science", "Business Administration", "Engineering", "Data Science", "Medicine"],
    costOfLiving: { monthly: "$1,200 - $2,500", currency: "USD" },
    visaProcess: "F1 Student Visa",
    lastUpdated: "15 Jan, 2026",
    updatedBy: "Sarah Johnson"
  },
  "uk": {
    name: "UK",
    fullName: "United Kingdom",
    flag: "🇬🇧",
    capital: "London",
    population: "67.9 million",
    currency: "GBP (£)",
    language: "English",
    universities: [
      { name: "University of Oxford", location: "Oxford", ranking: "#1 Global" },
      { name: "University of Cambridge", location: "Cambridge", ranking: "#2 Global" },
      { name: "Imperial College London", location: "London", ranking: "#8 Global" },
      { name: "UCL", location: "London", ranking: "#9 Global" }
    ],
    popularCourses: ["Business Studies", "Engineering", "Medicine", "Law", "Arts"],
    costOfLiving: { monthly: "£1,000 - £1,800", currency: "GBP" },
    visaProcess: "Student Route Visa",
    lastUpdated: "12 Jan, 2026",
    updatedBy: "Michael Chen"
  },
  "canada": {
    name: "Canada",
    fullName: "Canada",
    flag: "🇨🇦",
    capital: "Ottawa",
    population: "38.2 million",
    currency: "CAD ($)",
    language: "English, French",
    universities: [
      { name: "University of Toronto", location: "Toronto, ON", ranking: "#21 Global" },
      { name: "University of British Columbia", location: "Vancouver, BC", ranking: "#40 Global" },
      { name: "McGill University", location: "Montreal, QC", ranking: "#49 Global" },
      { name: "University of Montreal", location: "Montreal, QC", ranking: "#111 Global" }
    ],
    popularCourses: ["Engineering", "Computer Science", "Business", "Health Sciences", "Environmental Studies"],
    costOfLiving: { monthly: "$1,000 - $1,800", currency: "CAD" },
    visaProcess: "Study Permit",
    lastUpdated: "10 Jan, 2026",
    updatedBy: "Emma Wilson"
  },
  "australia": {
    name: "Australia",
    fullName: "Australia",
    flag: "🇦🇺",
    capital: "Canberra",
    population: "25.7 million",
    currency: "AUD ($)",
    language: "English",
    universities: [
      { name: "University of Melbourne", location: "Melbourne, VIC", ranking: "#14 Global" },
      { name: "University of Sydney", location: "Sydney, NSW", ranking: "#19 Global" },
      { name: "Australian National University", location: "Canberra, ACT", ranking: "#30 Global" },
      { name: "University of Queensland", location: "Brisbane, QLD", ranking: "#50 Global" }
    ],
    popularCourses: ["Business", "Engineering", "Medicine", "Information Technology", "Environmental Science"],
    costOfLiving: { monthly: "$1,500 - $2,500", currency: "AUD" },
    visaProcess: "Student Visa (Subclass 500)",
    lastUpdated: "14 Jan, 2026",
    updatedBy: "James Brown"
  },
  "germany": {
    name: "Germany",
    fullName: "Germany",
    flag: "🇩🇪",
    capital: "Berlin",
    population: "83.2 million",
    currency: "EUR (€)",
    language: "German",
    universities: [
      { name: "Technical University of Munich", location: "Munich", ranking: "#37 Global" },
      { name: "Ludwig Maximilian University of Munich", location: "Munich", ranking: "#32 Global" },
      { name: "Heidelberg University", location: "Heidelberg", ranking: "#42 Global" },
      { name: "KIT, Karlsruhe Institute of Technology", location: "Karlsruhe", ranking: "#45 Global" }
    ],
    popularCourses: ["Engineering", "Business Administration", "Medicine", "Computer Science", "Natural Sciences"],
    costOfLiving: { monthly: "€800 - €1,200", currency: "EUR" },
    visaProcess: "Student Visa",
    lastUpdated: "11 Jan, 2026",
    updatedBy: "Anna Schmidt"
  },
  "france": {
    name: "France",
    fullName: "France",
    flag: "🇫🇷",
    capital: "Paris",
    population: "67.4 million",
    currency: "EUR (€)",
    language: "French",
    universities: [
      { name: "Sorbonne University", location: "Paris", ranking: "#60 Global" },
      { name: "École Polytechnique", location: "Palaiseau", ranking: "#40 Global" },
      { name: "École Normale Supérieure", location: "Paris", ranking: "#69 Global" },
      { name: "University of Paris-Saclay", location: "Saclay", ranking: "#86 Global" }
    ],
    popularCourses: ["Business", "Engineering", "Arts", "Science", "Literature"],
    costOfLiving: { monthly: "€900 - €1,400", currency: "EUR" },
    visaProcess: "Student Visa",
    lastUpdated: "13 Jan, 2026",
    updatedBy: "Pierre Dubois"
  },
  "netherlands": {
    name: "Netherlands",
    fullName: "Netherlands",
    flag: "🇳🇱",
    capital: "Amsterdam",
    population: "17.4 million",
    currency: "EUR (€)",
    language: "Dutch",
    universities: [
      { name: "Delft University of Technology", location: "Delft", ranking: "#47 Global" },
      { name: "University of Amsterdam", location: "Amsterdam", ranking: "#58 Global" },
      { name: "Eindhoven University of Technology", location: "Eindhoven", ranking: "#99 Global" },
      { name: "Utrecht University", location: "Utrecht", ranking: "#52 Global" }
    ],
    popularCourses: ["Engineering", "Business", "Social Sciences", "Life Sciences", "Economics"],
    costOfLiving: { monthly: "€900 - €1,300", currency: "EUR" },
    visaProcess: "Student Visa",
    lastUpdated: "9 Jan, 2026",
    updatedBy: "Sophie van der Berg"
  },
  "new-zealand": {
    name: "New Zealand",
    fullName: "New Zealand",
    flag: "🇳🇿",
    capital: "Wellington",
    population: "5.1 million",
    currency: "NZD ($)",
    language: "English",
    universities: [
      { name: "University of Auckland", location: "Auckland", ranking: "#85 Global" },
      { name: "University of Otago", location: "Dunedin", ranking: "#194 Global" },
      { name: "Victoria University of Wellington", location: "Wellington", ranking: "#236 Global" },
      { name: "University of Canterbury", location: "Christchurch", ranking: "#258 Global" }
    ],
    popularCourses: ["Engineering", "Business", "Science", "Agriculture", "Tourism"],
    costOfLiving: { monthly: "$1,200 - $1,800", currency: "NZD" },
    visaProcess: "Student Visa",
    lastUpdated: "8 Jan, 2026",
    updatedBy: "David Thompson"
  },
  "russia": {
    name: "Russia",
    fullName: "Russia",
    flag: "🇷🇺",
    capital: "Moscow",
    population: "144.1 million",
    currency: "RUB (₽)",
    language: "Russian",
    universities: [
      { name: "Lomonosov Moscow State University", location: "Moscow", ranking: "#75 Global" },
      { name: "Saint Petersburg State University", location: "Saint Petersburg", ranking: "#234 Global" }
    ],
    popularCourses: ["Medicine", "Engineering", "IT", "Economics"],
    costOfLiving: { monthly: "$300 - $600", currency: "USD" },
    visaProcess: "Student Visa",
    lastUpdated: "16 Jan, 2026",
      updatedBy: "AI Assistant"
    },
  "georgia": {
    name: "Georgia",
    fullName: "Georgia",
    flag: "🇬🇪",
    capital: "Tbilisi",
    population: "3.7 million",
    currency: "GEL (₾)",
    language: "Georgian",
    universities: [
      { name: "Tbilisi State Medical University", location: "Tbilisi", ranking: "N/A" }
    ],
    popularCourses: ["Medicine", "Dentistry", "Nursing"],
    costOfLiving: { monthly: "$300 - $500", currency: "USD" },
    visaProcess: "Student Visa",
    lastUpdated: "16 Jan, 2026",
      updatedBy: "AI Assistant"
    },
  "kazakhstan": {
    name: "Kazakhstan",
    fullName: "Kazakhstan",
    flag: "🇰🇿",
    capital: "Nur-Sultan",
    population: "18.8 million",
    currency: "KZT (₸)",
    language: "Kazakh, Russian",
    universities: [
      { name: "Al-Farabi Kazakh National University", location: "Almaty", ranking: "#207 Global" }
    ],
    popularCourses: ["Medicine", "Engineering", "IT"],
    costOfLiving: { monthly: "$300 - $500", currency: "USD" },
    visaProcess: "Student Visa",
    lastUpdated: "16 Jan, 2026",
      updatedBy: "AI Assistant"
    },
  "kyrgyzstan": {
    name: "Kyrgyzstan",
    fullName: "Kyrgyzstan",
    flag: "🇰🇬",
    capital: "Bishkek",
    population: "6.6 million",
    currency: "KGS (с)",
    language: "Kyrgyz, Russian",
    universities: [
      { name: "Kyrgyz State Medical Academy", location: "Bishkek", ranking: "N/A" }
    ],
    popularCourses: ["Medicine", "Dentistry", "International Relations"],
    costOfLiving: { monthly: "$200 - $400", currency: "USD" },
    visaProcess: "Student Visa",
    lastUpdated: "16 Jan, 2026",
      updatedBy: "AI Assistant"
    },
  "egypt": {
    name: "Egypt",
    fullName: "Egypt",
    flag: "🇪🇬",
    capital: "Cairo",
    population: "104 million",
    currency: "EGP (E£)",
    language: "Arabic",
    universities: [
      { name: "Cairo University", location: "Cairo", ranking: "#401-500 Global" }
    ],
    popularCourses: ["Medicine", "Engineering", "Archaeology"],
    costOfLiving: { monthly: "$250 - $450", currency: "USD" },
    visaProcess: "Student Visa",
    lastUpdated: "16 Jan, 2026",
      updatedBy: "AI Assistant"
    },
  "uzbekistan": {
    name: "Uzbekistan",
    fullName: "Uzbekistan",
    flag: "🇺🇿",
    capital: "Tashkent",
    population: "35 million",
    currency: "UZS",
    language: "Uzbek",
    universities: [
      { name: "National University of Uzbekistan", location: "Tashkent", ranking: "N/A" }
    ],
    popularCourses: ["Medicine", "Engineering", "Agriculture"],
    costOfLiving: { monthly: "$200 - $400", currency: "USD" },
    visaProcess: "Student Visa",
    lastUpdated: "16 Jan, 2026",
      updatedBy: "AI Assistant"
    },
  "philippines": {
    name: "Philippines",
    fullName: "Philippines",
    flag: "🇵🇭",
    capital: "Manila",
    population: "113.9 million",
    currency: "PHP (₱)",
    language: "Filipino, English",
    universities: [
      { name: "University of the Philippines", location: "Quezon City", ranking: "#401-500 Global" }
    ],
    popularCourses: ["Medicine", "Nursing", "IT"],
    costOfLiving: { monthly: "$300 - $600", currency: "USD" },
    visaProcess: "Student Visa",
    lastUpdated: "16 Jan, 2026",
      updatedBy: "AI Assistant"
    },
  "bangladesh": {
    name: "Bangladesh",
    fullName: "Bangladesh",
    flag: "🇧🇩",
    capital: "Dhaka",
    population: "169.4 million",
    currency: "BDT (৳)",
    language: "Bengali",
    universities: [
      { name: "University of Dhaka", location: "Dhaka", ranking: "#801-1000 Global" }
    ],
    popularCourses: ["Medicine", "Engineering", "Business Studies"],
    costOfLiving: { monthly: "$200 - $400", currency: "USD" },
    visaProcess: "Student Visa",
    lastUpdated: "16 Jan, 2026",
    updatedBy: "AI Assistant"
  }
};

export default function CountryDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [activeTab, setActiveTab] = useState('overview');

  const countryData = countryDataMap[slug];

  if (!countryData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Country Not Found</h1>
          <p className="text-muted-foreground">The country you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'universities', label: 'Universities' },
    { id: 'courses', label: 'Popular Courses' },
    { id: 'cost', label: 'Cost & Living' },
    { id: 'visa', label: 'Visa Process' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-card border-b">
        <div className="max-w-7xl mx-auto px-6 py-3 text-sm text-card-foreground">
          Home &gt; Countries &gt; {countryData.name}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header Card */}
            <div className="bg-card rounded-lg shadow-sm p-6 mb-6">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="text-6xl flex-shrink-0">{countryData.flag}</div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-card-foreground mb-2">
                    Study in {countryData.fullName}
                  </h1>
                  <div className="text-sm text-card-foreground mb-4">
                    Updated on {countryData.lastUpdated} by {countryData.updatedBy}
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>Capital: {countryData.capital}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-primary" />
                      <span>Population: {countryData.population}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-primary" />
                      <span>Language: {countryData.language}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2 w-full sm:w-auto">
                  <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-medium">
                    Explore Universities
                  </button>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-card rounded-lg shadow-sm mb-6 overflow-hidden">
              <div className="flex border-b overflow-x-auto no-scrollbar">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                      activeTab === tab.id
                        ? 'text-primary border-b-2 border-primary bg-primary/5'
                        : 'text-card-foreground hover:bg-primary/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content Area */}
            <div className="bg-card rounded-lg shadow-sm p-6">
              {activeTab === 'overview' && (
                <div>
                  <h2 className="text-xl font-bold mb-4">About {countryData.fullName}</h2>
                  <p className="text-foreground leading-relaxed mb-4">
                    {countryData.fullName} is a leading destination for international students seeking quality education.
                    With world-renowned universities and a rich cultural heritage, it offers excellent opportunities
                    for academic growth and career development.
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                    <div className="text-center p-4 bg-background rounded-lg">
                      <GraduationCap className="w-8 h-8 text-primary mx-auto mb-2" />
                      <div className="font-semibold">{countryData.universities.length}+</div>
                      <div className="text-sm text-muted-foreground">Universities</div>
                    </div>
                    <div className="text-center p-4 bg-background rounded-lg">
                      <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                      <div className="font-semibold">{countryData.popularCourses.length}+</div>
                      <div className="text-sm text-muted-foreground">Courses</div>
                    </div>
                    <div className="text-center p-4 bg-background rounded-lg">
                      <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
                      <div className="font-semibold">High</div>
                      <div className="text-sm text-muted-foreground">Employability</div>
                    </div>
                    <div className="text-center p-4 bg-background rounded-lg">
                      <BookOpen className="w-8 h-8 text-primary mx-auto mb-2" />
                      <div className="font-semibold">Quality</div>
                      <div className="text-sm text-muted-foreground">Education</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'universities' && (
                <div>
                  <h2 className="text-xl font-bold mb-4">Top Universities in {countryData.name}</h2>
                  <div className="space-y-4">
                    {countryData.universities.map((university, i) => (
                      <div key={i} className="border p-4 rounded-lg flex justify-between items-center bg-background hover:shadow-md transition-shadow">
                        <div>
                          <h4 className="font-bold text-lg">{university.name}</h4>
                          <p className="text-sm text-muted-foreground">{university.location}</p>
                        </div>
                        <div className="text-primary font-semibold text-sm">{university.ranking}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'courses' && (
                <div>
                  <h2 className="text-xl font-bold mb-4">Popular Courses in {countryData.name}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {countryData.popularCourses.map((course, i) => (
                      <div key={i} className="p-4 bg-background rounded-lg border">
                        <h4 className="font-semibold">{course}</h4>
                        <p className="text-sm text-muted-foreground mt-1">High demand field with excellent career prospects</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'cost' && (
                <div>
                  <h2 className="text-xl font-bold mb-4">Cost of Living in {countryData.name}</h2>
                  <div className="space-y-4">
                    <div className="p-4 bg-background rounded-lg border">
                      <h4 className="font-semibold mb-2">Monthly Living Expenses</h4>
                      <p className="text-2xl font-bold text-primary">{countryData.costOfLiving.monthly}</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        This includes accommodation, food, transportation, and other daily expenses.
                        Actual costs may vary based on lifestyle and location.
                      </p>
                    </div>
                    <div className="p-4 bg-background rounded-lg border">
                      <h4 className="font-semibold mb-2">Additional Costs</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Tuition fees vary by university and program</li>
                        <li>• Health insurance (mandatory)</li>
                        <li>• Books and study materials</li>
                        <li>• Visa and application fees</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'visa' && (
                <div>
                  <h2 className="text-xl font-bold mb-4">Visa Process for {countryData.name}</h2>
                  <div className="space-y-4">
                    <div className="p-4 bg-background rounded-lg border">
                      <h4 className="font-semibold mb-2">Student Visa Type</h4>
                      <p className="text-lg font-medium text-primary">{countryData.visaProcess}</p>
                    </div>
                    <div className="p-4 bg-background rounded-lg border">
                      <h4 className="font-semibold mb-2">Basic Requirements</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• University acceptance letter</li>
                        <li>• Proof of financial support</li>
                        <li>• Health insurance</li>
                        <li>• Valid passport</li>
                        <li>• Medical certificate</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-background rounded-lg border">
                      <h4 className="font-semibold mb-2">Processing Time</h4>
                      <p className="text-sm text-muted-foreground">
                        Visa processing typically takes 4-8 weeks. Apply well in advance of your intended travel date.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg shadow-sm p-6 mb-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Key Information
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm">Currency</span>
                  <span className="font-semibold">{countryData.currency}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm">Capital</span>
                  <span className="font-semibold">{countryData.capital}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm">Language</span>
                  <span className="font-semibold">{countryData.language}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm">Population</span>
                  <span className="font-semibold">{countryData.population}</span>
                </div>
              </div>
            </div>

            <div className="bg-primary text-primary-foreground rounded-lg p-6 text-center">
              <GraduationCap className="w-8 h-8 mx-auto mb-4" />
              <h3 className="font-bold text-lg">Need Guidance?</h3>
              <p className="text-sm mb-4 opacity-90">Get expert advice on studying in {countryData.name}</p>
              <button className="bg-white text-primary px-6 py-2 rounded-full font-bold w-full">
                Get Free Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
