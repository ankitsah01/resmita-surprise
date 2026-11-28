import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

/**
 * FOOTER - "Forever Yours" ❤️
 * The final romantic footer of the website
 */
const Footer = () => {
  return (
    <footer className="relative py-16 sm:py-20 overflow-hidden" style={{
      background: 'linear-gradient(135deg, #881337 0%, #9F1239 30%, #E11D48 60%, #FB7185 100%)',
    }}>
      {/* Decorative top wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-12 sm:h-16" viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0,0V60H1200V0C1050,45,900,55,750,45C600,35,450,55,300,50C150,45,75,15,0,0Z" fill="#FFF0F3" />
        </svg>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        {/* Heart icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: 'spring' }}
          className="mb-6"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Heart className="w-10 h-10 text-white fill-white mx-auto" />
          </motion.div>
        </motion.div>

        {/* Main text */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-cursive text-4xl sm:text-5xl md:text-6xl text-white mb-4 drop-shadow-lg"
        >
          Forever Yours
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="w-24 h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent mx-auto mb-6"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="font-serif text-lg sm:text-xl text-white/80 mb-2 tracking-wide"
        >
          Made with all my love for you
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="font-cursive text-2xl sm:text-3xl text-gold-light mb-8"
        >
          My Darling Resmita ❤️
        </motion.p>

        {/* Infinity symbol */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="text-3xl text-white/60"
        >
          ♾️
        </motion.div>

        {/* Copyright line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 }}
          className="mt-8 text-sm text-white/40 font-body"
        >
          Created with 💝 just for you
        </motion.p>
      </div>
    </footer>
  );
};

export default Footer;
