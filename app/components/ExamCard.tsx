import { Calendar, ExternalLink } from "lucide-react";
import Link from "next/link";
import React from "react";

interface Exam {
  logo: React.ReactNode;
  mode: string;
  name: string;
  title?: string;
  date: string;
  slug: string;
}

function ExamCard({ exam }: { exam: Exam }) {
    return (
      <div className="group shadow-sm bg-card border border-card rounded-xl flex flex-col justify-between transition-all duration-300 hover:border-accent hover:shadow-md w-full">
        <div className="p-4 sm:p-5">
          {/* Top Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="h-10 w-12 flex items-center justify-center bg-background rounded-lg border border-card text-[10px] font-black text-foreground uppercase tracking-tighter text-center leading-tight">
              {exam.logo}
            </div>
            <span
              className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-md font-bold ${
                exam.mode === "Online"
                  ? "bg-card text-primary"
                  : "bg-card text-accent"
              }`}
            >
              {exam.mode}
            </span>
          </div>
  
          {/* Info Section */}
          <div className="mb-6">
            <h3 className="font-bold text-lg text-foreground leading-tight group-hover:text-primary transition-colors">
              {exam.name}
            </h3>
            <p className="text-xs text-foreground mt-1 font-medium italic">
              {exam.title || "Entrance Exam"}
            </p>
          </div>
  
          {/* Simplified Date */}
          <div className="flex items-center gap-2 text-foreground">
            <Calendar className="w-3.5 h-3.5 text-accent" />
            <span className="text-xs font-semibold">{exam.date}</span>
          </div>
        </div>
  
        {/* Action Footer */}
        <div className="px-4 sm:px-5 pb-4 sm:pb-5 mt-2 flex gap-2 sm:gap-3">
          <button className="flex-1 text-sm sm:text-[13px] font-bold text-foreground hover:text-primary transition-colors py-3 sm:py-2 touch-target rounded-md hover:bg-primary/5">
            Details
          </button>
          <Link
            href={`/exam/${exam.slug}`}
            className="flex-[1.5] bg-primary hover:bg-primary hover:opacity-90 text-primary-foreground text-sm sm:text-[13px] font-bold py-3 sm:py-2 rounded-lg transition-all flex items-center justify-center gap-2 shadow-sm shadow-primary/20 touch-target"
          >
            Apply Now
            <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
          </Link>
        </div>
      </div>
    );
  }

  export default ExamCard;