import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

/**
 * WELCOME / OPENING SURPRISE SCREEN
 * This is the first thing Resmita sees when she opens the website
 */
const WelcomeScreen = ({ onEnter, onStartMusic }) => {
  const [exiting, setExiting] = useState(false);

  const handleEnter = () => {
    onStartMusic?.();
    setExiting(true);
    setTimeout(() => onEnter(), 1200);
  };

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #881337 0%, #E11D48 30%, #FB7185 60%, #FFE4E6 100%)',
          }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        >
          {/* Decorative floating hearts */}
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute text-white/20 pointer-events-none select-none"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: `${14 + Math.random() * 30}px`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.random() > 0.5 ? 15 : -15, 0],
                opacity: [0.1, 0.3, 0.1],
                scale: [0.8, 1.1, 0.8],
              }}
              transition={{
                duration: 4 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: 'easeInOut',
              }}
            >
              {['❤️', '💕', '💖', '🌸', '✨', '💗'][i % 6]}
            </motion.span>
          ))}

          <div className="relative z-10 text-center px-6 max-w-lg mx-auto">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
              className="mb-6"
            >
              <Sparkles className="w-12 h-12 text-gold-light mx-auto" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-cursive text-5xl sm:text-6xl md:text-7xl text-white mb-4 drop-shadow-lg"
            >
              Hey My Darling
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="font-cursive text-3xl sm:text-4xl md:text-5xl text-gold-light mb-8 drop-shadow-md"
            >
              Resmita ❤️
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="w-32 h-0.5 bg-gradient-to-r from-transparent via-white/60 to-transparent mx-auto mb-8"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="font-serif text-lg sm:text-xl text-white/90 mb-3 tracking-wide"
            >
              A Little World Made Just For You
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="font-body text-base sm:text-lg text-white/70 mb-12 italic"
            >
              Someone has created something special for you...
            </motion.p>

            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.8, duration: 0.6, type: 'spring' }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleEnter}
              className="group relative px-10 py-4 bg-white/20 backdrop-blur-md rounded-full border-2 border-white/40 text-white font-serif text-lg tracking-wider hover:bg-white/30 hover:border-white/60 transition-all duration-300 shadow-xl cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-3">
                Open Your Surprise
                <Heart className="w-5 h-5 fill-white group-hover:scale-125 transition-transform" />
              </span>
              <div className="absolute inset-0 rounded-full bg-white/10 blur-xl group-hover:bg-white/20 transition-all" />
            </motion.button>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
              className="mt-8"
            >
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="text-3xl inline-block"
              >
                💝
              </motion.span>
            </motion.div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #881337 0%, #E11D48 30%, #FB7185 60%, #FFE4E6 100%)',
          }}
          animate={{ opacity: 0, scale: 1.3 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        >
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.span
              key={`exit-${i}`}
              className="absolute text-2xl sm:text-3xl pointer-events-none"
              style={{ left: '50%', top: '50%' }}
              animate={{
                x: (Math.random() - 0.5) * 800,
                y: (Math.random() - 0.5) * 800,
                opacity: [1, 0],
                scale: [0.5, 1.5],
              }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              {['❤️', '💕', '💖', '💗', '💝', '🌹', '✨'][i % 7]}
            </motion.span>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeScreen;
