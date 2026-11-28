import { useEffect, useState } from 'react';

/**
 * Floating Hearts & Rose Petals - Background Decorations
 * These float gently across the screen for a romantic ambiance
 */
const FloatingElements = () => {
  const [hearts, setHearts] = useState([]);
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const heartEmojis = ['❤️', '💕', '💖', '💗', '💝', '🩷', '♥️'];
    const newHearts = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      emoji: heartEmojis[i % heartEmojis.length],
      left: Math.random() * 100,
      size: 12 + Math.random() * 18,
      duration: 8 + Math.random() * 12,
      delay: Math.random() * 15,
      opacity: 0.3 + Math.random() * 0.4,
    }));
    setHearts(newHearts);

    const newPetals = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 10 + Math.random() * 14,
      duration: 10 + Math.random() * 15,
      delay: Math.random() * 20,
      opacity: 0.2 + Math.random() * 0.3,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden">
      {hearts.map((heart) => (
        <span
          key={`heart-${heart.id}`}
          className="floating-heart"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            opacity: heart.opacity,
          }}
        >
          {heart.emoji}
        </span>
      ))}
      {petals.map((petal) => (
        <span
          key={`petal-${petal.id}`}
          className="falling-petal"
          style={{
            left: `${petal.left}%`,
            fontSize: `${petal.size}px`,
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
            opacity: petal.opacity,
          }}
        >
          🌸
        </span>
      ))}
    </div>
  );
};

export default FloatingElements;
