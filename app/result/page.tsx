"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

type Answer = {
  questionId: string;
  isCorrect: boolean;
  category: string;
};

export default function ResultPage() {
  const router = useRouter();
  const [results, setResults] = useState<Answer[] | null>(null);
  const [score, setScore] = useState(0);
  const [categoryStats, setCategoryStats] = useState<Record<string, { correct: number; total: number }>>({});

  useEffect(() => {
    const storedResults = localStorage.getItem("quizResults");
    if (storedResults) {
      const parsedResults: Answer[] = JSON.parse(storedResults);
      setResults(parsedResults);

      const correctCount = parsedResults.filter((r) => r.isCorrect).length;
      setScore(correctCount);

      const stats: Record<string, { correct: number; total: number }> = {};
      parsedResults.forEach((r) => {
        if (!stats[r.category]) {
          stats[r.category] = { correct: 0, total: 0 };
        }
        stats[r.category].total += 1;
        if (r.isCorrect) {
          stats[r.category].correct += 1;
        }
      });
      setCategoryStats(stats);
    } else {
      router.push("/");
    }
  }, [router]);

  if (!results) return null;

  const percentage = Math.round((score / results.length) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0a0a0a] to-[#1a0000] text-white p-4 flex flex-col items-center justify-center overflow-x-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(220, 38, 38, 0.1) 2px,
              rgba(220, 38, 38, 0.1) 4px
            )`,
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl text-center relative z-10"
      >
        {/* Title */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="text-sm text-yellow-400 font-bold tracking-widest mb-2">RESULT</div>
          <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
        </motion.div>

        {/* Score Display */}
        <div className="pachislot-frame p-8 md:p-12 mb-12">
          <motion.div
            className="text-8xl md:text-9xl font-black mb-4 relative"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.3 }}
          >
            <motion.span
              className="gold-accent inline-block"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {percentage}%
            </motion.span>
          </motion.div>
          <div className="text-gray-400 text-lg">
            {score} / {results.length} 正解
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {Object.entries(categoryStats).map(([category, stat], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.6 }}
              className="pachislot-frame p-4"
              style={{
                background: "linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)",
              }}
            >
              <div className="flex justify-between items-center mb-3">
                <span className="font-bold text-white text-sm">{category}</span>
                <span className="text-xs px-3 py-1 rounded-full"
                  style={{
                    background: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
                    border: "1px solid #fbbf24",
                  }}
                >
                  {stat.correct} / {stat.total}
                </span>
              </div>
              <div className="h-2 rounded-full overflow-hidden"
                style={{
                  background: "linear-gradient(90deg, #2a2a2a 0%, #1a1a1a 100%)",
                  border: "1px solid #3a3a3a",
                }}
              >
                <motion.div
                  className="h-full"
                  style={{
                    background: "linear-gradient(90deg, #dc2626 0%, #fbbf24 100%)",
                  }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(stat.correct / stat.total) * 100}%` }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.8 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link href="/quiz">
            <motion.button
              className="px-8 py-4 text-lg font-bold rounded-xl w-full md:w-auto"
              style={{
                background: "linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)",
                border: "2px solid #4a4a4a",
              }}
              whileHover={{ 
                scale: 1.05,
                borderColor: "#fbbf24",
                boxShadow: "0 0 20px rgba(251, 191, 36, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              もう一度挑戦
            </motion.button>
          </Link>
          <Link href="/">
            <motion.button
              className="px-8 py-4 text-lg font-bold rounded-xl w-full md:w-auto"
              style={{
                background: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
                border: "2px solid #fbbf24",
                boxShadow: "0 0 30px rgba(220, 38, 38, 0.5)",
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 50px rgba(220, 38, 38, 0.8)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              トップに戻る
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
