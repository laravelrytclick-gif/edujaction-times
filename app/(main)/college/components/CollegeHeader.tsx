import React from 'react';
import { GraduationCap, MapPin, BookOpen, Download, Phone } from 'lucide-react';

interface CollegeHeaderProps {
  name: string;
  location: string;
  courseCount: number;
  type: string;
  established: string;
  ranking: string;
  onBrochureClick?: () => void;
  onApplyClick?: () => void;
}

const CollegeHeader: React.FC<CollegeHeaderProps> = ({
  name,
  location,
  courseCount,
  type,
  established,
  ranking,
  onBrochureClick,
  onApplyClick,
}) => {
  return (
    <div className="bg-card border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-responsive py-responsive">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* College Logo */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 self-center sm:self-start">
              <GraduationCap className="w-8 h-8 sm:w-12 sm:h-12 text-primary-foreground" />
            </div>

            {/* College Info */}
            <div className="text-center sm:text-left">
              <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
                {name}
              </h1>
              <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3 sm:gap-4 text-sm">
                <div className="flex items-center gap-1 text-primary">
                  <MapPin className="w-4 h-4" />
                  <span>{location}</span>
                </div>
                <div className="flex items-center gap-1 text-accent">
                  <BookOpen className="w-4 h-4" />
                  <span>{courseCount} Courses</span>
                </div>
              </div>
              <div className="flex flex-wrap justify-center sm:justify-start gap-4 sm:gap-6 mt-3 text-sm text-foreground">
                <span>{type}</span>
                <span>|</span>
                <span>Estd. {established}</span>
                <span>|</span>
                <span className="font-semibold text-primary">
                  {ranking}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onBrochureClick}
              className="px-6 py-2.5 bg-background hover:bg-card text-foreground rounded-full font-medium flex items-center gap-2 transition-all shadow-sm hover:shadow-md"
            >
              <Download className="w-4 h-4" />
              Brochure
            </button>
            <button
              onClick={onApplyClick}
              className="px-6 py-2.5 bg-primary hover:bg-primary hover:opacity-90 text-primary-foreground rounded-full font-medium flex items-center gap-2 transition-all shadow-sm hover:shadow-md"
            >
              <Phone className="w-4 h-4" />
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollegeHeader;
