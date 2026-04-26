import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, X, ChevronRight, ChevronLeft } from "lucide-react";
import React, { useState, useEffect } from "react";

interface PortfolioScreenProps {
  onBack: () => void;
  key?: React.Key;
}

const portfolioItems = [
  { 
    id: 1, 
    icon: "♠", 
    iconColor: "text-neutral-900", 
    iconShadow: "0 1px 0 #ffffff, 0 2px 0 #e2e8f0, 0 3px 0 #cbd5e1, 0 6px 12px rgba(255,255,255,0.6)", 
    images: ["/prestasi-1.jpg", "/179755_622097777800956_1667994056_n.jpg"], 
    title: "The Best Parlour Magic - VMC Pro Magic Competition 2013", 
    gradient: "from-[#3b0764] via-[#581c87] to-[#2e1065]", 
    shadow: "hover:shadow-[0_20px_40px_-15px_rgba(88,28,135,0.8)]",
    description: "The Best Parlour Magician pada VMC Magic Pro Competition 2013, yang dilaksanakan di Manado. Kompetisi ini diselenggarakan oleh salah satu Komunitas Sulap ter-Besar di Indonesia, Victor Magic Club.\nKompetisi ini diikuti oleh beberapa Magician se-Sulawesi dari berbagai Genre Magic. VMC Pro Magic Competition 2013 ini dijurikan langsung oleh Master Rizuki yang juga merupakan The Master Season 3 RCTI."
  },
  { 
    id: 2, 
    icon: "♥", 
    iconColor: "text-red-500", 
    iconShadow: "0 1px 0 #b91c1c, 0 2px 0 #991b1b, 0 3px 0 #7f1d1d, 0 6px 10px rgba(0,0,0,0.8)", 
    images: ["/prestasi-2a.jpg", "/prestasi-2b.jpg", "/prestasi-2c.jpg"], 
    title: "The Best Mentalism - Jogja Magic Award 2016", 
    gradient: "from-[#7c2d12] via-[#9a3412] to-[#431407]", 
    shadow: "hover:shadow-[0_20px_40px_-15px_rgba(154,52,18,0.8)]",
    description: "The Best Mentalism Jogja Magic Award 2016, merupakan ajang kompetisi sekaligus penghargaan/Award bagi para Magician yang terus berkarya dan tetap eksis dalam Seni Sulap di Indonesia bahkan sampai ke tingkat Internasional. Jogja Magic Award 2016 berskala Nasional, dilaksanakan di Puncak Kaliurang, Jogjakarta, yang diikuti oleh para Magician di seluruh Indonesia dan dihadiri oleh senior-senior Magician dari seluruh Genre Magic."
  },
  { 
    id: 3, 
    icon: "♣", 
    iconColor: "text-neutral-900", 
    iconShadow: "0 1px 0 #ffffff, 0 2px 0 #e2e8f0, 0 3px 0 #cbd5e1, 0 6px 12px rgba(255,255,255,0.6)", 
    images: ["/prestasi-3a.jpg", "/prestasi-3b.jpg", "/prestasi-3c.jpg"], 
    title: "The Hanged Man Gorontalo 2016", 
    gradient: "from-[#831843] via-[#9f1239] to-[#4c0519]", 
    shadow: "hover:shadow-[0_20px_40px_-15px_rgba(159,18,57,0.8)]",
    description: "The Hanged Man Gorontalo 2016, merupakan aksi PUBLICITY STUNT yang saya lakukan selama 10 jam dengan tinggi 10 meter.Tantangannya adalah saya digantung sebadan menggunakan STRAIGHT JACKET di 5 jam pertama, dan harus meloloskan diri dari Straight Jacket tersebut dalam posisi tergantung. Berikutnya, tangan saya diborgol selama 5 jam lagi, dan harus meloloskan diri hanya dengan bantuan Paper Clip, sebelum waktu The Hanged Man selesai. Dan saya menyelesaikan tantangan The Hanged Man dengan sempurnya"
  },
  { 
    id: 4, 
    icon: "♦", 
    iconColor: "text-red-500", 
    iconShadow: "0 1px 0 #b91c1c, 0 2px 0 #991b1b, 0 3px 0 #7f1d1d, 0 6px 10px rgba(0,0,0,0.8)", 
    images: ["/prestasi-4a.JPG", "/prestasi-4b.JPG"], 
    title: "The Favorite Magician - Mahir Mantra EVENTORI 2021", 
    gradient: "from-[#134e4a] via-[#115e59] to-[#042f2e]", 
    shadow: "hover:shadow-[0_20px_40px_-15px_rgba(17,94,89,0.8)]",
    description: "JUARA FAVORIT - MAHIR MANTRA. MAHIR MANTRA adalah ajang kompetisi Sulap secara Online. Mahir Mantra diselenggarakan oleh EVENTORI di tahun 2021, dimana saat itu masih dalam situasi COVID-19. Mahir Mantra diikuti oleh lebih dari 80 Magician di seluruh Indonesia. Tim Juri pada Mahir Mantra adalah Senior Magician jebolan dari The Master RCTI."
  },
];

export function PortfolioScreen({ onBack }: PortfolioScreenProps) {
  const [selectedItem, setSelectedItem] = useState<{ images: string[], description?: string } | null>(null);
  const [scrollState, setScrollState] = useState({ isAtStart: true, isAtEnd: false });

  useEffect(() => {
    if (selectedItem) {
      setScrollState({ isAtStart: true, isAtEnd: false });
    }
  }, [selectedItem]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const isAtStart = target.scrollLeft <= 10;
    const isAtEnd = target.scrollLeft + target.clientWidth >= target.scrollWidth - 10;
    
    setScrollState(prev => {
      if (prev.isAtStart === isAtStart && prev.isAtEnd === isAtEnd) return prev;
      return { isAtStart, isAtEnd };
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      transition={{ duration: 0.8 }}
      className="absolute inset-0 z-50 flex flex-col items-center bg-black overflow-y-auto"
    >
      {/* Background Photo with 35% opacity */}
      <div 
        className="fixed inset-0 z-0 opacity-15 grayscale pointer-events-none"
        style={{
          backgroundImage: `url('/background.JPG')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          mixBlendMode: 'luminosity'
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-black/80 via-black/80 to-black pointer-events-none z-0" />

      {/* Back button */}
      <button 
        onClick={onBack}
        className="fixed top-8 left-8 md:top-12 md:left-12 text-gray-500 hover:text-[#D4AF37] transition-colors flex items-center gap-3 text-xs uppercase tracking-[0.3em] z-50 group"
      >
        <motion.span whileHover={{ x: -4 }} transition={{ type: "spring", stiffness: 300 }}>
          <ArrowLeft className="w-5 h-5" />
        </motion.span>
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">Back</span>
      </button>

      <div className="w-full max-w-6xl px-6 py-24 md:py-32 z-10 relative flex flex-col items-center">
        
        {/* Header */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-16"
        >
          <div className="text-[#D4AF37] text-xs uppercase tracking-[0.4em] mb-4">Gallery</div>
          <h1 className="font-serif text-4xl md:text-5xl text-white tracking-wider">PORTOFOLIO</h1>
          <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mt-8 opacity-50" />
        </motion.div>

        {/* Stack List */}
        <motion.div 
          className="flex flex-col gap-6 w-full max-w-3xl mx-auto"
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.15 }
            }
          }}
        >
          {portfolioItems.map((item) => (
            <motion.button
              key={item.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedItem({ images: item.images, description: item.description })}
              className={`relative w-full py-8 text-center rounded-2xl bg-gradient-to-br flex flex-col md:flex-row items-center md:text-left gap-6 px-8 md:pl-10 lg:pl-12 ${item.gradient} ${item.shadow} shadow-xl border-t border-l border-white/20 border-b border-r border-black/50 transition-all duration-300 group overflow-hidden`}
            >
              <div 
                className={`text-6xl md:text-7xl font-sans ${item.iconColor} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 z-10 flex-shrink-0 leading-none`}
                style={{ textShadow: item.iconShadow }}
              >
                {item.icon}
              </div>

              {/* Shine reflection effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out pointer-events-none" />
              
              <h3 className="relative z-10 text-white font-serif text-xl md:text-2xl lg:text-3xl tracking-wide drop-shadow-lg flex-1 leading-snug">{item.title}</h3>
            </motion.button>
          ))}
        </motion.div>

      </div>

      {/* Lightbox / Fullscreen Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 overflow-y-auto"
            onClick={() => setSelectedItem(null)}
          >
            <button 
              className="fixed top-6 right-6 text-gray-400 hover:text-white transition-colors p-2 z-[110]"
              onClick={() => setSelectedItem(null)}
            >
              <X className="w-8 h-8" strokeWidth={1} />
            </button>
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center gap-8 py-12 max-w-5xl mx-auto"
              onClick={(e) => e.stopPropagation()} // Prevent close when clicking image area
            >
              <div className="relative w-full max-w-[100vw]">
                <div 
                  className="flex flex-row flex-nowrap items-center justify-start gap-4 md:gap-8 w-full overflow-x-auto pb-8 pt-4 px-4 md:px-12 scrollbar-hide snap-x snap-mandatory"
                  onScroll={handleScroll}
                >
                  {selectedItem.images.map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt={`Fullscreen view ${idx + 1}`}
                      className="snap-center shrink-0 w-auto h-[45vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] max-w-[90vw] md:max-w-[80vw] object-contain rounded-xl shadow-2xl border border-white/20 bg-black/50"
                    />
                  ))}
                </div>
                
                {/* Swipe Indicator */}
                {selectedItem.images.length > 1 && (
                  <>
                    {!scrollState.isAtStart && (
                      <motion.div 
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: -10 }}
                        transition={{ 
                          duration: 1, 
                          repeat: Infinity,
                          repeatType: "reverse",
                          ease: "easeInOut"
                        }}
                        className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 pointer-events-none text-white/80 drop-shadow-[0_0_15px_rgba(255,255,255,1)]"
                      >
                        <ChevronLeft className="w-12 h-12 md:w-16 md:h-16" strokeWidth={1.5} />
                      </motion.div>
                    )}
                    
                    {!scrollState.isAtEnd && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 10 }}
                        transition={{ 
                          duration: 1, 
                          delay: 0.5,
                          repeat: Infinity,
                          repeatType: "reverse",
                          ease: "easeInOut"
                        }}
                        className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 pointer-events-none text-white/80 drop-shadow-[0_0_15px_rgba(255,255,255,1)]"
                      >
                        <ChevronRight className="w-12 h-12 md:w-16 md:h-16" strokeWidth={1.5} />
                      </motion.div>
                    )}
                  </>
                )}
              </div>
              
              {selectedItem.description && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="w-full max-w-3xl text-center px-4"
                >
                  <p 
                    className="text-white font-serif text-base md:text-lg lg:text-xl leading-relaxed tracking-wide whitespace-pre-wrap"
                    style={{ textShadow: "0 2px 12px rgba(250, 204, 21, 0.8), 0 0 4px rgba(250, 204, 21, 0.5)" }}
                  >
                    {selectedItem.description}
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
