import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Calendar } from "lucide-react";
import memories from "../data/memories";

// ─── Animation Variants ───────────────────────────────────────────────────────

/** Fade-in from the left for even-indexed (left-side) cards */
const slideFromLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

/** Fade-in from the right for odd-indexed (right-side) cards */
const slideFromRight = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

/** Scale-pop for the connecting dots on the central line */
const dotPop = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 260, damping: 20 },
  },
};

/** Stagger container so children animate one after another */
const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

// ─── Image with graceful error fallback ───────────────────────────────────────

function MemoryImage({ src, alt }) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div className="w-full h-52 sm:h-56 md:h-60 rounded-t-2xl bg-gradient-to-br from-soft-pink to-rose-light flex items-center justify-center">
        <Heart className="w-12 h-12 text-rose opacity-40" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      className="w-full h-52 sm:h-56 md:h-60 object-cover rounded-t-2xl"
      loading="lazy"
    />
  );
}

// ─── Single Memory Card ───────────────────────────────────────────────────────

function MemoryCard({ memory, index }) {
  const isLeft = index % 2 === 0;

  return (
    <div className="relative w-full md:flex md:items-center md:justify-center">
      {/* ── Connecting dot on the central timeline line ── */}
      <motion.div
        variants={dotPop}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        className="hidden md:block absolute left-1/2 -translate-x-1/2 z-20"
      >
        <span className="block w-5 h-5 rounded-full bg-gradient-to-br from-rose to-rose-deep ring-4 ring-soft-pink shadow-lg" />
      </motion.div>

      {/* ── Card wrapper — alternates sides on desktop ── */}
      <motion.div
        variants={isLeft ? slideFromLeft : slideFromRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className={`
          w-full
          md:w-[45%]
          ${isLeft ? "md:mr-auto md:pr-10" : "md:ml-auto md:pl-10"}
        `}
      >
        {/* Glassmorphism card */}
        <div className="glass-pink rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-500">
          {/* Memory image */}
          <MemoryImage src={memory.image} alt={memory.title} />

          {/* Card body */}
          <div className="p-5 sm:p-6 space-y-3">
            {/* Icon + Title */}
            <div className="flex items-center gap-2">
              {memory.icon && (
                <span className="text-2xl" aria-hidden="true">
                  {memory.icon}
                </span>
              )}
              <h3 className="font-cursive text-xl sm:text-2xl text-burgundy leading-snug">
                {memory.title}
              </h3>
            </div>

            {/* Date */}
            <div className="flex items-center gap-1.5 text-rose-deep/70 text-sm font-serif">
              <Calendar className="w-4 h-4" />
              <time>{memory.date}</time>
            </div>

            {/* Description */}
            <p className="font-body text-burgundy-dark/80 text-sm sm:text-base leading-relaxed">
              {memory.description}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Timeline Component ───────────────────────────────────────────────────────

export default function Timeline() {
  return (
    <section
      id="memories"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-warm-white via-cream to-soft-pink overflow-hidden"
    >
      {/* ── Section heading ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-16 sm:mb-20"
      >
        <h2 className="font-cursive text-4xl sm:text-5xl lg:text-6xl text-burgundy mb-4">
          Our Beautiful Memories
        </h2>
        <div className="flex items-center justify-center gap-3">
          <span className="block h-px w-12 bg-rose/40" />
          <Heart className="w-5 h-5 text-rose fill-rose" />
          <span className="block h-px w-12 bg-rose/40" />
        </div>
      </motion.div>

      {/* ── Timeline wrapper ── */}
      <div className="relative max-w-5xl mx-auto">
        {/* Central vertical line — visible only on md+ */}
        <div
          className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 rounded-full"
          style={{
            background:
              "linear-gradient(to bottom, var(--color-soft-pink), var(--color-rose), var(--color-rose-deep), var(--color-rose))",
          }}
        />

        {/* Mobile left-edge line */}
        <div
          className="md:hidden absolute left-4 top-0 bottom-0 w-0.5 rounded-full"
          style={{
            background:
              "linear-gradient(to bottom, var(--color-soft-pink), var(--color-rose), var(--color-rose-deep), var(--color-rose))",
          }}
        />

        {/* ── Memory cards ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="space-y-14 sm:space-y-16 md:space-y-20"
        >
          {memories.map((memory, index) => (
            <div key={memory.id ?? index} className="relative">
              {/* Mobile connecting dot */}
              <motion.div
                variants={dotPop}
                className="md:hidden absolute left-4 top-6 -translate-x-1/2 z-20"
              >
                <span className="block w-4 h-4 rounded-full bg-gradient-to-br from-rose to-rose-deep ring-[3px] ring-soft-pink shadow-md" />
              </motion.div>

              {/* Card with left padding on mobile to clear the line */}
              <div className="pl-10 md:pl-0">
                <MemoryCard memory={memory} index={index} />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Decorative end-of-timeline heart */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.3 }}
          className="flex justify-center mt-14 md:mt-20"
        >
          <span className="w-10 h-10 rounded-full bg-gradient-to-br from-rose to-rose-deep flex items-center justify-center shadow-lg ring-4 ring-soft-pink">
            <Heart className="w-5 h-5 text-white fill-white" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
