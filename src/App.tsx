import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Lenis from "lenis";

import ZeroPage from "./pages/ZeroPage";
const TrackingBridge = lazy(() => import("./components/TrackingBridge"));
const CarLandingPage = lazy(() => import("./pages/cars/CarLandingPage"));
const PropertyLandingPage = lazy(() => import("./pages/property/PropertyLandingPage"));
const ShowroomPage = lazy(() => import("./pages/cars/ShowroomPage"));
const InventoryPage = lazy(() => import("./pages/cars/InventoryPage"));
const CarDetailPage = lazy(() => import("./pages/cars/CarDetailPage"));
const WorkshopPage = lazy(() => import("./pages/cars/WorkshopPage"));
const ImportPage = lazy(() => import("./pages/cars/ImportPage"));
const ProjectsPage = lazy(() => import("./pages/property/ProjectsPage"));
const PropertyDetailPage = lazy(() => import("./pages/property/PropertyDetailPage"));
const LuxuryResidentialPage = lazy(() => import("./pages/property/LuxuryResidentialPage"));
const OngoingDevelopmentsPage = lazy(() => import("./pages/property/OngoingDevelopmentsPage"));
const CommercialPlazaPage = lazy(() => import("./pages/property/CommercialPlazaPage"));
const FutureConceptsPage = lazy(() => import("./pages/property/FutureConceptsPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const InitiativesPage = lazy(() => import("./pages/InitiativesPage"));
const MasembeFoundationPage = lazy(() => import("./pages/MasembeFoundationPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

import HeaderRouter from "./components/HeaderRouter";
import WhatsAppCTA from "./components/WhatsAppCTA";
import Footer from "./components/Footer";
import ExperienceContext from "./components/ExperienceContext";
import ErrorBoundary from "./components/ErrorBoundary";
import BrandTransition from "./components/BrandTransition";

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
    <Suspense fallback={
      <div role="status" aria-label="Loading page" className="fixed inset-0 z-[190] flex flex-col items-center justify-center gap-5 bg-[#1c201d]">
        <svg viewBox="0 0 100 100" className="h-20 w-20 sm:h-24 sm:w-24" aria-hidden="true">
          <path d="M 20 80 L 20 20 L 50 60 L 80 20 L 80 80" fill="none" stroke="#F2BE1A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-[9px] font-semibold uppercase tracking-[.36em] text-[#eceee8]/80">Masembe Group</span>
      </div>
    }>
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
          <Route path="/initiatives" element={<PageTransition><InitiativesPage /></PageTransition>} />
          <Route path="/initiatives/masembe-foundation" element={<PageTransition><MasembeFoundationPage /></PageTransition>} />
          <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
          <Route path="/admin" element={<PageTransition><AdminPage /></PageTransition>} />
          <Route path="*" element={<PageTransition><NotFoundPage /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}

function PageTransition({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="w-full h-full flex-grow flex flex-col"
    >
      {children}
    </motion.div>
  );
}

function AppContent() {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  const [trackingEnabled, setTrackingEnabled] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setTrackingEnabled(true), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const path = location.pathname;
    document.documentElement.dataset.vertical = path.startsWith("/property")
      ? "estate"
      : path.startsWith("/cars")
        ? "motors"
        : path.startsWith("/initiatives")
          ? "foundation"
          : "group";
    document.body.className = path === "/"
      ? ""
      : path.startsWith("/cars")
        ? "theme-auto"
        : path.startsWith("/initiatives")
          ? "theme-foundation"
          : "theme-re";
  }, [location.pathname]);

  useEffect(() => {
    const pageRoot = document.querySelector(".min-h-screen > main");
    if (!pageRoot || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = Array.from(pageRoot.querySelectorAll<HTMLElement>("section:not(.survey-hero), article"));
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("masembe-reveal-visible");
          entry.target.classList.remove("masembe-reveal-pending");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    targets.forEach((target) => {
      target.classList.add("masembe-reveal-pending");
      observer.observe(target);
    });
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === "/" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
      {trackingEnabled && <Suspense fallback={null}><TrackingBridge /></Suspense>}
      <ScrollToTop lenisRef={lenisRef} />
      <BrandTransition />
      <HeaderRouter />
      <div className="min-h-screen flex flex-col">
        <main className="flex-grow flex flex-col"><AnimatedRoutes /></main>
        <ExperienceContext />
        <Footer />
      </div>
      {!location.pathname.startsWith("/admin") && <WhatsAppCTA />}
    </ErrorBoundary>
  );
}

export default function App() {
  return <Router><AppContent /></Router>;
}
