import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, Sparkles, PartyPopper } from 'lucide-react';

/**
 * SURPRISE GIFT SECTION
 * An animated gift box that reveals a special message
 */
const SurpriseGift = () => {
  const [isOpened, setIsOpened] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleOpen = () => {
    if (isOpened) return;
    setIsOpened(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 4000);
  };

  // Generate confetti pieces
  const confettiColors = ['#E11D48', '#FB7185', '#D4A843', '#F0D78C', '#FFE4E6', '#881337', '#FDA4AF'];
  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    color: confettiColors[i % confettiColors.length],
    left: Math.random() * 100,
    size: 6 + Math.random() * 10,
    duration: 2 + Math.random() * 3,
    delay: Math.random() * 0.8,
    rotation: Math.random() * 720,
    shape: i % 3 === 0 ? 'circle' : i % 3 === 1 ? 'square' : 'triangle',
  }));

  return (
    <section
      id="surprise"
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FFE4E6 0%, #FFF8F0 30%, #FFECD2 60%, #FFF0F3 100%)',
      }}
    >
      {/* Decorative elements */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-rose-light/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-gold-light/20 rounded-full blur-3xl" />

      {/* Confetti */}
      <AnimatePresence>
        {showConfetti && (
          <>
            {confettiPieces.map((piece) => (
              <motion.div
                key={piece.id}
                className="confetti-piece"
                style={{
                  left: `${piece.left}%`,
                  top: '-20px',
                  width: `${piece.size}px`,
                  height: `${piece.size}px`,
                  backgroundColor: piece.color,
                  borderRadius: piece.shape === 'circle' ? '50%' : piece.shape === 'triangle' ? '0' : '2px',
                  animationDuration: `${piece.duration}s`,
                  animationDelay: `${piece.delay}s`,
                }}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <span className="text-4xl mb-4 block">🎁</span>
          <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-burgundy mb-4">
            One Last Surprise For You
          </h2>
          <p className="font-body text-burgundy/60 text-lg italic">
            Something special is waiting...
          </p>
        </motion.div>

        {/* Gift box */}
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.div
              key="gift-box"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative inline-block cursor-pointer group pt-12 mt-4"
              onClick={handleOpen}
            >
              {/* Gift box body */}
              <motion.div
                animate={{ rotate: [0, -3, 3, -3, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                className="relative"
              >
                {/* Lid */}
                <div className="relative z-10 w-48 h-14 sm:w-56 sm:h-16 mx-auto bg-gradient-to-r from-rose-deep via-rose to-rose-deep rounded-t-xl border-2 border-gold shadow-lg -mb-1">
                  {/* Bow */}
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center gap-0">
                    <div className="w-8 h-8 bg-gold rounded-full border-2 border-gold-dark" />
                    <div className="w-6 h-10 bg-gold-light rounded-full -ml-5 -rotate-30" />
                    <div className="w-6 h-10 bg-gold-light rounded-full -ml-3 rotate-30" />
                  </div>
                  {/* Ribbon horizontal */}
                  <div className="absolute top-1/2 -translate-y-1/2 w-full h-3 bg-gold-light" />
                </div>
                {/* Box body */}
                <div className="w-44 h-36 sm:w-52 sm:h-44 mx-auto bg-gradient-to-b from-rose to-rose-deep rounded-b-xl border-2 border-t-0 border-gold shadow-xl">
                  {/* Ribbon vertical */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-0 w-3 h-full bg-gold-light" />
                  {/* Gift icon */}
                  <div className="flex items-center justify-center h-full">
                    <Gift className="w-12 h-12 sm:w-16 sm:h-16 text-white/60" />
                  </div>
                </div>
              </motion.div>

              {/* Click hint */}
              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mt-8 font-body text-burgundy/60 text-sm"
              >
                ✨ Tap to open your surprise ✨
              </motion.p>
            </motion.div>
          ) : (
            /* Revealed message */
            <motion.div
              key="gift-message"
              initial={{ opacity: 0, scale: 0.5, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, type: 'spring', stiffness: 80 }}
              className="relative"
            >
              {/* Floating hearts around message */}
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute text-xl sm:text-2xl pointer-events-none"
                  style={{
                    left: `${10 + Math.random() * 80}%`,
                    top: `${10 + Math.random() * 80}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 0.8, 0.3],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                >
                  {['❤️', '💕', '💖', '✨', '💗', '🌹', '💝', '🌸', '♥️', '💫', '🦋', '🩷'][i]}
                </motion.span>
              ))}

              {/* Message card */}
              <div className="relative glass p-8 sm:p-12 rounded-3xl shadow-2xl max-w-lg mx-auto border border-gold-light/30">
                <Sparkles className="w-10 h-10 text-gold mx-auto mb-6" />

                <h3 className="font-cursive text-4xl sm:text-5xl text-burgundy mb-6">
                  My Darling Resmita ❤️
                </h3>

                <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6" />

                <p className="font-serif text-xl sm:text-2xl text-burgundy/80 leading-relaxed mb-6">
                  You are special, today, tomorrow, and always.
                </p>

                <div className="flex items-center justify-center gap-2 mb-4">
                  <Heart className="w-5 h-5 text-rose-deep fill-rose-deep" />
                  <span className="font-body text-burgundy/60">With Love</span>
                  <Heart className="w-5 h-5 text-rose-deep fill-rose-deep" />
                </div>

                <p className="font-cursive text-2xl sm:text-3xl text-gradient-rose">
                  Forever Yours ♾️
                </p>

                <div className="mt-6 flex justify-center">
                  <PartyPopper className="w-8 h-8 text-gold" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SurpriseGift;
