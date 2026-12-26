// 検索エンジン・AI検索向けの静的ページを dist/ に書き出す
// 使い方: node build.js && node static.js   （独自ドメインが決まったら BASE_URL=https://example.com node static.js）
const fs = require('fs'), path = require('path');
const D = __dirname, OUT = D + '/' + (process.env.OUT_DIR || 'dist');
const j = JSON.parse(fs.readFileSync(D + '/events.json', 'utf8'));
const app = fs.readFileSync(D + '/index.html', 'utf8');
const BASE = (process.env.BASE_URL || j.site.baseUrl || 'https://shimokita-live.com').replace(/\/$/, '');
const SITE = 'シモキタ ライブナビ';
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const WD = ['日', '月', '火', '水', '木', '金', '土'];

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const jsonld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const yen = n => '¥' + Number(n).toLocaleString('ja-JP');
const dlabel = d => { const x = new Date(d + 'T00:00:00+09:00'); return `${x.getUTCFullYear() === new Date().getUTCFullYear() ? '' : x.getFullYear() + '年'}${+d.slice(5, 7)}月${+d.slice(8, 10)}日（${WD[new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10))).getUTCDay()]}）`; };
const dfull = d => `${d.slice(0, 4)}年${+d.slice(5, 7)}月${+d.slice(8, 10)}日（${WD[new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10))).getUTCDay()]}）`;
const write = (p, s) => { const f = OUT + p; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const url = p => BASE + p;

fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });

const V = Object.fromEntries(j.venues.map(v => [v.id, v]));
const vname = v => /^下北沢/.test(v.name) ? v.name : '下北沢' + v.name;
const EV = j.events.slice().sort((a, b) => (a.date + (a.start || a.open || '')).localeCompare(b.date + (b.start || b.open || '')));
const future = EV.filter(e => e.date >= today);
const tagsOf = b => j.bandTags[b] || [];
const addrParts = a => { const m = (a || '').match(/^(東京都)(世田谷区)(.*)$/); return m ? { addressRegion: m[1], addressLocality: m[2], streetAddress: m[3].trim() } : { streetAddress: a || '' }; };
const placeLD = v => ({ '@type': 'MusicVenue', name: vname(v), url: url(`/venues/${v.id}/`), ...(v.addr ? { address: { '@type': 'PostalAddress', ...addrParts(v.addr), addressCountry: 'JP' } } : {}), ...(v.lat ? { geo: { '@type': 'GeoCoordinates', latitude: v.lat, longitude: v.lng } } : {}), ...(v.cap ? { maximumAttendeeCapacity: v.cap } : {}), sameAs: v.url });
const crumbs = list => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: url(p) })) });
const crumbHTML = list => `<nav class="bc" aria-label="パンくずリスト"><ol>${list.map(([n, p], i) => i < list.length - 1 ? `<li><a href="${p}">${esc(n)}</a></li>` : `<li aria-current="page">${esc(n)}</li>`).join('')}</ol></nav>`;

// ---- 共通の見た目（トップと同じ色・書体） ----
const baseCss = [...app.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n');
const pageCss = `
body{margin:0}
.sw{max-width:960px;margin:0 auto;padding:0 clamp(16px,4vw,32px)}
.sh-top{border-bottom:2px solid var(--line);background:var(--bg)}
.sh-top .sw{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:58px;flex-wrap:wrap}
.sh-top .lg{font-family:"Dela Gothic One",sans-serif;font-size:20px;color:var(--ink);text-decoration:none}
.sh-top nav{display:flex;gap:4px 14px;flex-wrap:wrap;font-weight:700;font-size:14px}
.sh-top nav a{color:var(--ink);text-decoration:none;padding:8px 0}
@media(max-width:520px){.sh-top .sw{gap:0;padding-block:8px}.sh-top nav{gap:0 12px;font-size:13px}}
main.sw{padding-block:24px 56px}
.bc ol{list-style:none;display:flex;flex-wrap:wrap;gap:4px;margin:0 0 14px;padding:0;font-size:13px;color:var(--sub)}
.bc li+li::before{content:"›";margin-right:4px}
.bc a{color:var(--sub);padding:0;font-weight:400;font-size:13px;min-height:0;display:inline}
h1{font-family:"Zen Kaku Gothic New",sans-serif;font-weight:900;font-size:clamp(24px,4.6vw,36px);line-height:1.3;margin:0 0 10px;text-wrap:balance}
h2{font-family:"Zen Kaku Gothic New",sans-serif;font-weight:900;font-size:clamp(19px,3vw,24px);margin:36px 0 10px}
.lead{color:var(--sub);margin:0 0 18px;max-width:62ch}
.facts{display:grid;grid-template-columns:7.5em minmax(0,1fr);gap:8px 14px;margin:0;padding:16px 18px;border:2px solid var(--line);border-radius:14px;background:var(--card)}
.facts dt{color:var(--sub);font-weight:700}.facts dd{margin:0;font-weight:700}
.facts ul{margin:0;padding-left:1.1em}
.btns{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:6px 18px;border-radius:999px;border:2px solid var(--line);font-weight:900;text-decoration:none;color:var(--ink);background:var(--card)}
.btn.r{background:var(--red);border-color:var(--red);color:#fff}
.evl{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.evl li a{display:grid;grid-template-columns:8.5em minmax(0,1fr);gap:4px 12px;padding:12px 14px;border:2px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);text-decoration:none}
.evl .d{font-weight:900}.evl .t{font-weight:900}.evl .m{grid-column:2;color:var(--sub);font-size:14px}
@media(max-width:520px){.evl li a{grid-template-columns:minmax(0,1fr)}.evl .m{grid-column:1}.facts{grid-template-columns:minmax(0,1fr)}.facts dt{margin-top:4px}}
.done{display:inline-block;background:var(--sub);color:var(--bg);border-radius:6px;padding:2px 10px;font-weight:900;margin-bottom:10px}
.vgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
.vgrid a{display:block;padding:14px 16px;border:2px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);text-decoration:none}
.vgrid b{font-family:"Zen Kaku Gothic New",sans-serif;font-weight:900;font-size:18px;display:block}
.vgrid span{color:var(--sub);font-size:14px}
.months{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 16px}
.months a{padding:8px 14px;border:2px solid var(--line);border-radius:999px;font-weight:700;color:var(--ink);text-decoration:none}
.months a[aria-current]{background:var(--ink);color:var(--bg)}
.sf{border-top:2px solid var(--line);padding:28px 0 40px;font-size:14px;color:var(--sub)}
.sf nav{display:flex;flex-wrap:wrap;gap:6px 16px;margin-bottom:10px}
.sf a{color:var(--ink)}
.note{color:var(--sub);font-size:14px}
`;
const header = `<header class="sh-top"><div class="sw"><a class="lg" href="/">${SITE}</a><nav aria-label="メイン"><a href="/schedule/">スケジュール</a><a href="/venues/">ライブハウス</a><a href="/guide/">はじめての方へ</a><a href="/#finder">おすすめ診断</a></nav></div></header>`;
const footer = `<footer class="sf"><div class="sw"><nav aria-label="サイト内リンク"><a href="/">トップ</a><a href="/schedule/">ライブスケジュール</a><a href="/venues/">下北沢のライブハウス一覧</a><a href="/guide/">はじめてのライブハウス</a><a href="/about/">運営者情報</a><a href="/#listing">掲載依頼</a></nav><p>運営：${esc(j.site.creator.name)}（<a href="${esc(j.site.creator.x)}" rel="noopener">X</a>・<a href="${esc(j.site.creator.instagram)}" rel="noopener">Instagram</a>）／情報は各会場の公式スケジュールをもとに毎週更新しています（最終更新 ${esc(j.updated)}）。最新の情報は会場・主催者の発表をご確認ください。</p></div></footer>`;
const page = ({ title, desc, p, body, ld = [], type = 'website', noindex = false }) => `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url(p)}">
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${SITE}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url(p)}">
<meta property="og:image" content="${url('/og.png')}">
<meta property="og:locale" content="ja_JP">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;700;900&display=swap">
<link rel="stylesheet" href="/assets/page.css">
${ld.map(jsonld).join('\n')}
</head>
<body>
${header}
<main class="sw">
${body}
</main>
${footer}
</body>
</html>
`;
write('/assets/page.css', baseCss + pageCss);

// ---- 公演の説明文・行 ----
const timeTxt = e => [e.open && `開場 ${e.open}`, e.start && `開演 ${e.start}`].filter(Boolean).join('／');
const priceTxt = e => [e.adv && `前売 ${yen(e.adv)}`, e.door && `当日 ${yen(e.door)}`].filter(Boolean).join('／');
const genresOf = e => { const c = {}; e.lineup.forEach(b => tagsOf(b).forEach(t => c[t] = (c[t] || 0) + 1)); return Object.entries(c).sort((a, b) => b[1] - a[1]).map(([t]) => j.genres[t]).filter(Boolean).slice(0, 3); };
const evRow = e => { const v = V[e.venue]; return `<li><a href="/events/${e.slug}/"><span class="d">${dlabel(e.date)}${e.start || e.open ? ' ' + (e.start || e.open) : ''}</span><span class="t">${esc(e.title)}</span><span class="m">${esc(vname(v))}${e.lineup.length ? '・' + esc(e.lineup.slice(0, 5).join('、')) + (e.lineup.length > 5 || e.more ? 'ほか' : '') : ''}${e.adv ? '・前売' + yen(e.adv) : ''}</span></a></li>`; };
const gcal = e => { const v = V[e.venue], t = e.open || e.start, Y = +e.date.slice(0, 4), M = +e.date.slice(5, 7) - 1, Dd = +e.date.slice(8, 10), f = x => x.toISOString().replace(/[-:]/g, '').slice(0, 15); let dates; if (t) { const [H, Mi] = t.split(':').map(Number), s = new Date(Date.UTC(Y, M, Dd, H, Mi || 0)); dates = f(s) + '/' + f(new Date(s.getTime() + 3.5 * 36e5)); } else { dates = e.date.replace(/-/g, '') + '/' + new Date(Date.UTC(Y, M, Dd + 1)).toISOString().slice(0, 10).replace(/-/g, ''); } return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(e.title + '（' + v.name + '）') + '&dates=' + dates + '&ctz=Asia/Tokyo&location=' + encodeURIComponent(vname(v) + ' ' + (v.addr || '')) + '&details=' + encodeURIComponent((e.lineup.length ? '出演：' + e.lineup.join('、') + '\n' : '') + url(`/events/${e.slug}/`)); };

// ---- .ics（独自ドメインでは iPhone のカレンダーに追加できる） ----
const icsEsc = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const fold = l => { const out = []; let cur = '', n = 0; for (const ch of l) { const b = Buffer.byteLength(ch); if (n + b > 73) { out.push(cur); cur = ' '; n = 1; } cur += ch; n += b; } out.push(cur); return out.join('\r\n'); };
const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
const icsOf = e => { const v = V[e.venue], t = e.open || e.start, ymd = d => d.replace(/-/g, ''); let dt; if (t) { const [H, M] = t.split(':').map(Number), s = new Date(Date.UTC(+e.date.slice(0, 4), +e.date.slice(5, 7) - 1, +e.date.slice(8, 10), H, M || 0)), en = new Date(s.getTime() + 3.5 * 36e5), f = x => x.toISOString().replace(/[-:]/g, '').slice(0, 15); dt = [`DTSTART;TZID=Asia/Tokyo:${f(s)}`, `DTEND;TZID=Asia/Tokyo:${f(en)}`]; } else { const n = new Date(Date.UTC(+e.date.slice(0, 4), +e.date.slice(5, 7) - 1, +e.date.slice(8, 10) + 1)).toISOString().slice(0, 10); dt = [`DTSTART;VALUE=DATE:${ymd(e.date)}`, `DTEND;VALUE=DATE:${ymd(n)}`]; }
  const desc = [timeTxt(e), e.lineup.length ? '出演：' + e.lineup.join('、') : '', e.ticket ? 'チケット：' + e.ticket : '', url(`/events/${e.slug}/`)].filter(Boolean).join('\n');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//shimokita-live-navi//JP', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VTIMEZONE', 'TZID:Asia/Tokyo', 'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0900', 'TZOFFSETTO:+0900', 'TZNAME:JST', 'END:STANDARD', 'END:VTIMEZONE', 'BEGIN:VEVENT', `UID:${e.slug}@shimokita-live-navi`, `DTSTAMP:${stamp}`, ...dt, `SUMMARY:${icsEsc(e.title + '（' + v.name + '）')}`, `LOCATION:${icsEsc(vname(v) + (v.addr ? ' ' + v.addr : ''))}`, `DESCRIPTION:${icsEsc(desc)}`, `URL:${url(`/events/${e.slug}/`)}`, 'END:VEVENT', 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n'; };

// ---- 公演ページ（1公演1ページ。Googleのイベント表示は1公演のページが対象） ----
let nEv = 0;
for (const e of EV) {
  const v = V[e.venue]; if (!v) continue;
  const past = e.date < today, g = genresOf(e), p = `/events/${e.slug}/`;
  const st = e.start || e.open;
  const ldEv = { '@context': 'https://schema.org', '@type': 'MusicEvent', name: e.title, url: url(p), image: [url('/og.png')],
    startDate: st ? `${e.date}T${st.padStart(5, '0')}:00+09:00` : e.date,
    ...(e.open && e.start ? { doorTime: `${e.date}T${e.open.padStart(5, '0')}:00+09:00` } : {}),
    eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: placeLD(v),
    description: `${dfull(e.date)}に${vname(v)}で開催。${e.lineup.length ? '出演：' + e.lineup.join('、') + '。' : ''}${priceTxt(e) ? priceTxt(e) + '。' : ''}`,
    ...(e.lineup.length ? { performer: e.lineup.map(b => ({ '@type': 'MusicGroup', name: b })) } : {}),
    ...(e.adv || e.door ? { offers: { '@type': 'Offer', price: e.adv || e.door, priceCurrency: 'JPY', ...(e.ticket ? { url: e.ticket } : {}), availability: e.soldOut ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock' } } : {}) };
  const same = future.filter(x => x.date === e.date && x.slug !== e.slug).slice(0, 8);
  const next = future.filter(x => x.venue === e.venue && x.slug !== e.slug && x.date >= e.date).slice(0, 6);
  const body = `${crumbHTML([['トップ', '/'], [vname(v), `/venues/${v.id}/`], [e.title, p]])}
${past ? '<p class="done">この公演は終了しました</p>' : ''}
<h1>${esc(e.title)}</h1>
<p class="lead">${dfull(e.date)}・${esc(vname(v))}${e.lineup.length ? '。出演は' + esc(e.lineup.join('、')) + '。' : '。'}</p>
<dl class="facts">
<dt>日にち</dt><dd>${dfull(e.date)}</dd>
${timeTxt(e) ? `<dt>時間</dt><dd>${esc(timeTxt(e))}</dd>` : ''}
<dt>会場</dt><dd><a href="/venues/${v.id}/">${esc(vname(v))}</a>${v.addr ? `<br><span class="note">${esc(v.addr)}・下北沢駅から徒歩約${v.walk}分</span>` : ''}</dd>
${priceTxt(e) ? `<dt>料金</dt><dd>${esc(priceTxt(e))}（ドリンク代別${e.note && /ドリンク|D/.test(e.note) ? '・下記参照' : ''}）</dd>` : ''}
${e.note ? `<dt>補足</dt><dd>${esc(e.note)}</dd>` : ''}
${e.lineup.length ? `<dt>出演</dt><dd><ul>${e.lineup.map(b => `<li>${esc(b)}</li>`).join('')}${e.more ? '<li>ほか</li>' : ''}</ul></dd>` : ''}
${g.length ? `<dt>ジャンル傾向</dt><dd>${esc(g.join('／'))}<br><span class="note">出演者のジャンル登録をもとにした目安です</span></dd>` : ''}
${e.soldOut ? '<dt>販売状況</dt><dd>売り切れ</dd>' : ''}
</dl>
<div class="btns">${e.ticket && !past ? `<a class="btn r" href="${esc(e.ticket)}" rel="noopener">チケット・予約ページへ</a>` : ''}${!past ? `<a class="btn" href="${esc(gcal(e))}" rel="noopener">Googleカレンダーに追加</a><a class="btn" href="/ics/${e.slug}.ics">iPhoneのカレンダーに追加</a>` : ''}<a class="btn" href="/#finder">ほかのおすすめを探す</a></div>
<p class="note">はじめてライブハウスに行く方は「<a href="/guide/">はじめてのライブハウス</a>」へ。ドリンク代・取り置きの頼み方などをまとめています。</p>
${same.length ? `<h2>同じ日の下北沢のライブ</h2><ul class="evl">${same.map(evRow).join('')}</ul>` : ''}
${next.length ? `<h2>${esc(vname(v))}の次の公演</h2><ul class="evl">${next.map(evRow).join('')}</ul>` : ''}`;
  write(p + 'index.html', page({ title: `${e.title}｜${dlabel(e.date)} ${vname(v)}｜${SITE}`, desc: `${dfull(e.date)}、${vname(v)}のライブ「${e.title}」。${e.lineup.length ? '出演：' + e.lineup.slice(0, 6).join('、') + (e.lineup.length > 6 ? 'ほか' : '') + '。' : ''}${timeTxt(e) ? timeTxt(e) + '。' : ''}${priceTxt(e) ? priceTxt(e) + '。' : ''}`.slice(0, 160), p, body, type: 'article', noindex: past && e.date < new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10), ld: [ldEv, { '@context': 'https://schema.org', ...crumbs([['トップ', '/'], [vname(v), `/venues/${v.id}/`], [e.title, p]]) }] }));
  if (!past) write(`/ics/${e.slug}.ics`, icsOf(e));
  nEv++;
}

// ---- 会場ページ ----
const vfacts = v => `<dl class="facts">${v.addr ? `<dt>住所</dt><dd>${esc(v.addr)}</dd>` : ''}${v.walk ? `<dt>アクセス</dt><dd>下北沢駅から徒歩約${v.walk}分${v.exit ? `（${esc(v.exit)}）` : ''}</dd>` : ''}<dt>キャパ</dt><dd>${v.cap ? `約${v.cap}人${v.capNote ? `（${esc(v.capNote)}）` : ''}` : '公式サイトで確認'}</dd><dt>ロッカー</dt><dd>${v.locker ? esc(v.locker) : '公式サイトで確認'}</dd>${v.reentry ? `<dt>再入場</dt><dd>${esc(v.reentry)}</dd>` : ''}${v.note ? `<dt>メモ</dt><dd>${esc(v.note)}</dd>` : ''}</dl>`;
const gq = v => (v.addr || '').replace(/^(.*?\d+-\d+(?:-\d+)?).*$/, '$1') + ' ' + v.name;
for (const v of j.venues) {
  const p = `/venues/${v.id}/`, list = future.filter(e => e.venue === v.id);
  const body = `${crumbHTML([['トップ', '/'], ['ライブハウス一覧', '/venues/'], [vname(v), p]])}
<h1>${esc(vname(v))}のライブスケジュール</h1>
<p class="lead">${esc(vname(v))}でこれから開催されるインディーズライブ${list.length}公演と、住所・キャパ・ロッカーなどの会場情報をまとめています。</p>
${vfacts(v)}
<div class="btns"><a class="btn" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(gq(v))}" rel="noopener">Googleマップで見る</a><a class="btn" href="https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent('下北沢駅')}&destination=${encodeURIComponent(gq(v))}&travelmode=walking" rel="noopener">駅からの道順</a><a class="btn" href="${esc(v.url)}" rel="noopener">公式スケジュール</a></div>
<h2>これからの公演</h2>
${list.length ? `<ul class="evl">${list.map(evRow).join('')}</ul>` : '<p>掲載中の公演はありません。公式スケジュールをご確認ください。</p>'}
<p class="note">キャパ・ロッカーなどはチケットサイトや紹介記事の情報で、変わっていることがあります。</p>`;
  write(p + 'index.html', page({ title: `${vname(v)}のライブスケジュール・アクセス・キャパ｜${SITE}`, desc: `${vname(v)}のライブスケジュール（${list.length}公演）と会場情報。${v.addr ? '住所：' + v.addr + '。' : ''}${v.walk ? '下北沢駅から徒歩約' + v.walk + '分。' : ''}${v.cap ? 'キャパ約' + v.cap + '人。' : ''}`.slice(0, 160), p, body, ld: [{ '@context': 'https://schema.org', ...placeLD(v) }, { '@context': 'https://schema.org', ...crumbs([['トップ', '/'], ['ライブハウス一覧', '/venues/'], [vname(v), p]]) }] }));
}
write('/venues/index.html', page({ title: `下北沢のライブハウス一覧（${j.venues.length}会場）｜${SITE}`, desc: `下北沢のライブハウス${j.venues.length}会場の住所・駅からの徒歩分・キャパ・ロッカー情報と、各会場のライブスケジュール。`, p: '/venues/', body: `${crumbHTML([['トップ', '/'], ['ライブハウス一覧', '/venues/']])}<h1>下北沢のライブハウス一覧</h1><p class="lead">下北沢駅周辺の${j.venues.length}会場をまとめました。会場を選ぶと、住所・キャパ・ロッカーなどの情報と、これからの公演が見られます。</p><div class="vgrid">${j.venues.slice().sort((a, b) => (a.walk || 99) - (b.walk || 99)).map(v => `<a href="/venues/${v.id}/"><b>${esc(vname(v))}</b><span>徒歩約${v.walk || '?'}分${v.cap ? '・キャパ約' + v.cap + '人' : ''}・掲載${future.filter(e => e.venue === v.id).length}公演</span></a>`).join('')}</div>`, ld: [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: j.venues.map((v, i) => ({ '@type': 'ListItem', position: i + 1, url: url(`/venues/${v.id}/`), name: vname(v) })) }, { '@context': 'https://schema.org', ...crumbs([['トップ', '/'], ['ライブハウス一覧', '/venues/']]) }] }));

// ---- スケジュール（全体・月別） ----
const months = [...new Set(future.map(e => e.date.slice(0, 7)))];
const monthNav = cur => `<nav class="months" aria-label="月別">${['', ...months].map(m => `<a href="/schedule/${m ? m + '/' : ''}"${m === cur ? ' aria-current="page"' : ''}>${m ? +m.slice(5) + '月' : 'これから全部'}</a>`).join('')}</nav>`;
const byDay = list => { const g = {}; list.forEach(e => (g[e.date] = g[e.date] || []).push(e)); return Object.entries(g).map(([d, l]) => `<h2>${dfull(d)}</h2><ul class="evl">${l.map(evRow).join('')}</ul>`).join(''); };
write('/schedule/index.html', page({ title: `下北沢のライブスケジュール（インディーズ）｜${SITE}`, desc: `下北沢のライブハウス${j.venues.length}会場で、これから開催されるインディーズライブ${future.length}公演を日付順にまとめました。毎週更新。`, p: '/schedule/', body: `${crumbHTML([['トップ', '/'], ['ライブスケジュール', '/schedule/']])}<h1>下北沢のライブスケジュール</h1><p class="lead">下北沢のライブハウス${j.venues.length}会場の公演を日付順に並べています（${future.length}公演・${esc(j.updated)}更新）。条件で絞り込むなら<a href="/#schedule">トップのスケジュール</a>や<a href="/#finder">おすすめ診断</a>が便利です。</p>${monthNav('')}${byDay(future)}`, ld: [{ '@context': 'https://schema.org', ...crumbs([['トップ', '/'], ['ライブスケジュール', '/schedule/']]) }] }));
for (const m of months) { const l = future.filter(e => e.date.startsWith(m)), mm = +m.slice(5), yy = m.slice(0, 4); write(`/schedule/${m}/index.html`, page({ title: `下北沢のライブスケジュール ${yy}年${mm}月｜${SITE}`, desc: `${yy}年${mm}月に下北沢のライブハウスで開催されるインディーズライブ${l.length}公演の一覧。`, p: `/schedule/${m}/`, body: `${crumbHTML([['トップ', '/'], ['ライブスケジュール', '/schedule/'], [`${yy}年${mm}月`, `/schedule/${m}/`]])}<h1>下北沢のライブスケジュール ${yy}年${mm}月</h1><p class="lead">${yy}年${mm}月の公演${l.length}件（${esc(j.updated)}時点）。</p>${monthNav(m)}${byDay(l)}`, ld: [{ '@context': 'https://schema.org', ...crumbs([['トップ', '/'], ['ライブスケジュール', '/schedule/'], [`${yy}年${mm}月`, `/schedule/${m}/`]]) }] })); }

// ---- はじめての方へ（トップの「はじめての方へ」をそのまま使い、FAQを構造化） ----
const guideSec = (app.match(/<section id="guide">([\s\S]*?)<\/section>/) || [, ''])[1];
const faqs = [...guideSec.matchAll(/<details><summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/g)].map(m => ({ q: m[1].replace(/<[^>]+>/g, ''), a: m[2].replace(/<[^>]+>/g, '') }));
const guideCss = (app.match(/<style>\s*\.bdg[\s\S]*?<\/style>/) || [''])[0];
write('/guide/index.html', page({ title: `はじめてのライブハウスガイド（ドリンク代・取り置き・よくある質問）｜${SITE}`, desc: 'インディーズのライブに初めて行く人向けに、チケットの取り方、ドリンク代、取り置きの頼み方（例文つき）、服装や荷物などのよくある質問をまとめました。', p: '/guide/', body: `${crumbHTML([['トップ', '/'], ['はじめてのライブハウス', '/guide/']])}<div class="gd">${guideSec.replace(/<div class="wrap">/, '').replace(/<\/div>\s*$/, '').replace(/上の診断で/g, '<a href="/#finder">おすすめ診断</a>で')}</div><script>document.addEventListener("click",e=>{const b=e.target.closest("[data-copy]");if(!b)return;const t=b.dataset.copy;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{const o=b.textContent;b.textContent="コピーしました";setTimeout(()=>b.textContent=o,1600)},()=>{})});</script>`, ld: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }, { '@context': 'https://schema.org', ...crumbs([['トップ', '/'], ['はじめてのライブハウス', '/guide/']]) }] }));

// ---- 運営者情報 ----
const c = j.site.creator;
write('/about/index.html', page({ title: `運営者情報｜${SITE}`, desc: `${SITE}の運営者（${c.name}）と、掲載情報の集め方・更新頻度・お問い合わせ先。`, p: '/about/', body: `${crumbHTML([['トップ', '/'], ['運営者情報', '/about/']])}<h1>運営者情報</h1>
<p class="lead">${SITE}は、「インディーズのライブに行ってみたいけど、どうやって探せばいいかわからない」人のための、下北沢のライブ情報サイトです。</p>
<dl class="facts"><dt>運営</dt><dd>${esc(c.name)}（バンドのライブ写真・MV撮影）</dd><dt>SNS</dt><dd><a href="${esc(c.x)}" rel="noopener">X（@${esc(c.handle)}）</a>／<a href="${esc(c.instagram)}" rel="noopener">Instagram</a></dd><dt>Webサイト</dt><dd><a href="${esc(c.web)}" rel="noopener">${esc(c.web)}</a></dd>${j.site.listing && j.site.listing.email ? `<dt>お問い合わせ</dt><dd>${esc(j.site.listing.email)}</dd>` : ''}</dl>
<h2>掲載情報について</h2>
<p>下北沢のライブハウス${j.venues.length}会場の公式スケジュールを毎週確認し、公演日・時間・料金・出演者・チケットページを掲載しています。出演者のジャンルは、各アーティストのジャンル登録や共演の傾向をもとにした目安です。会場のキャパ・ロッカーなどはチケットサイトや紹介記事の情報です。</p>
<p>内容は変更になることがあります。最新の情報は会場・主催者の発表をご確認ください。誤りや掲載の依頼は<a href="/#listing">掲載依頼フォーム</a>からお知らせください。</p>
<p class="note">最終更新：${esc(j.updated)}</p>`, ld: [{ '@context': 'https://schema.org', '@type': 'AboutPage', name: '運営者情報', url: url('/about/'), mainEntity: { '@type': 'Person', name: c.name, url: c.web, sameAs: [c.x, c.instagram, c.web] } }] }));

// ---- トップ（アプリ本体）に検索向けの情報を足す ----
const topTitle = `${SITE}｜下北沢のインディーズライブ・ライブハウスのスケジュール`;
const topDesc = `下北沢のライブハウス${j.venues.length}会場のライブスケジュールを毎週更新。日程・予算・ジャンルからおすすめのライブを診断し、出演バンドの音源やチケットページにすぐ行けます。はじめてのライブハウスガイドつき。`;
const head = `<title>${esc(topTitle)}</title>
<meta name="description" content="${esc(topDesc)}">
<link rel="canonical" href="${url('/')}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${SITE}"><meta property="og:title" content="${esc(topTitle)}"><meta property="og:description" content="${esc(topDesc)}"><meta property="og:url" content="${url('/')}"><meta property="og:image" content="${url('/og.png')}"><meta property="og:locale" content="ja_JP"><meta name="twitter:card" content="summary_large_image">
${jsonld({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE, url: url('/'), inLanguage: 'ja', description: topDesc, publisher: { '@type': 'Person', name: c.name, url: c.web, sameAs: [c.x, c.instagram] } })}`;
const staticLinks = `<nav class="seo-links" aria-label="ページ一覧" style="max-width:1100px;margin:0 auto;padding:0 20px 40px;font-size:14px"><p style="margin:0 0 6px;font-weight:700">ページ一覧</p><p style="margin:0;display:flex;flex-wrap:wrap;gap:6px 14px"><a href="/schedule/">ライブスケジュール</a>${months.map(m => `<a href="/schedule/${m}/">${+m.slice(5)}月のライブ</a>`).join('')}<a href="/venues/">ライブハウス一覧</a>${j.venues.map(v => `<a href="/venues/${v.id}/">${esc(vname(v))}</a>`).join('')}<a href="/guide/">はじめてのライブハウス</a><a href="/about/">運営者情報</a></p></nav>`;
let top = app.replace(/<title>[\s\S]*?<\/title>/, head).replace('</body>', staticLinks + '\n</body>');
write('/index.html', top);
const jj = JSON.parse(JSON.stringify(j)); jj.site.static = true; jj.site.baseUrl = BASE;
write('/events.json', JSON.stringify(jj));

// ---- sitemap / robots / llms.txt ----
const sm = [['/', j.updated], ['/schedule/', j.updated], ...months.map(m => [`/schedule/${m}/`, j.updated]), ['/venues/', j.updated], ...j.venues.map(v => [`/venues/${v.id}/`, j.updated]), ['/guide/', j.updated], ['/about/', j.updated], ...EV.filter(e => e.date >= new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10)).map(e => [`/events/${e.slug}/`, e.added || j.updated])];
write('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm.map(([p, d]) => `<url><loc>${url(p)}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`);
write('/robots.txt', `# 検索エンジン・AI検索のクローラーを含め、すべて許可しています\nUser-agent: *\nAllow: /\n\nSitemap: ${url('/sitemap.xml')}\n`);
write('/llms.txt', `# ${SITE}\n\n> 東京・下北沢のライブハウス${j.venues.length}会場のインディーズライブ情報サイト。各会場の公式スケジュールを毎週確認して、公演日・時間・料金・出演者・チケットページをまとめている。運営：${c.name}（${c.web}）。最終更新：${j.updated}。\n\n## 主なページ\n\n- [ライブスケジュール（これからの全公演）](${url('/schedule/')})\n${months.map(m => `- [${m.slice(0, 4)}年${+m.slice(5)}月のライブ](${url(`/schedule/${m}/`)})`).join('\n')}\n- [下北沢のライブハウス一覧](${url('/venues/')})：住所・駅からの徒歩分・キャパ・ロッカー\n- [はじめてのライブハウスガイド](${url('/guide/')})：ドリンク代、取り置きの頼み方、よくある質問\n- [運営者情報](${url('/about/')})\n\n## ライブハウス\n\n${j.venues.map(v => `- [${vname(v)}](${url(`/venues/${v.id}/`)})${v.addr ? `：${v.addr}` : ''}${v.cap ? `、キャパ約${v.cap}人` : ''}`).join('\n')}\n\n## データ\n\n- [公演データ（JSON）](${url('/events.json')})\n`);
write('/.nojekyll', ''); fs.copyFileSync(D + '/og.png', OUT + '/og.png');
if (process.env.BASE_URL) write('/CNAME', new URL(BASE).host + '\n');
console.log('static:', BASE, 'events', nEv, 'venues', j.venues.length, 'months', months.length, 'faqs', faqs.length, 'sitemap', sm.length);
