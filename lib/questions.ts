export type Question = {
  id: string;
  category: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  provocation: string;
};

export const questions: Question[] = [
  {
    "id": "tokyorev-spec-01",
    "category": "基本スペック",
    "question": "スマスロ東京リベンジャーズの通常時ゲーム数天井は何ゲーム?",
    "options": [
      "999G+α",
      "1190G+α",
      "777G+α",
      "1500G+α"
    ],
    "correct": 1,
    "explanation": "通常時1190G+α消化で天井到達となります。ただし、ポイント天井や周期天井の方が先に到達することが多いです。",
    "provocation": "こんな基本も知らねぇのか?"
  },
  {
    "id": "tokyorev-spec-02",
    "category": "基本スペック",
    "question": "周期ポイント天井は最大何ポイント? (1周期目を除く)",
    "options": [
      "300pt",
      "400pt",
      "500pt",
      "600pt"
    ],
    "correct": 2,
    "explanation": "液晶画面右下に表示される周期ポイントが最大500ptに到達すると天井となります。ただし、1周期目のみ最大200ptです。",
    "provocation": "画面見てねぇだろお前"
  },
  {
    "id": "tokyorev-spec-03",
    "category": "基本スペック",
    "question": "周期回数天井は最大何周期?",
    "options": [
      "3周期",
      "5周期",
      "6周期",
      "10周期"
    ],
    "correct": 2,
    "explanation": "最大6周期で初当たりに当選します。ただし、モードによって異なり、チャンスモードは最大3周期、天国モードは1周期で天井到達となります。",
    "provocation": "天井知らずに打つとかマジ?"
  },
  {
    "id": "tokyorev-spec-04",
    "category": "基本スペック",
    "question": "通常AT「東卍RUSH」の純増枚数は約何枚/G?",
    "options": [
      "約2.0枚/G",
      "約3.2枚/G",
      "約5.0枚/G",
      "約8.0枚/G"
    ],
    "correct": 1,
    "explanation": "通常AT「東卍RUSH」は差枚数管理型で、純増は約3.2枚/Gです。上位AT「東卍RUSH BURST」になると約8.0枚/Gに増加します。",
    "provocation": "純増も知らんで打つの?"
  },
  {
    "id": "tokyorev-spec-05",
    "category": "基本スペック",
    "question": "上位AT「東卍RUSH BURST」の純増枚数は約何枚/G?",
    "options": [
      "約3.2枚/G",
      "約5.0枚/G",
      "約8.0枚/G",
      "約10.0枚/G"
    ],
    "correct": 2,
    "explanation": "上位AT「東卍RUSH BURST」は純増約8.0枚/Gに増加し、AT自体が約80%でループする仕様です。",
    "provocation": "BURSTの爆発力知らねぇとか..."
  },
  {
    "id": "tokyorev-spec-06",
    "category": "基本スペック",
    "question": "東卍チャンスを何回連続でスルーすると、次回AT確定?",
    "options": [
      "2回",
      "3回",
      "4回",
      "5回"
    ],
    "correct": 2,
    "explanation": "東卍チャンスを4回連続でスルーした後、5回目の初当たりで東卍RUSHが確定します。これも天井の一種です。",
    "provocation": "スルー回数も数えられねぇのか"
  },
  {
    "id": "tokyorev-mode-01",
    "category": "演出・モード",
    "question": "通常時のモードは全部で何種類?",
    "options": [
      "3種類",
      "4種類",
      "5種類",
      "6種類"
    ],
    "correct": 2,
    "explanation": "通常時は5種類のモード(A/B/チャンス/天国/特殊)が存在し、規定ポイントや周期到達時の初当たり抽選に影響します。",
    "provocation": "モードも知らんとか話にならん"
  },
  {
    "id": "tokyorev-mode-02",
    "category": "演出・モード",
    "question": "天国モードの周期天井は何周期?",
    "options": [
      "1周期",
      "2周期",
      "3周期",
      "6周期"
    ],
    "correct": 0,
    "explanation": "天国モードは1周期で天井となり、初当たり時のAT当選が濃厚となります。最も優遇されたモードです。",
    "provocation": "天国の恩恵知らねぇとか..."
  },
  {
    "id": "tokyorev-mode-03",
    "category": "演出・モード",
    "question": "チャンスモードの周期天井は最大何周期?",
    "options": [
      "1周期",
      "2周期",
      "3周期",
      "6周期"
    ],
    "correct": 2,
    "explanation": "チャンスモードは最大3周期で天井となり、初当たり時のAT当選期待度が高まります。",
    "provocation": "チャンスモードすら知らんのか"
  },
  {
    "id": "tokyorev-mode-04",
    "category": "演出・モード",
    "question": "モードBの規定ポイント最大値は?",
    "options": [
      "200pt",
      "300pt",
      "400pt",
      "500pt"
    ],
    "correct": 1,
    "explanation": "モードBは規定ポイントが最大300ptで、次回モードが優遇(天国移行率約50%)されます。",
    "provocation": "モードBの特徴も知らんとか"
  },
  {
    "id": "tokyorev-mode-05",
    "category": "演出・モード",
    "question": "AT中のセリフ演出で、セリフの色が示唆するものは?",
    "options": [
      "モードの種類",
      "残り規定ポイント",
      "設定の高低",
      "AT継続率"
    ],
    "correct": 1,
    "explanation": "AT中のセリフ演出の色(白・青・赤)は、残り規定ポイントを示唆しています。赤が最も期待度が高いです。",
    "provocation": "色の意味も分からんのか"
  },
  {
    "id": "tokyorev-mode-06",
    "category": "演出・モード",
    "question": "エマ会話演出が第3停止まで継続すると、何が濃厚?",
    "options": [
      "AT当選濃厚",
      "チャンスモード以上滞在濃厚",
      "設定6濃厚",
      "天井到達濃厚"
    ],
    "correct": 1,
    "explanation": "エマの会話演出が第3停止まで継続すると、チャンスモード以上滞在が濃厚となります。セリフの発生タイミングと組み合わせでモードを示唆します。",
    "provocation": "エマの会話スルーしてんのか?"
  },
  {
    "id": "tokyorev-mode-07",
    "category": "演出・モード",
    "question": "ドラケンのミニキャラ出現で赤文字セリフが出た場合の期待度は?",
    "options": [
      "約25%",
      "約50%",
      "約75%",
      "100%"
    ],
    "correct": 2,
    "explanation": "ドラケンのミニキャラ出現で赤文字セリフならチャンスモード以上濃厚かつ当該周期での当選期待度約75%となります。",
    "provocation": "赤文字の価値分かってねぇだろ"
  },
  {
    "id": "tokyorev-mode-08",
    "category": "演出・モード",
    "question": "「卍目(まんじめ)」とは何?",
    "options": [
      "AT確定の演出",
      "卍が一列に停止する1枚役",
      "設定6確定の演出",
      "天井到達の合図"
    ],
    "correct": 1,
    "explanation": "卍目は卍が一列に停止する図柄で、1枚役となります。東卍アタック中には、2択の押し順ナビを成功させることで卍目を揃えて報酬を獲得できます。",
    "provocation": "卍目も知らんとか打つ資格なし"
  },
  {
    "id": "tokyorev-setting-01",
    "category": "設定判別",
    "question": "高設定のAT初当たり確率の目安は?",
    "options": [
      "約1/150",
      "約1/250",
      "約1/350",
      "約1/450"
    ],
    "correct": 1,
    "explanation": "高設定ほどATの初当たり確率が優遇されており、およそ1/250前後が一つの目安となります。",
    "provocation": "初当たり確率も知らんで設定判別?"
  },
  {
    "id": "tokyorev-setting-02",
    "category": "設定判別",
    "question": "設定判別で重要な小役は? (2つ該当)",
    "options": [
      "共通ベルと中段チェリー",
      "リプレイとベル",
      "スイカとチェリー",
      "ベルとリプレイ"
    ],
    "correct": 0,
    "explanation": "共通ベルと中段チェリーは高設定ほど出現しやすい傾向があります。特に共通ベルは通常時のみカウントが推奨されます。",
    "provocation": "小役確率も数えてねぇのか"
  },
  {
    "id": "tokyorev-setting-03",
    "category": "設定判別",
    "question": "通常時の中段チェリーの恩恵は?",
    "options": [
      "ボーナス確定",
      "AT直撃確定",
      "設定6確定",
      "天井短縮"
    ],
    "correct": 1,
    "explanation": "通常時の中段チェリーはAT直撃確定です。CZ中に引いた場合は上位ATへの突入が確定します。",
    "provocation": "中段チェの価値分かってねぇな"
  },
  {
    "id": "tokyorev-setting-04",
    "category": "設定判別",
    "question": "AT開始画面のキャラ集合パターンで最も期待度が高いのは?",
    "options": [
      "パターン1",
      "パターン2",
      "パターン3",
      "パターン4"
    ],
    "correct": 3,
    "explanation": "AT開始画面や東卍RUSHの終了画面に表示されるキャラクター集合パターンは、パターン1＜2＜3＜4の順に期待度がアップします。",
    "provocation": "画面も見てねぇのかよ"
  },
  {
    "id": "tokyorev-setting-05",
    "category": "設定判別",
    "question": "決戦前夜終了後のノイズ発生率の設定差は約何倍?",
    "options": [
      "約2倍",
      "約4倍",
      "約8倍",
      "約10倍"
    ],
    "correct": 2,
    "explanation": "高設定ほど、決戦前夜終了後の3周期目スルー以降のノイズ出現率が優遇されます。約8倍の設定差があるため、重要な判別要素となります。",
    "provocation": "8倍差も知らんとか..."
  },
  {
    "id": "tokyorev-setting-06",
    "category": "設定判別",
    "question": "稀咲陰謀当選率が最も優遇されるのは?",
    "options": [
      "AT中",
      "ボーナス中",
      "通常状態から",
      "CZ中"
    ],
    "correct": 2,
    "explanation": "特に通常状態からの当選において、高設定ほど稀咲陰謀への当選率が優遇されます。",
    "provocation": "稀咲の重要性分かってねぇな"
  },
  {
    "id": "tokyorev-setting-07",
    "category": "設定判別",
    "question": "AT開始画面でマイキーが登場した場合の示唆は?",
    "options": [
      "チャンスモード以上",
      "天国濃厚",
      "設定6濃厚",
      "AT継続確定"
    ],
    "correct": 1,
    "explanation": "マイキーがAT開始画面に登場すると「天国濃厚」といったモードを示唆することがあります。",
    "provocation": "マイキーの意味も知らんのか"
  },
  {
    "id": "tokyorev-setting-08",
    "category": "設定判別",
    "question": "AT開始画面で場地が登場した場合の示唆は?",
    "options": [
      "チャンスモード示唆",
      "天国濃厚!? + 設定6濃厚!?",
      "AT継続確定",
      "ボーナス確定"
    ],
    "correct": 1,
    "explanation": "場地がAT開始画面に登場すると「天国濃厚!? + 設定6濃厚!?」といったモードや設定の高低を示唆する場合があります。最強特化ゾーン「黒い衝動」への突入を示唆することもあります。",
    "provocation": "場地の価値分かってねぇだろ"
  },
  {
    "id": "tokyorev-cz-01",
    "category": "特化ゾーン・CZ",
    "question": "「一触即発」の勝利期待度は約何%?",
    "options": [
      "約20%",
      "約40%",
      "約60%",
      "約80%"
    ],
    "correct": 1,
    "explanation": "「一触即発」は勝利期待度約40%のチャンスゾーン(CZ)で、勝利すれば「東卍アタック」に突入します。",
    "provocation": "期待度も知らんで打つの?"
  },
  {
    "id": "tokyorev-cz-02",
    "category": "特化ゾーン・CZ",
    "question": "「一触即発」のバトルは何ゲーム継続?",
    "options": [
      "1ゲーム",
      "3ゲーム",
      "5ゲーム",
      "10ゲーム"
    ],
    "correct": 1,
    "explanation": "「一触即発」は3ゲーム間で成立役に応じて勝利抽選が行われるバトル形式のCZです。",
    "provocation": "ゲーム数も数えられねぇのか"
  },
  {
    "id": "tokyorev-cz-03",
    "category": "特化ゾーン・CZ",
    "question": "「東卍アタック」で報酬を獲得する方法は?",
    "options": [
      "レア役を引く",
      "2択ナビで卍目を揃える",
      "3ゲーム消化する",
      "ボーナスを引く"
    ],
    "correct": 1,
    "explanation": "「東卍アタック」では、2択ナビ発生時に「卍図柄」を揃えることで、その時点のマスにある報酬を獲得できます。",
    "provocation": "卍揃えられねぇとか..."
  },
  {
    "id": "tokyorev-cz-04",
    "category": "特化ゾーン・CZ",
    "question": "「東卍アタック」で卍目を揃えられなかった場合は?",
    "options": [
      "報酬没収",
      "CZ終了",
      "報酬昇格してマス再セット",
      "AT終了"
    ],
    "correct": 2,
    "explanation": "卍図柄を揃えられなかった場合は、現在の報酬が昇格し、マスが再セットされます。チャンスは続きます。",
    "provocation": "失敗しても昇格すんの知らねぇのか"
  },
  {
    "id": "tokyorev-cz-05",
    "category": "特化ゾーン・CZ",
    "question": "「リベンジチャンス」の成功期待度は約何%?",
    "options": [
      "約30%",
      "約50%",
      "約70%",
      "約90%"
    ],
    "correct": 1,
    "explanation": "「リベンジチャンス」は成功期待度約50%で、突破すれば上位AT「東卍RUSH BURST」に突入します。",
    "provocation": "五分五分も知らんのか"
  },
  {
    "id": "tokyorev-cz-06",
    "category": "特化ゾーン・CZ",
    "question": "「黒い衝動」突入時の期待枚数は?",
    "options": [
      "約1000枚",
      "約2000枚",
      "約3000枚以上",
      "約5000枚"
    ],
    "correct": 2,
    "explanation": "「黒い衝動」は最強特化ゾーンで、突入時の期待枚数は3000枚オーバーと強力な出玉性能を誇ります。",
    "provocation": "3000枚の価値分かってねぇな"
  },
  {
    "id": "tokyorev-cz-07",
    "category": "特化ゾーン・CZ",
    "question": "「黒い衝動」の上乗せ方式は?",
    "options": [
      "ゲーム数上乗せ",
      "STタイプの上乗せ",
      "差枚数上乗せ",
      "セット数上乗せ"
    ],
    "correct": 1,
    "explanation": "「黒い衝動」はSTタイプの上乗せ方式を採用しており、リプレイやレア役が成立すると100枚以上の枚数上乗せが確定し、同時に残りゲーム数が5ゲームに再セットされます。",
    "provocation": "STの仕組みも知らんとか"
  },
  {
    "id": "tokyorev-cz-08",
    "category": "特化ゾーン・CZ",
    "question": "「東卍RUSH BURST」のループ率は約何%?",
    "options": [
      "約50%",
      "約65%",
      "約80%",
      "約95%"
    ],
    "correct": 2,
    "explanation": "上位AT「東卍RUSH BURST」は純増約8.0枚/Gで、AT自体が約80%でループする仕様です。",
    "provocation": "ループ率も知らんで打つとか"
  }
];
