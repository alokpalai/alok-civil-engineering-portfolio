"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white dark:bg-navy-950"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="mb-5">
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="currentColor"
              className="text-graphite-200 dark:text-graphite-700"
              strokeWidth="1"
            />
            <motion.circle
              cx="32"
              cy="32"
              r="28"
              stroke="#2B5AA0"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="176"
              initial={{ strokeDashoffset: 176 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
            />
            <line x1="32" y1="14" x2="32" y2="20" stroke="#2B5AA0" strokeWidth="1" />
            <line x1="32" y1="44" x2="32" y2="50" stroke="#2B5AA0" strokeWidth="1" />
          </svg>
          <p className="eyebrow">Loading Portfolio</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
