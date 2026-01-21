"use client"

import React from 'react';

const services = [
  {
    title: 'MBBS Abroad Counseling',
    description: 'Comprehensive guidance for pursuing MBBS programs at international universities. From university selection to visa assistance.',
    link: 'Explore MBBS Programs →',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: 'bg-card text-primary',
  },
  {
    title: 'Study Abroad Services',
    description: 'Complete assistance for studying abroad including university selection, application guidance, visa support, and accommodation.',
    link: 'Start Your Journey →',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'bg-card text-accent',
  },
  {
    title: 'Personalized Counseling',
    description: 'Our certified counselors provide client-focused, privacy-conscious counseling with flexibility and evidence-based approaches.',
    link: 'Book a Consultation →',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    color: 'bg-card text-primary',
  },
];

const PremiumServices = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-black text-foreground mb-4 tracking-tight">
          Our Counseling Services
        </h2>
        <p className="text-foreground max-w-2xl mx-auto text-lg mb-16">
          Professional guidance and support for your MBBS abroad and study abroad journey. From university selection to visa assistance.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div 
              key={i} 
              className="bg-card shadow-sm p-10 rounded-3xl text-left border border-transparent hover:border-card transition-all duration-300 hover:shadow-xl group"
            >
              {/* Icon Container */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110 ${service.color}`}>
                {service.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-bold text-foreground mb-4">
                {service.title}
              </h3>
              
              {/* Description */}
              <p className="text-foreground text-sm leading-relaxed mb-8">
                {service.description}
              </p>
              
              {/* Link */}
              <button className="text-primary font-bold text-sm hover:underline flex items-center gap-1 transition-colors">
                {service.link}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PremiumServices;