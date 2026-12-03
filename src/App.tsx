import React, { useEffect, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import Lenis from "lenis";

import ZeroPage from "./pages/ZeroPage";
import CarLandingPage from "./pages/cars/CarLandingPage";
import PropertyLandingPage from "./pages/property/PropertyLandingPage";
import ShowroomPage from "./pages/cars/ShowroomPage";
import InventoryPage from "./pages/cars/InventoryPage";
import CarDetailPage from "./pages/cars/CarDetailPage";
import WorkshopPage from "./pages/cars/WorkshopPage";
import ImportPage from "./pages/cars/ImportPage";
import ProjectsPage from "./pages/property/ProjectsPage";
import PropertyDetailPage from "./pages/property/PropertyDetailPage";
import LuxuryResidentialPage from "./pages/property/LuxuryResidentialPage";
import OngoingDevelopmentsPage from "./pages/property/OngoingDevelopmentsPage";
import CommercialPlazaPage from "./pages/property/CommercialPlazaPage";
import FutureConceptsPage from "./pages/property/FutureConceptsPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import AdminPage from "./pages/AdminPage";
import NotFoundPage from "./pages/NotFoundPage";

import GlobalHeader from "./components/GlobalHeader";
import WhatsAppCTA from "./components/WhatsAppCTA";
import Footer from "./components/Footer";
import ErrorBoundary from "./components/ErrorBoundary";
import { useTracking } from "./hooks/useTracking";

function ScrollToTop({ lenisRef }: { lenisRef: React.MutableRefObject<Lenis | null> }) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname, lenisRef]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><ZeroPage /></PageTransition>} />
        <Route path="/cars" element={<PageTransition><CarLandingPage /></PageTransition>} />
        <Route path="/cars/showroom" element={<PageTransition><ShowroomPage /></PageTransition>} />
        <Route path="/cars/inventory" element={<PageTransition><InventoryPage /></PageTransition>} />
        <Route path="/cars/inventory/:id" element={<PageTransition><CarDetailPage /></PageTransition>} />
        <Route path="/cars/workshop" element={<PageTransition><WorkshopPage /></PageTransition>} />
        <Route path="/cars/import" element={<PageTransition><ImportPage /></PageTransition>} />
        <Route path="/property" element={<PageTransition><PropertyLandingPage /></PageTransition>} />
        <Route path="/property/projects" element={<PageTransition><ProjectsPage /></PageTransition>} />
        <Route path="/property/luxury" element={<PageTransition><LuxuryResidentialPage /></PageTransition>} />
        <Route path="/property/ongoing" element={<PageTransition><OngoingDevelopmentsPage /></PageTransition>} />
        <Route path="/property/commercial" element={<PageTransition><CommercialPlazaPage /></PageTransition>} />
        <Route path="/property/future" element={<PageTransition><FutureConceptsPage /></PageTransition>} />
        <Route path="/property/detail/:id" element={<PageTransition><PropertyDetailPage /></PageTransition>} />
        <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
        <Route path="/admin" element={<PageTransition><AdminPage /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFoundPage /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="w-full h-full flex-grow flex flex-col"
    >
      {children}
    </motion.div>
  );
}

function AppContent() {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  useTracking();

  useEffect(() => {
    const path = location.pathname;
    document.documentElement.dataset.vertical = path.startsWith("/property")
      ? "estate"
      : path.startsWith("/cars")
        ? "motors"
        : "group";
    document.body.className = path === "/"
      ? ""
      : path.startsWith("/cars")
        ? "theme-auto"
        : "theme-re";
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === "/") return;
    const lenis = new Lenis({
      lerp: 0.07,
      smoothWheel: true,
      orientation: "vertical",
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [location.pathname]);

  return (
    <ErrorBoundary>
      <ScrollToTop lenisRef={lenisRef} />
      <GlobalHeader />
      <div className="min-h-screen flex flex-col">
        <main className="flex-grow flex flex-col"><AnimatedRoutes /></main>
        <Footer />
      </div>
      <WhatsAppCTA />
    </ErrorBoundary>
  );
}

export default function App() {
  return <Router><AppContent /></Router>;
}
