import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, Facebook, Instagram } from "lucide-react";
import { FloatingCards } from "./FloatingCards";

// A custom WhatsApp icon because it's not in standard lucide-react sometimes, or we can see if it's there.
const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
  </svg>
);

interface ContactScreenProps {
  onBack: () => void;
  key?: React.Key;
}

export function ContactScreen({ onBack }: ContactScreenProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#050505] text-white p-4 md:p-8 pt-24 font-sans relative overflow-x-hidden w-full flex flex-col items-center justify-center"
    >
      <FloatingCards />
      
      <button 
        onClick={onBack}
        className="fixed top-6 left-6 md:top-8 md:left-8 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all backdrop-blur-md border border-white/20 hover:scale-110 active:scale-95"
      >
        <ArrowLeft className="w-6 h-6 text-white" />
      </button>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md relative z-10 flex flex-col gap-6 items-stretch px-4"
      >
        <h2 className="text-3xl md:text-5xl font-serif text-[#D4AF37] text-center tracking-widest font-bold drop-shadow-[0_2px_10px_rgba(212,175,55,0.4)]">
          CONTACT US
        </h2>

        <div className="flex flex-col gap-4 mt-2">
          <h3 className="text-center text-[#D4AF37] font-serif text-lg md:text-xl tracking-wider uppercase mb-2" style={{ textShadow: "0 2px 4px rgba(0,0,0,0.8)" }}>
            Follow Our Social Media
          </h3>

          {/* Facebook Button */}
        <motion.button
          onClick={() => window.open('https://www.facebook.com/martenwahab', '_blank', 'noopener,noreferrer')}
          whileHover={{ scale: 1.05, y: -5, rotateX: 5 }}
          whileTap={{ scale: 0.95 }}
          className="relative group p-4 rounded-2xl flex items-center justify-center gap-4 bg-gradient-to-b from-[#1877F2] to-[#0A52B5] shadow-[0_10px_20px_rgba(24,119,242,0.6),inset_0_2px_4px_rgba(255,255,255,0.4),inset_0_-4px_6px_rgba(0,0,0,0.3)] border border-[#1877F2]/50 overflow-hidden"
          style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
        >
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div 
            className="p-3 rounded-xl shadow-[0_5px_15px_rgba(0,0,0,0.4)] backdrop-blur transition-transform duration-300"
            style={{ transform: "translateZ(30px)" }}
          >
            <Facebook className="w-8 h-8 text-white drop-shadow-md" />
          </div>
          <span 
            className="text-white font-bold text-2xl tracking-widest uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] transition-transform duration-300"
            style={{ transform: "translateZ(20px)" }}
          >
            Facebook
          </span>
        </motion.button>

        {/* Instagram Button */}
        <motion.button
          onClick={() => window.open('https://www.instagram.com/martenhypnotrick', '_blank', 'noopener,noreferrer')}
          whileHover={{ scale: 1.05, y: -5, rotateX: 5 }}
          whileTap={{ scale: 0.95 }}
          className="relative group p-4 rounded-2xl flex items-center justify-center gap-4 bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F56040] shadow-[0_10px_20px_rgba(225,48,108,0.6),inset_0_2px_4px_rgba(255,255,255,0.4),inset_0_-4px_6px_rgba(0,0,0,0.3)] border border-[#E1306C]/50 overflow-hidden"
          style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
        >
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div 
            className="p-3 rounded-xl shadow-[0_5px_15px_rgba(0,0,0,0.4)] backdrop-blur transition-transform duration-300"
            style={{ transform: "translateZ(30px)" }}
          >
            <Instagram className="w-8 h-8 text-white drop-shadow-md" />
          </div>
          <span 
            className="text-white font-bold text-2xl tracking-widest uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] transition-transform duration-300"
            style={{ transform: "translateZ(20px)" }}
          >
            Instagram
          </span>
        </motion.button>
        </div>

        <div className="flex flex-col gap-4 mt-6">
          <h3 className="text-center text-[#D4AF37] font-serif text-lg md:text-xl tracking-wider uppercase mb-2" style={{ textShadow: "0 2px 4px rgba(0,0,0,0.8)" }}>
            Call Us for more info
          </h3>

          {/* WhatsApp Button */}
        <motion.button
          onClick={() => window.open('https://wa.me/6282193375827', '_blank', 'noopener,noreferrer')}
          whileHover={{ scale: 1.05, y: -5, rotateX: 5 }}
          whileTap={{ scale: 0.95 }}
          className="relative group p-4 rounded-2xl flex items-center justify-center gap-4 bg-gradient-to-b from-[#25D366] to-[#128C7E] shadow-[0_10px_20px_rgba(37,211,102,0.6),inset_0_2px_4px_rgba(255,255,255,0.4),inset_0_-4px_6px_rgba(0,0,0,0.3)] border border-[#25D366]/50 overflow-hidden"
          style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
        >
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div 
            className="p-3 rounded-xl shadow-[0_5px_15px_rgba(0,0,0,0.4)] backdrop-blur transition-transform duration-300"
            style={{ transform: "translateZ(30px)" }}
          >
            <WhatsAppIcon className="w-8 h-8 text-white drop-shadow-md" />
          </div>
          <span 
            className="text-white font-bold text-2xl tracking-widest uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] transition-transform duration-300"
            style={{ transform: "translateZ(20px)" }}
          >
            WhatsApp
          </span>
        </motion.button>
        </div>
      </motion.div>

      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/10 blur-[150px] rounded-full pointer-events-none" />
    </motion.div>
  );
}
