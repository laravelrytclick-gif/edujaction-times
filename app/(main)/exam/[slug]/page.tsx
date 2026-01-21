"use client";

import React, { useState } from 'react';
import { Calendar, Phone, BookOpen, FileText, Award, Building2, Users, MapPin, ChevronRight } from 'lucide-react';
import { useParams } from 'next/navigation';

// Types
interface College {
  name: string;
  location: string;
  rank: string;
  cutoff: string;
}

interface ExamData {
  name: string;
  fullName: string;
  logo: string;
  examDate: string;
  test1Date: string;
  test2Date: string;
  admitCardDate: string;
  resultDate: string;
  weightage: Record<string, string>;
  updatedOn: string;
  updatedBy: string;
  colleges: College[];
}

const examDataMap: Record<string, ExamData> = {
  "slat-exam": {
    name: "SLAT 2026",
    fullName: "Symbiosis Law Admission Test",
    logo: "🎓",
    examDate: "30 Dec '25",
    test1Date: "December 20, 2025",
    test2Date: "December 28, 2025",
    admitCardDate: "December 18, 2025",
    resultDate: "January 15, 2026",
    weightage: { slat: "70%", pi: "30%" },
    updatedOn: "19 Dec, 2025",
    updatedBy: "Amrita Das",
    colleges: [
      { name: "Symbiosis Law School, Pune", location: "Pune, Maharashtra", rank: "1", cutoff: "85+ percentile" },
      { name: "Symbiosis Law School, Noida", location: "Noida, Uttar Pradesh", rank: "2", cutoff: "80+ percentile" },
      { name: "Symbiosis Law School, Hyderabad", location: "Hyderabad, Telangana", rank: "3", cutoff: "75+ percentile" },
      { name: "Symbiosis Law School, Nagpur", location: "Nagpur, Maharashtra", rank: "4", cutoff: "70+ percentile" }
    ]
  },
  "ibsat-exam": {
    name: "IBSAT 2026",
    fullName: "IBS Aptitude Test",
    logo: "IBS®",
    examDate: "27 Dec '25",
    test1Date: "December 27, 2025",
    test2Date: "N/A",
    admitCardDate: "December 20, 2025",
    resultDate: "January 20, 2026",
    weightage: { ibsat: "100%", pi: "0%" },
    updatedOn: "15 Dec, 2025",
    updatedBy: "Rahul Sharma",
    colleges: [
      { name: "IBS Business School, Mumbai", location: "Mumbai, Maharashtra", rank: "1", cutoff: "75+ percentile" },
      { name: "IBS Business School, Pune", location: "Pune, Maharashtra", rank: "2", cutoff: "70+ percentile" },
      { name: "IBS Business School, Hyderabad", location: "Hyderabad, Telangana", rank: "3", cutoff: "65+ percentile" }
    ]
  },
  "xat-exam": {
    name: "XAT 2026",
    fullName: "Xavier Aptitude Test",
    logo: "XAT",
    examDate: "4 Jan '26",
    test1Date: "January 4, 2026",
    test2Date: "N/A",
    admitCardDate: "December 29, 2025",
    resultDate: "January 31, 2026",
    weightage: { xat: "100%", pi: "0%" },
    updatedOn: "20 Dec, 2025",
    updatedBy: "Priya Singh",
    colleges: [
      { name: "XLRI Jamshedpur", location: "Jamshedpur, Jharkhand", rank: "1", cutoff: "90+ percentile" },
      { name: "XIMB Bhubaneswar", location: "Bhubaneswar, Odisha", rank: "2", cutoff: "85+ percentile" },
      { name: "XISS Ranchi", location: "Ranchi, Jharkhand", rank: "3", cutoff: "80+ percentile" }
    ]
  },
  "sat-exam": {
    name: "SAT 2026",
    fullName: "Scholastic Assessment Test",
    logo: "SAT",
    examDate: "1 Mar '26",
    test1Date: "March 1, 2026",
    test2Date: "N/A",
    admitCardDate: "February 25, 2026",
    resultDate: "March 15, 2026",
    weightage: { sat: "100%", pi: "0%" },
    updatedOn: "15 Jan, 2026",
    updatedBy: "Ankit Verma",
    colleges: [
      { name: "Harvard University", location: "Cambridge, MA, USA", rank: "1", cutoff: "1500+" },
      { name: "Stanford University", location: "Stanford, CA, USA", rank: "2", cutoff: "1480+" },
      { name: "MIT", location: "Cambridge, MA, USA", rank: "3", cutoff: "1520+" }
    ]
  },
  "gre-exam": {
    name: "GRE 2026",
    fullName: "Graduate Record Examination",
    logo: "GRE",
    examDate: "Flexible",
    test1Date: "Available year-round",
    test2Date: "N/A",
    admitCardDate: "N/A",
    resultDate: "10-15 days after test",
    weightage: { gre: "100%", pi: "0%" },
    updatedOn: "10 Jan, 2026",
    updatedBy: "Sneha Patel",
    colleges: [
      { name: "Stanford University", location: "Stanford, CA, USA", rank: "1", cutoff: "325+" },
      { name: "MIT", location: "Cambridge, MA, USA", rank: "2", cutoff: "320+" },
      { name: "UC Berkeley", location: "Berkeley, CA, USA", rank: "3", cutoff: "315+" }
    ]
  },
  "toefl-exam": {
    name: "TOEFL 2026",
    fullName: "Test of English as a Foreign Language",
    logo: "TOEFL",
    examDate: "Every weekend",
    test1Date: "Available year-round",
    test2Date: "N/A",
    admitCardDate: "N/A",
    resultDate: "6 days after test",
    weightage: { toefl: "100%", pi: "0%" },
    updatedOn: "5 Jan, 2026",
    updatedBy: "Rajesh Kumar",
    colleges: [
      { name: "Harvard University", location: "Cambridge, MA, USA", rank: "1", cutoff: "100+" },
      { name: "Yale University", location: "New Haven, CT, USA", rank: "2", cutoff: "95+" },
      { name: "Princeton University", location: "Princeton, NJ, USA", rank: "3", cutoff: "90+" }
    ]
  },
  "ielts-exam": {
    name: "IELTS 2026",
    fullName: "International English Language Testing System",
    logo: "IELTS",
    examDate: "Every weekend",
    test1Date: "Available year-round",
    test2Date: "N/A",
    admitCardDate: "N/A",
    resultDate: "13 days after test",
    weightage: { ielts: "100%", pi: "0%" },
    updatedOn: "3 Jan, 2026",
    updatedBy: "Priya Sharma",
    colleges: [
      { name: "Oxford University", location: "Oxford, UK", rank: "1", cutoff: "7.5+" },
      { name: "Cambridge University", location: "Cambridge, UK", rank: "2", cutoff: "7.0+" },
      { name: "Imperial College", location: "London, UK", rank: "3", cutoff: "6.5+" }
    ]
  },
  "pte-exam": {
    name: "PTE Academic 2026",
    fullName: "Pearson Test of English Academic",
    logo: "PTE",
    examDate: "Flexible",
    test1Date: "Available year-round",
    test2Date: "N/A",
    admitCardDate: "N/A",
    resultDate: "48 hours after test",
    weightage: { pte: "100%", pi: "0%" },
    updatedOn: "8 Jan, 2026",
    updatedBy: "Amit Singh",
    colleges: [
      { name: "Harvard University", location: "Cambridge, MA, USA", rank: "1", cutoff: "70+" },
      { name: "MIT", location: "Cambridge, MA, USA", rank: "2", cutoff: "65+" },
      { name: "Stanford University", location: "Stanford, CA, USA", rank: "3", cutoff: "60+" }
    ]
  },
  "duolingo-exam": {
    name: "Duolingo English Test 2026",
    fullName: "Duolingo English Test",
    logo: "DET",
    examDate: "Flexible",
    test1Date: "Available year-round",
    test2Date: "N/A",
    admitCardDate: "N/A",
    resultDate: "48 hours after test",
    weightage: { duolingo: "100%", pi: "0%" },
    updatedOn: "12 Jan, 2026",
    updatedBy: "Meera Gupta",
    colleges: [
      { name: "Yale University", location: "New Haven, CT, USA", rank: "1", cutoff: "125+" },
      { name: "Duke University", location: "Durham, NC, USA", rank: "2", cutoff: "120+" },
      { name: "NYU", location: "New York, NY, USA", rank: "3", cutoff: "115+" }
    ]
  },
  "gmat-exam": {
    name: "GMAT 2026",
    fullName: "Graduate Management Admission Test",
    logo: "GMAT",
    examDate: "Flexible",
    test1Date: "Available year-round",
    test2Date: "N/A",
    admitCardDate: "N/A",
    resultDate: "21 days after test",
    weightage: { gmat: "100%", pi: "0%" },
    updatedOn: "15 Jan, 2026",
    updatedBy: "Vikram Joshi",
    colleges: [
      { name: "Harvard Business School", location: "Boston, MA, USA", rank: "1", cutoff: "720+" },
      { name: "Stanford GSB", location: "Stanford, CA, USA", rank: "2", cutoff: "710+" },
      { name: "Wharton", location: "Philadelphia, PA, USA", rank: "3", cutoff: "700+" }
    ]
  },
  "next-exam": {
    name: "NEXT 2026",
    fullName: "National Exit Test",
    logo: "NEXT",
    examDate: "June '26",
    test1Date: "June 15, 2026",
    test2Date: "N/A",
    admitCardDate: "May 25, 2026",
    resultDate: "July 15, 2026",
    weightage: { next: "100%", pi: "0%" },
    updatedOn: "20 Jan, 2026",
    updatedBy: "Dr. Rakesh Mehta",
    colleges: [
      { name: "AIIMS New Delhi", location: "New Delhi, India", rank: "1", cutoff: "99+ percentile" },
      { name: "Christian Medical College", location: "Vellore, India", rank: "2", cutoff: "98+ percentile" },
      { name: "Armed Forces Medical College", location: "Pune, India", rank: "3", cutoff: "97+ percentile" }
    ]
  },
  "neet-exam": {
    name: "NEET 2026",
    fullName: "National Eligibility cum Entrance Test",
    logo: "NEET",
    examDate: "May '26",
    test1Date: "May 2, 2026",
    test2Date: "N/A",
    admitCardDate: "April 15, 2026",
    resultDate: "June 5, 2026",
    weightage: { neet: "100%", pi: "0%" },
    updatedOn: "25 Jan, 2026",
    updatedBy: "Dr. Priya Nair",
    colleges: [
      { name: "AIIMS New Delhi", location: "New Delhi, India", rank: "1", cutoff: "720+" },
      { name: "Armed Forces Medical College", location: "Pune, India", rank: "2", cutoff: "680+" },
      { name: "Maulana Azad Medical College", location: "New Delhi, India", rank: "3", cutoff: "650+" }
    ]
  }
};

export default function ExamDetailPage() {
  const params = useParams();
  const examSlug = params.slug;
  const [activeTab, setActiveTab] = useState('info');

  // If examSlug is undefined (during SSR), default to 'slat-exam'
  const currentExamSlug = typeof examSlug === 'string' ? examSlug : 'slat-exam';

  const examData = examDataMap[currentExamSlug];

  if (!examData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Exam Not Found</h1>
          <p className="text-foreground">The exam with slug '{currentExamSlug}' does not exist.</p>
        </div>
      </div>
    );
  }

  const upcomingExams = [
    { name: "UCEED", date: "18 Jan, 2026", color: "bg-primary" },
    { name: "CEED", date: "18 Jan, 2026", color: "bg-accent" },
    { name: "NIFT", date: "9 Feb, 2026", color: "bg-primary" }
  ];

  const tabs = [
    { id: 'info', label: 'Info' },
    { id: 'question-paper', label: 'Question Paper' },
    { id: 'application', label: 'Application Process' },
    { id: 'cutoff', label: 'Cutoff' },
    { id: 'eligibility', label: 'Eligibility Criteria' },
    { id: 'admit-card', label: 'Admit Card' },
    { id: 'exam-pattern', label: 'Exam Pattern' },
    { id: 'books', label: 'Books' },
    { id: 'syllabus', label: 'Syllabus' },
    { id: 'results', label: 'Results' },
    { id: 'colleges', label: 'Colleges' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-card border-b">
        <div className="max-w-7xl mx-auto px-6 py-3 text-sm text-card-foreground">
          Home &gt; {examData.name.split(' ')[0]} &gt; Info
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Title Card */}
            <div className="bg-card rounded-lg shadow-sm p-6 mb-6">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="text-5xl flex-shrink-0">{examData.logo}</div>
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-card-foreground mb-2">
                    {examData.name}: Test 1 ({examData.examDate}), Result, Cutoff
                  </h1>
                  <div className="text-sm text-card-foreground">
                    Updated on {examData.updatedOn} by {examData.updatedBy}
                  </div>
                </div>
                <div className="flex flex-col gap-2 w-full sm:w-auto">
                  <div className="flex items-center gap-2 text-sm bg-background text-primary px-3 py-2 rounded-lg justify-center">
                    <Calendar className="w-4 h-4" />
                    {examData.examDate}
                  </div>
                  <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium">
                    Get Free Mock Tests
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
              {activeTab === 'info' ? (
                <div>
                  <div className="bg-background border-l-4 border-primary p-4 mb-6 italic">
                    {examData.name} Test 1 is scheduled for {examData.test1Date}.
                  </div>
                  <p className="text-foreground leading-relaxed">
                    The {examData.fullName} is a key entrance for top institutions. 
                    Weightage for the entrance is {examData.weightage[currentExamSlug.split('-')[0]] || "100%"}.
                  </p>
                </div>
              ) : activeTab === 'colleges' ? (
                <div className="space-y-4">
                  {examData.colleges.map((college, i) => (
                    <div key={i} className="border p-4 rounded-lg flex justify-between items-center bg-background">
                       <div>
                         <h4 className="font-bold">{college.name}</h4>
                         <p className="text-sm text-muted-foreground">{college.location}</p>
                       </div>
                       <div className="text-primary font-semibold">{college.cutoff}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 text-muted-foreground">
                  <FileText className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p>Detailed {activeTab} information coming soon.</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg shadow-sm p-6 mb-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Upcoming Exams
              </h3>
              <div className="space-y-4">
                {upcomingExams.map((exam, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${exam.color} rounded flex items-center justify-center text-white font-bold`}>
                      {exam.name[0]}
                    </div>
                    <div>
                      <div className="font-medium text-sm">{exam.name}</div>
                      <div className="text-xs text-muted-foreground">{exam.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary text-primary-foreground rounded-lg p-6 text-center">
              <Phone className="w-8 h-8 mx-auto mb-4" />
              <h3 className="font-bold text-lg">Need Assistance?</h3>
              <p className="text-sm mb-4 opacity-90">Our experts are here to help you choose the right path.</p>
              <button className="bg-white text-primary px-6 py-2 rounded-full font-bold w-full">
                Call Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
