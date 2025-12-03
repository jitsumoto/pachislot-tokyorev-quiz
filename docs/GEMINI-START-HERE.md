# 🎰 GEMINI へようこそ!

このプロジェクトは、パチスロ東京リベンジャーズの知識クイズアプリ POC です。

## 📋 最初に読むべきファイル

1. **README.md** - 完全な実装指示書(ステップバイステップ)
2. **implementation_plan.md** - プロジェクト仕様書
3. **quiz-questions.json** - 30 問のクイズデータ

## 🚀 クイックスタート

```bash
# 1. Next.jsプロジェクト初期化
npx create-next-app@latest . --typescript --tailwind --app --no-src

# 2. 依存関係インストール
npm install @supabase/supabase-js @supabase/ssr framer-motion @google/generative-ai
npm install @radix-ui/react-progress @radix-ui/react-separator
npm install class-variance-authority clsx tailwind-merge lucide-react
npm install --save-dev @cloudflare/next-on-pages wrangler

# 3. 開発サーバー起動
npm run dev
```

## 🎯 あなたのミッション

README.md の実装ステップに従って、以下を作成してください:

1. ✅ カラースキーム設定(ダークモード中心)
2. ✅ スタート画面(稲中卓球部スタイルの煽り)
3. ✅ クイズ画面(30 問、派手なアニメーション)
4. ✅ 結果画面(AI アドバイス、カテゴリ別成績)

## 🎨 重要なポイント

- **UI は魅力的に**: ダークモード、赤・黒・金のアクセント
- **煽り要素**: 稲中卓球部スタイルで楽しく
- **派手なアニメーション**: Framer Motion で爽快感を
- **レスポンシブ**: モバイルでも完璧に

## 📁 プロジェクト構造

すべての詳細は README.md に記載されています。
ステップバイステップで実装してください!

頑張ってください! 🔥
