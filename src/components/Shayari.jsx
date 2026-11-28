import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import shayariList from "../data/shayari";

/**
 * Shayari Section — Beautiful Hindi poetry cards with glass morphism,
 * decorative accents, and scroll-triggered animations.
 */
const Shayari = () => {
  return (
    <section
      id="shayari"
      className="relative py-24 px-4 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--color-cream) 0%, var(--color-lavender) 50%, var(--color-blush) 100%)",
      }}
    >
      {/* Floating decorative petals */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl opacity-20 select-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 15, -15, 0],
              opacity: [0.15, 0.3, 0.15],
            }}
            transition={{
              duration: 5 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          >
            🌹
          </motion.span>
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="inline-block text-5xl mb-4"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            ✨
          </motion.span>
          <h2
            className="text-4xl md:text-5xl font-serif font-bold mb-3"
            style={{ color: "var(--color-burgundy)" }}
          >
            दिल से शायरी
          </h2>
          <p
            className="text-xl md:text-2xl font-cursive"
            style={{ color: "var(--color-rose-deep)" }}
          >
            Words from the Heart
          </p>
          {/* Decorative underline */}
          <div className="flex items-center justify-center gap-3 mt-5">
            <span
              className="block h-px w-16"
              style={{ background: "var(--color-gold)" }}
            />
            <span className="text-lg" style={{ color: "var(--color-rose)" }}>
              💕
            </span>
            <span
              className="block h-px w-16"
              style={{ background: "var(--color-gold)" }}
            />
          </div>
        </motion.div>

        {/* Shayari Cards */}
        <div className="flex flex-col gap-10">
          {shayariList.map((shayari, index) => (
            <React.Fragment key={shayari.id}>
              {/* Card */}
              <motion.div
                className="glass relative rounded-2xl p-8 md:p-10"
                style={{
                  borderLeft: "4px solid var(--color-gold)",
                  borderImage:
                    "linear-gradient(to bottom, var(--color-gold), var(--color-rose)) 1",
                }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                {/* Decorative Quote Icon — top-left */}
                <div
                  className="absolute -top-4 -left-4 rounded-full p-2 shadow-md"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--color-rose), var(--color-gold))",
                  }}
                >
                  <Quote className="w-5 h-5 text-white" />
                </div>

                {/* Gold corner accent — top-right */}
                <div
                  className="absolute top-0 right-0 w-16 h-16 rounded-bl-3xl opacity-20"
                  style={{
                    background:
                      "linear-gradient(225deg, var(--color-gold-light), transparent)",
                  }}
                />

                {/* Shayari Text */}
                <p
                  className="font-hindi text-xl md:text-2xl leading-relaxed mb-5"
                  style={{
                    color: "var(--color-burgundy-dark)",
                    lineHeight: 1.9,
                  }}
                >
                  {shayari.text}
                </p>

                {/* Author */}
                <div className="flex items-center gap-2 justify-end">
                  <span
                    className="block h-px w-10"
                    style={{ background: "var(--color-rose-light)" }}
                  />
                  <span
                    className="font-cursive text-lg"
                    style={{ color: "var(--color-rose-deep)" }}
                  >
                    — {shayari.author}
                  </span>
                </div>

                {/* Bottom gold accent line */}
                <div
                  className="absolute bottom-0 left-1/4 right-1/4 h-px opacity-40"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
                  }}
                />
              </motion.div>

              {/* Decorative divider between cards */}
              {index < shayariList.length - 1 && (
                <motion.div
                  className="flex items-center justify-center gap-3 py-2 select-none"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-sm opacity-40">🌹</span>
                  <span
                    className="text-lg"
                    style={{ color: "var(--color-rose)" }}
                  >
                    💗
                  </span>
                  <span className="text-sm opacity-40">🌹</span>
                </motion.div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Bottom flourish */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p
            className="font-cursive text-xl"
            style={{ color: "var(--color-rose-deep)" }}
          >
            ~ हर लफ़्ज़ तेरे नाम ~
          </p>
          <p className="mt-2 text-2xl select-none">🌹✨🌹</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Shayari;
