import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import photos from "../data/photos";

// ─── Utility: deterministic pseudo-random rotation per card index ────────────
const getRotation = (index) => {
  const seed = ((index * 7 + 3) % 13) / 13; // 0–1 deterministic
  return (seed - 0.5) * 6; // range: -3 to +3 degrees
};

// ─── Polaroid Photo Card ─────────────────────────────────────────────────────
const PhotoCard = ({ photo, index, onClick }) => {
  const [imgError, setImgError] = useState(false);
  const rotation = getRotation(index);

  return (
    <motion.div
      className="inline-block w-full mb-5 cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: "easeOut" }}
    >
      <motion.div
        className="bg-white rounded-sm p-3 pb-5 shadow-lg break-inside-avoid"
        style={{ rotate: rotation }}
        whileHover={{
          y: -10,
          rotate: 0,
          boxShadow:
            "0 20px 40px rgba(136, 30, 71, 0.18), 0 8px 16px rgba(136, 30, 71, 0.10)",
          transition: { duration: 0.35, ease: "easeOut" },
        }}
        onClick={() => onClick(index)}
      >
        {/* Image */}
        {imgError ? (
          <div className="w-full aspect-[4/5] bg-soft-pink/40 flex flex-col items-center justify-center rounded-sm text-burgundy/60 select-none">
            <span className="text-4xl mb-2">📷</span>
            <span className="text-xs font-body text-center px-2 break-all leading-snug opacity-70">
              {photo.src}
            </span>
          </div>
        ) : (
          <img
            src={photo.src}
            alt={photo.alt || photo.caption || "Gallery photo"}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full aspect-[4/5] object-cover rounded-sm"
            draggable={false}
          />
        )}

        {/* Caption */}
        {photo.caption && (
          <p className="mt-3 text-center font-cursive text-burgundy text-base md:text-lg leading-snug">
            {photo.caption}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
};

// ─── Lightbox Overlay ────────────────────────────────────────────────────────
const Lightbox = ({ photos, currentIndex, onClose, onPrev, onNext }) => {
  const photo = photos[currentIndex];
  const [imgError, setImgError] = useState(false);
  const touchStartX = useRef(null);

  // Reset error state when photo changes
  useEffect(() => {
    setImgError(false);
  }, [currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, onPrev, onNext]);

  // Swipe handling for mobile
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 50) {
      deltaX > 0 ? onPrev() : onNext();
    }
    touchStartX.current = null;
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-burgundy-dark/85 backdrop-blur-md"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-200"
        aria-label="Close lightbox"
      >
        <X size={28} />
      </button>

      {/* Previous button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-3 md:left-6 z-10 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors duration-200"
        aria-label="Previous photo"
      >
        <ChevronLeft size={32} />
      </button>

      {/* Next button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-3 md:right-6 z-10 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors duration-200"
        aria-label="Next photo"
      >
        <ChevronRight size={32} />
      </button>

      {/* Image + Caption */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          className="relative z-[5] flex flex-col items-center px-4 max-w-4xl w-full"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {imgError ? (
            <div className="w-full max-h-[70vh] aspect-[4/5] max-w-lg bg-white/10 rounded-lg flex flex-col items-center justify-center text-white/60">
              <span className="text-5xl mb-3">📷</span>
              <span className="text-sm font-body text-center px-4 break-all">
                {photo.src}
              </span>
            </div>
          ) : (
            <img
              src={photo.src}
              alt={photo.alt || photo.caption || "Gallery photo"}
              onError={() => setImgError(true)}
              className="max-h-[75vh] max-w-full object-contain rounded-lg shadow-2xl"
              draggable={false}
            />
          )}

          {photo.caption && (
            <motion.p
              className="mt-4 text-center font-cursive text-gold-light text-xl md:text-2xl drop-shadow-md"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.3 }}
            >
              {photo.caption}
            </motion.p>
          )}

          {/* Photo counter */}
          <span className="mt-2 text-white/40 text-sm font-body">
            {currentIndex + 1} / {photos.length}
          </span>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

// ─── Main PhotoGallery Component ─────────────────────────────────────────────
const PhotoGallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const isLightboxOpen = lightboxIndex !== null;

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (isLightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLightboxOpen]);

  const openLightbox = useCallback((index) => setLightboxIndex(index), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goToPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, []);

  const goToNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, []);

  // Bail if no photos
  if (!photos || photos.length === 0) {
    return null;
  }

  return (
    <section
      id="gallery"
      className="relative py-20 md:py-28 px-4 overflow-hidden bg-gradient-to-b from-soft-pink/30 via-cream to-rose-light/20"
    >
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rose/40 to-transparent" />

      {/* ── Section Heading ── */}
      <motion.div
        className="text-center mb-14 md:mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Small decorative flourish */}
        <span className="inline-block text-rose/60 text-2xl mb-2">✦</span>

        <h2 className="font-cursive text-4xl md:text-5xl lg:text-6xl text-burgundy mb-3">
          Our Beautiful Gallery
        </h2>

        <p className="font-serif text-rose-deep/70 text-base md:text-lg max-w-md mx-auto italic">
          Every picture tells a piece of our story
        </p>

        {/* Decorative line */}
        <div className="mt-5 flex items-center justify-center gap-2">
          <span className="block w-12 h-px bg-gradient-to-r from-transparent to-gold/50" />
          <span className="text-gold text-xs">♥</span>
          <span className="block w-12 h-px bg-gradient-to-l from-transparent to-gold/50" />
        </div>
      </motion.div>

      {/* ── Masonry Grid ── */}
      <div className="max-w-6xl mx-auto columns-2 md:columns-3 lg:columns-4 gap-5 space-y-0">
        {photos.map((photo, index) => (
          <PhotoCard
            key={photo.id ?? index}
            photo={photo}
            index={index}
            onClick={openLightbox}
          />
        ))}
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {isLightboxOpen && (
          <Lightbox
            photos={photos}
            currentIndex={lightboxIndex}
            onClose={closeLightbox}
            onPrev={goToPrev}
            onNext={goToNext}
          />
        )}
      </AnimatePresence>

      {/* Decorative bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rose/40 to-transparent" />
    </section>
  );
};

export default PhotoGallery;
