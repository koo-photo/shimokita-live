const V=[
 {id:"shelter",name:"SHELTER",url:"https://www.loft-prj.co.jp/schedule/shelter/schedule"},
 {id:"que",name:"CLUB Que",url:"https://clubque.net/schedule/"},
 {id:"basement",name:"BASEMENTBAR",url:"https://toos.co.jp/basementbar/"},
 {id:"three",name:"THREE",url:"https://toos.co.jp/3/"},
 {id:"440",name:"440",url:"https://440.tokyo/schedule/"},
 {id:"daisy",name:"DaisyBar",url:"https://daisybar.jp/schedule/"},
 {id:"era",name:"ERA",url:"https://s-era.jp/schedule"},
 {id:"mosaic",name:"MOSAiC",url:"https://mu-seum.co.jp/202612.html"},
 {id:"waver",name:"WAVER",url:"https://waverwaver.net/category/schedule/2026%e5%b9%b412%e6%9c%88/"},
 {id:"reg",name:"ReG",url:"https://www.reg-r2.com/schedule/"},
 {id:"flowers",name:"Flowers Loft",url:"https://www.loft-prj.co.jp/schedule/flowersloft/schedule"},
 {id:"shangrila",name:"シャングリラ",url:"https://www.shan-gri-la.jp/tokyo/category/schedule/"}
];
const FL="https://www.loft-prj.co.jp/schedule/flowersloft/";
const SH="https://www.loft-prj.co.jp/schedule/shelter/",QU="https://clubque.net/schedule/",LP="https://livepocket.jp/e/";
// d:日付 v:会場 t:タイトル o/s:開場/開演 a:前売 dr:当日 n:補足 b:出演(|区切り) tk:チケット/詳細URL so:売切 f:形式上書き x:出演者が多く省略あり
const E=[
 {d:"12-18",v:"mosaic",t:"wagamama 自主企画ライブ『one year later』",o:"18:45",s:"19:15",a:4000,dr:4500,n:"U25 ¥2,000",b:"wagamama|Wisteria",tk:LP+"z5_y8"},
 {d:"12-19",v:"mosaic",t:"The Docci presents『CHARGE FESTIVAL 2026』",o:"12:30",a:4000,n:"学割 ¥3,000・会場：MOSAiC／シャングリラ／近松／DaisyBar・出演者多数",b:"",f:"fes",tk:LP+"chargefestival_2026"},
 {d:"12-20",v:"mosaic",t:"Drawry.主催イベント「Dear, Christmas」",o:"11:15",s:"11:40",a:2000,dr:2500,b:"Drawry.",tk:"https://ticketdive.com/event/Dear_Christmas"},
 {d:"12-20",v:"mosaic",t:"やないも。初ワンマンライブ【全身全霊HIMMEL】",o:"18:00",s:"19:00",so:1,b:"やないも。"},
 {d:"12-21",v:"mosaic",t:"Kudos Vein pre. 文明再演TOUR AFTER PARTY",o:"18:00",s:"18:30",a:0,n:"入場無料（+2D ¥1,400）",b:"Kudos Vein|パキルカ|永Q結社",x:1,tk:LP+"nxoud"},
 {d:"12-22",v:"mosaic",t:"双葉いつき生誕祭2026【怪 - まだ、誰も知らない私。】",o:"18:00",s:"19:00",a:2500,dr:3000,b:"双葉いつき|マイナーガール",tk:LP+"itsuki-bd"},
 {d:"12-23",v:"mosaic",t:"マイナーガール現体制終了ライブ",o:"18:30",s:"19:00",a:3000,dr:3500,b:"マイナーガール",tk:LP+"minor-girl26"},
 {d:"12-29",v:"mosaic",t:"COUNTDOWN MOSAiC 2026➤2027",a:0,n:"入場無料（+2D ¥1,400）",b:"akebono|EVE OF THE LAIN|UtaKata|Shawoo|東京、君がいない街|PURPLE BUBBLE|ファジーデイズ|VOI SQUARE CAT|ライティライト",x:1},
 {d:"12-30",v:"mosaic",t:"COUNTDOWN MOSAiC 2026➤2027",a:0,n:"入場無料（+2D ¥1,400）",b:"ENEMY FLECK|スランプガール|Viewtrade|フジタカコ|プライドの高い深夜のコンビニアルバイト|Blue rose paradigm|「夜と同時に、動き出す。」|レイラ",x:1},
 {d:"12-31",v:"mosaic",t:"COUNTDOWN MOSAiC 2026➤2027",a:0,n:"入場無料（+2D ¥1,400）",b:"ウマシカて|ORCALAND|kogare|tonerico|ハイドアウト|プルスタンス",x:1,f:"fes"},

 {d:"12-18",v:"waver",t:"『イロトリドリ』",o:"17:20",s:"17:40",a:2400,dr:2900,n:"U22 ¥2,000",b:"Kaoru|ARUKUHOLE|ManKind|kakuremono|無黎明|冷笑主義"},
 {d:"12-21",v:"waver",t:"『エルニーニョ？』",o:"18:30",s:"18:50",a:2500,dr:3000,b:"ナカザワ|平胤|笑福りんご|屍淫|ノブユキ"},
 {d:"12-22",v:"waver",t:"『POWERPOPUPDATE』",o:"18:00",s:"18:20",a:2500,dr:3000,n:"U22 ¥2,000",b:"朴に慄く|mzsraz|環七|イルミナス|Egg over Rice"},
 {d:"12-24",v:"waver",t:"INFINITY LIVE presents『ASTROXMAS 2026 -MERRY RED-』",o:"16:45",s:"17:45",a:3600,dr:4500,n:"MOSAiC／CLUB251／WAVER／Flowers Loftの4会場サーキット・2DAY PASSあり",b:"FOKALITE|美味しい曖昧|Payrin’s|Chalca|diig|ゆるめるモ！|alma|LUCY|じゅじゅ|スパンコールグッドタイムズ|O-VER-KiLL|Lion net girl|NINGENKYOU|キュニコ|シンダーエラ",x:1},
 {d:"12-25",v:"waver",t:"INFINITY LIVE presents『ASTROXMAS 2026 -SNOW GREEN-』",o:"16:45",s:"17:45",a:3600,dr:4500,n:"MOSAiC／CLUB251／WAVER／Flowers Loftの4会場サーキット・2DAY PASSあり",b:"SOMOSOMO|alma|雨模様のソラリス|Chalca|LUCY|YUGUREMI|8°世界が変われば、|美味しい水玉|可愛いって言わないと呪う！|開歌-かいか-|BABYTANTS|GREAT MONKEYS|キュニコ|sequel",x:1},
 {d:"12-26",v:"waver",t:"Tsubasa Kurakami『2nd ONE MAN LIVE』",o:"18:00",s:"18:45",a:3000,n:"Special ¥6,000／U18 ¥2,000",b:"Tsubasa Kurakami"},
 {d:"12-28",v:"waver",t:"『-Kiwamari tsuki-』",a:2500,dr:3000,n:"U22 ¥2,000",b:"miyufine|KAEDE|ジャパセク|きっか|佐多良哉"},
 {d:"12-30",v:"waver",t:"『COUNTDOWN WAVER 2026』",o:"14:20",s:"14:35",a:2000,b:"ManKind|Lux pipe|UNSER|トリケラトプス|Mimosa|ウミトラ|弱社男性|蝙蝠|鳥葬"},

 {d:"12-18",v:"shelter",t:"Londog pre. “Ako Christmas Live 2026”",o:"20:00",s:"20:30",a:6500,b:"a子",tk:SH+"369217"},
 {d:"12-19",v:"shelter",t:"AFTER SQUALL pre. “THE CHAOS FUTURE”",o:"12:00",s:"12:30",a:3500,dr:4000,b:"AFTER SQUALL|Bray me",tk:LP+"miu0w"},
 {d:"12-19",v:"shelter",t:"OLEDICKFOGGY One-Man Tour Winter 2026",o:"18:00",s:"19:00",a:4900,so:1,b:"OLEDICKFOGGY",tk:SH+"367266"},
 {d:"12-20",v:"shelter",t:"NINJA BOYZ PARK",o:"11:45",s:"12:15",a:2000,dr:2000,b:"NINJA BOYZ|GOOD PERV KID|CAL",tk:SH+"371166"},
 {d:"12-20",v:"shelter",t:"NOIMAGE 2nd ワンマン『AT THE SHELTER』",o:"18:00",s:"18:30",a:3500,b:"NOIMAGE",tk:SH+"366691"},
 {d:"12-21",v:"shelter",t:"Sezko Mukougawa TOUR 2026",o:"19:00",s:"19:30",a:3000,dr:3500,so:1,b:"Sezko|GOOD4NOTHING|HOTSQUALL",tk:SH+"365773"},
 {d:"12-22",v:"shelter",t:"SHELTER 35TH ANNIVERSARY EXTRA PARTY【AFTER SCHOOL】",o:"19:00",s:"19:30",a:4000,b:"group_inou|KONCOS|TOMMY (BOY)",tk:SH+"368188"},
 {d:"12-23",v:"shelter",t:"Good Grief Presents. SAD STATION “駅伝”",o:"18:30",s:"19:00",a:4000,dr:4800,n:"学割（高校生以下）¥3,000",b:"Good Grief|AFTERVOID",tk:SH+"364225"},
 {d:"12-24",v:"shelter",t:"THE FOREVER YOUNG presents “FOREVER YOUTH〜Xmas SPECIAL”",o:"18:30",s:"19:00",a:3800,dr:4400,b:"THE FOREVER YOUNG|ジ・エンプティ",tk:SH+"369365"},
 {d:"12-25",v:"shelter",t:"愛しておくれ pre. 地獄のメリー★クリスマス",o:"18:00",s:"19:00",a:0,n:"入場無料（+1D）",b:"愛しておくれ",tk:LP+"love-me-do_merikuri"},
 {d:"12-26",v:"shelter",t:"THE SENSATIONS presents「PARTY ACROSS THE HALL」",o:"12:30",s:"13:00",a:1000,dr:2000,b:"THE SENSATIONS",tk:SH+"366654"},
 {d:"12-26",v:"shelter",t:"urei Pre. SMAASH!!! Vol.4",o:"18:30",s:"19:00",a:3000,b:"urei|kurage",tk:SH+"367083"},
 {d:"12-27",v:"shelter",t:"畳ノ下ニ UNDERGROUNDヲ",o:"12:00",s:"12:30",a:2000,dr:3000,b:"UG MAN|ABNORMALS|THE DEAD PAN SPEAKERS",tk:SH+"368691"},
 {d:"12-27",v:"shelter",t:"HAWAIIAN6 presents “ECHOES & 武骨夜 忘年会GIG 2026”",a:4500,dr:5300,b:"HAWAIIAN6|KiM",tk:SH+"368125"},
 {d:"12-28",v:"shelter",t:"まりクリ大忘年会《東京編》",o:"18:30",s:"19:00",n:"料金は当日受付で支払い（会場サイト参照）",b:"クリトリック・リス|DJ後藤まりこ|トップシークレットマン",tk:SH+"362325"},
 {d:"12-29",v:"shelter",t:"IdolPunch presents ViolentPops vol.82『IdolPunch vs 四星球』",o:"18:45",s:"19:30",a:4300,b:"IdolPunch|四星球",tk:LP+"fthnv"},
 {d:"12-30",v:"shelter",t:"ViolentPops vol.83『IdolPunch ONE MAN LIVE』",o:"18:30",s:"19:00",a:3500,b:"IdolPunch",tk:SH+"368466"},
 {d:"12-31",v:"shelter",t:"Nikoん企画「大晦日」",o:"11:30",s:"12:00",a:2500,b:"Nikoん|石原祐太|ルサンチマン",tk:LP+"pxa7b"},

 {d:"12-18",v:"que",t:"“In Case Vol.23”",o:"19:00",s:"19:30",a:3300,dr:3800,b:"MOZU|PSYSALIA-HITO",tk:QU+"16710/"},
 {d:"12-19",v:"que",t:"ANGER FLARES ONEMAN “BARMY ARMY 決起集会 2026”",o:"18:00",s:"19:00",a:3400,dr:3900,b:"ANGER FLARES",tk:QU+"15811/"},
 {d:"12-20",v:"que",t:"「Keep Fucking Complaining Xmas」Release Party",o:"17:00",s:"17:30",a:3300,dr:3800,b:"VIBRATE TWO FINGERS|the C&C|JETBOYS|ゲン・ザ・ジゴロック・オーケストラ",x:1,tk:QU+"17735/"},
 {d:"12-21",v:"que",t:"諸星貴之 ワンマンライブ2026",o:"18:45",s:"19:30",a:3000,dr:3500,b:"諸星貴之",tk:QU+"15070/"},
 {d:"12-22",v:"que",t:"おばキューナイト！",o:"18:30",s:"19:00",a:3000,dr:3500,b:"ファズフロウト|Aichi.xxx|CULT FLOWERS|THE⭐︎CASKETS!!!",tk:QU+"17531/"},
 {d:"12-23",v:"que",t:"SHIMOKITAZAWA TRISULA",o:"18:30",s:"19:00",a:3500,dr:4000,b:"Bentham|わたしたちは真悟|Frerious",tk:QU+"17621/"},
 {d:"12-24",v:"que",t:"noodles “December Happiness in Christmas Eve”",o:"18:30",s:"19:00",a:4000,dr:4500,b:"noodles",tk:QU+"17511/"},
 {d:"12-25",v:"que",t:"トモフスキー “メリークリスマス & 忘年会”",o:"18:15",s:"19:00",a:4000,dr:4400,b:"トモフスキー",tk:QU+"16876/"},
 {d:"12-26",v:"que",t:"Respect up beat “Amazing Stage Final”",o:"16:45",s:"17:30",a:6000,dr:6600,b:"Respect up beat",tk:QU+"17190/"},
 {d:"12-27",v:"que",t:"カスタネッツ・ワンマン60th HAPPY PARTY!!",o:"17:45",s:"18:15",a:4000,dr:4400,b:"ザ・カスタネッツ",tk:QU+"17308/"},
 {d:"12-28",v:"que",t:"“IINE! Allergy Ⅱ”",o:"18:30",s:"19:00",a:4000,dr:4300,b:"MASTARICA|生音バンド|サトウタイジ",tk:QU+"17234/"},
 {d:"12-29",v:"que",t:"KOGA COVER NIGHT 2026 -RED SIDE-",o:"17:00",s:"17:30",a:4000,dr:4400,n:"カバーバンド多数・通し券 ¥8,000",b:"",f:"fes",tk:QU+"17145/"},
 {d:"12-30",v:"que",t:"KOGA COVER NIGHT 2026 -WHITE SIDE-",o:"17:30",s:"18:00",a:4600,dr:4900,n:"カバーバンド多数・通し券 ¥8,000",b:"",f:"fes",tk:QU+"17149/"},
 {d:"12-31",v:"que",t:"QUE'S COUNTDOWN 2027",o:"15:45",s:"16:15",a:4300,dr:4600,b:"極東ファロスキッカー|赤いくらげ|ΣØΔØМ|TimeSlip-Rendezvous",x:1,tk:QU+"17507/"},

 {d:"12-18",v:"basement",t:"設計図 主催「東京 未明」",o:"18:30",s:"19:00",a:3000,dr:3500,b:"設計図|brooks|二兆円"},
 {d:"12-19",v:"basement",t:"oh!! 真珠s Pre. Evolbeat",o:"18:30",s:"19:00",a:3000,dr:3500,b:"oh!! 真珠s|Khamai Leon|年齢バンド|TORO"},
 {d:"12-19",v:"basement",t:"キャーキャー’s out Vol.2",n:"時間・料金は会場サイト参照",b:"teiichi|Glimpse Group|ダウン・バイ・ロー"},
 {d:"12-20",v:"basement",t:"BASEMENTBAR×岸本ゆめの 企画「聴いてらっしゃい、観てらっしゃい」",o:"11:30",s:"12:00",a:3000,dr:3500,b:"岸本ゆめの|すなお|ズボンズ"},
 {d:"12-20",v:"basement",t:"おとなりにぎんが計画 1ST ONEMAN TOUR「全部銀河ツアー」",o:"18:00",s:"19:00",a:3500,dr:4000,so:1,b:"おとなりにぎんが計画"},
 {d:"12-22",v:"basement",t:"wan！36",o:"18:30",s:"19:00",a:2900,dr:3400,b:"Raylowgh|Anno|朔|yuta ozaki|Kingo"},
 {d:"12-23",v:"basement",t:"LUVPOLIS presents TRANSIT 02",o:"19:00",s:"19:30",a:4000,n:"U-22 ¥3,000",b:"LUVPOLIS|Enfants"},
 {d:"12-24",v:"basement",t:"ポップしなないで presents DOSAKUSA",o:"18:30",s:"19:00",a:3800,b:"ポップしなないで"},
 {d:"12-25",v:"basement",t:"世田谷一短いクリスマスパーティー",o:"19:00",s:"20:00",a:2500,dr:3000,b:"やっほー|虹の黄昏|Yujiro Ozaki"},
 {d:"12-26",v:"basement",t:"BLAST JAMS!!（BASEMENTBAR・THREE同時開催）",s:"18:30",n:"料金は会場サイト参照",b:"ALL MIX SPBAND|Glimpse Group|Hi-Nomady|QUINCANPOIX|Rojo|Souta and The Blitz Attack Boys|The Boing|The Memphis Bell|The Rolling Papers|Bobby's bar|bocca|アハ体験|ジェニジェニ|すてばち|はたはた|フーテン族|マイティマウンテンズ|有刺鉄戦"},
 {d:"12-27",v:"basement",t:"Magic, Drums & Love／ミートザホープス presents “Some Buddy”",o:"12:00",s:"12:00",a:3000,dr:3000,n:"Teenager 無料",b:"Magic, Drums & Love|ミートザホープス|少年キッズボウイ"},
 {d:"12-27",v:"basement",t:"LA SEÑAS✕Doxie 2man Live 狂宴 -KYOEN- Vol.8",o:"18:30",s:"19:00",a:4000,n:"U25 ¥2,000・先行入場 ¥5,000",b:"LA SEÑAS|Doxie"},
 {d:"12-28",v:"basement",t:"ANGURA presents ‘SHOCK FACTOR 5’",o:"19:00",s:"20:00",a:4200,n:"STUDENT ¥2,000",b:"pinponpanpon|bed"},
 {d:"12-29",v:"basement",t:"BASEMENTBAR Presents. 12-2×12月（1日目）",o:"17:30",s:"18:00",a:2500,n:"2日通し券 ¥4,500",b:"theトラウツ|弁天ランド|teiichi|THE TAROS|ダウン・バイ・ロー|エブリデイトキメキ"},
 {d:"12-30",v:"basement",t:"BASEMENTBAR Presents. 12-2×12月（2日目）",o:"17:30",s:"18:00",a:2500,n:"2日通し券 ¥4,500",b:"HOGO地球|すなお|さらば帝国|志摩陽立|白い犬|ガミガミ"},
 {d:"12-31",v:"basement",t:"CALABASH COUNTDOWN PARTY 2026-2027（BASEMENTBAR・THREE）",o:"19:00",n:"料金は会場サイト参照",b:"Fine,Great|Glimpse Group|CheChe|Dead By Inches|Fried Banana Shop|Giallo|GeGeGe|o_all|から探し|からくりごっこ|砂の壁|年齢バンド|マイティマウンテンズ|パターソン",x:1},

 {d:"12-18",v:"three",t:"THIRD PLACE",o:"18:30",s:"19:00",a:2400,dr:2900,b:"Vote for Pedro|kienai|nothing out the window"},
 {d:"12-19",v:"three",t:"湾々×カリン pre.「波打つ窓辺」THREE 17th Anniversary",o:"11:30",s:"11:30",a:2500,b:"湾々|Garanbo|リ・ファンデ"},
 {d:"12-19",v:"three",t:"MARCH OF THE MODS “Merry Christmas and a Happy New Year!”",s:"17:00",a:3000,dr:3500,b:"Ricottes|Virginie|MUMUMU|Dirty Rogues|ROLLINGS"},
 {d:"12-19",v:"three",t:"Goat Gals vol.12 × THREE 17th anniversary（深夜）",s:"24:00",a:2000,dr:2000,n:"当日 ¥2,000・DJ多数",b:"KOMAGOME|レンゲ（花酔い）|はる陽。"},
 {d:"12-21",v:"three",t:"Eternel Prayer",o:"18:30",s:"19:00",a:3000,dr:3500,b:"Eternel|そよ風1万発|奔走狂走局"},
 {d:"12-22",v:"three",t:"themeless vol.23 ~THREE 17th anniversary~",o:"19:00",s:"19:30",a:2400,dr:2900,b:"スポーティパーティ|ひとりぼっちの天使|棚上瑞（cyan）|ゴザローズ"},
 {d:"12-23",v:"three",t:"TRIMMING 27 THREE 17TH ANNIVERSARY SPECIAL!!!",s:"19:00",a:2400,dr:2900,b:"P.G|Good Taste|MUSHS|sickufo|神々のゴライコーズ"},
 {d:"12-24",v:"three",t:"EMPTY DRUG pre.「wind of mine, wing of yours」セミファイナル",n:"時間・料金は未定",b:"ゆっくり走れ|ドカドカ|EMPTY DRUG",x:1},
 {d:"12-25",v:"three",t:"岳竜企画ライブ「トドメの宴２」",o:"18:30",s:"19:00",a:4500,dr:5000,n:"U-25 ¥2,500",b:"岳竜臨時バンド|魚住英里奈|FAIRY BRENDA with マスダミズキ|fugasi"},
 {d:"12-27",v:"three",t:"LOVE SPREADS",o:"17:30",s:"18:00",a:2900,b:"CLUMPEN|Chambers|Navajo McGrady|みずびたcity"},
 {d:"12-28",v:"three",t:"IN-KYA in Canada ONEMAN LIVE「O23 ONLINE TO THREE」",s:"19:00",a:3000,dr:3500,b:"IN-KYA in Canada"},
 {d:"12-29",v:"three",t:"好好惡童天国 絶好調！想い出の冬休みスペシャル",s:"18:30",a:4000,dr:5000,b:"The Biscats|Rip van cats|ヤスナガシュウヘイズ"},
 {d:"12-30",v:"three",t:"shimokitazawa THREE pre. MINI MISOKA",s:"17:30",a:2000,n:"チャージ ¥2,000（ドリンク不要）",b:"Nami Nami Beers|シシジュウロク|キッサ・コッポラ|OLYS.|sickufo"},

 {d:"12-18",v:"440",t:"ネモトクリスマス アコースティックディナーショー2026",o:"18:30",s:"19:30",a:4000,n:"立見 ¥4,000／着席ディナー ¥6,800（ドリンク込）",b:"ネモトラボルタ|荒井伝太"},
 {d:"12-19",v:"440",t:"ミューズとブランチ Vol.187『ジェットストリームアタック 2026』",o:"12:00",s:"12:30",a:3600,dr:4000,b:"マギー☆フランソワ|NAOKI SHIMADA|Mild Julian One"},
 {d:"12-19",v:"440",t:"金子マリ presents 5th element will",o:"18:30",s:"19:30",a:5000,dr:5500,b:"5th element will|瀬川洋 & Travelin’ Ocean Bluebirds"},
 {d:"12-20",v:"440",t:"THREEMAN LIVE FINAL TOKYO",o:"12:30",s:"12:45",a:4800,b:"Academic BANANA|楓子|祐汰"},
 {d:"12-21",v:"440",t:"Still Nothing Still Everything",o:"19:00",s:"19:30",a:4500,dr:5000,b:"細海魚|名越由貴夫|椎野恭一"},
 {d:"12-22",v:"440",t:"【440 FLOOR SHOUT MEETING!!】Part.7",o:"18:30",s:"19:00",a:0,n:"投げ銭（+2D ¥1,400）",b:"高哲典|loach|井上鉄平|ヒガシショウゴ|佳納子"},
 {d:"12-23",v:"440",t:"ハルナ ワンマンライヴ【十二月のセレンディピティ】",o:"19:00",s:"19:30",a:6000,dr:6500,b:"ハルナ"},
 {d:"12-24",v:"440",t:"三宅伸治&the spoonful「Deep Christmas Night 2026 Tour」",o:"19:00",s:"19:30",a:5000,dr:5500,b:"三宅伸治&the spoonful|ウルフルケイスケ"},
 {d:"12-25",v:"440",t:"三宅伸治&the spoonful「Deep Christmas Night 2026 Tour」with RED HORNS",o:"19:00",s:"19:30",a:5000,dr:5500,b:"三宅伸治&the spoonful|衣美"},
 {d:"12-26",v:"440",t:"藤井一彦 ソロ弾き語り『THE HIKIGATARI JOURNEY 2026 忘年会スペシャル』",o:"17:30",s:"18:00",a:4500,dr:5300,b:"藤井一彦|伊東ミキオ"},
 {d:"12-27",v:"440",t:"勝井祐二 × U-zhaan × 武藤景介 lunch live",o:"12:30",s:"13:30",a:2400,dr:2900,b:"勝井祐二|U-zhaan|武藤景介"},
 {d:"12-27",v:"440",t:"440 ALL STARS 2026",o:"18:30",s:"19:00",a:3000,dr:3500,b:"wilberry|中尾論介|関谷謙太郎＆フカクシダイキ|荒井清弥"},
 {d:"12-28",v:"440",t:"“Jesus’Son” 勝井祐二 + 沼澤尚 + ナカコー",o:"19:00",s:"19:30",a:4000,dr:4800,b:"勝井祐二|沼澤尚|ナカコー"},
 {d:"12-29",v:"440",t:"上野大樹「up_road大大忘年会2026」",o:"13:00",s:"13:30",a:5500,n:"2部制（2部は16:30開演）",b:"上野大樹"},
 {d:"12-30",v:"440",t:"開運！占いLIVE presents 年忘れ厄落としLIVE",o:"18:00",s:"19:00",a:3500,dr:4000,b:"エミ・エレオノーラ|GRACE"},
 {d:"12-31",v:"440",t:"OTOGI Band 忘年会ワンマンライブ 2026",o:"13:00",s:"13:30",a:4000,b:"OTOGI|まいぺん"},

 {d:"12-18",v:"daisy",t:"back to the wall",o:"18:30",s:"19:00",a:3300,dr:3800,b:"VIOLETS|THE HAVENOT’S"},
 {d:"12-20",v:"daisy",t:"The Memphis Bell ONE MAN「BIG“B”」",o:"11:30",s:"12:00",a:3000,dr:3500,b:"The Memphis Bell"},
 {d:"12-20",v:"daisy",t:"みつば3連続ワンマン企画「みつばあつめ」",o:"18:00",s:"18:45",a:4000,n:"S ¥10,000／A ¥6,000／B ¥4,000",b:"みつば"},
 {d:"12-21",v:"daisy",t:"transmission",o:"18:00",s:"18:30",a:2500,dr:3000,b:"The 2 moon|fromm.|カメレオンnight倶楽部|微睡みと猫|Kinuko and the Ballon"},
 {d:"12-22",v:"daisy",t:"transmission",o:"18:00",s:"18:30",a:2500,dr:3000,b:"kakuremono|Fjordland|Lux pipe|ユカリ|FLARE"},
 {d:"12-23",v:"daisy",t:"Number",o:"18:00",s:"18:30",a:2500,dr:3000,b:"Lu’Louise|Old Seahorse|LAULA LÖWE|Public Under Ground|Grow Notes"},
 {d:"12-24",v:"daisy",t:"ROLL OVER Xmas’26",o:"18:30",s:"19:00",a:2500,dr:3000,b:"タンメンズ|トリケラトプス|米澤 海|Nokoribi"},
 {d:"12-25",v:"daisy",t:"Holy Grail",o:"18:30",s:"19:00",a:3000,dr:3500,n:"学割 ¥2,000・ペア割あり（LivePocket）",b:"アイオモイ|星間軌道|テンカラット|セツナフレンド"},
 {d:"12-26",v:"daisy",t:"Light",o:"12:00",s:"12:30",a:3500,dr:4000,b:"橋爪もも|長谷川萌美"},
 {d:"12-26",v:"daisy",t:"April in 85 10th anniversary ONEMAN「PERFECT WAVE」",o:"19:00",s:"19:30",a:4000,dr:4500,b:"April in 85"},
 {d:"12-27",v:"daisy",t:"THE BLONDIE PLASTIC WAGON ONEMAN DAY LIVE 2026",o:"11:30",s:"12:00",a:3500,dr:4000,b:"THE BLONDIE PLASTIC WAGON"},
 {d:"12-27",v:"daisy",t:"花酔い×下北沢DaisyBar pre. 花酔い季刊 vol.5",o:"18:30",s:"19:00",a:3000,dr:3500,n:"U-20 ¥2,000",b:"花酔い|Rip van cats"},
 {d:"12-28",v:"daisy",t:"DaisyBar COUNT DOWN ~YEAREND ROLL’26~",o:"18:00",s:"18:30",a:2500,dr:3000,b:"中国釣具店|Rocko|FlipHigh|七月灯日|Clutter Area"},
 {d:"12-29",v:"daisy",t:"DaisyBar COUNT DOWN ~GROOVY PARK YEAREND SPECIAL~",o:"18:00",s:"18:30",a:3000,dr:3500,b:"Veni Vidi Vicious|Golden Katies!!|The holy's|The Psychedelic Mars"},
 {d:"12-30",v:"daisy",t:"DaisyBar COUNT DOWN ordinary",a:3000,dr:3500,n:"U-20 ¥2,000",b:"もしもFortissimo|Mimosa|去勢|弱社男性|Blue rose paradigm|sidewynder|ぬま (band set)|low's",tk:"https://giggs.eggs.mu/vCxMqTs"},
 {d:"12-31",v:"daisy",t:"DaisyBar COUNT DOWN ~mirrorball yearend’26→GO TO’27~",a:2500,dr:3000,b:"キツネノヨメイリ|ファイヤートマト-絆-|Morality's dump|実来|Look back|SENSHO1500",x:1},

 {d:"12-19",v:"era",t:"「MIRROR vs ATATA」",o:"11:30",s:"12:00",a:2500,dr:3000,b:"MIRROR|ATATA",tk:"https://eplus.jp/sf/detail/4622750001-P0030001"},
 {d:"12-19",v:"era",t:"青春群像録 presents『群像 - film.2』",o:"18:00",s:"18:30",a:3000,dr:3500,n:"U-22 ¥2,000",b:"青春群像録|スランプガール",tk:LP+"gunzou-film2"},
 {d:"12-20",v:"era",t:"BOYLEKUWAI ONEMAN LIVE - A Day With You -",o:"11:30",s:"12:00",n:"料金は会場サイト参照",b:"BOYLEKUWAI",tk:LP+"zxynj"},
 {d:"12-20",v:"era",t:"衝動革命 pre. EP「ひかりの感触」release tour",o:"18:00",s:"18:30",a:3500,dr:4000,b:"衝動革命|Apes|mabuta",tk:LP+"ldmpq"},
 {d:"12-21",v:"era",t:"SOUND CRUISING presents サウクルラボ vol.12",o:"18:30",s:"19:00",a:3000,dr:3500,b:"ayutthaya|mukeikaku|光分解|Cera"},
 {d:"12-23",v:"era",t:"下北沢ERA PRE.『C’est la vie!』",o:"14:00",s:"14:30",a:2800,dr:3300,n:"U-22 ¥2,000・各バンド／ERAへメール予約",b:"CKOUR|Exentrick Circus|Harbi!|Phantom Style|plotdot|RIOS|taste the hack|gunz the parahills|Tomoe|√novA|青い春|アリキタリの優鬱|エーテルコード|うつりか|さすらいろ|ハゼガレ"},
 {d:"12-24",v:"era",t:"LAY ABOUT WORLD Presents「Ignite Epic Zones 2026」",o:"18:30",s:"19:00",a:4500,dr:5000,b:"LAY ABOUT WORLD",tk:"https://tiget.net/events/533015"},
 {d:"12-25",v:"era",t:"ERA presents A Day in The Life",o:"16:00",s:"16:30",a:2500,dr:3000,b:"wanbed|at field of school|Tattletale|the seasons|17 hours|müde|She Side Ship|くぐり|Keeshond|青春群像録|Laget's Jam|Stack Sar|mo waits|CHIIO|sakimori",tk:LP+"adayinthelife2026"},
 {d:"12-26",v:"era",t:"I to U $CREAMing!! 哀原ななProduce LIVE「Apocrypha〜黒服限定GIG〜」",o:"17:00",s:"17:30",a:3000,dr:3500,b:"I to U $CREAMing!!",tk:LP+"7black"},
 {d:"12-28",v:"era",t:"「斉藤伸也 生誕祭2026」",o:"19:00",s:"19:30",a:3000,dr:3500,b:"ONIGAWARA",tk:LP+"w07ya"},
 {d:"12-29",v:"era",t:"ERA×近道 pre. “BACK TO THE MIND”（ERA・近道・Rinky Dink Studio）",o:"13:00",s:"13:30",a:3000,dr:3500,n:"学生 ¥2,500・全24バンド",b:"海風邪|umineco|uyuu|Cafuneiro|kienai|旧市街|空想レプリカ|sadchelsea|chatoe|SYAYOS|Spit lulu's|Tattletale|ToyJoy|nothing out the window|nett!|Pastel Tang Club|(hibi)|blue web.|micoto|mukeikaku|よすが|Luouf|Reinore|Radddjur",tk:LP+"q-jnp"},
 {d:"12-30",v:"era",t:"KANANOFU Tour 2026 “The sky over your town” FINAL",a:3000,dr:3500,b:"KANANOFU|Someday's Gone|Inchoate Day|SHINING MOMENTS",x:1},

 {d:"12-18",v:"reg",t:"えさのじかん 1ST ONE-MAN SHOW【THE ZOO IN NIGHT Vol.1】",o:"18:00",s:"18:30",a:3000,dr:3500,n:"HUSKY05はオープニングアクト",b:"えさのじかん|HUSKY05",f:"one"},
 {d:"12-19",v:"reg",t:"下北沢ReG pre. UNSUNG HEROS",o:"12:00",s:"12:30",a:2000,dr:2500,n:"予約は出演者へ",b:"ミドリノキョウリュウ|Milm.|Dear UMA.|Sun Stripe"},
 {d:"12-19",v:"reg",t:"BLUE SHEEP 1st ONE MAN LIVE",o:"19:00",s:"19:30",a:3000,dr:4000,b:"BLUE SHEEP"},
 {d:"12-20",v:"reg",t:"Unfinished presents Full Album release party “Storyteller”",o:"12:00",s:"12:30",a:2500,dr:3000,n:"予約は出演者へ",b:"Unfinished|gallop circus|ZERO-GRAVITY"},
 {d:"12-20",v:"reg",t:"CYVA ONE MAN LIVE “AGNI”",o:"17:30",s:"18:00",a:3500,dr:4000,b:"CYVA"},
 {d:"12-21",v:"reg",t:"そこに鳴る 15th anniversary one man live「一発」",o:"18:30",s:"19:00",a:4000,dr:5000,b:"そこに鳴る"},
 {d:"12-22",v:"reg",t:"Wrapping up the year 2026 -DAY.1-",o:"17:30",s:"18:00",a:2500,dr:3000,n:"予約は出演者へ",b:"Wolf in Car|VILLEA|pencil tableware|Re:chol|The rock idiots|HiGH&HELOW"},
 {d:"12-23",v:"reg",t:"Wrapping up the year 2026 -DAY.2-",o:"17:30",s:"18:00",a:2500,dr:3000,n:"予約は出演者へ",b:"AQTYXELOR.|メメ|Davis Bark|low's|アズライト|Olivelue"},
 {d:"12-24",v:"reg",t:"MONSTER PARADE Vol.129 -モンパレ クリスマス 2026-",o:"18:00",s:"18:20",a:3000,dr:3500,b:"愛沢絢夏|Selfish Girl!|小原涼|momoca|夏井さら|葉月|鈴原優美"},
 {d:"12-25",v:"reg",t:"ANGEL-TAKA SOLO TOUR 2026 ☆R-code☆ TOUR FINAL",o:"18:00",s:"18:30",a:5000,dr:5500,b:"ANGEL-TAKA"},
 {d:"12-26",v:"reg",t:"小原涼クリスマス主催「のんびり屋さんのサンタクロース」",o:"11:15",s:"11:45",a:3000,dr:3500,b:"小原涼|夏井さら|愛野可奈|鈴音ひとみ|福永幸海"},
 {d:"12-26",v:"reg",t:"ASH FRAST presents「White Christmas 2026」",o:"17:30",s:"18:00",a:3300,dr:3800,b:"ASH FRAST|82回目の終身刑|Buzzer01&."},
 {d:"12-27",v:"reg",t:"詞画聲 3rd Oneman “向き合え”",o:"18:00",s:"19:00",a:5000,dr:5500,n:"Sチケット ¥10,000",b:"詞画聲",tk:LP+"eqs1y"},
 {d:"12-28",v:"reg",t:"26 Next Section 27",o:"15:15",s:"15:45",a:2000,dr:2500,n:"予約は出演者へ",b:"Hold my beer|Kasabuta|Muddy/Unique|PAiRiSE|Reign De Rain|Vertical Climb Roll|Swag Flaw|Gemüse"},
 {d:"12-29",v:"reg",t:"RéG presents END GAME'2026'",o:"17:15",s:"17:45",a:1500,dr:2500,b:"Emptea|クリームヒーローズ|さすらいろ|HUSKY05|Fouria|RISK Hedge"},
 {d:"12-30",v:"reg",t:"THIS VERY DAY & ReG presents “CLEAR FES 2026”",o:"13:00",s:"13:30",a:3000,dr:3500,b:"THIS VERY DAY|The Poraliscope|ライトニングブリザード|Qtwins|backdav|Overflow Days，near LAND|UNLiMiTED|ゼゼ"},

 {d:"12-18",v:"flowers",t:"Echo-ｴﾁｮ-",o:"18:00",s:"18:30",a:2400,b:"Additional-time for Hardworking Professionals|afusaka|Maju2|Nu! Mattar|QLEPALETTE",tk:FL+"368372"},
 {d:"12-18",v:"flowers",t:"センキュー teenage オールナイト（深夜）",o:"24:00",s:"24:30",a:1000,n:"+2D",b:"パピプペポは難しい",tk:"https://ticketdive.com/event/thank_you_teenage"},
 {d:"12-19",v:"flowers",t:"シナリオアート One-man Show [Chapter #33]-悲喜-",o:"11:30",s:"12:00",a:4500,b:"シナリオアート",tk:LP+"chapter33"},
 {d:"12-19",v:"flowers",t:"Radio Caroline “Just Buzz Fuss Tour”",o:"18:00",s:"18:30",a:5000,dr:5500,b:"Radio Caroline",tk:FL+"361899"},
 {d:"12-20",v:"flowers",t:"叶望立夏主催 クリスマスライブ2026 in 東京",o:"10:40",s:"11:05",a:3000,dr:3500,b:"叶望立夏|大島はるな|ユキノユーリ|Qtwins|小原涼|卯咲ゆめ|もえみ",tk:"https://tiget.net/events/529082"},
 {d:"12-20",v:"flowers",t:"マリアンヌ東雲性誕祭2026",o:"18:30",s:"19:00",a:4500,b:"キノコホテル",tk:FL+"364650"},
 {d:"12-21",v:"flowers",t:"Pualala CREAM SODA TOUR 東京編",o:"18:00",s:"18:30",a:3000,dr:4000,b:"Pualala|Suupeas|CYCLONISTA",tk:FL+"369482"},
 {d:"12-22",v:"flowers",t:"Oaiko pre.「つむいでむすぶ」",o:"18:30",s:"19:00",a:3500,n:"U-22 ¥2,000",b:"Blume popo|望月起市 Band Set",tk:LP+"tsumugu-musubu"},
 {d:"12-23",v:"flowers",t:"スナック巨匠 第6夜",o:"18:30",s:"19:00",a:5500,b:"寺中友将|稲村太佑|GEN|西田どらやき",tk:LP+"d5qex"},
 {d:"12-24",v:"flowers",t:"BAR ぼかあにっ！vol.2 クリスマスSP（深夜）",s:"24:00",a:1000,n:"チャージ ¥1,000",b:"杉田桜太ろう|しらかわ。",tk:FL+"370362"},
 {d:"12-25",v:"flowers",t:"INFINITY LIVE presents『AFTER XSMAS』（深夜）",o:"23:30",s:"23:45",a:2200,dr:2700,b:"LUCY|KIKO|O-VER-KiLL",tk:FL+"371304"},
 {d:"12-27",v:"flowers",t:"皆川溺集合体 × Flowers Loft 共同企画「猟犬ガール 2」",o:"12:00",s:"12:30",a:3000,n:"U23 ¥1,500",b:"皆川溺集合体|Tattletale",tk:LP+"ryokengirl02"},
 {d:"12-27",v:"flowers",t:"カラオケ大忘年会スペシャル2026 〜ギター持って来ません〜",o:"16:30",s:"17:00",a:3300,n:"2部制（2部は19:30開演・別チケット）",b:"寺中友将",tk:LP+"e-qcf"},
 {d:"12-28",v:"flowers",t:"GEAR",o:"14:30",s:"15:00",a:3000,b:"dansa med dig|Highvvater|Forbear|shuto|Walm|Cusper|Michi Nakano|回春李|Dead By Inches",tk:FL+"368812"},
 {d:"12-30",v:"flowers",t:"ENDSCAPE×Cue presents.『Flowers LOFT COUNT DOWN SPECIAL〜Good bye 2026〜』",o:"10:00",s:"10:20",n:"料金は会場サイト参照",b:"チセツナガラ|ハイドアウト|Shawoo|Slimy Morning|アイジロ。|ウマシカて|月追う彼方|パキルカ|ミナトロジカ|ミルミールズ|メトロワ|ヨルノピクニック|Esteban|Navy HERETIC|night roomers",x:1,tk:FL+"368854"},
 {d:"12-31",v:"flowers",t:"UYO-ｳﾖ-",o:"13:30",s:"13:30",a:0,n:"入場無料（+2D）",b:"OLDSKL|スポーティパーティ|Talk House|博物館ズ|Maju2|sickufo",tk:FL+"370194"},
 {d:"12-31",v:"flowers",t:"「年末JUNCTION」（深夜）",o:"22:00",s:"22:00",a:3800,n:"18歳未満不可・顔写真付き身分証が必要",b:"Panorama Panama Town|The Cheserasera|ジュウ|イイバンド",x:1,tk:LP+"cdjunction"},

 {d:"12-18",v:"shangrila",t:"藍川心生誕祭2026「こころわーるど」",o:"18:15",s:"18:45",a:1500,n:"前方 ¥6,000／優先 ¥3,000・当日は+¥1,000",b:"FUN×FUN"},
 {d:"12-20",v:"shangrila",t:"LUNA PARADE – 4MAN –",o:"11:30",s:"12:00",a:2000,n:"優先 ¥3,000",b:"キングサリ|手羽先センセーション|ファーストプレイリスト|MAGICAL SPEC"},
 {d:"12-20",v:"shangrila",t:"ハルニシオン 凱旋ツアー「ハルノカエリミチ 2026」東京公演",o:"17:30",s:"18:00",a:3800,b:"ハルニシオン"},
 {d:"12-21",v:"shangrila",t:"QUON 2nd Anniversary ONEMAN LIVE “FAIRY TAIL”",o:"18:30",s:"19:00",a:1000,n:"VIP ¥12,000／SUPER VIP ¥30,000",b:"QUON"},
 {d:"12-23",v:"shangrila",t:"selfish Christmas Live",o:"18:30",s:"19:00",a:500,n:"前方 ¥4,000",b:"selfish"},
 {d:"12-24",v:"shangrila",t:"『YOKUBARI CHRISTMAS PARTY』",o:"17:00",s:"17:30",a:3000,dr:3500,n:"Sチケット ¥5,000",b:"MEOWMEW|LIE LILIE|mementoa|Aivery|ReFLiA|kimikara（きみから）|HIGH SPIRITS|AiliceNoa"},
 {d:"12-25",v:"shangrila",t:"TOKYO MERRY CHRISTMAS 2026 powered by TOKYO COUNT DOWN",o:"13:00",s:"14:00",a:5500,b:"かずき山盛り|カライドスコープ|THE JAPANESE PRIDE|ザ ニンクス|3markets[ ]|バックドロップシンデレラ|ビレッジマンズストア|Brown Basket|ロマンス&バカンス"},
 {d:"12-26",v:"shangrila",t:"nano.RIPE リクエストワンマンライブ「ガルナのとう」",o:"16:15",s:"17:00",a:3900,b:"nano.RIPE"},
 {d:"12-27",v:"shangrila",t:"山本琉愛生誕祭",o:"13:00",s:"13:30",a:2000,dr:2500,n:"前方 ¥6,000",b:"ネクスタリア"},
 {d:"12-27",v:"shangrila",t:"ウザ好き！ Debut LIVE「LOVE OVERFLOW」",o:"18:00",s:"18:30",a:3000,n:"前方 ¥10,000／後方 ¥500・当日は各+¥1,000",b:"ウザ好き！"},
 {d:"12-28",v:"shangrila",t:"INFINITY LIVE presents『ASTROTRONIC – GRAND FINALE 2026 #1 –』",o:"11:40",s:"12:00",a:3600,dr:4600,n:"優先 ¥4,500",b:"BELLRING少女ハート|MAPA|LiVS|Chalca|雨模様のソラリス|ARCANA PROJECT|さよならステイチューン|絶対少女|8°世界が変われば、|LUCY|TOKYOてふてふ|alma|ゆるめるモ！|GREAT MONKEYS|キュニコ"},
 {d:"12-29",v:"shangrila",t:"ふぁんたすてぃっく！Step68〜年末SP！〜",o:"18:15",s:"18:45",a:1000,dr:2000,n:"優先 ¥3,000",b:"FUN×FUN"},
 {d:"12-30",v:"shangrila",t:"きゃんどるぱーてぃー！vol.39",o:"14:00",s:"14:30",a:3500,dr:4500,n:"2部制（2部は18:15開演）",b:"すきゃんどーる"},
 {d:"12-31",v:"shangrila",t:"『NEW AGE WEEKEND 2026』FINAL COUNTDOWN",o:"11:00",s:"11:30",a:3500,dr:4300,n:"先行 ¥3,000",b:"雨模様のソラリス|SOMOSOMO|KIKO|KACHIDOKI|パピプペポは難しい|may in film|猫の眼に宇宙|ROY|Limited GIIRFRIEND|メルクマールメルマール|PUREMOROH|kijō no kūron|棘-おどろ-|会心ノ一撃|YOUR ADVISORY BOARD|グデイ|Noreco",x:1},
 {d:"12-31",v:"shangrila",t:"二丁目の魁カミングアウト 年越しライブ『魁カウントダウン2026-2027』",o:"23:00",s:"23:45",a:3800,dr:4300,b:"二丁目の魁カミングアウト"}
];

const CM="https://chikamichi-otemae.com/chikamichi/",OT="https://chikamichi-otemae.com/otemae/",CK="https://chikamatsu-nite.com/schedule/";
V.push(
 {id:"251",name:"CLUB251",url:"https://club251.com/schedule/"},
 {id:"holic",name:"LIVEHOLIC",url:"https://liveholic.jp/schedule/"},
 {id:"rokudemonai",name:"ろくでもない夜",url:"https://www.69demonai46.com/future"},
 {id:"chikamichi",name:"近道",url:CM},
 {id:"otemae",name:"おてまえ",url:OT},
 {id:"chikamatsu",name:"近松",url:CK},
 {id:"mona",name:"mona records",url:"https://www.mona-records.com/date/2026/12/?category_name=livespace"}
);
E.push(
 {d:"12-18",v:"251",t:"SHiNXX presents『RECAPTURE』vol.3",o:"18:30",s:"19:00",a:3000,dr:3500,b:"TheCanbellz|ReinforceCandy|HERT RATE QUEEN|O-VER-KiLL"},
 {d:"12-19",v:"251",t:"NORMALIZATION vol.3",o:"11:10",s:"11:40",a:3300,dr:3800,n:"優先 ¥4,300",b:"のうまらいず|絵恋ちゃんと楽器"},
 {d:"12-19",v:"251",t:"HALATION Live every(one). 2026 “J U S T”",o:"18:00",s:"18:30",a:4000,b:"HALATION"},
 {d:"12-20",v:"251",t:"INFINITY LIVE presents『REPRODUCTION』",o:"15:30",s:"15:45",a:2500,dr:3200,n:"優先入場 ¥3,100",b:"LiVS|8°世界が変われば、|ponderosa may bloom|棘-おどろ-|美味しい水玉|シンダーエラ|NINGENKYOU|兎アイズ|ENDER YEAHHHz|syqsyq"},
 {d:"12-21",v:"251",t:"absolute blue",o:"18:00",s:"18:30",a:3000,dr:3500,b:"稲山梢|曖ノ音|ONE LAST SHOT|逆に、ゆうちゃんバンド"},
 {d:"12-22",v:"251",t:"LET ME SLIDE [again]",o:"18:30",s:"19:00",a:3500,dr:4000,b:"final wash?|鴉"},
 {d:"12-26",v:"251",t:"最南端トラックス pre. ROMANTIC CHRISTMAS",o:"10:30",s:"11:00",a:2500,dr:3000,b:"Buddha TOKYO|キキレイレイ|NINGENKYOU"},
 {d:"12-26",v:"251",t:"JaccaPoP presents マジメな話もしてもいい？年末SP",o:"16:00",a:3500,b:"JaccaPoP|MID POP|ピューパ!!|i_andscape.|CUBΣLIC|グデイ|ZIPPYS"},
 {d:"12-27",v:"251",t:"BOMB FACTORY presents “HIGH BLOOD PRESSURE Vol.34”",o:"17:00",s:"17:00",a:3000,dr:3500,b:"BOMB FACTORY|ØUROBROS|PET|SKINHEAD GIRL",x:1},
 {d:"12-29",v:"251",t:"251 presents Ignition!!! 〜Year End Special 2026〜",o:"17:00",s:"17:30",a:3000,dr:4000,b:"HUMANDRIVE|東京カメレオン|SPIKY SHORT CAKE？|落果|大島正太|N.R.R|sakipa"},
 {d:"12-31",v:"251",t:"251 ALL STARS 2026",o:"16:00",s:"16:30",a:3300,dr:3800,b:"wilberry|青天の霹靂|aeronauts|Response|open the lid|WELL DONE SABOTAGE"},
 {d:"12-31",v:"251",t:"ASH FRAST × 小原涼 presents「COUNTDOWN 2026」",o:"23:10",s:"23:30",a:3300,dr:3800,b:"ASH FRAST|小原涼|魁-KAI-|智子"},

 {d:"12-18",v:"holic",t:"現実と幻想の境目",o:"19:00",s:"19:20",a:2000,dr:2500,b:"十九旋争|人間模様|junior mark",x:1},
 {d:"12-18",v:"holic",t:"【4F Bar】玉城ウェルカムイベント",o:"19:00",s:"19:00",n:"1ドリンク制",b:"ジャパセク"},
 {d:"12-20",v:"holic",t:"【4F Bar】ふわり。",o:"18:30",s:"19:00",a:2500,dr:3000,b:"爽|山形りお|yume sato|ねねこ。"},
 {d:"12-21",v:"holic",t:"NEW VEIL",o:"17:00",s:"17:30",a:2000,dr:2500,b:"上海中毒|エトワルレ|Novums|CKOUR|麓|ラナメリサ|雨つつ寝"},
 {d:"12-21",v:"holic",t:"【4F Bar】今日も歌になる。vol.2",o:"18:30",s:"19:00",a:2000,dr:2500,b:"カミジマ|清吾|じろー|おかべれいみ",x:1},
 {d:"12-22",v:"holic",t:"【4F Bar】バーニング!! Vol.3",o:"18:30",s:"19:00",n:"2ドリンク制（¥1,600）",b:"佐藤緑|りんね|よるね|莉音|よこやま"},
 {d:"12-22",v:"holic",t:"ゆっくりな光 Concept One-man Live「今のところは月くらい」",o:"19:00",s:"19:30",a:0,n:"入場無料（2D代別）",b:"ゆっくりな光"},
 {d:"12-23",v:"holic",t:"Daisy745「クリスマスライブ」",n:"時間・料金は会場サイト参照",b:"Daisy745"},
 {d:"12-24",v:"holic",t:"SCROLL. - Xmas Edition -",o:"18:00",s:"18:30",a:3000,dr:3500,b:"二ノ宮はぐ|ハルベア|indoor cats.|MAGPAI|Nuz"},
 {d:"12-24",v:"holic",t:"【4F Bar】季節のせいにして。〜聖夜に歌えば〜",o:"19:00",s:"19:30",a:2000,dr:2500,b:"希羽そら|churi"},
 {d:"12-26",v:"holic",t:"to meet you",o:"11:30",s:"12:00",a:2500,dr:3000,b:"清野研太朗|宮川当|メレル|和田隆磨|アツキタケトモ"},
 {d:"12-27",v:"holic",t:"君と紡ぐ物語",o:"18:30",s:"19:00",a:2300,dr:2800,b:"Nikki|Vagral|-arium|ニオレオ",x:1},
 {d:"12-28",v:"holic",t:"LIVEHOLIC presents COUNT DOWN SPECIAL 2026→2027 day1",o:"15:00",s:"15:30",a:1000,dr:1500,n:"+2D",b:"meteorite|少年神話|at ghost utopia|THE ALTO|afro melody|東京カメレオン|ラストラリー|mizzle|LATERE",x:1},
 {d:"12-29",v:"holic",t:"LIVEHOLIC presents COUNT DOWN SPECIAL 2026→2027 day2",o:"13:00",s:"13:30",a:1000,dr:1500,n:"+2D",b:"弱社男性|栗沢踊ル者|Sick the Tale|LAND SMITH|UNSER|スロウ|Cabooon|赤塚壮太|アメリカンヴィンテージガール|ヒューマンエラー|GO SEE REGRET",x:1},
 {d:"12-30",v:"holic",t:"LIVEHOLIC presents COUNT DOWN SPECIAL 2026→2027 day3",a:1000,dr:1500,n:"+2D",b:"プルスタンス|未完成のプライリスト|零9世代|みじんこらっく|アイジロ。",x:1,f:"fes"},
 {d:"12-31",v:"holic",t:"LIVEHOLIC presents COUNT DOWN SPECIAL 2026→2027 day4",a:1000,dr:1500,n:"+2D",b:"Pororoca|Akago hims|Phantom Style|イロムク",x:1,f:"fes"},
 {d:"01-04",v:"holic",t:"新春！ライホリはじめ 2027",o:"18:00",s:"18:30",a:0,n:"入場無料（2D代別）",b:"ひねくれポップ・ロリポップ|Whitebait|Sames_are_Lame|月とレプリカ",x:1},
 {d:"01-05",v:"holic",t:"新春！ライホリはじめ 2027",o:"18:00",s:"18:30",a:0,n:"入場無料（2D代別）",b:"cotan.|LOSKA|NEPPA|Kaoru|Olivelue|ララサティ"},
 {d:"01-06",v:"holic",t:"新春！ライホリはじめ 2027",o:"18:00",s:"18:30",a:0,n:"入場無料（2D代別）",b:"夜行日記|シャロームハウス|わあくらいふばらんす|mayfly|ストレイジクォーク"},
 {d:"01-07",v:"holic",t:"“VALENTIA NEW YEAR GIG” 2venue circuit",o:"16:30",s:"16:50",a:2500,dr:3000,b:"Aqueduct|Aut of Stock|DaLiL Black|kasabuta|LOUD BEAST|LUDENS|NEWT|SECOND OF MISSION|SLAY's LINE.|Under Rock|VIRTH OWN TALES|WONT|ワンショット"},
 {d:"01-08",v:"holic",t:"mosi?mosi?03",o:"18:00",s:"18:30",n:"料金はチケットページ参照",b:"もしもしも|WONDARIA|MIRIAH|夜明けの一番星",x:1,tk:"https://t-dv.com/0YYa9k6zQCI8jhFo54kj"},
 {d:"01-09",v:"holic",t:"僕らの後ろに道がある 143",o:"11:45",s:"12:00",a:1000,dr:1500,n:"+2D",b:"ウシミツパーカー|selra.|もちもちうさぎパレード|WANLOOM|QQbubble"},
 {d:"01-11",v:"holic",t:"小林と小林",o:"18:30",s:"19:00",a:4500,dr:5500,b:"小林私|小林右京"},
 {d:"01-12",v:"holic",t:"PROVE vol.3",o:"18:00",s:"18:30",a:2000,dr:2500,b:"ちゃんぷるず|Nemurimachi|十三月革命|月とレプリカ|アイロニー"},
 {d:"01-08",v:"basement",t:"Trinity",o:"19:00",s:"19:30",a:2300,dr:2800,n:"Teenager ¥300",b:"ドカドカ|ヒーローズ|Bon Kuhara"},

 {d:"12-18",v:"rokudemonai",t:"SHACHI STAND AND LOUD TOUR2026",o:"18:00",s:"18:30",a:3400,dr:4400,b:"SHACHI|LINK|プピリットパロ"},
 {d:"12-19",v:"rokudemonai",t:"ACO NIGHT 2026 FINAL",o:"17:30",s:"18:00",a:3400,dr:3900,b:"YOSHIYAxxx|THE SCENE.Aco|修豚|TARSHI|SHUDO"},
 {d:"12-21",v:"rokudemonai",t:"ブろ子生誕40年企画「ブろ子40歳のお誕生日会」",o:"18:30",s:"19:00",a:3000,b:"はる陽。|歌田真紀",x:1,tk:"https://tiget.net/events/523010"},
 {d:"12-22",v:"rokudemonai",t:"【ROKUDEMONAI TRIBUTE NIGHT】DAY 1",o:"18:30",s:"19:00",a:2400,dr:2400,n:"A.R.B、THE CLASH、NIRVANAなどのトリビュートバンド",b:"W.C.R|KNOW YOUR RIGHTS|NERUVAINA|ハンバーグ|the ルーズターズ"},
 {d:"12-23",v:"rokudemonai",t:"【ROKUDEMONAI TRIBUTE NIGHT】DAY 2",o:"18:30",s:"19:00",a:2400,dr:2400,n:"トリビュートバンド多数（会場サイト参照）",b:"RAW LIFES",x:1,f:"fes"},
 {d:"12-25",v:"rokudemonai",t:"ろくでもない夜 12/25公演",o:"19:00",s:"19:30",a:2400,b:"Lowly pops|mimosa|The Vapes|Tuberoe’s"},
 {d:"12-26",v:"rokudemonai",t:"この夜の終わりに僕達は 〜宙を走る六等星LAST LIVE〜",o:"18:00",s:"18:30",a:3000,dr:3500,b:"宙を走る六等星|円盤少女|おシャベリな感情|シンガロンズ",tk:"https://tiget.net/events/534572"},
 {d:"12-27",v:"rokudemonai",t:"ろくでもない夜 12/27昼公演",o:"11:30",s:"12:00",a:3800,b:"中田ちさと|出口陽|松井咲子"},
 {d:"12-28",v:"rokudemonai",t:"MCあんにゅ ワンマン",o:"11:30",s:"12:00",a:3000,b:"MCあんにゅ"},
 {d:"12-28",v:"rokudemonai",t:"中村ピアノ ワンマン",o:"15:30",s:"16:00",a:3000,b:"中村ピアノ"},
 {d:"12-28",v:"rokudemonai",t:"十四代目トイレの花子さん ワンマン",o:"19:30",s:"20:00",a:3000,b:"十四代目トイレの花子さん"},
 {d:"12-29",v:"rokudemonai",t:"出口陽ワンマン",o:"11:30",s:"12:00",a:3000,b:"出口陽"},
 {d:"12-29",v:"rokudemonai",t:"岸本ゆめのワンマン",o:"15:30",s:"16:00",a:3000,b:"岸本ゆめの"},
 {d:"12-29",v:"rokudemonai",t:"森田理紗子（きみとバンド）ワンマン",o:"19:30",s:"20:00",a:3000,b:"森田理紗子"},
 {d:"12-30",v:"rokudemonai",t:"ろくでもない夜 12/30公演",a:2900,n:"時間は未定",b:"ゼーゼーハーハー|ザ☆シンプルズ|カトウマサタカANDダイアトニックス|Lossfront|ラフベリーディッティーズ|BUG/VISION|TOODLES|ビビビ!",x:1},
 {d:"12-31",v:"rokudemonai",t:"ろくでもない夜 大晦日公演",a:2900,n:"時間は未定",b:"THE RAPTOLS|破滅ENGINE|THE METRON|The Vapes|ザ・ルーディー|武蔵野系純情派 THE VOICE|Dr.VENUS"},

 {d:"12-18",v:"chikamichi",t:"Laget’s Jam Stack pre. “vein,breed vol.4”",o:"19:00",s:"19:30",n:"料金は会場サイト参照",b:"Laget's Jam Stack|せだい"},
 {d:"12-19",v:"chikamichi",t:"NATURAL AWAKE presents.『VIP ROOM 2026 “SPARK”』（近道・おてまえ）",n:"時間・料金は会場サイト参照",b:"NATURAL AWAKE|アイジロ。|アローン|東京ロンリナー|Phantom Style|RUSTYROUGE|ハリネズミの休日|UNSER|マッハ|空大|とうや|成松朱羽|たるかすと森"},
 {d:"12-21",v:"chikamichi",t:"「utopia」",o:"18:00",s:"18:30",n:"料金は会場サイト参照",b:"mevv|Hardenbergia|memekurage|Maugham|沿線"},
 {d:"12-22",v:"chikamichi",t:"fusion",o:"19:00",s:"19:30",n:"料金は会場サイト参照",b:"サンズ|Ayumu Nimura|me and the guitar",x:1},
 {d:"12-24",v:"chikamichi",t:"MYLIFE",o:"18:30",s:"19:00",n:"料金は会場サイト参照",b:"ハルナツヨウカ|鼻の穴デカ太郎|弓詩|Laoshi|Filmland"},
 {d:"12-25",v:"chikamichi",t:"首藤義勝 クリスマスミーティング",o:"19:00",s:"19:30",n:"料金は会場サイト参照",b:"首藤義勝|千也茶丸"},
 {d:"12-26",v:"chikamichi",t:"Jinsei ni Namida Ari ~2026→2027~",o:"18:30",s:"19:00",n:"料金は会場サイト参照",b:"deddecay|Reinore|レイラ"},
 {d:"12-30",v:"chikamichi",t:"『Jinsei ni Namida Ari』CHIKAMICHI COUNTDOWN ~2026→2027~",n:"時間・料金は会場サイト参照",b:"アイジロ。|おかえり|かんぺきな星|シベリアンハスキー|セツナフレンド|フランジウラル|奔走狂走局|ヨルノピクニック"},
 {d:"12-23",v:"otemae",t:"30名様限定★“クリスマス大作戦！〜withましほの〜”",n:"時間・料金は会場サイト参照",b:"真白|ホノカ"},

 {d:"12-18",v:"chikamatsu",t:"Black Leech Pre.『Vaseline Margarine Tour』FINAL ONE MAN SHOW!!!",o:"18:30",s:"19:30",a:2800,dr:3300,b:"Black Leech"},
 {d:"12-20",v:"chikamatsu",t:"Arata. 1st OneMan Live『Salt Vinyl』",o:"11:00",s:"12:00",a:3000,n:"学生 ¥2,500",b:"新大"},
 {d:"12-20",v:"chikamatsu",t:"『世界は君が創るモノ』",o:"18:30",s:"19:00",a:2500,dr:3000,n:"高校生以下 ¥1,300",b:"ロッカ|Aftertalk|Griev fib|Slimy Morning"},
 {d:"12-21",v:"chikamatsu",t:"Hands SPECIAL-年末SP!!-",a:2300,dr:2800,n:"時間は未定",b:"asaka|Kaoru|The Peace|三五正",x:1},
 {d:"12-22",v:"chikamatsu",t:"『僕らの物語を此処から、』#149",o:"18:00",s:"18:30",a:2300,n:"高校生以下 ¥1,300・当日+¥500",b:"SEASIDE CIRCUIT|ONEDA！|アオギリ|.99|さゆに!"},
 {d:"12-24",v:"chikamatsu",t:"TSUKINAMI CHRISTMASLIVE「ANGEL'S CAROL」",o:"18:30",s:"19:00",a:1000,n:"クリスマスVIP ¥5,000",b:"ツキナミ"},
 {d:"12-25",v:"chikamatsu",t:"ザ ドーベルマンション 1st Full Album release party「聖宴」",o:"18:00",s:"18:30",a:2300,dr:2800,b:"ザ ドーベルマンション|Souvenir|イチバンボシ|魅力女。|Slimy Morning"},
 {d:"12-26",v:"chikamatsu",t:"『CHIKAMATSU COUNTDOWN 26/27』Day.1",o:"13:30",s:"14:00",a:1500,dr:2000,n:"+2D",b:"ライラックヘイジー|kogare|みじんこらっく|.99|Emanone|Edetale|エンプティルーム",x:1},
 {d:"12-27",v:"chikamatsu",t:"『CHIKAMATSU COUNTDOWN 26/27』Day.2",o:"14:30",s:"15:00",a:2000,dr:2500,n:"+2D",b:"AMUSEMENT LAGER|Lana|mimei|HYORI|Rubresist|パキルカ|ナツコ・ポラリス|EiNy",x:1},
 {d:"12-28",v:"chikamatsu",t:"『CHIKAMATSU COUNTDOWN 26/27』Day.3",a:1500,dr:2000,n:"+2D・時間は未定",b:"Mitei|BIG MOUSE GLORY|秘密兵器|灰かぶり|otona ni nattemo|サンカクスイ|ベターユース",x:1},
 {d:"12-29",v:"chikamatsu",t:"『CHIKAMATSU COUNTDOWN 26/27』Day.4",a:1500,dr:2000,n:"+2D・時間は未定",b:"Navy HERETIC|プルスタンス|マクラ|Fusee|メトロワ|サウルス|Seskimo|イロムク|ココラシカ",x:1},
 {d:"12-30",v:"chikamatsu",t:"『CHIKAMATSU COUNTDOWN 26/27』Day.5",a:2000,dr:2500,n:"+2D・時間は未定",b:"プライドの高い深夜のコンビニアルバイト|レイラ|ノーボアダムズ|東京パピーズ|弁天ランド|マイアミパーティ",x:1},
 {d:"12-31",v:"chikamatsu",t:"『CHIKAMATSU COUNTDOWN 26/27』Day.6",o:"19:00",s:"19:30",a:3000,dr:3500,b:"明くる夜の羊|ORCALAND|月追う彼方|Chimothy→|ミッドナイトシープ"},

 {d:"12-19",v:"mona",t:"Ohana Misaki presents “未来の扉をあけたら”",o:"12:00",s:"12:30",a:2900,b:"Ohana Misaki|にゃんぞぬデシ"},
 {d:"12-19",v:"mona",t:"『LET THE GOOD TIMES ROLL Vol.7』〜TAKA-SICKS 50th Birthday Bash Special!〜",o:"18:30",s:"18:30",a:2800,n:"DJあり",b:"DEVIL WHEELS|twangys AA"},
 {d:"12-20",v:"mona",t:"Christmas event2026",o:"11:15",s:"12:00",a:6000,b:"森田涼花"},
 {d:"12-23",v:"mona",t:"mona records × All Korrect presents『ALLI POP』",o:"19:00",s:"19:15",a:2800,dr:3300,b:"小熊あやめ|相沢瞳|紅波|あいはなゆま|3776"},
 {d:"12-25",v:"mona",t:"mona records presents『TEAM POP 2026 winter』",o:"18:30",s:"19:00",a:3000,b:"望月志保|にゃんぞぬデシ|kiwano"},
 {d:"12-26",v:"mona",t:"『BUKMARK忘年会』",o:"18:30",s:"18:30",a:2800,n:"DJあり",b:"スーパーライト|旭荘201|mellow fellow|Los gatos"},
 {d:"12-28",v:"mona",t:"『MÅNGATA mona records年末イベント2026』",o:"17:30",s:"17:30",a:2300,b:"fazeer era（band set）|東京タブレッツ娘|金魚太郎|まつりのはなを買いに行く|Wang-Wang（旺旺）|どっちつかズ|猿臂 -Empi-"},
 {d:"12-29",v:"mona",t:"ゆう＆ツタヤさん pre.『モナレコードに祝杯 #63』",o:"18:00",s:"18:30",a:3300,n:"フジイリク band setはオープニングアクト",b:"Superfriends|音沙汰|フジイリク"},
 {d:"12-30",v:"mona",t:"mona records 年末イベント2026 ～今年もお世話になりました～",o:"16:00",s:"16:30",a:1600,n:"+2D ¥1,400",b:"杏結|サンサロサンセット|齊藤隼之介|スズキケント|正岡子規|まんぷくっ|茶封筒|小山空良"},
 {d:"12-31",v:"mona",t:"mona records 年末イベント2026 ～大晦日スペシャル～",o:"15:00",s:"15:30",a:1600,n:"+2D ¥1,400",b:"にょっき|たすく|テングフィーバー&シマダフィーバー|山岡トモタケ|Pororoca"}
);
E.push({d:"01-15",v:"daisy",t:"『phos』 vol.1",o:"18:00",s:"18:30",a:3000,n:"U-23 ¥2,300／高校生以下 ¥1,300（各ドリンク別）・FOOD：高山クオリティー・FLYER：sak",b:"タナトス|CARAMEL CANDiD|ほわほわ|花酔い|ひかる(the Stan’s)",tk:"https://livepocket.jp/e/qb8hw"});
E.push({d:"01-27",v:"flowers",t:"超超音波界隈vol.4",o:"18:30",s:"19:00",a:3000,dr:3600,n:"学割 ¥2,500（22歳以下・学生証提示）／各+1D ¥600",b:"Blue rose paradigm|CARAMEL CANDiD|アルル|チセツナガラ",tk:"https://livepocket.jp/e/ultrasound-vol4"});
// ---- LIVE HAUS（2026-12-19 追加・公式スケジュールより）----
V.push({id:"livehaus",name:"LIVE HAUS",url:"https://livehaus.jp/schedule/"});
E.push({d:"2026-12-19",v:"livehaus",t:"Murder at the Pool release party",o:"12:00",a:2400,dr:2800,n:"+1D ¥700・DJ：GHEVO",b:"KING KONG JAPAN|花園distance|Jikseong Lee Collective|Hey",tk:"https://livehaus.jp/schedule/"});
E.push({d:"2026-12-19",v:"livehaus",t:"衝動爆音 vol.8",o:"18:30",s:"18:30",a:3000,dr:3500,n:"+1D ¥700・DJ：INAMI、YAGI",b:"casquettes|Bacchanales|Dr.VENUS|lawind",tk:"https://livehaus.jp/schedule/"});
E.push({d:"2026-12-20",v:"livehaus",t:"The KeyStone vs THE CHINA WIFE MOTORS \"ROCK`N'ROLL INFERNO\"",o:"12:00",s:"12:30",a:3000,dr:3500,n:"ドリンク代別",b:"The KeyStone|THE CHINA WIFE MOTORS",tk:"https://livehaus.jp/schedule/"});
E.push({d:"2026-12-20",v:"livehaus",t:"GOOD VIBES vol.3 -meet in shimokitazawa-",o:"19:00",s:"19:30",a:3000,dr:3500,n:"ドリンク代別",b:"Dugout|Beehive|THE LET'S GO's",tk:"https://tiget.net/events/521322"});
E.push({d:"2026-12-22",v:"livehaus",t:"そしれのそしてのそのふぁいゔ",o:"19:00",s:"19:30",a:2800,dr:3300,n:"高校生以下 ¥1,000・各+1D ¥700・終演21:00頃予定",b:"小田晃生とヨフカシボーイズ",tk:"https://forms.gle/FGa3LEaPpZKcuHEi7"});
E.push({d:"2026-12-25",v:"livehaus",t:"サイレント・ネコダ・ナイト",o:"18:30",s:"18:30",a:2000,dr:2500,n:"+1D ¥700",b:"Necodacoffee Sonic Rendez-vous|OSHI-IRE BEAT CLUB|The Gospel Renegade",tk:"https://livepocket.jp/e/bk95q"});
E.push({d:"2026-12-27",v:"livehaus",t:"the arounds pre around!around! vol.27 \"Paint It White\" LIVE!",o:"12:00",s:"12:30",a:2900,dr:3500,n:"+1D ¥700・来場特典あり",b:"the arounds|Beehive|NERMALS",tk:"https://livehaus.jp/schedule/"});
E.push({d:"2026-12-30",v:"livehaus",t:"Gigs on Your Way Home Year End Special",o:"15:00",a:3000,dr:3500,n:"+1D ¥700・22:00まで・DJ：Ayapapaya（SHE'S）、Tam",b:"BALLADMEN|Billi|Falling Sugar|the Floppy-Pinkies|FRETBUZZ|FUK(K)|TALENT SHOW|すてばち|マンホール",tk:"https://livehaus.jp/schedule/"});
E.push({d:"2027-01-02",v:"livehaus",t:"LIVE HAUS \"eye\" New Year Special",o:"14:30",s:"15:00",a:2500,dr:3000,n:"U-19 ¥1,500・各+1D",b:"Brain Popcorn|FOnBA|frozen|Pingpong Pearl|キキ・エディ|こんにゃく畑の中|ペーポーズ|み",tk:"https://livehaus.jp/schedule/2027/01/"});
E.push({d:"2027-01-03",v:"livehaus",t:"異形かつ普遍の夜明け",o:"15:00",s:"15:30",a:2500,dr:3000,n:"+1D ¥700・予約は各出演者へ",b:"Cairophenomenons|delicious imagines|Hajō|Nag Ar Juna|Nozomi Nobody|The RATEL|TANGINGUGUN",tk:"https://livehaus.jp/schedule/2027/01/"});
E.push({d:"2027-01-04",v:"livehaus",t:"encounter",o:"19:00",s:"19:30",a:2000,n:"+1D",b:"coove|Talk House|scooter akko|singularity|ジャタキ",tk:"https://livehaus.jp/schedule/2027/01/"});
E.push({d:"2027-01-05",v:"livehaus",t:"酒ばらしき夜",o:"19:15",dr:2300,n:"当日券のみ・+1D・DJ：マルサスクルー、STYLISH NIGHT CREW",b:"Jikseong Lee Collective|エンヤコーラーズ|チミドロ",tk:"https://livehaus.jp/schedule/2027/01/"});
E.push({d:"2027-01-07",v:"livehaus",t:"2027年の歌い初め会",o:"19:00",s:"19:30",a:2800,dr:3300,n:"+1D・予約は各出演者へ",b:"うつくしきひかり|白と枝|見汐麻衣",tk:"https://livehaus.jp/schedule/2027/01/"});
E.push({d:"2027-01-11",v:"livehaus",t:"DIEGOとケバブジョンソンとThiiird Placeによるスリーマンライブ",o:"12:00",s:"12:30",a:2500,dr:3000,n:"+1D・終演15:00予定・予約は各出演者へ",b:"DIEGO|Thiiird Place|ケバブジョンソン",tk:"https://livehaus.jp/schedule/2027/01/"});
E.push({d:"2027-01-11",v:"livehaus",t:"飛男 1stEPリリースイベント『ブルーベリーヒルズの上で』",o:"18:00",s:"18:30",a:2000,n:"学生 ¥1,500・各+1D",b:"飛男|ふらりふら|レゾノイズ",tk:"https://livehaus.jp/schedule/2027/01/"});
E.push({d:"2027-01-14",v:"livehaus",t:"Dreams Never End meets Yu Suganami Birthday Bash",o:"19:00",dr:2300,n:"+1D・END 24:30・DJ：Sumire & Satomi (Twee Grrrls Club)、POP Help the Grrrl、Dreams Never End",b:"カジヒデキ|Homie Homicide",tk:"https://livehaus.jp/schedule/2027/01/"});
E.push({d:"2027-01-22",v:"livehaus",t:"『待ち合わせ』Vol.4 • kamuri as SUWAMPTHING「good end.」Release Party",s:"18:00",a:3000,dr:3500,n:"前売・当日とも1D付・DJ：mikibldg、H!ROKi、ERIS",b:"kamuri as SUWAMPTHING|WATT & TAKASE|SMOKIN' IN THE BOYS ROOM|回鍋肉 a.k.a. チャクラヒラク|サイプレス上野 meets 三木祐司",tk:"https://forms.gle/8xPLbrHqHH28LfNF6"});
E.push({d:"2027-01-23",v:"livehaus",t:"ノトロマンスpre\"notenemy\"",o:"12:00",s:"12:25",a:2800,dr:3300,n:"Discount ¥2,300／学生・U19・ハンディキャップ ¥1,300／同伴・キッズ ¥0（各+1D）",b:"wanonano|壱タカシTrio|ノトロマンス",tk:"https://docs.google.com/forms/d/e/1FAIpQLSdIHGMG86n3K3QnEjAz3QRvFQcWlhpKQkLCqMGfK3zyO21NEA/viewform"});
E.push({d:"2027-01-24",v:"livehaus",t:"OCHA∞ME 旅立つ気持ちに花束をワンマンライブ",o:"12:30",s:"13:00",a:3000,dr:3500,n:"+1D",b:"OCHA∞ME",tk:"https://docs.google.com/forms/d/e/1FAIpQLSdKwNkF5hoJAFdMKcv81F-HkEybJfppDz7xBnvUFJc4CmSsSQ/viewform"});
E.push({d:"2027-01-29",v:"livehaus",t:"Friends, the door is still open",o:"19:00",s:"19:30",a:3800,n:"+1D",b:"リ・ファンデ (band set)|曽我部恵一|Ålborg",tk:"https://livepocket.jp/e/q2qka"});
E.push({d:"2026-12-29",v:"flowers",t:"KAMOJAM 2026",o:"17:30",s:"18:00",n:"チケットは各出演者へ問い合わせ",b:"カモネギーズ|TAKU BAND & JOE|TONY & GG ININDERS|平本一穂 & モザイクボーイズ|THE BEACHKUBOYZ",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/371560"});
E.push({d:"2027-01-05",v:"flowers",t:"FINAL FOUR RIOT",o:"18:30",s:"19:00",b:"LUCY|KIKO|KIRA:MINA",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/371262",x:1});
E.push({d:"2027-01-06",v:"flowers",t:"Cozy vol.4",o:"17:00",s:"17:15",b:"花酔い|仮屋ナオト|ずく(band)",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/370391",x:1});
E.push({d:"2027-01-07",v:"flowers",t:"『パキルカ救済新年会』",b:"パキルカ|ウマシカて|ほわほわ",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/368851",x:1});
E.push({d:"2027-01-08",v:"flowers",t:"\"ワンコイン\"-会いたいのは私だから-ミニワンマン",o:"19:00",s:"19:30",b:"ウマシカて",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/369905"});
E.push({d:"2027-01-09",v:"flowers",t:"GEAR",o:"11:30",s:"12:00",n:"昼公演",b:"CISSE|curpet|entropyz",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/370511",x:1});
E.push({d:"2027-01-09",v:"flowers",t:"New Sheep Violence",o:"18:00",s:"18:30",b:"ザ・カレーズ|LAZYgunsBRISKY",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/368574"});
E.push({d:"2027-01-10",v:"flowers",t:"eba Birthday Live vol.1",o:"17:00",s:"17:30",a:3000,dr:3500,n:"+1D",b:"田中聖 a.k.a JOKER|Y∀KiN|Sleepless Endorphine|eba",tk:"https://ticketdive.com/event/zJcTU9hBXTxatd3KMOOC"});
E.push({d:"2027-01-13",v:"flowers",t:"Cue-ｷｭｰ-vol.13",o:"18:00",s:"18:30",b:"鬱晩夏|ココラシカ|NEPPA",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/369851",x:1});
E.push({d:"2027-01-15",v:"flowers",t:"Sound Splash vol.8",o:"18:00",s:"18:30",b:"あいか:クラブ|セツナフレンド",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/371287"});
E.push({d:"2027-01-16",v:"flowers",t:"「地獄入浴会 〜新年一番風呂単独公演〜」",o:"12:00",s:"12:30",n:"昼公演",b:"河内健悟(TaTaTaPORCO / ircle)",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/370016"});
E.push({d:"2027-01-16",v:"flowers",t:"騒音寺 新春大独演会2027",o:"17:30",s:"18:00",b:"騒音寺",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/364643"});
E.push({d:"2027-01-19",v:"flowers",t:"サウクルラボ×Flowers Loft",o:"17:00",s:"17:30",b:"SSHY･ザ･SSHY|Ramblamp|CLW",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/370697"});
E.push({d:"2027-01-21",v:"flowers",t:"猟犬ガール 3",o:"19:00",s:"19:30",b:"皆川溺集合体",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/366904"});
E.push({d:"2027-01-23",v:"flowers",t:"デビュー23周年記念ワンマンライブ2DAYSシリーズ 東京DAY1 叙情編",o:"11:30",s:"12:00",n:"昼公演",b:"LUNKHEAD",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/364641"});
E.push({d:"2027-01-24",v:"flowers",t:"デビュー23周年記念ワンマンライブ2DAYSシリーズ 東京DAY2 激情編",o:"11:30",s:"12:00",n:"昼公演",b:"LUNKHEAD",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/364667"});
E.push({d:"2027-01-24",v:"flowers",t:"『一死報いれツアー』追加公演",o:"18:00",s:"18:30",b:"Junkie Machine|ORCALAND",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/367210"});
E.push({d:"2027-01-26",v:"flowers",t:"雲の流れ方 vol.3",b:"Slimy Morning|BAKA'S|Nosta",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/365197",x:1});
E.push({d:"2027-01-31",v:"flowers",t:"GEAR",o:"11:30",s:"12:00",n:"昼公演",b:"座布団忍者|日髙晴野|kiss the gambler",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/369507"});
E.push({d:"2027-01-31",v:"flowers",t:"「月追う彼方の新年会 2027」",o:"18:30",s:"19:00",b:"月追う彼方|omeme tenten|イララモモイ",tk:"https://www.loft-prj.co.jp/schedule/flowersloft/368156"});
E.push({d:"2027-01-04",v:"shelter",t:"CRYMAX NEW YEAR NIGHT",o:"19:00",s:"19:30",b:"DEATHRO|ANORAK!|REDNECKS",tk:"https://www.loft-prj.co.jp/schedule/shelter/368356"});
E.push({d:"2027-01-06",v:"shelter",t:"SHELTER pre. “薄明光線vol.2” -新春超爆発-",o:"19:00",s:"19:30",b:"ザ ニンクス|さめさめバンド",tk:"https://www.loft-prj.co.jp/schedule/shelter/370283"});
E.push({d:"2027-01-07",v:"shelter",t:"【deep dive utopia】",o:"18:30",s:"19:00",b:"すこちゃんずっ！|もしもFortissimo|小杉ゆん",tk:"https://www.loft-prj.co.jp/schedule/shelter/370696",x:1});
E.push({d:"2027-01-08",v:"shelter",t:"下北沢たこやき野球大会「たこやき野球連盟vs古山菜の花」",o:"19:00",s:"19:30",b:"たこやき野球連盟",tk:"https://www.loft-prj.co.jp/schedule/shelter/371001"});
E.push({d:"2027-01-09",v:"shelter",t:"GiRLS BE BAND 2ndワンマンライブ 『RE:TAKE』",o:"11:00",s:"11:30",n:"昼公演",b:"GiRLS BE BAND",tk:"https://www.loft-prj.co.jp/schedule/shelter/369396"});
E.push({d:"2027-01-10",v:"shelter",t:"コールスロー×SABANNAMAN “コールマン”",o:"12:00",s:"12:15",n:"昼公演",b:"コールスロー|SABANNAMAN",tk:"https://www.loft-prj.co.jp/schedule/shelter/369575"});
E.push({d:"2027-01-10",v:"shelter",t:"”START HERE AGAIN” vol.3",o:"18:00",s:"18:30",b:"ank|FOUR GET ME A NOTS",tk:"https://www.loft-prj.co.jp/schedule/shelter/368696"});
E.push({d:"2027-01-11",v:"shelter",t:"RETRORAIN 4th ONEMAN LIVE 「FUZZY RAINY BLUE」at 下北沢SHELTER",o:"11:00",s:"11:30",n:"昼公演",b:"RETRORAIN",tk:"https://www.loft-prj.co.jp/schedule/shelter/370344"});
E.push({d:"2027-01-11",v:"shelter",t:"マスザワヒロユキ50歳記念！day2！『テルスター会議』",o:"17:30",s:"18:00",b:"テルスター",tk:"https://www.loft-prj.co.jp/schedule/shelter/370347"});
E.push({d:"2027-01-12",v:"shelter",t:"合トレ 〜弾き語りマッチョへの道〜",o:"18:30",s:"19:00",b:"寺中友将|ヒグチアイ",tk:"https://www.loft-prj.co.jp/schedule/shelter/370341"});
E.push({d:"2027-01-13",v:"shelter",t:"鴉ワンマンライブ 「ただいまを携え〜in東京〜」",o:"19:00",s:"19:30",b:"鴉",tk:"https://www.loft-prj.co.jp/schedule/shelter/364454"});
E.push({d:"2027-01-14",v:"shelter",t:"オレンジの街presents 2nd E.P release party 『この世界は僕らを壊す魔法だ』",o:"18:00",s:"18:30",b:"オレンジの街|totemぽぉる|ゼッカ",tk:"https://www.loft-prj.co.jp/schedule/shelter/357375",x:1});
E.push({d:"2027-01-15",v:"shelter",t:"Gordon 投げ銭ONE MAN TOKYO",o:"19:00",s:"19:30",n:"投げ銭",b:"Gordon",tk:"https://www.loft-prj.co.jp/schedule/shelter/360043"});
E.push({d:"2027-01-16",v:"shelter",t:"Bray me pre. 『TIME FLIES』",o:"11:45",s:"12:15",n:"昼公演",b:"Bray me|Dear Chambers",tk:"https://www.loft-prj.co.jp/schedule/shelter/367037"});
E.push({d:"2027-01-16",v:"shelter",t:"Good Grief Presents. SAD STATION “駅伝”",o:"17:30",s:"18:00",b:"Good Grief",tk:"https://www.loft-prj.co.jp/schedule/shelter/364229"});
E.push({d:"2027-01-17",v:"shelter",t:"ENDALL presents “二重螺旋”",o:"12:00",s:"12:30",n:"昼公演",b:"ENDALL|STRAIGHT BACK FORWARD",tk:"https://www.loft-prj.co.jp/schedule/shelter/368772"});
E.push({d:"2027-01-17",v:"shelter",t:"GOOD4NOTHING 『BURN SOUL DOWN “Hello me in the past”vol.37-vol.44』",o:"17:30",s:"18:00",b:"GOOD4NOTHING",tk:"https://www.loft-prj.co.jp/schedule/shelter/370338"});
E.push({d:"2027-01-18",v:"shelter",t:"プルスタンス presents “ONE STEP”",o:"18:00",s:"18:30",b:"プルスタンス|Mercy Woodpecker",tk:"https://www.loft-prj.co.jp/schedule/shelter/367741"});
E.push({d:"2027-01-19",v:"shelter",t:"otona ni nattemo × 下北沢SHELTER 連続企画 『下北沢をぶん殴れ -準決勝-』",o:"18:30",s:"19:00",b:"otona ni nattemo|健やかなる子ら|プライドの高い深夜のコンビニアルバイト",tk:"https://www.loft-prj.co.jp/schedule/shelter/369784"});
E.push({d:"2027-01-22",v:"shelter",t:"『tiny spark!』",o:"18:30",s:"19:00",b:"ハイドアウト|ウマシカて|プライドの高い深夜のコンビニアルバイト",tk:"https://www.loft-prj.co.jp/schedule/shelter/370754"});
E.push({d:"2027-01-23",v:"shelter",t:"Danablu presents. “NAVY BLUE TOUR” サブスク解禁記念編",o:"11:30",s:"12:15",b:"Danablu|Baby smoker",tk:"https://www.loft-prj.co.jp/schedule/shelter/370352"});
E.push({d:"2027-01-24",v:"shelter",t:"『火の玉宣言新春スペシャル』 STANCE PUNKS vs PK shampoo",o:"18:00",s:"18:30",b:"STANCE PUNKS|PK shampoo",tk:"https://www.loft-prj.co.jp/schedule/shelter/366281"});
E.push({d:"2027-01-25",v:"shelter",t:"まなつpre.「まなつ10周年 オープン戦」",o:"19:00",s:"19:30",b:"まなつ",tk:"https://www.loft-prj.co.jp/schedule/shelter/369097"});
E.push({d:"2027-01-26",v:"shelter",t:"-見放題 20th Anniversary- 見放題NEXT ギャルナイン",o:"19:00",s:"19:30",b:"ちゃくら|Gum-9",tk:"https://www.loft-prj.co.jp/schedule/shelter/369366"});
E.push({d:"2027-01-27",v:"shelter",t:"Alaska Jam x 空きっ腹に酒 presents 『PARASKA』",o:"18:30",s:"19:00",b:"Alaska Jam|空きっ腹に酒",tk:"https://www.loft-prj.co.jp/schedule/shelter/369357"});
E.push({d:"2027-01-28",v:"shelter",t:"ゆけゆけゴーゴー!!! ☆たこち生誕祭☆",o:"18:45",s:"19:15",b:"ロリータ18号|コロボックルズ|リンダ&マーヤ+タイチ",tk:"https://www.loft-prj.co.jp/schedule/shelter/369653"});
E.push({d:"2027-01-29",v:"shelter",t:"Qoonelu 「思い立ったが吉日、とりあえずお茶でも飲みなさんなツアー」 TOUR FINAL 『おあとがよろしいようで編FINAL!』",o:"19:00",s:"19:30",b:"Qoonelu|カドマチ|The Whoops",tk:"https://www.loft-prj.co.jp/schedule/shelter/368596"});
E.push({d:"2027-01-30",v:"shelter",t:"FIVE STATE DRIVE pre. “Road to PIZZA OF DEATH Tour”",o:"17:30",s:"18:00",b:"FIVE STATE DRIVE",tk:"https://www.loft-prj.co.jp/schedule/shelter/370336"});
E.push({d:"2027-01-31",v:"shelter",t:"GRAN TiEMPO #19",o:"12:00",s:"12:30",n:"昼公演",b:"AND BELIEVE|9991|DESSERT",tk:"https://www.loft-prj.co.jp/schedule/shelter/368579",x:1});
E.push({d:"2027-01-31",v:"shelter",t:"NOT SO HARD WORK “You can’t fix stupid” -Final Series-",o:"18:00",s:"18:30",b:"NOT SO HARD WORK",tk:"https://www.loft-prj.co.jp/schedule/shelter/369377"});
E.push({d:"2027-01-05",v:"que",t:"\"Brand New Days 〜ハナイキノアライヤロウドモ〜\"",o:"18:30",s:"19:00",a:3000,dr:3300,n:"+1D",b:"飄飄|ラナメリサ|MiKL|Frerious",tk:"https://livepocket.jp/e/que20270105"});
E.push({d:"2027-01-06",v:"que",t:"\"スマイリー原島 天国の住人になって１年祭\"",o:"18:30",s:"19:00",a:4000,dr:4300,n:"+1D・配信あり・DJ：MAGUMI",b:"MODERN DOLLZ|奈良敏博|広石武彦|The Wells",tk:"https://livepocket.jp/e/que20270106"});
E.push({d:"2027-01-09",v:"que",t:"\"2027年も一休の日を開催します。「一休の日2027」\"",o:"18:00",s:"18:30",a:4000,dr:4300,n:"+1D・配信あり",b:"ドミンゴス",tk:"https://livepocket.jp/e/que20270109"});
E.push({d:"2027-01-10",v:"que",t:"\"PENPALS 30th ANIVERSARY SERIES Vol.1 KAMIJO TWIN'S 60th \"W\"KANRE-KING!!\"",o:"18:00",s:"18:00",a:4300,dr:4800,n:"+1D・配信あり・DJ：西寺郷太(NONA REEVES)",b:"PENPALS|loco-holidays",tk:"https://livepocket.jp/e/que20270110"});
E.push({d:"2027-01-11",v:"que",t:"modern room 『The Sound Gallery \"New Year Special\"』",o:"18:00",s:"18:00",a:3500,dr:3900,n:"+1D・配信あり・DJ：原GEN秀樹、キャロルアイ",b:"Number the.|Francis with Lily|54NUDE HONEYS|中村ジョー＆イーストウッズ|Shimada ＆ Zuma",tk:"https://livepocket.jp/e/que20270111"});
E.push({d:"2027-01-13",v:"que",t:"\"Queの素敵な新春歌い初め’27\"",o:"18:30",s:"19:00",a:3500,dr:4000,n:"+1D",b:"やまもとはると|岩瀬敬吾|The Secret",tk:"https://livepocket.jp/e/que20270113"});
E.push({d:"2027-01-14",v:"que",t:"多次元制御機構よだか presents「空論力」",o:"18:30",s:"19:00",a:4500,n:"+1D",b:"多次元制御機構よだか|ペルシカリア",tk:"https://clubque.net/schedule/17924/"});
E.push({d:"2027-01-15",v:"que",t:"『井垣宏章』還暦！無限に成長期〜60歳のお誕生日！&『路地裏のダイヤモンド』リリースパーティー！",o:"18:30",s:"19:00",a:4000,n:"+1D・配信あり",b:"無限放送47|無限放送21|羽原裕太郎|マチルダロドリゲス&井垣宏章|湯川トーベン|Theゆうたろう|工藤和彦",tk:"https://livepocket.jp/e/que20270115",x:1});
E.push({d:"2027-01-16",v:"que",t:"毒を喰らわばvol.3モナリザヘイトミー!! 3rd Anniversary〜We Love You!!",o:"18:00",s:"19:00",a:3500,dr:3800,n:"+1D・配信あり・DJ：ヒサシ the KID(THE BEACHES)",b:"モナリザヘイトミー!!|つしまみれ|Jazz Coke",tk:"https://livepocket.jp/e/que270116"});
E.push({d:"2027-01-17",v:"que",t:"カミナリグモ BAND ONEMAN LIVE \"Our Prologue at Dawn\" -夜明けのプロローグ-",o:"17:30",s:"18:00",a:4000,dr:4500,n:"+1D",b:"カミナリグモ",tk:"https://livepocket.jp/e/que20270117"});
E.push({d:"2027-01-19",v:"que",t:"\"New yeah!!!\"",o:"18:30",s:"19:00",a:2500,dr:2800,n:"+1D",b:"MAMA CRY PULPITS|LoFi Resist",tk:"https://livepocket.jp/e/que20270119",x:1});
E.push({d:"2027-01-20",v:"que",t:"\"新春最大喜録会\"",o:"18:30",s:"19:00",a:4000,dr:4300,n:"+1D・MC：バカムスコ翔",b:"OLD CIRCUS|Daisy745|マミヨバンド",tk:"https://livepocket.jp/e/que20270120"});
E.push({d:"2027-01-21",v:"que",t:"\"其々のロード\"",o:"18:30",s:"19:00",a:3000,dr:3400,n:"+1D",b:"THE BEACHKUBOYZ|D.D.WOOKIEE with T’s",tk:"https://eplus.jp/sf/detail/4636030001-P0030001",x:1});
E.push({d:"2027-01-22",v:"que",t:"\"BUZZ PLANET TOURS vol.2\"",o:"18:30",s:"19:00",a:3500,dr:4000,n:"+1D",b:"EOW|メルティースマイル|BUZZPEX",tk:"https://livepocket.jp/e/que20270122"});
E.push({d:"2027-01-23",v:"que",t:"「壊れる/生かされる あれが人間だよ。吸う、吸う」",o:"18:00",s:"19:00",a:4500,dr:5000,n:"+1D",b:"灰野敬二|魚住英里奈",tk:"https://livepocket.jp/e/que20270123"});
E.push({d:"2027-01-24",v:"que",t:"\"タオヤメマスラヲ’27\"",o:"18:00",s:"18:30",a:3000,dr:3500,n:"+1D",b:"THE MOLICE|暗暗裡|Thee BlackDoor Blues|(((((Cutie)))))",tk:"https://livepocket.jp/e/que20270124"});
E.push({d:"2027-01-28",v:"que",t:"MOMOSU IS NOT DEAD. 〜ももすとバンドの方程式〜",o:"18:30",s:"19:00",a:4500,n:"+1D",b:"ももすももす",tk:"https://eplus.jp/sf/detail/4614440001-P0030001"});
E.push({d:"2027-01-30",v:"que",t:"DEAD or ALIVE 番外編　Shinwaホールディングス(株)　New years party",b:"THE SPANISH BARROW'IN GUITAR|BAREBONES|LINK13|TSR(Psychobilly Japan)",tk:"https://clubque.net/schedule/17979/"});
E.push({d:"2027-01-31",v:"que",t:"穴井仁吉 68th Birthday Live Momo Yama Ana Q Sakana Keita + Hanada",b:"百々和宏|ヤマジカズヒデ|穴井仁吉|クハラカズユキ|細海魚|青木ケイタ|花田裕之",tk:"https://clubque.net/schedule/16992/"});
E.push({d:"2027-01-05",v:"basement",t:"UTAIZOME",o:"18:00",s:"18:30",a:2300,dr:2800,n:"+1D",b:"佐古勇気|藤本慎平|三島|オクマサハル|仮屋ナオト|たぶちとうや|前田祐快|セリザワヒナタ|松澤リンタロウ|クックヨシザワ",tk:"https://forms.gle/TB5aQDZpJJthw8BQ9"});
E.push({d:"2027-01-09",v:"basement",t:"LET'S GO! Rockin'n'Rollin' vol.132 ～Happy New Year Rockin'Night～",o:"17:30",s:"18:00",a:3800,dr:4300,n:"+1D・DJ：RYOZO、SiN",b:"Hayato & His Brand New Beats|LA ZOOTiES|HotDogBuddyBuddy|SSS|DEVIL WHEELS",tk:"https://forms.gle/Bb6HF7A8f33yqyjB9"});
E.push({d:"2027-01-22",v:"basement",t:"Little Tenderness",b:"ソウルベイベーズ|三つ峠|toya (Band Set)|M.E.C.",tk:"https://toos.co.jp/calabash.b1f/event/little-tenderness/"});
E.push({d:"2027-01-23",v:"basement",t:"Sings（Extended）",n:"BASEMENTBAR・THREE共催・DJ：kitapashi、Temple Mercy、菅原慎一、須田洋次郎、福原音",b:"生活の設計|persimmon|砂の壁|cambelle|江本祐介|GOMES THE HITMAN|ニソクサンモン|yoog",tk:"https://toos.co.jp/calabash.b1f/event/sings%ef%bc%88extended%ef%bc%89/",x:1});
E.push({d:"2027-01-28",v:"basement",t:"\"国語\"",o:"19:30",s:"20:00",a:3300,dr:3800,n:"+1D",b:"HiJAXX|ズボンズ",tk:"https://livepocket.jp/e/hijaxx_kokugo"});
E.push({d:"2027-01-30",v:"basement",t:"踊る首 Vol.2",o:"18:30",s:"19:00",a:3500,n:"+1D",b:"385|BLEACH",tk:"https://livepocket.jp/e/odoru_kubi_2"});
E.push({d:"2027-01-06",v:"three",t:"Three'n Counter",o:"18:30",s:"19:00",a:2000,n:"+1D",b:"Boogeyman|LoFi Resist|SEASIDE SHEEP|キキ・エディ|正岡子規",tk:"https://toos.co.jp/calabash.b1f/event/threen-counter-2/"});
E.push({d:"2027-01-07",v:"three",t:"新春SANDADA GIG",o:"19:00",s:"19:30",a:4000,dr:4500,n:"U25 前売¥2,000／当日¥2,500（各+1D）・DJ：simoneoversound a.k.a SHIMOKICH!",b:"LAPIZ|Futoshi|Makotsu|TatsuyaNakamura",tk:"https://toos.co.jp/calabash.b1f/event/%e6%96%b0%e6%98%a5sandada-gig/"});
E.push({d:"2027-01-08",v:"three",t:"夕刻 『晩年 II - EP』リリース記念",b:"晩年|砂の壁|ヤスエでんじゃらすおじさん（BAND）",tk:"https://toos.co.jp/calabash.b1f/event/%e5%a4%95%e5%88%bb/"});
E.push({d:"2027-01-09",v:"three",t:"I Love You(daisansei ONE-MAN LIVE)",o:"18:00",s:"19:00",a:3500,dr:4000,n:"+1D",b:"daisansei",tk:"https://tiget.net/events/514421"});
E.push({d:"2027-01-12",v:"three",t:"LOVE SPREADS",o:"19:00",s:"19:30",a:2400,n:"+1D",b:"江戸川ドミノス|タローコジマ二重奏|Nami Nami Beers|Maju2",tk:"https://toos.co.jp/calabash.b1f/event/love-spreads-8/"});
E.push({d:"2027-01-13",v:"three",t:"themeless vol.24",o:"18:30",s:"19:00",a:2400,dr:2900,n:"+1D",b:"SSHY・ザ・SSHY|Denchi|tiny-yang-yang|SENd Me MP4|cupid tem",tk:"https://toos.co.jp/calabash.b1f/event/themeless-vol-24/"});
E.push({d:"2027-01-14",v:"three",t:"開花-KAIHO-",o:"18:30",s:"19:00",a:2300,n:"+1D",b:"Backbeard|カウントスリー|Maugham|pandana|THE TOWER",tk:"https://toos.co.jp/calabash.b1f/event/%e9%96%8b%e8%8a%b1-kaiho-2/"});
E.push({d:"2027-01-17",v:"three",t:"totemぽぉる＆io Pre. Kids Return",b:"totemぽぉる|io",tk:"https://toos.co.jp/calabash.b1f/event/kids-return/",x:1});
E.push({d:"2027-01-20",v:"three",t:"LOVE SPREADS",b:"ヒノヨーコバンド|荒井清弥|Talk House|ヘアピンカーブ",tk:"https://toos.co.jp/calabash.b1f/event/love-spreads-6/"});
E.push({d:"2027-01-31",v:"three",t:"honoka & SPOT pre. BOON",n:"DJ：natsuki、カリン、SPOT",b:"OLDSKL|Roronuph|SOMAOTA",tk:"https://toos.co.jp/calabash.b1f/event/boon/"});
E.push({d:"2027-01-06",v:"440",t:"天神「風街」その2F",o:"18:30",s:"19:00",a:5000,n:"+1D",b:"山口洋(HEATWAVE)|水戸華之介 with 扇愛奈(piano)",tk:"https://eplus.jp/sf/detail/4615010001-P0030001"});
E.push({d:"2027-01-07",v:"440",t:"メルキュリオ",o:"18:00",s:"18:30",a:3000,dr:3500,b:"大島正太|重田拓成|東京カメレオン|米澤 海|Mozuis(アコースティック)",tk:"https://livepocket.jp/e/440270107"});
E.push({d:"2027-01-10",v:"440",t:"あこがれの(さらに)そのしくみ ⅲ",o:"12:00",s:"12:30",a:4000,dr:4500,n:"U-23 ¥3,000・+1D",b:"新川莉子（合奏）|山二つ",tk:"https://livepocket.jp/e/thewonderoflongingfurter_3"});
E.push({d:"2027-01-10",v:"440",t:"海舟 2ndワンマンライブ「Echoes House」",o:"18:30",s:"19:00",a:5000,dr:5000,b:"海舟",tk:"https://www.zan-live.com/ja/live/detail/11001#event-info"});
E.push({d:"2027-01-11",v:"440",t:"勝井祐二 + 中村達也「二人旅」｜440 lunch live",o:"12:30",s:"13:30",a:2400,dr:2900,b:"勝井祐二|中村達也",tk:"https://eplus.jp/sf/detail/4646180001-P0030001"});
E.push({d:"2027-01-11",v:"440",t:"新春シャンソンショーVol.15",o:"18:00",s:"18:30",a:5000,dr:5500,b:"MAGUMI AND THE BREATHLESS|小池隼人",tk:"https://tiget.net/events/538868"});
E.push({d:"2027-01-12",v:"440",t:"\"Jesus'Son\" 勝井祐二 + 沼澤尚 + ナカコー – 新春ライブ –",o:"19:00",s:"19:30",a:4000,dr:4800,b:"勝井祐二|沼澤尚|ナカコー",tk:"https://eplus.jp/sf/detail/4646210001-P0030001"});
E.push({d:"2027-01-13",v:"440",t:"A View of Our Music Vol.17",o:"18:30",s:"19:00",a:3300,dr:3800,b:"キャプテンクーコッチ|Necodacoffee Sonic Rendez-vous|TRIO LOS GATOS",tk:"https://440.tokyo/schedule/?mo=1&yr=2027"});
E.push({d:"2027-01-14",v:"440",t:"百々和宏 × 奇妙礼太郎 SR_BLUE presents 2man Live",o:"18:30",s:"19:00",a:5000,n:"+1D",b:"百々和宏|奇妙礼太郎",tk:"https://eplus.jp/sf/detail/4622330001-P0030001"});
E.push({d:"2027-01-15",v:"440",t:"瓜の蔓に茄子が成る",o:"18:00",s:"18:20",a:3500,n:"+1D",b:"Noctivix(Acoustic set)|しゅんひろ（サーミスタ）|ワタリ(Roti Art)|宮本沙也佳|un|kaguya(unRAiN)",tk:"https://tiget.net/events/544291"});
E.push({d:"2027-01-16",v:"440",t:"ミューズとブランチ Vol.188 新春 2man LIVE!! マギー☆フランソワ × 中尾諭介",o:"12:00",s:"12:30",a:4000,dr:4500,b:"マギー☆フランソワ|中尾諭介",tk:"http://midaregamigeinousha.web.fc2.com/museandbrunch/home.html"});
E.push({d:"2027-01-16",v:"440",t:"金子マリ presents 5th element will",o:"18:30",s:"19:30",a:5000,dr:5500,b:"5th element will|MIMM セッションズ",tk:"https://eplus.jp/sf/detail/4625700001-P0030001"});
E.push({d:"2027-01-17",v:"440",t:"中川敬・新年歌い初め音曲会2027＜東京篇＞～ソウルフラワー中川敬と奥野真哉のアコースティック・ライヴ！",o:"17:30",s:"18:00",a:5000,dr:5500,n:"学割前売 ¥2,500（+1D）・配信あり",b:"中川敬|奥野真哉",tk:"https://tiget.net/events/529889"});
E.push({d:"2027-01-18",v:"440",t:"ルキャナル",o:"19:00",s:"19:30",a:3000,dr:3500,b:"魁(ALLiCA)|sakipa|葉月(82回目の終身刑)",tk:"https://livepocket.jp/e/440270118"});
E.push({d:"2027-01-19",v:"440",t:"メルキュリオ 〜 Special Two Man Show 〜",o:"19:00",s:"19:30",a:4000,dr:4500,b:"松本明人|村上達郎",tk:"https://livepocket.jp/e/440270119"});
E.push({d:"2027-01-20",v:"440",t:"高木大丈夫『家』リリース記念ライブ",o:"18:30",s:"19:00",a:4500,dr:5000,b:"高木大丈夫",tk:"https://eplus.jp/DaijobTakagi/"});
E.push({d:"2027-01-22",v:"440",t:"440(four forty) presents 新春単独公演 \"Sara Wakui\"",o:"19:00",s:"19:30",a:4000,dr:4500,b:"和久井沙良",tk:"https://eplus.jp/sf/detail/4643910001-P0030001"});
E.push({d:"2027-01-23",v:"440",t:"MIKIO'S 60's 88-KEYS OF LIFE（1日目）",o:"18:30",s:"19:00",a:6500,dr:7000,n:"ハウスバンド：サンコンJr.、多田尚人、武藤良明、梅津和時",b:"伊東ミキオ|石橋凌|藤井一彦|甲田伸太郎",tk:"https://eplus.jp/sf/detail/4568920001-P0030001",so:1});
E.push({d:"2027-01-24",v:"440",t:"MIKIO'S 60's 88-KEYS OF LIFE（2日目）",o:"18:30",s:"19:00",a:6500,dr:7000,n:"ハウスバンド：サンコンJr.、多田尚人、武藤良明、梅津和時",b:"伊東ミキオ|三宅伸治|ウルフルケイスケ|高木克|マエカシ",tk:"https://eplus.jp/sf/detail/4568940001-P0030001",so:1});
E.push({d:"2027-01-25",v:"440",t:"440 presents uchuu in the four forty",o:"18:30",s:"19:00",a:2500,dr:3000,n:"500円引（当日・学生証提示）",b:"orlik|オオフジ風花|Momose Yasunaga|shuta inoue",tk:"https://giggs.eggs.mu/vDRV33y"});
E.push({d:"2027-01-27",v:"440",t:"440 presents uchuu in the four forty",o:"18:30",s:"19:00",a:2500,dr:3000,n:"500円引（当日・学生証提示）",b:"yume sato|中澤ウルハ|bay satoh|Hachikome",tk:"https://giggs.eggs.mu/vDvmjRI"});
E.push({d:"2027-01-28",v:"440",t:"Feel Flows vol.5",o:"18:30",s:"19:00",a:3500,dr:4000,b:"橋本桃子 (band set)|海羽|ラナメリサ|ワク (Marie Louise)",tk:"https://tiget.net/events/536596"});
E.push({d:"2027-01-29",v:"440",t:"1000のバイオリン vol.3",o:"18:30",s:"19:00",a:3500,dr:4000,b:"栢本ての|来島エル|山根万理奈|Ritomo",tk:"https://tiget.net/events/540684"});
E.push({d:"2027-01-30",v:"440",t:"荒井光42thbirthdayワンマンライブ「Even if far apart」",o:"12:00",s:"12:30",a:4200,n:"+1D・OA：河原そう",b:"荒井光",tk:"https://440.tokyo/schedule/?mo=1&yr=2027"});
E.push({d:"2027-01-30",v:"440",t:"Two-man Live",o:"18:30",s:"19:00",a:4000,dr:4500,b:"Bahaha Orchestra|Napolitain Sunglasses",tk:"https://tiget.net/events/537173"});
E.push({d:"2027-01-31",v:"440",t:"AQUAAREA Presents Yellow Magic Orchestra Tribute Live 【inception】",o:"12:00",s:"12:30",a:3300,n:"一般・立ち見の料金。プレミアム ¥4,300・Opening DJ：dj unico",b:"Shinji|hirasawa|menon|電柱治|LEAK",tk:"https://peatix.com/event/5185297"});
E.push({d:"2027-01-06",v:"daisy",t:"serial experiments",o:"19:00",s:"19:30",a:3000,dr:3500,b:"人畜乱弾|プライドの高い深夜のコンビニアルバイト",tk:"https://w.pia.jp/t/serialexperiments/"});
E.push({d:"2027-01-07",v:"daisy",t:"From the NewYear Beginning",o:"18:30",s:"19:00",a:2500,dr:3000,b:"THE FLAGRANCE|tomoya.(from kuvre.)|コンシステンシー",tk:"https://daisybar.jp/contact/",x:1});
E.push({d:"2027-01-09",v:"daisy",t:"美しい幻",o:"12:00",s:"12:30",a:3500,dr:3800,n:"昼公演・配信 ¥2,500",b:"天野花|立花綾香",tk:"https://livepocket.jp/e/u9mr0"});
E.push({d:"2027-01-09",v:"daisy",t:"DEEP SEE",o:"18:00",s:"18:30",a:2500,dr:3000,b:"Blue BomBom|canopy bed town|quiet ghost ship|Tomb’sTone|auklet",tk:"https://daisybar.jp/contact/"});
E.push({d:"2027-01-10",v:"daisy",t:"Omnibus Now on Real is Me(We)",o:"18:30",s:"19:00",a:2500,dr:3000,b:"キツネノヨメイリ|fjord land|Dear humanity|katouchhiro",tk:"https://daisybar.jp/contact/"});
E.push({d:"2027-01-11",v:"daisy",t:"HOME TOWN Vol. 1",o:"18:30",s:"19:00",a:2500,dr:3000,b:"HOUSE RIGHT WINDOW|コウズカ|夜行日記|大澤健太",tk:"https://daisybar.jp/contact/"});
E.push({d:"2027-01-14",v:"daisy",t:"Match",o:"18:00",s:"18:30",a:2500,dr:3000,n:"配信 ¥2,000",b:"BLUE SMOKE|アビダルマ|Calm Activus Nihilism|CATSBIRD|THE SICKRET",tk:"https://daisybar.jp/contact/"});
E.push({d:"2027-01-16",v:"daisy",t:"MAKKURAGE pre. “未だ名前の無い星座”",o:"18:30",s:"19:00",a:3000,dr:3500,n:"学生 ¥2,500",b:"MAKKURAGE|pudelhunds|oh!! 真珠s",tk:"https://livepocket.jp/e/makkurage_constellation"});
E.push({d:"2027-01-17",v:"daisy",t:"SUNDAY SHINE",o:"12:00",s:"12:30",a:2500,dr:3000,n:"昼公演",b:"QQbubble|today is sunny|Cutter&Split",tk:"https://daisybar.jp/contact/"});
E.push({d:"2027-01-17",v:"daisy",t:"syndromes",o:"18:00",s:"18:30",a:3000,dr:3500,n:"U-20 ¥2,000",b:"34|ガミガミ|Frerious|森奎太朗（AUBREI）",tk:"https://giggs.eggs.mu/vDoua9Z"});
E.push({d:"2027-01-19",v:"daisy",t:"SHORELINE",o:"18:00",s:"18:30",a:2500,dr:3000,b:"hirunotsuki|ドラマカ|Prove|十九旋争|ケーキ四等分",tk:"https://daisybar.jp/contact/"});
E.push({d:"2027-01-20",v:"daisy",t:"Number",o:"18:00",s:"18:30",a:2500,dr:3000,n:"配信 ¥2,500",b:"Pink Love Cadillac|プランクトン’s|娯日談|JUNK ALL INVADER|ROCK DEMOCRACY",tk:"https://daisybar.jp/contact/"});
E.push({d:"2027-01-21",v:"daisy",t:"ordinary",o:"18:00",s:"18:30",a:3000,dr:3500,n:"学割 ¥2,000",b:"おかえり|BOSTERI|弱社男性|ミッドナイトシープ",tk:"https://daisybar.jp/contact/"});
E.push({d:"2027-01-22",v:"daisy",t:"キムラpresents 3マンライブ「歌いきる夜 Vol.1」",o:"18:30",s:"19:00",a:3000,dr:3500,b:"キムラ|KAGEROH|TRASARENU",tk:"https://daisybar.jp/contact/"});
E.push({d:"2027-01-23",v:"daisy",t:"774 TOUR 2027 クリア条件なし STAGE 02",o:"18:00",s:"18:30",a:2500,dr:3000,b:"774|ヤサシクアレ|セツナフレンド|アメリカンヴィンテージガール|アイオモイ",tk:"https://daisybar.jp/contact/"});
E.push({d:"2027-01-24",v:"daisy",t:"Sunny",o:"12:00",s:"12:20",a:2500,dr:3000,n:"昼公演",b:"Lostry|ShowerChips|トラックジャケッツ",tk:"https://daisybar.jp/contact/"});
E.push({d:"2027-01-26",v:"daisy",t:"New",o:"18:00",s:"18:30",a:2500,dr:3000,n:"配信 ¥2,000",b:"FiveLan|アトジー|castor|coove|sue",tk:"https://daisybar.jp/contact/"});
E.push({d:"2027-01-29",v:"daisy",t:"flashback",o:"18:30",s:"19:00",a:2000,n:"学生 ¥1,500",b:"三節棍|Pitch Blue|0mg|メルサージ|星間軌道",tk:"https://daisybar.jp/contact/"});
E.push({d:"2027-01-30",v:"daisy",t:"Feel",o:"12:00",s:"12:20",a:2500,dr:3000,n:"昼公演",b:"durkheim|In my closet|ReiHa",tk:"https://daisybar.jp/contact/"});
E.push({d:"2027-01-31",v:"daisy",t:"CNNヘッドライナーズ × 下北沢DaisyBar presents HEADLINE Vol.2",o:"11:00",s:"11:30",a:2500,dr:3000,n:"昼公演・配信 ¥2,000",b:"中島 亮(crownshop)|barberノーブル|クトウカリンズ|CNNヘッドライナーズ",tk:"https://daisybar.jp/contact/"});
E.push({d:"2027-01-06",v:"era",t:"ERA pre. \"kaze ni naru\"",o:"18:30",s:"19:00",a:2300,dr:2800,n:"+1D",b:"otona rengou|汽水船|南極点|ひのめ",tk:"https://s-era.jp/reserve/?id=56563&date=2027%2F01%2F06%28WED%29"});
E.push({d:"2027-01-07",v:"era",t:"下北沢ERA PRE. 『C'est la vie! Vol.29』",o:"18:00",s:"18:30",a:2300,dr:2800,n:"+1D",b:"Luv Sheep|A.w.u|FINDER WILL KARTE|ユカリ",tk:"https://s-era.jp/reserve/?id=56579&date=2027%2F01%2F07%28THU%29"});
E.push({d:"2027-01-08",v:"era",t:"【MITOHO SESSIONS】",o:"19:00",s:"19:00",a:3000,dr:3500,n:"+1D・DJ：suppa micro panchop",b:"Gumby's Junk (Oakland)|Green Milk From The Planet Orange|LOOLOWNINGEN & THE FAR EAST IDIOTS",tk:"https://eplus.jp/sf/detail/4623310001-P0030001"});
E.push({d:"2027-01-11",v:"era",t:"トトトト pre. \"アアアア\"",o:"17:30",s:"18:00",a:2300,dr:2800,n:"+1D",b:"トトトト|ANIMAL PANIC|Blue BomBom",tk:"https://s-era.jp/schedule_cat/2027-01"});
E.push({d:"2027-01-15",v:"era",t:"ロイヤルギャル presents 「超ギャルマインド」",o:"18:30",s:"19:00",a:3500,dr:4000,n:"+1D",b:"ロイヤルギャル|MOS",tk:"https://livepocket.jp/e/supergalmind2"});
E.push({d:"2027-01-16",v:"era",t:"ZOOKEEPER x Keeshond presents. 「FOILS TOUR」",o:"17:30",s:"18:00",a:3000,dr:3500,n:"U22 ¥1,500（要身分証）・+1D",b:"Keeshond|ZOOKEEPER|Timmy|降之鳥",tk:"https://livepocket.jp/e/uiy5e"});
E.push({d:"2027-01-17",v:"era",t:"sora 自主企画 『密会 -其ノ壱-』",o:"11:30",s:"12:00",a:3500,dr:4000,n:"昼公演・U22 前売¥2,500／当日¥3,000・+1D",b:"sora|bacho",tk:"https://livepocket.jp/e/w9hjj"});
E.push({d:"2027-01-18",v:"era",t:"THE LOST BOYS PRESENT LOVE OF EVERYTHING JAPAN 2027",a:5000,n:"学割 ¥3,000（学生証提示）・+1D",b:"LOVE OF EVERYTHING",tk:"https://t.pia.jp/pia/event/event.do?eventCd=2646281",x:1,f:"taiban"});
E.push({d:"2027-01-20",v:"era",t:"『SUGAR』",o:"17:30",s:"18:00",a:4500,dr:5000,n:"+1D",b:"104|見た目の8倍優しいヤツら|BRACK PEPPER|INE-G|VYBE|FORWAN|REI|2xFE",tk:"https://livepocket.jp/e/tmuk9"});
E.push({d:"2027-01-22",v:"era",t:"Marie Louise 1st Full Album 「めぐる月日に」Release tour final",o:"18:00",s:"19:00",a:3000,dr:3500,n:"+1D",b:"Marie Louise",tk:"https://livepocket.jp/e/fgjnq"});
E.push({d:"2027-01-23",v:"era",t:"ミュージック大放出ツアー",o:"17:30",s:"18:00",a:4500,n:"+1D",b:"SYAYOS|SuiseiNoboAz|テレビ大陸音頭",tk:"https://eplus.jp/sf/detail/4618770001?P6=001&P1=0402&P59=1"});
E.push({d:"2027-01-24",v:"era",t:"伊藤千由李 29th Birthday Live",a:4000,dr:5000,n:"2部制（1部 12:00/12:30・2部 18:00/18:30）・+1D・ゲスト：1部 西門志織、桜樹楓／2部 伊藤千咲美",b:"伊藤千由李",tk:"https://livepocket.jp/t/2crpl"});
E.push({d:"2027-01-27",v:"era",t:"ERA pre. \"kaze ni naru\"",o:"18:30",s:"19:00",a:2300,dr:3000,n:"+1D",b:"アサ|水母蛸|junior mark|hatenasign|Lostry",tk:"https://s-era.jp/reserve/?id=56587&date=2027%2F01%2F27%28WED%29"});
E.push({d:"2027-01-29",v:"era",t:"Akari Dritschler pre. 「BEGIN AGAIN vol.2」",o:"19:00",s:"19:30",a:3500,dr:4000,n:"+1D",b:"Akari Dritschler|Newspeak",tk:"https://t.pia.jp/pia/event/event.do?eventCd=2639896"});
E.push({d:"2027-01-03",v:"mosaic",t:"『 IDOL \"NEW YEAR\" FEVER EVER 』supported by WEEKEND",o:"11:00",s:"11:30",a:5000,n:"サーキットチケットの料金（+1D¥700）。会場：シャングリラ／MOSAiC／ERA／WAVER・受付はMOSAiC・出演者多数",b:"メルクマールメルマール|PUREMORPH|猫の眼に宇宙",tk:"https://ticketdive.com/event/idolnewyearfeverever",x:1,f:"fes"});
E.push({d:"2027-01-04",v:"mosaic",t:"『LUCY pre FINAL FOUR RIOT』",o:"18:30",s:"19:00",a:2900,n:"+1D¥700",b:"LUCY|雨模様のソラリス|GREAT MONKEYS|syqsyq",tk:"https://livepocket.jp/e/lucy_ffr_0104"});
E.push({d:"2027-01-05",v:"mosaic",t:"Eggs×MOSAiC pre. 『アオキハルヘ vol.17』",o:"17:30",s:"18:00",a:2000,n:"学生 ¥0・+1D¥700",b:"ラッコかもしれない|MĀRAJAQK|YOLON|Olive Automatic Door|弱社男性|ナナケタ",tk:"https://giggs.eggs.mu/live/tokyo/shimokitazawa/cm6z0bzbh0025rfrcwnfylu2y/ymnf9cta73"});
E.push({d:"2027-01-07",v:"mosaic",t:"Mercy Woodpecker × レイラ pre 「ニコイチ！」",o:"18:30",s:"19:00",a:3000,n:"+1D¥700",b:"Mercy Woodpecker|レイラ",tk:"https://livepocket.jp/e/l6y58"});
E.push({d:"2027-01-08",v:"mosaic",t:"スランプガール pre 「チルドエンド」",o:"18:00",s:"18:30",a:3500,n:"学割 ¥2,500・+1D¥700",b:"スランプガール|Aonowa|クレイジーウォウウォ!!",tk:"https://t.pia.jp/pia/event/event.do?eventCd=2631966"});
E.push({d:"2027-01-09",v:"mosaic",t:"ハピコレ!!12th Anniversary!!『ハピコレ!! CIRCUIT 2027』",o:"12:00",s:"12:30",a:5500,dr:6500,n:"+1D¥700・会場：CLUB251／ReG／MOSAiC／近松・10:30〜MOSAiCでリストバンド交換・出演者多数",b:"",tk:"https://livepocket.jp/e/hapikore2027",f:"fes"});
E.push({d:"2027-01-11",v:"mosaic",t:"Memories ON AIR",o:"16:30",s:"17:00",a:3800,n:"+1D¥700",b:"奥村真由|MANATY|icontinew|太田家|LAST OPTIONS|Lanaruta",tk:"https://tiget.net/events/528914"});
E.push({d:"2027-01-12",v:"mosaic",t:"ALCHORD",o:"18:30",s:"18:55",a:1500,dr:2000,n:"Sチケット ¥3,000・+1D¥700",b:"LOOPARADE|Noreco|トナリア|il pleut",tk:"https://ticketdive.com/event/alchord03"});
E.push({d:"2027-01-13",v:"mosaic",t:"TOTOJI pre. 「ボクをみつけて」",a:2500,dr:3000,n:"+1D¥700",b:"TOTOJI",tk:"https://mu-seum.co.jp/202701.html",x:1,f:"taiban"});
E.push({d:"2027-01-14",v:"mosaic",t:"「夜と同時に、動き出す。」pre. 「それでも、僕は続けるよ」",o:"18:30",s:"19:00",a:2000,n:"+1D¥700",b:"「夜と同時に、動き出す。」|ENEMY FLECK",tk:"https://livepocket.jp/e/ond7d"});
E.push({d:"2027-01-15",v:"mosaic",t:"東京、君がいない街 \"テイク・ユー・アウト\" ~ 5th anniversary ~",o:"18:00",s:"18:30",a:3000,n:"+1D¥700",b:"東京、君がいない街|Recca|Day my dream",tk:"https://eplus.jp/sf/word/0000154926"});
E.push({d:"2027-01-16",v:"mosaic",t:"Cross Festival Vol.4",o:"10:00",s:"10:15",a:3000,n:"+1D¥700",b:"appliqué|メイビスレーヌ|シトリン|ちょこはち|一ノ瀬リカ|Emptea|BABYTANTS|雨音とアプローズ|ブルベア|凛々しくも臨界に咲くARTELIA|you-show|pipia|DA・BAMBI|MOZU|O-VER-KiLL|りすとねこ",tk:"https://tiget.net/events/536843"});
E.push({d:"2027-01-17",v:"mosaic",t:"Aonowa × 至福ぽんちょ × HINONABE SPLIT TOUR『-SHIGORO-』",o:"18:30",s:"19:00",a:4000,n:"+1D¥700",b:"Aonowa|至福ぽんちょ|HINONABE",tk:"https://eplus.jp/sf/detail/4415340002?P6=001&P1=0402&P59=1"});
E.push({d:"2027-01-18",v:"mosaic",t:"愛の森本EXPO 『GOOD VIBRATION vol.3』",o:"18:30",s:"19:00",a:3300,n:"+1D¥700",b:"本当は誰か|Cuckoo(クーク)|yurumi|THURSDAY’S YOUTH",tk:"https://mu-seum.co.jp/202701.html"});
E.push({d:"2027-01-19",v:"mosaic",t:"yoursヅ 3周年記念 学生天国 × yoursヅ 「by your side Special」",a:2000,n:"学生 ¥0・+2D¥1,400",b:"yoursヅ|月と徒花|メトロワ|KAMO",tk:"https://livepocket.jp/e/by_your_side_special"});
E.push({d:"2027-01-20",v:"mosaic",t:"chain",o:"18:00",s:"18:00",a:5500,n:"+1D¥700",b:"Lu.veluloom|KOMOREBI|クジラ夜の街|荒谷翔大|OTA|Sigma-T|Ryuju Tanoue(w.a.u)",tk:"https://livepocket.jp/e/ku2p1"});
E.push({d:"2027-01-22",v:"mosaic",t:"エンプティルーム自主企画 ｢あの日あの時、出会えてなかったら｣",o:"18:00",s:"18:30",a:2500,dr:3000,n:"+1D¥700",b:"エンプティルーム|ミルミールズ|月と徒花|シベリアンハスキー",tk:"https://livepocket.jp/e/zmq_w"});
E.push({d:"2027-01-24",v:"mosaic",t:"“MAVERICK FRIENDs“",o:"11:30",s:"12:00",a:3000,dr:3500,n:"昼公演・+1D¥700",b:"マリ|THE抱きしめるズ",tk:"https://tiget.net/events/533068"});
E.push({d:"2027-01-24",v:"mosaic",t:"Baby Canta ONEMAN LIVE「PLAYBOX」",o:"17:30",s:"18:00",a:3900,n:"+1D¥700",b:"Baby Canta",tk:"https://eplus.jp/sf/detail/4290860001?P6=001&P1=0402&P59=1"});
E.push({d:"2027-01-26",v:"mosaic",t:"KIRA:MINA主催 \"KIRAKIRA Everybody\"~vol.12~",o:"18:30",s:"18:50",a:2500,dr:3000,n:"+1D¥700",b:"KIRA:MINA|BABYTANTS|GREAT MONKEYS|INSPIRE",tk:"https://tiget.net/events/544803"});
E.push({d:"2027-01-28",v:"mosaic",t:"tonerico pre. 『GREETING!!』",o:"18:00",s:"18:30",a:0,n:"入場無料（+2D ¥1,400・事前入金制）",b:"tonerico|TheΣ|Groggy-Froggy|night roomers",tk:"https://livepocket.jp/e/ylc94"});
E.push({d:"2027-01-30",v:"mosaic",t:"YURERUKO -Last one man live- kyunってやっぱ最高だ！（追加公演）",o:"18:00",s:"18:30",a:3000,n:"+1D¥700",b:"YURERUKO",tk:"https://eplus.jp/sf/detail/4575910001?P6=001&P1=0402&P59=1"});
E.push({d:"2027-01-31",v:"mosaic",t:"YURERUKO -Last one man live- kyunってやっぱ最高だ！",o:"18:00",s:"18:30",b:"YURERUKO",tk:"https://mu-seum.co.jp/202701.html",so:1});
E.push({d:"2026-12-27",v:"waver",t:"『BOKU no SEKAI』",o:"18:00",s:"18:30",a:2300,dr:2300,n:"+1D",b:"NO-VANCE|μtopia|ブレーメンの色彩|COCO",tk:"https://waverwaver.net/2026/11/05/2026%e5%b9%b412%e6%9c%8827%e6%97%a5%e6%97%a5%e3%80%8anight%e3%80%8b/"});
E.push({d:"2027-01-04",v:"waver",t:"『King of Kingdom-おせちもいいけどカレーもね!』",o:"18:00",s:"18:30",a:3300,n:"Food：Lakudabar",b:"王様|平胤(BAND SET)|Magic Wand",tk:"https://waverwaver.net/2026/12/07/2027%e5%b9%b401%e6%9c%8804%e6%97%a5%e6%9c%88/"});
E.push({d:"2027-01-07",v:"waver",t:"『新春!イチかホシか』",o:"18:20",s:"18:40",a:2500,dr:3000,n:"U22 ¥2,000・+1D",b:"福田圭史|屍淫|笑福りんご|石内裕之|NIGHT NARROW",tk:"https://waverwaver.net/2026/12/07/2027%e5%b9%b401%e6%9c%8807%e6%97%a5%e6%9c%a8/"});
E.push({d:"2027-01-08",v:"waver",t:"『歌声の先で』",o:"17:55",s:"18:10",a:2500,dr:3000,n:"+1D",b:"しゅう(from to 01)|きっか|かいせい(エンドクレジット)|春|夢月|July",tk:"https://waverwaver.net/2026/12/07/2027%e5%b9%b401%e6%9c%8808%e6%97%a5%e9%87%91/"});
E.push({d:"2027-01-09",v:"waver",t:"『アメジスト』",o:"17:00",s:"17:15",a:2500,dr:3000,n:"U22 ¥2,000・+1D",b:"Oborobi《朧灯》|黄色い音楽|FREOLI|石山十口|ManKind",tk:"https://waverwaver.net/2026/12/07/2027%e5%b9%b401%e6%9c%8809%e6%97%a5%e5%9c%9f/"});
E.push({d:"2027-01-11",v:"waver",t:"『新春!otona開き』",o:"15:50",s:"16:10",a:2500,dr:3000,n:"U22 ¥2,000・+1D",b:"バース|mele|ならみちwith同級生|dejima|中山ケイタ",tk:"https://waverwaver.net/2026/12/07/2027%e5%b9%b401%e6%9c%8811%e6%97%a5%e6%9c%88%e7%a5%9d/"});
E.push({d:"2027-01-12",v:"waver",t:"『BlueGreen-1st』",o:"18:00",s:"18:20",a:2500,dr:3000,n:"+1D",b:"THE BEACHKUBOYZ|THE COMPROMISE|蝙蝠|ノスタルスキー|Gemüse",tk:"https://waverwaver.net/2026/12/07/2027%e5%b9%b401%e6%9c%8812%e6%97%a5%e7%81%ab/"});
E.push({d:"2027-01-13",v:"waver",t:"『BlueGreen-2nd』",o:"18:00",s:"18:20",a:2500,dr:3000,n:"U22 ¥2,000・+1D",b:"倉渕海band|人間模様|半田弦|white octopus|空中分解クラブ",tk:"https://waverwaver.net/2026/12/07/2027%e5%b9%b401%e6%9c%8813%e6%97%a5%e6%b0%b4/"});
E.push({d:"2027-01-14",v:"waver",t:"『CHALLENGE』",o:"18:00",s:"18:20",a:2400,dr:2900,n:"+1D",b:"わがまま家族|定期とクリームパン|Logic for Girls|July(band set)|MAKOTONI",tk:"https://waverwaver.net/2026/12/07/2027%e5%b9%b401%e6%9c%8814%e6%97%a5%e6%9c%a8/"});
E.push({d:"2027-01-18",v:"waver",t:"『旋律とvoltiger-ｳﾞｫﾙﾃｨｼﾞｪ-』",o:"18:10",s:"18:30",a:2500,dr:3000,n:"+1D",b:"Lunark|壱絶望少女|成御天音|OUTofWIT|ノブユキ|与古田将幸",tk:"https://waverwaver.net/2026/12/10/2027%e5%b9%b401%e6%9c%8818%e6%97%a5%e6%9c%88/"});
E.push({d:"2027-01-19",v:"waver",t:"『It』",o:"18:30",s:"18:50",a:2500,dr:3000,n:"U22 ¥2,000・+1D",b:"ANSEM DiVA|SnagFlan|いとせ半島興行大使|Sun Stripe",tk:"https://waverwaver.net/2026/12/10/2027%e5%b9%b401%e6%9c%8819%e6%97%a5%e7%81%ab/"});
E.push({d:"2027-01-20",v:"waver",t:"『anchanging』",o:"18:30",s:"18:55",a:2400,dr:2900,n:"U22 ¥2,000・+1D",b:"the v!v!d roomy|from to 01|業務未練|g√ow",tk:"https://waverwaver.net/2026/12/10/2027%e5%b9%b401%e6%9c%8820%e6%97%a5%e6%b0%b4/"});
E.push({d:"2027-01-21",v:"waver",t:"『feedback loop』",o:"18:20",s:"18:40",a:2500,dr:3000,n:"+1D",b:"The Moratorium|ノイジーブレイン|Urban escape|Leap back",tk:"https://waverwaver.net/2026/12/10/2027%e5%b9%b401%e6%9c%8821%e6%97%a5%e6%9c%a8/"});
E.push({d:"2027-01-25",v:"waver",t:"『チャッティーワンズ』",o:"18:20",s:"18:40",a:2500,dr:3000,n:"+1D",b:"recipe|みぃーてる。|すのはらみお|ジャパセク|ルイス倉田",tk:"https://waverwaver.net/2026/12/10/2027%e5%b9%b401%e6%9c%8825%e6%97%a5%e6%9c%88/"});
E.push({d:"2027-01-28",v:"waver",t:"WAVER 1/28公演",a:2500,dr:3000,n:"U22 ¥2,000・+1D",b:"レトロマシンガンラバーズ|パぁ(band set)|Leap back|Nemesilly|8.2seconds",tk:"https://waverwaver.net/2026/12/10/2027%e5%b9%b401%e6%9c%8828%e6%97%a5%e6%9c%a8/"});
E.push({d:"2027-01-29",v:"waver",t:"『ONE』",a:2500,dr:3000,n:"U22 ¥2,000・+1D",b:"すずかん(Lux pipe)|細川武琉|零雨",tk:"https://waverwaver.net/2026/12/10/2027%e5%b9%b401%e6%9c%8829%e6%97%a5%e9%87%91/",x:1});
E.push({d:"2027-01-30",v:"waver",t:"『POWERPOPUPDATE』",a:2500,dr:3000,n:"U22 ¥2,000・+1D",b:"RUSSIA GROUP|Millenia|emal|タツヤ(Boo bee Boo)|ハチトラズ",tk:"https://waverwaver.net/2026/12/10/2027%e5%b9%b401%e6%9c%8830%e6%97%a5%e5%9c%9f%e3%80%8anight%e3%80%8b/"});
E.push({d:"2027-01-31",v:"waver",t:"Nakamura Hak Plugless Live Tour『異端』Final",o:"17:30",s:"18:00",b:"Nakamura Hak|mzsrz (弾き語りSET)",tk:"https://waverwaver.net/2026/10/11/2027%e5%b9%b401%e6%9c%8831%e6%97%a5%e6%97%a5/",so:1});
E.push({d:"2027-01-04",v:"shangrila",t:"きゃんどるぱーてぃー！vol.40",o:"14:00",s:"14:30",a:3500,dr:4500,n:"2部制（1部 14:00/14:30・2部 17:45/18:15）・各+1D¥700",b:"すきゃんどーる",tk:"https://livepocket.jp/e/sdoll2027010401"});
E.push({d:"2027-01-05",v:"shangrila",t:"やみおちっvol.31",o:"14:00",s:"14:30",a:0,dr:1000,n:"2部制。料金は1部（2部 18:15/18:45は前売¥3,500／当日¥4,000）・各+1D¥700",b:"diabell",tk:"https://livepocket.jp/e/diabell_0105_1"});
E.push({d:"2027-01-06",v:"shangrila",t:"BABYTANTS presents. Road to LIQUIDROOM「マジックアワーイズライブ vo.5」",o:"18:00",s:"18:30",a:3000,dr:3600,n:"女性・U25 ¥1,500・+1D¥700",b:"BABYTANTS|ゆるめるモ！|ELEVYZ|RED-i|NINGENKYOU|GREAT MONKEYS",tk:"https://livepocket.jp/e/n3lhs"});
E.push({d:"2027-01-07",v:"shangrila",t:"†GOTHIC CHURCH†",o:"14:00",s:"14:30",a:4000,dr:4500,n:"2部制（1部 14:00/14:30・2部 18:15/18:45）・各+1D¥700",b:"DeXeultio",tk:"https://livepocket.jp/e/konchan-omedeto-20270107-1"});
E.push({d:"2027-01-08",v:"shangrila",t:"万里一空 -special edition-",o:"18:15",s:"19:00",a:4500,n:"学割 ¥3,500・+1D¥700",b:"NELKE|WOMCADOLE",tk:"https://livepocket.jp/e/e_hll"});
E.push({d:"2027-01-10",v:"shangrila",t:"SUZUNE活動15周年記念 Birthday One-Man Live「Keep the Promise」",o:"18:00",s:"19:00",a:5000,n:"スタンディングの料金（シッティング ¥8,000ほか）・+1D¥700",b:"SUZUNE",tk:"https://suzunedayo.theshop.jp/items/156643860"});
E.push({d:"2027-01-11",v:"shangrila",t:"ROAD TO ZEPP SHINJUKU 強くてにゅーげーむ主催『強定』VOL.5 ～ ZEPP SHINJUKU挑戦者特別編 ～",o:"11:00",s:"11:30",a:2500,dr:3500,n:"前方 ¥4,000・後方ご新規様 ¥0（当日は各+¥1,000）・+1D¥700",b:"強くてにゅーげーむ|アップアップガールズ（2）|GANGDEMIC|レッスントゥミー|大宮I☆DOLL",tk:"https://ticketdive.com/event/roadtozeppshinjuku111"});
E.push({d:"2027-01-14",v:"shangrila",t:"ホロパレ!! vol.22",o:"14:00",s:"14:30",a:3500,dr:4000,n:"2部制（1部 14:00/14:30・2部 18:15/18:45）・各+1D¥700",b:"ホローホログラム",tk:"https://livepocket.jp/e/holopare270114_1"});
E.push({d:"2027-01-16",v:"shangrila",t:"myojou Winter Vol.03",o:"18:30",s:"19:00",a:0,n:"一般無料（VIP ¥6,000）・+1D¥700",b:"myojou",tk:"https://ticketdive.com/event/myojouWinter3"});
E.push({d:"2027-01-22",v:"shangrila",t:"HITORI-ATELIER 2027 FIRST MEETING",o:"18:15",s:"19:00",a:5500,n:"+1D¥700",b:"ヒトリエ",tk:"https://www.shan-gri-la.jp/tokyo/2027/01/",so:1});
E.push({d:"2027-01-03",v:"251",t:"白虎。フェス　新春SP",o:"14:00",a:3500,n:"+1D",b:"JaccaPoP|XOXO EXTREME|原宿眠眠|ゆいざらす|はるちろ|JUN FANTATHEATER|夢城あむ",tk:"https://tiget.net/events/545746"});
E.push({d:"2027-01-08",v:"251",t:"カレンちゃん生誕祭2027",o:"18:20",s:"18:50",a:2500,dr:3000,n:"VIP ¥14,000・U-22 ¥1,500（前売のみ）・+1D",b:"demipogune|カレンちゃん生誕バンド|グデイ|CUBΣLIC|水槽とクレマチス",tk:"https://club251.com/schedule/?mo=1&yr=2027"});
E.push({d:"2027-01-13",v:"251",t:"かみじょうちひろ Birthday Live めぐりあい歌謡祭",o:"16:00",s:"16:30",a:5000,n:"2部制（1部 16:00/16:30は公開リハーサル・2部 19:30/20:00）。後方立ち見の料金（前方椅子席 ¥6,800）・+1D",b:"大胡田なつき(パスピエ)|前田恭介(androp)|HAJIMETAL(mezcolanza)|かみじょうちひろ",tk:"https://eplus.jp/sf/detail/4620830001-P0030001"});
E.push({d:"2027-01-14",v:"251",t:"クロスオーバー企画第3弾!! PSYCHO DAZE BASS × DRUM☆GODS",o:"17:40",s:"18:00",a:5500,n:"2部制（1部 17:40/18:00・2部 20:10/20:30）。後方立ち見の料金（前方椅子席 ¥6,800）・+1D",b:"MASAKI|IKUO|Boogie(JILUKA)|篤人|JOE|SORA(DEZERT)",tk:"https://eplus.jp/sf/detail/4602580001-P0030001",so:1});
E.push({d:"2027-01-17",v:"251",t:"LUNCH TIME ROCKERS",o:"12:30",s:"13:00",a:2500,dr:2500,n:"+1D・DJ：ISHIKAWA",b:"RAISE A FLAG|THE WANDERERS 1991",tk:"https://club251.com/schedule/?mo=1&yr=2027"});
E.push({d:"2027-01-22",v:"251",t:"AKARA presents \"REDLINE\" Vol.2",o:"18:30",s:"19:00",a:3500,dr:4500,n:"+1D",b:"AKARA|ASH FRAST",tk:"https://livepocket.jp/e/251270122"});
E.push({d:"2027-01-23",v:"251",t:"サンキュー2ndアルバム恋のローラースケーター発売記念〜20年ぶりのワン・ツー・サンキュー！",a:3500,dr:4000,n:"+1D",b:"サンキュー|THE JUNGLES!!!|トリルダン|MOTAHEAD|BYJP",tk:"https://livepocket.jp/e/251270123"});
E.push({d:"2027-01-24",v:"251",t:"wilberry & the MADRAS pre.- SHOUT TO THE TOP -",o:"18:00",s:"18:30",a:3500,n:"+1D・DJ：ume-rock",b:"the MADRAS|wilberry|ニーネ|スキップカウズ",tk:"https://eplus.jp/sf/detail/4637440001-P0030001"});
E.push({d:"2027-01-29",v:"251",t:"リールー presents 鏡華水月vol.7",o:"18:00",s:"18:30",a:4000,dr:4500,n:"+1D",b:"リールー|Bug Holic|Days,near LAND|Melltaku|The Shady",tk:"https://livepocket.jp/e/251270129"});
E.push({d:"2027-01-30",v:"251",t:"JUNK ROCK BABY",o:"18:30",s:"18:30",a:3000,dr:3500,n:"+2D¥1,200・DJ：ABICO、OSA、HI-DE、Daddy-O-NOV",b:"RED ROCK|エジャニカンズ|THUNDERROADS|SCREAMiN MUMMY CAT|FLOPPY PINKIES",tk:"https://eplus.jp/sf/detail/4655870001-P0030001"});
E.push({d:"2027-01-13",v:"holic",t:"いろは pre. 「hanataba Vol.2」",a:2300,dr:2800,n:"+1D",b:"Astel glow|low's|Pisca|Chew",tk:"https://liveholic.jp/schedule/2027/01/_pre_hanataba_vol2.php",x:1});
E.push({d:"2027-01-14",v:"holic",t:"いろは pre. 「hanataba Vol.3」",a:2300,dr:2800,n:"+1D",b:"アイオモイ|エントラスト|シャロームハウス|A.u.w|アモロゼシア|√novA",tk:"https://liveholic.jp/schedule/2027/01/_pre_hanataba_vol3.php"});
E.push({d:"2027-01-17",v:"holic",t:"現実と幻想の境目",o:"14:00",s:"14:30",a:2000,dr:2500,n:"+1D",b:"durkheim|switch board|shoals|Kuu Craft|透明ジンジャー|感響-kankyou|Ogham|山脈地帯|腕|jyoriku",tk:"https://liveholic.jp/schedule/2027/01/post_906.php"});
E.push({d:"2027-01-18",v:"holic",t:"COLORFUL POP PARADE",o:"18:00",s:"18:30",a:2800,dr:3300,n:"+1D",b:"はいた雨ツブ|KAWAUSO NIGHT QUESTION...?|SideWays|ハリネズミの休日|ワッフルストア|ミナトロジカ",tk:"https://liveholic.jp/schedule/2027/01/colorful_pop_parade_1.php"});
E.push({d:"2027-01-19",v:"holic",t:"Find Your Song vol.4",o:"18:00",s:"18:30",a:2000,dr:2500,n:"+1D",b:"unhope|ナキソラ|トラックジャケッツ",tk:"https://liveholic.jp/schedule/2027/01/1_19_find_your_song.php",x:1});
E.push({d:"2027-01-22",v:"holic",t:"YORU NO ODORIKORU NO",o:"18:30",s:"19:00",a:2000,dr:2500,n:"+1D",b:"Yebab|The tRipod Bishop|KirschBonBon",tk:"https://liveholic.jp/schedule/2027/01/yoru_no.php",x:1});
E.push({d:"2027-01-23",v:"holic",t:"【4F Bar】Colorful",o:"18:30",s:"19:00",a:2500,dr:3000,n:"+1D",b:"市川周|カズミナナ|碧井 陽一|ねく|拓音|yuna.",tk:"https://liveholic.jp/schedule/2027/01/4f_barcolorful_1.php"});
E.push({d:"2027-01-24",v:"holic",t:"下北沢LIVEHOLIC × オレンジの街 毎月共同企画 〜君をこの街に染め上げて vol.5〜",o:"15:00",s:"15:30",a:0,n:"入場無料（2D代別）",b:"オレンジの街|camellia|Sar mo waits|Wolf in Car|MANUKA|サカナノアシ|BAKA",tk:"https://liveholic.jp/schedule/2027/01/liveholic_vol5.php",x:1});
E.push({d:"2027-01-25",v:"holic",t:"NEO POP JUNCTION",o:"17:30",s:"18:00",a:2500,dr:3000,n:"+1D",b:"岡村丁寧|freespace|Rummy Nose Tetra|BlooMoon|人装美人|赤塚壮太|Loavy",tk:"https://liveholic.jp/schedule/2027/01/neo_pop_junction_3.php"});
E.push({d:"2027-01-25",v:"holic",t:"【4F Bar】今日も歌になる。vol.3",o:"18:30",s:"19:00",a:2000,dr:2500,n:"+1D",b:"アルガシュンスケ|はやかわけい|小山涼介|紘來|おおうちこうへい|ほしはるき",tk:"https://liveholic.jp/schedule/2027/01/4f_barvol3_1.php"});
E.push({d:"2027-01-26",v:"holic",t:"Side to Shimokitazawa",o:"18:00",s:"18:30",a:2500,dr:3000,n:"+1D",b:"GET OUT OF THE HOLE|Ode to the End|鉈車",tk:"https://liveholic.jp/schedule/2027/01/side_to_shimokitazawa.php"});
E.push({d:"2027-01-27",v:"holic",t:"俺の生き様！！",o:"18:30",s:"19:00",a:3000,dr:4000,n:"+1D",b:"樋口侑希(WOMCADOLE)|髙浪 凌(ジュウ)|小柴タケト(Cloudy)|寺中友将(KEYTALK)",tk:"https://liveholic.jp/schedule/2027/01/post_919.php"});
E.push({d:"2027-01-28",v:"holic",t:"すきに踊れ！ vol.1",o:"18:00",s:"18:30",b:"The Poraliscope|Neil DiMC|backdav|inari|Overflow",tk:"https://liveholic.jp/schedule/2027/01/_vol1_12.php"});
E.push({d:"2027-01-29",v:"holic",t:"Side to Shimokitazawa",o:"18:00",s:"18:30",a:2500,dr:3000,n:"+1D",b:"GET OUT OF THE HOLE|Ode to the End|鉈車",tk:"https://liveholic.jp/schedule/2027/01/side_to_shimokitazawa_2.php",x:1});
E.push({d:"2027-01-29",v:"holic",t:"【4F Bar】Ranunculus",o:"18:30",s:"19:00",a:2500,dr:3000,n:"+1D",b:"夕惟|平野 純輔|莉奈|西躰優希|米澤 海",tk:"https://liveholic.jp/schedule/2027/01/ranunculus.php"});
E.push({d:"2027-01-31",v:"holic",t:"かけらを拾い集めて",o:"11:30",s:"12:00",a:2800,dr:3300,n:"+1D",b:"esoragoto|Laica|藍空と月|Edetale",tk:"https://liveholic.jp/schedule/2027/01/post_935.php",so:1});
E.push({d:"2026-12-31",v:"chikamichi",t:"近道大忘年会2026",b:"折川仁(奔走狂走局)|宮路三鼓(ドカドカ)|戌亥(Cera)|あるた(あいか:クラブ)|サトヨシ(BIG MOUSE GLORY)|コクボ(人間模様)|モモノマナト(爛漫天国)|サンドウ(そよ風1万発)|カノン(三毛とアネモネ)|森 奎太朗 (AUBREI)|守屋友翔(Ripcord)",tk:"https://chikamichi-otemae.com/chikamichi/4249/",x:1});
E.push({d:"2027-01-06",v:"chikamichi",t:"『Jinsei ni Namida Ari』-下北沢近道4周年記念公演-",b:"ひおり(band set)|ヨルノピクニック|ONEDA！|エントラスト|LATERE",tk:"https://chikamichi-otemae.com/chikamichi/4232/"});
E.push({d:"2027-01-08",v:"chikamichi",t:"BIG MOUSE GLORY pre. 連続自主企画第一弾「躁鬱爆散GIG!」",b:"BIG MOUSE GLORY|ガロ|あいか:クラブ|極東飯店",tk:"https://chikamichi-otemae.com/chikamichi/4209/"});
E.push({d:"2027-01-09",v:"chikamichi",t:"雨ノ杏 1st ONE-MAN LIVE 『旱天の慈雨』",b:"雨ノ杏",tk:"https://chikamichi-otemae.com/chikamichi/4211/"});
E.push({d:"2027-01-11",v:"chikamichi",t:"『Small Light』-下北沢近道４周年記念公演-",b:"suzuro|雨つつ寝|KOMAGOME|The Märbles|Noime。",tk:"https://chikamichi-otemae.com/chikamichi/4234/"});
E.push({d:"2027-01-12",v:"chikamichi",t:"fusion",b:"無患子|LONELY BABY DOLL|CKOUR",tk:"https://chikamichi-otemae.com/chikamichi/4252/"});
E.push({d:"2027-01-15",v:"chikamichi",t:"人工天国 企画公演『式日』",b:"人工天国|ベイビーフーノー|是猫",tk:"https://chikamichi-otemae.com/chikamichi/4132/"});
E.push({d:"2027-01-17",v:"chikamichi",t:"ドラマチックアラスカ pre.「アラスカナイズゼロキョリワンマン 2026-2027」",b:"ドラマチックアラスカ",tk:"https://chikamichi-otemae.com/chikamichi/4168/"});
E.push({d:"2027-01-20",v:"chikamichi",t:"「utopia」",b:"宇宙遊泳|軒下はたち|Kina Krush|sweatpool|yorishiro",tk:"https://chikamichi-otemae.com/chikamichi/4189/"});
E.push({d:"2027-01-21",v:"chikamichi",t:"変態エンジン&下北沢近道 共催自主企画「ボーイ・ミーツ・変態」",b:"変態エンジン|ベイビーフーノー|帰翠域|あいか:クラブ",tk:"https://chikamichi-otemae.com/chikamichi/4205/"});
E.push({d:"2027-01-24",v:"chikamichi",t:"超☆社会的サンダル pre.「新☆春 楽園、此処二有リ。其之二」",b:"超☆社会的サンダル",tk:"https://chikamichi-otemae.com/chikamichi/4207/"});
E.push({d:"2027-01-27",v:"chikamichi",t:"「HAPPY NIGHT」",b:"アイオモイ|トラックジャケッツ|みあれ|toy2|white octopus",tk:"https://chikamichi-otemae.com/chikamichi/4236/"});
E.push({d:"2027-01-28",v:"chikamichi",t:"里見晃太郎pre.『Jinsei ni Namida Ari』~伊豆大島へ~",b:"浦小雪(Sundae May Club)|前田祐快(さらば帝国)|江野利内",tk:"https://chikamichi-otemae.com/chikamichi/4227/"});
E.push({d:"2027-01-29",v:"chikamichi",t:"里見晃太郎pre.『Jinsei ni Namida Ari』~伊豆大島へ~",b:"かんぺきな星|ヘアピンカーブ|teiichi",tk:"https://chikamichi-otemae.com/chikamichi/4229/",x:1});
E.push({d:"2027-01-30",v:"chikamichi",t:"里見晃太郎pre.『Jinsei ni Namida Ari』~伊豆大島へ~",b:"night roomers|ヨルノピクニック|アイジロ。|シベリアンハスキー|海月にさされたら|irienchy",tk:"https://chikamichi-otemae.com/chikamichi/4230/"});
E.push({d:"2027-01-31",v:"chikamichi",t:"里見晃太郎pre.『Jinsei ni Namida Ari』~伊豆大島へ~",b:"山崎大樹(deddecay)|Reinore|おかえり|奔走狂走局|grating hunny|アンジーモーテル",tk:"https://chikamichi-otemae.com/chikamichi/4231/"});
E.push({d:"2027-01-06",v:"chikamatsu",t:"新春！！歌い始め！！",a:0,n:"入場無料（+1D）・予約不要",b:"ヨシキ(ORCALAND)|ヨコスカアラタ(Paper moon Endroll)|永野(MOCKEN)|冨岡 竜之介(月と徒花)|小林カナ(プルスタンス)|イシカワナオ(ADLER°)|フクダチナツ(ウマシカて)|ふなしゅー(soyouth)|よるね(ミッドナイトシープ)|いちのせひなた(kogare)|高松力都(Mitei)|コトミ(メトロワ)|知咲季(kilaku。)",tk:"https://chikamatsu-nite.com/schedule/2027/01/06-id3689.php"});
E.push({d:"2027-01-07",v:"chikamatsu",t:"『CHIKAMATSU New Year survival 2027 Day1』",o:"14:00",s:"14:30",a:1500,dr:2000,n:"+2D¥1,400",b:"Slimy Morning|ハナミチ|sidewynder|unhope|サクラメント|BOSTERI|リンイシヅカ(band set)|Lynx|エントラスト|GO SEE REGRET",tk:"https://chikamatsu-nite.com/schedule/2027/01/07-id3693.php"});
E.push({d:"2027-01-08",v:"chikamatsu",t:"『CHIKAMATSU New Year survival 2027 Day2』",o:"14:00",s:"14:30",a:1500,dr:2000,n:"+2D¥1,400",b:"星間軌道|ラストラリー|kilaku。|ヒューマンエラー|ミッドナイトシープ|Anthias|Drop!!!!|Re:Flame|少年神話|JAYWOCK",tk:"https://chikamatsu-nite.com/schedule/2027/01/08-id3692.php"});
E.push({d:"2027-01-10",v:"chikamatsu",t:"宇宙団 新春ワンマンライブ『福福』",o:"12:00",s:"12:30",a:3000,dr:3000,n:"学生 ¥0（要学生証）・+1D",b:"宇宙団",tk:"https://tiget.net/events/539880"});
E.push({d:"2027-01-10",v:"chikamatsu",t:"サヨナカ 2nd EP「afterglow」リリースツアー『消えないものを抱えて』東京編",o:"18:30",s:"19:00",a:2500,dr:3000,n:"U-22 前売¥1,300／当日¥1,800・+1D¥700",b:"サヨナカ|ヤサシクアレ|ライラックヘイジー|ミッドナイトシープ",tk:"https://chikamatsu-nite.com/schedule/2027/01/10-id3710.php"});
E.push({d:"2027-01-15",v:"chikamatsu",t:"星間軌道 自主企画",a:2500,dr:3000,b:"星間軌道",tk:"https://chikamatsu-nite.com/schedule/2027/01/15-id3623.php",x:1,f:"taiban"});
E.push({d:"2027-01-16",v:"chikamatsu",t:"『ひみつきちvol.1』",a:2500,dr:2500,n:"+1D",b:"4clutch|MAYLIE|alline|UZU|ミッドナイトシープ",tk:"https://chikamatsu-nite.com/schedule/2027/01/16-id3687.php"});
E.push({d:"2027-01-17",v:"chikamatsu",t:"『世界は君が創るモノ』",o:"15:30",s:"16:00",a:3000,dr:3500,n:"U-22 前売¥2,000／当日¥2,500",b:"イノクロニクル|ミルミールズ|マクラ|ステレオドロシー|おかえり|ONEDA！|吸空サイダー",tk:"https://tiget.net/events/548357"});
E.push({d:"2027-01-22",v:"chikamatsu",t:"Emanone 1st mini Album「声が届くまで」release event『この空の下で』",a:2700,dr:3000,n:"手売り ¥2,500・+1D",b:"Emanone|ザ ドーベルマンション|紫月×峰(あるゆえ)|マチカドラマ",tk:"https://chikamatsu-nite.com/schedule/2027/01/22-id3691.php"});
E.push({d:"2027-01-23",v:"chikamatsu",t:"NENEIS pre.『ディスコれ、東京。』",o:"17:00",s:"17:30",a:2800,dr:3300,n:"学割 ¥1,800・+1D",b:"NENEIS|め組|パーマトリックス|Bone Hair Neck|魅力女。",tk:"https://livepocket.jp/e/qi9dz"});
E.push({d:"2027-01-24",v:"chikamatsu",t:"『POPSを舐めるな！！！』",o:"17:30",s:"18:00",a:2500,dr:3000,n:"U-22 前売¥2,000／当日¥2,500・+1D¥700",b:"はいた雨ツブ|cupid tem|透明|あんぱん家(ち)|SHE IS LIGHT",tk:"https://chikamatsu-nite.com/schedule/2027/01/24-id3715.php"});
E.push({d:"2027-01-25",v:"chikamatsu",t:"『CHIKAMATSU SAMPLER 2027』収録アーティスト選考ライブ",o:"17:15",s:"17:45",a:2300,dr:2800,n:"+1D",b:"セピアランド|Drop!!!!|サンカクスイ|Akago hims|Re:Flame|JUGEM.",tk:"https://chikamatsu-nite.com/schedule/2027/01/25-id3702.php"});
E.push({d:"2027-01-26",v:"chikamatsu",t:"『CHIKAMATSU SAMPLER 2027』収録アーティスト選考ライブ",o:"17:15",s:"17:45",a:2300,dr:2800,n:"+1D",b:"弱社男性|WONDER WALL|ラストラリー|REVEMERE|ナナケタ|BOSTERI",tk:"https://chikamatsu-nite.com/schedule/2027/01/26-id3703.php"});
E.push({d:"2027-01-27",v:"chikamatsu",t:"『CHIKAMATSU SAMPLER 2027』収録アーティスト選考ライブ",o:"17:15",s:"17:45",a:2300,dr:2800,n:"+1D",b:"unhope|ヒューマンエラー|星間軌道|VAUMKUCHEN|KISARAGI|アネモネ",tk:"https://chikamatsu-nite.com/schedule/2027/01/27-id3704.php"});
E.push({d:"2027-01-29",v:"chikamatsu",t:"ザ・あどばん Pre.『Beyond Home』〜京都・東京・大阪ツアーライブ〜",o:"18:30",s:"19:00",a:3000,n:"U18 ¥2,500・+1D",b:"ザ・あどばん",tk:"https://eplus.jp/theaddban/",x:1,f:"taiban"});
E.push({d:"2027-01-30",v:"chikamatsu",t:"Sissylamp 8th anniversary Special Live「弱虫達の青き春」",o:"17:30",s:"18:00",a:2500,dr:3000,b:"Sissylamp",tk:"https://chikamatsu-nite.com/schedule/2027/01/30-id3714.php"});
E.push({d:"2026-12-21",v:"mona",t:"『年の瀬の』",o:"19:00",s:"19:15",a:2800,n:"+1D",b:"kyon|Ohana Misaki|haguwanemui|にんじん苦手",tk:"https://www.mona-records.com/livespace/27479/"});
E.push({d:"2027-01-08",v:"mona",t:"『LOW'S BAR 〜miyano tetsuro BIRTHDAY edition〜』",o:"18:00",s:"18:00",a:3000,n:"+1D¥700・DJ：長嶋トモヒコ、よしえ",b:"宮野哲郎 with カノユウジ&松井リカ|SUZZY(OLEDICKFOGGY)|THE FOREVERS|樋口三四郎|CoolRuins",tk:"https://www.mona-records.com/livespace/27397/"});
E.push({d:"2027-01-10",v:"mona",t:"mona records×ULTRA-VYBE pre.“VYBE FORWARD LIVE SHOW”",o:"18:00",s:"18:30",a:2300,dr:2300,n:"学生 ¥1,000・+1D¥700",b:"藍空と月|appi|nerdneko|voyager|Wednesday Wonderland.",tk:"https://www.mona-records.com/livespace/27017/"});
E.push({d:"2027-01-15",v:"mona",t:"コーヒーハウス・モナレコーズ",o:"19:00",s:"19:00",a:3900,dr:4300,n:"+1D¥700・DJ：新井俊也（冗談伯爵）",b:"小西康陽|前園直樹(冗談伯爵)",tk:"https://www.mona-records.com/livespace/27299/"});
E.push({d:"2027-01-16",v:"mona",t:"『振り返ればそこに道がある。 〜丸岡雅弘バンド演奏会〜』",o:"12:00",s:"12:30",a:3000,n:"昼公演・+1D",b:"丸岡雅弘|itsukamimoza|結構生活",tk:"https://www.mona-records.com/livespace/27168/"});
E.push({d:"2027-01-16",v:"mona",t:"Mellow Fellow presents『I Gotta! Feelin' Vol.39』-Brandnew Tokyo Rhythm & Blues Style-",o:"18:30",s:"18:30",a:2800,n:"+1D・DJ：REI、Sue、Maki",b:"mellow fellow",tk:"https://www.mona-records.com/livespace/27378/"});
E.push({d:"2027-01-17",v:"mona",t:"カミングアップ vol.62",o:"12:00",s:"12:30",a:2800,dr:3300,n:"昼公演・+1D¥700",b:"Nagie Lane|Toshi and his magic band(弾き語り)|nagisavïesaband",tk:"https://www.mona-records.com/livespace/27447/"});
E.push({d:"2027-01-17",v:"mona",t:"～modern room～『The Sound Gallery Vol.37』",o:"18:30",s:"18:30",a:2800,n:"+1D・DJ：原GEN秀樹",b:"睡眠船|正山陽子BAND|かべあつめ",tk:"https://www.mona-records.com/livespace/27414/"});
E.push({d:"2027-01-19",v:"mona",t:"TOKYO PLAYGROUND nano#4",o:"18:30",s:"19:00",a:2000,n:"学生 ¥1,000（要学生証）・+1D",b:"花想い|DISCO!!|エブリデイトキメキ|ダウン・バイ・ロー",tk:"https://www.mona-records.com/livespace/27364/"});
E.push({d:"2027-01-28",v:"mona",t:"“Good Beer, Good Vibes”『Grow Up! Vol.10』",o:"18:30",s:"18:30",a:1000,n:"+1D・DJ：tete、キャロルアイ、MIDORI、Soshi Tamura",b:"中村ジョー|raddiewoo|Rae Spoon|Shimada ＆ Zuma",tk:"https://www.mona-records.com/livespace/27442/"});
E.push({d:"2027-01-31",v:"mona",t:"NOITON SHOW -THE FIRST MISSION-",o:"11:45",s:"12:00",a:2500,dr:3200,n:"昼公演・+1D・DJ：TajiTaji",b:"NOITON|bulbs of passion|LIVING ASTRO（Solo）|舌出して死んだふり",tk:"https://www.mona-records.com/livespace/27286/"});
E.push({d:"2026-12-21",v:"livehaus",t:"Magical Garden（深夜）",s:"24:30",a:3000,n:"深夜公演（24:30 OPEN/START）・+1D・LIVE+DJ",b:"Indus&Rocks",tk:"https://livehaus.jp/event/20261221-2f3c1e/",x:1,f:"taiban"});
E.push({d:"2026-12-27",v:"livehaus",t:"UNLOCK Vol.2",o:"19:30",s:"20:00",dr:2000,n:"+1D・GUEST MC：Reugene",b:"三IX|type-R|kmatt|nouzen|szk|bay-b",tk:"https://livehaus.jp/event/20261227-478501/"});
E.push({d:"2026-12-28",v:"livehaus",t:"BALKAN BEATS TOKYO 大忘年SP",s:"17:00",dr:3000,n:"DJ：知久豊、ナミキシンゴ、suzaku、nak8me、mmfh66、Bunnys Tokio",b:"Otoji + Ray band set|Theo Mizú & Banda|Mumbia Y Sus Candelosos|COOL FOOL|池田ナルヒサ + 川崎テツシ + 平井ジン",tk:"https://livehaus.jp/event/20261228-cc7fba/"});
E.push({d:"2026-12-31",v:"livehaus",t:"GOODBYE 2026 / HALLO 2027",o:"14:00",s:"14:00",dr:2400,n:"当日券のみ・+1D・再入場可",b:"小西康陽|ロボ宙 & VIDEOTAPEMUSIC|It's My Pleasure|TUCKER|でぶコーネリアスEX|MEGA X|THREE RING CIRCUS|OCHA∞ME|エンヤコーラーズ feat. おきゃなぴー",tk:"https://livehaus.jp/event/20261231-f6ff18/"});

E.push({d:"2027-02-01",v:"shelter",t:"サードチルドレン：セカンドインパクト -SHOZO、生誕39周年記念-",o:"19:00",s:"19:30",b:"Large House Satisfaction|ANABANTFULLS|the twenties"});
E.push({d:"2027-02-03",v:"shelter",t:"URGE FILM presents KEROSENE 454 JAPAN TOUR 2027",o:"19:00",s:"19:30",b:"KEROSENE 454|Dirt Copy|Fennel"});
E.push({d:"2027-02-04",v:"shelter",t:"フラワーカンパニーズ 38周年ツアー「38 SPECIALS」",o:"18:30",s:"19:00",n:"ワンマン",b:"フラワーカンパニーズ"});
E.push({d:"2027-02-05",v:"shelter",t:"Trash of Acorn『TOO FUN』Release Tour",o:"18:30",s:"19:00",b:"Trash Of Acorn"});
E.push({d:"2027-02-06",v:"shelter",t:"ギャル☆万歳〜俺たちの太陽〜",o:"12:00",s:"12:30",n:"昼公演",b:"守乃まも"});
E.push({d:"2027-02-06",v:"shelter",t:"Half time Old presents \"戦ってるんだ\" ツーマンツアー 2026-2027",o:"19:00",s:"19:30",b:"Half time Old|reGretGirl"});
E.push({d:"2027-02-07",v:"shelter",t:"ENDALL presents \"二重螺旋\"",o:"12:00",s:"12:30",n:"昼公演",b:"ENDALL|GREEN MILK FROM THE PLANET ORANGE"});
E.push({d:"2027-02-08",v:"shelter",t:"goldmari / 松明",o:"18:50",s:"19:20",b:"Loojy|BYEE|the ROUND|MOCKEN"});
E.push({d:"2027-02-09",v:"shelter",t:"サウルス pre. 2MAN LIVE SHOW「KILLER STREET」",o:"19:30",s:"20:00",b:"サウルス",x:1});
E.push({d:"2027-02-10",v:"shelter",t:"Lenalee anaphylaxic Tour FINAL",o:"19:00",s:"19:20",b:"Lenalee|WELL DONE|SABOTAGE|Griev fib"});
E.push({d:"2027-02-11",v:"shelter",t:"NottDagr pre.「FLAG」",o:"11:45",s:"12:15",n:"昼公演",b:"Bray me|キノコホテル"});
E.push({d:"2027-02-11",v:"shelter",t:"メとメ 周年イベント『僕らが集まるいつものライブハウス vol.5』",o:"18:30",s:"19:00",b:"メとメ|インナージャーニー"});
E.push({d:"2027-02-12",v:"shelter",t:"hotspring Tour \"DAYDREAM YOUTH\"",o:"19:00",s:"19:30",b:"hotspring"});
E.push({d:"2027-02-13",v:"shelter",t:"HERE 東名阪フリーワンマン「ブッ放し還元祭!!」",o:"12:00",s:"12:30",n:"昼公演・フリーライブ",b:"HERE"});
E.push({d:"2027-02-13",v:"shelter",t:"HARD B SESSIONS -K.B.B-",o:"18:15",s:"19:00",b:"GYOGUN|REND'S|KING BROTHERS"});
E.push({d:"2027-02-14",v:"shelter",t:"ZIGGZAGG NIGHT VOL.15",o:"11:30",s:"12:00",n:"昼公演",b:"VDX"});
E.push({d:"2027-02-14",v:"shelter",t:"小林私主催『有線・寄辺・交差点』",o:"18:30",s:"19:00",b:"小林私|PK shampoo"});
E.push({d:"2027-02-01",v:"flowers",t:"ドンピシャ!!! Vol.15",o:"18:00",s:"18:30",b:"grating|hunny muk|プライドの高い深夜のコンビニアルバイト",x:1});
E.push({d:"2027-02-02",v:"flowers",t:"TASOGARE BUDDY「たそがれバディの新年会 in 下北沢」",o:"18:30",s:"19:00",b:"TASOGARE BUDDY|フジイケンジ"});
E.push({d:"2027-02-03",v:"flowers",t:"Flowers Loft 7th Anniversary \"7 Days of Colorful Two-Man\" THE NINTH APOLLO pre",o:"18:30",s:"19:00",b:"ひだかよしあき|原 昂輝"});
E.push({d:"2027-02-04",v:"flowers",t:"Echo-ｴﾁｮ-",o:"18:30",s:"19:00",b:"Panorama Panama Town|Tyrkouaz"});
E.push({d:"2027-02-05",v:"flowers",t:"GEAR",o:"18:30",s:"18:30",b:"Wool & The Pants|川辺素（BAND SET）"});
E.push({d:"2027-02-07",v:"flowers",t:"ENDSCAPE vol.66",o:"18:30",s:"19:00",b:"ウマシカて|ポップしなないで|海風邪"});
E.push({d:"2027-02-08",v:"flowers",t:"GEAR",o:"19:00",s:"19:30",b:"トリプルファイヤー|tricot -Instrumental-"});
E.push({d:"2027-02-10",v:"flowers",t:"kalmia pre 開花前線vol.5",o:"18:00",s:"18:30",b:"kalmia|The Gentle Flower.|NOEL FRAISE",x:1});
E.push({d:"2027-02-13",v:"flowers",t:"GROOVE IN EXOTICA～Les Khmers vs Emi&Gel",o:"17:30",s:"18:00",n:"DJ：サミー前田",b:"クマイルス|エミとゲル"});
E.push({d:"2027-02-02",v:"que",t:"夜霧のメロディ",b:"Keme with 宮下広輔|はしもとねね|ラナメリサ"});
E.push({d:"2027-02-05",v:"que",t:"HARD ON NIGHT",b:"DEAD BALL BENJAMIN|DAMIA",x:1});
E.push({d:"2027-02-06",v:"que",t:"俺の眼を見ろ！",n:"昼公演",b:"スリルTHEスリル|ザ・キャンピロバクターズ|THE だいじょぶズ"});
E.push({d:"2027-02-06",v:"que",t:"True Coming Dream Vol.10 Ferri-Chrome 3rd Album \"flowers talk every day\" Release Party",b:"Ferri-Chrome|cattle|Hammersmark|Sunameri Lucas"});
E.push({d:"2027-02-07",v:"que",t:"JUST A MILESTONE 小川博永 50歳生誕祭",n:"配信あり",b:"つばきフレンズ|THE TURQUOISE(Kay&Hironaga)|THE ANDS"});
E.push({d:"2027-02-10",v:"que",t:"THEATRE BROOK 40th ANNIVERSARY × SCOOBIE DO",b:"Theatre Brook|SCOOBIE DO"});
E.push({d:"2027-02-11",v:"que",t:"February meeting",b:"NORMAN|CULT FLOWERS|眼鏡ムーヴメント"});
E.push({d:"2027-02-12",v:"que",t:"柳家睦とラットボーンズ × THE NUGGETS ツーマンショウ",b:"柳家睦とラットボーンズ|THE NUGGETS"});
E.push({d:"2027-02-13",v:"que",t:"ぎんがのものがたり",b:"nano.RIPE|織姫はるか"});
E.push({d:"2027-02-14",v:"que",t:"ALIVE AGAIN 30th",n:"ワンマン",b:"勝手にしやがれ"});
E.push({d:"2027-02-02",v:"440",t:"おかしなふたり（奇妙礼太郎とSundayカミデ）× ネコニスズ ツーマンライブ",o:"18:30",s:"19:00",a:4000,n:"1D¥700別",b:"おかしなふたり（奇妙礼太郎とSundayカミデ）|ネコニスズ",tk:"https://eplus.jp/sf/detail/4637830001-P0030001"});
E.push({d:"2027-02-03",v:"440",t:"メルキュリオ",o:"18:30",s:"19:00",a:3000,dr:3500,n:"1D¥700別",b:"ナツノコエ|東京カメレオン|The Folie Phantom|Oh my!",tk:"https://livepocket.jp/e/440270203"});
E.push({d:"2027-02-05",v:"440",t:"SAX CATS ＋茫洋トリオ〜ReedとRhythm",o:"19:00",s:"19:00",a:4500,dr:4500,n:"+1D・DJ：第三者",b:"SAX CATS|茫洋トリオ",tk:"https://tiget.net/events/533288"});
E.push({d:"2027-02-06",v:"440",t:"moools単独公演「3oools」",o:"12:00",s:"12:30",a:3500,dr:4000,n:"1D¥700別・昼公演",b:"moools",tk:"https://eplus.jp/sf/detail/4631050001-P0030001"});
E.push({d:"2027-02-09",v:"440",t:"Moonstruck Valentine",o:"18:30",s:"19:00",a:4000,dr:4500,n:"+1D・学生前売¥3,800",b:"渡邉瑠菜バンド|山内万雛バンド",tk:"https://livepocket.jp/e/440270209"});
E.push({d:"2027-02-12",v:"440",t:"音沙汰良好",o:"19:00",s:"19:30",a:3500,dr:4000,n:"+1D・DJ：ISHIKAWA",b:"高木フトシ|富澤タク",tk:"https://tiget.net/events/542372"});
E.push({d:"2027-02-14",v:"440",t:"中山加奈子の『バラ色のバレンタインデー2027～ありがとう！15周年記念バレンタイン～』",o:"16:30",s:"19:00",a:5500,dr:6000,n:"+1D",b:"中山加奈子と続・しめさば",tk:"https://livepocket.jp/e/440270214"});
E.push({d:"2027-01-30",v:"era",t:"EMERGENZA JAPAN 2027",o:"18:00",s:"18:30",a:3000,dr:4000,b:"DEEPWATER|一神愛音|Samaroi|Cachette|Unas|CHUN.|Leftover"});
E.push({d:"2027-01-31",v:"era",t:"NUCLEAR LIVE.",o:"11:00",s:"11:30",a:4000,dr:4500,n:"2部 OPEN17:00/START17:30",b:"東秀吉|al jason|いつき|織奏オロカ|かふくん|宮瀬。|りべる|RUKAニキ",tk:"https://livepocket.jp/e/nuclear"});
E.push({d:"2027-02-01",v:"mosaic",t:"1st Digital Full Album release tour「あの日の、おとのあしあと ツアー」",o:"18:00",s:"18:30",a:2400,n:"+1D¥700",b:"ロマンス失敗学|NEPPA|ユカリ|Ms.RAINY|ミッドナイトシープ",tk:"https://tiget.net/events/549922"});
E.push({d:"2027-02-03",v:"mosaic",t:"GO SEE REGRET 初自主企画「弱虫ロックスター」",o:"18:00",s:"18:30",a:3000,dr:3500,n:"+1D¥700",b:"GO SEE REGRET",tk:"https://tiget.net/events/531796"});
E.push({d:"2027-02-06",v:"mosaic",t:"ザ・タンクトップス レコ発ライブ \"Over Thee Tanktops!\" 2027",o:"11:30",s:"12:00",a:2300,n:"ワンマン・CD付チケット¥4,300・+1D¥700・昼公演",b:"ザ・タンクトップス",tk:"https://livepocket.jp/e/ob9b8"});
E.push({d:"2027-02-06",v:"mosaic",t:"Crab 蟹 Club LIVE TOUR 2027「From C to YOU」東京編",o:"18:00",s:"18:30",a:3800,n:"ワンマン・学生¥2,500・+1D¥700",b:"Crab 蟹 Club",tk:"https://livepocket.jp/e/from-c-to-you-tokyo"});
E.push({d:"2027-02-07",v:"mosaic",t:"谷村咲月 Still Here. TOKYO / OSAKA ONE MAN LIVE 2027",o:"18:30",s:"19:00",a:4000,n:"ワンマン・学割¥2,500・+1D¥700",b:"谷村咲月",tk:"https://giggs.eggs.mu/live/tokyo/shimokitazawa/cm6z0bzbh0025rfrcwnfylu2y/ssok0o040c"});
E.push({d:"2027-02-12",v:"mosaic",t:"YOSAME 2nd EP Release Tour「夜明け前」",o:"18:00",s:"18:30",a:3000,n:"学生¥1,000・+1D¥700",b:"YOSAME|メルトタイマー|かたこと",tk:"https://tiget.net/events/519618"});
E.push({d:"2027-02-02",v:"daisy",t:"Paddle",o:"18:00",s:"18:30",a:2500,dr:3000,n:"配信¥2,000",b:"LOSKA|OldSeahorse|amadoi(with band)|魅 RRORGE|ピースピアス"});
E.push({d:"2027-02-05",v:"daisy",t:"Change",o:"18:00",s:"18:30",a:2500,dr:3000,n:"配信¥2,000",b:"Chiin（치인）|bene|Dreamt|Baklava|一凛は蒼く"});
E.push({d:"2027-02-06",v:"daisy",t:"アルタノジスpresents『RE:walkman Vol.2』",o:"11:45",s:"12:05",a:3000,n:"昼公演",b:"アルタノジス|夢慈華|十六文キック"});
E.push({d:"2027-02-11",v:"daisy",t:"マリンブルーデージー 2nd ONE MAN LIVE「これが私たちの10代でした」",o:"18:30",s:"19:00",a:2800,dr:3300,n:"ワンマン・学生前売¥1,800",b:"マリンブルーデージー",tk:"https://livepocket.jp/e/vxy82"});
E.push({d:"2027-02-12",v:"daisy",t:"2027年 街人pre.定期単独公演「Oops!」春",o:"18:30",s:"19:00",a:3500,dr:4000,n:"ワンマン",b:"街人",tk:"https://livepocket.jp/e/t0cbv"});
E.push({d:"2027-02-14",v:"daisy",t:"Around",o:"18:00",s:"18:30",a:2500,dr:3000,b:"Whoomee|asia++|如月何日|つれづれぐさ|Kawaru Gawaru"});
E.push({d:"2027-02-01",v:"era",t:"No Guard Okey presents \"Nothing On My Back\"",o:"18:30",s:"19:00",a:4200,n:"+1D¥700",b:"No Guard Okey|MAYSON's PARTY|Baby smoker",tk:"https://eplus.jp/noguardokey/",so:1});
E.push({d:"2027-02-03",v:"era",t:"ERA pre. \"kaze ni naru\"",o:"18:00",s:"18:30",a:2300,dr:2800,n:"+1D¥700",b:"amepixel|amber for (Re) Utopia|Echoes of Gain|Kurashism|sleepyroom|yorishiro"});
E.push({d:"2027-02-06",v:"era",t:"小林写楽ワンマンLIVE「青秋デンデケ」",o:"18:00",s:"18:30",a:5000,dr:5500,n:"ワンマン・+1D¥700",b:"小林写楽",tk:"https://livepocket.jp/e/n38-v"});
E.push({d:"2027-02-12",v:"era",t:"yokocima 1st Album『習性』Release Party",o:"18:30",s:"19:00",a:3000,dr:3500,n:"+1D¥700",b:"yokocima|Gingersamm|Walm",tk:"https://livepocket.jp/e/yokocima_270212"});
E.push({d:"2027-01-04",v:"rokudemonai",t:"サワムカイナイト番外編【サワムカイ10周年×木曽さんちゅう】",o:"15:30",s:"16:00",a:2400,n:"+1D",b:"木曽さんちゅう|カトウマサタカ|松野浩介(THE だいじょぶズ)|コクボユウタ(ビビビ!!!)|渡辺ヒロ(ザ・ラヂオカセッツ)|直と(SHAKE FILLETS)|トロ(TOODLES)",x:1});
E.push({d:"2027-01-06",v:"rokudemonai",t:"「絵恋がわくわく」〜新春ツーマンライブ〜",o:"18:30",s:"19:00",a:3500,n:"ドリンク別",b:"絵恋ちゃん|久保田雅人（わくわくさん）"});
E.push({d:"2027-01-07",v:"rokudemonai",t:"\"VALENTIA NEW YEAR GIG\" 2venue circuit",o:"16:30",s:"16:50",a:2500,dr:3000,n:"LIVEHOLICとの2会場サーキット・受付はLIVEHOLIC・+1D",b:"Aqueduct|Aut of Stock|DaLiL Black|kasabuta|LOUD BEAST|LUDENS|NEWT|SECOND OF MISSION",x:1});
E.push({d:"2027-01-09",v:"rokudemonai",t:"「新春！真昼の爆音」",o:"10:30",s:"10:50",a:2500,n:"ドリンク別・昼公演",b:"Neroid|Entique|Sink Blue|ひみつきち"});
E.push({d:"2027-01-09",v:"rokudemonai",t:"【新春弾き語り暴動】",o:"16:30",s:"17:00",a:2400,dr:2400,n:"+1D",b:"シモダコータ|竹村駿(THE RAPTOLS)|伊東隼人(The Endrolls)|ツチハシノブユキ|和田純次（円盤少女）|ナガノゴウ",x:1});
E.push({d:"2027-01-10",v:"rokudemonai",t:"「小熊と鳥海 じょいJOYジョイントリサイタル」",o:"11:30",s:"12:00",a:2700,dr:5000,n:"ワンマン・ドリンク別",b:"小熊あやめ"});
E.push({d:"2027-01-10",v:"rokudemonai",t:"「今年最初のお願いしました！」第1部",o:"16:00",s:"16:30",a:3000,n:"1時間ワンマン・ドリンク別",b:"中田ちさと"});
E.push({d:"2027-01-13",v:"rokudemonai",t:"『指を鳴らせ vol.17』",o:"18:00",s:"18:30",a:2400,dr:2900,n:"+1D",b:"BUG|VISION|THE HEADGEARS|RockDemocracy(弾き語り)|Led List|Sally Fizz Robber"});
E.push({d:"2027-01-15",v:"rokudemonai",t:"音友 トーク&アコースティックライブ「袴で新年会2027」",o:"18:00",s:"18:30",a:4500,dr:5000,n:"ドリンク別",b:"音友|貘|mag|サトシ|seiya"});
E.push({d:"2027-01-16",v:"rokudemonai",t:"andmerry.presents BAND merry. MINIワンマン",o:"11:00",s:"11:30",n:"ワンマン・昼公演",b:"BAND merry."});
E.push({d:"2027-01-17",v:"rokudemonai",t:"「今年最初のお願いしました！」第1部",o:"12:30",s:"13:00",a:3000,n:"1時間ワンマン・ドリンク別",b:"CHICKEN BLOW THE IDOL"});
E.push({d:"2027-01-18",v:"rokudemonai",t:"オシャレキゾク60",o:"18:00",s:"18:30",a:2500,dr:2500,n:"+1D",b:"ラフベリーディッティーズ|ニャー♡ウェイヴ|スターレフト・キッド(SUGAMOプロレス)|ヤギヌマメイ|中板橋へそりんちょ！"});
E.push({d:"2027-01-19",v:"rokudemonai",t:"「今夜、下北沢で」",o:"18:00",s:"18:30",a:3000,n:"ドリンク別",b:"タマキング|サーカス船のプッケ|矢澤壮太|AC!U GROMOV CHIMAIRA|SHAKTPUNK|HEAVYMETALTHUNDER!!!"});
E.push({d:"2027-01-20",v:"rokudemonai",t:"『マサルさん・ばったちゃんリアルW生誕祭』",o:"18:30",s:"19:00",a:3000,dr:3500,n:"ゲスト：蜜柑と甘王、風呂敷お姉さん・+1D",b:"ザ・アーリーヌードルズ"});
E.push({d:"2027-01-21",v:"rokudemonai",t:"「強烈の歌とトークと酒と飯２回目」",o:"18:30",s:"19:00",a:3500,n:"ドリンク別",b:"強烈",tk:"https://tiget.net/events/544903"});
E.push({d:"2027-01-22",v:"rokudemonai",t:"『はじめましてはじめました3回目』",o:"18:00",s:"18:30",a:2800,n:"MC：堤下敦(インパルス)・ドリンク別",b:"アップアップガールズ（仮）|姫事絶対値|2＆|ゆるめるモ！|あんず【ぽんず本店】|THETRAINTRAINS",tk:"https://tiget.net/events/545792"});
E.push({d:"2027-01-27",v:"rokudemonai",t:"『指を鳴らせ vol.18』",o:"18:00",s:"18:30",a:2400,dr:2900,n:"+1D",b:"ROCKISM|The Freaks|ANTI HIMITSU CLUB|REAR END BUMPER"});
E.push({d:"2027-01-30",v:"rokudemonai",t:"RAKUSEN pre.『落選夜話 vol.03』",o:"18:15",s:"18:30",n:"フード：童童飯店",b:"RAKUSEN|赤気|skool shutter|コバヤシコトリとチーム少年ジジイ|Yuto Yun Yunkers"});
E.push({d:"2027-01-31",v:"rokudemonai",t:"昭和歌謡ナイト",o:"17:00",s:"17:00",a:3000,dr:3500,n:"DJ：国樹由香、DJザオリク・+1D",b:"暴動天国|CRZCRZ|和WarlucK樂|原子炉キャンディーズ"});
E.push({d:"2027-02-04",v:"three",t:"themeless vol.25 2nd anniversary",b:"仮屋ナオト(band)|東京パピーズ|飛行楽園|Glimpse Group",tk:"https://toos.co.jp/calabash.b1f/event/themeless-vol-25-2nd-anniversary/"});
E.push({d:"2027-02-05",v:"three",t:"サウクルラボ vol.13",n:"Shimokitazawa SOUND CRUISING presents",b:"神々のゴライコーズ|THE ティバ|Oo|YAPOOL|Stain hung over|せだい|GOOD PERV KID|SAIHATE|ノーボアダムズ",x:1});
E.push({d:"2027-02-13",v:"three",t:"Caëlum FES Vol.4",b:"wanbed|ผ้าอ้อม99999|えんどあ。|Spit|lulu's|Qoodow|DOGO|computer fight"});
E.push({d:"2027-02-14",v:"three",t:"～妖宴～ 其の一",n:"FAIRY BRENDA Presents",b:"FAIRY BRENDA|AKOGARE|からくりごっこ"});

E.push({d:"2027-02-10",v:"251",t:"SCAFULL KING 30th anniv.“STILL LOUD”",o:"18:00",s:"19:00",a:5500,n:"+1D¥700",b:"SCAFULL KING|RUDE BONES",tk:"https://eplus.jp/sf/detail/4623790001-P0030001",so:1});
E.push({d:"2027-02-12",v:"251",t:"251 presents Ignition!!! ~ Special Two Man Show ~",o:"18:30",s:"19:00",a:3500,dr:4500,n:"+1D",b:"カイジューバイミー|ロリータ18号",tk:"https://livepocket.jp/e/251270212"});
E.push({d:"2027-02-13",v:"251",t:"175SC TOUR『THANK YOU FOR 30 AMAZING YEARS!』supported by FIRST DOMINO",o:"16:30",s:"17:00",a:3900,n:"+1D¥700",b:"175R|SKA SKA CLUB",tk:"https://eplus.jp/sf/detail/4625520001-P0030001",so:1});
E.push({d:"2027-02-01",v:"holic",t:"僕らの後ろに道がある 143",o:"18:30",s:"19:00",a:1000,dr:1500,n:"2D別",b:"GRANSONIA|アイロニー|Zer0pard|Swag Flaw|MEvoke"});
E.push({d:"2027-02-06",v:"holic",t:"現実と幻想の境目",o:"18:10",s:"18:30",a:2000,dr:2500,n:"D別",b:"カメレオンnight倶楽部|トトトト|Dolente|Sick the Tale|Kurashism|連峰は晴れているか"});
E.push({d:"2027-02-07",v:"holic",t:"Diva",o:"18:00",s:"18:30",a:2500,dr:3000,b:"Honey Funny Candy|Melissa Barry|UMIRACCO|CopperRecoil",x:1});
E.push({d:"2027-02-09",v:"holic",t:"【4F Bar】肉声 -NIKUGOE-",o:"18:30",s:"19:00",a:2500,dr:3000,n:"D別",b:"木下僚介|FFEINE|市川虹響|わざざ",x:1});
E.push({d:"2027-02-11",v:"holic",t:"LIVEHOLIC presents. \"恋せよ男子2027\" supported by 激ロック & Skream!",o:"11:00",s:"12:00",a:4000,dr:5000,n:"D別・昼公演",b:"IneedS|Koyoi|medelu|Mellows|NEONHYPE|NEPPA|PHALUX|S|HE|Silent Blue|THE PINK MINDS|安城夢那|GAROCKTOKYO"});
E.push({d:"2027-02-12",v:"holic",t:"黒田倫弘 XXX expanded Mix Juce TOKYO",b:"黒田倫弘|江草一平|生熊耕治"});
E.push({d:"2027-02-06",v:"mona",t:"『うたと余白！2』",o:"11:30",s:"11:45",a:3000,dr:3500,n:"ドリンク代込み・昼公演",b:"ゆーきゃん|井上陽介(Turntable Films|Subtle Control)|Kazutoshi Lee(LAIKA DAY DREAM)|佐野史紀(SOFTTOUCH|BEDTOWN)",tk:"https://www.mona-records.com/livespace/27432/"});
E.push({d:"2027-02-11",v:"mona",t:"Remember Records Presents.Neighbors vol.2",a:2700,n:"ドリンク代込み・学生¥2,200",b:"BONCHI|らんまん|The February|まんぷくっ|プラムラム|はいから東京|ハイエナカー",tk:"https://www.mona-records.com/livespace/27520/"});
E.push({d:"2027-01-30",v:"livehaus",t:"CAUCUS RACE -New album 'Otherwise/Elsewise?' Release Party-",o:"12:00",s:"12:30",a:3000,dr:3300,n:"昼公演・当日+1D・DJ：U-1",b:"CAUCUS|キュビノワ (Qubinoix)"});
E.push({d:"2027-01-30",v:"livehaus",t:"\"WONDER BEER #36\"",o:"18:30",s:"19:00",a:2500,dr:3000,n:"+1D・DJ：FIFI (POOR COW)",b:"THREE MINUTE MOVIE|RANGSTEEN"});
E.push({d:"2027-02-02",v:"livehaus",t:"冬の小さな電子まつり",o:"19:15",s:"19:15",dr:2300,n:"当日のみ・+1D・DJ：マルサスクルー",b:"BAUKHA|TECHNIC RUNNER|ナナビット|やなぎさわまちこ",tk:"https://livehaus.jp/event/20270202-aac4c6/"});
E.push({d:"2027-02-06",v:"livehaus",t:"NEW PLAYLIST!!",o:"11:00",s:"11:30",a:3000,dr:3500,n:"昼公演・学生前売¥2,500・ドリンク別",b:"アメリカンヴィンテージガール|オトハコビ|UNSER|ワンダフル放送局",tk:"https://livehaus.jp/event/20270206-67037f/"});
E.push({d:"2027-02-06",v:"livehaus",t:"LA LA LOVE YOU LIVE IN TOKYO 2027",a:5000,n:"時間未定",b:"LA LA LOVE YOU|The Nerdy Jugheads|upstairs",x:1});
E.push({d:"2027-02-11",v:"livehaus",t:"\"MY FAVORITE SOUL\" ★18th Anniversary★ bpm free Hosted by SWING-O",o:"19:00",s:"20:00",a:2500,n:"ミュージックチャージ¥2,500・ゲストDJ：Shingo Takahashi",b:"45trio|Groove ReView|SWING-O|ROCK-Tee",tk:"https://livehaus.jp/event/20270211-c869b2/"});
E.push({d:"2027-02-13",v:"livehaus",t:"イエイエ 15th anniversary party",o:"17:00",n:"DJ：イエイエクルー",b:"生活の設計|Magic, Drums & Love",tk:"https://livehaus.jp/event/20270213-23f0df/"});
E.push({d:"2027-02-14",v:"livehaus",t:"permanent waves vol.3",o:"12:00",a:2800,n:"昼公演・+1D・ペアチケット¥5,000",b:"bergamot romance|Looisbos|persimmon|waffles",tk:"https://livehaus.jp/event/20270214-76f7a5/"});
E.push({d:"2027-02-14",v:"livehaus",t:"『LET'S ROLL!!』〜Super Valentine Special〜",o:"18:30",s:"18:30",a:2800,dr:3300,n:"U28¥1,800・+1D",b:"THE LET'S GO's|The Clovers|ジェニ・ジェニ",tk:"https://livehaus.jp/event/20270214-61cad0/"});
E.push({d:"2027-01-05",v:"reg",t:"青春謳歌 2027",o:"15:15",s:"15:45",a:2500,n:"20歳未満無料（ドリンク代別）",b:"一葦|Clutter Area|制服機動隊|ちゃんボーイズ|ヤマダホイハン|冷笑主義|ЯEGULUS|レトロマシンガンラバーズ",tk:"https://giggs.eggs.mu/vzZCMfO"});
E.push({d:"2027-01-06",v:"reg",t:"下北沢ReG pre. HELLO,NEW YEAR",o:"18:00",s:"18:30",a:2200,dr:2700,b:"MUTELESS|ミドリノキョウリュウ|Whiz|或陽|メトロチケット"});
E.push({d:"2027-01-07",v:"reg",t:"ReG presents 歌声が届くまで ～新春 全組バンドセットSP～",o:"18:00",s:"18:30",a:2700,dr:3300,n:"全組バンドセット",b:"海羽|さわりさ|churi|結芽乃",tk:"https://tiget.net/events/529443"});
E.push({d:"2027-01-08",v:"reg",t:"新音喜祭",o:"17:30",s:"18:00",a:2027,dr:2527,n:"ドリンク¥673",b:"ミヤマヨメナ|カワイ遥|TOMOKO|サマーフラストレーション|ガダラピック|LAICA"});
E.push({d:"2027-01-09",v:"reg",t:"ハピコレ!!12th Anniversary!! ハピコレ!!CIRCUIT 2027",o:"12:00",s:"12:30",a:5500,dr:6500,n:"4会場サーキット・リストバンド交換はMOSAiC",b:"82回目の終身刑|S|HE|icontinew|ジョナゴールド|yesAND|Hakumay|unSea|Finally|天野なつ",tk:"https://livepocket.jp/e/hapikore2027"});
E.push({d:"2027-01-10",v:"reg",t:"ぽこた誕生日2日前LIVE",o:"18:00",s:"18:30",n:"ワンマン",b:"ぽこた",tk:"https://tiget.net/events/520660"});
E.push({d:"2027-01-11",v:"reg",t:"ぽこた誕生日前日BAND LIVE",o:"17:30",s:"18:00",a:4300,n:"ワンマン",b:"ぽこた",tk:"https://tiget.net/events/520661"});
E.push({d:"2027-01-12",v:"reg",t:"じじい生誕祭AC LIVE",o:"18:30",s:"19:00",n:"ワンマン",b:"ぽこた",tk:"https://tiget.net/events/520664"});
E.push({d:"2027-01-13",v:"reg",t:"G-ROCK PARTY vol.33",o:"18:00",s:"18:30",a:3500,n:"女性¥2,000・高校生以下無料・ドリンク別",b:"HONEYBEE|小原涼|LYL|Qtwins|リストネコ|THE+BETH",tk:"https://tiget.net/events/541567"});
E.push({d:"2027-01-14",v:"reg",t:"メメちゃんの宣戦布告vol.19 DAY1",o:"17:30",s:"18:00",a:2500,dr:3000,b:"メメ|THE SIPPERS|ドミナンラーフ|ネオンと無重力|ふれふら"});
E.push({d:"2027-01-16",v:"reg",t:"Mrs.シラストーム × RéG Presents \"アケマシテハ改\"",o:"16:30",s:"17:00",a:2000,dr:2500,b:"Mrs.シラストーム|Vertical Climb Roll|stay crows|Kudos Vein|たきまこと"});
E.push({d:"2027-01-17",v:"reg",t:"ASH FRAST NEXT LIVE FORM「NOBODY CHAINS」\"BATTLE Edition 40min\"",o:"12:30",s:"13:00",a:3000,dr:3500,n:"昼公演",b:"ASH FRAST|82回目の終身刑|ハヂチ",tk:"https://tiget.net/events/549545"});
E.push({d:"2027-01-17",v:"reg",t:"福山沙織 20th Anniversary 3DAYS ONE-MAN「Still Still Singing」",o:"18:30",s:"19:00",a:5000,dr:5500,n:"ワンマン（バンドセット）",b:"福山沙織",tk:"https://livepocket.jp/e/ori-day03"});
E.push({d:"2027-01-18",v:"reg",t:"ラストアキメネス 1st ONEMAN LIVE「言葉の呪縛が溶けるまで」",o:"18:30",s:"19:00",a:2500,n:"学割¥1,500・ドリンク別",b:"ラストアキメネス|メルサージ",tk:"https://giggs.eggs.mu/vwTlvNR"});
E.push({d:"2027-01-19",v:"reg",t:"GALAXY vol.4",o:"18:00",s:"18:30",a:2300,dr:2800,n:"学生前売¥1,200",b:"DIXON|akailull|Rocko|NEWSTART|TRIΣH∅LA³"});
E.push({d:"2027-01-20",v:"reg",t:"MONSTER PARADE Vol.132",o:"18:15",s:"18:45",a:2500,dr:3000,b:"愛沢絢夏|小原涼|夏井さら|Kanae|智子",tk:"https://tiget.net/events/548748"});
E.push({d:"2027-01-21",v:"reg",t:"キュートなだけじゃ終わらせない！ Make ROCUTE Sound The Winter",o:"18:00",s:"18:30",a:2200,dr:2700,b:"ヨイメロメイト|KiDULT|アイドルバンド(仮)|イルミナス"});
E.push({d:"2027-01-22",v:"reg",t:"SOULBEAT",o:"17:45",s:"18:15",a:3000,dr:3500,b:"The Poraliscope|THIS VERY DAY|水谷駿|ロカンダルコール|Kudos Vein",tk:"https://giggs.eggs.mu/vAmByjK"});
E.push({d:"2027-01-24",v:"reg",t:"SHIMOKITA ROCK BEAT vol.7",o:"15:30",s:"16:00",a:2200,dr:2700,b:"ボトルメール|ARUKUHOLE|Mr.Freiheit|Friday Union|THEトリオ製麺|星の旅人"});
E.push({d:"2027-01-25",v:"reg",t:"RéG presents SOUND CONNECT",o:"17:30",s:"18:00",a:2500,dr:3000,b:"HUSKY05|Qalma|雨ノ寂|SHE IS LIGHT|NEONHYPE",tk:"https://tiget.net/events/542926"});
E.push({d:"2027-01-31",v:"reg",t:"LUCY SHOW ―AFTER― Shout, Speed, Shake Your Memories",o:"14:30",s:"15:00",a:9500,n:"2回公演（2部 OPEN18:00/START18:30）・1D込み",b:"Lucy",tk:"https://lucyshow-after.com/",so:1});

E.push({d:"2027-02-05",v:"shangrila",t:"ONE ON ONE",o:"18:00",s:"18:45",a:4500,n:"1D¥700別",b:"アルステイク|時速36㎞|ペルシカリア",tk:"https://livepocket.jp/e/35w5o"});
E.push({d:"2027-02-11",v:"shangrila",t:"Shangri-LA ONEMAN TOUR -東名阪-",o:"17:00",s:"17:30",a:2980,n:"ワンマン・一般A¥2,980/手売B¥2,000・1D¥700別",b:"スパンコールグッドタイムズ",tk:"https://ticketdive.com/event/MpUFTeY6TR0vEl6zyvP2"});
