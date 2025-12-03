"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0a0a0a] to-[#1a0000] relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(220, 38, 38, 0.1) 2px,
              rgba(220, 38, 38, 0.1) 4px
            )`,
          }}
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Red Glow Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-600/20 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.2, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity, delay: 2 }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
        className="z-10 text-center max-w-4xl"
      >
        {/* Main Title with Pachislot Frame */}
        <div className="pachislot-frame p-8 md:p-12 mb-8">
          <motion.div
            animate={{
              textShadow: [
                "0 0 20px rgba(220, 38, 38, 0.5)",
                "0 0 40px rgba(220, 38, 38, 0.8)",
                "0 0 20px rgba(220, 38, 38, 0.5)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="text-sm md:text-lg text-yellow-400 font-bold mb-2 tracking-widest">
              PACHISLOT
            </div>
            <h1 className="text-4xl md:text-7xl font-black mb-4 tracking-tight">
              <span className="block text-white mb-2 whitespace-nowrap">東京リベンジャーズ</span>
              <span className="gold-accent text-5xl md:text-8xl">
                知識クイズ
              </span>
            </h1>
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="h-1 w-16 bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
              <div className="h-1 w-1 bg-yellow-400 rounded-full animate-pulse"></div>
              <div className="h-1 w-16 bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
            </div>
          </motion.div>
        </div>

        {/* Provocation Text */}
        <motion.p
          className="text-lg md:text-2xl text-red-400 mb-12 font-bold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          お前、本当に打つ気あんのか?
        </motion.p>

        {/* Start Button with Pachislot Style */}
        <Link href="/quiz">
          <motion.button
            className="relative px-12 py-6 text-xl md:text-2xl font-bold rounded-2xl overflow-hidden group"
            style={{
              background: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
              border: "3px solid #fbbf24",
              boxShadow: "0 0 30px rgba(220, 38, 38, 0.5), inset 0 2px 4px rgba(255, 255, 255, 0.2)",
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 50px rgba(220, 38, 38, 0.8), inset 0 2px 4px rgba(255, 255, 255, 0.3)",
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Animated Shine Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              initial={{ x: "-100%" }}
              animate={isHovered ? { x: "200%" } : { x: "-100%" }}
              transition={{ duration: 0.6 }}
            />
            
            {/* Button Text */}
            <span className="relative z-10 flex items-center justify-center gap-3 text-white drop-shadow-lg">
              <span className="text-yellow-300">▶</span>
              知識を試す
              <span className="text-yellow-300">◀</span>
            </span>

            {/* Corner Decorations */}
            <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-yellow-400"></div>
            <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-yellow-400"></div>
            <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-yellow-400"></div>
            <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-yellow-400"></div>
          </motion.button>
        </Link>
      </motion.div>

      {/* Footer */}
      <motion.div
        className="absolute bottom-8 text-gray-600 text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        © 2025 Tokyo Revengers Pachislot Quiz
      </motion.div>
    </div>
  );
}
