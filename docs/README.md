# GEMINI 実装指示書 - パチスロ東京リベンジャーズ知識クイズアプリ POC

## プロジェクト概要

このドキュメントは、GEMINI AI がパチスロ東京リベンジャーズ知識クイズアプリを実装するための完全な指示書です。

### 目的

- 新台パチスロに挑戦する人が手軽に知識をつけられるクイズアプリ
- 稲中卓球部スタイルの煽り要素で楽しませる
- ユーザーを魅了する派手でダークな UI

### 技術スタック

- Next.js 15 + TypeScript
- Tailwind CSS + Framer Motion
- Supabase (認証・履歴保存)
- Google Gemini API (結果分析)
- Cloudflare Pages (デプロイ)

## プロジェクトセットアップ

### 1. 新規 Next.js プロジェクト作成

```bash
cd /Users/jitsumototakuya/.gemini/antigravity/scratch/pachislot-tokyorev-quiz
npx create-next-app@latest . --typescript --tailwind --app --no-src
```

**設定オプション**:

- TypeScript: Yes
- ESLint: Yes
- Tailwind CSS: Yes
- `src/` directory: No
- App Router: Yes
- Import alias: @/\*

### 2. 必要な依存関係インストール

```bash
npm install @supabase/supabase-js @supabase/ssr
npm install framer-motion
npm install @google/generative-ai
npm install @radix-ui/react-progress @radix-ui/react-separator
npm install class-variance-authority clsx tailwind-merge
npm install lucide-react
npm install --save-dev @cloudflare/next-on-pages wrangler
```

### 3. プロジェクト構造

```
pachislot-tokyorev-quiz/
├── app/
│   ├── page.tsx                 # スタート画面
│   ├── quiz/
│   │   └── page.tsx            # クイズ画面
│   ├── result/
│   │   └── page.tsx            # 結果画面
│   ├── api/
│   │   └── ai/
│   │       └── advice/
│   │           └── route.ts    # Gemini API
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── quiz/
│   │   ├── QuizCard.tsx
│   │   └── ProgressBar.tsx
│   ├── result/
│   │   ├── ScoreDisplay.tsx
│   │   └── AIAdvice.tsx
│   └── ui/
│       ├── button.tsx
│       └── card.tsx
├── lib/
│   ├── supabase.ts
│   ├── quizLogic.ts
│   └── utils.ts
├── data/
│   └── questions.json          # クイズデータ
├── public/
├── .env.local
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 実装ステップ

### Step 1: クイズデータの配置

`data/questions.json` に以下のクイズデータをコピー:

**ソースファイル**: `/Users/jitsumototakuya/.gemini/antigravity/brain/f59b936b-6ce7-4406-801f-8c593086f0cc/quiz-questions.json`

このファイルには 30 問のクイズが含まれており、各問題には:

- `id`: 問題 ID
- `category`: カテゴリ(基本スペック/演出・モード/設定判別/特化ゾーン・CZ)
- `question`: 問題文
- `options`: 選択肢(配列)
- `correct`: 正解のインデックス(0-3)
- `explanation`: 解説
- `provocation`: 稲中卓球部スタイルの煽り文言

### Step 2: カラースキーム設定

`tailwind.config.ts` を以下のように設定:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ダークモード中心のカラースキーム
        background: "hsl(0, 0%, 8%)", // ほぼ黒
        foreground: "hsl(0, 0%, 98%)", // ほぼ白
        card: "hsl(0, 0%, 12%)",
        "card-foreground": "hsl(0, 0%, 98%)",
        primary: {
          DEFAULT: "hsl(0, 84%, 60%)", // 赤(東京リベンジャーズカラー)
          foreground: "hsl(0, 0%, 100%)",
        },
        secondary: {
          DEFAULT: "hsl(45, 100%, 51%)", // 金色
          foreground: "hsl(0, 0%, 0%)",
        },
        accent: {
          DEFAULT: "hsl(0, 0%, 18%)",
          foreground: "hsl(0, 0%, 98%)",
        },
        destructive: {
          DEFAULT: "hsl(0, 84%, 60%)",
          foreground: "hsl(0, 0%, 98%)",
        },
        border: "hsl(0, 0%, 20%)",
        input: "hsl(0, 0%, 20%)",
        ring: "hsl(0, 84%, 60%)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "bounce-slow": "bounce 2s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
```

### Step 3: グローバルスタイル

`app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 8%;
    --foreground: 0 0% 98%;
  }

  body {
    @apply bg-background text-foreground;
    font-feature-settings: "rlig" 1, "calt" 1;
  }
}

@layer utilities {
  .text-shadow-glow {
    text-shadow: 0 0 10px rgba(239, 68, 68, 0.5), 0 0 20px rgba(239, 68, 68, 0.3);
  }

  .border-glow {
    box-shadow: 0 0 10px rgba(239, 68, 68, 0.3), 0 0 20px rgba(239, 68, 68, 0.1);
  }
}
```

### Step 4: スタート画面実装

`app/page.tsx`:

```typescript
"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Flame, Trophy, Zap } from "lucide-react";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-black via-gray-900 to-red-950">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full"
      >
        <div className="text-center mb-8">
          <motion.h1
            className="text-6xl font-bold mb-4 text-shadow-glow"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="bg-gradient-to-r from-red-500 via-red-600 to-yellow-500 bg-clip-text text-transparent">
              東京リベンジャーズ
            </span>
          </motion.h1>
          <h2 className="text-3xl font-bold text-white mb-2">知識クイズ</h2>
          <p className="text-gray-400 text-lg">お前、本当に打つ気あんのか?</p>
        </div>

        <motion.div
          className="bg-card border-2 border-primary/30 rounded-lg p-8 mb-6 border-glow"
          whileHover={{ scale: 1.02 }}
        >
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-3">
              <Flame className="text-red-500" size={24} />
              <p className="text-white">全30問の本気クイズ</p>
            </div>
            <div className="flex items-center gap-3">
              <Zap className="text-yellow-500" size={24} />
              <p className="text-white">スペック・演出・設定判別を網羅</p>
            </div>
            <div className="flex items-center gap-3">
              <Trophy className="text-yellow-500" size={24} />
              <p className="text-white">AIが お前のレベル を判定</p>
            </div>
          </div>

          <motion.button
            onClick={() => router.push("/quiz")}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 px-8 rounded-lg text-xl transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            知識を試す
          </motion.button>
        </motion.div>

        <p className="text-center text-gray-500 text-sm">
          知識ゼロで台に座るとか、ただのカモだぞ
        </p>
      </motion.div>
    </div>
  );
}
```

### Step 5: クイズロジック実装

`lib/quizLogic.ts`:

```typescript
export interface Question {
  id: string;
  category: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  provocation: string;
}

export interface QuizState {
  currentQuestionIndex: number;
  answers: (number | null)[];
  startTime: number;
}

export function initializeQuiz(questions: Question[]): QuizState {
  return {
    currentQuestionIndex: 0,
    answers: new Array(questions.length).fill(null),
    startTime: Date.now(),
  };
}

export function calculateScore(
  questions: Question[],
  answers: (number | null)[]
): {
  score: number;
  correctCount: number;
  totalQuestions: number;
  categoryScores: { category: string; correct: number; total: number }[];
} {
  let correctCount = 0;
  const categoryMap = new Map<string, { correct: number; total: number }>();

  questions.forEach((q, index) => {
    const isCorrect = answers[index] === q.correct;
    if (isCorrect) correctCount++;

    const cat = categoryMap.get(q.category) || { correct: 0, total: 0 };
    cat.total++;
    if (isCorrect) cat.correct++;
    categoryMap.set(q.category, cat);
  });

  const categoryScores = Array.from(categoryMap.entries()).map(
    ([category, stats]) => ({
      category,
      correct: stats.correct,
      total: stats.total,
    })
  );

  return {
    score: Math.round((correctCount / questions.length) * 100),
    correctCount,
    totalQuestions: questions.length,
    categoryScores,
  };
}

export function getProvocation(score: number): string {
  if (score >= 80) return "お前...やるじゃねぇか";
  if (score >= 60) return "まぁ...ギリギリ打てるレベルか";
  if (score >= 40) return "お前のレベルじゃ養分確定だな";
  return "帰れ";
}
```

### Step 6: クイズ画面実装

`app/quiz/page.tsx`:

```typescript
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import questionsData from "@/data/questions.json";
import { Question, initializeQuiz, QuizState } from "@/lib/quizLogic";

export default function QuizPage() {
  const router = useRouter();
  const [questions] = useState<Question[]>(questionsData);
  const [quizState, setQuizState] = useState<QuizState>(() =>
    initializeQuiz(questions)
  );
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showProvocation, setShowProvocation] = useState(false);

  const currentQuestion = questions[quizState.currentQuestionIndex];
  const progress =
    ((quizState.currentQuestionIndex + 1) / questions.length) * 100;

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);

    // 不正解時に煽りを表示
    if (answerIndex !== currentQuestion.correct) {
      setShowProvocation(true);
      setTimeout(() => setShowProvocation(false), 2000);
    }
  };

  const handleNext = () => {
    const newAnswers = [...quizState.answers];
    newAnswers[quizState.currentQuestionIndex] = selectedAnswer;

    if (quizState.currentQuestionIndex < questions.length - 1) {
      setQuizState({
        ...quizState,
        currentQuestionIndex: quizState.currentQuestionIndex + 1,
        answers: newAnswers,
      });
      setSelectedAnswer(null);
    } else {
      // クイズ終了、結果画面へ
      localStorage.setItem("quizAnswers", JSON.stringify(newAnswers));
      localStorage.setItem(
        "quizTime",
        String(Date.now() - quizState.startTime)
      );
      router.push("/result");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 p-4">
      <div className="max-w-3xl mx-auto py-8">
        {/* プログレスバー */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>
              問題 {quizState.currentQuestionIndex + 1} / {questions.length}
            </span>
            <span>{currentQuestion.category}</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-red-600 to-yellow-500 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* 問題カード */}
        <AnimatePresence mode="wait">
          <motion.div
            key={quizState.currentQuestionIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="bg-card border-2 border-primary/30 rounded-lg p-8 mb-6 border-glow"
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              {currentQuestion.question}
            </h2>

            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    selectedAnswer === index
                      ? "border-red-500 bg-red-500/20"
                      : "border-gray-700 hover:border-red-500/50 bg-gray-800/50"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="text-white">{option}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 煽り表示 */}
        <AnimatePresence>
          {showProvocation && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center mb-4"
            >
              <p className="text-red-500 text-xl font-bold">
                {currentQuestion.provocation}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 次へボタン */}
        <motion.button
          onClick={handleNext}
          disabled={selectedAnswer === null}
          className={`w-full py-4 rounded-lg font-bold text-lg transition-all ${
            selectedAnswer !== null
              ? "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white"
              : "bg-gray-800 text-gray-500 cursor-not-allowed"
          }`}
          whileHover={selectedAnswer !== null ? { scale: 1.02 } : {}}
          whileTap={selectedAnswer !== null ? { scale: 0.98 } : {}}
        >
          {quizState.currentQuestionIndex < questions.length - 1
            ? "次へ"
            : "結果を見る"}
        </motion.button>
      </div>
    </div>
  );
}
```

### Step 7: 結果画面実装

`app/result/page.tsx`:

```typescript
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import questionsData from "@/data/questions.json";
import { Question, calculateScore, getProvocation } from "@/lib/quizLogic";
import { Trophy, TrendingUp, Clock } from "lucide-react";

export default function ResultPage() {
  const router = useRouter();
  const [questions] = useState<Question[]>(questionsData);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const answersStr = localStorage.getItem("quizAnswers");
    const timeStr = localStorage.getItem("quizTime");

    if (!answersStr) {
      router.push("/");
      return;
    }

    const answers = JSON.parse(answersStr);
    const time = parseInt(timeStr || "0");
    const scoreData = calculateScore(questions, answers);

    setResult({
      ...scoreData,
      time: Math.floor(time / 1000 / 60),
      provocation: getProvocation(scoreData.score),
    });
  }, [questions, router]);

  if (!result) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 p-4">
      <div className="max-w-3xl mx-auto py-8">
        {/* スコア表示 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card border-2 border-primary/30 rounded-lg p-8 mb-6 border-glow text-center"
        >
          <h1 className="text-4xl font-bold text-white mb-4">結果発表</h1>

          <motion.div
            className="text-8xl font-bold mb-4"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <span className="bg-gradient-to-r from-red-500 via-red-600 to-yellow-500 bg-clip-text text-transparent">
              {result.score}%
            </span>
          </motion.div>

          <p className="text-2xl font-bold text-red-500 mb-6">
            {result.provocation}
          </p>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <Trophy className="mx-auto mb-2 text-yellow-500" size={32} />
              <p className="text-gray-400 text-sm">正解数</p>
              <p className="text-white text-xl font-bold">
                {result.correctCount}/{result.totalQuestions}
              </p>
            </div>
            <div>
              <TrendingUp className="mx-auto mb-2 text-green-500" size={32} />
              <p className="text-gray-400 text-sm">正答率</p>
              <p className="text-white text-xl font-bold">{result.score}%</p>
            </div>
            <div>
              <Clock className="mx-auto mb-2 text-blue-500" size={32} />
              <p className="text-gray-400 text-sm">所要時間</p>
              <p className="text-white text-xl font-bold">{result.time}分</p>
            </div>
          </div>
        </motion.div>

        {/* カテゴリ別スコア */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card border-2 border-primary/30 rounded-lg p-8 mb-6"
        >
          <h2 className="text-2xl font-bold text-white mb-4">カテゴリ別成績</h2>
          <div className="space-y-4">
            {result.categoryScores.map((cat: any, index: number) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">{cat.category}</span>
                  <span className="text-white">
                    {cat.correct}/{cat.total} (
                    {Math.round((cat.correct / cat.total) * 100)}%)
                  </span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-red-600 to-yellow-500 h-2 rounded-full"
                    style={{ width: `${(cat.correct / cat.total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* アクションボタン */}
        <div className="space-y-3">
          <motion.button
            onClick={() => router.push("/")}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 px-8 rounded-lg text-xl transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            もう一度挑戦する
          </motion.button>
        </div>
      </div>
    </div>
  );
}
```

### Step 8: 環境変数設定

`.env.local` を作成:

```env
# Supabase (オプション - 後で追加可能)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Gemini API (オプション - 後で追加可能)
GEMINI_API_KEY=your_gemini_api_key
```

### Step 9: package.json にデプロイスクリプト追加

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "pages:build": "npx @cloudflare/next-on-pages",
    "preview": "npm run pages:build && wrangler pages dev .vercel/output/static",
    "deploy": "npm run pages:build && wrangler pages deploy .vercel/output/static"
  }
}
```

## 実装チェックリスト

- [ ] プロジェクト作成完了
- [ ] 依存関係インストール完了
- [ ] クイズデータ配置完了
- [ ] カラースキーム設定完了
- [ ] スタート画面実装完了
- [ ] クイズ画面実装完了
- [ ] 結果画面実装完了
- [ ] ローカルで動作確認(`npm run dev`)
- [ ] UI が魅力的か確認
- [ ] 煽り文言が適切に表示されるか確認
- [ ] レスポンシブデザイン確認

## 次のステップ(オプション)

1. **Supabase 統合**: ユーザー認証と履歴保存
2. **Gemini AI 統合**: 結果分析とアドバイス生成
3. **Cloudflare Pages デプロイ**: 本番環境公開

## 重要な注意事項

- **POC 目的**: 非公開、学習・検証用途のみ
- **著作権**: キャラクター画像は使用しない、テキストのみ
- **パブリック公開**: しない

## GEMINI へのメッセージ

このドキュメントには、アプリを完成させるために必要なすべての情報が含まれています。

1. プロジェクトをセットアップ
2. 各ファイルを実装
3. ローカルで動作確認
4. UI を魅力的に仕上げる

ユーザーを魅了する最高のアプリを作ってください!頑張ってください!
