/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FloatingCards } from "./components/FloatingCards";
import { BackgroundSlideshow } from "./components/BackgroundSlideshow";
import { Sparkles, Wand2 } from "lucide-react";
import { MenuScreen } from "./components/MenuScreen";
import { PortfolioScreen } from "./components/PortfolioScreen";
import { BackgroundScreen } from "./components/BackgroundScreen";
import { KidShowScreen } from "./components/KidShowScreen";
import { ContactScreen } from "./components/ContactScreen";

import { GeneralShowScreen } from "./components/GeneralShowScreen";

export default function App() {
  const [view, setView] = useState<'home' | 'menu' | 'portfolio' | 'background' | 'kidShow' | 'generalShow' | 'contact'>('home');
  const [previousView, setPreviousView] = useState<'home' | 'menu' | 'portfolio' | 'background' | 'kidShow' | 'generalShow' | 'contact'>('home');

  const navigateTo = (newView: typeof view) => {
    setPreviousView(view);
    setView(newView);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans relative overflow-hidden flex flex-col items-center justify-center">
      <AnimatePresence mode="wait">
        {view === 'home' ? (
          <motion.div 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            className="absolute inset-0 w-full h-full flex flex-col items-center justify-center px-6"
          >
            <BackgroundSlideshow />
            <FloatingCards />
            
            {/* Dynamic light gradient effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />

            {/* Content */}
            <div className="z-10 relative flex flex-col items-center text-center max-w-7xl mx-auto w-full">
              {/* Subtle top label */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="flex items-center gap-2 text-gray-400 uppercase tracking-[0.2em] text-xs font-medium mb-6"
              >
                <Wand2 className="w-4 h-4" />
                <span>Prepare to be amazed</span>
                <Sparkles className="w-4 h-4" />
              </motion.div>

              {/* Main Title */}
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.4 }}
                className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-[#D4AF37] leading-none mb-4 flex flex-col items-center"
              >
                <span className="tracking-widest font-magic">HYPNOTRICK</span>
                <span className="italic text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif mt-2 font-light text-[#D4AF37]/80">Show</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
                className="mt-8 md:mt-12 text-lg md:text-xl text-gray-400 font-light max-w-2xl leading-relaxed"
              >
                When Imagination become a Reality
              </motion.p>

              {/* Action Button */}
              <motion.div
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 0.8, delay: 1.2 }}
                 className="mt-16"
              >
                {/* Visit Now Button */}
                <button 
                  type="button" 
                  onClick={() => navigateTo('menu')}
                  className="group relative cursor-pointer"
                >
                  <div className="absolute -inset-1 bg-[#D4AF37] rounded-full blur opacity-20"></div>
                  <div className="relative flex items-center justify-center gap-3 rounded-full bg-[#D4AF37] px-12 py-5 text-sm font-bold uppercase tracking-[0.3em] text-black transition-all hover:bg-[#F2D184]">
                    <span className="relative z-10 flex items-center gap-3">
                      VISIT NOW
                      <motion.span
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      >
                        →
                      </motion.span>
                    </span>
                  </div>
                </button>
              </motion.div>
            </div>
            
            {/* Decorative corners */}
            <div className="absolute top-8 left-8 border-t border-l border-white/20 w-12 h-12 md:w-24 md:h-24 pointer-events-none" />
            <div className="absolute top-8 right-8 border-t border-r border-white/20 w-12 h-12 md:w-24 md:h-24 pointer-events-none" />
            <div className="absolute bottom-8 left-8 border-b border-l border-white/20 w-12 h-12 md:w-24 md:h-24 pointer-events-none" />
            <div className="absolute bottom-8 right-8 border-b border-r border-white/20 w-12 h-12 md:w-24 md:h-24 pointer-events-none" />
          </motion.div>
        ) : view === 'portfolio' ? (
          <PortfolioScreen key="portfolio" onBack={() => navigateTo('menu')} />
        ) : view === 'background' ? (
          <BackgroundScreen key="background" onBack={() => navigateTo('menu')} />
        ) : view === 'kidShow' ? (
          <KidShowScreen key="kidShow" onBack={() => navigateTo('menu')} onBooking={() => navigateTo('contact')} />
        ) : view === 'generalShow' ? (
          <GeneralShowScreen key="generalShow" onBack={() => navigateTo('menu')} onBooking={() => navigateTo('contact')} />
        ) : view === 'contact' ? (
          <ContactScreen key="contact" onBack={() => navigateTo(previousView)} />
        ) : (
          <MenuScreen 
            key="menu" 
            onBack={() => navigateTo('home')} 
            onSelectPortofolio={() => navigateTo('portfolio')} 
            onSelectBackground={() => navigateTo('background')}
            onSelectKidShow={() => navigateTo('kidShow')}
            onSelectGeneralShow={() => navigateTo('generalShow')}
            onSelectContact={() => navigateTo('contact')}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
