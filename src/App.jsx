import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import WelcomeScreen from './components/WelcomeScreen';
import FloatingElements from './components/FloatingElements';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PhotoFrame from './components/PhotoFrame';
import PhotoGallery from './components/PhotoGallery';
import Timeline from './components/Timeline';
import Shayari from './components/Shayari';
import LoveLetter from './components/LoveLetter';
import LoveReasons from './components/LoveReasons';
import MusicPlayer from './components/MusicPlayer';
import SurpriseGift from './components/SurpriseGift';
import Footer from './components/Footer';

/**
 * MY DARLING RESMITA ❤️
 * Main Application Entry
 *
 * Page Structure:
 * 1. Elegant Loading Animation
 * 2. Welcome / Opening Surprise
 * 3. Hero Section
 * 4. Special Photo Frame
 * 5. Photo Gallery (with Lightbox)
 * 6. Our Beautiful Memories (Timeline)
 * 7. Special Shayari
 * 8. Personal Love Letter
 * 9. Reasons Why I Love You
 * 10. Romantic Music Player (Floating)
 * 11. Final Surprise Gift
 * 12. Footer – Forever Yours ❤️
 */
function App() {
  const [loading, setLoading] = useState(true);
  const [entered, setEntered] = useState(false);
  const musicRef = useRef(null);

  // Brief romantic loading screen
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Initial Loading Animation */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-gradient-to-br from-burgundy via-rose-deep to-rose text-white"
          >
            <motion.div
              animate={{ scale: [1, 1.3, 1, 1.3, 1] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              className="text-6xl mb-4"
            >
              ❤️
            </motion.div>
            <p className="font-cursive text-3xl text-gold-light tracking-wide">
              Preparing something special...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Welcome / Opening Surprise Screen */}
      {!loading && !entered && (
        <WelcomeScreen
          onStartMusic={() => musicRef.current?.play()}
          onEnter={() => setEntered(true)}
        />
      )}

      {/* Main Website */}
      <div className={`min-h-screen bg-warm-white ${!entered ? 'h-screen overflow-hidden' : ''}`}>
        {/* Floating Hearts & Rose Petals */}
        {entered && <FloatingElements />}

        {/* Responsive Navigation & Back-to-Top */}
        {entered && <Navbar />}

        <main>
          {/* 2. Hero Section */}
          <Hero />

          {/* 3. Special Photo Frame */}
          <PhotoFrame />

          {/* 4. Photo Gallery */}
          <PhotoGallery />

          {/* 5. Our Beautiful Memories */}
          <Timeline />

          {/* 6. Special Shayari */}
          <Shayari />

          {/* 7. Personal Love Letter */}
          <LoveLetter />

          {/* 8. Reasons Why I Love You */}
          <LoveReasons />

          {/* 10. Final Surprise Gift */}
          <SurpriseGift />
        </main>

        {/* 11. Footer – Forever Yours ❤️ */}
        <Footer />

        {/* 9. Romantic Music Player (starts synchronously when visitor clicks Open Your Surprise) */}
        <MusicPlayer ref={musicRef} visible={entered} />
      </div>
    </MotionConfig>
  );
}

export default App;
