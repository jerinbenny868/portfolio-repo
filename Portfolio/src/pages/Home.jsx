import React from "react";
import ThemeToggle from "../componets/ThemeToggle";
import StarBackground from "../componets/StarBackground";
import NavBar from "../componets/NavBar";
import HeroSection from "../componets/HeroSection";
import AboutSection from "../componets/AboutSection";
import SkillsSection from "../componets/SkillsSection";
import ProjectsSection from "../componets/ProjectsSection";
import ContactSection from "../componets/ContactSection";
import Footer from "../componets/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* {Theme Toogle} */}
      <ThemeToggle />

      {/* {Background Effects } */}
      <StarBackground />

      {/* {NavBar} */}
      <NavBar />

      {/* {Main Content} */}
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      {/* {Footer} */}
      <Footer />

      {/* {Optional: Scroll to Top Button} */}
    </div>
  );
};

export default Home;
