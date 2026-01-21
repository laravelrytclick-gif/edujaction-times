"use client";

import React from 'react';
import { Play } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    /* Background changed to theme bg-background */
    <section className="relative w-full bg-background py-16 md:py-24 px-6 md:px-12 overflow-hidden min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* LEFT COLUMN: CONTENT */}
        <div className="flex flex-col space-y-8 z-10 order-2 lg:order-1">
          <div className="space-y-4">
            {/* Heading colors updated to theme foreground and primary */}
            <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-[1.1] tracking-tight uppercase">
              Study Abroad <br />
              <span className="text-primary">Made Simple</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-md leading-relaxed">
              Connect with top universities worldwide and start your international education journey today.
            </p>
          </div>

          {/* Action Buttons: Updated to theme primary and card tokens */}
          <div className="flex flex-wrap gap-4">
            <button className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold hover:opacity-90 transition-all text-lg shadow-sm">
              Find Universities
            </button>
            <button className="flex items-center gap-3 bg-card border border-border text-foreground px-8 py-4 rounded-full font-bold hover:bg-accent transition-all text-lg">
              <div className="bg-foreground rounded-full p-1">
                <Play size={16} className="text-background fill-background ml-0.5" />
              </div>
              Watch Success Stories
            </button>
          </div>

          {/* Trusted By / Logos */}
          <div className="pt-12">
            <p className="text-muted-foreground text-xs font-bold uppercase tracking-[0.2em] mb-6">
              Trusted by Students Worldwide
            </p>
            {/* <div className="flex flex-wrap items-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all">
               <div className="flex items-center gap-2 text-foreground font-bold text-xl">
                 <span>Oxford</span>
               </div>
               <div className="flex items-center gap-2 text-foreground font-bold text-xl">
                 <span>Harvard</span>
               </div>
               <div className="flex items-center gap-2 text-foreground font-bold text-xl">
                 <span>Cambridge</span>
               </div>
            </div> */}
          </div>
        </div>

        {/* RIGHT COLUMN: THE DASHBOARD COMPOSITION */}
        <div className="relative my-8 lg:my-10 order-1 lg:order-2 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-xl aspect-square lg:aspect-auto lg:h-[600px]">
            
            {/* Top Row: Rating & Stats */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              {/* Rating Card: Background updated to theme card */}
              <div className="bg-card border border-border p-6 rounded-[2rem] flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between">
                   <span className="text-4xl font-bold text-foreground">4.9</span>
                   <div className="w-6 h-6 bg-yellow-400 rounded-full blur-[2px]"></div>
                </div>
                <p className="text-muted-foreground text-sm font-medium mt-2">10K+ Successful<br/>Admissions</p>
              </div>

              {/* Students Card: Primary theme color */}
              <div className="bg-primary p-6 rounded-[2rem] text-primary-foreground relative overflow-hidden shadow-sm">
                <p className="opacity-80 text-sm">Students Served</p>
                <p className="text-4xl font-bold mt-2">50K+</p>
                <div className="mt-2 text-primary-foreground flex items-center text-sm font-bold">
                  <span className="mr-1">▲</span> +80%
                </div>
              </div>
            </div>

            {/* Bottom Row: Main Profile Card */}
            <div className="bg-card border border-border rounded-[3rem] overflow-hidden relative group shadow-sm">
              <div className="flex flex-col md:flex-row h-full">
                {/* Image Section */}
                <div className="relative w-full h-[400px] bg-muted">
                  <img 
                    src="https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg" 
                    alt="Student studying abroad"
                    className="w-full h-full object-cover"
                  />
                  {/* Small Floating Chart UI: Using theme colors */}
                  <div className="absolute bottom-6 right-6 bg-background p-4 rounded-2xl shadow-xl border border-border w-32">
                     <div className="w-full h-12 flex items-end gap-1 px-1">
                        <div className="w-1/4 h-[40%] bg-primary/40 rounded-sm"></div>
                        <div className="w-1/4 h-[70%] bg-primary/60 rounded-sm"></div>
                        <div className="w-1/4 h-[100%] bg-primary rounded-sm"></div>
                        <div className="w-1/4 h-[60%] bg-primary/40 rounded-sm"></div>
                     </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative background elements using border color */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-border/20 rounded-full pointer-events-none"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;