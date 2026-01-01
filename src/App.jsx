import React, { useState, useEffect, useMemo } from 'react';
import { Settings, HelpCircle, Zap, Droplet, Leaf, Flame, Activity, Shield, Wind, Sparkles, User, Info, X, Search, Bug, Mountain, Skull, Snowflake, Star, Circle, Image as ImageIcon, Grid, Filter, Loader2, Scaling, PieChart, BarChart3, Hexagon, ArrowRight } from 'lucide-react';

/**
 * 初代151匹の圧縮データ定義
 * フォーマット: [id, pc1, pc2, type]
 */
const GEN1_RAW_DATA = [
  [1, -20, 10, 'grass'], [2, -10, 20, 'grass'], [3, 30, 70, 'grass'],
  [4, 10, -20, 'fire'], [5, 40, -10, 'fire'], [6, 85, 10, 'fire'],
  [7, -30, 20, 'water'], [8, 0, 50, 'water'], [9, 20, 80, 'water'],
  [10, -50, -60, 'bug'], [11, -30, -30, 'bug'], [12, -10, -20, 'bug'],
  [13, -60, -70, 'bug'], [14, -40, -40, 'bug'], [15, 20, -40, 'bug'],
  [16, -50, -50, 'normal'], [17, -20, -10, 'normal'], [18, 50, 10, 'normal'],
  [19, -60, -60, 'normal'], [20, 10, -10, 'normal'],
  [21, -40, -50, 'normal'], [22, 20, -10, 'normal'],
  [23, -20, -20, 'poison'], [24, 20, 10, 'poison'],
  [25, 60, -40, 'electric'], [26, 70, -10, 'electric'],
  [27, -30, 10, 'ground'], [28, 30, 30, 'ground'],
  [29, -40, -40, 'poison'], [30, -10, -10, 'poison'], [31, 40, 60, 'poison'],
  [32, -30, -20, 'poison'], [33, 0, 0, 'poison'], [34, 50, 40, 'poison'],
  [35, -20, 10, 'normal'], [36, 10, 30, 'normal'],
  [37, -20, -20, 'fire'], [38, 50, 30, 'fire'],
  [39, -10, 20, 'normal'], [40, -10, 50, 'normal'],
  [41, -40, -30, 'poison'], [42, 20, 10, 'poison'],
  [43, -20, 0, 'grass'], [44, 10, 20, 'grass'], [45, 30, 40, 'grass'],
  [46, -50, -40, 'bug'], [47, 10, 20, 'bug'],
  [48, -30, -20, 'bug'], [49, 20, 10, 'bug'],
  [50, -40, -10, 'ground'], [51, 40, 20, 'ground'],
  [52, 10, -50, 'normal'], [53, 50, -30, 'normal'],
  [54, -20, -10, 'water'], [55, 30, 20, 'water'],
  [56, 10, -30, 'fighting'], [57, 60, 0, 'fighting'],
  [58, 20, 10, 'fire'], [59, 80, 60, 'fire'],
  [60, -30, -30, 'water'], [61, 0, -10, 'water'], [62, 40, 60, 'water'],
  [63, 60, -50, 'psychic'], [64, 40, -20, 'psychic'], [65, 92, -60, 'psychic'],
  [66, 0, 10, 'fighting'], [67, 40, 30, 'fighting'], [68, 80, 50, 'fighting'],
  [69, -20, 0, 'grass'], [70, 10, 20, 'grass'], [71, 40, 40, 'grass'],
  [72, -30, 10, 'water'], [73, 30, 50, 'water'],
  [74, -20, 30, 'rock'], [75, 10, 60, 'rock'], [76, 50, 85, 'rock'],
  [77, 20, 10, 'fire'], [78, 60, -10, 'fire'],
  [79, -10, 10, 'water'], [80, 20, 80, 'water'],
  [81, 10, 20, 'electric'], [82, 60, 30, 'electric'],
  [83, 0, -20, 'normal'],
  [84, 10, -10, 'normal'], [85, 50, 10, 'normal'],
  [86, -20, 10, 'water'], [87, 10, 50, 'water'],
  [88, -10, 0, 'poison'], [89, 40, 70, 'poison'],
  [90, 0, 40, 'water'], [91, 40, 98, 'water'],
  [92, 60, -40, 'ghost'], [93, 70, -50, 'ghost'], [94, 88, -50, 'ghost'],
  [95, -40, 90, 'rock'],
  [96, 10, 20, 'psychic'], [97, 40, 40, 'psychic'],
  [98, 10, 20, 'water'], [99, 50, 50, 'water'],
  [100, 20, -10, 'electric'], [101, 70, -30, 'electric'],
  [102, 10, 20, 'grass'], [103, 70, 50, 'grass'],
  [104, -10, 40, 'ground'], [105, 40, 70, 'ground'],
  [106, 85, -20, 'fighting'],
  [107, 70, 10, 'fighting'],
  [108, 0, 60, 'normal'],
  [109, -10, 40, 'poison'], [110, 30, 70, 'poison'],
  [111, 20, 50, 'ground'], [112, 50, 90, 'ground'],
  [113, -80, 100, 'normal'],
  [114, 20, 70, 'grass'],
  [115, 50, 40, 'normal'],
  [116, -20, 10, 'water'], [117, 30, 40, 'water'],
  [118, -10, 10, 'water'], [119, 40, 30, 'water'],
  [120, 20, 10, 'water'], [121, 85, 30, 'water'],
  [122, 30, 40, 'psychic'],
  [123, 70, 20, 'bug'],
  [124, 80, -40, 'ice'],
  [125, 75, -10, 'electric'],
  [126, 75, -10, 'fire'],
  [127, 75, 30, 'bug'],
  [128, 80, 40, 'normal'],
  [129, -90, -90, 'water'], [130, 85, 60, 'water'],
  [131, 40, 90, 'water'],
  [132, 0, 0, 'normal'],
  [133, -10, -10, 'normal'],
  [134, 45, 70, 'water'],
  [135, 75, -20, 'electric'],
  [136, 80, 30, 'fire'],
  [137, 10, 10, 'normal'],
  [138, 20, 50, 'rock'], [139, 40, 90, 'rock'],
  [140, 30, 20, 'rock'], [141, 70, 40, 'rock'],
  [142, 90, 10, 'rock'],
  [143, 50, 95, 'normal'],
  [144, 40, 85, 'ice'],
  [145, 90, 50, 'electric'],
  [146, 88, 55, 'fire'],
  [147, -20, 0, 'dragon'], [148, 20, 30, 'dragon'], [149, 90, 75, 'dragon'],
  [150, 98, 60, 'psychic'],
  [151, 60, 60, 'psychic'],
];

const NAME_MAP = {
  1: "フシギダネ", 2: "フシギソウ", 3: "フシギバナ", 4: "ヒトカゲ", 5: "リザード", 6: "リザードン",
  7: "ゼニガメ", 8: "カメール", 9: "カメックス", 10: "キャタピー", 11: "トランセル", 12: "バタフリー",
  13: "ビードル", 14: "コクーン", 15: "スピアー", 16: "ポッポ", 17: "ピジョン", 18: "ピジョット",
  19: "コラッタ", 20: "ラッタ", 21: "オニスズメ", 22: "オニドリル", 23: "アーボ", 24: "アーボック",
  25: "ピカチュウ", 26: "ライチュウ", 27: "サンド", 28: "サンドパン", 29: "ニドラン♀", 30: "ニドリーナ",
  31: "ニドクイン", 32: "ニドラン♂", 33: "ニドリーノ", 34: "ニドキング", 35: "ピッピ", 36: "ピクシー",
  37: "ロコン", 38: "キュウコン", 39: "プリン", 40: "プクリン", 41: "ズバット", 42: "ゴルバット",
  43: "ナゾノクサ", 44: "クサイハナ", 45: "ラフレシア", 46: "パラス", 47: "パラセクト", 48: "コンパン",
  49: "モルフォン", 50: "ディグダ", 51: "ダグトリオ", 52: "ニャース", 53: "ペルシアン", 54: "コダック",
  55: "ゴルダック", 56: "マンキー", 57: "オコリザル", 58: "ガーディ", 59: "ウインディ", 60: "ニョロモ",
  61: "ニョロゾ", 62: "ニョロボン", 63: "ケーシィ", 64: "ユンゲラー", 65: "フーディン", 66: "ワンリキー",
  67: "ゴーリキー", 68: "カイリキー", 69: "マダツボミ", 70: "ウツドン", 71: "ウツボット", 72: "メノクラゲ",
  73: "ドククラゲ", 74: "イシツブテ", 75: "ゴローン", 76: "ゴローニャ", 77: "ポニータ", 78: "ギャロップ",
  79: "ヤドン", 80: "ヤドラン", 81: "コイル", 82: "レアコイル", 83: "カモネギ", 84: "ドードー",
  85: "ドードリオ", 86: "パウワウ", 87: "ジュゴン", 88: "ベトベター", 89: "ベトベトン", 90: "シェルダー",
  91: "パルシェン", 92: "ゴース", 93: "ゴースト", 94: "ゲンガー", 95: "イワーク", 96: "スリープ",
  97: "スリーパー", 98: "クラブ", 99: "キングラー", 100: "ビリリダマ", 101: "マルマイン", 102: "タマタマ",
  103: "ナッシー", 104: "カラカラ", 105: "ガラガラ", 106: "サワムラー", 107: "エビワラー", 108: "ベロリンガ",
  109: "ドガース", 110: "マタドガス", 111: "サイホーン", 112: "サイドン", 113: "ラッキー", 114: "モンジャラ",
  115: "ガルーラ", 116: "タッツー", 117: "シードラ", 118: "トサキント", 119: "アズマオウ", 120: "ヒトデマン",
  121: "スターミー", 122: "バリヤード", 123: "ストライク", 124: "ルージュラ", 125: "エレブー", 126: "ブーバー",
  127: "カイロス", 128: "ケンタロス", 129: "コイキング", 130: "ギャラドス", 131: "ラプラス", 132: "メタモン",
  133: "イーブイ", 134: "シャワーズ", 135: "サンダース", 136: "ブースター", 137: "ポリゴン", 138: "オムナイト",
  139: "オムスター", 140: "カブト", 141: "カブトプス", 142: "プテラ", 143: "カビゴン", 144: "フリーザー",
  145: "サンダー", 146: "ファイヤー", 147: "ミニリュウ", 148: "ハクリュー", 149: "カイリュー", 150: "ミュウツー",
  151: "ミュウ"
};

const FULL_DATA = GEN1_RAW_DATA.map(([id, pc1, pc2, type]) => ({
  id,
  name: NAME_MAP[id] || `Pokemon ${id}`,
  type,
  pc1,
  pc2
}));

const getPokemonImage = (id, mode) => {
  if (mode === 'pixel') {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  }
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
};

const getDrOakComment = (pc1, pc2, name, type) => {
  const typeMsg = {
    fire: "炎のような激しさ",
    water: "水のような冷静さ",
    grass: "自然の恵み",
    electric: "電光石火の速さ",
    psychic: "神秘的な力",
    fighting: "鍛え抜かれた肉体",
    normal: "無限の可能性",
    bug: "小さな体の底力",
    rock: "岩のような硬さ",
    ground: "大地の力強さ",
    ghost: "変幻自在の動き",
    poison: "一瞬の隙を突く技",
    dragon: "伝説級の風格",
    ice: "氷のような冷徹さ"
  };

  const tMsg = typeMsg[type] || "ユニークな個性";

  if (pc1 > 70 && pc2 > 50) return `おお！${name}は攻守ともに隙がない、まさに最強クラスの風格じゃ！${tMsg}を武器に、エースとしてチームを勝利に導くじゃろう！`;
  if (pc1 > 85) return `なんと攻撃的な！${name}の攻撃性能はずば抜けておる。守るより攻める！「やられる前にやる」戦法で敵を圧倒するんじゃ！`;
  if (pc1 > 50 && pc2 < 0) return `ふむ、守りよりも速さと攻撃重視じゃな。${tMsg}で敵を翻弄する、テクニカルなアタッカーとして活躍しそうじゃ！`;
  if (pc2 > 80) return `なんと硬い！鉄壁の守りじゃ！${name}を突破するのは至難の業じゃろう。チームの盾としてこれほど頼もしい存在はおらんぞ。`;
  if (pc1 < 0 && pc2 > 50) return `攻撃は控えめじゃが、打たれ強さはピカイチじゃ。じっくり腰を据えて戦うのが得意そうじゃのう。持久戦なら負けんぞ！`;
  if (pc1 < -50 && pc2 < -50) return `ふむ、まだ成長の余地がありそうじゃな。今はまだ弱くとも、愛情を注いで育てれば、いつか${tMsg}を開花させるはずじゃ！`;
  if (Math.abs(pc1) < 30 && Math.abs(pc2) < 30) return `${name}はバランスが良くてクセがないのう。どんな場面でも臨機応変に戦える、器用なポケモンじゃ！トレーナーの腕が試されるぞ。`;
  if (pc1 > 0 && pc2 > 0) return `攻守のバランスが高水準でまとまっておる。${tMsg}を活かして、どんな相手とも互角以上に渡り合えるじゃろう！`;

  return `${name}か！${tMsg}を感じる、個性的で興味深い能力バランスをしておる。お主ならどう戦わせるかな？楽しみじゃ！`;
};

const TYPES = [
  { id: 'normal', label: 'ノーマル', icon: Circle, color: 'bg-slate-400 text-white', ring: 'ring-slate-400' },
  { id: 'fire', label: 'ほのお', icon: Flame, color: 'bg-red-500 text-white', ring: 'ring-red-400' },
  { id: 'water', label: 'みず', icon: Droplet, color: 'bg-blue-500 text-white', ring: 'ring-blue-400' },
  { id: 'grass', label: 'くさ', icon: Leaf, color: 'bg-green-500 text-white', ring: 'ring-green-400' },
  { id: 'electric', label: 'でんき', icon: Zap, color: 'bg-yellow-400 text-black', ring: 'ring-yellow-400' },
  { id: 'ice', label: 'こおり', icon: Snowflake, color: 'bg-cyan-300 text-black', ring: 'ring-cyan-300' },
  { id: 'fighting', label: 'かくとう', icon: Activity, color: 'bg-orange-600 text-white', ring: 'ring-orange-500' },
  { id: 'poison', label: 'どく', icon: Skull, color: 'bg-purple-500 text-white', ring: 'ring-purple-400' },
  { id: 'ground', label: 'じめん', icon: Mountain, color: 'bg-yellow-600 text-white', ring: 'ring-yellow-600' },
  { id: 'rock', label: 'いわ', icon: Mountain, color: 'bg-yellow-800 text-white', ring: 'ring-yellow-700' },
  { id: 'psychic', label: 'エスパー', icon: Star, color: 'bg-pink-500 text-white', ring: 'ring-pink-400' },
  { id: 'bug', label: 'むし', icon: Bug, color: 'bg-lime-500 text-white', ring: 'ring-lime-400' },
  { id: 'ghost', label: 'ゴースト', icon: Skull, color: 'bg-purple-700 text-white', ring: 'ring-purple-600' },
  { id: 'dragon', label: 'ドラゴン', icon: Wind, color: 'bg-indigo-600 text-white', ring: 'ring-indigo-500' },
];

const TYPE_COLORS_MAP = TYPES.reduce((acc, t) => ({ ...acc, [t.id]: t.color }), {});

const BouncyButton = ({ children, className = "", active = false, onClick, ...props }) => (
  <button
    onClick={onClick}
    className={`
      transform transition-all duration-200 ease-out
      active:scale-90 hover:-translate-y-0.5 hover:shadow-lg
      focus:outline-none 
      ${active ? 'scale-95' : ''}
      ${className}
    `}
    {...props}
  >
    {children}
  </button>
);

const NintendoCard = ({ children, className = "", title, headerColor = "bg-slate-50", action }) => (
  <div className={`bg-white rounded-3xl shadow-sm border-2 border-slate-100 overflow-hidden flex flex-col ${className}`}>
    {title && (
      <div className={`${headerColor} px-5 py-3 border-b border-slate-100 flex items-center justify-between shrink-0`}>
        <span className="font-extrabold text-slate-500 text-sm tracking-wider uppercase flex items-center gap-2">
          {title}
        </span>
        {action ? action : (
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-slate-200"></div>
            <div className="w-2 h-2 rounded-full bg-slate-200"></div>
          </div>
        )}
      </div>
    )}
    <div className="p-4 relative flex-1">
      {children}
    </div>
  </div>
);

const RadarChart = ({ stats, color = "#E60012" }) => {
  if (!stats || stats.length === 0) return null;

  const numSides = 6;
  const size = 80; 
  const centerX = 120; 
  const centerY = 120; 
  const angleStep = (Math.PI * 2) / numSides;
  
  const normalizedStats = stats.map(s => Math.min(s.value / 160, 1.0)); 

  const points = normalizedStats.map((value, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const r = value * size;
    const x = centerX + r * Math.cos(angle);
    const y = centerY + r * Math.sin(angle);
    return `${x},${y}`;
  }).join(' ');

  const levels = [0.2, 0.4, 0.6, 0.8, 1.0];
  const gridPolygons = levels.map(level => {
    return Array.from({ length: numSides }).map((_, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const r = level * size;
      const x = centerX + r * Math.cos(angle);
      const y = centerY + r * Math.sin(angle);
      return `${x},${y}`;
    }).join(' ');
  });

  const LABEL_MAP = {
    'HP': 'HP', 'こうげき': '攻撃', 'ぼうぎょ': '防御',
    'とくこう': '特攻', 'とくぼう': '特防', 'すばやさ': '素早'
  };
  
  const labels = stats.map((s, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const r = size + 20; 
    const x = centerX + r * Math.cos(angle);
    const y = centerY + r * Math.sin(angle);
    return { x, y, label: LABEL_MAP[s.name] || s.name };
  });

  return (
    <div className="w-full h-48 flex items-center justify-center relative animate-fade-in">
       <svg width="240" height="240" viewBox="0 0 240 240">
         {gridPolygons.map((poly, i) => (
           <polygon key={i} points={poly} fill="none" stroke="#e2e8f0" strokeWidth="1" />
         ))}
         {Array.from({ length: numSides }).map((_, i) => {
            const angle = i * angleStep - Math.PI / 2;
            const x = centerX + size * Math.cos(angle);
            const y = centerY + size * Math.sin(angle);
            return <line key={i} x1={centerX} y1={centerY} x2={x} y2={y} stroke="#e2e8f0" strokeWidth="1" />;
         })}

         <polygon points={points} fill="rgba(230, 0, 18, 0.2)" stroke={color} strokeWidth="2">
            <animate attributeName="points" dur="0.5s" calcMode="spline" keySplines="0.4 0 0.2 1" values={`${gridPolygons[0]};${points}`} />
         </polygon>
         
         {normalizedStats.map((value, i) => {
             const angle = i * angleStep - Math.PI / 2;
             const r = value * size;
             const x = centerX + r * Math.cos(angle);
             const y = centerY + r * Math.sin(angle);
             return <circle key={i} cx={x} cy={y} r="3" fill={color} />;
         })}

         {labels.map((l, i) => (
            <text 
              key={i} 
              x={l.x} 
              y={l.y} 
              textAnchor="middle" 
              dominantBaseline="middle" 
              fontSize="10" 
              fontWeight="bold" 
              fill="#64748b"
            >
              {l.label}
            </text>
         ))}
       </svg>
    </div>
  );
};


const HelpModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border-4 border-white overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#E60012] p-4 flex justify-between items-center text-white shrink-0">
          <h2 className="text-xl font-extrabold flex items-center gap-2">
            <HelpCircle size={24} /> ポケモンデータ分析ガイド
          </h2>
          <button onClick={onClose} className="hover:bg-red-700 p-1 rounded-full transition-colors"><X size={24} /></button>
        </div>
        
        {/* Content (Scrollable) */}
        <div className="p-6 space-y-8 font-medium text-slate-700 overflow-y-auto custom-scrollbar">
          
          {/* Section 1: PCAとは */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <h3 className="font-extrabold text-lg mb-3 flex items-center gap-2 text-slate-800">
              <span className="bg-slate-800 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
              主成分分析（PCA）ってなに？
            </h3>
            <p className="text-sm leading-relaxed mb-4">
              ポケモンには「HP・こうげき・ぼうぎょ・とくこう・とくぼう・すばやさ」という<span className="font-bold text-[#E60012]">6つのステータス</span>があります。
              6つの数字を一度に見比べるのは大変ですよね？
            </p>
            <div className="flex items-center justify-center gap-4 text-xs font-bold text-slate-500 my-2">
               <div className="bg-white border border-slate-300 p-2 rounded-lg text-center shadow-sm">
                 <div>HP</div><div>攻撃</div><div>防御</div><div className="text-slate-300">...</div>
                 <div className="mt-1 text-[#E60012]">6次元データ</div>
               </div>
               <div className="text-xl">➔</div>
               <div className="bg-white border border-slate-300 p-2 rounded-lg text-center shadow-sm flex flex-col justify-center w-24">
                 <div className="text-[#E60012] text-lg">圧縮！</div>
                 <div>(次元削減)</div>
               </div>
               <div className="text-xl">➔</div>
               <div className="bg-white border border-slate-300 p-2 rounded-lg text-center shadow-sm w-24 h-24 flex items-center justify-center relative">
                 <div className="absolute inset-2 border-b border-l border-slate-300"></div>
                 <div className="w-2 h-2 bg-[#E60012] rounded-full"></div>
                 <div className="absolute bottom-1 right-2 text-[10px]">PC1</div>
                 <div className="absolute top-2 left-1 text-[10px]">PC2</div>
               </div>
            </div>
            <p className="text-sm leading-relaxed mt-4">
              主成分分析は、たくさんのデータの特徴を損なわないように、<span className="font-bold text-blue-600">ギュッと「2つの軸（PC1とPC2）」にまとめて、地図のように見やすくする</span>統計の手法です。
            </p>
          </div>

          {/* Section 2: 軸の意味 */}
          <div>
            <h3 className="font-extrabold text-lg mb-3 flex items-center gap-2 text-slate-800">
              <span className="bg-slate-800 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
              このマップの見方
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-red-50 p-4 rounded-2xl border border-red-100">
                <div className="font-bold text-red-500 mb-1">PC1 (横軸): アタッカー度</div>
                <p className="text-xs leading-relaxed text-slate-600">
                  「こうげき」「とくこう」「すばやさ」などの要素が強く反映されています。<br/>
                  <span className="font-bold">右に行くほど、攻撃的で素早いポケモン</span>です。
                </p>
              </div>
              <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
                <div className="font-bold text-blue-500 mb-1">PC2 (縦軸): 耐久度</div>
                <p className="text-xs leading-relaxed text-slate-600">
                  「ぼうぎょ」「とくぼう」「HP」などの要素が強く反映されています。<br/>
                  <span className="font-bold">上に行くほど、打たれ強い守りのポケモン</span>です。
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: 寄与率 */}
          <div className="flex gap-4 items-start">
            <div className="bg-purple-100 p-3 rounded-2xl shrink-0"><PieChart className="text-purple-600" size={24} /></div>
            <div>
              <h3 className="font-bold text-lg mb-1">寄与率（きよりつ）とは？</h3>
              <p className="text-sm leading-relaxed">
                「PC1: 45.2%」などの数字は、<span className="font-bold">「元のデータの情報をどれくらい説明できているか」</span>を表します。
                この2つの軸だけで、全ポケモンの個性の約72%を表現できています！
              </p>
            </div>
          </div>

          <div className="pt-4 text-center">
             <BouncyButton onClick={onClose} className="bg-slate-800 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-slate-700">
               分析をはじめる！
             </BouncyButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [selectedPokemon, setSelectedPokemon] = useState(FULL_DATA[24]); 
  const [pokemonDetails, setPokemonDetails] = useState({ 
    flavorText: "読み込み中...", 
    genera: "ポケモン",
    stats: [], // 種族値データ
    isLoading: false 
  });
  const [viewMode, setViewMode] = useState('art'); 
  const [filterType, setFilterType] = useState('all');
  const [chartType, setChartType] = useState('bar'); 
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const fetchPokemonData = async () => {
      if (!selectedPokemon) return;
      
      setPokemonDetails(prev => ({ ...prev, isLoading: true }));
      try {
        const [speciesRes, pokemonRes] = await Promise.all([
          fetch(`https://pokeapi.co/api/v2/pokemon-species/${selectedPokemon.id}/`),
          fetch(`https://pokeapi.co/api/v2/pokemon/${selectedPokemon.id}/`)
        ]);

        if (!speciesRes.ok || !pokemonRes.ok) throw new Error('API Error');

        const speciesData = await speciesRes.json();
        const pokemonData = await pokemonRes.json();

        const jaFlavor = speciesData.flavor_text_entries.find(entry => entry.language.name === 'ja');
        const flavorText = jaFlavor 
          ? jaFlavor.flavor_text.replace(/[\n\f\r]/g, '').replace(/\s+/g, '')      
          : "データが見つかりませんでした。";

        const jaGenera = speciesData.genera.find(g => g.language.name === 'ja');
        const genera = jaGenera ? jaGenera.genus : "ポケモン";

        const STAT_MAP = {
          'hp': { label: 'HP', color: 'bg-green-500' },
          'attack': { label: 'こうげき', color: 'bg-red-500' },
          'defense': { label: 'ぼうぎょ', color: 'bg-blue-500' },
          'special-attack': { label: 'とくこう', color: 'bg-pink-500' },
          'special-defense': { label: 'とくぼう', color: 'bg-indigo-500' },
          'speed': { label: 'すばやさ', color: 'bg-yellow-400' },
        };

        const stats = pokemonData.stats.map(s => ({
          name: STAT_MAP[s.stat.name]?.label || s.stat.name,
          value: s.base_stat,
          color: STAT_MAP[s.stat.name]?.color || 'bg-slate-400'
        }));

        setPokemonDetails({
          flavorText,
          genera,
          stats,
          isLoading: false
        });
      } catch (error) {
        console.error(error);
        setPokemonDetails(prev => ({ ...prev, flavorText: "データの取得に失敗しました。", isLoading: false }));
      }
    };

    fetchPokemonData();
  }, [selectedPokemon]);

  const filteredData = useMemo(() => {
     return filterType === 'all' 
      ? FULL_DATA 
      : FULL_DATA.filter(p => p.type === filterType);
  }, [filterType]);

  const currentTypeColor = TYPE_COLORS_MAP[selectedPokemon.type] || 'bg-slate-400 text-white';

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#E60012] flex flex-col items-center justify-center text-white relative overflow-hidden" style={{ fontFamily: '"Noto Sans JP", sans-serif' }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
        <div className="relative w-32 h-32 animate-spin-slow" style={{ animation: 'spin 1.5s linear infinite' }}>
          <div className="absolute top-0 w-full h-1/2 bg-[#E60012] border-t-8 border-l-8 border-r-8 border-black rounded-t-full box-border z-10"></div>
          <div className="absolute bottom-0 w-full h-1/2 bg-white border-b-8 border-l-8 border-r-8 border-black rounded-b-full box-border z-10"></div>
          <div className="absolute top-1/2 left-0 w-full h-4 bg-black -mt-2 z-10"></div>
          <div className="absolute top-1/2 left-1/2 w-10 h-10 bg-white border-4 border-black rounded-full -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center">
             <div className="w-4 h-4 bg-slate-300 rounded-full animate-pulse"></div>
          </div>
        </div>
        <p className="mt-8 text-2xl font-extrabold tracking-widest animate-pulse flex items-center gap-2">Now Loading...</p>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0F2F5] font-sans text-slate-800 pb-10" style={{ fontFamily: '"Noto Sans JP", sans-serif' }}>
      
      {/* フォント変更: Google Fonts から Noto Sans JP をインポート */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700;900&display=swap');
        .pixelated { image-rendering: pixelated; }
        .bg-grid-graph {
          background-size: 50px 50px;
          background-image:
            linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px);
        }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-up { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.2s ease-out; }
        .animate-slide-up { animation: slide-up 0.3s ease-out; }
        
        .custom-scrollbar::-webkit-scrollbar { height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { bg-transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 20px; }
      `}</style>

      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />

      <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-40 border-b border-slate-200 px-4 py-3 shadow-sm animate-fade-in">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-[#E60012] p-2 rounded-xl text-white shadow-lg shadow-red-200 transform -rotate-3 hover:rotate-0 transition-transform">
              <Activity size={24} strokeWidth={3} />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tighter text-slate-800">
              Poké<span className="text-[#E60012]">PCA</span>
            </h1>
          </div>
          <BouncyButton 
            onClick={() => setIsHelpOpen(true)}
            className="bg-[#E60012] text-white px-3 py-2 sm:px-4 sm:py-2 rounded-full font-bold shadow-md hover:bg-red-600 flex items-center gap-2 text-sm"
          >
            <HelpCircle size={18} />
            <span className="hidden sm:inline">使い方</span>
          </BouncyButton>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 animate-slide-up">

        <div className="lg:col-span-12">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4">
            <div className="flex items-center gap-2 mb-3">
              <Filter className="text-slate-400" size={20} />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Type Filter</span>
            </div>
            
            <div className="flex flex-wrap gap-2 items-center">
              <BouncyButton 
                onClick={() => setFilterType('all')}
                className={`
                  px-5 py-2 rounded-2xl font-bold text-sm shadow-sm transition-all border-2
                  ${filterType === 'all' 
                    ? 'bg-slate-800 text-white border-slate-800 shadow-md scale-105' 
                    : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:bg-slate-50'}
                `}
              >
                全て表示
              </BouncyButton>
              
              <div className="w-px h-8 bg-slate-200 mx-1"></div>

              {TYPES.map(type => {
                const Icon = type.icon;
                const isSelected = filterType === type.id;
                return (
                  <BouncyButton
                    key={type.id}
                    onClick={() => setFilterType(type.id)}
                    className={`
                      relative px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all duration-300
                      ${isSelected 
                        ? `${type.color} shadow-md scale-110 ring-2 ring-offset-2 ${type.ring} z-10 pl-8 pr-4` 
                        : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600'}
                    `}
                  >
                    <div className={`${isSelected ? 'absolute left-1 bg-white/20 p-1 rounded-full' : ''}`}>
                      <Icon size={isSelected ? 14 : 16} />
                    </div>
                    <span>{type.label}</span>
                  </BouncyButton>
                )
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 h-[600px] flex flex-col">
          {/* 修正ポイント: action propを使用してタイトル右側にボタンを配置 
            これによりグラフエリア(children)との重なりを回避
          */}
          <NintendoCard 
            title="能力分布マップ" 
            className="flex-1 bg-slate-50 !p-0 relative overflow-hidden flex flex-col border-4 border-slate-200"
            action={
                <div className="flex bg-slate-100 p-1 rounded-full border border-slate-200 shadow-inner gap-1">
                  <button onClick={() => setViewMode('art')} className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 transition-all ${viewMode === 'art' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}><ImageIcon size={12}/> イラスト</button>
                  <button onClick={() => setViewMode('pixel')} className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 transition-all ${viewMode === 'pixel' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}><Grid size={12}/> ドット</button>
                  <button onClick={() => setViewMode('dot')} className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 transition-all ${viewMode === 'dot' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}><Circle size={12}/> 点</button>
                </div>
            }
          >
            {/* グラフ背景 */}
            <div className="absolute inset-0 bg-grid-graph"></div>
            <div className="absolute left-1/2 top-4 bottom-4 w-0.5 bg-slate-300"></div>
            <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-slate-300"></div>

            {/* 象限ラベル */}
            <div className="absolute top-6 right-6 text-right pointer-events-none opacity-60">
               <div className="text-xs font-bold text-orange-500">高速アタッカー</div>
               <div className="text-[10px] text-slate-400">攻撃・速さ 高 / 防御 低</div>
            </div>
            <div className="absolute top-6 left-6 text-left pointer-events-none opacity-60">
               <div className="text-xs font-bold text-blue-500">高耐久</div>
               <div className="text-[10px] text-slate-400">防御・HP 高 / 攻撃 低</div>
            </div>

            {/* 軸ラベル */}
            <div className="absolute bottom-2 left-0 right-0 flex justify-between px-8 text-[10px] font-bold text-slate-400 pointer-events-none">
               <span>-100</span><span>-50</span><span>0</span><span>50</span><span>100</span>
            </div>
            
            <div className="absolute bottom-8 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full shadow-sm border border-red-100 z-10 flex flex-col items-end">
              <span className="text-xs font-bold text-red-500">PC1: 攻撃力・素早さ →</span>
              <span className="text-[10px] font-bold text-slate-400">寄与率 45.2%</span>
            </div>

            <div className="absolute top-0 bottom-0 left-2 flex flex-col justify-between py-8 text-[10px] font-bold text-slate-400 pointer-events-none">
               <span>100</span><span>50</span><span>0</span><span>-50</span><span>-100</span>
            </div>

            <div className="absolute top-16 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full shadow-sm border border-blue-100 z-10 flex flex-col items-start">
              <span className="text-xs font-bold text-blue-500">↑ PC2: 防御・耐久力</span>
              <span className="text-[10px] font-bold text-slate-400">寄与率 26.8%</span>
            </div>

            {/* プロットエリア */}
            <div className="relative w-full h-full p-8">
              {filteredData.map((poke) => {
                const x = (poke.pc1 + 100) / 2; 
                const y = 100 - (poke.pc2 + 100) / 2;
                const clampedX = Math.min(96, Math.max(4, x));
                const clampedY = Math.min(96, Math.max(4, y));
                const isActive = selectedPokemon.id === poke.id;
                const isPixel = viewMode === 'pixel';
                const isDot = viewMode === 'dot';

                const baseScale = 1.0; 
                const activeScale = 1.5;
                const scale = isActive ? activeScale : baseScale;
                const zIndex = isActive ? 100 : 10;

                const sizeStyle = {
                    transform: `translate(-50%, -50%) scale(${scale})`,
                    zIndex: zIndex
                };

                return (
                  <div key={poke.id} className="absolute transition-all duration-300 ease-out" style={{ left: `${clampedX}%`, top: `${clampedY}%`, ...sizeStyle }}>
                    <BouncyButton onClick={() => setSelectedPokemon(poke)}>
                      {isDot ? (
                         <div className={`w-3 h-3 rounded-full border border-white shadow-sm ${TYPE_COLORS_MAP[poke.type] || 'bg-slate-400'} ${isActive ? 'ring-4 ring-yellow-200 w-4 h-4' : ''}`}></div>
                      ) : (
                        <div className={`relative group`}>
                          {isActive && <div className="absolute inset-0 bg-yellow-400 blur-lg opacity-40 rounded-full animate-pulse"></div>}
                          <img 
                            src={getPokemonImage(poke.id, viewMode)} 
                            alt={poke.name} 
                            className={`
                                object-contain drop-shadow-md transition-all 
                                ${isPixel ? 'w-10 h-10 pixelated' : 'w-12 h-12'} 
                                ${isActive ? 'filter-none' : 'filter grayscale-[0.2] hover:grayscale-0 hover:scale-110'}
                            `} 
                          />
                        </div>
                      )}
                    </BouncyButton>
                  </div>
                );
              })}
            </div>
          </NintendoCard>
        </div>

        {/* --- Sidebar Area (Details) --- */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          
          <NintendoCard className="bg-gradient-to-b from-white to-slate-50 relative overflow-visible border-4 border-yellow-400/20">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-100 rounded-full blur-2xl opacity-50 pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col items-center">
               <div className="w-full flex justify-between items-start mb-2">
                 <span className="text-4xl font-black text-slate-200 italic">No.{String(selectedPokemon.id).padStart(3, '0')}</span>
                 <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm uppercase ${currentTypeColor}`}>
                   {selectedPokemon.type.toUpperCase()}
                 </span>
               </div>

               <div className="relative w-48 h-48 mb-2 group transition-all duration-300">
                 <div className="absolute inset-0 bg-white rounded-full border-4 border-slate-100 shadow-inner flex items-center justify-center overflow-hidden">
                    <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-slate-100"></div>
                 </div>
                 <img 
                    src={getPokemonImage(selectedPokemon.id, viewMode === 'dot' ? 'art' : viewMode)} 
                    alt={selectedPokemon.name}
                    className={`absolute inset-0 w-full h-full object-contain scale-110 drop-shadow-xl animate-bounce-custom ${viewMode === 'pixel' ? 'pixelated' : ''}`}
                    style={{ animation: 'bounce 2s infinite' }}
                  />
               </div>

               <div className="text-center mb-4">
                  <div className="text-xs font-bold text-slate-400 tracking-widest uppercase mb-1">{pokemonDetails.genera}</div>
                  <h2 className="text-2xl font-extrabold text-slate-800">{selectedPokemon.name}</h2>
               </div>

               <div className="w-full min-h-[60px] bg-white/60 p-4 rounded-xl border border-slate-100 flex items-center justify-center mb-4">
                 {pokemonDetails.isLoading ? (
                   <div className="flex flex-col items-center text-slate-400">
                     <Loader2 className="animate-spin mb-1" size={20} />
                     <span className="text-xs font-bold">データを取得中...</span>
                   </div>
                 ) : (
                   <p className="text-slate-600 text-sm font-bold text-center leading-relaxed">
                     {pokemonDetails.flavorText}
                   </p>
                 )}
               </div>

               {/* Stats (Switcher) */}
               <div className="w-full space-y-2">
                 <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <BarChart3 size={14} /> Base Stats
                    </h3>
                    <div className="flex bg-slate-100 rounded-lg p-0.5">
                       <button onClick={() => setChartType('bar')} className={`p-1 rounded-md transition-all ${chartType === 'bar' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-400 hover:text-slate-600'}`}>
                         <BarChart3 size={14} />
                       </button>
                       <button onClick={() => setChartType('radar')} className={`p-1 rounded-md transition-all ${chartType === 'radar' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-400 hover:text-slate-600'}`}>
                         <Hexagon size={14} />
                       </button>
                    </div>
                 </div>
                 
                 {pokemonDetails.isLoading || pokemonDetails.stats.length === 0 ? (
                   [...Array(6)].map((_, i) => (
                     <div key={i} className="h-6 bg-slate-100 rounded-full animate-pulse"></div>
                   ))
                 ) : (
                    chartType === 'bar' ? (
                        <div className="space-y-2">
                           {pokemonDetails.stats.map((stat, index) => (
                             <div key={index} className="flex items-center gap-2 text-xs font-bold animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                               <div className="w-16 text-slate-500 text-right shrink-0">{stat.name}</div>
                               <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                                 <style>{`
                                    @keyframes grow-width-${index} { 
                                      from { width: 0%; } 
                                      to { width: ${Math.min(100, (stat.value / 255) * 100 * 1.5)}%; } 
                                    }
                                 `}</style>
                                 <div 
                                   className={`h-full ${stat.color} ease-out`} 
                                   style={{ 
                                     width: '0%', 
                                     animation: `grow-width-${index} 1s forwards ease-out` 
                                   }}
                                 >
                                 </div>
                               </div>
                               <div className="w-8 text-slate-800 text-right shrink-0">{stat.value}</div>
                             </div>
                           ))}
                        </div>
                    ) : (
                        <RadarChart stats={pokemonDetails.stats} />
                    )
                 )}
               </div>

            </div>
          </NintendoCard>

          {/* 博士の解説 */}
          <div className="mt-auto relative group cursor-pointer hover:-translate-y-1 transition-transform duration-300">
              <div className="bg-slate-800 rounded-3xl p-5 pt-8 text-white shadow-xl relative overflow-hidden border-b-8 border-slate-900">
                <h3 className="font-bold text-yellow-400 text-xs mb-2 flex items-center gap-2">オーキド博士の分析</h3>
                <p className="text-sm font-medium leading-relaxed opacity-90 pl-1">
                  {getDrOakComment(selectedPokemon.pc1, selectedPokemon.pc2, selectedPokemon.name, selectedPokemon.type)}
                </p>
              </div>
          </div>

        </div>
      </main>
    </div>
  );
}