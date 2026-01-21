import Image from "next/image";
import Hero from "./components/Hero";
import Category from "./components/category";
import StatsSection from "./components/stats";
import PremiumServices from "./components/Service";
import ProcessSteps from "./components/ProcessSteps";
import StudentStoriesExact from "./components/StudentSuccessStories";
import LatestInsights from "./components/LatestInsights";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import Navbar from "./components/navbar";
import UpcomingExams from "./components/exams";
import ExploreProgramsComponent from "./components/ExplorePrograms";
import PopularDestinations from "./components/PopularDestinations";
import ExamDashboard from "./components/ExamDashboard";
import PopularColleges from "./components/PopularColleges";

export default function Home() {
  return (
    <div className="bg-background w-full">
      <Navbar />
      <Hero />
      <StatsSection/>
      <ExamDashboard/>
      <PopularDestinations/>
      <PopularColleges/>
      <PremiumServices/>
      <ProcessSteps/>
      <StudentStoriesExact/>
      <CTASection/>
      <Footer />
    </div>
  );
}