import React from 'react';
import {
    Globe, GraduationCap, Users, Languages,
    Briefcase, Search, Heart, UserPlus, ArrowUp,
    MessageCircle, ChevronRight, Star, Stethoscope, Activity
} from 'lucide-react';

export default function MBBSAbroadPage() {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-900">

            {/* 1. Enhanced Hero Section */}
            <section className="relative w-full min-h-[650px] flex items-center justify-center bg-[#f0f9ff] overflow-hidden pt-12 pb-20">

                {/* Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#003d33 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}></div>
                    <div className="absolute top-20 left-10 w-32 h-32 bg-blue-400/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-[120px]"></div>
                </div>

                <div className="max-w-7xl mx-auto w-full px-6 flex flex-col md:flex-row items-center relative z-10">

                    {/* Left Content Column */}
                    <div className="w-full md:w-1/2 text-left space-y-6 md:pr-12">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-100 rounded-full text-blue-800 text-sm font-bold tracking-wide">
                            <Activity size={16} /> NMC & WHO APPROVED UNIVERSITIES
                        </div>

                        <h1 className="text-7xl md:text-9xl font-serif text-[#001a4d] font-bold leading-[0.8] tracking-tight">
                            <span className="text-blue-500 block text-5xl font-sans font-light italic mb-2 ml-1">MBBS</span>
                            Abroad
                        </h1>

                        <p className="text-lg text-slate-600 max-w-md leading-relaxed border-l-4 border-blue-500 pl-4">
                            Kickstart your medical career with affordable world-class education. Clinical exposure and global recognition at top medical universities.
                        </p>

                        <div className="flex flex-wrap gap-4 pt-4">
                            <button className="bg-[#001a4d] text-white px-10 py-4 rounded-full font-bold hover:bg-blue-900 transition-all shadow-xl shadow-blue-900/20 hover:-translate-y-1">
                                Apply for 2026 Intake
                            </button>
                            <button className="bg-white text-[#001a4d] border-2 border-[#001a4d] px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-all">
                                Download Brochure
                            </button>
                        </div>
                    </div>

                    {/* Right Image Column */}
                    <div className="w-full md:w-1/2 relative mt-16 md:mt-0 flex justify-center">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-blue-200/50 to-transparent rounded-full scale-90"></div>

                        <div className="relative z-20 w-full max-w-[550px]">
                            {/* Medical Student Image */}
                            <img
                                src="https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg"
                                alt="Medical Student with Stethoscope"
                                className="w-full h-auto object-contain drop-shadow-2xl rounded-3xl"
                            />

                            {/* Floating Success Card */}
                            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-2xl flex items-center gap-4 border border-blue-50">
                                <div className="bg-blue-100 p-2 rounded-full">
                                    <Stethoscope className="text-blue-600" size={24} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 font-bold uppercase">Success Rate</p>
                                    <p className="text-sm font-extrabold text-[#001a4d]">98% Visa Approval</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                
            </section>

            {/* 2. Overview Section */}
            <section className="py-20 px-4 max-w-6xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-8 text-slate-800 underline decoration-blue-500 underline-offset-8">MBBS Abroad Overview</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-5xl mx-auto">
                    Every year, thousands of Indian medical aspirants choose to <strong>study MBBS abroad</strong> due to the limited number of seats in government colleges and high capitation fees in private ones. Popular destinations like <strong>Russia, Georgia, Uzbekistan, and Kazakhstan</strong> offer high-quality medical education that is recognized by the National Medical Commission (NMC) and the World Health Organization (WHO).
                </p>
                <button className="bg-[#001a4d] text-white px-10 py-3 rounded-lg font-bold hover:scale-105 transition">Read Full Guide</button>
            </section>

            {/* 3. Advantages Section */}
            <section className="bg-[#eef7ff] py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-16 text-slate-800">Why Choose MBBS Abroad?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <AdvantageCard icon={<Briefcase size={40} />} title="LOW TUITION FEES" desc="Medical universities abroad offer MBBS at a very affordable cost, often starting from 15-25 Lakhs for the entire 6-year course." />
                        <AdvantageCard icon={<Stethoscope size={40} />} title="CLINICAL EXPOSURE" desc="Students get hands-on experience in world-class government hospitals with high patient inflow and advanced medical equipment." />
                        <AdvantageCard icon={<GraduationCap size={40} />} title="NMC/WHO RECOGNIZED" desc="Universities are listed in the World Directory of Medical Schools, making you eligible to practice medicine globally after clearing exams." />
                        <AdvantageCard icon={<Languages size={40} />} title="ENGLISH MEDIUM" desc="The entire course curriculum is taught in English, ensuring Indian students have no trouble understanding complex medical concepts." />
                    </div>
                </div>
            </section>

            {/* 4. Best Countries Section (Vertical Layout) */}
            <section className="py-24 px-4 max-w-5xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-4 text-slate-800">Top Medical Destinations</h2>
                <p className="text-center text-slate-500 mb-12 italic">Choose the country that fits your budget and academic goals.</p>

                <div className="flex flex-col gap-5">
                    {[
                        { name: 'Russia', img: 'https://images.pexels.com/photos/2362002/pexels-photo-2362002.jpeg', text: 'Largest medical hub for Indians' },
                        { name: 'Georgia', img: 'https://images.pexels.com/photos/6620755/pexels-photo-6620755.jpeg', text: 'High European living standards' },
                        { name: 'Uzbekistan', img: 'https://images.pexels.com/photos/11135667/pexels-photo-11135667.jpeg', text: 'Affordable and close to India' },
                        { name: 'Kazakhstan', img: 'https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg', text: 'Highly advanced infrastructure' }
                    ].map((country) => (
                        <div key={country.name} className="group relative w-full h-32 rounded-3xl overflow-hidden border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer">
                            <div className="absolute inset-0">
                                <img src={country.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={country.name} />
                                <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
                            </div>
                            <div className="absolute inset-0 flex items-center justify-between px-10 z-10">
                                <div>
                                    <span className="text-blue-600 font-bold text-sm tracking-widest">{country.text}</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-slate-400 font-medium">Study MBBS in</span>
                                        <span className="text-[#001a4d] text-4xl font-black">{country.name}</span>
                                    </div>
                                </div>
                                <div className="bg-[#001a4d] p-3 rounded-full text-white scale-0 group-hover:scale-100 transition-transform">
                                    <ChevronRight size={24} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

          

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

/* --- Reusable Sub-Components --- */

function AdvantageCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
    return (
        <div className="bg-white p-10 rounded-3xl shadow-lg border border-blue-50 hover:border-blue-200 transition-all text-center flex flex-col items-center group">
            <div className="text-blue-500 mb-6 bg-blue-50 p-4 rounded-full group-hover:bg-blue-500 group-hover:text-white transition-colors">{icon}</div>
            <h3 className="font-extrabold text-sm tracking-tighter mb-4 uppercase text-[#001a4d]">{title}</h3>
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