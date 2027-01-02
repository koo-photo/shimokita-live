const fs=require('fs');
const src=fs.readFileSync(__dirname+'/data_src.js','utf8');
const {V,E}=new Function(src+';return {V,E};')();
const LP=null;
const events=E.map(e=>{let date;if(/^\d{4}-/.test(e.d))date=e.d;else{const [m,d]=e.d.split('-').map(Number);const y=m>=12?2026:2027;date=`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`}
  const o={date,venue:e.v,title:e.t};
  for(const [k,n] of [['o','open'],['s','start'],['a','adv'],['dr','door'],['n','note'],['tk','ticket'],['f','format']]) if(e[k]!=null&&e[k]!=='') o[n]=e[k];
  o.lineup=e.b?e.b.split('|'):[]; if(e.x)o.more=true; if(e.so)o.soldOut=true; return o});
const out={updated:new Date(Date.now()+9*3600e3).toISOString().slice(0,10),note:"各会場の公式スケジュールから取得",venues:V,events};
fs.writeFileSync(__dirname+'/events.json',JSON.stringify(out,null,1));
console.log(V.length,'venues',events.length,'events');
// ---- ジャンルタグ（確認できたバンドのみ。未登録はジャンル判定から外す） ----
const G={
 punk:["去勢","HAWAIIAN6","OLEDICKFOGGY","HOTSQUALL","GOOD4NOTHING","四星球","IdolPunch","THE FOREVER YOUNG","BOMB FACTORY","バックドロップシンデレラ"],
 rock:["東京、君がいない街","みじんこらっく","「夜と同時に、動き出す。」","ベターユース","akebono","kogare","月追う彼方","3markets[ ]","Sundae May Club","THURSDAY’S YOUTH","LEEVELLES","the paddles","anewhite","Absolute area","Bentham","Panorama Panama Town","The Cheserasera","ビレッジマンズストア","シナリオアート","nano.RIPE","そこに鳴る"],
 emo:["そこに鳴る","スランプガール"],
 alt:["noodles","ナカコー"],
 pop:["カノエラナ","Sundae May Club","LEEVELLES","KONCOS","ポップしなないで","a子","トモフスキー","nano.RIPE","ONIGAWARA","シナリオアート"],
 dance:["group_inou","Bentham","Panorama Panama Town","ONIGAWARA","バックドロップシンデレラ"],
 acoustic:["カノエラナ","小林私","藤井一彦","上野大樹","トモフスキー"],
 idol:["さとりモンスター","ゆるめるモ！","BELLRING少女ハート","LiVS","二丁目の魁カミングアウト"]
};
const tags={};for(const[g,arr] of Object.entries(G))for(const n of arr)(tags[n]=tags[n]||[]).push(g);
// Eggs等で調べたジャンル（research/*.tsv: バンド名\tジャンルコード(,区切り)\t出典）
const rsrc={};
if(fs.existsSync(__dirname+'/research'))for(const f of fs.readdirSync(__dirname+'/research').filter(f=>f.endsWith('.tsv')))for(const l of fs.readFileSync(__dirname+'/research/'+f,'utf8').split('\n')){const [n,c,src]=l.split('\t');if(!n||!c||tags[n])continue;tags[n]=c.split(',').filter(Boolean);rsrc[n]=src||'Eggsのジャンル登録'}
const j=JSON.parse(fs.readFileSync(__dirname+'/events.json','utf8'));
j.genres={rock:"ロック・ギターロック",emo:"エモ・激情",alt:"オルタナ・轟音",pop:"ポップ・歌もの",punk:"パンク・メロコア",dance:"ダンス・ニューウェーブ",acoustic:"弾き語り・アコースティック",loud:"ラウド・メタル",idol:"アイドル"};
j.bandTags=tags;
// サイト設定：製作者情報・収益化（PICK UP枠／応援リンク／Amazonアソシエイト）。空欄のものはサイトに表示されない
j.site={creator:{name:"カメラマンこうへい",handle:"_koo_photo_",instagram:"https://www.instagram.com/_koo_photo_/",x:"https://x.com/_koo_photo_",web:"https://koo-photo.jimdosite.com"},
 pickup:[{event:"2027-01-15|daisy|『phos』 vol.1",label:"製作者の主催企画",text:"ジャンルも活動エリアも違うアーティストを「光」として集める企画、第1回。"},
  {event:"2027-01-27|flowers|超超音波界隈vol.4",text:"平日夜のFlowers Loftで4組。1/15の『phos』にも出るCARAMEL CANDiDが出演。22歳以下は学割2,500円。"}], // 例: {"event":"2026-12-24|shelter|タイトル","text":"紹介文"} または {"band":"バンド名","text":"紹介文"}。表示時に「PR」と明記
 listing:{pickupPrice:"",email:"koo.photo.0116@gmail.com"},gaId:"G-R6NFQ67VX4", // ピックアップ枠の料金表示・依頼を受けるメール（空欄ならDM案内のみ）
 supportUrl:"", // OFUSE・Buy Me a Coffee などのURL
 amazonTag:"" // Amazonアソシエイトのトラッキングタグ（例: xxxx-22）
};
j.bandSrc=Object.assign(rsrc,{"東京、君がいない街":"タワーレコードの紹介（スリーピースロックバンド）","みじんこらっく":"Real Soundのインタビュー（3ピースガールズバンド）","「夜と同時に、動き出す。」":"公式Xのプロフィール（ロックバンド）","ベターユース":"公式Xのプロフィール（4ピースロックバンド）","akebono":"公式Xのプロフィール（スリーピースロックバンド）","kogare":"公式Xのプロフィール（ガールズロックバンド）","月追う彼方":"公式Xのプロフィール（スリーピースロックバンド）","スランプガール":"公式Xのプロフィール（emo-cute band）","去勢":"公式Xのプロフィール（Girls Cyber Punk Band）"});
fs.writeFileSync(__dirname+'/events.json',JSON.stringify(j,null,1));
console.log('tagged',Object.keys(tags).length);
require('./infer.js');
require('./extras.js');
require('./embed.js');
