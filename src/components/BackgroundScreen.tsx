import React from "react";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";

interface BackgroundScreenProps {
  onBack: () => void;
  key?: React.Key;
}

const collageItems = [
  {
    type: "image",
    src: "/FRD09530.jpg",
    alt: "Morten magic journey",
    rotation: "-rotate-6",
    className: "col-span-1 md:col-span-2 row-span-2",
  },
  {
    type: "text",
    content: "Belajar SULAP secara serius untuk pertama kalinya sejak tahun 2008. Di tahun 2011 pertama kalinya fokus pada Genre Mentalist dan mengikuti beberapa ajang kompetisi Nasional",
    rotation: "rotate-2",
    className: "col-span-1 md:col-span-2",
  },
  {
    type: "image",
    src: "/FRD09576.jpg",
    alt: "Morten performance",
    rotation: "rotate-4",
    className: "col-span-1",
  },
  {
    type: "image",
    src: "/FRD09714.jpg",
    alt: "Action shot",
    rotation: "-rotate-2",
    className: "col-span-1 md:col-span-2",
  },
  {
    type: "text",
    content: "sejak 2013 sudah berprofesi menjadi Professional Magician, hingga saat ini menjadi satu-satunya Magician di Gorontalo. Dari KID SHOW hingga GENERAL SHOW sebagai Entertainer di berbagai event di Gorontalo sampai Luar Gorontalo.",
    rotation: "-rotate-1",
    className: "col-span-1 md:col-span-3",
  },
  {
    type: "image",
    src: "/FRD07470.JPG",
    alt: "Intense focus",
    rotation: "rotate-5",
    className: "col-span-1",
  },
  {
    type: "image",
    src: "/FRD07484.JPG",
    alt: "Atmosphere",
    rotation: "-rotate-3",
    className: "col-span-1",
  },
];

export function BackgroundScreen({ onBack }: BackgroundScreenProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#0a0a0a] text-white p-4 md:p-8 pt-24 font-sans relative overflow-x-hidden"
    >
      <button 
        onClick={onBack}
        className="fixed top-6 left-6 md:top-8 md:left-8 z-50 p-2 rounded-full bg-black/50 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-md group flex items-center gap-3 overflow-hidden"
      >
        <ArrowLeft className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">Back</span>
      </button>

      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <h1 className="text-4xl md:text-6xl font-serif tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-[#D4AF37] to-[#8a7220] mb-4 drop-shadow-[0_2px_15px_rgba(212,175,55,0.2)]">
            BACKGROUND & STORY
          </h1>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent mx-auto" />
        </motion.div>

        {/* Scattered Collage Layout */}
        <div className="relative max-w-5xl mx-auto flex flex-col md:flex-row flex-wrap justify-center items-center gap-10 md:gap-16 pb-24">
          
          {collageItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: parseFloat(item.rotation?.replace('rotate-', '').replace('-', '-')) || 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ scale: 1.05, zIndex: 10, rotate: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className={`relative ${item.type === 'image' ? 'w-64 h-80 md:w-80 md:h-96' : 'w-full md:w-96 p-8 bg-black/40 border border-[#D4AF37]/20 rounded-lg'} shadow-2xl backdrop-blur-sm group transition-all duration-500`}
            >
              {item.type === 'image' ? (
                <div className="w-full h-full p-3 bg-white/5 rounded-lg border border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.5)]">
                  <div className="w-full h-full bg-black/60 rounded flex items-center justify-center overflow-hidden relative">
                    <img 
                      src={item.src} 
                      alt={item.alt}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300 relative z-10"
                      onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement?.classList.add('bg-zinc-800') }}
                    />
                  </div>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-center">
                  <p className="text-gray-300 font-light leading-relaxed text-lg italic">
                    "{item.content}"
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
