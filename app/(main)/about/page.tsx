"use client";

import React from "react";
import {
  GraduationCap,
  Target,
  Users,
  Award,
  Heart,
  Lightbulb,
  Globe,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  BookOpen,
  Building2
} from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Education Times Abroad",
      description: "Comprehensive platform for exploring educational opportunities outside of one's own country. We connect students with international universities, study abroad programs, and career-building opportunities across the globe.",
      color: "bg-card text-primary",
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Our Mission",
      description: "Education Times Abroad connects students with the best international education opportunities. We provide comprehensive guidance for studying abroad, university selection, and career advancement through global education.",
      color: "bg-card text-accent",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Our Commitment",
      description: "We believe in the power of international education to transform lives. Our commitment is to provide personalized guidance, expert advice, and comprehensive support to help students achieve their global education goals.",
      color: "bg-card text-primary",
    },
  ];

  const stats = [
    { number: "10+", label: "Years Experience", icon: <GraduationCap className="w-6 h-6" /> },
    { number: "1000+", label: "Students Helped", icon: <Award className="w-6 h-6" /> },
    { number: "Certified", label: "Counselors", icon: <Users className="w-6 h-6" /> },
    { number: "50+", label: "Partner Countries", icon: <Globe className="w-6 h-6" /> },
  ];

  const features = [
    {
      title: "University Selection",
      description: "Expert guidance to help you discover and select the best international universities that match your academic goals and career aspirations.",
    },
    {
      title: "Global Education Guidance",
      description: "Comprehensive support for studying abroad including program selection, application assistance, and cultural preparation.",
    },
    {
      title: "Student Success Stories",
      description: "Connect with testimonials and experiences from students who have successfully pursued education abroad.",
    },
    {
      title: "Career Advancement",
      description: "Access resources and insights to help you leverage international education for long-term career growth.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-card via-background to-card pt-24 pb-16 px-6">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-card rounded-full mb-6">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-[#2D2D2D]">About Education Times Abroad</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            Welcome to the exciting world of{" "}
            <span className="text-primary italic">Global Education Opportunities!</span>
          </h1>

          <p className="text-xl md:text-2xl text-[#2D2D2D]/80 max-w-3xl mx-auto leading-relaxed">
            Embark on a transformative journey with Education Times Abroad. Discover exceptional universities, diverse cultures, and life-changing academic programs that will shape your future. Expand your horizons and build connections that last a lifetime through international education.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values Section */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
              What Drives Us
            </h2>
            <p className="text-lg text-[#2D2D2D]/70 max-w-2xl mx-auto">
              Our commitment to excellence and student success shapes everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card rounded-3xl p-10 border border-transparent hover:border-card hover:shadow-xl transition-all duration-300 group"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${value.color}`}>
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-[#2D2D2D]">
                  {value.title}
                </h3>
                <p className="text-[#2D2D2D]/80 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-card to-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
              Our Impact
            </h2>
            <p className="text-lg text-[#2D2D2D]/70 max-w-2xl mx-auto">
              Numbers that reflect our commitment to student success
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-background rounded-2xl p-8 text-center border border-card hover:shadow-lg transition-all duration-300 hover:border-primary/20 group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary rounded-xl text-primary-foreground mb-4 group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <div className="text-4xl md:text-5xl font-extrabold text-[#2D2D2D] mb-2">
                  {stat.number}
                </div>
                <div className="text-sm font-semibold text-[#2D2D2D]/70 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Story Section */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-card rounded-full mb-6">
                <Building2 className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold text-[#2D2D2D]">Our Platform</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
                Connecting Students with{" "}
                <span className="text-primary">Global Education</span>
              </h2>

              <p className="text-lg text-[#2D2D2D]/80 mb-6 leading-relaxed">
                Education Times Abroad provides a comprehensive platform for students seeking international education opportunities. We connect talented individuals with prestigious universities worldwide, offering resources and guidance for every step of the journey.
              </p>

              <p className="text-lg text-[#2D2D2D]/80 mb-8 leading-relaxed">
                Education Times Abroad brings together decades of experience in international education, connecting students with top universities worldwide. Our platform offers curated information, expert insights, and success stories from students who have transformed their futures through global education.
              </p>

              <Link href="/college">
                <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-all transform hover:scale-105 shadow-lg">
                  Explore Colleges
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-card to-background rounded-3xl p-12 border border-card shadow-xl">
                <div className="space-y-6">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-[#2D2D2D] mb-1">
                          {feature.title}
                        </h3>
                        <p className="text-[#2D2D2D]/70 text-sm">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl -z-10" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-r from-primary to-primary relative overflow-hidden">
        <div className="absolute -left-24 -top-24 w-64 h-64 bg-white/10 rounded-full" />
        <div className="absolute -right-32 -bottom-32 w-80 h-80 bg-white/10 rounded-full" />

        <div className="relative max-w-5xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            Ready for Your Global Education Adventure?
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
            Leaving home to study abroad can be nerve-racking for first-time students.
            However, by studying abroad, you will become much more self-sufficient and learn how to do things for yourself!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/sign-up">
              <button className="px-8 py-4 rounded-xl bg-white text-primary font-semibold hover:bg-card transition-all transform hover:scale-105 shadow-lg">
                Begin Your Global Education Journey
              </button>
            </Link>
            <Link href="/college">
              <button className="px-8 py-4 rounded-xl bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-all transform hover:scale-105 shadow-lg">
                Discover International Universities
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

