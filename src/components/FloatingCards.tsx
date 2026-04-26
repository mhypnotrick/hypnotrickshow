import { motion } from "motion/react";
import { useEffect, useState } from "react";

const suits = ["♠", "♣", "♥", "♦"];

interface CardProp {
  id: number;
  suit: string;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
}

export function FloatingCards() {
  const [cards, setCards] = useState<CardProp[]>([]);

  useEffect(() => {
    // Generate random cards once on mount so hydration/re-renders don't cause layout shift
    const generatedCards = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      suit: suits[Math.floor(Math.random() * suits.length)],
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 20 + 10, // 10px to 30px
      duration: Math.random() * 20 + 20, // 20s to 40s
      delay: Math.random() * -20, // Start at different points in animation
    }));
    setCards(generatedCards);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {cards.map((card) => {
        const isRed = card.suit === "♥" || card.suit === "♦";
        return (
          <motion.div
            key={card.id}
            initial={{ y: "100vh", opacity: 0, rotate: 0 }}
            animate={{
              y: "-100vh",
              opacity: [0, 0.4, 0.4, 0],
              rotate: 360,
            }}
            transition={{
              duration: card.duration,
              delay: card.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute"
            style={{
              left: card.left,
              top: card.top,
              fontSize: `${card.size}px`,
              color: isRed ? "rgba(239, 68, 68, 0.3)" : "rgba(255, 255, 255, 0.2)",
            }}
          >
            {card.suit}
          </motion.div>
        );
      })}
    </div>
  );
}
