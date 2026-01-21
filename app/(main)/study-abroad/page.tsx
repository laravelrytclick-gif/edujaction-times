import React from 'react';
import {
    Globe, GraduationCap, Users, Languages,
    Briefcase, Search, Heart, UserPlus, ArrowUp,
    MessageCircle, ChevronRight, Star
} from 'lucide-react';

export default function StudyAbroadPage() {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-900">

            {/* 1. Hero Section - Refined based on image_acb127.jpg */}
            {/* 1. Enhanced Hero Section */}
            <section className="relative w-full min-h-[600px] flex items-center justify-center bg-[#f8fbff] overflow-hidden pt-12 pb-20">

                {/* Background Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    {/* Subtle Grid Pattern */}
                    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000080 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>

                    {/* Floating Abstract Shapes - Matching the style in image_acb127.jpg */}
                    <div className="absolute top-20 left-10 w-24 h-24 bg-[#00D2FF]/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-10 right-1/4 w-64 h-64 bg-[#e6f2ff]/40 rounded-full blur-[100px]"></div>

                    {/* Decorative Paper Plane or Icon placeholders as seen in image_acb127.jpg */}
                    <div className="absolute top-24 left-[15%] rotate-12 opacity-20">
                        <Globe className="text-[#000080]" size={40} />
                    </div>
                </div>

                <div className="max-w-7xl mx-auto w-full px-6 flex flex-col md:flex-row items-center relative z-10">

                    {/* Left Content Column */}
                    <div className="w-full md:w-1/2 text-left space-y-6 md:pr-12">
                        <div className="inline-block px-4 py-1.5 bg-[#e6f2ff]/30 rounded-full text-[#000080] text-sm font-bold tracking-wide mb-2">
                            GLOBAL EDUCATION PARTNERS
                        </div>

                        <h1 className="text-7xl md:text-9xl font-serif text-[#000080] font-bold leading-[0.8] tracking-tight">
                            <span className="text-[#00D2FF] block text-5xl font-sans font-light italic mb-2 ml-1">Study</span>
                            Abroad
                        </h1>

                        <p className="text-lg text-slate-600 max-w-md leading-relaxed border-l-4 border-[#00D2FF] pl-4">
                            Your journey to world-class education starts here. Get expert guidance for top universities across the globe.
                        </p>

                        <div className="flex flex-wrap gap-4 pt-4">
                            <button className="bg-[#000080] text-white px-10 py-4 rounded-full font-bold hover:bg-[#00004d] transition-all shadow-xl shadow-[#000080]/20 hover:-translate-y-1 active:scale-95">
                                Apply Now
                            </button>
                            <button className="bg-white text-[#000080] border-2 border-[#000080] px-8 py-4 rounded-full font-bold hover:bg-slate-50 transition-all">
                                View Courses
                            </button>
                        </div>
                    </div>

                    {/* Right Image Column - Enhanced with Background Circle */}
                    <div className="w-full md:w-1/2 relative mt-16 md:mt-0 flex justify-center">
                        {/* Circle highlight behind the student */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-[#e6f2ff]/50 to-transparent rounded-full scale-90"></div>

                        <div className="relative z-20 w-full max-w-[500px]">
                            <img
                                src="https://images.pexels.com/photos/5537932/pexels-photo-5537932.jpeg"
                                alt="International Students"
                                className="w-full h-auto object-contain drop-shadow-2xl"
                            />

                            {/* Floating Success Card */}
                            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-2xl flex items-center gap-4 animate-bounce-slow">
                                <div className="bg-blue-100 p-2 rounded-full">
                                    <GraduationCap className="text-blue-600" size={24} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 font-bold uppercase">Trusted by</p>
                                    <p className="text-sm font-extrabold text-[#000080]">10,000+ Students</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


            </section>

            {/* 2. Overview Section - Matches image_acacae.jpg */}
            <section className="py-16 px-4 max-w-6xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-8 text-slate-800">Overview</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-5xl mx-auto">
                    More than a million Indian students choose to <strong>study abroad</strong> in foreign countries,
                    including popular destinations like Ireland, the USA, and UK. With the opportunity to study in a
                    different country, students gain an international perspective and a high-quality education from
                    the top universities, leading them to find diverse opportunities in their respective fields....
                </p>
                <button className="bg-[#000080] text-white px-8 py-2.5 rounded-lg hover:bg-[#00004d] transition font-semibold">
                    Show More
                </button>
            </section>

            {/* 3. Advantages Section - Matches image_acacce.jpg */}
            <section className="bg-[#e6f2ff] py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-8 text-slate-800">Advantages of Study Abroad</h2>
                    <p className="text-center text-slate-700 mb-16 max-w-5xl mx-auto leading-relaxed">
                        One of the major advantages of study abroad is access to higher education with advanced
                        academic standards and a better learning environment. The students get access to better research facilities
                        and technological infrastructure, with an opportunity to network and explore a different life altogether.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <AdvantageCard
                            icon={<Globe size={40} />}
                            title="EXPLORE THE WORLD"
                            desc="By studying abroad, you will get the opportunity to explore the world. You will experience a new country; and discover new things with incredible new outlooks."
                        />
                        <AdvantageCard
                            icon={<GraduationCap size={40} />}
                            title="WORLD-CLASS EDUCATION"
                            desc="Studying abroad will give you a chance to experience world-class education. You will have top-class facilities by enrolling in a bachelor's or master's program at a globa..."
                        />
                        <AdvantageCard
                            icon={<Users size={40} />}
                            title="TAKE IN NEW CULTURE"
                            desc="The advantages include learning about and participating in the new customs, age-old traditions, and social norms of a new country. You will have ..."
                        />
                        <AdvantageCard
                            icon={<Languages size={40} />}
                            title="HONE LANGUAGE SKILLS"
                            desc="Chances are when you decide to study in a foreign University, one of the major benefits of studying abroad is an opportunity to study a new language or hone the language y..."
                        />
                    </div>
                </div>
            </section>

            {/* 4. Best Countries Section - Enhanced Vertical Layout */}
            <section className="py-20 px-4 max-w-5xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-4 text-slate-800">Best Countries to Study Abroad</h2>
                <p className="text-center text-slate-500 mb-12 italic text-sm">Explore top-tier destinations curated for your career growth.</p>

                <div className="flex flex-col gap-4 mb-12">
                    {[
                        { name: 'Australia', img: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=800' },
                        { name: 'USA', img: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800' },
                        { name: 'Ireland', img: 'https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?auto=format&fit=crop&w=800' },
                        { name: 'New Zealand', img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800' }
                    ].map((country) => (
                        <div
                            key={country.name}
                            className="group relative w-full h-32 md:h-28 rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
                        >
                            {/* Background Image with Overlay */}
                            <div className="absolute inset-0 w-full h-full">
                                <img
                                    src={country.img}
                                    className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                    alt={country.name}
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent md:to-white/20" />
                            </div>

                            {/* Content Area */}
                            <div className="absolute inset-0 flex items-center justify-between px-8 md:px-12 z-10">
                                <div className="flex flex-col">
                                    <span className="text-xs font-bold text-[#00D2FF] uppercase tracking-[0.2em] mb-1">Destination</span>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-slate-500 text-lg font-medium">Study In</span>
                                        <span className="text-[#000080] text-3xl font-black tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                                            {country.name}
                                        </span>
                                    </div>
                                </div>

                                {/* Action Icon */}
                                <div className="hidden md:flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-[#000080] font-bold text-sm">View Universities</span>
                                    <div className="bg-[#000080] p-2 rounded-full text-white">
                                        <ChevronRight size={20} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center">
                    <button className="bg-[#000080] text-white px-12 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-[#00004d] shadow-lg shadow-[#000080]/20 transition-all hover:-translate-y-1">
                        Explore All Countries <ChevronRight size={20} />
                    </button>
                </div>
            </section>

            {/* 5. Scholarships Section - Matches image_acad41.jpg */}
            <section className="bg-[#e6f2ff] py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-12">Study Abroad Scholarships</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <ScholarshipList
                            country="FRANCE"
                            items={["Eiffel Excellence Scholarship", "Emile Boutmy Scholarship", "HEC Paris MBA Scholarships", "Charpak Scholarship Program", "EDHEC Business School Scholarship"]}
                        />
                        <ScholarshipList
                            country="IRELAND"
                            items={["The Walsh Fellowship", "Irish Aid Fellowship Programme", "Rotary International Scholarship", "NUI Galway Hardiman Research Scholarships", "Maynooth University Scholarships"]}
                        />
                        <ScholarshipList
                            country="UK"
                            items={["British Chevening Scholarships", "Commonwealth Scholarships", "Gates Cambridge Scholarships", "Marshall Scholarships", "Rhodes Scholarships"]}
                        />
                    </div>
                </div>
            </section>

            {/* 6. Testimonials & Blogs - Matches image_acad67.jpg */}
            <section className="py-20 px-4 max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-12">What students Say About Us</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
                    <TestimonialCard
                        name="Lucky Pandey"
                        uni="University of Bristol (UK)"
                        text="Extremely impressed with the professionalism and expertise of Education Vibes in managing my entire study abroad journey. Right from shortlisting universities to visa filing, the team maintained clear communication, timely updates a..."
                    />
                    <TestimonialCard
                        name="Student Name"
                        uni="University Selection"
                        text="I had a wonderful experience with Education vibes. They guided me through the process from University selection to the application process. I'm very happy with the service and would recommend them to anyone looking to study..."
                    />
                </div>

                <h2 className="text-4xl font-bold text-center mb-12">Related Blogs</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <BlogCard title="STUDY ABROAD CONSULTANTS IN HYDERABAD" />
                    <BlogCard title="MASTERS IN PSYCHOLOGY IN USA" />
                    <BlogCard title="STUDY ABROAD CONSULTANTS IN INDORE" />
                    <BlogCard title="STUDY ABROAD CONSULTANTS IN NAGPUR" />
                </div>
            </section>


        </div>
    );
}

/* --- Sub-Components --- */

function AdvantageCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center flex flex-col items-center h-full">
            <div className="text-slate-800 mb-6">{icon}</div>
            <h3 className="font-bold text-sm tracking-widest mb-4 uppercase">{title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
        </div>
    );
}

function ScholarshipList({ country, items }: { country: string, items: string[] }) {
    return (
        <div className="bg-white/40 backdrop-blur-md rounded-2xl p-8 border border-white/50 shadow-sm h-full">
            <h3 className="font-bold text-slate-800 mb-6 border-b pb-2 border-slate-300">{country}-SCHOLARSHIP</h3>
            <ul className="space-y-3">
                {items.map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-slate-700">
                        <span className="mr-2 text-blue-600 mt-1">✔</span> {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}

function TestimonialCard({ name, uni, text }: { name: string, uni: string, text: string }) {
    return (
        <div className="bg-[#e6f2ff] p-10 rounded-[40px] relative">
            <p className="text-slate-800 text-sm leading-relaxed mb-8">{text} <span className="text-blue-600 font-bold cursor-pointer">Read more</span></p>
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gray-300 rounded-full border-2 border-white overflow-hidden" />
                <div>
                    <h4 className="font-bold text-slate-900">{name}</h4>
                    <p className="text-xs text-blue-800 italic">{uni}</p>
                    <div className="flex text-yellow-500 mt-1"><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /></div>
                </div>
            </div>
        </div>
    );
}

function BlogCard({ title }: { title: string }) {
    return (
        <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm group hover:shadow-md transition">
            <div className="h-40 bg-slate-100 relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=400" alt={title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-4 bg-white">
                <h3 className="font-bold text-xs text-slate-800 leading-tight group-hover:text-[#000080] transition">{title}</h3>
            </div>
        </div>
    );
}