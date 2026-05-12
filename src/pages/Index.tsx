import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import Statistics from "@/components/Statistics";
import Process from "@/components/Process";
import Benefits from "@/components/Benefits";
import FinalCTA from "@/components/FinalCTA";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import MobileStickyCTA from "@/components/MobileStickyCTA";
import Header from "@/components/Header";
import Footer from "@/components/Footer";


const Index = () => {
  return (
    <main className="min-h-screen scroll-smooth bg-background">
      <Header />
      <Hero />
      <Testimonials />
      <SocialProof />
      <Process />
      <Benefits />
      <Statistics />
      <FAQ />
      <FinalCTA />
      <MobileStickyCTA />
      <Footer />
    </main>
  );
};

export default Index;
