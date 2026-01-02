import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import WhatYouLearnSection from "@/components/WhatYouLearnSection";
import WhoIsThisForSection from "@/components/WhoIsThisForSection";
import InstructorSection from "@/components/InstructorSection";
import CountdownSection from "@/components/CountdownSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <HeroSection />
        <WhatYouLearnSection />
        <WhoIsThisForSection />
        <InstructorSection />
        <CountdownSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
