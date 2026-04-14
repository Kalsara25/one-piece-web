"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Crew", href: "#crew" },
  { name: "Chapters", href: "#chapters" },
  { name: "Story", href: "#story" },
  { name: "Stats", href: "#stats" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, x: "-50%" }}
      animate={{ y: 0, x: "-50%" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-8 left-1/2 z-[100]"
    >
      <div 
        className={cn(
          "relative flex items-center justify-center px-4 md:px-8 py-3 transition-all duration-500 ease-[cubic-bezier(0.25,0.8,0.25,1)]",
          scrolled
            ? "w-[90vw] md:w-[600px] shadow-[0_20px_50px_rgba(4,10,30,0.8)] backdrop-blur-xl"
            : "w-[95vw] md:w-[700px] shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md",
          "rounded-[50px] overflow-hidden" 
        )}
        style={{
          background: "linear-gradient(145deg, rgba(8, 15, 38, 0.95), rgba(4, 9, 25, 0.98))"
        }}
      >
        <div className="flex items-center space-x-2 sm:space-x-4 md:space-x-8">
          {navLinks.map((link) => {
            const isActive = activeTab === link.name;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveTab(link.name)}
                className={cn(
                  "relative z-0 flex items-center justify-center text-[10px] sm:text-xs uppercase tracking-widest font-semibold transition-colors duration-300 px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 rounded-full",
                  isActive ? "text-white" : "text-zinc-400 hover:text-white"
                )}
                style={{ border: "none", outline: "none" }}
              >
                {/* Sliding grey circular pill background using layoutId */}
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 z-[-1] bg-white/10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    style={{ 
                      borderRadius: 9999, 
                      border: "none", 
                      outline: "none", 
                      boxShadow: "none" 
                    }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}
