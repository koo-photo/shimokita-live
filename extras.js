// 追加情報：会場の住所・地図座標、新着（初掲載日）、人気、カレンダー用 .ics
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const D = __dirname, J = D + '/events.json';
const j = JSON.parse(fs.readFileSync(J, 'utf8'));
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);

// ---- 会場情報（住所は各会場・チケットサイトの掲載、座標は国土地理院の住所検索）----
const VI = {
  shelter:    { addr: '東京都世田谷区北沢2-6-10 仙田ビルB1', lat: 35.661472, lng: 139.66954 , cap: 250, locker: 'なし', reentry: '原則不可', exit: '東口・京王中央口' },
  que:        { addr: '東京都世田谷区北沢2-5-2 ビッグベンビルB2', lat: 35.660774, lng: 139.668854 , cap: 280, exit: '東口・京王中央口' },
  basement:   { addr: '東京都世田谷区代沢5-18-1 カラバッシュビルB1', lat: 35.6567, lng: 139.667465, note: 'THREEと同じビル・同じフロア' , exit: '東口・京王中央口' , cap: 250 },
  three:      { addr: '東京都世田谷区代沢5-18-1 カラバッシュビルB1', lat: 35.6567, lng: 139.667465, note: 'BASEMENTBARと同じビル・同じフロア' , exit: '東口・京王中央口' , cap: 170 },
  '440':      { addr: '東京都世田谷区代沢5-29-15 SYビル1F', lat: 35.65826, lng: 139.66748, note: 'CLUB251と同じビル（1F）' , cap: 80, capNote: '着席', exit: '東口・京王中央口' },
  '251':      { addr: '東京都世田谷区代沢5-29-15 SYビルB1', lat: 35.65826, lng: 139.66748, note: '440と同じビル（地下）' , cap: 300, exit: '東口・京王中央口' , locker: 'あり（38個）' },
  daisy:      { addr: '東京都世田谷区北沢2-2-3 エルサント北沢B1', lat: 35.659512, lng: 139.668137 , cap: 140 },
  era:        { addr: '東京都世田谷区北沢2-34-5 プリマヴェール下北沢4F', lat: 35.663372, lng: 139.668243 , exit: '北口' , cap: 200, capNote: 'スタンディング', locker: 'なし' },
  mosaic:     { addr: '東京都世田谷区北沢2-2-14 モアイ茶沢1F・B1', lat: 35.659756, lng: 139.668625  , cap: 170, locker: 'なし' },
  waver:      { addr: '東京都世田谷区北沢2-14-13 B1F', lat: 35.66013, lng: 139.667969, cap: 130 , locker: 'なし' },
  reg:        { addr: '東京都世田谷区代沢5-30-10 アール下北沢B1F', lat: 35.658104, lng: 139.667984, cap: 230 , exit: '東口・京王中央口' , locker: 'なし' },
  flowers:    { addr: '東京都世田谷区北沢2-24-5 SHIMOKITA FRONT B1', lat: 35.662239, lng: 139.667572 , cap: 250, exit: '東口・中央口（徒歩30秒）' , locker: 'なし' },
  shangrila:  { addr: '東京都世田谷区北沢2-4-5 mosia B1', lat: 35.660599, lng: 139.668442 , cap: 600 },
  holic:      { addr: '東京都世田谷区北沢2-6-5 ルイビル5F', lat: 35.661591, lng: 139.669006, note: 'ろくでもない夜と同じビル' , cap: 180, locker: 'あり（15個）' },
  rokudemonai:{ addr: '東京都世田谷区北沢2-6-5 ルイビル3F', lat: 35.661591, lng: 139.669006, cap: 120, note: 'LIVEHOLICと同じビル' , capNote: 'スタンディング・椅子席は70' },
  chikamichi: { addr: '東京都世田谷区北沢3-31-15（地下）', lat: 35.664639, lng: 139.667053, note: 'おてまえと同じ建物（地下）' , cap: 200, locker: 'なし' },
  otemae:     { addr: '東京都世田谷区北沢3-31-15（1F）', lat: 35.664639, lng: 139.667053, note: '近道と同じ建物（1F）' , cap: 30, locker: 'なし' },
  chikamatsu: { addr: '東京都世田谷区北沢2-14-16 北沢プラザB1F', lat: 35.65979, lng: 139.667725 , cap: 150, locker: 'なし' },
  livehaus:   { addr: '東京都世田谷区北沢2-14-2 JOW3ビルB1F', lat: 35.659477, lng: 139.66745, cap: 90,  },
  mona:       { addr: '東京都世田谷区北沢2-13-5 伊奈ビル2F・3F', lat: 35.660446, lng: 139.667465 , cap: 100 }
};
const ST = { lat: 35.66145, lng: 139.6681 }; // 下北沢駅（目安）
const dist = (a, b) => { const R = 6371e3, r = Math.PI / 180, x = (b.lng - a.lng) * r * Math.cos((a.lat + b.lat) / 2 * r), y = (b.lat - a.lat) * r; return Math.sqrt(x * x + y * y) * R };
for (const v of j.venues) { const i = VI[v.id]; if (!i) continue; Object.assign(v, i); v.walk = Math.max(1, Math.round(dist(ST, i) * 1.35 / 80)); }
j.station = ST;

// ---- 新着：初めて掲載した日を seen.json に記録 ----
const SEEN = D + '/seen.json';
const seen = fs.existsSync(SEEN) ? JSON.parse(fs.readFileSync(SEEN, 'utf8')) : {};
const first = !Object.keys(seen).length;
const idOf = e => [e.date, e.venue, e.title].join('|');
for (const e of j.events) { const id = idOf(e); if (!seen[id]) seen[id] = first ? '2026-12-01' : today; e.added = seen[id]; }
for (const e of j.events) e.slug = `${e.date}-${e.venue}-${crypto.createHash('sha1').update(idOf(e)).digest('hex').slice(0, 6)}`;
fs.writeFileSync(SEEN, JSON.stringify(seen, null, 0));

// ---- 人気：下北沢でよく出演しているバンド（いまの掲載＋過去6か月の出演回数）が出ている公演 ----
const freq = {};
for (const e of j.events) for (const b of e.lineup) freq[b] = (freq[b] || 0) + 1;
const tops = fs.existsSync(D + '/past/tops.txt') ? fs.readFileSync(D + '/past/tops.txt', 'utf8') : '';
for (const m of tops.matchAll(/([^、:\n]+?)×(\d+)/g)) { const n = m[1].trim(); freq[n] = (freq[n] || 0) + +m[2]; }
const sc = e => e.lineup.length ? Math.max(...e.lineup.map(b => freq[b] || 0)) : 0;
const scores = j.events.filter(e => e.date >= today).map(sc).sort((a, b) => b - a);
const cut = Math.max(5, scores[Math.floor(scores.length * 0.12)] || 5);
for (const e of j.events) {
  const s = sc(e);
  if (e.soldOut || s >= cut) { e.hot = true; if (!e.soldOut) e.hotBy = e.lineup.filter(b => (freq[b] || 0) >= cut).slice(0, 2); }
}

// ---- 初心者にやさしい公演・終電の目安 ----
const VID = Object.fromEntries(j.venues.map(v => [v.id, v]));
const hOf = e => { const t = e.start || e.open; if (!t) return null; const [H, M] = t.split(':').map(Number); return H + (M || 0) / 60 + (e.start ? 0 : 0.5); };
const LATE = /オール|ALL ?NIGHT|オールナイト|深夜|ミッドナイト/i;
for (const e of j.events) {
  const h = hOf(e), n = e.lineup.length, v = VID[e.venue] || {}, why = [];
  const late = (h != null && h >= 21) || LATE.test(e.title + ' ' + (e.note || ''));
  // 終演の目安：開演＋1組40分程度（最短1.5時間・最長4時間）。23時までに終わりそうなら「終電までに終わる」
  if (h != null && !LATE.test(e.title)) { const len = Math.min(4, Math.max(1.5, (n || 5) * 0.67)); e.lastOk = h + len <= 23; }
  if (e.soldOut || late || h == null) continue;
  const nOk = n >= 2 && n <= 4, tOk = h >= 12 && h <= 19.75;
  const seat = /着席|椅子/.test(v.capNote || ''), small = v.cap && v.cap <= 200, cheap = e.adv != null && e.adv <= 3000;
  if (!nOk || !tOk || !(cheap || small || seat)) continue;
  why.push(`出演${n}組で長すぎない`);
  why.push(h < 16 ? '昼から始まる' : `${e.start || e.open}${e.start ? '開演' : '開場'}で帰りやすい`);
  if (cheap) why.push(e.adv === 0 ? '入場無料' : '前売3,000円以下');
  if (seat) why.push('座って観られる席あり'); else if (small) why.push(`キャパ約${v.cap}人の小さめの会場`);
  e.easy = why;
}

// ---- バンドページ用のURL名（英数字の名前はそのまま、それ以外は短いハッシュ） ----
const bandSlug = {}, usedSlug = new Set();
const allBands = [...new Set(j.events.flatMap(e => e.lineup))].sort((a, b) => a.localeCompare(b, 'ja'));
for (const b of allBands) {
  const h = crypto.createHash('sha1').update(b).digest('hex').slice(0, 8);
  let s = /^[\x20-\x7e]+$/.test(b) ? b.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) : '';
  if (s.length < 2 || usedSlug.has(s)) s = (s ? s + '-' : 'b-') + h;
  usedSlug.add(s); bandSlug[b] = s;
}
j.bandSlug = bandSlug;

// ---- 予習用の動画（research/videos.tsv: バンド名\tYouTubeの動画ID\t出典） ----
const vids = {};
if (fs.existsSync(D + '/research/videos.tsv')) for (const l of fs.readFileSync(D + '/research/videos.tsv', 'utf8').split('\n')) { const [n, id] = l.split('\t'); if (n && /^[\w-]{11}$/.test((id || '').trim())) vids[n.trim()] = id.trim(); }
j.bandVideos = vids;

// ---- 音の雰囲気タグ（research/traits.tsv: バンド名\tタグ,タグ\t出典URL。毎週の更新でAIが公式情報から付ける） ----
const TRAITS = { loud: '轟音・激しい', emo: 'エモい・胸にくる', dance: '踊れる・ノれる', mellow: 'しっとり・聴き入る', pop: 'キャッチー・口ずさめる', acoustic: '弾き語り・アコースティック', unique: '個性的・実験的' };
const traits = {};
if (fs.existsSync(D + '/research/traits.tsv')) for (const l of fs.readFileSync(D + '/research/traits.tsv', 'utf8').split('\n')) { const [n, t, src] = l.split('\t'); if (!n || !t || !/^https?:/.test((src || '').trim())) continue; const ks = t.split(',').map(x => x.trim()).filter(x => TRAITS[x]); if (ks.length) traits[n.trim()] = ks; }
j.traitNames = TRAITS; j.traits = traits;

// ---- 今週のおすすめ3本（ビルド日から7日間） ----
{
  const to = new Date(Date.parse(today + 'T00:00:00Z') + 6 * 864e5).toISOString().slice(0, 10);
  const wk = j.events.filter(e => e.date >= today && e.date <= to && !e.soldOut && e.lineup.length).sort((a, b) => (a.date + (a.start || '')).localeCompare(b.date + (b.start || '')));
  const dow = d => new Date(d + 'T00:00:00Z').getUTCDay(), weekend = e => dow(e.date) === 0 || dow(e.date) === 6;
  const picks = [], used = new Set(), usedV = new Set();
  const take = (list, label, why) => { const e = list.find(x => !used.has(x.slug) && !usedV.has(x.venue)) || list.find(x => !used.has(x.slug)); if (!e) return; used.add(e.slug); usedV.add(e.venue); picks.push({ slug: e.slug, label, why: why(e) }); };
  const by = f => wk.slice().sort((a, b) => f(b) - f(a));
  take(by(e => (e.easy ? 10 + e.easy.length : 0) + (weekend(e) ? 2 : 0) + (e.hot ? 1 : 0)).filter(e => e.easy), 'はじめての人に', e => e.easy.slice(0, 3).join('・'));
  take(by(e => (e.hot ? 10 : 0) + (e.hotBy || []).length * 2 + (weekend(e) ? 1 : 0)).filter(e => e.hot), '人気のバンドが出る', e => (e.hotBy && e.hotBy.length ? e.hotBy.join('・') + 'など、' : '') + '下北沢でよく出演しているバンドが出演');
  const wkNight = wk.filter(e => !weekend(e) && hOf(e) >= 18 && e.lastOk);
  const price = e => e.adv != null ? (e.adv === 0 ? '入場無料' : `前売¥${e.adv.toLocaleString('ja-JP')}`) : '';
  if (wkNight.some(e => !used.has(e.slug))) take(wkNight.slice().sort((a, b) => ((b.added === today) * 3 + (b.adv != null && b.adv <= 2500) * 2 + (b.lineup.length <= 4)) - ((a.added === today) * 3 + (a.adv != null && a.adv <= 2500) * 2 + (a.lineup.length <= 4))), '平日の帰りにふらっと', e => [`${e.start || e.open}${e.start ? '開演' : '開場'}・終電までに終わりそう`, price(e)].filter(Boolean).join('・'));
  else take(by(e => (e.added === today ? 3 : 0) + (e.hot ? 2 : 0) + (e.easy ? 1 : 0)), '今週の注目', e => [e.lineup.slice(0, 3).join('・') + 'が出演', price(e)].filter(Boolean).join('・'));
  j.thisWeek = { from: today, to, picks };
}

// （.ics は static.js が独自ドメイン用に書き出す。Claudeのアプリ内では開けない）
const nIcs=0;
// ---- サイト設定の追加分 ----
j.site.url = j.site.url || 'https://claude.ai/artifact/R3NTRNJMXfq9PKqM8S7qMH';
fs.writeFileSync(J, JSON.stringify(j, null, 1));
console.log('extras: venues', Object.keys(VI).length, 'hot', j.events.filter(e => e.hot && e.date >= today).length, '/', scores.length, 'cut', cut, 'new', j.events.filter(e => e.added === today).length, 'easy', j.events.filter(e => e.easy && e.date >= today).length, 'lastOk', j.events.filter(e => e.lastOk && e.date >= today).length, 'bands', allBands.length, 'videos', Object.keys(vids).length, 'traits', Object.keys(traits).length, 'thisWeek', j.thisWeek.picks.map(p => p.label + ':' + p.slug).join(' / '));
