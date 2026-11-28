import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import loveReasons from "../data/loveReasons";

// ─── Flip Card Component ────────────────────────────────────────────
function FlipCard({ reason, index }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      className="perspective-[1200px] h-72 cursor-pointer"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      onClick={() => setIsFlipped((prev) => !prev)}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* ── Front Face ─────────────────────────────────────────── */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden shadow-lg"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="w-full h-full bg-gradient-to-br from-soft-pink via-rose-light to-rose flex flex-col items-center justify-center p-6 backdrop-blur-md bg-opacity-80 border border-white/30">
            {/* Glassmorphism overlay */}
            <div className="absolute inset-0 bg-white/20 backdrop-blur-sm rounded-2xl" />

            {/* Corner heart */}
            <Heart
              className="absolute top-3 right-3 text-rose-deep/40 z-10"
              size={16}
              fill="currentColor"
            />

            {/* Emoji */}
            <span className="relative z-10 text-6xl mb-4 drop-shadow-md">
              {reason.emoji}
            </span>

            {/* Title */}
            <h3 className="relative z-10 font-cursive text-xl text-burgundy-dark text-center leading-snug">
              {reason.title}
            </h3>
          </div>
        </div>

        {/* ── Back Face ──────────────────────────────────────────── */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden shadow-lg"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="w-full h-full bg-gradient-to-br from-cream to-warm-white flex flex-col items-center justify-center p-6 border border-rose-light/40">
            {/* Corner heart */}
            <Heart
              className="absolute top-3 right-3 text-rose/40"
              size={16}
              fill="currentColor"
            />

            {/* Description */}
            <p className="font-serif text-base text-burgundy leading-relaxed text-center italic">
              "{reason.description}"
            </p>

            {/* Decorative bottom emoji */}
            <span className="mt-4 text-2xl opacity-50">{reason.emoji}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── LoveReasons Section ────────────────────────────────────────────
export default function LoveReasons() {
  return (
    <section
      id="reasons"
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-soft-pink via-cream to-warm-white overflow-hidden"
    >
      {/* Decorative floating hearts background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-rose/10 text-4xl"
            style={{
              left: `${15 + i * 15}%`,
              top: `${10 + (i % 3) * 30}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          >
            💕
          </motion.div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* ── Section Heading ──────────────────────────────────── */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart
              className="text-rose-deep"
              size={28}
              fill="currentColor"
            />
            <h2 className="font-cursive text-4xl sm:text-5xl lg:text-6xl text-burgundy-dark">
              Reasons Why I Love You
            </h2>
            <Heart
              className="text-rose-deep"
              size={28}
              fill="currentColor"
            />
          </div>
          <p className="font-body text-burgundy/60 text-lg mt-2">
            Every reason is a heartbeat 💓
          </p>
        </motion.div>

        {/* ── Cards Grid ──────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {loveReasons.slice(0, 10).map((reason, index) => (
            <FlipCard key={reason.id} reason={reason} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
