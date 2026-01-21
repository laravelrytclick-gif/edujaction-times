"use client";

import React from 'react';
import Link from 'next/link';
import { MapPin, Globe, GraduationCap, Users, TrendingUp, BookOpen, ChevronRight } from 'lucide-react';

interface CountryCard {
  slug: string;
  name: string;
  fullName: string;
  flag: string;
  capital: string;
  population: string;
  universities: number;
  description: string;
}

const countries: CountryCard[] = [
  {
    slug: "usa",
    name: "USA",
    fullName: "United States of America",
    flag: "🇺🇸",
    capital: "Washington D.C.",
    population: "331.9 million",
    universities: 4000,
    description: "World-renowned universities with cutting-edge research facilities and diverse academic programs."
  },
  {
    slug: "uk",
    name: "UK",
    fullName: "United Kingdom",
    flag: "🇬🇧",
    capital: "London",
    population: "67.9 million",
    universities: 160,
    description: "Home to prestigious Russell Group universities with rich academic heritage and global reputation."
  },
  {
    slug: "canada",
    name: "Canada",
    fullName: "Canada",
    flag: "🇨🇦",
    capital: "Ottawa",
    population: "38.2 million",
    universities: 100,
    description: "Quality education with affordable tuition and welcoming environment for international students."
  },
  {
    slug: "australia",
    name: "Australia",
    fullName: "Australia",
    flag: "🇦🇺",
    capital: "Canberra",
    population: "25.7 million",
    universities: 43,
    description: "High-quality education system with excellent research opportunities and vibrant campus life."
  },
  {
    slug: "germany",
    name: "Germany",
    fullName: "Germany",
    flag: "🇩🇪",
    capital: "Berlin",
    population: "83.2 million",
    universities: 400,
    description: "Low-cost or tuition-free education with strong emphasis on research and innovation."
  },
  {
    slug: "france",
    name: "France",
    fullName: "France",
    flag: "🇫🇷",
    capital: "Paris",
    population: "67.4 million",
    universities: 250,
    description: "Rich cultural experience combined with excellent academic institutions and research centers."
  },
  {
    slug: "netherlands",
    name: "Netherlands",
    fullName: "Netherlands",
    flag: "🇳🇱",
    capital: "Amsterdam",
    population: "17.4 million",
    universities: 60,
    description: "High-quality education with innovative teaching methods and strong international focus."
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    fullName: "New Zealand",
    flag: "🇳🇿",
    capital: "Wellington",
    population: "5.1 million",
    universities: 8,
    description: "Safe environment with excellent education system and stunning natural surroundings."
  }
];

export default function CountriesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-card border-b">
        <div className="max-w-7xl mx-auto px-6 py-3 text-sm text-card-foreground">
          Home &gt; Countries
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Study Abroad Destinations</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover your ideal study destination from world-renowned countries offering quality education,
            cultural experiences, and career opportunities.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="text-center p-6 bg-card rounded-lg shadow-sm">
            <Globe className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-bold text-primary">{countries.length}</div>
            <div className="text-sm text-muted-foreground">Countries</div>
          </div>
          <div className="text-center p-6 bg-card rounded-lg shadow-sm">
            <GraduationCap className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-bold text-primary">5000+</div>
            <div className="text-sm text-muted-foreground">Universities</div>
          </div>
          <div className="text-center p-6 bg-card rounded-lg shadow-sm">
            <Users className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-bold text-primary">2M+</div>
            <div className="text-sm text-muted-foreground">Students</div>
          </div>
          <div className="text-center p-6 bg-card rounded-lg shadow-sm">
            <TrendingUp className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-bold text-primary">95%</div>
            <div className="text-sm text-muted-foreground">Employability</div>
          </div>
        </div>

        {/* Countries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {countries.map((country) => (
            <Link
              key={country.slug}
              href={`/countries/${country.slug}`}
              className="group relative bg-card rounded-lg shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:bg-blue-100 z-10"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">{country.flag}</div>
                  <div>
                    <h3 className="text-xl font-bold text-card-foreground group-hover:text-primary duration-300 z-20">
                      {country.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{country.capital}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {country.description}
                </p>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    <span className="font-medium">{country.universities}+ universities</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-primary text-primary-foreground rounded-lg p-8 text-center">
          <BookOpen className="w-12 h-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Not Sure Which Country is Right for You?</h2>
          <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
            Our expert counselors can help you choose the perfect study destination based on your
            academic goals, budget, and career aspirations.
          </p>
          <button className="bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
            Get Free Consultation
          </button>
        </div>
      </div>
    </div>
  );
}
