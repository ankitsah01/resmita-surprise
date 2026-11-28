import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { heroImage } from '../data/photos';

/**
 * SPECIAL PHOTO FRAME SECTION
 * Premium royal golden double-mat frame with floral accents & soft glow
 * TO CHANGE THE PHOTO: Update heroImage in "src/data/photos.js"
 */
const PhotoFrame = () => {
  return (
    <section className="relative py-24 sm:py-32 bg-gradient-to-b from-soft-pink via-cream to-warm-white overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-rose-deep/5 to-transparent" />
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-peach/30 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-soft-pink/30 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <span className="text-4xl mb-4 block">🌹</span>
          <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-burgundy mb-4">
            My Beautiful Resmita
          </h2>
          <p className="font-body text-burgundy/60 text-lg italic">
            The most precious person in my world
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative max-w-sm sm:max-w-md mx-auto px-4 sm:px-0"
        >
          {/* Ambient rose-gold halo glow behind the frame */}
          <div
            className="absolute -inset-6 rounded-3xl blur-2xl opacity-50 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(251,113,133,0.4) 0%, rgba(212,168,67,0.28) 50%, transparent 75%)',
            }}
          />

          {/* Floating hearts around frame */}
          {[
            { top: '-18px', left: '-12px', delay: 0, emoji: '❤️' },
            { top: '12%', right: '-18px', delay: 0.8, emoji: '💕' },
            { bottom: '18%', left: '-18px', delay: 1.6, emoji: '💖' },
            { bottom: '-14px', right: '-10px', delay: 0.4, emoji: '💗' },
            { top: '48%', left: '-20px', delay: 1.2, emoji: '🌸' },
            { top: '42%', right: '-20px', delay: 2.0, emoji: '✨' },
          ].map((pos, i) => (
            <motion.span
              key={i}
              className="absolute text-xl sm:text-2xl z-20 pointer-events-none select-none drop-shadow"
              style={{
                top: pos.top,
                bottom: pos.bottom,
                left: pos.left,
                right: pos.right,
              }}
              animate={{
                y: [0, -8, 0],
                scale: [1, 1.18, 1],
                opacity: [0.65, 1, 0.65],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: pos.delay,
                ease: 'easeInOut',
              }}
            >
              {pos.emoji}
            </motion.span>
          ))}

          {/* Outer royal gold ornate frame */}
          <div
            className="relative p-3 sm:p-4 rounded-3xl shadow-2xl"
            style={{
              background:
                'linear-gradient(135deg, #D4A843 0%, #F5E1A4 28%, #B8860B 55%, #F0D78C 80%, #D4A843 100%)',
              animation: 'golden-glow 4s ease-in-out infinite',
            }}
          >
            {/* Floral corner decorations */}
            <span className="absolute -top-3 -left-3 text-2xl sm:text-3xl z-20 drop-shadow-md select-none">
              🌹
            </span>
            <span className="absolute -top-3 -right-3 text-2xl sm:text-3xl z-20 drop-shadow-md select-none">
              🌸
            </span>
            <span className="absolute -bottom-3 -left-3 text-2xl sm:text-3xl z-20 drop-shadow-md select-none">
              🌸
            </span>
            <span className="absolute -bottom-3 -right-3 text-2xl sm:text-3xl z-20 drop-shadow-md select-none">
              🌹
            </span>

            {/* Soft cream & rose-gold inner mat */}
            <div className="p-2.5 sm:p-3 rounded-2xl bg-gradient-to-br from-cream via-warm-white to-soft-pink/70 shadow-inner border border-gold-light/60">
              {/* Fine inner gold trim */}
              <div className="p-[3px] rounded-xl bg-gradient-to-br from-gold/70 via-rose-light/50 to-gold/70">
                <div className="rounded-lg overflow-hidden bg-cream relative">
                  <div className="aspect-[3/4] bg-gradient-to-br from-soft-pink to-peach">
                    <img
                      src={heroImage.src}
                      alt={heroImage.alt}
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.querySelector('.placeholder').style.display = 'flex';
                      }}
                    />
                    <div
                      className="placeholder w-full h-full items-center justify-center text-center p-8 absolute inset-0 bg-gradient-to-br from-soft-pink to-peach hidden"
                    >
                      <div>
                        <span className="text-6xl mb-4 block">📷</span>
                        <p className="font-serif text-burgundy/50 text-lg">
                          Place Resmita&apos;s photo at
                        </p>
                        <p className="font-mono text-sm text-burgundy/40 mt-2 bg-white/50 px-3 py-1 rounded-lg inline-block">
                          public/images/photo13.jpg
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-center mt-9"
          >
            <div className="inline-flex items-center gap-2 text-gold-dark mb-1">
              <Sparkles className="w-4 h-4" />
              <span className="font-cursive text-3xl sm:text-4xl text-burgundy">
                My Darling Resmita
              </span>
              <Sparkles className="w-4 h-4" />
            </div>
            <p className="font-body text-burgundy/65 italic mt-1">
              You&apos;re the most beautiful part of my little world.
            </p>
            <Heart className="w-5 h-5 text-rose-deep fill-rose-deep mx-auto mt-3" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default PhotoFrame;
