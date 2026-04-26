import { motion } from "motion/react";
import { ArrowLeft, Briefcase, LayoutGrid, Phone, User } from "lucide-react";
import { useEffect, useState } from "react";
import React from "react";

// Smaller, random floating cards for the menu screen
function SmallFloatingCards() {
  const suits = ["♠", "♥", "♦", "♣"];
  const values = ["A", "7", "J", "Q", "K", "10", "2", "3", "5"];
  
  const [cards, setCards] = useState<{ id: number; suit: string; value: string; left: string; top: string; delay: number; scale: number; rotation: number }[]>([]);

  useEffect(() => {
    // Generate small random cards
    const initialCards = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      suit: suits[Math.floor(Math.random() * suits.length)],
      value: values[Math.floor(Math.random() * values.length)],
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: Math.random() * 5,
      scale: 0.3 + Math.random() * 0.4, // Small scales: 0.3 to 0.7
      rotation: Math.random() * 360,
    }));
    setCards(initialCards);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
      {cards.map((card) => {
        const isRed = card.suit === "♥" || card.suit === "♦";
        return (
          <motion.div
            key={card.id}
            initial={{ y: "110vh", x: card.left, rotate: card.rotation, scale: card.scale }}
            animate={{ 
              y: "-10vh",
              rotate: card.rotation + (Math.random() > 0.5 ? 120 : -120),
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
              delay: card.delay,
            }}
            className={`absolute flex flex-col justify-between p-2 bg-white rounded-md shadow-xl border border-gray-200 select-none`}
            style={{ 
              width: "40px", 
              height: "60px",
              color: isRed ? "#dc2626" : "#171717",
            }}
          >
            <div className="text-[10px] font-bold leading-none">{card.value}</div>
            <div className="text-sm absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">{card.suit}</div>
            <div className="text-[10px] font-bold leading-none rotate-180">{card.value}</div>
          </motion.div>
        );
      })}
    </div>
  );
}

interface MenuScreenProps {
  onBack: () => void;
  onSelectPortofolio?: () => void;
  onSelectBackground?: () => void;
  onSelectKidShow?: () => void;
  onSelectGeneralShow?: () => void;
  onSelectContact?: () => void;
  key?: React.Key;
}

export function MenuScreen({ onBack, onSelectPortofolio, onSelectBackground, onSelectKidShow, onSelectGeneralShow, onSelectContact }: MenuScreenProps) {
  const [showOptionsOpen, setShowOptionsOpen] = useState(false);

  const menuItems = [
    { 
      title: "PORTOFOLIO", 
      desc: "Witness the magic of past performances and visual illusions.",
      icon: <Briefcase className="w-8 h-8 mb-6 text-[#D4AF37]" strokeWidth={1} />,
      symbol: "J♥",
      onClick: onSelectPortofolio
    },
    { 
      title: "SHOW", 
      desc: "Explore our range of mystical services and magical acts.",
      icon: <LayoutGrid className="w-8 h-8 mb-6 text-[#D4AF37]" strokeWidth={1} />,
      symbol: "Q♥",
      onClick: () => setShowOptionsOpen(prev => !prev)
    },
    { 
      title: "CONTACT US", 
      desc: "Summon us for your next grand event and prepare to be amazed.",
      icon: <Phone className="w-8 h-8 mb-6 text-[#D4AF37]" strokeWidth={1} />,
      symbol: "K♥",
      onClick: onSelectContact
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      transition={{ duration: 0.8 }}
      className="absolute inset-0 z-50 flex flex-col items-center justify-center p-6 bg-black"
    >
      {/* Background Photo with 35% opacity */}
      <div 
        className="absolute inset-0 z-0 opacity-35 grayscale"
        style={{
          backgroundImage: `url('/background.JPG')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          mixBlendMode: 'luminosity'
        }}
      />
      
      {/* Dark Overlay to ensure readability and elegant feel */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90 z-0" />

      <SmallFloatingCards />

      {/* Dynamic menu light effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#D4AF37] opacity-[0.02] blur-[100px] rounded-full pointer-events-none" />

      {/* Back button */}
      <button 
        onClick={onBack}
        className="absolute top-8 left-8 md:top-12 md:left-12 text-gray-500 hover:text-[#D4AF37] transition-colors flex items-center gap-3 text-xs uppercase tracking-[0.3em] z-20 group"
      >
        <motion.span whileHover={{ x: -4 }} transition={{ type: "spring", stiffness: 300 }}>
          <ArrowLeft className="w-5 h-5" />
        </motion.span>
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">Back</span>
      </button>

      <div className="max-w-6xl w-full flex flex-col gap-6 md:gap-8 z-10 relative mt-16 md:mt-0 h-full justify-center overflow-y-auto pb-12 pt-16 md:pt-0 scrollbar-hide">
        
        {/* Background Card */}
        <motion.div
          onClick={onSelectBackground}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="group cursor-pointer border border-[#D4AF37]/10 bg-black/40 backdrop-blur-md p-8 md:p-10 hover:border-[#D4AF37]/40 transition-all duration-500 hover:bg-black/60 hover:shadow-[0_0_40px_rgba(212,175,55,0.05)] text-center flex flex-col items-center justify-center min-h-[220px] md:min-h-[260px] relative overflow-hidden w-full"
        >
          {/* Subtle glow on hover */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#D4AF37]/0 via-[#D4AF37]/0 to-[#D4AF37]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />

          <div 
            className="text-red-600 text-2xl font-serif mb-auto mt-2 transition-opacity duration-500"
            style={{ textShadow: "0 1px 4px rgba(255, 255, 255, 0.9), 0 0 10px rgba(255, 255, 255, 0.7)" }}
          >
            A♥
          </div>

          <div className="flex flex-col items-center justify-center my-auto transition-transform duration-500 group-hover:-translate-y-2">
            <User className="w-8 h-8 mb-4 text-[#D4AF37]" strokeWidth={1} />
            <h2 className="font-serif text-2xl md:text-3xl text-white group-hover:text-[#D4AF37] transition-colors duration-500 tracking-wider">
              BACKGROUND
            </h2>
          </div>

          <motion.p 
            initial={{ opacity: 0, height: 0 }}
            whileInView={{ opacity: 1, height: "auto" }}
            className="text-gray-400 text-sm font-light leading-relaxed max-w-lg absolute bottom-6 px-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0"
          >
            Discover the origins and the story behind the magician.
          </motion.p>
        </motion.div>

        {/* Bottom 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full">
          {menuItems.map((item, idx) => (
            <motion.div
              key={item.title}
              onClick={item.onClick}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.8, delay: 0.3 + idx * 0.15 }}
              className="group cursor-pointer border border-[#D4AF37]/10 bg-black/40 backdrop-blur-md p-10 md:p-14 hover:border-[#D4AF37]/40 transition-all duration-500 hover:bg-black/60 hover:shadow-[0_0_40px_rgba(212,175,55,0.05)] text-center flex flex-col items-center min-h-[320px] md:min-h-[400px] relative overflow-hidden"
            >
              {/* Subtle glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#D4AF37]/0 via-[#D4AF37]/0 to-[#D4AF37]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
              
              <div 
                className={`text-red-600 text-2xl font-serif mb-auto mt-4 transition-opacity duration-500 ${(item.title === "SHOW" && showOptionsOpen) ? "absolute top-4 left-4" : ""}`}
                style={{ textShadow: "0 1px 4px rgba(255, 255, 255, 0.9), 0 0 10px rgba(255, 255, 255, 0.7)" }}
              >
                {item.symbol}
              </div>

              {item.title === "SHOW" && showOptionsOpen ? (
                <div className="flex flex-col items-center justify-center h-full w-full gap-4 relative z-10 pt-4">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onSelectKidShow?.(); }}
                    className="flex items-center justify-between w-[95%] max-w-[280px] bg-gradient-to-r from-purple-800 to-indigo-900 border border-purple-500/50 rounded-full px-6 py-2.5 hover:scale-105 transition-transform duration-300 shadow-[0_4px_15px_rgba(0,0,0,0.5)] group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-white/10 w-0 group-hover:w-full transition-all duration-500 ease-out" />
                    <div className="flex items-center gap-3 relative z-10">
                      {/* Realistic 3D Joker Styling via Emoji & Shadow */}
                      <span className="text-4xl filter drop-shadow-[4px_4px_5px_rgba(0,0,0,0.8)] transform -rotate-12 group-hover:rotate-0 transition-transform duration-300">🃏</span>
                      <span className="font-serif tracking-widest text-[#FDE68A] font-bold text-sm">KID SHOW</span>
                    </div>
                  </button>

                  <button 
                    onClick={(e) => { e.stopPropagation(); onSelectGeneralShow?.(); }}
                    className="flex items-center justify-between w-[95%] max-w-[280px] bg-gradient-to-r from-emerald-800 to-teal-900 border border-emerald-500/50 rounded-full px-6 py-2.5 hover:scale-105 transition-transform duration-300 shadow-[0_4px_15px_rgba(0,0,0,0.5)] group relative overflow-hidden mt-2"
                  >
                    <div className="absolute inset-0 bg-white/10 w-0 group-hover:w-full transition-all duration-500 ease-out" />
                    <div className="flex items-center gap-3 relative z-10">
                      <span className="text-4xl filter drop-shadow-[4px_4px_5px_rgba(0,0,0,0.8)] transform -rotate-12 group-hover:rotate-0 transition-transform duration-300">🂡</span>
                      <span className="font-serif tracking-widest text-[#A7F3D0] font-bold text-sm relative z-10">GENERAL SHOW</span>
                    </div>
                  </button>

                  <button 
                    onClick={(e) => { e.stopPropagation(); setShowOptionsOpen(false); }}
                    className="absolute bottom-6 text-[10px] uppercase tracking-[0.3em] text-gray-500 hover:text-white transition-colors"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex flex-col items-center justify-center my-auto transition-transform duration-500 group-hover:-translate-y-4">
                    {item.icon}
                    <h2 className="font-serif text-2xl md:text-3xl text-white group-hover:text-[#D4AF37] transition-colors duration-500 tracking-wider">
                      {item.title}
                    </h2>
                  </div>
                  
                  <motion.p 
                    initial={{ opacity: 0, height: 0 }}
                    whileInView={{ opacity: 1, height: "auto" }}
                    className="text-gray-400 text-sm font-light leading-relaxed max-w-xs absolute bottom-12 px-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0"
                  >
                    {item.desc}
                  </motion.p>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative corners */}
      <div className="absolute top-8 right-8 border-t border-r border-[#D4AF37]/10 w-12 h-12 md:w-24 md:h-24 pointer-events-none" />
      <div className="absolute bottom-8 left-8 border-b border-l border-[#D4AF37]/10 w-12 h-12 md:w-24 md:h-24 pointer-events-none" />
    </motion.div>
  );
}

