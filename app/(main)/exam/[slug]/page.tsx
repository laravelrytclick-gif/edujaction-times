"use client";

import React, { useEffect, useState } from 'react';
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

export default function ExamDetailPage() {
  const [examData, setExamData] = useState<ExamData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('info');

  const params = useParams();
  const examSlug = params.slug as string;

  useEffect(() => {
    if (!examSlug) return;

    const fetchExam = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/exams/slug/${examSlug}`);

        if (!res.ok) {
          throw new Error(`Failed to fetch exam: ${res.status}`);
        }
        const data = await res.json();
        setExamData(data.exam);
      } catch (error) {
        console.error('Error fetching exam:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchExam();
  }, [examSlug]);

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

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-foreground">Loading exam data...</p>
        </div>
      </div>
    );
  }

  // Error/Not found state
  if (!examData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Exam Not Found</h1>
          <p className="text-foreground">The exam with slug '{examSlug}' does not exist.</p>
        </div>
      </div>
    );
  }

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
                  {/* <p className="text-foreground leading-relaxed">
                    The {examData.fullName} is a key entrance for top institutions. 
                    Weightage for the entrance is {examData.weightage[examSlug.split('-')[0]] || "100%"}.
                  </p> */}
                </div>
              ) : activeTab === 'colleges' ? (
                <div className="space-y-4">
                  {examData.colleges.map((college: College, i: number) => (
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
