import Image from "next/image";
import Hero from "../components/Hero";
import StatsSection from "../components/stats";
import PremiumServices from "../components/Service";
import ProcessSteps from "../components/ProcessSteps";
import StudentStoriesExact from "../components/StudentSuccessStories";
import LatestInsights from "../components/LatestInsights";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";
import UpcomingExams from "../components/exams";
import ExploreProgramsComponent from "../components/ExplorePrograms";

export default function Home() {
  return (
    <div className="bg-background w-full">
      <Hero />
      {/* <ExploreProgramsComponent/> */}
      <LatestInsights/>
      <UpcomingExams/>
      <StatsSection/>
      <PremiumServices/>
      <ProcessSteps/>
      <StudentStoriesExact/>
      <CTASection/>
    </div>
  );
}