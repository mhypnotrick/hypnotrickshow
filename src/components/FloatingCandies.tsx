import { motion } from "motion/react";
import { useEffect, useState } from "react";

const candies = ["🍬", "🍭", "🍫", "🧁", "🍩"];

interface CandyProp {
  id: number;
  emoji: string;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
}

export function FloatingCandies() {
  const [items, setItems] = useState<CandyProp[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      emoji: candies[Math.floor(Math.random() * candies.length)],
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 20 + 15, // 15px to 35px
      duration: Math.random() * 20 + 20, // 20s to 40s
      delay: Math.random() * -20, // Start at different points in animation
    }));
    setItems(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {items.map((item) => (
        <motion.div
          key={item.id}
          initial={{ y: "100vh", opacity: 0, rotate: 0 }}
          animate={{
            y: "-100vh",
            opacity: [0, 0.8, 0.8, 0],
            rotate: 360,
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute drop-shadow-md"
          style={{
            left: item.left,
            top: item.top,
            fontSize: `${item.size}px`,
          }}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
}
