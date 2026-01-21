"use client";

import { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const ExamPortal = () => {
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedStreams, setSelectedStreams] = useState<string[]>([]);
    const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
    const [streamSearch, setStreamSearch] = useState('');
    const [levelSearch, setLevelSearch] = useState('');
    const [categoryExpanded, setCategoryExpanded] = useState(true);
    const [streamExpanded, setStreamExpanded] = useState(true);
    const [levelExpanded, setLevelExpanded] = useState(true);

    const exams = [
        {
            id: 1,
            name: 'SLAT',
            fullName: 'Symbiosis Law Admission Test',
            logo: '🎓',
            type: 'Online',
            level: 'UG',
            organization: 'Symbiosis International University',
            stream: 'Law',
            category: 'Entrance',
            results: '15 Jan, 2026',
            examDate: '20 Dec - 28 Dec, 2025',
            registration: '1 Nov - 15 Dec, 2025',
            slug: 'slat-exam'
        },
        {
            id: 2,
            name: 'IBSAT',
            fullName: 'IBS Aptitude Test',
            logo: 'IBS®',
            type: 'Offline',
            level: 'UG',
            organization: 'ICFAI Business School',
            stream: 'Management',
            category: 'Entrance',
            results: '20 Jan, 2026',
            examDate: '27 Dec, 2025',
            registration: '1 Oct - 20 Dec, 2025',
            slug: 'ibsat-exam'
        },
        {
            id: 3,
            name: 'XAT',
            fullName: 'Xavier Aptitude Test',
            logo: 'XAT',
            type: 'Online',
            level: 'PG',
            organization: 'XLRI Jamshedpur',
            stream: 'Management',
            category: 'Entrance',
            results: '31 Jan, 2026',
            examDate: '4 Jan, 2026',
            registration: '15 Aug - 30 Nov, 2025',
            slug: 'xat-exam'
        },
        {
            id: 4,
            name: 'CAT',
            fullName: 'Common Admission Test',
            logo: 'CAT',
            type: 'Online',
            level: 'PG',
            organization: 'IIMs',
            stream: 'Management',
            category: 'Entrance',
            results: '19 Dec, 2025',
            examDate: '30 Nov, 2025',
            registration: '6 Aug - 20 Sept, 2025',
            slug: 'cat-exam'
        },
        {
            id: 5,
            name: 'NMAT by GMAC',
            fullName: 'Narsee Monjee Management Aptitude Test',
            logo: 'NMAT',
            type: 'Online',
            level: 'PG',
            organization: 'NMIMS',
            stream: 'Management',
            category: 'Entrance',
            results: '30 Oct, 2025',
            examDate: '15 Oct, 2025',
            registration: '1 Sept - 10 Oct, 2025',
            slug: 'nmat-by-gmac'
        },
        {
            id: 6,
            name: 'CMAT',
            fullName: 'Common Management Admission Test',
            logo: 'CMAT',
            type: 'Online',
            level: 'PG',
            organization: 'NTA',
            stream: 'Management',
            category: 'Entrance',
            results: '15 Feb, 2026',
            examDate: '20 Jan, 2026',
            registration: '1 Dec, 2025 - 15 Jan, 2026',
            slug: 'cmat-exam'
        },
        {
            id: 7,
            name: 'MAT',
            fullName: 'Management Aptitude Test',
            logo: 'MAT',
            type: 'Online',
            level: 'PG',
            organization: 'AIMA',
            stream: 'Management',
            category: 'Entrance',
            results: '25 Feb, 2026',
            examDate: '10 Feb, 2026',
            registration: '15 Nov, 2025 - 5 Feb, 2026',
            slug: 'mat-exam'
        },
        {
            id: 8,
            name: 'WUD Aptitude Test',
            fullName: 'Woxsen University Design Aptitude Test',
            logo: 'WUD',
            type: 'Online',
            level: 'UG',
            organization: 'Woxsen University',
            stream: 'Design',
            category: 'Entrance',
            results: '20 Jan, 2026',
            examDate: '4 Jan, 2026',
            registration: '1 Oct - 20 Dec, 2025',
            slug: 'wud-aptitude-test'
        }
    ];

    const categories = { 'Entrance': 8 };
    const streams = { 'Management': 5, 'Law': 1, 'Design': 1 };
    const levels = { 'UG': 2, 'PG': 6 };

    const handleReset = () => {
        setSelectedCategories([]);
        setSelectedStreams([]);
        setSelectedLevels([]);
    };

    const filteredExams = useMemo(() => {
        return exams.filter(exam => {
            const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(exam.category);
            const streamMatch = selectedStreams.length === 0 || selectedStreams.includes(exam.stream);
            const levelMatch = selectedLevels.length === 0 || selectedLevels.includes(exam.level);
            return categoryMatch && streamMatch && levelMatch;
        });
    }, [selectedCategories, selectedStreams, selectedLevels]);

    return (
        <div className="min-h-screen bg-background pb-20">
            {/* Header Section */}
          

            {/* Breadcrumb & Title */}
            <div className="bg-card border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                    <nav className="text-xs text-foreground mb-4 flex gap-2">
                        <span>Home</span> <span>/</span> <span className="text-primary">Exams</span>
                    </nav>
                    <h2 className="text-3xl font-black text-foreground leading-tight">
                        Top Entrance Exams 2026 <br/>
                        <span className="text-foreground text-lg font-medium tracking-normal">Explore dates, patterns, and eligibility criteria</span>
                    </h2>
                </div>
            </div>

            {/* MAIN CENTERED CONTENT AREA */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8">
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    
                    {/* LEFT SIDEBAR - FIXED WIDTH */}
                    <aside className="w-full lg:w-80 shrink-0 bg-card rounded-2xl border border-card shadow-sm p-6 sticky top-24">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-foreground">Filters</h3>
                            <button onClick={handleReset} className="text-primary text-xs font-bold hover:text-primary hover:opacity-80 uppercase tracking-tighter">
                                Clear All
                            </button>
                        </div>

                        {/* Category Filter */}
                        <div className="mb-6">
                            <button onClick={() => setCategoryExpanded(!categoryExpanded)} className="flex justify-between items-center w-full group">
                                <span className="text-sm font-bold text-foreground group-hover:text-primary">Category</span>
                                {categoryExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                            </button>
                            {categoryExpanded && (
                                <div className="mt-4 space-y-3">
                                    {Object.entries(categories).map(([category, count]) => (
                                        <label key={category} className="flex items-center gap-3 cursor-pointer group">
                                            <input
                                                type="checkbox"
                                                checked={selectedCategories.includes(category)}
                                                onChange={(e) => e.target.checked ? setSelectedCategories([...selectedCategories, category]) : setSelectedCategories(selectedCategories.filter(c => c !== category))}
                                                className="w-4 h-4 rounded border-card text-primary focus:ring-accent"
                                            />
                                            <span className="text-sm text-foreground group-hover:text-foreground">{category}</span>
                                            <span className="ml-auto text-[10px] text-foreground font-mono">({count})</span>
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Stream Filter */}
                        <div className="pt-6 border-t border-card">
                            <button onClick={() => setStreamExpanded(!streamExpanded)} className="flex justify-between items-center w-full group">
                                <span className="text-sm font-bold text-foreground group-hover:text-primary">Streams</span>
                                {streamExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                            </button>
                            {streamExpanded && (
                                <div className="mt-4">
                                    <div className="relative mb-4">
                                        <Search className="absolute left-3 top-2.5 text-foreground" size={14} />
                                        <input
                                            type="text"
                                            placeholder="Search streams..."
                                            value={streamSearch}
                                            onChange={(e) => setStreamSearch(e.target.value)}
                                            className="w-full pl-9 pr-3 py-2 bg-background border border-card rounded-lg text-xs focus:ring-2 focus:ring-accent outline-none"
                                        />
                                    </div>
                                    <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                                        {Object.entries(streams).map(([stream, count]) => (
                                            <label key={stream} className="flex items-center gap-3 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedStreams.includes(stream)}
                                                    onChange={(e) => e.target.checked ? setSelectedStreams([...selectedStreams, stream]) : setSelectedStreams(selectedStreams.filter(s => s !== stream))}
                                                    className="w-4 h-4 rounded border-card text-primary"
                                                />
                                                <span className="text-sm text-foreground">{stream}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </aside>

                    {/* RIGHT LIST AREA - EXPANDS */}
                    <main className="flex-1 w-full">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                            <div className="text-foreground text-sm italic">
                                We found <span className="text-primary font-bold not-italic">{filteredExams.length} exams</span> matching your profile
                            </div>
                            <div className="flex gap-2">
                                <select className="bg-card border border-card rounded-lg px-3 py-2 text-xs font-bold text-foreground outline-none focus:ring-2 focus:ring-accent cursor-pointer">
                                    <option>Sort by: Recommended</option>
                                    <option>Deadline: Nearest</option>
                                    <option>Popularity</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {filteredExams.map((exam) => (
                                <div key={exam.id} className="bg-card rounded-2xl border border-card p-6 hover:shadow-xl hover:border-accent transition-all duration-300 group">
                                    <div className="flex flex-col md:flex-row gap-6">
                                        {/* Logo Section */}
                                        <div className="w-16 h-16 shrink-0 rounded-2xl bg-background flex items-center justify-center text-3xl shadow-inner border border-card">
                                            {exam.logo}
                                        </div>

                                        {/* Content Section */}
                                        <div className="flex-1">
                                            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-4">
                                                <div>
                                                    <h3 className="text-xl font-black text-foreground group-hover:text-primary transition-colors">
                                                        {exam.name} <span className="text-foreground font-normal">|</span> <span className="text-sm font-medium text-foreground uppercase tracking-wide">{exam.fullName}</span>
                                                    </h3>
                                                    <div className="flex flex-wrap gap-2 mt-2">
                                                        <span className="bg-card text-primary px-2 py-0.5 rounded text-[10px] font-bold uppercase">{exam.type}</span>
                                                        <span className="bg-background text-foreground px-2 py-0.5 rounded text-[10px] font-bold uppercase">{exam.level}</span>
                                                        <span className="bg-card text-accent px-2 py-0.5 rounded text-[10px] font-bold uppercase">{exam.stream}</span>
                                                    </div>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Link href={`/exam/${exam.slug}`} className="flex-1 md:flex-none bg-primary text-primary-foreground px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-primary hover:opacity-90 transition-all text-center">
                                                        APPLY NOW
                                                    </Link>
                                                    <Link href={`/exam/${exam.slug}`} className="flex-1 md:flex-none bg-background border border-card text-foreground px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-card transition-all text-center">
                                                        DETAILS
                                                    </Link>
                                                </div>
                                            </div>

                                            {/* Key Info Grid */}
                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-background rounded-xl p-4 mb-6 border border-card">
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-bold text-foreground uppercase">Exam Date</span>
                                                    <span className="text-sm font-bold text-primary">{exam.examDate}</span>
                                                </div>
                                                <div className="flex flex-col border-card sm:border-l sm:pl-6">
                                                    <span className="text-[10px] font-bold text-foreground uppercase">Registration</span>
                                                    <span className="text-sm font-bold text-foreground">{exam.registration}</span>
                                                </div>
                                                <div className="flex flex-col border-card sm:border-l sm:pl-6">
                                                    <span className="text-[10px] font-bold text-foreground uppercase">Results</span>
                                                    <span className="text-sm font-bold text-foreground">{exam.results}</span>
                                                </div>
                                            </div>

                                            {/* Quick Links */}
                                            <div className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] font-bold text-primary border-t border-card pt-4">
                                                <a href="#" className="hover:text-primary hover:opacity-80 flex items-center gap-1">Pattern <ChevronRight size={10}/></a>
                                                <a href="#" className="hover:text-primary hover:opacity-80 flex items-center gap-1">Syllabus <ChevronRight size={10}/></a>
                                                <a href="#" className="hover:text-primary hover:opacity-80 flex items-center gap-1">Cutoff <ChevronRight size={10}/></a>
                                                <a href="#" className="hover:text-primary hover:opacity-80 flex items-center gap-1">Sample Papers <ChevronRight size={10}/></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default ExamPortal;