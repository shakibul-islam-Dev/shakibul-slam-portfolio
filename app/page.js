import Hero from "./Components/Hero/Hero";
import Navigation from "./Components/Navigation/Navigation";
import TechStack from "./Components/TechStack/TechStack";
import ProjectSection from "./Components/Projects/ProjectSection";
import AboutMe from "./Components/About/About";
import ContactInfo from "./Components/Contact/ContactInfo";
import Footer from "./Components/Footer/Footer";
import Stats from "./Components/Stats/Stats";
import Services from "./Components/Services/Services";
import CursorGlow from "./Components/CursorGlow/CursorGlow";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans">
      <CursorGlow />
      <Navigation />

      <main className="flex-1 w-full">
        <Hero />
        <Stats />
        <AboutMe />
        <Services />
        <TechStack />
        <ProjectSection />
        <ContactInfo />
      </main>

      <Footer />
    </div>
  );
}
