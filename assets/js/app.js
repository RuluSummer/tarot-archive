"use strict";
const STORAGE_KEY = "tarot_archive_local_v1";
const majorData = [
["fool","愚者","0","自由・可能性・冒険・始まり","無計画・軽率・現実逃避・無責任","✧"],
["magician","魔術師","I","創造・意志・技術・実行力","自信喪失・器用貧乏・欺瞞・未熟","✦"],
["high-priestess","女教皇","II","直感・知性・沈黙・洞察","秘密・感情の抑圧・疑念・判断の停滞","☾"],
["empress","女帝","III","豊穣・愛情・育成・受容","過保護・依存・浪費・停滞","❀"],
["emperor","皇帝","IV","秩序・安定・責任・統率","支配・頑固・独断・柔軟性の欠如","♜"],
["hierophant","教皇","V","伝統・規範・学び・助言","形式主義・束縛・独善・慣習への反発","✥"],
["lovers","恋人","VI","選択・調和・愛情・価値観の一致","迷い・不調和・優柔不断・誘惑","♡"],
["chariot","戦車","VII","前進・意志・勝利・自己制御","暴走・空回り・方向性の喪失・挫折","➤"],
["strength","力","VIII","忍耐・自制・勇気・内なる強さ","弱気・感情的・自信喪失・無理な抑圧","♌"],
["hermit","隠者","IX","内省・探求・慎重・精神的成熟","孤立・閉鎖的・疑心暗鬼・停滞","☼"],
["wheel","運命の輪","X","転機・好機・変化・巡り合わせ","悪循環・タイミングの不一致・停滞","◉"],
["justice","正義","XI","公平・均衡・責任・判断","不公平・偏見・不均衡・責任逃れ","⚖"],
["hanged-man","吊るされた男","XII","忍耐・視点の転換・受容・献身","徒労・身動きが取れない・執着・犠牲の強要","⌁"],
["death","死神","XIII","終わり・転換・再生・区切り","変化への抵抗・未練・停滞・先延ばし","☠"],
["temperance","節制","XIV","調和・調整・節度・融合","不均衡・浪費・極端・調整不足","⚗"],
["devil","悪魔","XV","執着・誘惑・束縛・欲望","解放・依存からの脱却・自覚","♧"],
["tower","塔","XVI","崩壊・急変・露呈・解放","変化への抵抗・危機の先延ばし・内面的混乱","ϟ"],
["star","星","XVII","希望・癒やし・信頼・展望","失望・自信喪失・理想と現実の乖離","☆"],
["moon","月","XVIII","不安・曖昧さ・潜在意識・幻想","不安の解消・真実の露呈・混乱からの回復","☾"],
["sun","太陽","XIX","成功・喜び・明快さ・活力","過信・期待外れ・一時的な停滞","☀"],
["judgement","審判","XX","復活・決断・再評価・目覚め","後悔・決断の遅れ・過去への固執","♢"],
["world","世界","XXI","完成・達成・統合・成熟","未完成・停滞・あと一歩・未完の課題","◎"]
];
const suitData = [
 {key:"wands",name:"ワンド",glyph:"🔥",up:"情熱・行動・創造性",rev:"衝動・停滞・消耗"},
 {key:"cups",name:"カップ",glyph:"🏆",up:"感情・愛情・共感",rev:"感情の揺れ・依存・閉塞"},
 {key:"swords",name:"ソード",glyph:"⚔",up:"思考・判断・言葉",rev:"葛藤・過剰思考・対立"},
 {key:"pentacles",name:"ペンタクル",glyph:"◈",up:"現実・仕事・資源",rev:"物質的不安・停滞・浪費"}
];
const rankData = [
 {key:"ace",name:"エース",up:"始まり・潜在力・新しい機会",rev:"機会を逃す・未熟・停滞"},
 {key:"two",name:"2",up:"選択・調整・バランス",rev:"迷い・不均衡・決断困難"},
 {key:"three",name:"3",up:"成長・協力・展開",rev:"連携不足・遅れ・計画の乱れ"},
 {key:"four",name:"4",up:"安定・基盤・維持",rev:"停滞・保守的・不安定"},
 {key:"five",name:"5",up:"試練・競争・変化",rev:"和解・回復・葛藤の長期化"},
 {key:"six",name:"6",up:"前進・共有・評価",rev:"未練・不均衡・過去への執着"},
 {key:"seven",name:"7",up:"挑戦・検証・粘り強さ",rev:"迷走・準備不足・疑念"},
 {key:"eight",name:"8",up:"集中・熟達・進展",rev:"停滞・焦り・方向性のずれ"},
 {key:"nine",name:"9",up:"成熟・成果・自立",rev:"疲労・不安・過信"},
 {key:"ten",name:"10",up:"完成・責任・到達点",rev:"負担過多・限界・手放し"},
 {key:"page",name:"ペイジ",up:"好奇心・学習・知らせ",rev:"未熟・軽率・情報不足"},
 {key:"knight",name:"ナイト",up:"行動・推進力・探求",rev:"暴走・焦燥・一貫性の欠如"},
 {key:"queen",name:"クイーン",up:"成熟・理解・受容",rev:"偏り・過干渉・感情の不安定"},
 {key:"king",name:"キング",up:"統率・責任・確立",rev:"独善・支配・判断の硬直"}
];
const cards = [];
majorData.forEach(([id,name,num,up,rev,glyph])=>cards.push({id,name,num,arcana:"大アルカナ",suit:"",rank:"",up:up.split("・"),rev:rev.split("・"),glyph}));
suitData.forEach(s=>rankData.forEach(r=>{
 const rankNum=rankData.indexOf(r)+1;
 cards.push({id:`${s.key}-${r.key}`,name:`${s.name}の${r.name}`,num:String(rankNum),arcana:"小アルカナ",suit:s.name,rank:r.name,
  up:[...r.up.split("・"),...s.up.split("・").slice(0,2)],rev:[...r.rev.split("・"),...s.rev.split("・").slice(0,2)],glyph:s.glyph});
}));
const cardMap = Object.fromEntries(cards.map(c=>[c.id,c]));
const majorReading={
 fool:"未知へ踏み出す軽やかさと可能性。計画より好奇心が先に立つ局面で、自由さが力になる。逆位置では無計画・逃避・足元を見ない危うさとして読む。",
 magician:"手元の資源と技術を組み合わせて現実を動かす力。始める準備が整っているサイン。逆位置では空回り、ごまかし、力の使い方のずれ。",
 "high-priestess":"静かな直感と、まだ言葉にならない理解。答えを急がず観察する時期。逆位置では直感の鈍り、秘密、表に出せない事情。",
 empress:"育む力、豊かさ、受け取ること。物事が自然に実っていく流れ。逆位置では過保護、停滞、自己犠牲や甘えの偏り。",
 emperor:"秩序、責任、土台づくり。ルールと計画で安定させる局面。逆位置では支配、硬直、権威への反発や統制の崩れ。",
 hierophant:"伝統、学び、信頼できる助言。型に沿うことで道が開ける。逆位置では形式主義、押し付け、既存の枠への違和感。",
 lovers:"選択と結びつき。心が向く方向と価値観の一致が鍵。逆位置では迷い、不一致、目先の魅力に流される選択。",
 chariot:"意志で前へ進む推進力。対立する力を御して進む勝利。逆位置では暴走、方向のぶれ、無理な前進。",
 strength:"力ずくではなく、穏やかな忍耐と自己制御で乗り越える。逆位置では自信の揺らぎ、感情に振り回される状態。",
 hermit:"内省と探究。ひとりで答えを探す時間が必要な局面。逆位置では孤立、閉じこもり、考えすぎて動けない状態。",
 wheel:"転機と流れの変化。運の巡りに乗る柔軟さが求められる。逆位置では停滞、タイミングのずれ、変化への抵抗。",
 justice:"公平さ、因果、冷静な判断。事実に基づいて決める局面。逆位置では偏り、不正感、責任の所在の曖昧さ。",
 "hanged-man":"視点を変えるための停滞と受容。待つことに意味がある時期。逆位置では無駄な我慢、犠牲の押し付け、身動きの取れなさ。",
 death:"終わりと再生。古い形を手放すことで次が始まる。逆位置では変化への抵抗、終わらせられないことへの執着。",
 temperance:"調和と調整。異なるものを混ぜ合わせてちょうどよくする。逆位置では不均衡、行き過ぎ、ペース配分の乱れ。",
 devil:"執着、誘惑、依存。快楽や恐れに縛られている状態への気づき。逆位置では束縛からの解放の兆し、または依存の深まり。",
 tower:"突然の崩壊と真実の露呈。壊れることで前提が組み直される。逆位置では崩壊の回避、じわじわ進む綻び、変化の先延ばし。",
 star:"希望、回復、静かな確信。傷が癒えていく流れと未来への信頼。逆位置では希望の見えにくさ、自信喪失、理想と現実の落差。",
 moon:"不安、曖昧さ、無意識。見えないものに惑わされやすい時期で、事実確認が大切。逆位置では霧が晴れ始める、誤解の解消。",
 sun:"明るさ、成功、素直な喜び。物事が開けて見通しがよくなる。逆位置では喜びの曇り、過信、楽しめない状態。",
 judgement:"目覚めと再出発。過去を清算して次の段階へ呼ばれる。逆位置では決断の先延ばし、自己批判、呼びかけへの躊躇。",
 world:"完成と統合。一つの周期が満ちて、次の輪へ進む準備が整う。逆位置では未完了感、締めくくりの不足、次へ進めない停滞。"
};
const suitReading={
 "ワンド":"情熱・行動・創造のスート。やる気や勢い、仕事への熱量として読む。",
 "カップ":"感情・関係・直感のスート。気持ちの動きや人とのつながりとして読む。",
 "ソード":"思考・言葉・対立のスート。判断、情報、葛藤として読む。",
 "ペンタクル":"現実・お金・身体のスート。生活基盤や具体的な成果として読む。"
};
const rankReading={
 "エース":"始まりの種。新しい流れが芽生える段階。",
 "2":"選択とバランス。二つの力の間で調整する段階。",
 "3":"広がりと初期の成果。芽生えたものが形になり始める段階。",
 "4":"安定と固着。土台が固まる一方、動きが止まりやすい段階。",
 "5":"変化と摩擦。試練や衝突を通して組み直す段階。",
 "6":"調和と回復。バランスを取り戻し、助け合いが働く段階。",
 "7":"評価と挑戦。立ち位置を守りながら見極める段階。",
 "8":"加速と集中。物事が動き出し、力を注ぐ段階。",
 "9":"成熟と到達間近。ほぼ満ちて、最後の調整が残る段階。",
 "10":"完成と責任。一つの周期の到達点で、次への移行を含む段階。",
 "ペイジ":"学びと知らせ。若々しい好奇心や新しい情報として読む。",
 "ナイト":"行動と推進。勢いを持って進む姿勢として読む。",
 "クイーン":"成熟した理解と受容。内側から支える力として読む。",
 "キング":"統率と確立。責任を持って治める力として読む。"
};
function cardReadingText(c){
 if(c.arcana==="大アルカナ")return majorReading[c.id]||"";
 return `${suitReading[c.suit]||""}${rankReading[c.rank]||""}正位置ではこの流れが素直に働き、逆位置では滞り・過剰・内向きの形で現れやすい。`;
}

const APP_VERSION="3.9";
const CHANGELOG=[
 ["3.9","2027-01-01","GPT版カード全78枚を採用、ルナ版も全78枚切替可能に。公開フォルダ整理（js/css分離）"],
 ["3.8","2027-01-01","カードイラストのGPT版／ルナ版切替（ライブラリ）"],
 ["3.7","2027-01-01","UIテクスチャの質感向上（背景・パネル・ボタン・入力欄）"],
 ["3.6","2027-01-01","演出キャラクターを指定イラストのキャラクターへ変更（12シーン）"],
 ["3.5","2027-01-01","画面別のキャラクター演出、カメラズーム、保存確認付き退出"],
 ["3.4","2027-01-01","灰冠の女王のアニメーション付き立ち絵、レスポンシブUI、オフライン更新の改善"],
 ["3.3","2027-01-01","UIの作り込み：星空背景、装飾コーナー、見出しの飾り罫、ホバーと画面遷移の演出"],
 ["3.2","2027-01-01","UIをダークゴシック調に刷新（黒基調・金と銀の装飾枠・ワインレッド）"],
 ["3.1","2027-01-01","ワンド・カップ・ペンタクルの色味再生成、カップのコート3枚をGPT版へ差し替え、死神を旧版へ復元。オフラインキャッシュを修正"],
 ["3.0","2026-12-31","大アルカナ19枚をカードごとの色味で再生成（黒基調からカラーバリエーションへ）"],
 ["2.9","2026-12-31","カード選択時にライブラリのスクロール位置を保持。カード拡大表示を追加"],
 ["2.8","2026-12-31","カードイラスト全78枚をダークゴシック生成画像に差し替え"],
 ["2.7","2026-12-31","GPT生成のカードイラスト組み込み開始（愚者〜恋人の7枚）。残りは象徴SVGで表示"],
 ["2.6","2026-12-31","カードイラスト（象徴モチーフSVG・78枚）、バージョン情報と更新ログを追加"],
 ["2.5","2026-12-31","スプレッドテンプレート6種、読み方ガイド、カード詳細に「読み方の基本」を追加"],
 ["2.4","2026-12-31","鍵導出をPBKDF2からArgon2id（m=64MiB/t=3）へ移行。旧ボルトは解除時に自動移行"],
 ["2.3","2026-12-18","ローカル暗号化ボルト（AES-256-GCM）、Recovery Key、自動ロック、暗号化バックアップ"]
];
function hashCode(str){let h=0;for(let i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))>>>0;return h;}
function suitSymbol(suit,x,y,scale,color){
 const t=`translate(${x} ${y}) scale(${scale})`;
 if(suit==="ワンド")return `<g transform="${t}" stroke="${color}" fill="none" stroke-width="2.4" stroke-linecap="round"><path d="M0 14 L0 -8"/><path d="M0 -16 C5 -10 5 -5 0 -2 C-5 -5 -5 -10 0 -16" fill="${color}" stroke="none"/><path d="M-4 4 L4 1 M-4 9 L4 6"/></g>`;
 if(suit==="カップ")return `<g transform="${t}" stroke="${color}" fill="none" stroke-width="2.2" stroke-linecap="round"><path d="M-9 -12 L9 -12 C9 -2 5 3 0 3 C-5 3 -9 -2 -9 -12"/><path d="M0 3 L0 10 M-6 14 L6 14"/></g>`;
 if(suit==="ソード")return `<g transform="${t}" stroke="${color}" fill="none" stroke-width="2.2" stroke-linecap="round"><path d="M0 -16 L3 -6 L1.6 6 L-1.6 6 L-3 -6 Z" fill="${color}" fill-opacity=".25"/><path d="M-7 9 L7 9 M0 9 L0 14"/></g>`;
 return `<g transform="${t}" stroke="${color}" fill="none" stroke-width="2"><circle r="11"/><path d="M0 -8 L2.4 -2.6 L8 -2.4 L3.6 1.4 L5 7 L0 3.8 L-5 7 L-3.6 1.4 L-8 -2.4 L-2.4 -2.6 Z" fill="${color}" fill-opacity=".3"/></g>`;
}
const CARD_IMAGES=new Set(["chariot", "cups-ace", "cups-eight", "cups-five", "cups-four", "cups-king", "cups-knight", "cups-nine", "cups-page", "cups-queen", "cups-seven", "cups-six", "cups-ten", "cups-three", "cups-two", "death", "devil", "emperor", "empress", "fool", "hanged-man", "hermit", "hierophant", "high-priestess", "judgement", "justice", "lovers", "magician", "moon", "pentacles-ace", "pentacles-eight", "pentacles-five", "pentacles-four", "pentacles-king", "pentacles-knight", "pentacles-nine", "pentacles-page", "pentacles-queen", "pentacles-seven", "pentacles-six", "pentacles-ten", "pentacles-three", "pentacles-two", "star", "strength", "sun", "swords-ace", "swords-eight", "swords-five", "swords-four", "swords-king", "swords-knight", "swords-nine", "swords-page", "swords-queen", "swords-seven", "swords-six", "swords-ten", "swords-three", "swords-two", "temperance", "tower", "wands-ace", "wands-eight", "wands-five", "wands-four", "wands-king", "wands-knight", "wands-nine", "wands-page", "wands-queen", "wands-seven", "wands-six", "wands-ten", "wands-three", "wands-two", "wheel", "world"]);
let artStyle=(()=>{try{return localStorage.getItem("tarot_art_style")==="luna"?"luna":"gpt"}catch{return "gpt"}})();
function cardImgSrc(c){if(artStyle==="luna"&&window.CARD_DATA_LUNA&&CARD_DATA_LUNA[c.id])return CARD_DATA_LUNA[c.id];return window.CARD_DATA?CARD_DATA[c.id]:null}
function cardArt(c,cls=""){
 const src=cardImgSrc(c);if(src)return `<img class="card-svg ${cls}" src="${src}" alt="${esc(c.name)}のイラスト" loading="lazy">`;
 if(CARD_IMAGES.has(c.id))return `<img class="card-svg ${cls}" src="cards/${c.id}.webp" alt="${esc(c.name)}のイラスト" loading="lazy">`;
 const h=hashCode(c.id);
 const hues={"ワンド":18,"カップ":205,"ソード":255,"ペンタクル":42};
 const hue=c.arcana==="大アルカナ"?(h%360):hues[c.suit];
 const gid="g"+h;
 let stars="";let seed=h;
 for(let i=0;i<14;i++){seed=(seed*1103515245+12345)>>>0;const x=8+seed%84;seed=(seed*1103515245+12345)>>>0;const y=8+seed%134;stars+=`<circle cx="${x}" cy="${y}" r="${(seed%10)/8+.5}" fill="#ead5a3" opacity=".55"/>`;}
 let center="";
 if(c.arcana==="大アルカナ"){
  center=`<circle cx="50" cy="68" r="30" fill="none" stroke="#c9a86a" stroke-width="1.2" opacity=".8"/><circle cx="50" cy="68" r="24" fill="none" stroke="#c9a86a" stroke-width=".7" opacity=".5"/>`+
   Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<line x1="${50+Math.cos(a)*32}" y1="${68+Math.sin(a)*32}" x2="${50+Math.cos(a)*37}" y2="${68+Math.sin(a)*37}" stroke="#c9a86a" stroke-width="1" opacity=".6"/>`;}).join("")+
   `<text x="50" y="82" text-anchor="middle" font-size="40" fill="#f0dfae">${c.glyph}</text>`;
 }else{
  const rankNum=parseInt(c.num,10);
  const color=`hsl(${hue} 65% 72%)`;
  if(rankNum<=10){
   const cols=rankNum<=3?1:(rankNum<=6?2:3);
   const rows=Math.ceil(rankNum/cols);
   let pips="";
   for(let i=0;i<rankNum;i++){
    const col=i%cols,row=Math.floor(i/cols);
    const x=50+(col-(cols-1)/2)*26;
    const y=68+(row-(rows-1)/2)*30;
    pips+=suitSymbol(c.suit,x,y,rankNum>6?.72:.95,color);
   }
   center=pips;
  }else{
   const crown=c.rank==="キング"||c.rank==="クイーン"
    ?`<path d="M34 34 L40 22 L50 32 L60 22 L66 34 L64 40 L36 40 Z" fill="#c9a86a"/>`
    :c.rank==="ナイト"?`<path d="M30 96 L50 84 L70 96 L66 104 L34 104 Z" fill="#c9a86a" opacity=".8"/>`
    :`<circle cx="50" cy="32" r="7" fill="none" stroke="#c9a86a" stroke-width="1.6"/>`;
   center=crown+suitSymbol(c.suit,50,72,1.7,color);
  }
 }
 return `<svg class="card-svg ${cls}" viewBox="0 0 100 150" role="img" aria-label="${esc(c.name)}のイラスト"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue} 38% 24%)"/><stop offset=".55" stop-color="#1c1925"/><stop offset="1" stop-color="hsl(${hue} 42% 30%)"/></linearGradient></defs><rect width="100" height="150" rx="8" fill="url(#${gid})"/>${stars}<rect x="5" y="5" width="90" height="140" rx="6" fill="none" stroke="#a18a69" stroke-width="1.4"/><rect x="9" y="9" width="82" height="132" rx="4" fill="none" stroke="#967a55" stroke-width=".7" opacity=".7"/>${center}<text x="50" y="24" text-anchor="middle" font-family="Georgia,serif" font-size="11" letter-spacing="2" fill="#ead5a3">${esc(c.num)}</text><text x="50" y="138" text-anchor="middle" font-family="Georgia,serif" font-size="9.5" fill="#ead5a3">${esc(c.name)}</text></svg>`;
}

const SPREAD_TEMPLATES=[
 {id:"one",name:"ワンオラクル（1枚）",positions:["助言"]},
 {id:"three",name:"過去・現在・未来（3枚）",positions:["過去","現在","未来"]},
 {id:"problem",name:"問題・原因・助言（3枚）",positions:["問題","原因","助言"]},
 {id:"relationship",name:"関係性（5枚）",positions:["自分","相手","関係性の現状","課題","助言"]},
 {id:"choice",name:"選択肢A/B比較（6枚）",positions:["現状","選択肢Aの流れ","選択肢Aの結果","選択肢Bの流れ","選択肢Bの結果","助言"]},
 {id:"celtic",name:"ケルト十字（10枚）",positions:["現状","障害・交差するもの","顕在意識・目標","潜在意識・基盤","過去","近未来","自分の姿勢","周囲の影響","希望と恐れ","最終結果"]}
];

function emptyState(){return {version:2,readings:[],personal:{},comparisonNotes:{},sampleDataInstalled:true}}


const DB_NAME="tarot_archive_db",DB_VERSION=1,DB_STORE="archive";
const VAULT_FORMAT=3,VAULT_KDF_ITERATIONS=600000;
const ARGON2_PARAMS={memoryKiB:65536,iterations:3,parallelism:1,hashLength:32};
let dbHandle=null,storageMode="初期化中",saveChain=Promise.resolve(),saveError="";
let lastSaveFailed=false,exitBusy=false,exitOperations=0;
let storageBlocked=false,pendingSaves=0,lastSaveTimestamp=0,plaintextResidueWarning=false;
let vaultEnabled=false,vaultUnlocked=false,vaultMeta=null,vaultKey=null,vaultEncryptedRecord=null;
let recoveryPendingCode=null,autoLockTimer=null,lastVaultActivity=Date.now();
const AUTO_LOCK_MS=5*60*1000;
const textEncoder=new TextEncoder(),textDecoder=new TextDecoder();

function normalizeState(input){
 const s=input&&typeof input==="object"?input:{};
 const readings=Array.isArray(s.readings)?s.readings:[];
 return {
  version:2,
  readings:readings.filter(r=>r&&typeof r==="object"&&typeof r.id==="string").map(r=>({
   id:r.id,date:String(r.date||""),question:String(r.question||""),theme:String(r.theme||""),
   spread:String(r.spread||""),deck:String(r.deck||""),summary:String(r.summary||""),
   notes:String(r.notes||""),source:String(r.source||""),
   cards:Array.isArray(r.cards)?r.cards.filter(c=>c&&typeof c==="object").map((c,i)=>({
    id:String(c.id||"fool"),position:String(c.position||""),
    orientation:["upright","reversed","unknown"].includes(c.orientation)?c.orientation:"unknown",
    type:["position","jumper","bottom","additional"].includes(c.type)?c.type:"position",
    interpretation:String(c.interpretation||""),reason:String(c.reason||""),
    order:Number.isFinite(Number(c.order))&&Number(c.order)>0?Number(c.order):i+1
   })):[]
  })),
  personal:s.personal&&typeof s.personal==="object"&&!Array.isArray(s.personal)?s.personal:{},
  comparisonNotes:s.comparisonNotes&&typeof s.comparisonNotes==="object"&&!Array.isArray(s.comparisonNotes)?s.comparisonNotes:{},
  sampleDataInstalled:s.sampleDataInstalled!==false
 };
}
function cryptoAvailable(){
 return !!(window.isSecureContext&&window.crypto&&window.crypto.subtle&&window.crypto.getRandomValues);
}
function randomBytes(length){
 const bytes=new Uint8Array(length);
 crypto.getRandomValues(bytes);
 return bytes;
}
function toBase64(bytes){
 let binary="";
 for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));
 return btoa(binary);
}
function fromBase64(value){
 const binary=atob(value);
 const out=new Uint8Array(binary.length);
 for(let i=0;i<binary.length;i++)out[i]=binary.charCodeAt(i);
 return out;
}
function toHex(bytes){return Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("").toUpperCase();}
function fromHex(value){
 const compact=String(value||"").replace(/[\s-]/g,"");
 if(!/^[0-9a-fA-F]{64}$/.test(compact))throw new Error("Recovery Keyは64桁の16進数で入力してください。");
 const out=new Uint8Array(32);
 for(let i=0;i<32;i++)out[i]=parseInt(compact.slice(i*2,i*2+2),16);
 return out;
}
function formatRecoveryKey(bytes){
 const hex=toHex(bytes);
 return hex.match(/.{1,8}/g).join("-");
}
function vaultAAD(label,vaultId,metadataUpdatedAt){
 return textEncoder.encode(`TAROT-ARCHIVE|VAULT-${VAULT_FORMAT}|${vaultId}|${label}|${metadataUpdatedAt}`);
}
function isValidKdf(kdf){
 try{
  if(!kdf||typeof kdf.salt!=="string"||fromBase64(kdf.salt).length!==16)return false;
  if(kdf.name==="PBKDF2")return kdf.hash==="SHA-256"&&kdf.iterations===VAULT_KDF_ITERATIONS;
  if(kdf.name==="Argon2id")return kdf.version===19&&
   Number.isInteger(kdf.memoryKiB)&&kdf.memoryKiB>=12288&&kdf.memoryKiB<=262144&&
   Number.isInteger(kdf.iterations)&&kdf.iterations>=1&&kdf.iterations<=10&&
   kdf.parallelism===1&&kdf.hashLength===32;
  return false;
 }catch(e){return false;}
}
function argon2KdfDescriptor(salt){
 return {name:"Argon2id",version:19,memoryKiB:ARGON2_PARAMS.memoryKiB,
  iterations:ARGON2_PARAMS.iterations,parallelism:ARGON2_PARAMS.parallelism,
  hashLength:ARGON2_PARAMS.hashLength,salt:toBase64(salt)};
}
function isValidVaultMeta(meta){
 try{
  return !!(meta&&meta.key==="vault-meta"&&meta.formatVersion===VAULT_FORMAT&&
   typeof meta.vaultId==="string"&&/^[0-9A-F]{32}$/.test(meta.vaultId)&&
   Number.isSafeInteger(Number(meta.metadataUpdatedAt))&&Number(meta.metadataUpdatedAt)>0&&
   Number.isSafeInteger(Number(meta.passwordWrapRevision))&&Number(meta.passwordWrapRevision)>0&&
   Number.isSafeInteger(Number(meta.recoveryWrapRevision))&&Number(meta.recoveryWrapRevision)>0&&
   isValidKdf(meta.kdf)&&
   meta.passwordWrap&&typeof meta.passwordWrap.iv==="string"&&fromBase64(meta.passwordWrap.iv).length===12&&
   typeof meta.passwordWrap.ciphertext==="string"&&fromBase64(meta.passwordWrap.ciphertext).length===48&&
   meta.recoveryWrap&&typeof meta.recoveryWrap.iv==="string"&&fromBase64(meta.recoveryWrap.iv).length===12&&
   typeof meta.recoveryWrap.ciphertext==="string"&&fromBase64(meta.recoveryWrap.ciphertext).length===48);
 }catch(e){return false;}
}
function isValidEncryptedRecord(record,meta){
 try{
  return !!(record&&record.key==="primary"&&record.encrypted===true&&
   record.formatVersion===VAULT_FORMAT&&record.vaultId===meta.vaultId&&
   Number.isSafeInteger(Number(record.updatedAt))&&Number(record.updatedAt)>0&&
   typeof record.iv==="string"&&fromBase64(record.iv).length===12&&
   typeof record.ciphertext==="string"&&fromBase64(record.ciphertext).length>=16);
 }catch(e){return false;}
}
async function derivePbkdf2WrappingKey(password,salt,iterations=VAULT_KDF_ITERATIONS){
 if(!cryptoAvailable())throw new Error("安全な暗号化APIを利用できません。HTTPSまたはlocalhostで開いてください。");
 if(!Number.isInteger(iterations)||iterations<VAULT_KDF_ITERATIONS||iterations>1200000)throw new Error("鍵導出設定が不正です。");
 const bytes=textEncoder.encode(password);
 if(bytes.length>256)throw new Error("パスワードはUTF-8で256バイト以内にしてください。");
 try{
  const material=await crypto.subtle.importKey("raw",bytes,"PBKDF2",false,["deriveKey"]);
  return await crypto.subtle.deriveKey(
   {name:"PBKDF2",salt,iterations,hash:"SHA-256"},
   material,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]
  );
 }finally{bytes.fill(0);}
}
async function derivePasswordWrappingKey(password,kdf){
 if(!cryptoAvailable())throw new Error("安全な暗号化APIを利用できません。HTTPSまたはlocalhostで開いてください。");
 if(!isValidKdf(kdf))throw new Error("鍵導出設定が不正です。");
 const salt=fromBase64(kdf.salt);
 if(kdf.name==="PBKDF2")return derivePbkdf2WrappingKey(password,salt,kdf.iterations);
 const bytes=textEncoder.encode(password);
 if(bytes.length>256)throw new Error("パスワードはUTF-8で256バイト以内にしてください。");
 if(!window.hashwasm||typeof window.hashwasm.argon2id!=="function")
  throw new Error("Argon2idライブラリを読み込めませんでした。アプリを再読み込みしてください。");
 let raw=null;
 try{
  raw=await window.hashwasm.argon2id({password,salt,parallelism:kdf.parallelism,
   iterations:kdf.iterations,memorySize:kdf.memoryKiB,hashLength:kdf.hashLength,outputType:"binary"});
  return await importAesKey(raw,false);
 }finally{bytes.fill(0);if(raw)raw.fill(0);}
}
async function migratePasswordKdfIfLegacy(password,rawDek){
 if(!vaultMeta||vaultMeta.kdf.name!=="PBKDF2")return false;
 try{
  const salt=randomBytes(16),kdf=argon2KdfDescriptor(salt);
  const kek=await derivePasswordWrappingKey(password,kdf);
  const metadataUpdatedAt=nextSaveTimestamp();
  const newWrap=await wrapDataKey(rawDek,kek,"PASSWORD",vaultMeta.vaultId,metadataUpdatedAt);
  const newMeta={...vaultMeta,metadataUpdatedAt,passwordWrapRevision:metadataUpdatedAt,kdf,passwordWrap:newWrap};
  await persistVaultMetadata(newMeta);
  return true;
 }catch(err){
  console.warn("Argon2id migration deferred; keeping legacy KDF metadata.",err);
  return false;
 }
}
async function importAesKey(raw,extractable=false){
 return crypto.subtle.importKey("raw",raw,{name:"AES-GCM"},extractable,["encrypt","decrypt"]);
}
async function encryptBytes(key,bytes,aad){
 const iv=randomBytes(12);
 const ciphertext=await crypto.subtle.encrypt(
  {name:"AES-GCM",iv,additionalData:aad,tagLength:128},key,bytes
 );
 return {iv:toBase64(iv),ciphertext:toBase64(new Uint8Array(ciphertext))};
}
async function decryptBytes(key,packet,aad){
 const plaintext=await crypto.subtle.decrypt(
  {name:"AES-GCM",iv:fromBase64(packet.iv),additionalData:aad,tagLength:128},
  key,fromBase64(packet.ciphertext)
 );
 return new Uint8Array(plaintext);
}
async function wrapDataKey(rawDek,wrappingKey,label,vaultId,metadataUpdatedAt){
 return encryptBytes(wrappingKey,rawDek,vaultAAD("WRAP-"+label,vaultId,metadataUpdatedAt));
}
async function unwrapDataKey(packet,wrappingKey,label,vaultId,metadataUpdatedAt){
 return decryptBytes(wrappingKey,packet,vaultAAD("WRAP-"+label,vaultId,metadataUpdatedAt));
}
async function encryptStateSnapshot(snapshot,updatedAt){
 if(!vaultKey||!vaultMeta)throw new Error("ボルトがロックされています。");
 const aad=textEncoder.encode(`TAROT-ARCHIVE|DATA-${VAULT_FORMAT}|${vaultMeta.vaultId}|${updatedAt}`);
 const packet=await encryptBytes(vaultKey,textEncoder.encode(snapshot),aad);
 return {key:"primary",encrypted:true,formatVersion:VAULT_FORMAT,vaultId:vaultMeta.vaultId,
  updatedAt,iv:packet.iv,ciphertext:packet.ciphertext};
}
async function decryptStateRecord(record,key,meta){
 if(!isValidEncryptedRecord(record,meta))throw new Error("暗号化データの形式が不正です。");
 const aad=textEncoder.encode(`TAROT-ARCHIVE|DATA-${VAULT_FORMAT}|${meta.vaultId}|${record.updatedAt}`);
 const plain=await decryptBytes(key,record,aad);
 return normalizeState(JSON.parse(textDecoder.decode(plain)));
}
function validatePassword(password,confirmation){
 const bytes=textEncoder.encode(password||"");
 if([...String(password||"")].length<12)throw new Error("パスワードは12文字以上にしてください。");
 if(bytes.length>256)throw new Error("パスワードはUTF-8で256バイト以内にしてください。");
 if(password!==confirmation)throw new Error("確認用パスワードが一致しません。");
}
function readLocalFallback(){
 try{
  const raw=localStorage.getItem(STORAGE_KEY);
  if(!raw)return null;
  const parsed=JSON.parse(raw);
  if(parsed&&parsed.__tarotArchiveEncryptedFallback===true&&
     isValidVaultMeta(parsed.meta)&&isValidEncryptedRecord(parsed.record,parsed.meta)){
   return {source:"encrypted-fallback",meta:parsed.meta,record:parsed.record,
    updatedAt:Number(parsed.updatedAt)||Number(parsed.record.updatedAt)||0};
  }
  if(parsed&&parsed.__tarotArchiveFallback===true&&parsed.state&&Array.isArray(parsed.state.readings)){
   return {state:normalizeState(parsed.state),updatedAt:Number(parsed.updatedAt)||0,source:"fallback"};
  }
  if(parsed&&Array.isArray(parsed.readings))return {state:normalizeState(parsed),updatedAt:0,source:"legacy"};
 }catch(e){console.warn("Local recovery data could not be read",e);}
 return null;
}
function cleanupLegacyLocalCopy(expectedCopy){
 if(!expectedCopy)return true;
 const couldContainPlaintext=expectedCopy.source!=="encrypted-fallback";
 try{
  localStorage.removeItem(STORAGE_KEY);
  const remaining=readLocalFallback();
  plaintextResidueWarning=!!(couldContainPlaintext&&remaining&&remaining.source!=="encrypted-fallback");
  return !plaintextResidueWarning;
 }catch(err){
  plaintextResidueWarning=couldContainPlaintext;
  return false;
 }
}
function writeLocalFallback(snapshot,updatedAt){
 localStorage.setItem(STORAGE_KEY,JSON.stringify({__tarotArchiveFallback:true,formatVersion:2,updatedAt,state:JSON.parse(snapshot)}));
}
function writeEncryptedFallback(record){
 localStorage.setItem(STORAGE_KEY,JSON.stringify({
  __tarotArchiveEncryptedFallback:true,formatVersion:VAULT_FORMAT,
  updatedAt:Math.max(Number(record.updatedAt)||0,Number(vaultMeta.metadataUpdatedAt)||0),meta:vaultMeta,record
 }));
}
function nextSaveTimestamp(){
 lastSaveTimestamp=Math.max(Date.now(),lastSaveTimestamp+1);
 return lastSaveTimestamp;
}
function openArchiveDB(){
 return new Promise((resolve,reject)=>{
  if(!window.indexedDB){reject(new Error("IndexedDB非対応"));return;}
  const request=indexedDB.open(DB_NAME,DB_VERSION);
  request.onupgradeneeded=()=>{
   const db=request.result;
   if(!db.objectStoreNames.contains(DB_STORE))db.createObjectStore(DB_STORE,{keyPath:"key"});
  };
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error||new Error("IndexedDBを開けません"));
  request.onblocked=()=>reject(new Error("別のタブがデータベース更新を妨げています"));
 });
}
function dbRead(key){
 return new Promise((resolve,reject)=>{
  const tx=dbHandle.transaction(DB_STORE,"readonly"),request=tx.objectStore(DB_STORE).get(key);
  request.onsuccess=()=>resolve(request.result||null);
  request.onerror=()=>reject(request.error||new Error("IndexedDB読み込み失敗"));
  tx.onabort=()=>reject(tx.error||new Error("IndexedDB読み込みが中断されました"));
 });
}
function dbWrite(record){
 return new Promise((resolve,reject)=>{
  const tx=dbHandle.transaction(DB_STORE,"readwrite");
  tx.objectStore(DB_STORE).put(record);
  tx.oncomplete=()=>resolve();
  tx.onerror=()=>reject(tx.error||new Error("IndexedDB保存失敗"));
  tx.onabort=()=>reject(tx.error||new Error("IndexedDB保存中断"));
 });
}
function dbWriteMany(records){
 return new Promise((resolve,reject)=>{
  const tx=dbHandle.transaction(DB_STORE,"readwrite"),store=tx.objectStore(DB_STORE);
  records.forEach(record=>store.put(record));
  tx.oncomplete=()=>resolve();
  tx.onerror=()=>reject(tx.error||new Error("IndexedDB保存失敗"));
  tx.onabort=()=>reject(tx.error||new Error("IndexedDB保存中断"));
 });
}
function updateSaveIndicator(message){
 const el=document.getElementById("save-indicator");if(el)el.textContent=message;
}
function saveState(){
 const snapshot=JSON.stringify(normalizeState(state));
 const updatedAt=nextSaveTimestamp();
 pendingSaves++;updateSaveIndicator("保存中…");
 const task=saveChain.then(async()=>{
  if(vaultEnabled){
   if(!vaultUnlocked||!vaultKey)throw new Error("Vault is locked.");
   const encryptedRecord=await encryptStateSnapshot(snapshot,updatedAt);
   try{
    if(!dbHandle)throw new Error("IndexedDB unavailable");
    await dbWrite(encryptedRecord);
    vaultEncryptedRecord=encryptedRecord;
    try{localStorage.removeItem(STORAGE_KEY);}catch(e){}
    saveError="";
    return "indexeddb-encrypted";
   }catch(err){
    console.warn("Encrypted IndexedDB write failed; switching to encrypted fallback.",err);
    vaultEncryptedRecord=encryptedRecord;
    writeEncryptedFallback(encryptedRecord);
    try{dbHandle?.close();}catch(e){}
    dbHandle=null;
    storageMode="暗号化ボルト（暗号化予備保存）";
    saveError="IndexedDB保存に失敗したため、暗号化予備保存へ切り替えました。";
    return "encrypted-fallback";
   }
  }

  if(dbHandle){
   try{
    await dbWrite({key:"primary",updatedAt,state:JSON.parse(snapshot)});
    saveError="";return "indexeddb";
   }catch(err){
    console.warn("IndexedDB write failed; switching to recovery storage.",err);
    try{dbHandle.close();}catch(e){}dbHandle=null;
    storageMode="localStorage（予備保存）";
    writeLocalFallback(snapshot,updatedAt);
    saveError="IndexedDB保存に失敗したため予備保存へ切り替えました。JSONバックアップを取得してください。";
    return "fallback";
   }
  }
  writeLocalFallback(snapshot,updatedAt);
  if(!storageMode.includes("localStorage"))storageMode="localStorage（互換モード）";
  return "fallback";
 });
 const settled=task.then(result=>{lastSaveFailed=false;return result;},err=>{lastSaveFailed=true;throw err;}).finally(()=>{
  pendingSaves=Math.max(0,pendingSaves-1);
  if(pendingSaves===0)updateSaveIndicator(lastSaveFailed||saveError?"保存要確認":vaultEnabled?"暗号化保存済み":dbHandle?"保存済み":"予備保存済み");
 });
 saveChain=settled.catch(()=>{});
 return settled;
}
function persistWithMessage(message){
 return saveState().then(mode=>{
  const suffix=mode.includes("fallback")?"（暗号化予備保存）":"";
  toast(message+suffix);return mode;
 }).catch(err=>{
  console.error("Archive save failed",err);toast("保存に失敗しました。バックアップと保存領域を確認してください。");return "error";
 });
}

async function initializeStorage(){
 const localCopy=readLocalFallback();
 try{
  dbHandle=await openArchiveDB();
  dbHandle.onversionchange=()=>{try{dbHandle.close();}catch(e){}dbHandle=null;saveError="データベース更新中です。";};
  let dbMeta=await dbRead("vault-meta");
  const saved=await dbRead("primary");

  if(dbMeta){
   if(!isValidVaultMeta(dbMeta))throw new Error("暗号化ボルトのメタデータが不正です。");
   vaultEnabled=true;vaultMeta=dbMeta;vaultUnlocked=false;vaultKey=null;
   let record=saved&&saved.encrypted?saved:null;
   const dbRevision=Math.max(Number(record?.updatedAt)||0,Number(dbMeta.metadataUpdatedAt)||0);
   if(localCopy&&localCopy.source==="encrypted-fallback"&&localCopy.meta.vaultId===dbMeta.vaultId&&
      localCopy.updatedAt>dbRevision){
    dbMeta=localCopy.meta;record=localCopy.record;
    await dbWriteMany([dbMeta,record]);
    cleanupLegacyLocalCopy(localCopy);
    storageMode="暗号化ボルト（鍵設定・予備データから復旧）";
   }else {
    storageMode="暗号化ボルト（ロック中）";
    if(localCopy)cleanupLegacyLocalCopy(localCopy);
   }
   if(!record||!isValidEncryptedRecord(record,dbMeta)){
    storageBlocked=true;saveError="暗号化ボルトのデータ本体が見つかりません。暗号化バックアップから復元してください。";
    return;
   }
   vaultMeta=dbMeta;vaultEncryptedRecord=record;
   lastSaveTimestamp=Math.max(lastSaveTimestamp,Number(record.updatedAt)||0,Number(dbMeta.metadataUpdatedAt)||0);
   state=emptyState();return;
  }

  if(localCopy&&localCopy.source==="encrypted-fallback"){
   vaultEnabled=true;vaultMeta=localCopy.meta;vaultEncryptedRecord=localCopy.record;vaultUnlocked=false;
   await dbWriteMany([vaultMeta,vaultEncryptedRecord]);
   cleanupLegacyLocalCopy(localCopy);
   storageMode="暗号化ボルト（予備データ復旧済み）";
   lastSaveTimestamp=Math.max(lastSaveTimestamp,Number(vaultEncryptedRecord.updatedAt)||0,Number(vaultMeta.metadataUpdatedAt)||0);
   state=emptyState();return;
  }
  if(saved&&saved.encrypted){
   storageBlocked=true;saveError="暗号化データはありますが、ボルト設定がありません。暗号化バックアップから復元してください。";
   return;
  }

  if(saved&&saved.state){
   state=normalizeState(saved.state);
   const dbTimestamp=Number(saved.updatedAt)||0;
   lastSaveTimestamp=Math.max(lastSaveTimestamp,dbTimestamp);
   const localIsNewer=localCopy&&localCopy.source==="fallback"&&localCopy.updatedAt>dbTimestamp;
   if(localIsNewer){
    state=localCopy.state;const updatedAt=nextSaveTimestamp();
    await dbWrite({key:"primary",updatedAt,state});
    try{localStorage.removeItem(STORAGE_KEY);}catch(e){}
    storageMode="IndexedDB（予備保存から復旧）";
   }else{
    if(localCopy)try{localStorage.removeItem(STORAGE_KEY);}catch(e){}
    storageMode="IndexedDB（端末内）";
   }
  }else if(localCopy&&localCopy.source!=="encrypted-fallback"){
   state=localCopy.state;const updatedAt=nextSaveTimestamp();
   await dbWrite({key:"primary",updatedAt,state});
   try{localStorage.removeItem(STORAGE_KEY);}catch(e){}
   storageMode=localCopy.source==="legacy"?"IndexedDB（旧データ移行済み）":"IndexedDB（予備データ復旧済み）";
  }else{
   state=emptyState();const updatedAt=nextSaveTimestamp();
   await dbWrite({key:"primary",updatedAt,state});storageMode="IndexedDB（端末内）";
  }
  saveError="";
 }catch(err){
  console.error("Archive database initialization failed.",err);
  try{dbHandle?.close();}catch(e){}dbHandle=null;
  if(localCopy&&localCopy.source==="encrypted-fallback"){
   vaultEnabled=true;vaultMeta=localCopy.meta;vaultEncryptedRecord=localCopy.record;
   vaultUnlocked=false;state=emptyState();storageMode="暗号化ボルト（退避データ）";
   saveError="IndexedDBに接続できません。暗号化予備データから解除できます。";
  }else if(localCopy&&localCopy.state){
   state=localCopy.state;storageMode="localStorage（退避データ）";
   saveError="IndexedDBに接続できないため、保存済みの退避データを使用しています。";
  }else{
   state=emptyState();storageMode="保存データベースに接続できません";
   saveError="保存データベースを開けません。既存データの誤上書きを防ぐため通常画面を停止しています。";
   storageBlocked=true;
  }
 }
}
let state=emptyState(),view="dashboard",selectedCard="fool",libraryFilter="all",libraryQuery="",readingFilter="",selectedReading=null,editingReading=null,analyticsRange="6",analyticsTheme="all",analyticsType="all",compareFilter="",selectedCompareIds=[];

async function createEncryptedVault(password,confirmation){
 if(vaultEnabled)throw new Error("すでに暗号化ボルトが有効です。");
 if(!cryptoAvailable())throw new Error("HTTPSまたはlocalhostで開く必要があります。");
 if(!dbHandle)throw new Error("暗号化ボルトの初期化にはIndexedDBが必要です。ブラウザの保存設定を確認してください。");
 validatePassword(password,confirmation);
 const legacyCopy=readLocalFallback();

 const vaultId=toHex(randomBytes(16));
 const rawDek=randomBytes(32),recoveryBytes=randomBytes(32);
 try{
  const dataKey=await importAesKey(rawDek,false);
  const salt=randomBytes(16);
  const kdf=argon2KdfDescriptor(salt);
  const passwordWrappingKey=await derivePasswordWrappingKey(password,kdf);
  const recoveryWrappingKey=await importAesKey(recoveryBytes,false);
  const metadataUpdatedAt=nextSaveTimestamp();
  const passwordWrap=await wrapDataKey(rawDek,passwordWrappingKey,"PASSWORD",vaultId,metadataUpdatedAt);
  const recoveryWrap=await wrapDataKey(rawDek,recoveryWrappingKey,"RECOVERY",vaultId,metadataUpdatedAt);
  const oldState=normalizeState(state),updatedAt=nextSaveTimestamp();
  const meta={key:"vault-meta",formatVersion:VAULT_FORMAT,vaultId,createdAt:new Date().toISOString(),metadataUpdatedAt,
   passwordWrapRevision:metadataUpdatedAt,recoveryWrapRevision:metadataUpdatedAt,
   kdf,passwordWrap,recoveryWrap};
  const dataAad=textEncoder.encode(`TAROT-ARCHIVE|DATA-${VAULT_FORMAT}|${vaultId}|${updatedAt}`);
  const encrypted=await encryptBytes(dataKey,textEncoder.encode(JSON.stringify(oldState)),dataAad);
  const record={key:"primary",encrypted:true,formatVersion:VAULT_FORMAT,vaultId,updatedAt,
   iv:encrypted.iv,ciphertext:encrypted.ciphertext};
  await dbWriteMany([meta,record]);

  vaultMeta=meta;vaultKey=dataKey;vaultEnabled=true;vaultUnlocked=true;
  vaultEncryptedRecord=record;state=oldState;lastSaveTimestamp=updatedAt;
  cleanupLegacyLocalCopy(legacyCopy);
  saveError="";storageMode="暗号化ボルト（解除済み）";
  recoveryPendingCode=formatRecoveryKey(recoveryBytes);
  recoveryBytes.fill(0);
  renderRecoveryReveal("初回設定");
 }finally{
  rawDek.fill(0);recoveryBytes.fill(0);
 }
}
async function unwrapVaultDataKeyByPassword(password,meta=vaultMeta){
 if(!isValidVaultMeta(meta))throw new Error("ボルト設定が不正です。");
 const kek=await derivePasswordWrappingKey(password,meta.kdf);
 return unwrapDataKey(meta.passwordWrap,kek,"PASSWORD",meta.vaultId,meta.passwordWrapRevision);
}
async function unwrapVaultDataKeyByRecovery(code,meta=vaultMeta){
 if(!isValidVaultMeta(meta))throw new Error("ボルト設定が不正です。");
 const recoveryBytes=fromHex(code);
 try{
  const recoveryKey=await importAesKey(recoveryBytes,false);
  return await unwrapDataKey(meta.recoveryWrap,recoveryKey,"RECOVERY",meta.vaultId,meta.recoveryWrapRevision);
 }finally{recoveryBytes.fill(0);}
}
async function finishVaultUnlock(rawDek,passwordForMigration=null){
 let key=null;
 try{
  key=await importAesKey(rawDek,false);
  let record=vaultEncryptedRecord;
  if(!record&&dbHandle)record=await dbRead("primary");
  if(!record)throw new Error("暗号化データがありません。");
  const loaded=await decryptStateRecord(record,key,vaultMeta);
  vaultKey=key;vaultEncryptedRecord=record;vaultUnlocked=true;vaultEnabled=true;
  state=loaded;lastSaveTimestamp=Math.max(lastSaveTimestamp,Number(record.updatedAt)||0);
  if(passwordForMigration)await migratePasswordKdfIfLegacy(passwordForMigration,rawDek);
  storageMode="暗号化ボルト（解除済み）";saveError="";
  if(dbHandle){
   try{
    const persisted=await dbRead("primary");
    if(persisted&&Number(persisted.updatedAt)>=Number(record.updatedAt)){
     const local=readLocalFallback();if(local&&local.source==="encrypted-fallback")localStorage.removeItem(STORAGE_KEY);
    }
   }catch(e){console.warn("Could not verify encrypted DB copy; keeping fallback.",e);}
  }
  setVaultHeader(false);restoreSidebar();render();startVaultAutoLock();
 }catch(err){
  vaultKey=null;vaultUnlocked=false;
  throw err;
 }finally{rawDek.fill(0);}
}
async function unlockVaultWithPassword(password){
 if(!vaultEnabled||!vaultMeta)throw new Error("暗号化ボルトが見つかりません。");
 const rawDek=await unwrapVaultDataKeyByPassword(password);
 await finishVaultUnlock(rawDek,password);
}
async function unlockVaultWithRecovery(code){
 if(!vaultEnabled||!vaultMeta)throw new Error("暗号化ボルトが見つかりません。");
 const rawDek=await unwrapVaultDataKeyByRecovery(code);
 await finishVaultUnlock(rawDek);
}
function setVaultHeader(locked){
 const lock=document.getElementById("lock-vault-btn");
 const stateButtons=["csv-btn","export-btn","import-btn"];
 if(lock)lock.hidden=!vaultEnabled||locked;
 stateButtons.forEach(id=>{const el=document.getElementById(id);if(el)el.hidden=!!locked;});
 const conn=document.getElementById("connection-status");
 if(conn&&vaultEnabled)conn.textContent=locked?(vaultUnlocked?"暗号化ボルト · 保管確認中":"暗号化ボルト · ロック中"):"暗号化ボルト · 解除済み";
}
function restoreSidebar(){
 const side=document.querySelector(".sidebar");if(side)side.hidden=false;
 document.querySelectorAll(".nav-btn").forEach(button=>button.disabled=false);
}
function renderVaultLocked(message=""){
 const side=document.querySelector(".sidebar");if(side)side.hidden=true;
 setVaultHeader(true);
 const root=document.getElementById("main");
 root.innerHTML=`<div class="panel vault-lock-wrap">
  <div class="eyebrow">PRIVATE VAULT</div>
  <h2>アーカイブを解除</h2>
  <p class="subtitle">TAROT ARCHIVEの記録は暗号化されています。パスワードまたはRecovery Keyで解除してください。</p>
  ${message?`<div class="vault-alert" id="vault-unlock-error">${esc(message)}</div>`:`<div class="vault-note">データはこの端末内に保存されています。パスワードを忘れた場合はRecovery Keyが必要です。</div>`}
  ${plaintextResidueWarning?'<div class="vault-alert" style="margin-top:10px">旧版の平文データがブラウザ保存領域に残っている可能性があります。解除後に設定画面で確認してください。サイトデータ全消去は暗号化データも削除するため避けてください。</div>':''}
  <div class="vault-unlock-grid">
   <form class="vault-unlock-card" id="vault-unlock-password-form">
    <h3>パスワードで解除</h3>
    <label class="field"><span class="tiny muted">パスワード</span><input type="password" id="vault-unlock-password" autocomplete="current-password" required maxlength="256"></label>
    <button class="btn gold" type="submit">ボルトを解除</button>
   </form>
   <form class="vault-unlock-card" id="vault-unlock-recovery-form">
    <h3>Recovery Keyで復旧</h3>
    <label class="field"><span class="tiny muted">64桁のRecovery Key</span><input type="text" id="vault-unlock-recovery" autocomplete="off" spellcheck="false" placeholder="00000000-00000000-…" required></label>
    <button class="btn" type="submit">Recovery Keyで解除</button>
   </form>
  </div>
  <div class="toolbar" style="margin-top:14px">
   <button class="btn" id="vault-import-backup-btn" type="button">暗号化バックアップを読み込む</button>
  </div>
  <p class="vault-note">誤ったパスワード・Recovery Key、または破損したバックアップでは解除できません。解除処理はこの端末内で行われます。</p>
 </div>`;
 document.getElementById("vault-unlock-password-form").addEventListener("submit",async e=>{
  e.preventDefault();const button=e.currentTarget.querySelector("button");button.disabled=true;button.textContent="解除中…";
  try{await trackExitOperation(()=>unlockVaultWithPassword(document.getElementById("vault-unlock-password").value));}
  catch(err){renderVaultLocked("解除できませんでした。パスワードが違うか、暗号化データが破損しています。");}
  finally{button.disabled=false;}
 });
 document.getElementById("vault-unlock-recovery-form").addEventListener("submit",async e=>{
  e.preventDefault();const button=e.currentTarget.querySelector("button");button.disabled=true;button.textContent="復旧中…";
  try{await trackExitOperation(()=>unlockVaultWithRecovery(document.getElementById("vault-unlock-recovery").value));}
  catch(err){renderVaultLocked("復旧できませんでした。Recovery Keyが違うか、暗号化データが破損しています。");}
  finally{button.disabled=false;}
 });
 document.getElementById("vault-import-backup-btn").addEventListener("click",()=>document.getElementById("import-file").click());
}
function renderRecoveryReveal(contextLabel){
 startVaultAutoLock();
 const side=document.querySelector(".sidebar");if(side)side.hidden=true;
 setVaultHeader(true);
 const root=document.getElementById("main");
 root.innerHTML=`<div class="panel vault-lock-wrap">
  <div class="eyebrow">RECOVERY KEY · ${esc(contextLabel)}</div>
  <h2>Recovery Keyを保管</h2>
  <div class="vault-alert"><strong>このキーは今回だけ表示されます。</strong><br>パスワードとRecovery Keyの両方を失うと、暗号化された記録を復元できません。安全なパスワードマネージャーやオフライン保管先へ保存してください。</div>
  ${plaintextResidueWarning?'<div class="vault-alert" style="margin-top:10px">注意：旧版の平文データをブラウザ保存領域から削除できたか確認できませんでした。実データを使う前に旧データの残存を確認してください。ブラウザのサイトデータをすべて消すと暗号化データも消えるため、先に暗号化バックアップを作成してください。</div>':''}
  <div class="vault-recovery-code" id="vault-recovery-code">${esc(recoveryPendingCode||"")}</div>
  <div class="toolbar" style="margin-top:12px">
   <button class="btn" id="vault-copy-recovery" type="button">Recovery Keyをコピー</button>
   <button class="btn" id="vault-download-recovery" type="button">テキストで保存</button>
  </div>
  <label class="field" style="margin-top:15px;display:flex;flex-direction:row;align-items:center;gap:9px">
   <input type="checkbox" id="vault-recovery-saved" style="width:auto;min-height:auto">
   <span class="tiny">Recovery Keyを安全な場所へ保管した</span>
  </label>
  <button class="btn gold" id="vault-recovery-continue" type="button" disabled>保管を確認して続行</button>
 </div>`;
 document.getElementById("vault-copy-recovery").addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(recoveryPendingCode);toast("Recovery Keyをコピーしました");}
  catch(e){const el=document.getElementById("vault-recovery-code"),range=document.createRange();range.selectNodeContents(el);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);toast("キーを選択しました。コピーしてください");}
 });
 document.getElementById("vault-download-recovery").addEventListener("click",()=>{
  downloadBlob(new Blob([`TAROT ARCHIVE Recovery Key\n${recoveryPendingCode}\n`],{type:"text/plain;charset=utf-8"}),
   `tarot-archive-recovery-key-${new Date().toISOString().slice(0,10)}.txt`);
 });
 document.getElementById("vault-recovery-saved").addEventListener("change",e=>{
  document.getElementById("vault-recovery-continue").disabled=!e.target.checked;
 });
 document.getElementById("vault-recovery-continue").addEventListener("click",async()=>{
  if(!document.getElementById("vault-recovery-saved").checked||!vaultKey||!vaultEncryptedRecord)return;
  const button=document.getElementById("vault-recovery-continue");button.disabled=true;button.textContent="復元中…";
  try{
   state=await decryptStateRecord(vaultEncryptedRecord,vaultKey,vaultMeta);
   recoveryPendingCode=null;restoreSidebar();setVaultHeader(false);setView("about");startVaultAutoLock();
  }catch(err){button.disabled=false;button.textContent="保管を確認して続行";toast("記録データを復号できませんでした。バックアップから復元してください。");}
 });
}
async function lockVault(automatic=false){
 if(exitOperations>0){if(automatic&&vaultUnlocked){clearTimeout(autoLockTimer);autoLockTimer=setTimeout(()=>lockVault(true),AUTO_LOCK_MS);}else toast("処理中です。完了後にロックしてください。");return;}
 return trackExitOperation(()=>performVaultLock(automatic));
}
async function performVaultLock(automatic=false){
 if(!vaultEnabled||!vaultUnlocked)return;
 const hasOpenEditor=!!document.getElementById("reading-form");
 if(hasOpenEditor){
  if(automatic){
   toast("未保存の編集があるため自動ロックを保留しました。保存またはキャンセルしてください。");
   clearTimeout(autoLockTimer);autoLockTimer=setTimeout(()=>lockVault(true),AUTO_LOCK_MS);return;
  }
  if(!confirm("編集中のリーディングはまだ保存されていません。編集内容を破棄してロックしますか？"))return;
 }
 try{
  const result=await saveState();
  if(result==="error")throw new Error("保存に失敗しました");
  await saveChain;
 }catch(e){toast("保存を確認できないためロックを保留しました");return;}
 vaultKey=null;vaultUnlocked=false;state=emptyState();recoveryPendingCode=null;editingReading=null;selectedReading=null;
 if(dbHandle)vaultEncryptedRecord=null;
 selectedCompareIds=[];readingFilter="";compareFilter="";libraryQuery="";clearTimeout(autoLockTimer);
 storageMode="暗号化ボルト（ロック中）";renderVaultLocked();
}
function startVaultAutoLock(){
 clearTimeout(autoLockTimer);lastVaultActivity=Date.now();
 autoLockTimer=setTimeout(()=>lockVault(true),AUTO_LOCK_MS);
}
function noteVaultActivity(){
 if(exitBusy||!vaultEnabled||!vaultUnlocked)return;
 lastVaultActivity=Date.now();clearTimeout(autoLockTimer);
 autoLockTimer=setTimeout(()=>lockVault(true),AUTO_LOCK_MS);
}
function showVaultMessage(message){toast(message);}
async function createVaultFromForm(){
 const password=document.getElementById("vault-new-password")?.value||"";
 const confirmation=document.getElementById("vault-confirm-password")?.value||"";
 const button=document.querySelector("#vault-setup-form button[type=submit]");
 if(button){button.disabled=true;button.textContent="暗号化中…";}
 try{await createEncryptedVault(password,confirmation);}
 catch(err){showVaultMessage(err.message||"暗号化ボルトを作成できませんでした");}
 finally{if(button){button.disabled=false;button.textContent="暗号化ボルトを作成";}}
}
async function getRawDekForRewrap(currentPassword){
 return unwrapVaultDataKeyByPassword(currentPassword);
}
async function persistVaultMetadata(newMeta){
 if(!Number.isSafeInteger(Number(newMeta.metadataUpdatedAt))||Number(newMeta.metadataUpdatedAt)<=Number(vaultMeta?.metadataUpdatedAt||0))
  throw new Error("鍵設定の更新番号が不正です。");
 if(dbHandle){
  try{await dbWrite(newMeta);vaultMeta=newMeta;return "indexeddb";}
  catch(err){
   console.warn("Vault metadata write failed; switching to encrypted fallback.",err);
   try{dbHandle.close();}catch(e){}dbHandle=null;
  }
 }
 const local=readLocalFallback();
 const record=vaultEncryptedRecord||(local&&local.source==="encrypted-fallback"?local.record:null);
 if(!record||record.vaultId!==newMeta.vaultId)throw new Error("暗号化保存領域へ設定を保存できません。");
 localStorage.setItem(STORAGE_KEY,JSON.stringify({__tarotArchiveEncryptedFallback:true,formatVersion:VAULT_FORMAT,
  updatedAt:Math.max(Number(record.updatedAt)||0,Number(newMeta.metadataUpdatedAt)||0),meta:newMeta,record}));
 vaultMeta=newMeta;vaultEncryptedRecord=record;storageMode="暗号化ボルト（暗号化予備保存）";
 return "encrypted-fallback";
}
async function changeVaultPasswordFromForm(){
 const current=document.getElementById("vault-current-password")?.value||"";
 const next=document.getElementById("vault-next-password")?.value||"";
 const confirmation=document.getElementById("vault-confirm-next-password")?.value||"";
 const button=document.querySelector("#vault-password-change-form button[type=submit]");
 if(button){button.disabled=true;button.textContent="変更中…";}
 let rawDek=null;
 try{
  validatePassword(next,confirmation);
  rawDek=await getRawDekForRewrap(current);
  const salt=randomBytes(16),kdf=argon2KdfDescriptor(salt),kek=await derivePasswordWrappingKey(next,kdf);
  const metadataUpdatedAt=nextSaveTimestamp();
  const newWrap=await wrapDataKey(rawDek,kek,"PASSWORD",vaultMeta.vaultId,metadataUpdatedAt);
  const newMeta={...vaultMeta,metadataUpdatedAt,passwordWrapRevision:metadataUpdatedAt,
   kdf,passwordWrap:newWrap};
  await persistVaultMetadata(newMeta);
  toast("パスワードを変更しました");
  document.getElementById("vault-password-change-form").reset();
 }catch(err){toast(err.message||"パスワードを変更できませんでした。現在のパスワードを確認してください。");}
 finally{
  rawDek?.fill(0);
  ["vault-current-password","vault-next-password","vault-confirm-next-password"].forEach(id=>{const input=document.getElementById(id);if(input)input.value="";});
  if(button){button.disabled=false;button.textContent="パスワードを変更";}
 }
}
async function rotateRecoveryKey(current){
 if(!vaultEnabled||!vaultUnlocked)return;
 if(!current){toast("現在のパスワードを入力してください");return;}
 const button=document.querySelector("#vault-recovery-change-form button[type=submit]");
 if(button){button.disabled=true;button.textContent="再発行中…";}
 let rawDek=null,recoveryBytes=randomBytes(32);
 try{
  const saved=await saveState();
  if(saved==="error")throw new Error("最新データを保存できませんでした");
  rawDek=await getRawDekForRewrap(current);
  const recoveryKey=await importAesKey(recoveryBytes,false);
  const metadataUpdatedAt=nextSaveTimestamp();
  const newWrap=await wrapDataKey(rawDek,recoveryKey,"RECOVERY",vaultMeta.vaultId,metadataUpdatedAt);
  const newMeta={...vaultMeta,metadataUpdatedAt,recoveryWrapRevision:metadataUpdatedAt,recoveryWrap:newWrap};
  await persistVaultMetadata(newMeta);
  recoveryPendingCode=formatRecoveryKey(recoveryBytes);
  renderRecoveryReveal("再発行");
  document.getElementById("vault-recovery-change-form")?.reset();
 }catch(err){toast("Recovery Keyを再発行できませんでした。パスワードを確認してください。");}
 finally{rawDek?.fill(0);recoveryBytes.fill(0);if(button){button.disabled=false;button.textContent="Recovery Keyを再発行";}}
}
async function exportEncryptedVaultBackup(){
 if(!vaultEnabled||!vaultUnlocked||!vaultMeta)throw new Error("ボルトを解除してください。");
 const saved=await saveState();
 if(saved==="error"||!vaultEncryptedRecord)throw new Error("最新データを保存できませんでした。");
 const payload={app:"TAROT ARCHIVE",format:"tarot-archive-encrypted-vault",formatVersion:VAULT_FORMAT,
  exportedAt:new Date().toISOString(),meta:vaultMeta,record:vaultEncryptedRecord};
 downloadBlob(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}),
  `tarot-archive-encrypted-backup-${new Date().toISOString().slice(0,10)}.tarotvault.json`);
 toast("暗号化バックアップを書き出しました");
}
async function persistImportedVault(meta,record,oldPrimary,oldLocalCopy){
 const wrapped={__tarotArchiveEncryptedFallback:true,formatVersion:VAULT_FORMAT,
  updatedAt:Math.max(Number(record.updatedAt)||0,Number(meta.metadataUpdatedAt)||0),meta,record};
 if(!dbHandle)plaintextResidueWarning=true;
 if(dbHandle){
  try{
   await dbWriteMany([meta,record]);
   cleanupLegacyLocalCopy(oldLocalCopy);
   return "indexeddb";
  }catch(err){
   console.warn("Could not commit imported vault to IndexedDB; using encrypted local fallback.",err);
   try{dbHandle.close();}catch(e){}dbHandle=null;
   if(oldPrimary&&Object.prototype.hasOwnProperty.call(oldPrimary,"state"))plaintextResidueWarning=true;
  }
 }
 localStorage.setItem(STORAGE_KEY,JSON.stringify(wrapped));
 return "encrypted-fallback";
}
async function unlockImportedVault(parsed,method,credential){
 const meta=parsed.meta,record=parsed.record;
 let rawDek=null,key=null;
 const button=document.getElementById(method==="password"?"vault-import-password-submit":"vault-import-recovery-submit");
 if(button){button.disabled=true;button.textContent="検証中…";}
 try{
  rawDek=method==="password"?
   await unwrapVaultDataKeyByPassword(credential,meta):
   await unwrapVaultDataKeyByRecovery(credential,meta);
  key=await importAesKey(rawDek,false);
  // Authenticate and parse the backup before replacing any current data.
  const importedState=await decryptStateRecord(record,key,meta);
  const oldLocalCopy=readLocalFallback();
  let oldPrimary=null;
  if(dbHandle){try{oldPrimary=await dbRead("primary");}catch(e){oldPrimary=null;}}
  const saveMode=await persistImportedVault(meta,record,oldPrimary,oldLocalCopy);
  vaultMeta=meta;vaultEncryptedRecord=record;vaultKey=key;
  vaultEnabled=true;vaultUnlocked=true;state=importedState;
  lastSaveTimestamp=Math.max(lastSaveTimestamp,Number(record.updatedAt)||0);
  storageMode=saveMode==="indexeddb"?"暗号化ボルト（バックアップ復元済み）":"暗号化ボルト（暗号化予備保存）";
  recoveryPendingCode=null;saveError="";
  restoreSidebar();setVaultHeader(false);render();startVaultAutoLock();
  toast(saveMode==="indexeddb"?"バックアップを検証して復元しました":"バックアップを検証し、暗号化予備保存しました");
  if(method==="password")await migratePasswordKdfIfLegacy(credential,rawDek);
  return true;
 }catch(err){
  console.error("Encrypted backup authentication failed.",err);
  if(button){button.disabled=false;button.textContent=method==="password"?"パスワードを検証して復元":"Recovery Keyを検証して復元";}
  const error=document.getElementById("vault-import-error");
  if(error)error.textContent="復元できませんでした。認証情報が違うか、ファイルが破損・改ざんされています。現在の保存データは置き換えていません。";
  return false;
 }finally{
  rawDek?.fill(0);
  const input=document.getElementById(method==="password"?"vault-import-password":"vault-import-recovery");
  if(input)input.value="";
 }
}
function renderEncryptedBackupImportUnlock(parsed){
 const side=document.querySelector(".sidebar");if(side)side.hidden=true;
 setVaultHeader(true);
 const root=document.getElementById("main");
 root.innerHTML=`<div class="panel vault-lock-wrap">
  <div class="eyebrow">ENCRYPTED BACKUP</div>
  <h2>バックアップを検証</h2>
  <p class="subtitle">暗号化バックアップを現在の保存データへ反映する前に、認証情報で復号できることを確認します。認証に失敗した場合、既存データは置き換えません。</p>
  <div class="vault-alert">バックアップを復元すると、この端末の現在のTAROT ARCHIVEデータは置き換えられます。先に別のバックアップを保管してください。</div>
  <div id="vault-import-error" class="vault-alert" style="display:none;margin-top:10px"></div>
  <div class="vault-unlock-grid">
   <form class="vault-unlock-card" id="vault-import-password-form">
    <h3>パスワードで検証</h3>
    <label class="field"><span class="tiny muted">バックアップ作成時のパスワード</span><input id="vault-import-password" type="password" autocomplete="current-password" maxlength="256" required></label>
    <button class="btn gold" id="vault-import-password-submit" type="submit">パスワードを検証して復元</button>
   </form>
   <form class="vault-unlock-card" id="vault-import-recovery-form">
    <h3>Recovery Keyで検証</h3>
    <label class="field"><span class="tiny muted">64桁のRecovery Key</span><input id="vault-import-recovery" type="text" autocomplete="off" spellcheck="false" placeholder="00000000-00000000-…" required></label>
    <button class="btn" id="vault-import-recovery-submit" type="submit">Recovery Keyを検証して復元</button>
   </form>
  </div>
  <div class="toolbar" style="margin-top:15px"><button class="btn" id="vault-import-cancel" type="button">キャンセル</button></div>
 </div>`;
 const error=document.getElementById("vault-import-error");
 const showError=()=>{error.style.display="block";};
 document.getElementById("vault-import-password-form").addEventListener("submit",async e=>{
  e.preventDefault();showError();
  await trackExitOperation(()=>unlockImportedVault(parsed,"password",document.getElementById("vault-import-password").value));
 });
 document.getElementById("vault-import-recovery-form").addEventListener("submit",async e=>{
  e.preventDefault();showError();
  await trackExitOperation(()=>unlockImportedVault(parsed,"recovery",document.getElementById("vault-import-recovery").value));
 });
 document.getElementById("vault-import-cancel").addEventListener("click",()=>{
  if(vaultUnlocked){restoreSidebar();setVaultHeader(false);render();}
  else renderVaultLocked();
 });
}
async function importEncryptedVaultBackup(parsed){
 const meta=parsed.meta,record=parsed.record;
 if(parsed.formatVersion!==VAULT_FORMAT||!isValidVaultMeta(meta)||!isValidEncryptedRecord(record,meta))
  throw new Error("暗号化バックアップの形式が不正です。");
 if(!confirm("この暗号化バックアップを検証します。復号に成功した場合、この端末の現在の記録はバックアップで置き換えられます。続行しますか？"))return;
 renderEncryptedBackupImportUnlock(parsed);
}
function renderVaultSettings(){
 if(!vaultEnabled){
  return `<section class="vault-panel">
   <div class="section-title"><h3>暗号化ボルト</h3><span class="tag">未設定</span></div>
   <p>現在の記録・個人解釈を暗号化し、パスワードとRecovery Keyで保護します。暗号化後はIndexedDBに平文の記録を残さず、バックアップも暗号化形式になります。</p>
   <div class="vault-alert">重要：パスワードとRecovery Keyの両方を失うと復元できません。セットアップ完了時にRecovery Keyを一度だけ表示します。先にJSONバックアップを作成してください。過去に書き出したJSON・CSVファイルは、このボルトを有効にしても自動では暗号化されません。</div>
   <form id="vault-setup-form" class="vault-form">
    <label class="field"><span class="tiny muted">新しいパスワード（12文字以上。長いランダムな語句を推奨）</span><input id="vault-new-password" type="password" autocomplete="new-password" minlength="12" maxlength="256" required></label>
    <label class="field"><span class="tiny muted">パスワード確認</span><input id="vault-confirm-password" type="password" autocomplete="new-password" minlength="12" maxlength="256" required></label>
    <div class="full"><button class="btn gold" type="submit">暗号化ボルトを作成</button></div>
   </form>
   <div class="vault-alert" style="margin-top:10px">鍵導出にはArgon2id（メモリ64MiB・3反復）を使用します。解除には端末性能により数百ミリ秒〜1秒程度かかる場合があります。長くランダムなパスフレーズを使ってください。</div>
   <p class="vault-note">暗号化の有効化は、この端末内のデータを暗号化形式へ移行します。IndexedDBを利用できるHTTPS／localhost環境でのみ実行できます。</p>
  </section>`;
 }
 return `<section class="vault-panel">
  <div class="section-title"><h3>暗号化ボルト</h3><span class="vault-state">● 有効・解除済み</span></div>
  <p>保存データはAES-256-GCMで暗号化されています。パスワードとRecovery Keyは別々にデータ鍵を保護します。鍵導出はArgon2id（メモリ64MiB・3反復）です。旧形式（PBKDF2）のボルトはパスワード解除時に自動で移行します。移行前に書き出した旧バックアップは旧形式のままなので、移行後は暗号化バックアップを再書き出しして旧ファイルを削除してください。ロックすると、画面内の記録データを破棄して再度解除を求めます。</p>
  <div class="toolbar">
   <button class="btn" id="vault-backup-btn" type="button">暗号化バックアップを保存</button>
   <button class="btn gold" id="vault-lock-settings-btn" type="button">今すぐロック</button>
  </div>
  <form id="vault-recovery-change-form" class="vault-form">
   <div class="full"><strong class="tiny">Recovery Keyの再発行</strong></div>
   <label class="field full"><span class="tiny muted">現在のパスワード</span><input id="vault-recovery-current-password" type="password" autocomplete="current-password" required maxlength="256"></label>
   <div class="full"><button class="btn" type="submit">Recovery Keyを再発行</button></div>
  </form>
  <form id="vault-password-change-form" class="vault-form">
   <div class="full"><strong class="tiny">パスワード変更</strong></div>
   <label class="field"><span class="tiny muted">現在のパスワード</span><input id="vault-current-password" type="password" autocomplete="current-password" required maxlength="256"></label>
   <label class="field"><span class="tiny muted">新しいパスワード（12文字以上）</span><input id="vault-next-password" type="password" autocomplete="new-password" required minlength="12" maxlength="256"></label>
   <label class="field full"><span class="tiny muted">新しいパスワード確認</span><input id="vault-confirm-next-password" type="password" autocomplete="new-password" required minlength="12" maxlength="256"></label>
   <div class="full"><button class="btn" type="submit">パスワードを変更</button></div>
  </form>
  <p class="vault-note">自動ロック：5分間操作がない場合（リーディング編集中は未保存データ保護のため延期）。パスワード変更ではデータ本文を再暗号化せず、データ鍵を包む鍵だけを更新します。Recovery Keyを再発行すると以前のRecovery Keyは無効になります。CSV出力はユーザー操作により平文で書き出されます。</p>
 </section>`;
}

/* Legacy v1 saveState removed: IndexedDB-backed saveState is defined above. */
function makeDemoReading(id,date,question,theme,spread,cards,summary,notes=""){
 return {id,date,question,theme,spread,deck:"ライダー・ウェイト・スミス（確認用）",summary,notes,
  source:"確認用サンプル（架空データ）",cards:cards.map((c,i)=>({position:c[1],id:c[0],orientation:c[2],type:c[3]||"position",interpretation:c[4]||"",reason:c[5]||"",order:i+1}))};
}
function buildDemoReadings(){
 return [
  makeDemoReading("demo-reading-2026-06-12","2026-06-12","今の関係をどう見つめ直すべきか？","恋愛・関係性","5枚展開",
   [["lovers","過去","upright"],["cups-two","現在","upright"],["swords-eight","未来","reversed"],["cups-queen","注意点","upright"],["justice","アドバイス","upright"],["moon","ボトムカード","reversed","bottom"]],
   "相手との関係を理想だけで判断せず、対等さと現実的な状況を見直す。","確認用の架空データ。実際のリーディング結果ではありません。"),
  makeDemoReading("demo-reading-2026-07-03","2026-07-03","今の自分に必要な時間の使い方は？","自己理解","3枚展開",
   [["hermit","過去","upright"],["high-priestess","現在","upright"],["swords-four","未来","upright"],["fool","飛び出しカード","reversed","jumper","新しい方向へ進む前に、準備を見直すという補助カード。"]],
   "外側へ答えを求めるより、静かな時間を使って自分の本音を整理する。"),
  makeDemoReading("demo-reading-2026-07-29","2026-07-29","目標に向けて今できることは？","仕事・目標","5枚展開",
   [["wands-three","現状","upright"],["wands-six","障害","reversed"],["emperor","基盤","upright"],["pentacles-eight","行動","upright"],["chariot","結果の方向性","upright"]],
   "計画を具体化し、継続できる形に整える。評価を急がず、技術や習慣を積み上げる。"),
  makeDemoReading("demo-reading-2026-08-18","2026-08-18","過去の執着を手放すには？","恋愛・関係性","5枚展開",
   [["devil","過去","reversed"],["cups-six","現在","upright"],["swords-five","注意点","reversed"],["temperance","必要な姿勢","upright"],["pentacles-two","助言","reversed"],["cups-page","追加カード","upright","additional","新しい感情の扱い方を学ぶという補足。","最初の解釈を補うために追加。"]],
   "執着を自覚し、過去を美化しすぎず、生活の均衡を取り戻すことを優先する。"),
  makeDemoReading("demo-reading-2026-09-10","2026-09-10","自分の不安とどう付き合えばいい？","自己理解","3枚展開",
   [["moon","不安の根","upright"],["star","支えになるもの","upright"],["death","変える必要のあるもの","reversed"]],
   "不安を無理に消そうとせず、曖昧な部分を一つずつ確かめる。変化を先延ばしにしている点も見直す。"),
  makeDemoReading("demo-reading-2026-10-02","2026-10-02","新しい習慣を続けるために必要な姿勢は？","自己理解","5枚展開",
   [["temperance","過去","upright"],["pentacles-eight","現在","upright"],["swords-four","障害","reversed"],["pentacles-knight","助言","upright"],["star","今後の方向性","upright"]],
   "一度に大きく変えるより、無理のない手順を作って継続する。休息も計画に含める。"),
  makeDemoReading("demo-reading-2026-10-21","2026-10-21","仕事で成果を出すために見直すことは？","仕事・目標","3枚展開",
   [["magician","活かせる力","upright"],["pentacles-seven","現在の課題","upright"],["wands-ten","手放すこと","reversed"],["pentacles-page","飛び出しカード","upright","jumper","基礎を学び直すことが鍵という補助。"]],
   "手持ちの能力を具体的な作業に結びつける。負担を抱え込みすぎず、学び直しも選択肢にする。"),
  makeDemoReading("demo-reading-2026-11-08","2026-11-08","関係を続けるか判断するために必要な視点は？","恋愛・関係性","5枚展開",
   [["swords-queen","現状","upright"],["swords-nine","不安","reversed"],["cups-two","相手との関係","reversed"],["strength","自分の軸","upright"],["judgement","判断の方向性","upright"],["cups-four","ボトムカード","upright","bottom"]],
   "不安だけで結論を急がず、実際の相互性と自分の尊厳を基準に判断する。")
 ];
}
function addDemoReadings(){
 const existing=new Set(state.readings.map(r=>r.id));
 const additions=buildDemoReadings().filter(r=>!existing.has(r.id));
 state.readings.push(...additions);
 return additions.length;
}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>el.style.display="none",2300);}
function orientName(o){return o==="upright"?"正位置":o==="reversed"?"逆位置":"未登録";}
function typeName(t){return ({position:"展開位置",jumper:"飛び出しカード",bottom:"ボトムカード",additional:"追加カード"})[t]||"展開位置";}
function allOccurrences(cardId){
 const out=[];state.readings.forEach(r=>r.cards.forEach((c,i)=>{if(c.id===cardId)out.push({reading:r,card:c,index:i});}));return out;
}
function comparisonSetKey(readings){return readings.map(r=>r.id).sort().join("::");}
function setView(next){view=next;document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.view===view));render();if(vaultEnabled&&vaultUnlocked)startVaultAutoLock();}
document.querySelectorAll(".nav-btn").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
function render(){const root=document.getElementById("main");const keepScroll=view==="library"?{grid:document.getElementById("library-card-grid")?.scrollTop||0,page:window.scrollY}:null;if(view==="dashboard")root.innerHTML=renderDashboard();if(view==="library")root.innerHTML=renderLibrary();if(view==="readings")root.innerHTML=renderReadings();if(view==="analytics")root.innerHTML=renderAnalytics();if(view==="comparison")root.innerHTML=renderComparison();if(view==="guide")root.innerHTML=renderGuide();if(view==="about")root.innerHTML=renderAbout();bindViewEvents();if(keepScroll){const g=document.getElementById("library-card-grid");if(g)g.scrollTop=keepScroll.grid;window.scrollTo(0,keepScroll.page);}}
function statCard(label,value,sub){return `<div class="stat"><div class="stat-label">${label}</div><div class="stat-value">${value}</div><div class="stat-sub">${sub}</div></div>`}
function renderDashboard(){
 const total=state.readings.length, appearances=state.readings.reduce((n,r)=>n+r.cards.length,0);
 const freq=cards.map(c=>({c,n:allOccurrences(c.id).length})).sort((a,b)=>b.n-a.n);
 const most=freq[0]?.n?`${freq[0].c.name} · ${freq[0].n}回`:"まだ記録がありません";
 const recent=[...state.readings].sort((a,b)=>(b.date||"").localeCompare(a.date||"")).slice(0,5);
 return `<div class="view-head"><div><div class="eyebrow">OVERVIEW</div><h2>ダッシュボード</h2><p class="subtitle">記録とカードの蓄積状況を確認します。</p></div><button class="btn primary" data-action="new-reading">＋ リーディングを記録</button></div>
 <div class="grid-stats">${statCard("登録カード","78枚","大アルカナ22 · 小アルカナ56")}${statCard("リーディング",total+"件","登録済みリーディング")}${statCard("カード出現数",appearances+"回","すべての記録内")}${statCard("最多出現カード",esc(most),"同率の場合は先頭を表示")}</div>
 <div class="panel panel-pad"><div class="section-title"><h3>最近のリーディング</h3><button class="btn small" data-action="go-readings">すべて見る →</button></div>
 ${recent.length?`<div class="record-list">${recent.map(r=>`<div class="record"><div class="record-top"><div><div class="record-title">${esc(r.question||"質問未入力")}</div><div class="record-meta">${esc(r.date||"日付未登録")} · ${esc(r.theme||"テーマ未設定")} · ${r.cards.length}枚${(r.source||"").includes("確認用サンプル")?" · 確認用サンプル":""}</div></div><button class="btn small" data-open-reading="${esc(r.id)}">開く</button></div><div class="record-tags">${r.cards.slice(0,7).map(c=>`<span class="tag">${esc(cardMap[c.id]?.name||"不明なカード")}</span>`).join("")}</div></div>`).join("")}</div>`:`<div class="empty">まだリーディング記録がありません。最初の記録を追加できます。</div>`}
 </div><div class="panel panel-pad" style="margin-top:14px"><div class="section-title"><h3>カードライブラリ</h3><span class="tiny muted">標準意味 ＋ 個人解釈</span></div><p class="subtitle">カードを開くと、正位置・逆位置の意味、個人メモ、過去の出現記録を確認できます。</p><button class="btn gold" data-action="go-library">カードライブラリを開く →</button></div>
 <p class="footer-note">記録はこの端末内に保存されます。暗号化ボルトは設定画面から有効にできます。端末間同期はありません。</p>`;
}
function tile(c){return `<button class="tarot-tile ${c.id===selectedCard?"selected":""}" data-select-card="${c.id}">${cardArt(c)}<span class="tile-name">${esc(c.name)}</span><span class="tile-type">${c.arcana}${c.suit?" · "+c.suit:""}</span></button>`}
function renderLibrary(){
 const filtered=cards.filter(c=>(libraryFilter==="all"||c.arcana===libraryFilter||c.suit===libraryFilter)&&c.name.toLowerCase().includes(libraryQuery.toLowerCase()));
 const c=cardMap[selectedCard]||cards[0],occ=allOccurrences(c.id),up=occ.filter(x=>x.card.orientation==="upright").length,rev=occ.filter(x=>x.card.orientation==="reversed").length,unknown=occ.length-up-rev;
 const p=state.personal[c.id]||{upright:{keywords:"",note:""},reversed:{keywords:"",note:""}};
 const makeMeaning=(title,arr)=>`<div class="meaning-box"><h4>${title}</h4><div class="keyword-list">${arr.map(k=>`<span class="keyword">${esc(k)}</span>`).join("")}</div></div>`;
 return `<div class="view-head"><div><div class="eyebrow">CARD LIBRARY</div><h2>カードライブラリ</h2><p class="subtitle">標準的なカードの意味と、自分自身の解釈を並べて管理します。</p></div><span class="status">78 CARDS</span></div>
 <div class="library-layout"><section class="panel panel-pad"><div class="section-title"><h3>カード一覧</h3><span class="tiny muted" id="library-count">${filtered.length} / 78</span></div>
 <div class="field"><input id="library-search" type="search" autocomplete="off" lang="ja" value="${esc(libraryQuery)}" placeholder="カード名を検索"></div>
 <div class="chips" style="margin:10px 0 6px"><button class="chip ${artStyle==="gpt"?"active":""}" data-art-style="gpt">GPT版イラスト</button><button class="chip ${artStyle==="luna"?"active":""}" data-art-style="luna">ルナ版イラスト</button><span class="tiny muted">全78枚切替</span></div>
 <div class="chips" style="margin:10px 0 12px">${[["all","すべて"],["大アルカナ","大アルカナ"],["小アルカナ","小アルカナ"],["ワンド","ワンド"],["カップ","カップ"],["ソード","ソード"],["ペンタクル","ペンタクル"]].map(([v,l])=>`<button class="chip ${libraryFilter===v?"active":""}" data-library-filter="${v}">${l}</button>`).join("")}</div>
 <div class="card-grid" id="library-card-grid">${filtered.map(tile).join("")||`<div class="empty" style="grid-column:1/-1">該当するカードがありません。</div>`}</div></section>
 <section class="panel panel-pad"><div class="detail-top"><div class="detail-art" data-zoom-card="${c.id}" title="クリックで拡大">${cardArt(c)}</div><div><div class="eyebrow">${c.arcana}${c.suit?" · "+c.suit:""}</div><h3 class="detail-title">${esc(c.name)}</h3><div class="detail-meta">標準キーワードは一般的な解釈の要約です。デッキや流派によって差があります。</div></div></div>
 <div class="detail-columns">${makeMeaning("STANDARD · 正位置",c.up)}${makeMeaning("STANDARD · 逆位置",c.rev)}</div>
 <div class="reading-guide"><div class="section-title"><h3>読み方の基本</h3></div><p>${esc(cardReadingText(c))}</p><p>位置の意味（過去・助言など）と組み合わせて読む。キーワードをそのまま当てはめるより、質問の文脈でどの側面が表れているかを選ぶのが基本。</p></div>
 <div style="margin-top:17px"><div class="section-title"><h3>個人解釈</h3><span class="tiny muted">このカード専用のメモ</span></div>
 <div class="personal-form"><div class="field"><label>正位置の自分用キーワード</label><input id="pu-keywords" value="${esc(p.upright.keywords)}" placeholder="例：静観・準備・機会を待つ"></div><div class="field"><label>逆位置の自分用キーワード</label><input id="pr-keywords" value="${esc(p.reversed.keywords)}" placeholder="例：焦り・迷い・空回り"></div>
 <div class="field"><label>正位置の個人解釈</label><textarea id="pu-note" placeholder="自分の経験から得た意味や読み方...">${esc(p.upright.note)}</textarea></div><div class="field"><label>逆位置の個人解釈</label><textarea id="pr-note" placeholder="逆位置での自分なりの読み方...">${esc(p.reversed.note)}</textarea></div>
 <div class="full"><button class="btn primary" data-action="save-personal" data-card="${c.id}">個人解釈を保存</button></div></div></div>
 <div style="margin-top:19px"><div class="section-title"><h3>過去の出現統計</h3><span class="tiny muted">リーディング記録と自動連携</span></div>
 <div class="stats-row"><div class="mini-stat"><b>${occ.length}</b><span>出現回数</span></div><div class="mini-stat"><b>${up}</b><span>正位置</span></div><div class="mini-stat"><b>${rev}</b><span>逆位置</span></div><div class="mini-stat"><b>${unknown}</b><span>向き未登録</span></div></div></div>
 <div style="margin-top:18px"><div class="section-title"><h3>このカードが出た記録</h3><span class="tiny muted">${occ.length}件</span></div>
 ${occ.length?`<div class="record-list">${occ.sort((a,b)=>(b.reading.date||"").localeCompare(a.reading.date||"")).map(o=>`<div class="record"><div class="record-top"><div><div class="record-title">${esc(o.reading.question||"質問未入力")}</div><div class="record-meta">${esc(o.reading.date||"日付未登録")} · ${esc(typeName(o.card.type))} · ${esc(o.card.position||"位置未設定")}</div></div><span class="tag ${o.card.orientation}">${orientName(o.card.orientation)}</span></div><div class="record-meta" style="margin-top:8px">展開時の解釈：${o.card.interpretation?esc(o.card.interpretation).replace(/\n/g,"<br>"):"未記録"}</div><button class="btn small" style="margin-top:9px" data-open-reading="${esc(o.reading.id)}">元のリーディングを見る →</button></div>`).join("")}</div>`:`<div class="empty">このカードが登場した記録はまだありません。<br>リーディング記録を追加すると、ここに自動表示されます。</div>`}
 </div></section></div>`;
}
function matchingLibraryCards(){
 return cards.filter(c=>(libraryFilter==="all"||c.arcana===libraryFilter||c.suit===libraryFilter)&&c.name.toLowerCase().includes(libraryQuery.toLowerCase()));
}
function updateLibraryResults(){
 const grid=document.getElementById("library-card-grid"),count=document.getElementById("library-count");
 if(!grid||!count)return;
 const filtered=matchingLibraryCards();
 count.textContent=`${filtered.length} / 78`;
 grid.innerHTML=filtered.map(tile).join("")||`<div class="empty" style="grid-column:1/-1">該当するカードがありません。</div>`;
 grid.querySelectorAll("[data-select-card]").forEach(el=>el.addEventListener("click",()=>{selectedCard=el.dataset.selectCard;render();}));
}
function matchingReadings(){
 return [...state.readings].filter(r=>[r.question,r.theme,r.spread].join(" ").toLowerCase().includes(readingFilter.toLowerCase())).sort((a,b)=>(b.date||"").localeCompare(a.date||""));
}
function renderReadingList(list,activeId){
 return list.map(r=>`<button class="reading-item ${activeId===r.id?"active":""}" data-select-reading="${esc(r.id)}"><div class="record-title">${esc(r.question||"質問未入力")}</div><div class="record-meta">${esc(r.date||"日付未登録")} · ${r.cards.length}枚</div><div class="record-tags">${r.cards.slice(0,4).map(c=>`<span class="tag">${esc(cardMap[c.id]?.name||"不明")}</span>`).join("")}</div></button>`).join("")||`<div class="empty">検索条件に一致する記録がありません。</div>`;
}
function updateReadingResults(){
 const listEl=document.getElementById("reading-list"),count=document.getElementById("reading-count");
 if(!listEl||!count)return;
 const list=matchingReadings();
 count.textContent=`${list.length}件`;
 listEl.innerHTML=renderReadingList(list,selectedReading);
 listEl.querySelectorAll("[data-select-reading]").forEach(el=>el.addEventListener("click",()=>{selectedReading=el.dataset.selectReading;render();}));
}
function renderReadings(){
 const list=matchingReadings();
 let detail=selectedReading?state.readings.find(r=>r.id===selectedReading):null;
 if(!detail&&list.length)detail=list[0];
 const detailHtml=detail?`<div class="section-title"><div><h3>${esc(detail.question||"質問未入力")}</h3><div class="record-meta">${esc(detail.date||"日付未登録")} · ${esc(detail.theme||"テーマ未設定")}</div></div><div class="toolbar"><button class="btn small" data-compare-add="${esc(detail.id)}">比較に追加</button><button class="btn small" data-edit-reading="${esc(detail.id)}">編集</button><button class="btn small danger" data-delete-reading="${esc(detail.id)}">削除</button></div></div>
 <div class="record-tags"><span class="tag">${esc(detail.spread||"スプレッド未設定")}</span><span class="tag">${esc(detail.deck||"デッキ未設定")}</span>${detail.source?`<span class="tag">${esc(detail.source)}</span>`:""}</div>
 <hr><h3 style="font-size:13px">カード展開</h3>${detail.cards.map((x,i)=>`<div class="detail-reading-card"><div style="min-width:0"><div class="record-title">${i+1}. ${esc(cardMap[x.id]?.name||"不明なカード")}</div><div class="record-meta">${esc(typeName(x.type))} · ${esc(x.position||"位置未設定")} · ${orientName(x.orientation)}</div>${x.interpretation?`<div class="tiny muted" style="margin-top:6px;white-space:pre-wrap">${esc(x.interpretation)}</div>`:""}${x.reason?`<div class="tiny muted" style="margin-top:4px">追加理由：${esc(x.reason)}</div>`:""}</div><button class="btn small" data-jump-card="${esc(x.id)}">カード詳細</button></div>`).join("")||`<div class="empty">カードが登録されていません。</div>`}
 ${detail.summary?`<hr><h3 style="font-size:13px">総合解釈</h3><div class="tiny" style="white-space:pre-wrap">${esc(detail.summary)}</div>`:""}
 ${detail.notes?`<hr><h3 style="font-size:13px">メモ</h3><div class="tiny muted" style="white-space:pre-wrap">${esc(detail.notes)}</div>`:""}
 `:`<div class="empty">表示できる記録がありません。新しいリーディングを登録してください。</div>`;
 return `<div class="view-head"><div><div class="eyebrow">READING LOG</div><h2>リーディング記録</h2><p class="subtitle">記録したカードとライブラリの出現統計は自動で連携します。</p></div><button class="btn primary" data-action="new-reading">＋ 新規記録</button></div>
 <div class="reading-layout"><section class="panel panel-pad"><div class="section-title"><h3>記録一覧</h3><span class="tiny muted" id="reading-count">${list.length}件</span></div><input id="reading-search" type="search" autocomplete="off" lang="ja" value="${esc(readingFilter)}" placeholder="質問・テーマで検索"><div class="reading-list" id="reading-list" style="margin-top:12px">${renderReadingList(list,detail?.id)}</div></section>
 <section class="panel panel-pad">${detailHtml}</section></div>`;
}
function renderEditor(r){
 const isNew=!r,d=r||{id:"",date:new Date().toISOString().slice(0,10),question:"",theme:"",spread:"",deck:"ライダー・ウェイト・スミス",summary:"",notes:"",cards:[{id:"fool",position:"過去",orientation:"upright",type:"position",interpretation:"",reason:""}]};
 editingReading=structuredClone(d);
 return `<div class="view-head"><div><div class="eyebrow">READING EDITOR</div><h2>${isNew?"新しいリーディング":"リーディングを編集"}</h2><p class="subtitle">カードの位置・正逆・個別解釈を記録します。</p></div><button class="btn" data-action="cancel-editor">← 戻る</button></div>
 <form id="reading-form" class="panel panel-pad"><div class="personal-form">
 <div class="field"><label>日付</label><input type="date" name="date" value="${esc(d.date)}"></div><div class="field"><label>テーマ</label><input name="theme" value="${esc(d.theme)}" placeholder="例：恋愛・仕事・自己理解"></div>
 <div class="field full"><label>質問 *</label><textarea name="question" required rows="2" placeholder="今回カードに尋ねたこと">${esc(d.question)}</textarea></div>
 <div class="field"><label>スプレッドテンプレート</label><div style="display:flex;gap:8px"><select id="spread-template" style="flex:1">${SPREAD_TEMPLATES.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join("")}</select><button type="button" class="btn small" data-action="apply-spread-template">適用</button></div></div><div class="field"><label>スプレッド名</label><input name="spread" value="${esc(d.spread)}" placeholder="例：過去・現在・未来＋助言"></div><div class="field"><label>使用デッキ</label><input name="deck" value="${esc(d.deck)}"></div>
 </div><hr><div class="section-title"><h3>カード配置</h3><button type="button" class="btn small" data-action="add-card-row">＋ カードを追加</button></div>
 <p class="tiny muted">通常の配置に加え、飛び出しカード・ボトムカード・追加カードも個別に登録できます。</p>
 <div id="card-rows">${d.cards.map((c,i)=>renderCardRow(c,i)).join("")}</div>
 <hr><div class="personal-form"><div class="field"><label>総合解釈</label><textarea name="summary" rows="4">${esc(d.summary)}</textarea></div><div class="field"><label>メモ</label><textarea name="notes" rows="4">${esc(d.notes)}</textarea></div></div>
 <div class="toolbar" style="justify-content:flex-end;margin-top:16px"><button type="button" class="btn" data-action="cancel-editor">キャンセル</button><button type="submit" class="btn primary">記録を保存</button></div></form>`;
}
function renderCardRow(c,i){
 return `<div class="card-entry"><div class="field"><label>種類</label><select name="type[]">${[["position","展開位置"],["jumper","飛び出しカード"],["bottom","ボトムカード"],["additional","追加カード"]].map(([v,l])=>`<option value="${v}" ${c.type===v?"selected":""}>${l}</option>`).join("")}</select></div>
 <div class="field"><label>カード</label><select name="cardId[]" required>${cards.map(x=>`<option value="${x.id}" ${x.id===c.id?"selected":""}>${esc(x.name)}</option>`).join("")}</select></div>
 <div class="field"><label>正逆</label><select name="orientation[]">${[["upright","正位置"],["reversed","逆位置"],["unknown","未登録"]].map(([v,l])=>`<option value="${v}" ${c.orientation===v?"selected":""}>${l}</option>`).join("")}</select></div>
 <div class="field"><label>位置・順番</label><input name="position[]" value="${esc(c.position)}" placeholder="例：現在・3番目"></div>
 <div class="field"><label>カード個別の解釈</label><textarea name="interpretation[]" placeholder="このカードの読み方...">${esc(c.interpretation)}</textarea></div>
 <div class="field"><label>追加した理由・補足</label><textarea name="reason[]" placeholder="追加カードの場合など">${esc(c.reason)}</textarea></div>
 <div class="full" style="display:flex;justify-content:flex-end"><button type="button" class="btn small danger" data-action="remove-card-row">このカードを削除</button></div></div>`;
}
function getAnalyticsData(){
 const now=new Date();
 const monthCount=analyticsRange==="all"?12:Number(analyticsRange);
 const start=new Date(now.getFullYear(),now.getMonth()-(monthCount-1),1);
 const records=state.readings.filter(r=>{
  const theme=(r.theme||"").trim()||"テーマ未設定";
  if(analyticsTheme!=="all"&&theme!==analyticsTheme)return false;
  if(analyticsRange!=="all"){
   if(!r.date)return false;
   const date=new Date(r.date+"T00:00:00");
   if(Number.isNaN(date.getTime())||date<start)return false;
  }
  return true;
 });
 const occurrences=[];
 records.forEach(r=>(r.cards||[]).forEach(c=>{
  if(analyticsType!=="all"&&c.type!==analyticsType)return;
  occurrences.push({reading:r,card:c});
 }));
 const months=[];
 for(let i=monthCount-1;i>=0;i--){
  const date=new Date(now.getFullYear(),now.getMonth()-i,1);
  months.push({key:`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}`,label:`${date.getMonth()+1}月`,count:0});
 }
 records.forEach(r=>{
  if(!r.date)return;
  const key=r.date.slice(0,7),month=months.find(x=>x.key===key);
  if(month)month.count++;
 });
 const suitCounts=[{name:"大アルカナ",count:0},{name:"ワンド",count:0},{name:"カップ",count:0},{name:"ソード",count:0},{name:"ペンタクル",count:0}];
 const frequency={};
 occurrences.forEach(o=>{
  const card=cardMap[o.card.id];
  if(card){
   const groupName=card.arcana==="大アルカナ"?"大アルカナ":card.suit;
   const group=suitCounts.find(x=>x.name===groupName);
   if(group)group.count++;
   frequency[card.id]=(frequency[card.id]||0)+1;
  }
 });
 const upright=occurrences.filter(o=>o.card.orientation==="upright").length;
 const reversed=occurrences.filter(o=>o.card.orientation==="reversed").length;
 const unknown=occurrences.length-upright-reversed;
 const freq=Object.entries(frequency).map(([id,count])=>({card:cardMap[id],count})).sort((a,b)=>b.count-a.count||a.card.name.localeCompare(b.card.name,"ja"));
 const themes={};
 records.forEach(r=>{const name=(r.theme||"").trim()||"テーマ未設定";themes[name]=(themes[name]||0)+1;});
 const undated=records.filter(r=>!r.date).length;
 return {records,occurrences,months,suitCounts,upright,reversed,unknown,freq,themes,undated};
}
function metricBar(name,count,max){
 const pct=max?Math.round(count/max*100):0;
 return `<div class="metric-row"><div class="metric-name" title="${esc(name)}">${esc(name)}</div><div class="metric-track"><div class="metric-fill" style="width:${pct}%"></div></div><div class="metric-number">${count}</div></div>`;
}
function renderAnalytics(){
 const data=getAnalyticsData();
 const maxMonth=Math.max(1,...data.months.map(m=>m.count));
 const topCards=data.freq.slice(0,10),maxFreq=Math.max(1,...topCards.map(x=>x.count));
 const maxSuit=Math.max(1,...data.suitCounts.map(x=>x.count));
 const themeNames=[...new Set(state.readings.map(r=>(r.theme||"").trim()||"テーマ未設定"))].sort((a,b)=>a.localeCompare(b,"ja"));
 const known=data.upright+data.reversed;
 const upPct=known?Math.round(data.upright/known*100):0;
 const revPct=known?100-upPct:0;
 const monthlyBars=data.months.map(m=>{
  const height=m.count?Math.max(4,Math.round(m.count/maxMonth*100)):2;
  return `<div class="chart-col"><div class="chart-value">${m.count||""}</div><div class="chart-bar-wrap"><div class="chart-bar" style="height:${height}%"></div></div><div class="chart-label">${m.label}</div></div>`;
 }).join("");
 const suitBars=data.suitCounts.map(x=>metricBar(x.name,x.count,maxSuit)).join("");
 const freqBars=topCards.map(x=>metricBar(x.card.name,x.count,maxFreq)).join("");
 const themeBars=Object.entries(data.themes).sort((a,b)=>b[1]-a[1]).map(([name,count])=>metricBar(name,count,Math.max(1,...Object.values(data.themes)))).join("");
 const appearanceTypes=[["position","展開位置"],["jumper","飛び出しカード"],["bottom","ボトムカード"],["additional","追加カード"]];
 const demoCount=state.readings.filter(r=>(r.source||"").includes("確認用サンプル")).length;
 return `<div class="view-head"><div><div class="eyebrow">ANALYTICS</div><h2>分析</h2><p class="subtitle">蓄積したリーディングから、カード・正逆・スート・時系列の傾向を確認します。</p></div><span class="status">LIVE FROM LOCAL RECORDS</span></div>
 <div class="panel panel-pad" style="margin-bottom:14px;border-color:#65513b;background:linear-gradient(120deg,#28221c,#211b25)">
  <div class="section-title"><div><h3>確認用サンプルデータ</h3><div class="tiny muted">架空のリーディング ${demoCount}件を集計に含めています。実際の占い結果ではありません。</div></div><span class="tag">${demoCount}件</span></div>
  <div class="toolbar"><button class="btn small gold" data-action="add-demo-data">サンプルを追加</button><button class="btn small danger" data-action="remove-demo-data" ${demoCount?"":"disabled"}>サンプルをすべて削除</button></div>
 </div>
 <div class="analytics-filters">
  <div class="field"><label>集計期間</label><select id="analytics-range"><option value="3" ${analyticsRange==="3"?"selected":""}>直近3か月</option><option value="6" ${analyticsRange==="6"?"selected":""}>直近6か月</option><option value="12" ${analyticsRange==="12"?"selected":""}>直近12か月</option><option value="all" ${analyticsRange==="all"?"selected":""}>全期間</option></select></div>
  <div class="field"><label>テーマ</label><select id="analytics-theme"><option value="all">すべてのテーマ</option>${themeNames.map(t=>`<option value="${esc(t)}" ${analyticsTheme===t?"selected":""}>${esc(t)}</option>`).join("")}</select></div>
  <div class="field"><label>カードの種類</label><select id="analytics-type"><option value="all" ${analyticsType==="all"?"selected":""}>すべて含める</option>${appearanceTypes.map(([v,l])=>`<option value="${v}" ${analyticsType===v?"selected":""}>${l}</option>`).join("")}</select></div>
 </div>
 <div class="grid-stats">${statCard("対象リーディング",data.records.length+"件","選択した期間・テーマ")}${statCard("カード出現数",data.occurrences.length+"回","選択したカード種類")}${statCard("登場したカード",data.freq.length+"種類","78枚中")}${statCard("正逆登録率",(data.occurrences.length?Math.round(known/data.occurrences.length*100):0)+"%","向きが登録済みのカード")}</div>
 <div class="analytics-grid">
  <section class="analytics-panel"><div class="section-title"><h3>月別リーディング件数</h3><span class="tiny muted">件数</span></div>${data.records.length?`<div class="chart-bars">${monthlyBars}</div>`:`<div class="analytics-empty">この期間に集計対象の記録がありません。日付が入力された記録が必要です。</div>`}</section>
  <section class="analytics-panel"><div class="section-title"><h3>正位置・逆位置の比率</h3><span class="tiny muted">向き登録済みのみ</span></div>
   ${known?`<div class="stacked-track"><span style="width:${upPct}%;background:#8fb49d"></span><span style="width:${revPct}%;background:#a36c86"></span></div><div class="legend"><span class="legend-item"><i class="legend-dot" style="background:#8fb49d"></i>正位置 ${data.upright}回 (${upPct}%)</span><span class="legend-item"><i class="legend-dot" style="background:#a36c86"></i>逆位置 ${data.reversed}回 (${revPct}%)</span></div>`:`<div class="analytics-empty">正逆が登録されたカードがまだありません。</div>`}
   <div class="tiny muted" style="margin-top:15px">向き未登録：${data.unknown}回</div>
  </section>
  <section class="analytics-panel"><div class="section-title"><h3>スート・アルカナ別分布</h3><span class="tiny muted">出現回数</span></div>${data.occurrences.length?`<div class="metric-list">${suitBars}</div>`:`<div class="analytics-empty">集計対象のカードがありません。</div>`}</section>
  <section class="analytics-panel"><div class="section-title"><h3>出現頻度の高いカード</h3><span class="tiny muted">上位10枚</span></div>${topCards.length?`<div class="metric-list">${freqBars}</div>`:`<div class="analytics-empty">カードの出現記録がありません。</div>`}</section>
  <section class="analytics-panel"><div class="section-title"><h3>テーマ別リーディング</h3><span class="tiny muted">記録件数</span></div>${Object.keys(data.themes).length?`<div class="metric-list">${themeBars}</div>`:`<div class="analytics-empty">テーマ情報がありません。</div>`}</section>
  <section class="analytics-panel"><div class="section-title"><h3>データ品質メモ</h3><span class="tiny muted">集計上の注意</span></div><div class="metric-list"><div class="metric-row"><div class="metric-name">日付未登録の記録</div><div class="metric-track"><div class="metric-fill" style="width:${data.records.length?Math.round(data.undated/data.records.length*100):0}%"></div></div><div class="metric-number">${data.undated}</div></div><div class="metric-row"><div class="metric-name">正逆未登録</div><div class="metric-track"><div class="metric-fill" style="width:${data.occurrences.length?Math.round(data.unknown/data.occurrences.length*100):0}%"></div></div><div class="metric-number">${data.unknown}</div></div></div><p class="footer-note">日付未登録の記録は「全期間」でのみ含まれます。正逆未登録のカードは正逆比率の分母から除外し、別枠で表示します。飛び出し・ボトム・追加カードも、種類フィルターを変えない限り出現回数に含まれます。</p></section>
 </div><p class="footer-note">この分析は保存されている記録から都度計算しています。記録を追加・編集・削除すると集計にも反映されます。統計はカードの出現傾向を示すもので、占い結果の正しさや現実の因果関係を証明するものではありません。</p>`;
}

function compareCandidates(){
 const q=compareFilter.trim().toLocaleLowerCase("ja");
 return [...state.readings].filter(r=>!q||[r.question,r.theme,r.spread,r.date].join(" ").toLocaleLowerCase("ja").includes(q))
  .sort((a,b)=>(b.date||"").localeCompare(a.date||""));
}
function renderCompareCandidates(){
 const list=compareCandidates();
 return list.map(r=>`<label class="compare-choice"><input type="checkbox" data-compare-select="${esc(r.id)}" ${selectedCompareIds.includes(r.id)?"checked":""} ${selectedCompareIds.length>=3&&!selectedCompareIds.includes(r.id)?"disabled":""}><span class="choice-copy"><span class="record-title">${esc(r.question||"質問未入力")}</span><span class="record-meta" style="display:block">${esc(r.date||"日付未登録")} · ${esc(r.theme||"テーマ未設定")} · ${r.cards.length}枚</span><span class="record-tags">${r.cards.slice(0,4).map(c=>`<span class="tag">${esc(cardMap[c.id]?.name||"不明なカード")}</span>`).join("")}</span>${r.source?`<span class="record-meta" style="display:block;margin-top:4px">${esc(r.source)}</span>`:""}</span></label>`).join("")||`<div class="empty">該当する記録がありません。</div>`;
}
function bindCompareChecks(){
 document.querySelectorAll("[data-compare-select]").forEach(el=>el.addEventListener("change",e=>{
  const id=e.currentTarget.dataset.compareSelect;
  if(e.currentTarget.checked){if(selectedCompareIds.length<3&&!selectedCompareIds.includes(id))selectedCompareIds.push(id);}
  else selectedCompareIds=selectedCompareIds.filter(x=>x!==id);
  render();
 }));
}
function comparisonKeys(cards){
 const seen=new Map();
 return cards.map((c,i)=>{
  const base=(c.type||"position")+"::"+((c.position||"").trim()||"順番"+(c.order||i+1));
  const count=(seen.get(base)||0)+1;
  seen.set(base,count);
  return count===1?base:`${base}（同名の${count}件目）`;
 });
}
function comparisonPositionLabel(key){return key.split("::").slice(1).join("::");}

function comparisonInsights(selected){
 const byCard=selected.map(r=>new Set(r.cards.map(c=>c.id)));
 const counts=new Map();
 selected.forEach((r,ri)=>{const seen=new Set();r.cards.forEach(c=>{if(!seen.has(c.id)){counts.set(c.id,(counts.get(c.id)||0)+1);seen.add(c.id);}});});
 const commonCards=[...counts.entries()].filter(([id,n])=>n===selected.length).map(([id])=>cardMap[id]?.name||"不明");
 const recurringCards=[...counts.entries()].filter(([id,n])=>n>=2&&n<selected.length).sort((a,b)=>b[1]-a[1]).map(([id,n])=>({name:cardMap[id]?.name||"不明",count:n}));
 const suitCounts=new Map(),arcanaCounts=new Map();
 selected.forEach(r=>{
  const seenSuit=new Set(),seenArcana=new Set();
  r.cards.forEach(c=>{const info=cardMap[c.id];if(!info)return;seenArcana.add(info.arcana);if(info.suit)seenSuit.add(info.suit);});
  seenSuit.forEach(x=>suitCounts.set(x,(suitCounts.get(x)||0)+1));
  seenArcana.forEach(x=>arcanaCounts.set(x,(arcanaCounts.get(x)||0)+1));
 });
 const sharedSuits=[...suitCounts].filter(([k,n])=>n===selected.length).map(([k])=>k);
 const sharedArcana=[...arcanaCounts].filter(([k,n])=>n===selected.length).map(([k])=>k);
 const positionMap=new Map();
 selected.forEach((r,ri)=>{
  const keys=comparisonKeys(r.cards);
  r.cards.forEach((c,i)=>{
   const key=keys[i];
   if(!positionMap.has(key))positionMap.set(key,[]);
   positionMap.get(key)[ri]=c;
  });
 });
 const changedPositions=[];
 const sameCardPositions=[];
 const orientationChanges=[];
 for(const [key,arr] of positionMap){
  const present=arr.filter(Boolean);
  if(present.length<2)continue;
  const uniqueCards=new Set(present.map(c=>c.id));
  const uniqueOrientations=new Set(present.map(c=>c.orientation));
  if(uniqueCards.size>1)changedPositions.push({position:comparisonPositionLabel(key),cards:present.map((c,i)=>`${selected[arr.indexOf(c)]?.date||"記録"+(arr.indexOf(c)+1)}：${cardMap[c.id]?.name||"不明"}`)});
  else sameCardPositions.push({position:comparisonPositionLabel(key),name:cardMap[present[0].id]?.name||"不明"});
  if(uniqueOrientations.size>1)orientationChanges.push({position:key.split("::")[1],values:present.map((c,i)=>`${selected[arr.indexOf(c)]?.date||"記録"+(arr.indexOf(c)+1)}：${orientName(c.orientation)}`)});
 }
 const pills=(items,cls="")=>items.length?`<div class="insight-pills">${items.map(x=>`<span class="insight-pill ${cls}">${esc(x)}</span>`).join("")}</div>`:`<p class="muted">共通項は見つかりませんでした。</p>`;
 return `<div class="section-title"><h3>共通点・相違点の自動整理</h3><span class="tiny muted">記録データの一致・差分を集計</span></div>
 <div class="insight-grid">
  <article class="insight-card"><h4>全記録に共通して出たカード</h4>${pills(commonCards,"same")}</article>
  <article class="insight-card"><h4>複数の記録に出たカード</h4>${recurringCards.length?`<div class="insight-pills">${recurringCards.map(x=>`<span class="insight-pill">${esc(x.name)} · ${x.count}/${selected.length}件</span>`).join("")}</div>`:`<p class="muted">複数の記録に重複したカードはありません。</p>`}</article>
  <article class="insight-card"><h4>共通するスート・アルカナ</h4>${pills([...sharedArcana,...sharedSuits],"same")}</article>
  <article class="insight-card"><h4>同じ位置でカードが変わった箇所</h4>${changedPositions.length?changedPositions.map(x=>`<div class="insight-section"><span class="insight-pill diff">${esc(x.position)}</span><p>${x.cards.map(esc).join("<br>")}</p></div>`).join(""):`<p class="muted">比較できる同じ位置でカードの変化はありません。</p>`}</article>
  <article class="insight-card"><h4>同じ位置に残ったカード</h4>${sameCardPositions.length?sameCardPositions.map(x=>`<span class="insight-pill same">${esc(x.position)}：${esc(x.name)}</span>`).join(" "):`<p class="muted">同じカードが同じ位置に残った箇所はありません。</p>`}</article>
  <article class="insight-card"><h4>正逆が変わった位置</h4>${orientationChanges.length?orientationChanges.map(x=>`<div class="insight-section"><span class="insight-pill diff">${esc(x.position)}</span><p>${x.values.map(esc).join("<br>")}</p></div>`).join(""):`<p class="muted">正逆の変化は見つかりませんでした。</p>`}</article>
 </div>
 <p class="footer-note">この整理はカードID・配置位置・正逆・スートの一致を機械的に比較したものです。質問や解釈文の意味をAIが判定したものではありません。</p>`;
}

function renderComparison(){
 const selected=selectedCompareIds.map(id=>state.readings.find(r=>r.id===id)).filter(Boolean);
 const enough=selected.length>=2;
 let table="";
 if(enough){
  const keys=[];
  const keysByReading=new Map(selected.map(r=>[r.id,comparisonKeys(r.cards)]));
  selected.forEach(r=>keysByReading.get(r.id).forEach(k=>{if(!keys.includes(k))keys.push(k);}));
  const heads=selected.map(r=>`<th><div>${esc(r.date||"日付未登録")}</div><div style="font-weight:500;margin-top:4px">${esc(r.question||"質問未入力")}</div><div class="compare-cell-meta">${esc(r.theme||"テーマ未設定")} · ${esc(r.spread||"スプレッド未設定")}</div></th>`).join("");
  const rows=keys.map(k=>{
   const cells=selected.map(r=>{
    const cardIndex=keysByReading.get(r.id).indexOf(k);
    const c=cardIndex>=0?r.cards[cardIndex]:null;
    if(!c)return `<td class="compare-diff"><span class="muted">該当カードなし</span></td>`;
    return `<td><div class="compare-cell-card">${esc(cardMap[c.id]?.name||"不明なカード")}</div><div class="compare-cell-meta">${orientName(c.orientation)} · ${esc(typeName(c.type))}</div>${c.interpretation?`<div class="compare-cell-note">${esc(c.interpretation)}</div>`:`<div class="compare-cell-meta">個別解釈なし</div>`}</td>`;
   }).join("");
   return `<tr><td><strong>${esc(comparisonPositionLabel(k))}</strong><div class="compare-cell-meta">${esc(typeName(k.split("::")[0]))}</div></td>${cells}</tr>`;
  }).join("");
  const summaries=selected.map(r=>`<article><div class="record-title">${esc(r.question||"質問未入力")}</div><div class="record-meta">${esc(r.date||"日付未登録")}</div><hr><div class="tiny" style="white-space:pre-wrap">${esc(r.summary||"総合解釈は未登録")}</div>${r.notes?`<div class="tiny muted" style="white-space:pre-wrap;margin-top:9px">${esc(r.notes)}</div>`:""}</article>`).join("");
  const noteKey=comparisonSetKey(selected),savedComparisonNote=state.comparisonNotes?.[noteKey]||"";
  table=`${comparisonInsights(selected)}<div class="section-title"><h3>カード配置の比較</h3><span class="tiny muted">${selected.length}件を比較中</span></div><div class="compare-result"><table class="compare-table"><thead><tr><th>位置</th>${heads}</tr></thead><tbody>${rows}</tbody></table></div><div class="section-title" style="margin-top:18px"><h3>総合解釈・メモ</h3></div><div class="compare-summary">${summaries}</div>
  <div class="panel panel-pad" style="margin-top:14px"><div class="section-title"><h3>比較考察を保存</h3><span class="tiny muted">この記録セットに紐づきます</span></div><textarea id="comparison-note" placeholder="共通している流れ、変化した点、自分なりの気づきなどを記録…" rows="5">${esc(savedComparisonNote)}</textarea><div class="toolbar" style="margin-top:9px"><button class="btn gold" data-action="save-comparison-note">比較考察を保存</button></div></div>`;
 }
 return `<div class="view-head"><div><div class="eyebrow">READING COMPARISON</div><h2>リーディング比較</h2><p class="subtitle">過去の展開を並べ、カード・位置・正逆・解釈の違いを確認します。</p></div><span class="status">2〜3 RECORDS</span></div>
 <div class="compare-layout"><section class="panel panel-pad"><div class="section-title"><h3>比較する記録を選択</h3><span class="tiny muted">${selected.length}/3件</span></div>
 <div class="field"><label>質問・テーマ・日付で検索</label><input id="compare-search" value="${esc(compareFilter)}" placeholder="例：恋愛、行動、2026-10"></div>
 <div id="compare-candidates" class="compare-candidates">${renderCompareCandidates()}</div>
 <div class="toolbar" style="margin-top:13px"><button class="btn small" data-action="clear-compare">選択解除</button><button class="btn small primary" data-action="run-compare" ${enough?"":"disabled"}>比較を表示</button></div>
 <p class="footer-note">2〜3件を選択できます。比較対象は保存済みの記録です。質問文が似ている記録を検索して選ぶこともできます。</p></section>
 <section class="panel panel-pad">${enough?table:`<div class="empty"><div style="font-size:25px;margin-bottom:8px">⇄</div><strong>比較する記録を2件以上選んでください</strong><br>左側の一覧から比較したいリーディングを選択すると、カード配置と解釈を並べて確認できます。</div>`}</section></div>
 <p class="footer-note">比較は記録内容の差分を見やすく表示する機能です。カードの変化だけから現実の状況が変化したと断定するものではありません。</p>`;
}


function renderGuide(){
 const spreadList=SPREAD_TEMPLATES.map(t=>`<li><strong>${esc(t.name)}</strong>：${t.positions.map(esc).join(" → ")}</li>`).join("");
 return `<div class="view-head"><div><div class="eyebrow">READING GUIDE</div><h2>読み方ガイド</h2><p class="subtitle">基本の読み方とスプレッドの型。断定ではなく、読みとして使うための手引きです。</p></div></div>
 <div class="guide-grid">
 <section class="panel panel-pad guide-card"><h3>基本の手順</h3><ol>
 <li>質問を一つに絞る（「どうなるか」より「どう向き合うか」が読みやすい）</li>
 <li>シャッフルしながら質問を思い浮かべる</li>
 <li>スプレッドの位置に沿ってカードを置く</li>
 <li>まず全体の印象（大アルカナの多さ、スートの偏り、正逆の比率）を見る</li>
 <li>位置の意味 × カードの意味で一枚ずつ読む</li>
 <li>カード同士の流れをつなげて、最後に一文でまとめる</li></ol></section>
 <section class="panel panel-pad guide-card"><h3>質問の立て方</h3><ul>
 <li>はい／いいえで終わる質問は避け、状況・課題・助言を聞く形にする</li>
 <li>期間を区切ると読みが具体化する（今月、今の仕事など）</li>
 <li>相手の気持ちを断定する読み方はせず、関係性の流れとして読む</li>
 <li>同じ質問を繰り返し引かない。記録して時間を置く</li></ul></section>
 <section class="panel panel-pad guide-card"><h3>正位置と逆位置</h3><ul>
 <li>正位置：カードの力が素直に、外向きに働いている</li>
 <li>逆位置：滞り、過剰、不足、内向き、または「まだ表れていない」形</li>
 <li>逆位置＝悪い意味とは限らない。流れの向きとして読む</li>
 <li>逆位置が多い展開は、停滞や見直しの時期を示しやすい</li></ul></section>
 <section class="panel panel-pad guide-card"><h3>カードの種類</h3><ul>
 <li><strong>大アルカナ（22枚）</strong>：人生の大きなテーマや転機。多いほど重要な局面</li>
 <li><strong>ワンド</strong>：情熱・行動・仕事の熱量</li>
 <li><strong>カップ</strong>：感情・関係・直感</li>
 <li><strong>ソード</strong>：思考・言葉・対立</li>
 <li><strong>ペンタクル</strong>：現実・お金・身体・生活基盤</li>
 <li><strong>コートカード</strong>：人物、またはその姿勢・態度として読む</li></ul></section>
 <section class="panel panel-pad guide-card"><h3>数字の流れ（小アルカナ）</h3><ul>
 <li>エース：始まりの種／2：選択とバランス／3：広がり</li>
 <li>4：安定と固着／5：変化と摩擦／6：調和と回復</li>
 <li>7：評価と挑戦／8：加速と集中／9：成熟</li>
 <li>10：完成と責任。スートのテーマと組み合わせて読む</li></ul></section>
 <section class="panel panel-pad guide-card"><h3>組み合わせの読み方</h3><ul>
 <li>隣り合うカードは「原因→結果」「現状→助言」の流れでつなげる</li>
 <li>同じスート・同じ数字が重なったら、そのテーマが強調されている</li>
 <li>明るいカードと重いカードが混ざる場合は、両面があると読む</li>
 <li>最後の位置（結果・助言）を全体の着地点にする</li>
 <li>しっくりこない読みは無理に合わせず、記録して後で振り返る</li></ul></section>
 </div>
 <section class="panel panel-pad guide-card" style="margin-top:14px"><h3>スプレッドテンプレート</h3>
 <p>リーディング編集画面で選ぶと、位置名入りのカード行が自動で用意されます。</p><ul>${spreadList}</ul></section>
 <section class="panel panel-pad guide-card" style="margin-top:14px"><h3>まとめ方と注意</h3><ul>
 <li>総合解釈は「現状は○○、鍵は○○、助言は○○」の形にすると後で読み返しやすい</li>
 <li>占いは未来の断定ではなく、視点を得るための読みとして扱う</li>
 <li>健康・法律・大きな金銭判断は専門家の確認を優先する</li>
 <li>カードライブラリの「読み方の基本」と個人解釈を併せて、自分用の辞書に育てる</li></ul></section>`;
}

function renderAbout(){
 return `<div class="view-head"><div><div class="eyebrow">DATA & SETTINGS</div><h2>データ・設定</h2><p class="subtitle">端末内保存、バックアップ、アプリの状態を管理します。</p></div></div>
 ${renderVaultSettings()}<div class="panel panel-pad"><div class="section-title"><h3>保存状態</h3><span class="tag upright">${esc(storageMode)}</span></div>
 ${plaintextResidueWarning?'<div class="vault-alert" style="margin:10px 0">旧版の平文コピーがブラウザ保存領域に残っている可能性があります。暗号化バックアップを確保し、端末のサイトデータから旧版の保存領域を個別に確認してください。サイトデータ全消去は暗号化データも削除するため避けてください。</div>':''}
 <p class="subtitle">${vaultEnabled?"暗号化ボルトで保護されたデータをこの端末内へ保存します。データ本文はサーバーへ送信しません。":"記録データはIndexedDBを優先して、このブラウザ／端末内に保存します。サーバーへ自動送信しません。"}</p>
 <div class="grid-stats" style="margin-top:15px">${statCard("リーディング",state.readings.length+"件","現在の保存データ")}${statCard("個人解釈",Object.keys(state.personal).length+"枚分","メモを登録したカード")}${statCard("比較考察",Object.keys(state.comparisonNotes||{}).length+"件","比較セットごとのメモ")}${statCard("カードマスター","78枚","大アルカナ22 · 小アルカナ56")}</div>
 <div id="storage-usage" class="tiny muted">ブラウザの保存領域を確認しています…</div>
 <div class="settings-actions"><button class="btn gold" id="persist-storage-btn">保存領域の保持を要求</button><button class="btn" id="export-btn-2">${vaultEnabled?"暗号化バックアップ":"JSONバックアップ"}</button><button class="btn" id="import-btn-2">JSONを復元</button><button class="btn" id="export-csv-btn">CSVを書き出す</button></div>
 <div class="install-hint"><strong>端末間で使うには</strong><br>この段階ではPCとスマホは別々の保存領域です。JSONバックアップを使って移行できます。自動同期は未実装です。</div>
 <hr><h3 style="font-size:14px">現在のセキュリティと制限</h3><ul class="tiny muted" style="padding-left:19px;line-height:1.9">
 <li>${vaultEnabled?"IndexedDBには暗号文と鍵ラップ情報を保存します。ロック中は記録本文をメモリに読み込みません。":"IndexedDB／localStorageのデータは暗号化されていません。共有端末では利用しないでください。"}</li>
 <li>ブラウザのデータ消去や端末故障で失われる可能性があります。定期的にJSONバックアップを別の場所へ保管してください。</li>
 <li>クラウド同期、アカウント認証、端末間同期は未実装です。${vaultEnabled?"Recovery Keyはローカルの暗号化ボルトを復旧するためのものです。":"クライアント側暗号化は未設定です。"}</li>
 <li>オフライン起動は、HTTPSまたはlocalhostで一度アクセスし、Service Workerのキャッシュが完了した後に利用できます。</li>
 <li>カードの標準意味は学習用の簡易キーワードです。特定流派の完全な解説ではありません。</li></ul>
 <hr><h3 style="font-size:14px">バージョン情報</h3><p class="tiny muted">TAROT ARCHIVE v${APP_VERSION}</p><ul class="tiny muted" style="padding-left:19px;line-height:1.9">${CHANGELOG.map(([v,d,note])=>`<li><strong>v${v}</strong>（${d}）：${esc(note)}</li>`).join("")}</ul><hr><button class="btn danger" data-action="reset-data">この端末の記録・個人解釈を初期化</button></div>`;
}
function bindViewEvents(){
 document.querySelectorAll("[data-action]").forEach(el=>el.addEventListener("click",e=>handleAction(e.currentTarget.dataset.action,e.currentTarget)));
 document.querySelectorAll("[data-select-card]").forEach(el=>el.addEventListener("click",()=>{selectedCard=el.dataset.selectCard;render();}));
 document.querySelectorAll("[data-library-filter]").forEach(el=>el.addEventListener("click",()=>{libraryFilter=el.dataset.libraryFilter;render();}));
 document.querySelectorAll("[data-art-style]").forEach(el=>el.addEventListener("click",()=>{artStyle=el.dataset.artStyle;try{localStorage.setItem("tarot_art_style",artStyle)}catch{} render();}));
 document.querySelectorAll("[data-open-reading]").forEach(el=>el.addEventListener("click",()=>openReading(el.dataset.openReading)));
 document.querySelectorAll("[data-select-reading]").forEach(el=>el.addEventListener("click",()=>{selectedReading=el.dataset.selectReading;render();}));
 document.querySelectorAll("[data-edit-reading]").forEach(el=>el.addEventListener("click",()=>openEditor(state.readings.find(r=>r.id===el.dataset.editReading))));
 document.querySelectorAll("[data-delete-reading]").forEach(el=>el.addEventListener("click",()=>deleteReading(el.dataset.deleteReading)));
 document.querySelectorAll("[data-zoom-card]").forEach(el=>el.addEventListener("click",()=>{const c=cardMap[el.dataset.zoomCard];const box=document.createElement("div");box.className="lightbox";box.innerHTML=cardImgSrc(c)?`<img src="${cardImgSrc(c)}" alt="${esc(c.name)}のイラスト（拡大）">`:CARD_IMAGES.has(c.id)?`<img src="cards/${c.id}.webp" alt="${esc(c.name)}のイラスト（拡大）">`:cardArt(c);box.addEventListener("click",()=>box.remove());document.body.appendChild(box);}));
 document.querySelectorAll("[data-jump-card]").forEach(el=>el.addEventListener("click",()=>{selectedCard=el.dataset.jumpCard;setView("library");}));
 document.querySelectorAll("[data-compare-add]").forEach(el=>el.addEventListener("click",()=>{const id=el.dataset.compareAdd;if(!selectedCompareIds.includes(id)&&selectedCompareIds.length<3)selectedCompareIds.push(id);setView("comparison");}));
 bindCompareChecks();
 const compareSearch=document.getElementById("compare-search");
 if(compareSearch){
  let composing=false;
  const updateCompareList=()=>{const box=document.getElementById("compare-candidates");if(box){box.innerHTML=renderCompareCandidates();bindCompareChecks();}};
  compareSearch.addEventListener("compositionstart",()=>{composing=true;});
  compareSearch.addEventListener("compositionend",e=>{composing=false;compareFilter=e.target.value;updateCompareList();});
  compareSearch.addEventListener("input",e=>{compareFilter=e.target.value;if(!composing&&!e.isComposing)updateCompareList();});
 }
 const ls=document.getElementById("library-search");
 if(ls){
  let composing=false;
  ls.addEventListener("compositionstart",()=>{composing=true;});
  ls.addEventListener("compositionend",e=>{composing=false;libraryQuery=e.target.value;updateLibraryResults();});
  ls.addEventListener("input",e=>{libraryQuery=e.target.value;if(!composing&&!e.isComposing)updateLibraryResults();});
 }
 const rs=document.getElementById("reading-search");
 if(rs){
  let composing=false;
  rs.addEventListener("compositionstart",()=>{composing=true;});
  rs.addEventListener("compositionend",e=>{composing=false;readingFilter=e.target.value;updateReadingResults();});
  rs.addEventListener("input",e=>{readingFilter=e.target.value;if(!composing&&!e.isComposing)updateReadingResults();});
 }
 const ar=document.getElementById("analytics-range");if(ar)ar.addEventListener("change",e=>{analyticsRange=e.target.value;render();});
 const at=document.getElementById("analytics-theme");if(at)at.addEventListener("change",e=>{analyticsTheme=e.target.value;render();});
 const ac=document.getElementById("analytics-type");if(ac)ac.addEventListener("change",e=>{analyticsType=e.target.value;render();});
 const form=document.getElementById("reading-form");if(form)form.addEventListener("submit",saveReadingForm);
 const ex2=document.getElementById("export-btn-2");if(ex2)ex2.addEventListener("click",exportData);
 const im2=document.getElementById("import-btn-2");if(im2)im2.addEventListener("click",()=>document.getElementById("import-file").click());
 const csv2=document.getElementById("export-csv-btn");if(csv2)csv2.addEventListener("click",exportCSV);
 const persist=document.getElementById("persist-storage-btn");if(persist)persist.addEventListener("click",requestPersistentStorage);

 const setupVault=document.getElementById("vault-setup-form");
 if(setupVault)setupVault.addEventListener("submit",e=>{e.preventDefault();trackExitOperation(createVaultFromForm);});
 const changePassword=document.getElementById("vault-password-change-form");
 if(changePassword)changePassword.addEventListener("submit",e=>{e.preventDefault();trackExitOperation(changeVaultPasswordFromForm);});
 const regen=document.getElementById("vault-recovery-change-form");
 if(regen)regen.addEventListener("submit",e=>{e.preventDefault();trackExitOperation(()=>rotateRecoveryKey(document.getElementById("vault-recovery-current-password").value));});
 const backup=document.getElementById("vault-backup-btn");
 if(backup)backup.addEventListener("click",()=>exportEncryptedVaultBackup().catch(err=>toast(err.message)));
 const lockSettings=document.getElementById("vault-lock-settings-btn");
 if(lockSettings)lockSettings.addEventListener("click",()=>lockVault(false));

 if(document.getElementById("storage-usage"))refreshStorageUsage();
}
function handleAction(action,el){
 if(action==="go-readings"){setView("readings");return;}
 if(action==="go-library"){setView("library");return;}
 if(action==="go-comparison"){setView("comparison");return;}
 if(action==="run-compare"){render();return;}
 if(action==="clear-compare"){selectedCompareIds=[];render();return;}
 if(action==="save-comparison-note"){const selected=selectedCompareIds.map(id=>state.readings.find(r=>r.id===id)).filter(Boolean);if(selected.length<2)return;state.comparisonNotes=state.comparisonNotes||{};state.comparisonNotes[comparisonSetKey(selected)]=document.getElementById("comparison-note")?.value||"";persistWithMessage("比較考察を保存しました");return;}
 if(action==="new-reading"){openEditor(null);return;}
 if(action==="save-personal"){const id=el.dataset.card;state.personal[id]={upright:{keywords:document.getElementById("pu-keywords").value,note:document.getElementById("pu-note").value},reversed:{keywords:document.getElementById("pr-keywords").value,note:document.getElementById("pr-note").value}};persistWithMessage("個人解釈を保存しました");return;}
 if(action==="apply-spread-template"){const sel=document.getElementById("spread-template");const t=SPREAD_TEMPLATES.find(x=>x.id===sel?.value);if(!t)return;const box=document.getElementById("card-rows");const hasInput=[...box.querySelectorAll("textarea")].some(x=>x.value.trim());if(hasInput&&!confirm("カード行をテンプレートで置き換えますか？入力済みの解釈は消えます。"))return;const spreadInput=document.querySelector('#reading-form [name="spread"]');if(spreadInput)spreadInput.value=t.name;box.innerHTML=t.positions.map((pos,i)=>renderCardRow({id:"fool",position:pos,orientation:"unknown",type:"position",interpretation:"",reason:""},i)).join("");box.querySelectorAll('[data-action="remove-card-row"]').forEach(b=>b.addEventListener("click",e=>handleAction(e.currentTarget.dataset.action,e.currentTarget)));return;}
 if(action==="add-card-row"){const box=document.getElementById("card-rows");box.insertAdjacentHTML("beforeend",renderCardRow({id:"fool",position:"",orientation:"unknown",type:"position",interpretation:"",reason:""},box.children.length));const added=box.lastElementChild?.querySelector('[data-action="remove-card-row"]');if(added)added.addEventListener("click",e=>handleAction(e.currentTarget.dataset.action,e.currentTarget));return;}
 if(action==="remove-card-row"){const row=el.closest(".card-entry");if(document.querySelectorAll(".card-entry").length<=1){toast("最低1枚は残してください");return;}row.remove();return;}
 if(action==="cancel-editor"){editingReading=null;setView("readings");return;}
 if(action==="add-demo-data"){
  const added=addDemoReadings();state.sampleDataInstalled=true;render();persistWithMessage(added?`確認用サンプルを${added}件追加しました`:"サンプルはすでに登録済みです");return;
 }
 if(action==="remove-demo-data"){
  const demoCount=state.readings.filter(r=>(r.source||"").includes("確認用サンプル")).length;
  if(!demoCount){toast("削除するサンプルはありません");return;}
  if(confirm(`確認用サンプル${demoCount}件を削除します。通常の記録は削除されません。続けますか？`)){
   state.readings=state.readings.filter(r=>!(r.source||"").includes("確認用サンプル"));state.sampleDataInstalled=true;selectedReading=null;render();persistWithMessage("確認用サンプルを削除しました");
  }return;
 }
 if(action==="reset-data"){if(confirm("このブラウザ内のリーディング記録と個人解釈をすべて初期化します。JSONバックアップがない場合、元に戻せません。実行しますか？")){state=emptyState();selectedReading=null;selectedCompareIds=[];render();persistWithMessage("初期化しました");}return;}
}
function openReading(id){selectedReading=id;setView("readings");}
function openEditor(r){const root=document.getElementById("main");root.innerHTML=renderEditor(r);document.querySelectorAll("[data-action]").forEach(el=>el.addEventListener("click",e=>handleAction(e.currentTarget.dataset.action,e.currentTarget)));document.getElementById("reading-form").addEventListener("submit",saveReadingForm);}
function saveReadingForm(e){
 e.preventDefault();const f=e.currentTarget,fd=new FormData(f);
 const types=fd.getAll("type[]"),ids=fd.getAll("cardId[]"),orientations=fd.getAll("orientation[]"),positions=fd.getAll("position[]"),interpretations=fd.getAll("interpretation[]"),reasons=fd.getAll("reason[]");
 const cs=ids.map((id,i)=>({id,position:positions[i]||"",orientation:orientations[i]||"unknown",type:types[i]||"position",interpretation:interpretations[i]||"",reason:reasons[i]||"",order:i+1}));
 const data={id:editingReading.id||"r-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7),date:fd.get("date")||"",question:fd.get("question")||"",theme:fd.get("theme")||"",spread:fd.get("spread")||"",deck:fd.get("deck")||"",summary:fd.get("summary")||"",notes:fd.get("notes")||"",source:"",cards:cs};
 const idx=state.readings.findIndex(r=>r.id===data.id);if(idx>=0)state.readings[idx]=data;else state.readings.unshift(data);
 selectedReading=data.id;editingReading=null;view="readings";document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.view===view));render();persistWithMessage("リーディングを保存しました");
}
function deleteReading(id){
 const r=state.readings.find(x=>x.id===id);if(!r)return;
 if(confirm(`「${r.question||"質問未入力"}」を削除しますか？`)){
  state.readings=state.readings.filter(x=>x.id!==id);
  Object.keys(state.comparisonNotes||{}).forEach(key=>{if(key.split("::").includes(id))delete state.comparisonNotes[key];});
  selectedCompareIds=selectedCompareIds.filter(x=>x!==id);
  selectedReading=null;render();persistWithMessage("記録を削除しました");
 }
}
function downloadBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);}
async function exportData(){
 if(vaultEnabled){try{await exportEncryptedVaultBackup();}catch(err){toast(err.message||"バックアップに失敗しました");}return;}
 const payload={app:"TAROT ARCHIVE",formatVersion:2,exportedAt:new Date().toISOString(),data:normalizeState(state)};
 downloadBlob(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}),`tarot-archive-backup-${new Date().toISOString().slice(0,10)}.json`);
 toast("JSONバックアップを書き出しました");
}
function csvCell(value){let text=String(value??"");if(/^[\s]*[=+@\-]/.test(text))text="'"+text;return '"'+text.replace(/"/g,'""')+'"';}
function exportCSV(){const rows=[["記録ID","日付","質問","テーマ","スプレッド","デッキ","カード順","配置","カード","正逆","分類","個別解釈","補足","総合解釈","メモ"]];state.readings.forEach(r=>{(r.cards||[]).forEach((c,i)=>rows.push([r.id,r.date,r.question,r.theme,r.spread,r.deck,(c.order||i+1),c.position,cardMap[c.id]?.name||c.id,orientName(c.orientation),typeName(c.type),c.interpretation,c.reason,r.summary,r.notes]));if(!(r.cards||[]).length)rows.push([r.id,r.date,r.question,r.theme,r.spread,r.deck,"","","","","","","",r.summary,r.notes]);});const csv="\uFEFF"+rows.map(row=>row.map(csvCell).join(",")).join("\r\n");downloadBlob(new Blob([csv],{type:"text/csv;charset=utf-8"}),`tarot-archive-readings-${new Date().toISOString().slice(0,10)}.csv`);toast("CSVを書き出しました");}
function mergeStates(current,incoming){
 const byId=new Map(current.readings.map(r=>[r.id,r]));
 incoming.readings.forEach(r=>byId.set(r.id,r));
 const personal={...current.personal};
 Object.entries(incoming.personal||{}).forEach(([cardId,value])=>{
  const existing=personal[cardId]&&typeof personal[cardId]==="object"?personal[cardId]:{};
  const next={...existing};
  ["upright","reversed"].forEach(direction=>{
   if(value&&Object.prototype.hasOwnProperty.call(value,direction)){
    next[direction]=value[direction];
   }
  });
  personal[cardId]=next;
 });
 return normalizeState({
  readings:[...byId.values()],
  personal,
  comparisonNotes:{...current.comparisonNotes,...incoming.comparisonNotes},
  sampleDataInstalled:true
 });
}
function importData(file){
 if(file.size>50*1024*1024){alert("ファイルが大きすぎます（上限50MB）。");return;}
 const reader=new FileReader();
 exitOperations++;
 reader.onload=async()=>{
  const previousState=state,wasBlocked=storageBlocked;
  try{
   const parsed=JSON.parse(reader.result);
   if(parsed&&parsed.format==="tarot-archive-encrypted-vault"){
    await importEncryptedVaultBackup(parsed);return;
   }
   if(vaultEnabled&&!vaultUnlocked)throw new Error("このボルトはロック中です。暗号化バックアップを読み込むか、先に解除してください。");
   const raw=parsed.data||parsed;
   if(!raw||!Array.isArray(raw.readings)||typeof raw.personal!=="object")throw new Error("format mismatch");
   if(Number(parsed.formatVersion)>2)throw new Error("unsupported future backup version");
   const incoming=normalizeState(raw);
   const replace=confirm("現在のデータを置き換えますか？\\n\\nOK：置き換える\\nキャンセル：既存データへ統合する（同じIDは読み込んだ内容で更新）");
   if(!replace&&wasBlocked)return;
   state=replace?incoming:mergeStates(state,incoming);
   selectedReading=null;selectedCompareIds=[];
   const saveMode=await saveState();
   if(saveMode==="error")throw new Error("保存に失敗しました");
   storageBlocked=false;document.querySelectorAll(".nav-btn").forEach(button=>{button.disabled=false;});
   render();toast(replace?"バックアップを復元しました":"バックアップを既存データへ統合しました");
  }catch(err){
   state=previousState;storageBlocked=wasBlocked;
   if(storageBlocked)renderStorageBlocked();else if(vaultEnabled&&!vaultUnlocked)renderVaultLocked();else render();
   console.error(err);
   alert(err.message==="unsupported future backup version"?
    "このバックアップは新しい形式です。このアプリの更新版で読み込んでください。":
    (err.message||"読み込みまたは保存に失敗しました。ファイル形式と保存領域を確認してください。"));
  }finally{exitOperations--;}
 };
 reader.onerror=()=>{exitOperations--;alert("ファイルを読み込めませんでした。");};
 reader.onabort=()=>{exitOperations--;};
 try{reader.readAsText(file);}catch(err){exitOperations--;alert("ファイルを読み込めませんでした。");}
}
async function requestPersistentStorage(){const el=document.getElementById("storage-usage");if(!navigator.storage?.persist){toast("このブラウザでは永続化要求に対応していません");return;}try{const granted=await navigator.storage.persist();toast(granted?"ブラウザに保存領域の保持が許可されました":"ブラウザは保存領域の保持を許可しませんでした");if(el)refreshStorageUsage();}catch(e){toast("保存領域の状態を確認できませんでした");}}
async function refreshStorageUsage(){const el=document.getElementById("storage-usage");if(!el)return;if(!navigator.storage?.estimate){el.textContent="保存領域の使用量はこのブラウザでは確認できません。";return;}try{const q=await navigator.storage.estimate(),used=q.usage||0,quota=q.quota||0,fmt=n=>n>1048576?(n/1048576).toFixed(1)+" MB":(n/1024).toFixed(0)+" KB",pct=quota?Math.min(100,used/quota*100):0;el.innerHTML=`保存領域の推定使用量：${fmt(used)} / ${quota?fmt(quota):"不明"}<div class="storage-progress"><span style="width:${pct.toFixed(1)}%"></span></div>`;}catch(e){el.textContent="保存領域の使用量を取得できませんでした。";}}
document.getElementById("lock-vault-btn").addEventListener("click",()=>lockVault(false));
document.getElementById("export-btn").addEventListener("click",exportData);
document.getElementById("import-btn").addEventListener("click",()=>document.getElementById("import-file").click());
document.getElementById("csv-btn").addEventListener("click",exportCSV);
document.getElementById("import-file").addEventListener("change",e=>{if(e.target.files[0])importData(e.target.files[0]);e.target.value="";});
let deferredInstallPrompt=null;const installButton=document.getElementById("install-app-btn");
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();deferredInstallPrompt=event;installButton.hidden=false;});
installButton.addEventListener("click",async()=>{if(!deferredInstallPrompt){alert("ブラウザのメニューから「アプリをインストール」または「ホーム画面に追加」を選んでください。");return;}deferredInstallPrompt.prompt();await deferredInstallPrompt.userChoice;deferredInstallPrompt=null;installButton.hidden=true;});
window.addEventListener("appinstalled",()=>{installButton.hidden=true;toast("TAROT ARCHIVEをインストールしました");});
function updateConnectionStatus(){
 const el=document.getElementById("connection-status");if(!el)return;
 if(vaultEnabled){el.textContent=recoveryPendingCode?"暗号化ボルト · 保管確認中":vaultUnlocked?"暗号化ボルト · 解除済み":"暗号化ボルト · ロック中";return;}
 el.textContent=navigator.onLine?"端末内保存 · オンライン":"端末内保存 · オフライン";
}
window.addEventListener("online",updateConnectionStatus);window.addEventListener("offline",updateConnectionStatus);
if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1")){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(err=>console.warn("Service Worker registration failed",err)));}

function renderStorageBlocked(){
 document.querySelectorAll(".nav-btn").forEach(button=>{button.disabled=true;});
 const root=document.getElementById("main");
 root.innerHTML=`<div class="panel panel-pad" style="margin-top:18px">
  <div class="eyebrow">RECOVERY REQUIRED</div>
  <h2>保存データベースに接続できません</h2>
  <p class="subtitle">${esc(saveError||"データを安全に読み込めませんでした。")}</p>
  <p>誤って空の記録で既存データを上書きしないよう、通常画面を停止しています。ブラウザのストレージ設定を確認して再試行するか、以前に書き出したJSONバックアップを読み込んでください。</p>
  <div class="settings-actions">
   <button class="btn gold" id="retry-storage-btn">接続を再試行</button>
   <button class="btn" id="recovery-import-btn">JSONバックアップを読み込む</button>
  </div>
  <p class="tiny muted">この状態では新しい空の記録を保存しません。</p>
 </div>`;
 document.getElementById("retry-storage-btn").addEventListener("click",async()=>{
  storageBlocked=false;await trackExitOperation(initializeStorage);
  if(storageBlocked){renderStorageBlocked();return;}
  document.querySelectorAll(".nav-btn").forEach(button=>{button.disabled=false;});
  render();
 });
 document.getElementById("recovery-import-btn").addEventListener("click",()=>document.getElementById("import-file").click());
}
window.addEventListener("beforeunload",event=>{
 if(pendingSaves>0||(vaultUnlocked&&document.getElementById("reading-form"))){event.preventDefault();event.returnValue="";}
});
async function boot(){
 await initializeStorage();
 document.getElementById("save-indicator").textContent=saveError||"保存準備完了";
 updateConnectionStatus();
 if(vaultEnabled&&!vaultUnlocked){renderVaultLocked(saveError);return;}
 if(storageBlocked){renderStorageBlocked();return;}
 render();
 if(vaultEnabled&&vaultUnlocked){setVaultHeader(false);startVaultAutoLock();}
 if(storageMode.includes("互換")||storageMode.includes("予備")||storageMode.includes("退避")){
  toast("予備保存モードです。バックアップをおすすめします。");
 }
}

["pointerdown","keydown","touchstart"].forEach(name=>document.addEventListener(name,noteVaultActivity,{passive:true,capture:true}));
document.addEventListener("visibilitychange",()=>{
 if(!exitBusy&&document.visibilityState==="visible"&&vaultEnabled&&vaultUnlocked){
  if(Date.now()-lastVaultActivity>=AUTO_LOCK_MS)lockVault(true);else startVaultAutoLock();
 }
});

// Exit: wait for persisted data, guard active editors/crypto, then close or show a safe fallback.
async function trackExitOperation(operation){
 exitOperations++;
 try{return await operation();}finally{exitOperations--;}
}
async function exitArchive(){
 const button=document.getElementById("exit-app-btn");
 if(exitBusy||button.disabled)return;
 if(recoveryPendingCode){toast("Recovery Keyを保管してから退出してください");return;}
 if(document.getElementById("reading-form")){toast("編集中の記録を保存またはキャンセルしてから退出してください");return;}
 if(exitOperations>0||document.querySelector("#main form button[type=submit]:disabled")){
  toast("処理が完了してから退出してください");return;
 }
 if(!confirm("保存済みの記録は保持します。未保存の入力は破棄されます。退出しますか？"))return;
 const app=document.querySelector(".app");
 exitBusy=true;button.disabled=true;app.inert=true;clearTimeout(autoLockTimer);
 let completed=false;
 try{
  await saveChain;
  if(lastSaveFailed)throw new Error("保存を確認できません。退出を保留しました。");
  if(vaultEnabled&&vaultUnlocked){
   await lockVault(false);
   if(vaultUnlocked)throw new Error("ボルトをロックできません。退出を保留しました。");
  }
  if(lastSaveFailed||pendingSaves>0)throw new Error("保存を確認できません。退出を保留しました。");
  app.hidden=true;
  const panel=document.getElementById("exit-screen");
  panel.hidden=false;document.getElementById("exit-heading").focus();
  completed=true;
  try{window.close();}catch(err){console.warn("Window close unavailable:",err);}
 }catch(err){toast(err.message||"退出できませんでした。");}
 finally{
  if(!completed){exitBusy=false;button.disabled=false;app.inert=false;if(vaultEnabled&&vaultUnlocked)startVaultAutoLock();}
 }
}
document.getElementById("exit-app-btn").addEventListener("click",exitArchive);
document.getElementById("restart-app-btn").addEventListener("click",()=>location.reload());
boot().then(()=>{document.getElementById("exit-app-btn").disabled=false;}).catch(err=>{console.error(err);toast("初期化が完了しませんでした。画面を再読み込みしてください。");});
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelector(".lightbox")?.remove();});
