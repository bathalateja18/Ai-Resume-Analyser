import NavBar from "../MainUI/NavBar";
import AboutSectionHeader from "./AboutSectionHeader";
import AboutFeaturesSection from "./AboutFeaturesSection";
import TechnologyAboutSection from "./TechnologyAboutSection";

const AboutMainUI = () => {
  return (
    <>
      <NavBar
        title="About"
        description="Architecture, Capabilities, and technology stack"
      />
      <AboutSectionHeader />
      <AboutFeaturesSection />
      <TechnologyAboutSection />
    </>
  );
};

export default AboutMainUI;
