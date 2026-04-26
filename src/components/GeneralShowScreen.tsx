import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { FloatingCards } from "./FloatingCards";

interface GeneralShowScreenProps {
  onBack: () => void;
  onBooking?: () => void;
  key?: React.Key;
}

const collageItems = [
  {
    src: "/FRD09697.jpg",
    alt: "Standard Package",
    rotation: "-rotate-3",
    colorFrom: "from-blue-600",
    colorTo: "to-cyan-600",
    details: [
      "Durasi show -/+ 10 menit",
      "Genre show : Silent Act/General/Classic",
      "Efek : Memunculkan tongkat, payung, bunga, api, dove/burung, dsb..."
    ]
  },
  {
    src: "/FRD09576.jpg",
    alt: "Medium Package",
    rotation: "rotate-2",
    colorFrom: "from-purple-600",
    colorTo: "to-fuchsia-600",
    details: [
      "Durasi show -/+ 15 menit",
      "Genre show : Silent Act/General/Classic/Mentalism/Illusion",
      "Efek : Standard routine + Parlour Magic/Interaktif + Floating illusion"
    ]
  },
  {
    src: "/FRD09695.jpg",
    alt: "Special Package",
    rotation: "rotate-4",
    colorFrom: "from-amber-500",
    colorTo: "to-red-600",
    details: [
      "Durasi show 15-20 menit",
      "Genre show : Silent Act / General / Classic / Mentalism / Illusion / Escape / Extreme",
      "Efek : Full show, Brand moment atau Telekinesis atau Meloloskan diri atau lainnya"
    ]
  }
];

export function GeneralShowScreen({ onBack, onBooking }: GeneralShowScreenProps) {
  const [selectedPackage, setSelectedPackage] = useState<typeof collageItems[0] | null>(null);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#050505] text-white p-4 md:p-8 pt-24 font-sans relative flex flex-col items-center justify-center overflow-x-hidden overflow-y-auto"
    >
      <FloatingCards />
      
      <button 
        onClick={onBack}
        className="fixed top-6 left-6 md:top-8 md:left-8 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-md"
      >
        <ArrowLeft className="w-6 h-6 text-white" />
      </button>
      
      <motion.h1 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-serif text-[#D4AF37] mb-16 tracking-widest text-center flex items-center justify-center gap-4" 
        style={{ textShadow: "0 2px 10px rgba(212, 175, 55, 0.3)" }}
      >
        <span className="text-xl md:text-2xl">★</span>
        GENERAL SHOW
        <span className="text-xl md:text-2xl">★</span>
      </motion.h1>

      <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-center justify-center w-full max-w-6xl relative z-10 px-4 mb-16">
         {collageItems.map((item, i) => (
           <motion.div
             key={i}
             initial={{ opacity: 0, y: 50, rotate: 0 }}
             animate={{ opacity: 1, y: 0, rotate: parseFloat(item.rotation.replace('rotate-', '').replace('-', '-')) || 0 }}
             whileHover={{ scale: 1.05, zIndex: 20, rotate: 0, y: -15 }}
             transition={{ delay: i * 0.2 + 0.3, duration: 0.6 }}
             className={`relative w-64 h-80 md:w-80 md:h-96 p-3 bg-white/5 rounded-lg border border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.5)] group`}
           >
             <div className="w-full h-full bg-black/60 rounded flex items-center justify-center overflow-hidden relative">
               <img 
                 src={item.src}
                 alt={item.alt}
                 className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300 relative z-10"
               />
               <div className="absolute inset-x-0 bottom-4 flex justify-center z-20 pointer-events-auto">
                 <button 
                   onClick={() => setSelectedPackage(selectedPackage?.alt === item.alt ? null : item)}
                   className={`relative overflow-hidden px-5 py-3 rounded-xl shadow-[0_8px_16px_rgba(0,0,0,0.6)] font-serif tracking-widest font-bold text-xs md:text-sm text-white uppercase transform hover:scale-105 active:scale-95 transition-all duration-300 bg-gradient-to-br ${item.colorFrom} ${item.colorTo} border border-white/30`}
                   style={{
                     boxShadow: selectedPackage?.alt === item.alt ? "0 0 20px rgba(255,255,255,0.4)" : "inset 0px 2px 4px rgba(255,255,255,0.4), inset 0px -4px 6px rgba(0,0,0,0.3), 0 10px 20px rgba(0,0,0,0.8)"
                   }}
                 >
                   <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-white/30 pointer-events-none" />
                   <span className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">{item.alt}</span>
                 </button>
               </div>
             </div>
           </motion.div>
         ))}
      </div>
      
      <AnimatePresence mode="wait">
        {selectedPackage && selectedPackage.details && selectedPackage.details.length > 0 && (
          <motion.div
            key={selectedPackage.alt}
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full max-w-3xl relative z-20 px-4 mb-24 flex flex-col items-center"
          >
            <div className={`w-full bg-gradient-to-b from-black/80 to-black/40 backdrop-blur-md rounded-3xl p-8 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col items-center`}>
              <h3 className="text-2xl font-serif text-[#D4AF37] mb-6 tracking-widest uppercase flex items-center gap-3">
                <span className="w-12 h-[1px] bg-[#D4AF37]/50" />
                {selectedPackage.alt}
                <span className="w-12 h-[1px] bg-[#D4AF37]/50" />
              </h3>
              
              <ul className="text-white/90 space-y-4 text-base md:text-lg mb-10 w-full max-w-xl text-left font-sans tracking-wide">
                {selectedPackage.details.map((detail, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 + 0.2 }}
                    className="flex items-start gap-4"
                  >
                    <span className="text-[#D4AF37] text-xl leading-none mt-1">✦</span> 
                    <span className="leading-relaxed drop-shadow-sm">{detail}</span>
                  </motion.li>
                ))}
              </ul>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                <button 
                  onClick={onBooking}
                  className="bg-yellow-500 hover:bg-yellow-400 text-black font-sans font-black tracking-widest uppercase py-4 px-10 rounded-xl shadow-[0_10px_25px_rgba(234,179,8,0.4)] transform hover:-translate-y-1 active:scale-95 transition-all duration-300"
                >
                  BOOKING NOW!
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-900/10 blur-[150px] rounded-full pointer-events-none" />
    </motion.div>
  );
}
