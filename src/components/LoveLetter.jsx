import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X } from "lucide-react";

/**
 * LoveLetter Section — An interactive animated envelope that opens on click,
 * revealing a handwritten-style love letter with romantic styling.
 */
const LoveLetter = () => {
  const [isOpen, setIsOpen] = useState(false);

  /** Toggle envelope open/close */
  const handleToggle = () => setIsOpen((prev) => !prev);

  return (
    <section
      id="letter"
      className="relative py-24 px-4 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--color-warm-white) 0%, var(--color-peach) 50%, var(--color-soft-pink) 100%)",
      }}
    >
      {/* Soft floating hearts background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute select-none"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
              fontSize: `${14 + Math.random() * 14}px`,
              opacity: 0.12,
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, 10, -10, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          >
            💕
          </motion.span>
        ))}
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2
            className="text-4xl md:text-5xl font-cursive font-bold mb-3"
            style={{ color: "var(--color-burgundy)" }}
          >
            A Letter For My Darling 💌
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <span
              className="block h-px w-16"
              style={{ background: "var(--color-gold)" }}
            />
            <span className="text-lg" style={{ color: "var(--color-rose)" }}>
              ❤️
            </span>
            <span
              className="block h-px w-16"
              style={{ background: "var(--color-gold)" }}
            />
          </div>
        </motion.div>

        {/* Envelope + Letter Container */}
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          {/* ───────── ENVELOPE ───────── */}
          <div className="relative" style={{ perspective: "1000px" }}>
            <AnimatePresence mode="wait">
              {!isOpen ? (
                /* ── Sealed Envelope ── */
                <motion.div
                  key="envelope-sealed"
                  className="relative cursor-pointer select-none"
                  onClick={handleToggle}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Envelope body */}
                  <div
                    className="relative w-72 h-48 md:w-96 md:h-60 rounded-lg shadow-2xl overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(145deg, #fdf2e9, #f5e6d3, #edd9c7)",
                      border: "2px solid var(--color-gold-light)",
                    }}
                  >
                    {/* Envelope flap (closed) — triangle on top */}
                    <div
                      className="absolute top-0 left-0 right-0 h-0"
                      style={{
                        borderLeft: "calc(50% + 0px) solid transparent",
                        borderRight: "calc(50% + 0px) solid transparent",
                        borderTop: "80px solid #e8d5c0",
                      }}
                    />
                    <div
                      className="absolute top-0 left-0 right-0 h-0"
                      style={{
                        borderLeft: "calc(50% + 0px) solid transparent",
                        borderRight: "calc(50% + 0px) solid transparent",
                        borderTop: "76px solid #dcc8b2",
                      }}
                    />

                    {/* Heart seal */}
                    <motion.div
                      className="absolute top-6 left-1/2 -translate-x-1/2 z-10 rounded-full w-14 h-14 flex items-center justify-center shadow-lg"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--color-rose), var(--color-rose-deep))",
                      }}
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <Heart className="w-7 h-7 text-white fill-white" />
                    </motion.div>

                    {/* Envelope center line decoration */}
                    <div
                      className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center"
                      style={{ color: "var(--color-rose-deep)" }}
                    >
                      <p className="font-cursive text-lg opacity-70">
                        Tap to open
                      </p>
                      <p className="text-xs opacity-50 mt-1">💌</p>
                    </div>

                    {/* Subtle gold border inner */}
                    <div
                      className="absolute inset-3 rounded border opacity-20"
                      style={{ borderColor: "var(--color-gold)" }}
                    />
                  </div>
                </motion.div>
              ) : (
                /* ── Opened Letter ── */
                <motion.div
                  key="letter-open"
                  className="relative w-full max-w-lg"
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  {/* Opened envelope flap — behind the letter */}
                  <motion.div
                    className="absolute -top-10 left-1/2 -translate-x-1/2 w-72 md:w-96"
                    initial={{ rotateX: 0 }}
                    animate={{ rotateX: 180 }}
                    transition={{ duration: 0.5 }}
                    style={{
                      transformOrigin: "bottom center",
                      perspective: "800px",
                    }}
                  >
                    <div
                      className="h-0"
                      style={{
                        borderLeft: "calc(50%) solid transparent",
                        borderRight: "calc(50%) solid transparent",
                        borderTop: "60px solid #dcc8b2",
                      }}
                    />
                  </motion.div>

                  {/* Letter / Parchment Card */}
                  <motion.div
                    className="relative rounded-xl shadow-2xl px-6 pt-5 pb-8 sm:px-10 sm:pt-6 sm:pb-10 md:px-12 md:pt-8 md:pb-12"
                    style={{
                      background:
                        "linear-gradient(170deg, #fefcf3, #fdf5e6, #faf0dc)",
                      border: "1px solid var(--color-gold-light)",
                      boxShadow:
                        "0 20px 60px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.6)",
                    }}
                    initial={{ y: 60 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                  >
                    {/* Decorative gold corner accents */}
                    <div
                      className="absolute top-0 left-0 w-12 h-12 rounded-tl-xl opacity-30"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--color-gold-light), transparent)",
                      }}
                    />
                    <div
                      className="absolute top-0 right-0 w-12 h-12 rounded-tr-xl opacity-30"
                      style={{
                        background:
                          "linear-gradient(225deg, var(--color-gold-light), transparent)",
                      }}
                    />
                    <div
                      className="absolute bottom-0 left-0 w-12 h-12 rounded-bl-xl opacity-30"
                      style={{
                        background:
                          "linear-gradient(45deg, var(--color-gold-light), transparent)",
                      }}
                    />
                    <div
                      className="absolute bottom-0 right-0 w-12 h-12 rounded-br-xl opacity-30"
                      style={{
                        background:
                          "linear-gradient(315deg, var(--color-gold-light), transparent)",
                      }}
                    />

                    {/* Close / Re-seal button */}
                    <div className="flex justify-end mb-2">
                      <motion.button
                        onClick={handleToggle}
                        className="relative z-10 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer shadow-md"
                        style={{
                          background:
                            "linear-gradient(135deg, var(--color-rose-light), var(--color-soft-pink))",
                          color: "var(--color-burgundy)",
                        }}
                        whileHover={{ scale: 1.15, rotate: 90 }}
                        whileTap={{ scale: 0.9 }}
                        aria-label="Close letter"
                      >
                        <X className="w-4 h-4" />
                      </motion.button>
                    </div>

                    {/* Letter content — handwritten style */}
                    <div
                      className="space-y-5"
                      style={{ color: "var(--color-burgundy-dark)" }}
                    >
                      <motion.p
                        className="font-cursive text-2xl md:text-3xl"
                        style={{ color: "var(--color-rose-deep)" }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                      >
                        My Darling Resmita,
                      </motion.p>

                      <motion.p
                        className="font-body text-base md:text-lg leading-relaxed italic"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                      >
                        I created this little world just for you. Every
                        photograph, every word, and every little detail is a
                        reminder of how special you are to me.
                      </motion.p>

                      <motion.p
                        className="font-body text-base md:text-lg leading-relaxed italic"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                      >
                        You bring happiness to my thoughts and a smile to my
                        face.
                      </motion.p>

                      <motion.p
                        className="font-body text-base md:text-lg leading-relaxed italic"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.0, duration: 0.6 }}
                      >
                        No matter how many words I write, they will never be
                        enough to explain how special you are.
                      </motion.p>

                      <motion.div
                        className="pt-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2, duration: 0.6 }}
                      >
                        <p
                          className="font-cursive text-xl md:text-2xl"
                          style={{ color: "var(--color-rose-deep)" }}
                        >
                          With lots of love ❤️
                        </p>
                      </motion.div>
                    </div>

                    {/* Subtle horizontal lines (like ruled paper) */}
                    <div className="absolute inset-x-8 top-20 bottom-8 pointer-events-none opacity-[0.04]">
                      {[...Array(12)].map((_, i) => (
                        <div
                          key={i}
                          className="border-b w-full"
                          style={{
                            borderColor: "var(--color-burgundy)",
                            marginBottom: "28px",
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Instruction text below envelope */}
          <AnimatePresence>
            {!isOpen && (
              <motion.p
                className="mt-6 font-cursive text-lg text-center"
                style={{ color: "var(--color-rose-deep)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                ✨ Click the envelope to read my letter ✨
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Bottom flourish */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p className="text-2xl select-none">💌 ✨ 💕</p>
        </motion.div>
      </div>
    </section>
  );
};

export default LoveLetter;
