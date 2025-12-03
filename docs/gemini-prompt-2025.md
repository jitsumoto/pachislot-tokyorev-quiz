# 🎯 GEMINI 実装指示プロンプト - 2025 年 12 月最新版

## プロジェクト概要

`/Users/jitsumototakuya/.gemini/antigravity/scratch/pachislot-tokyorev-quiz/` の README.md と GEMINI-START-HERE.md を読んで、**パチスロ東京リベンジャーズ知識クイズアプリ POC**を実装してください。

## 🚀 2025 年 12 月最新の UI/UX トレンドを取り入れる

### 1. **ドーパミンカラーパレット** (Dopamine Color Palettes)

- **Y2K・レトロ美学**: ネオンピンク、エレクトリックブルー、バーニングレッド
- **グラデーション**: 赤 → 黄色、赤 → ピンクの大胆なグラデーション
- **ネオンアクセント**: テキストやボーダーにグロー効果
- **実装例**:
  ```css
  background: linear-gradient(135deg, #ef4444 0%, #f59e0b 100%);
  text-shadow: 0 0 20px rgba(239, 68, 68, 0.8);
  box-shadow: 0 0 30px rgba(239, 68, 68, 0.4);
  ```

### 2. **キネティックタイポグラフィ** (Kinetic Typography)

- **動くテキスト**: スコア表示、タイトルにアニメーション
- **スケール・カラーシフト**: 重要な情報を強調
- **実装例** (Framer Motion):
  ```tsx
  <motion.h1
    animate={{
      scale: [1, 1.05, 1],
      color: ["#ef4444", "#f59e0b", "#ef4444"],
    }}
    transition={{ duration: 2, repeat: Infinity }}
  >
    東京リベンジャーズ
  </motion.h1>
  ```

### 3. **スクロールトリガーアニメーション** (Scroll-Triggered Animations)

- **whileInView**: 要素が表示されたらアニメーション開始
- **実装例**:
  ```tsx
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
    {content}
  </motion.div>
  ```

### 4. **マイクロインタラクション** (Micro-interactions)

- **ボタンフィードバック**: `whileTap={{ scale: 0.95 }}`, `whileHover={{ scale: 1.05 }}`
- **アトミックアニメーション**: 小さな単位に分解して組み合わせ
- **実装例**:
  ```tsx
  <motion.button
    whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(239, 68, 68, 0.6)" }}
    whileTap={{ scale: 0.95 }}
    transition={{ type: "spring", stiffness: 400, damping: 17 }}
  >
    知識を試す
  </motion.button>
  ```

### 5. **洗練されたダークモード** (Sophisticated Dark Mode)

- **純黒を避ける**: `hsl(0, 0%, 8%)` のようなダークグレー
- **微妙なグラデーション**: 背景に深みを
- **87%アルファホワイト**: テキストの可読性向上
- **低彩度アクセント**: 目に優しい
- **実装例**:
  ```css
  background: linear-gradient(135deg, hsl(0, 0%, 8%) 0%, hsl(0, 20%, 12%) 100%);
  color: hsla(0, 0%, 100%, 0.87);
  ```

### 6. **3D 要素とパララックス** (3D Elements & Parallax)

- **軽量 3D**: カードの浮遊感、回転効果
- **パララックススクロール**: 深みのある体験
- **実装例**:
  ```tsx
  <motion.div
    whileHover={{
      rotateY: 5,
      rotateX: 5,
      scale: 1.02,
    }}
    transition={{ type: "spring", stiffness: 300 }}
    style={{ transformStyle: "preserve-3d" }}
  >
    {card}
  </motion.div>
  ```

### 7. **シームレストランジション** (Seamless Transitions)

- **AnimatePresence**: ページ遷移を滑らかに
- **レイアウトアニメーション**: `layout` prop で自動アニメーション
- **実装例**:
  ```tsx
  <AnimatePresence mode="wait">
    <motion.div
      key={currentQuestion}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3 }}
    >
      {question}
    </motion.div>
  </AnimatePresence>
  ```

## 🛠️ Next.js 15/16 ベストプラクティス

### 1. **App Router + React Server Components**

- `app/` ディレクトリを使用
- データフェッチは Server Components で
- インタラクティブな部分のみ Client Components (`'use client'`)

### 2. **Turbopack**

- Next.js 16 ではデフォルト、高速ビルド
- `npm run dev` で自動的に使用

### 3. **TypeScript 厳格モード**

- すべてに型定義
- インターフェースを再利用

### 4. **画像最適化**

- `next/image` を使用(ただし今回は画像なし)

### 5. **パフォーマンス最適化**

- 不要な JavaScript を削減
- Framer Motion の `AnimatePresence` で効率的なアニメーション

## 🎨 UI 実装の具体的な指示

### スタート画面

```tsx
// 2025年トレンドを取り入れた例
<div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 relative overflow-hidden">
  {/* 背景パララックス効果 */}
  <motion.div
    className="absolute inset-0 opacity-10"
    animate={{ rotate: 360 }}
    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
  >
    <div className="w-full h-full bg-gradient-to-r from-red-500 to-yellow-500" />
  </motion.div>

  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8, type: "spring" }}
  >
    {/* キネティックタイポグラフィ */}
    <motion.h1
      className="text-7xl font-black mb-6"
      animate={{
        scale: [1, 1.05, 1],
        textShadow: [
          "0 0 20px rgba(239, 68, 68, 0.5)",
          "0 0 40px rgba(239, 68, 68, 0.8)",
          "0 0 20px rgba(239, 68, 68, 0.5)",
        ],
      }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <span className="bg-gradient-to-r from-red-500 via-pink-500 to-yellow-500 bg-clip-text text-transparent">
        東京リベンジャーズ
      </span>
    </motion.h1>

    {/* 稲中卓球部スタイルの煽り */}
    <motion.p
      className="text-xl text-gray-300 mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      お前、本当に打つ気あんのか?
    </motion.p>

    {/* マイクロインタラクション付きボタン */}
    <motion.button
      className="px-12 py-6 text-2xl font-bold rounded-xl bg-gradient-to-r from-red-600 to-red-700 text-white relative overflow-hidden"
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 40px rgba(239, 68, 68, 0.6)",
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-red-600"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6 }}
      />
      <span className="relative z-10">知識を試す</span>
    </motion.button>
  </motion.div>
</div>
```

### クイズ画面

```tsx
// プログレスバーにマイクロアニメーション
<motion.div
  className="w-full bg-gray-800 rounded-full h-3 overflow-hidden"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
>
  <motion.div
    className="h-full bg-gradient-to-r from-red-600 via-pink-500 to-yellow-500 relative"
    initial={{ width: 0 }}
    animate={{ width: `${progress}%` }}
    transition={{ duration: 0.5, ease: 'easeOut' }}
  >
    {/* グローエフェクト */}
    <motion.div
      className="absolute inset-0 bg-white opacity-30"
      animate={{ x: ['-100%', '200%'] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
    />
  </motion.div>
</motion.div>

// 選択肢にホバーエフェクト
<motion.button
  className="w-full p-5 rounded-xl border-2 transition-all"
  whileHover={{
    scale: 1.02,
    borderColor: 'rgba(239, 68, 68, 0.8)',
    boxShadow: '0 0 20px rgba(239, 68, 68, 0.3)',
  }}
  whileTap={{ scale: 0.98 }}
>
  {option}
</motion.button>

// 不正解時の煽りアニメーション
<AnimatePresence>
  {showProvocation && (
    <motion.div
      initial={{ opacity: 0, y: -30, scale: 0.8 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        rotate: [0, -5, 5, -5, 0],
      }}
      exit={{ opacity: 0, y: -30, scale: 0.8 }}
      className="text-red-500 text-2xl font-black"
    >
      届いてねぇっつーの!!
    </motion.div>
  )}
</AnimatePresence>
```

### 結果画面

```tsx
// スコア表示に派手なアニメーション
<motion.div
  className="text-9xl font-black"
  initial={{ scale: 0, rotate: -180 }}
  animate={{ scale: 1, rotate: 0 }}
  transition={{ type: "spring", stiffness: 200, damping: 15 }}
>
  <motion.span
    className="bg-gradient-to-r from-red-500 via-pink-500 to-yellow-500 bg-clip-text text-transparent"
    animate={{
      scale: [1, 1.1, 1],
      filter: [
        "drop-shadow(0 0 20px rgba(239, 68, 68, 0.5))",
        "drop-shadow(0 0 40px rgba(239, 68, 68, 0.9))",
        "drop-shadow(0 0 20px rgba(239, 68, 68, 0.5))",
      ],
    }}
    transition={{ duration: 2, repeat: Infinity }}
  >
    {score}%
  </motion.span>
</motion.div>;

// カテゴリ別スコアにスクロールアニメーション
{
  categoryScores.map((cat, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      {/* カテゴリ内容 */}
    </motion.div>
  ));
}
```

## 🎨 推奨 UI ライブラリ

### shadcn/ui (強く推奨)

- 2025 年最も人気のある UI ライブラリ
- Tailwind CSS + Radix UI ベース
- コンポーネントを直接所有・カスタマイズ可能
- インストール:
  ```bash
  npx shadcn@latest init
  npx shadcn@latest add button card progress separator
  ```

## 📋 実装チェックリスト

### 必須実装

- [x] Next.js 15 プロジェクト作成
- [x] Framer Motion 統合
- [x] 2025 年トレンドのダークモード(グラデーション背景)
- [x] キネティックタイポグラフィ(タイトル、スコア)
- [x] マイクロインタラクション(ボタン、選択肢)
- [x] スクロールトリガーアニメーション(結果画面)
- [x] シームレストランジション(ページ遷移)
- [x] ドーパミンカラーパレット(赤 → ピンク → 黄色グラデーション)
- [x] 稲中卓球部スタイルの煽り文言
- [x] 30 問のクイズ実装

### オプション(余裕があれば)

- [ ] 3D カードエフェクト
- [ ] パララックススクロール
- [ ] shadcn/ui コンポーネント統合
- [ ] ダークモード切り替え(自動/手動)

## 🚀 実装手順

1. **プロジェクト初期化** (5 分)

   ```bash
   cd /Users/jitsumototakuya/.gemini/antigravity/scratch/pachislot-tokyorev-quiz
   npx create-next-app@latest . --typescript --tailwind --app --no-src
   ```

2. **依存関係インストール** (3 分)

   ```bash
   npm install framer-motion
   npm install @radix-ui/react-progress @radix-ui/react-separator
   npm install class-variance-authority clsx tailwind-merge lucide-react
   ```

3. **ファイル実装** (40 分)

   - README.md の指示に従う
   - **2025 年トレンドを積極的に取り入れる**
   - 各コンポーネントにマイクロインタラクション追加

4. **動作確認** (10 分)

   ```bash
   npm run dev
   ```

   - http://localhost:3000 で確認
   - すべてのアニメーションが滑らかか
   - 煽り文言が適切に表示されるか

5. **UI 調整** (10 分)
   - グラデーションの調整
   - アニメーション速度の微調整
   - レスポンシブ確認

## 🎯 成功の基準

- ✅ **WOW Factor**: 初見で「すごい!」と思わせる
- ✅ **滑らかなアニメーション**: 60fps 維持
- ✅ **2025 年トレンド**: ドーパミンカラー、キネティックタイポグラフィ、マイクロインタラクション
- ✅ **稲中卓球部スタイル**: 煽り文言が効果的
- ✅ **レスポンシブ**: モバイルでも完璧

## 💡 GEMINI へのメッセージ

あなたは 2025 年 12 月の最新 UI/UX トレンドを熟知したエキスパートです。

- **ドーパミンカラーパレット**で視覚的に魅力的に
- **キネティックタイポグラフィ**で動きのあるテキスト
- **マイクロインタラクション**で触って楽しい
- **洗練されたダークモード**で目に優しく
- **稲中卓球部スタイル**で笑いと煽りを

ユーザーを魅了する、2025 年最先端のクイズアプリを作ってください!

頑張ってください! 🔥
