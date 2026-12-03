import { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import MobileDrawer from "./components/MobileDrawer";
import HeroCarousel from "./components/HeroCarousel";
import FindModelSection from "./components/FindModelSection";
import LatestAdditions from "./components/LatestAdditions";
import NewsSection from "./components/NewsSection";
import AboutUs from "./components/AboutUs";
import GetInTouch from "./components/GetInTouch";
import OurMission from "./components/OurMission";
import JoinSection from "./components/JoinSection";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";
import EditionModal from "./components/EditionModal";

export default function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isNavOverLight, setIsNavOverLight] = useState(false);
  const [activeEdition, setActiveEdition] = useState(null);
  const [cookieDismissed, setCookieDismissed] = useState(false);

  const latestSectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = latestSectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const navHeight = 64;
      const isOverWhite = rect.top <= navHeight * 0.7 && rect.bottom > navHeight * 0.7;
      setIsNavOverLight(isOverWhite);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Navbar
        isOverLight={isNavOverLight}
        isDrawerOpen={isDrawerOpen}
        onOpenDrawer={() => setIsDrawerOpen(true)}
      />

      <MobileDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />

      <main>
        <HeroCarousel
          onDiscoverEdition={(edition) => setActiveEdition(edition)}
          cookieDismissed={cookieDismissed}
        />
        <FindModelSection />
        <LatestAdditions sectionRef={latestSectionRef} />
        <NewsSection />
        <AboutUs />
        <GetInTouch />
        <OurMission />
        <JoinSection />
      </main>

      <Footer />

      <CookieBanner dismissed={cookieDismissed} onAccept={() => setCookieDismissed(true)} />

      <EditionModal editionName={activeEdition} onClose={() => setActiveEdition(null)} />
    </>
  );
}
