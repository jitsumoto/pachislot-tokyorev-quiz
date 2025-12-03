"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { questions } from "@/lib/questions";
import { cn } from "@/lib/utils";

const CustomProgress = ({ value, className }: { value: number; className?: string }) => (
  <div className={cn("relative h-3 w-full overflow-hidden rounded-full", className)}
    style={{
      background: "linear-gradient(90deg, #1a1a1a 0%, #2a2a2a 100%)",
      border: "2px solid #3a3a3a",
    }}
  >
    <motion.div
      className="h-full w-full flex-1 relative"
      style={{
        background: "linear-gradient(90deg, #dc2626 0%, #fbbf24 100%)",
      }}
      initial={{ width: 0 }}
      animate={{ width: `${value}%` }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
        animate={{ x: ["-100%", "200%"] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
      />
    </motion.div>
  </div>
);

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showProvocation, setShowProvocation] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswering, setIsAnswering] = useState(false);
  const [userAnswers, setUserAnswers] = useState<{ questionId: string; isCorrect: boolean; category: string }[]>([]);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / questions.length) * 100;

  const handleAnswerImproved = (optionIndex: number) => {
    if (isAnswering) return;
    setIsAnswering(true);
    setSelectedOption(optionIndex);

    const isCorrect = optionIndex === currentQuestion.correct;
    
    const newAnswer = {
        questionId: currentQuestion.id,
        isCorrect,
        category: currentQuestion.category
    };
    
    const updatedAnswers = [...userAnswers, newAnswer];
    setUserAnswers(updatedAnswers);

    if (isCorrect) {
      setScore((prev) => prev + 1);
      setTimeout(() => finishOrNext(updatedAnswers), 1000);
    } else {
      setShowProvocation(true);
      setTimeout(() => {
        setShowProvocation(false);
        finishOrNext(updatedAnswers);
      }, 2000);
    }
  };

  const finishOrNext = (currentAnswers: typeof userAnswers) => {
      if (currentQuestionIndex < questions.length - 1) {
          setCurrentQuestionIndex(prev => prev + 1);
          setSelectedOption(null);
          setIsAnswering(false);
      } else {
          localStorage.setItem('quizResults', JSON.stringify(currentAnswers));
          router.push('/result');
      }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0a0a0a] to-[#1a0000] text-white p-4 flex flex-col items-center relative overflow-hidden">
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

      <div className="w-full max-w-3xl mt-8 mb-8 relative z-10">
        {/* Header with Score */}
        <div className="flex justify-between items-center text-sm mb-4 px-2">
          <div className="flex items-center gap-2">
            <span className="text-yellow-400 font-bold">Q {currentQuestionIndex + 1}</span>
            <span className="text-gray-500">/</span>
            <span className="text-gray-400">{questions.length}</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full"
            style={{
              background: "linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)",
              border: "2px solid #fbbf24",
            }}
          >
            <span className="text-yellow-400 font-bold">SCORE</span>
            <span className="text-white font-black text-lg">{score}</span>
          </div>
        </div>
        <CustomProgress value={progress} />
      </div>

      <div className="w-full max-w-3xl relative min-h-[500px] px-2 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="pachislot-frame p-6 md:p-10"
          >
            {/* Category Badge */}
            <div className="mb-6">
              <motion.span
                className="inline-block px-4 py-2 rounded-full text-xs font-bold"
                style={{
                  background: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
                  border: "2px solid #fbbf24",
                  boxShadow: "0 0 20px rgba(220, 38, 38, 0.3)",
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
              >
                {currentQuestion.category}
              </motion.span>
            </div>

            {/* Question */}
            <h2 className="text-xl md:text-2xl font-bold mb-8 leading-relaxed text-white">
              {currentQuestion.question}
            </h2>

            {/* Options */}
            <div className="space-y-3 md:space-y-4">
              {currentQuestion.options.map((option, index) => (
                <motion.button
                  key={index}
                  className={cn(
                    "w-full p-4 md:p-5 rounded-xl border-2 text-left transition-all relative overflow-hidden font-medium",
                    selectedOption === index
                      ? index === currentQuestion.correct
                        ? "border-green-500 bg-green-900/30"
                        : "border-red-500 bg-red-900/30"
                      : "border-gray-700 hover:border-yellow-400 bg-gray-900/50"
                  )}
                  style={{
                    boxShadow: selectedOption === index
                      ? index === currentQuestion.correct
                        ? "0 0 30px rgba(34, 197, 94, 0.4)"
                        : "0 0 30px rgba(220, 38, 38, 0.4)"
                      : "none",
                  }}
                  whileHover={!isAnswering ? {
                    scale: 1.02,
                    boxShadow: "0 0 20px rgba(251, 191, 36, 0.3)",
                  } : {}}
                  whileTap={!isAnswering ? { scale: 0.98 } : {}}
                  onClick={() => handleAnswerImproved(index)}
                  disabled={isAnswering}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
                      style={{
                        background: selectedOption === index
                          ? index === currentQuestion.correct
                            ? "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)"
                            : "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)"
                          : "linear-gradient(135deg, #3a3a3a 0%, #2a2a2a 100%)",
                        border: "2px solid " + (selectedOption === index
                          ? index === currentQuestion.correct
                            ? "#22c55e"
                            : "#dc2626"
                          : "#4a4a4a"),
                      }}
                    >
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="relative z-10 text-base md:text-lg">{option}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Provocation Overlay */}
        <AnimatePresence>
          {showProvocation && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: [0, -2, 2, -2, 0],
              }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none z-50"
            >
              <div className="pachislot-frame p-8 max-w-md"
                style={{
                  background: "linear-gradient(135deg, #0a0a0a 0%, #1a0000 100%)",
                  border: "4px solid #dc2626",
                  boxShadow: "0 0 60px rgba(220, 38, 38, 0.8)",
                }}
              >
                <p className="text-3xl md:text-5xl font-black text-center gold-accent whitespace-pre-wrap">
                  {currentQuestion.provocation}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
