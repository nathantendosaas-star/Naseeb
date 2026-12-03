import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLocation } from "react-router-dom";

export default function BrandTransition() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    setVisible(true);
    const timeout = window.setTimeout(() => setVisible(false), reducedMotion ? 220 : 640);
    return () => window.clearTimeout(timeout);
  }, [pathname, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading page"
          className="pointer-events-none fixed inset-0 z-[200] flex items-center justify-center bg-[#1c201d]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reducedMotion ? 0.12 : 0.24, ease: "easeOut" } }}
          transition={{ duration: reducedMotion ? 0.12 : 0.16, ease: "easeOut" }}
        >
          <div className="flex flex-col items-center gap-5">
            <svg viewBox="0 0 100 100" className="h-20 w-20 sm:h-24 sm:w-24" aria-hidden="true">
              <motion.path
                d="M 20 80 L 20 20 L 50 60 L 80 20 L 80 80"
                fill="none"
                stroke="#F2BE1A"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.7 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: reducedMotion ? 0.12 : 0.48, ease: "easeInOut" }}
              />
            </svg>
            <span className="text-[9px] font-semibold uppercase tracking-[.36em] text-[#eceee8]/80">
              Masembe Group
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
