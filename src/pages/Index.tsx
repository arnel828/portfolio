import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Benefits from "@/components/WebProjects";
import Services from "@/components/Services";
import Features from "@/components/Features";
import Process from "@/components/Process";
import SuccessStories from "@/components/SuccessStories";
import Tech from "@/components/Tech";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Comparison from "@/components/Comparison";
import Team from "@/components/Team";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Tech />
      <Process />
      {/* <Benefits /> */}
      {/* <Features /> */}
      {/* <SuccessStories /> */}
      {/* <Testimonials /> */}
      {/* <Pricing /> */}
      {/* <FAQ /> */}
      {/* <Comparison /> */}
      {/* <Team /> */}
      <Footer />
    </div>
  );
};

export default Index;
