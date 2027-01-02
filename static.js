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
const BS = j.bandSlug || {}, VIDS = j.bandVideos || {};
const bandPath = b => BS[b] ? `/bands/${BS[b]}/` : '';
const bandLink = b => BS[b] ? `<a href="${bandPath(b)}">${esc(b)}</a>` : esc(b);
const ytSearch = b => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(b + ' バンド');
const genreLabel = b => { const t = tagsOf(b); if (t.length) return { txt: t.map(g => j.genres[g]).filter(Boolean).join('・'), src: (j.bandSrc || {})[b] || '' }; const x = (j.bandTagsInferred || {})[b]; return x && j.genres[x.g] ? { txt: j.genres[x.g], inf: x } : null; };
const easyTag = e => e.easy && e.date >= today ? '<span class="easy" title="はじめての人も行きやすい公演">はじめてOK</span>' : '';
// 予習：動画IDが登録されているバンドは続けて再生、それ以外は検索リンク
const prepHTML = (bands, title = '出演者を予習する') => { if (!bands.length) return ''; const ids = bands.map(b => VIDS[b]).filter(Boolean);
  return `<h2>${esc(title)}</h2>${ids.length ? `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${ids[0]}${ids.length > 1 ? '?playlist=' + ids.slice(1).join(',') : ''}" title="${esc(title)}（YouTube）" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div><p class="note">${ids.length}組の動画を続けて再生します。</p>` : ''}<ul class="prep">${bands.map(b => `<li><b>${bandLink(b)}</b><a href="${ytSearch(b)}" rel="noopener">YouTube</a><a href="https://open.spotify.com/search/${encodeURIComponent(b)}" rel="noopener">Spotify</a><a href="https://music.apple.com/jp/search?term=${encodeURIComponent(b)}" rel="noopener">Apple Music</a></li>`).join('')}</ul><p class="note">公式リンクが未登録のバンドは、各サービスの検索結果が開きます。同じ名前の別アーティストに注意してください。</p>`; };
const subBtns = (p, label) => { const w = 'webcal://' + new URL(BASE).host + p; return `<a class="btn" href="${w}">${esc(label)}をiPhoneのカレンダーで購読</a><a class="btn" href="https://calendar.google.com/calendar/render?cid=${encodeURIComponent(w)}" rel="noopener">Googleカレンダーで購読</a>`; };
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
.sh-top .lg{font-family:"M PLUS Rounded 1c",sans-serif;font-weight:800;font-size:20px;color:var(--ink);text-decoration:none}
.sh-top nav{display:flex;gap:4px 14px;flex-wrap:wrap;font-weight:700;font-size:14px}
.sh-top nav a{color:var(--ink);text-decoration:none;padding:8px 0}
@media(max-width:520px){.sh-top .sw{gap:0;padding-block:8px}.sh-top nav{gap:0 12px;font-size:13px}}
main.sw{padding-block:24px 56px}
.bc ol{list-style:none;display:flex;flex-wrap:wrap;gap:4px;margin:0 0 14px;padding:0;font-size:13px;color:var(--sub)}
.bc li+li::before{content:"›";margin-right:4px}
.bc a{color:var(--sub);padding:0;font-weight:400;font-size:13px;min-height:0;display:inline}
h1{font-family:"M PLUS Rounded 1c",sans-serif;font-weight:800;font-size:clamp(24px,4.6vw,36px);line-height:1.3;margin:0 0 10px;text-wrap:balance}
h2{font-family:"M PLUS Rounded 1c",sans-serif;font-weight:800;font-size:clamp(19px,3vw,24px);margin:36px 0 10px}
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
.vgrid b{font-family:"M PLUS Rounded 1c",sans-serif;font-weight:800;font-size:18px;display:block}
.vgrid span{color:var(--sub);font-size:14px}
.months{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 16px}
.months a{padding:8px 14px;border:2px solid var(--line);border-radius:999px;font-weight:700;color:var(--ink);text-decoration:none}
.months a[aria-current]{background:var(--ink);color:var(--bg)}
.sf{border-top:2px solid var(--line);padding:28px 0 40px;font-size:14px;color:var(--sub)}
.sf nav{display:flex;flex-wrap:wrap;gap:6px 16px;margin-bottom:10px}
.sf a{color:var(--ink)}
.note{color:var(--sub);font-size:14px}
.easy{display:inline-block;background:#ddf3ec;color:#1e6b59;border-radius:6px;padding:1px 8px;font-size:12px;font-weight:900;margin-right:6px;vertical-align:2px}
.evl .t .easy{font-size:11px}
.blinks{display:flex;flex-wrap:wrap;gap:6px 8px;margin:0;padding:0;list-style:none}
.blinks a{display:inline-block;padding:6px 12px;border:2px solid var(--line);border-radius:999px;color:var(--ink);text-decoration:none;font-weight:700;font-size:14px}
.blinks small{color:var(--sub);font-weight:400;margin-left:4px}
.yt{position:relative;width:100%;max-width:640px;aspect-ratio:16/9;border-radius:14px;overflow:hidden;border:2px solid var(--line);background:#000;margin:8px 0}
.yt iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.prep{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.prep li{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;padding:8px 12px;border:2px solid var(--line);border-radius:12px;background:var(--card)}
.prep li b{flex:1 1 10em;font-weight:900}
.prep a{font-weight:700;font-size:14px}
.kana{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 16px}
.kana a{padding:4px 10px;border:2px solid var(--line);border-radius:8px;color:var(--ink);text-decoration:none;font-weight:700}
.wk{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(270px,1fr))}
.wk a{display:block;padding:16px 18px;border:2px solid var(--line);border-radius:16px;background:var(--card);color:var(--ink);text-decoration:none}
.wk .lb{display:inline-block;background:var(--red);color:#fff;border-radius:999px;padding:2px 12px;font-size:13px;font-weight:900;margin-bottom:8px}
.wk b{display:block;font-family:"M PLUS Rounded 1c",sans-serif;font-weight:800;font-size:19px;line-height:1.35;margin-bottom:6px}
.wk span{display:block;color:var(--sub);font-size:14px}
`;
const header = `<header class="sh-top"><div class="sw"><a class="lg" href="/">${SITE}</a><nav aria-label="メイン"><a href="/schedule/">スケジュール</a><a href="/shindan/">診断</a><a href="/bands/">バンド</a><a href="/venues/">ライブハウス</a><a href="/guide/">はじめての方へ</a><a href="/my/">マイリスト</a></nav></div></header>`;
const footer = `<footer class="sf"><div class="sw"><nav aria-label="サイト内リンク"><a href="/">トップ</a><a href="/schedule/">ライブスケジュール</a><a href="/this-week/">今週のおすすめ</a><a href="/bands/">出演バンド一覧</a><a href="/venues/">下北沢のライブハウス一覧</a><a href="/guide/">はじめてのライブハウス</a><a href="/shindan/">おすすめ診断</a><a href="/listing/">掲載・ピックアップのご相談</a><a href="/about/">製作者について</a></nav><p>運営：${esc(j.site.creator.name)}（<a href="${esc(j.site.creator.x)}" rel="noopener">X</a>・<a href="${esc(j.site.creator.instagram)}" rel="noopener">Instagram</a>）／情報は各会場の公式スケジュールをもとに毎週更新しています（最終更新 ${esc(j.updated)}）。最新の情報は会場・主催者の発表をご確認ください。</p></div></footer>`;
const GA = j.site.gaId ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${j.site.gaId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${j.site.gaId}');</script>` : '';
const TABBAR = (app.match(/<nav class="tabbar"[\s\S]*?<\/nav>/) || [''])[0];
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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@500;700;800&family=Zen+Maru+Gothic:wght@400;500;700;900&display=swap">
<link rel="stylesheet" href="/assets/page.css">
${ld.map(jsonld).join('\n')}
${GA}
</head>
<body>
${header}
<main class="sw">
${body}
</main>
${footer}
${TABBAR}
</body>
</html>
`;
write('/assets/page.css', baseCss + pageCss);

// ---- 公演の説明文・行 ----
const timeTxt = e => [e.open && `開場 ${e.open}`, e.start && `開演 ${e.start}`].filter(Boolean).join('／');
const priceTxt = e => [e.adv && `前売 ${yen(e.adv)}`, e.door && `当日 ${yen(e.door)}`].filter(Boolean).join('／');
const genresOf = e => { const c = {}; e.lineup.forEach(b => tagsOf(b).forEach(t => c[t] = (c[t] || 0) + 1)); return Object.entries(c).sort((a, b) => b[1] - a[1]).map(([t]) => j.genres[t]).filter(Boolean).slice(0, 3); };
const evRow = e => { const v = V[e.venue]; return `<li><a href="/events/${e.slug}/"><span class="d">${dlabel(e.date)}${e.start || e.open ? ' ' + (e.start || e.open) : ''}</span><span class="t">${easyTag(e)}${esc(e.title)}</span><span class="m">${esc(vname(v))}${e.lineup.length ? '・' + esc(e.lineup.slice(0, 5).join('、')) + (e.lineup.length > 5 || e.more ? 'ほか' : '') : ''}${e.adv ? '・前売' + yen(e.adv) : ''}</span></a></li>`; };
const byDay = list => { const g = {}; list.forEach(e => (g[e.date] = g[e.date] || []).push(e)); return Object.entries(g).map(([d, l]) => `<h2>${dfull(d)}</h2><ul class="evl">${l.map(evRow).join('')}</ul>`).join(''); };
const gcal = e => { const v = V[e.venue], t = e.open || e.start, Y = +e.date.slice(0, 4), M = +e.date.slice(5, 7) - 1, Dd = +e.date.slice(8, 10), f = x => x.toISOString().replace(/[-:]/g, '').slice(0, 15); let dates; if (t) { const [H, Mi] = t.split(':').map(Number), s = new Date(Date.UTC(Y, M, Dd, H, Mi || 0)); dates = f(s) + '/' + f(new Date(s.getTime() + 3.5 * 36e5)); } else { dates = e.date.replace(/-/g, '') + '/' + new Date(Date.UTC(Y, M, Dd + 1)).toISOString().slice(0, 10).replace(/-/g, ''); } return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(e.title + '（' + v.name + '）') + '&dates=' + dates + '&ctz=Asia/Tokyo&location=' + encodeURIComponent(vname(v) + ' ' + (v.addr || '')) + '&details=' + encodeURIComponent((e.lineup.length ? '出演：' + e.lineup.join('、') + '\n' : '') + url(`/events/${e.slug}/`)); };

// ---- .ics（独自ドメインでは iPhone のカレンダーに追加できる） ----
const icsEsc = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const fold = l => { const out = []; let cur = '', n = 0; for (const ch of l) { const b = Buffer.byteLength(ch); if (n + b > 73) { out.push(cur); cur = ' '; n = 1; } cur += ch; n += b; } out.push(cur); return out.join('\r\n'); };
const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
const ICS_HEAD = (name) => ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//shimokita-live-navi//JP', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', ...(name ? [`X-WR-CALNAME:${icsEsc(name)}`, 'X-WR-TIMEZONE:Asia/Tokyo', 'REFRESH-INTERVAL;VALUE=DURATION:PT12H', 'X-PUBLISHED-TTL:PT12H'] : []), 'BEGIN:VTIMEZONE', 'TZID:Asia/Tokyo', 'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0900', 'TZOFFSETTO:+0900', 'TZNAME:JST', 'END:STANDARD', 'END:VTIMEZONE'];
const icsCal = (events, name) => [...ICS_HEAD(name), ...events.flatMap(veventOf), 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
const icsOf = e => icsCal([e]);
const veventOf = e => { const v = V[e.venue], t = e.open || e.start, ymd = d => d.replace(/-/g, ''); let dt; if (t) { const [H, M] = t.split(':').map(Number), s = new Date(Date.UTC(+e.date.slice(0, 4), +e.date.slice(5, 7) - 1, +e.date.slice(8, 10), H, M || 0)), en = new Date(s.getTime() + 3.5 * 36e5), f = x => x.toISOString().replace(/[-:]/g, '').slice(0, 15); dt = [`DTSTART;TZID=Asia/Tokyo:${f(s)}`, `DTEND;TZID=Asia/Tokyo:${f(en)}`]; } else { const n = new Date(Date.UTC(+e.date.slice(0, 4), +e.date.slice(5, 7) - 1, +e.date.slice(8, 10) + 1)).toISOString().slice(0, 10); dt = [`DTSTART;VALUE=DATE:${ymd(e.date)}`, `DTEND;VALUE=DATE:${ymd(n)}`]; }
  const desc = [timeTxt(e), e.lineup.length ? '出演：' + e.lineup.join('、') : '', e.ticket ? 'チケット：' + e.ticket : '', url(`/events/${e.slug}/`)].filter(Boolean).join('\n');
  return ['BEGIN:VEVENT', `UID:${e.slug}@shimokita-live-navi`, `DTSTAMP:${stamp}`, ...dt, `SUMMARY:${icsEsc(e.title + '（' + v.name + '）')}`, `LOCATION:${icsEsc(vname(v) + (v.addr ? ' ' + v.addr : ''))}`, `DESCRIPTION:${icsEsc(desc)}`, `URL:${url(`/events/${e.slug}/`)}`, 'END:VEVENT']; };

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
${e.lineup.length ? `<dt>出演</dt><dd><ul>${e.lineup.map(b => `<li>${bandLink(b)}</li>`).join('')}${e.more ? '<li>ほか</li>' : ''}</ul></dd>` : ''}
${g.length ? `<dt>ジャンル傾向</dt><dd>${esc(g.join('／'))}<br><span class="note">出演者のジャンル登録をもとにした目安です</span></dd>` : ''}
${e.soldOut ? '<dt>販売状況</dt><dd>売り切れ</dd>' : ''}
${!past && e.easy ? `<dt>はじめてOK</dt><dd>${esc(e.easy.join('・'))}</dd>` : ''}
${!past && e.lastOk != null ? `<dt>終電</dt><dd>${e.lastOk ? '終電までに終わりそう' : '終演が遅くなりそう'}<br><span class="note">開演時間と出演組数からの目安です</span></dd>` : ''}
</dl>
<div class="btns">${e.ticket && !past ? `<a class="btn r" href="${esc(e.ticket)}" rel="noopener">チケット・予約ページへ</a>` : ''}${!past ? `<a class="btn" href="${esc(gcal(e))}" rel="noopener">Googleカレンダーに追加</a><a class="btn" href="/ics/${e.slug}.ics">iPhoneのカレンダーに追加</a>` : ''}<a class="btn" href="/shindan/">ほかのおすすめを探す</a></div>
<p class="note">はじめてライブハウスに行く方は「<a href="/guide/">はじめてのライブハウス</a>」へ。ドリンク代・取り置きの頼み方などをまとめています。</p>
${!past ? prepHTML(e.lineup) : ''}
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
<div class="btns">${subBtns(`/ics/venues/${v.id}.ics`, vname(v) + 'の公演')}</div>
<p class="note">購読すると、${esc(vname(v))}の新しい公演が毎週の更新のたびにカレンダーへ自動で追加されます。</p>
${list.length ? `<ul class="evl">${list.map(evRow).join('')}</ul>` : '<p>掲載中の公演はありません。公式スケジュールをご確認ください。</p>'}
<p class="note">キャパ・ロッカーなどはチケットサイトや紹介記事の情報で、変わっていることがあります。</p>`;
  write(`/ics/venues/${v.id}.ics`, icsCal(list, `${vname(v)}のライブ（シモキタ ライブナビ）`));
  write(p + 'index.html', page({ title: `${vname(v)}のライブスケジュール・アクセス・キャパ｜${SITE}`, desc: `${vname(v)}のライブスケジュール（${list.length}公演）と会場情報。${v.addr ? '住所：' + v.addr + '。' : ''}${v.walk ? '下北沢駅から徒歩約' + v.walk + '分。' : ''}${v.cap ? 'キャパ約' + v.cap + '人。' : ''}`.slice(0, 160), p, body, ld: [{ '@context': 'https://schema.org', ...placeLD(v) }, { '@context': 'https://schema.org', ...crumbs([['トップ', '/'], ['ライブハウス一覧', '/venues/'], [vname(v), p]]) }] }));
}

// ---- バンドページ ----
const bandEv = {}; for (const e of EV) for (const b of e.lineup) (bandEv[b] = bandEv[b] || []).push(e);
const co = {}; for (const e of EV) { if (e.lineup.length < 2 || e.lineup.length > 15) continue; for (const a of e.lineup) for (const b of e.lineup) if (a !== b) { co[a] = co[a] || {}; co[a][b] = (co[a][b] || 0) + 1; } }
let nBand = 0;
const SIMM = new Map(); if (j.sim) j.sim.nb.forEach((l, i) => { if (l.length) SIMM.set(j.sim.names[i], l.map(([k, x]) => [j.sim.names[k], x])); });
const TRN = j.traitNames || {}, TRT = j.traits || {};
for (const [b, slug] of Object.entries(BS)) {
  const all = bandEv[b] || [], fut = all.filter(e => e.date >= today), past = all.filter(e => e.date < today).reverse();
  const p = `/bands/${slug}/`, g = genreLabel(b);
  const mates = Object.entries(co[b] || {}).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0], 'ja')).slice(0, 12);
  const vs = [...new Set(all.map(e => vname(V[e.venue])))];
  const ld = { '@context': 'https://schema.org', '@type': 'MusicGroup', name: b, url: url(p), ...(g ? { genre: g.txt } : {}),
    ...(fut.length ? { event: fut.slice(0, 20).map(e => ({ '@type': 'MusicEvent', name: e.title, url: url(`/events/${e.slug}/`), startDate: (e.start || e.open) ? `${e.date}T${(e.start || e.open).padStart(5, '0')}:00+09:00` : e.date, eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', eventStatus: 'https://schema.org/EventScheduled', location: placeLD(V[e.venue]) })) } : {}) };
  const body = `${crumbHTML([['トップ', '/'], ['出演バンド一覧', '/bands/'], [b, p]])}
<h1>${esc(b)}の下北沢ライブ出演予定</h1>
<p class="lead">${fut.length ? `${esc(b)}の下北沢でのライブ出演予定は${fut.length}公演（${esc(j.updated)}時点）。${vs.length ? esc(vs.slice(0, 4).join('、')) + 'などに出演しています。' : ''}` : `${esc(b)}の下北沢での出演予定は、いまは掲載していません。`}</p>
<dl class="facts">
<dt>ジャンル</dt><dd>${g ? esc(g.txt) + (g.inf ? `<br><span class="note">推定：${g.inf.via && g.inf.via.length ? esc(g.inf.via.join('、')) + 'との対バンから' : '過去の対バンの傾向から'}</span>` : g.src ? `<br><span class="note">${esc(g.src)}より</span>` : '') : '未登録'}</dd>
${(TRT[b] || []).length ? `<dt>雰囲気</dt><dd>${esc(TRT[b].map(t => TRN[t]).join('・'))}</dd>` : ''}
<dt>出演予定</dt><dd>${fut.length ? `${fut.length}公演・次回 ${dlabel(fut[0].date)} ${esc(vname(V[fut[0].venue]))}` : 'いまは掲載なし'}</dd>
</dl>
<div class="btns"><a class="btn r" href="${ytSearch(b)}" rel="noopener">YouTubeで聴く</a><a class="btn" href="https://open.spotify.com/search/${encodeURIComponent(b)}" rel="noopener">Spotify</a><a class="btn" href="https://music.apple.com/jp/search?term=${encodeURIComponent(b)}" rel="noopener">Apple Music</a><a class="btn" href="https://x.com/search?q=${encodeURIComponent(b)}" rel="noopener">Xで最新情報</a></div>
${VIDS[b] ? `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${VIDS[b]}" title="${esc(b)}（YouTube）" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>` : '<p class="note">公式リンクは未登録のため、各サービスの検索結果が開きます。同じ名前の別アーティストに注意してください。</p>'}
<h2>これからのライブ</h2>
${fut.length ? `<ul class="evl">${fut.map(evRow).join('')}</ul>` : '<p>いま掲載中の出演予定はありません。</p>'}
<div class="btns">${subBtns(`/ics/bands/${slug}.ics`, b + 'の出演予定')}</div>
<p class="note">購読すると、${esc(b)}の下北沢での新しい出演予定が、毎週の更新のたびにカレンダーへ自動で追加されます。</p>
${mates.length ? `<h2>よく対バンしているバンド</h2><ul class="blinks">${mates.map(([m, n]) => `<li><a href="${bandPath(m)}">${esc(m)}<small>${n}回</small></a></li>`).join('')}</ul><p class="note">掲載中の公演で同じ日に出演した回数です。好みが近いバンドを探すときの参考にどうぞ。</p>` : ''}
${(SIMM.get(b) || []).length ? `<h2>近いバンド</h2><ul class="blinks">${SIMM.get(b).map(([m, x]) => `<li><a href="${bandPath(m)}">${esc(m)}<small>${x}%</small></a></li>`).join('')}</ul><p class="note">下北沢の対バンのつながりから学習した「近さ」です。直接共演していなくても、同じバンドとよく対バンしているバンドが近くなります。</p>` : ''}
${past.length ? `<h2>最近の出演</h2><ul class="evl">${past.slice(0, 6).map(evRow).join('')}</ul>` : ''}`;
  write(p + 'index.html', page({ title: `${b}のライブ出演予定（下北沢）｜${SITE}`, desc: `${b}の下北沢でのライブ出演予定${fut.length ? fut.length + '公演' : ''}。${fut.length ? '次回は' + dfull(fut[0].date) + '・' + vname(V[fut[0].venue]) + '。' : ''}${g ? 'ジャンル：' + g.txt + '。' : ''}${mates.length ? 'よく対バンしているバンド：' + mates.slice(0, 4).map(x => x[0]).join('、') + '。' : ''}`.slice(0, 160), p, body, noindex: !fut.length, ld: [ld, { '@context': 'https://schema.org', ...crumbs([['トップ', '/'], ['出演バンド一覧', '/bands/'], [b, p]]) }] }));
  write(`/ics/bands/${slug}.ics`, icsCal(fut, `${b}の下北沢ライブ（シモキタ ライブナビ）`));
  nBand++;
}
// 一覧（これから出演予定のあるバンド）
const ROWS = [['あ', 'ぁ', 'お'], ['か', 'か', 'ご'], ['さ', 'さ', 'ぞ'], ['た', 'た', 'ど'], ['な', 'な', 'の'], ['は', 'は', 'ぽ'], ['ま', 'ま', 'も'], ['や', 'ゃ', 'よ'], ['ら', 'ら', 'ろ'], ['わ', 'ゎ', 'ん']];
const initial = b => { const c = [...b.normalize('NFKC')][0] || ''; if (/[A-Za-z]/.test(c)) return c.toUpperCase(); if (/\d/.test(c)) return '0-9'; let h = c; if (/[\u30a1-\u30f6]/.test(c)) h = String.fromCharCode(c.charCodeAt(0) - 0x60); const r = ROWS.find(([, a, z]) => h >= a && h <= z); return r ? r[0] + '行' : 'その他'; };
const futBands = Object.keys(BS).filter(b => (bandEv[b] || []).some(e => e.date >= today));
const groups = {}; for (const b of futBands) (groups[initial(b)] = groups[initial(b)] || []).push(b);
const gOrder = Object.keys(groups).sort((a, b) => { const k = x => x === 'その他' ? 3 : x === '0-9' ? 1 : /^[A-Z]$/.test(x) ? 0 : 2; return k(a) - k(b) || a.localeCompare(b, 'ja'); });
const gid = g => 'g-' + (g === '0-9' ? 'num' : g === 'その他' ? 'etc' : /^[A-Z]$/.test(g) ? g : ROWS.findIndex(r => r[0] + '行' === g));

// ---- 今週のおすすめ ----
const TW = j.thisWeek || { picks: [] }, bySlug = Object.fromEntries(EV.map(e => [e.slug, e]));
const twPicks = TW.picks.map(x => ({ ...x, e: bySlug[x.slug] })).filter(x => x.e);
const twList = future.filter(e => TW.from && e.date >= TW.from && e.date <= TW.to);
const mdw = d => `${+d.slice(5, 7)}/${+d.slice(8, 10)}（${WD[new Date(d + 'T00:00:00Z').getUTCDay()]}）`;
if (TW.from) {
  write('/this-week/index.html', page({ title: `今週の下北沢おすすめライブ（${mdw(TW.from)}〜${mdw(TW.to)}）｜${SITE}`, desc: `${mdw(TW.from)}〜${mdw(TW.to)}の下北沢のライブから、はじめての人向け・人気のバンド・平日の帰りに行ける公演を3本選びました。今週の全${twList.length}公演の一覧つき。`, p: '/this-week/', body: `${crumbHTML([['トップ', '/'], ['今週のおすすめ', '/this-week/']])}<h1>今週の下北沢おすすめライブ</h1><p class="lead">${mdw(TW.from)}〜${mdw(TW.to)}の公演から3本を選びました。毎週月曜に更新します。</p><div class="wk">${twPicks.map(x => `<a href="/events/${x.e.slug}/"><span class="lb">${esc(x.label)}</span><b>${esc(x.e.title)}</b><span>${mdw(x.e.date)}${x.e.start || x.e.open ? ' ' + (x.e.start || x.e.open) : ''}・${esc(vname(V[x.e.venue]))}</span><span>${esc(x.e.lineup.slice(0, 4).join('、'))}${x.e.lineup.length > 4 ? 'ほか' : ''}</span><span>${esc(x.why)}</span></a>`).join('')}</div><p class="note">選び方：「はじめての人に」は出演組数・開始時間・料金・会場の大きさから、「人気のバンドが出る」は下北沢での出演回数から、「平日の帰りに」は平日夜で終電までに終わりそうな公演から選んでいます。</p><h2>今週のほかのライブ（${twList.length}公演）</h2>${byDay(twList)}`, ld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: '今週の下北沢おすすめライブ', itemListElement: twPicks.map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: url(`/events/${x.e.slug}/`), name: x.e.title })) }, { '@context': 'https://schema.org', ...crumbs([['トップ', '/'], ['今週のおすすめ', '/this-week/']]) }] }));
  // SNS投稿用の文面（サイトには載せない）
  fs.writeFileSync(D + '/this_week_post.txt', `【今週の下北沢おすすめライブ】\n${twPicks.map((x, i) => `${'①②③'[i]}${x.label}\n${mdw(x.e.date)} ${x.e.title}＠${V[x.e.venue].name}`).join('\n')}\n\n${url('/this-week/')}\n#シモキタライブナビ #下北沢 #ライブハウス\n`);
}

// ---- スケジュール（全体・月別） ----
const months = [...new Set(future.map(e => e.date.slice(0, 7)))];
const monthNav = cur => `<nav class="months" aria-label="月別">${['', ...months].map(m => `<a href="/schedule/${m ? m + '/' : ''}"${m === cur ? ' aria-current="page"' : ''}>${m ? +m.slice(5) + '月' : 'これから全部'}</a>`).join('')}</nav>`;
for (const m of months) { const l = future.filter(e => e.date.startsWith(m)), mm = +m.slice(5), yy = m.slice(0, 4); write(`/schedule/${m}/index.html`, page({ title: `下北沢のライブスケジュール ${yy}年${mm}月｜${SITE}`, desc: `${yy}年${mm}月に下北沢のライブハウスで開催されるインディーズライブ${l.length}公演の一覧。`, p: `/schedule/${m}/`, body: `${crumbHTML([['トップ', '/'], ['ライブスケジュール', '/schedule/'], [`${yy}年${mm}月`, `/schedule/${m}/`]])}<h1>下北沢のライブスケジュール ${yy}年${mm}月</h1><p class="lead">${yy}年${mm}月の公演${l.length}件（${esc(j.updated)}時点）。</p>${monthNav(m)}${byDay(l)}`, ld: [{ '@context': 'https://schema.org', ...crumbs([['トップ', '/'], ['ライブスケジュール', '/schedule/'], [`${yy}年${mm}月`, `/schedule/${m}/`]]) }] })); }

// ---- はじめての方へ（トップの「はじめての方へ」をそのまま使い、FAQを構造化） ----
const guideSec = (app.match(/<section id="guide">([\s\S]*?)<\/section>/) || [, ''])[1];
const faqs = [...guideSec.matchAll(/<details><summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/g)].map(m => ({ q: m[1].replace(/<[^>]+>/g, ''), a: m[2].replace(/<[^>]+>/g, '') }));
const guideCss = (app.match(/<style>\s*\.bdg[\s\S]*?<\/style>/) || [''])[0];

// ---- 運営者情報 ----
const c = j.site.creator;

// ---- トップ（アプリ本体）に検索向けの情報を足す ----
const topTitle = `${SITE}｜下北沢のインディーズライブ・ライブハウスのスケジュール`;
const topDesc = `下北沢のライブハウス${j.venues.length}会場のライブスケジュールを毎週更新。日程・予算・ジャンルからおすすめのライブを診断し、出演バンドの音源やチケットページにすぐ行けます。はじめてのライブハウスガイドつき。`;
const head = `<title>${esc(topTitle)}</title>
<meta name="description" content="${esc(topDesc)}">
<link rel="canonical" href="${url('/')}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${SITE}"><meta property="og:title" content="${esc(topTitle)}"><meta property="og:description" content="${esc(topDesc)}"><meta property="og:url" content="${url('/')}"><meta property="og:image" content="${url('/og.png')}"><meta property="og:locale" content="ja_JP"><meta name="twitter:card" content="summary_large_image">
${jsonld({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE, url: url('/'), inLanguage: 'ja', description: topDesc, publisher: { '@type': 'Person', name: c.name, url: c.web, sameAs: [c.x, c.instagram] } })}`;
const staticLinks = `<nav class="seo-links" aria-label="ページ一覧" style="max-width:1100px;margin:0 auto;padding:0 20px 40px;font-size:14px"><p style="margin:0 0 6px;font-weight:700">ページ一覧</p><p style="margin:0;display:flex;flex-wrap:wrap;gap:6px 14px"><a href="/schedule/">ライブスケジュール</a>${months.map(m => `<a href="/schedule/${m}/">${+m.slice(5)}月のライブ</a>`).join('')}<a href="/this-week/">今週のおすすめライブ</a><a href="/bands/">出演バンド一覧</a><a href="/venues/">ライブハウス一覧</a>${j.venues.map(v => `<a href="/venues/${v.id}/">${esc(vname(v))}</a>`).join('')}<a href="/guide/">はじめてのライブハウス</a><a href="/about/">運営者情報</a></p></nav>`;
// ---- アプリのページ（共通テンプレートから、ページごとに見せるブロックを切り替える） ----
const appPage = ({ pg, p, title, desc, h1, lead, trail, show, css = '', extra = '', ld = [], noindex = false, home = false }) => {
  const hd = `<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url(p)}">
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<meta property="og:type" content="website"><meta property="og:site_name" content="${SITE}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url(p)}"><meta property="og:image" content="${url('/og.png')}"><meta property="og:locale" content="ja_JP"><meta name="twitter:card" content="summary_large_image">
${ld.map(jsonld).join('\n')}
${GA}
<style>body>section${show.map(id => `:not(#${id})`).join('')}{display:none!important}${home ? '' : 'body>section:not(#xtra)>.wrap>.sh:first-child>h2,body>section:not(#xtra)>.wrap>h2:first-child{display:none}body>section:not(#xtra):not(#top){padding-top:clamp(8px,2vw,16px)}'}${css}</style>`;
  const ph = home ? '' : `<div class="phead"><div class="wrap"><nav class="crumb" aria-label="パンくずリスト"><a href="/">トップ</a>${(trail || []).map(([n, q]) => ` ＞ <a href="${q}">${esc(n)}</a>`).join('')} ＞ <span aria-current="page">${esc(h1)}</span></nav><h1>${esc(h1)}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div></div>`;
  return app.replace('<html lang="ja">', `<html lang="ja" data-page="${pg}">`).replace(/<title>[\s\S]*?<\/title>/, hd)
    .replace('</header>', '</header>\n' + ph)
    .replace('<footer>', (extra ? `<section id="xtra" class="xtra"><div class="wrap">${extra}</div></section>\n` : '') + '<footer>');
};
const bcLD = (list) => ({ '@context': 'https://schema.org', ...crumbs(list) });
// トップ
write('/index.html', appPage({ pg: 'home', p: '/', home: true, title: topTitle, desc: topDesc, show: ['pick', 'top', 'week', 'next'], css: '#finder{display:none!important}#top .wrap{grid-template-columns:minmax(0,1fr)!important}.hero h1{max-width:none}', extra: '', ld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE, url: url('/'), inLanguage: 'ja', description: topDesc, publisher: { '@type': 'Person', name: c.name, url: c.web, sameAs: [c.x, c.instagram] } }] }).replace('<footer>', staticLinks + '\n<footer>'));
// スケジュール
write('/schedule/index.html', appPage({ pg: 'schedule', p: '/schedule/', title: `下北沢のライブスケジュール（インディーズ）｜${SITE}`, desc: `下北沢のライブハウス${j.venues.length}会場で、これから開催されるインディーズライブ${future.length}公演。今夜・今週末・予算・時間帯・ジャンルで絞り込めます。毎週更新。`, h1: '下北沢のライブスケジュール', lead: `ライブハウス${j.venues.length}会場の${future.length}公演（${esc(j.updated)}更新）。上のボタンや条件で絞り込めます。`, show: ['schedule', 'xtra'], extra: `<h2>月別のスケジュール</h2>${monthNav('')}`, ld: [bcLD([['トップ', '/'], ['ライブスケジュール', '/schedule/']])] }));
// 診断
write('/shindan/index.html', appPage({ pg: 'shindan', p: '/shindan/', title: `おすすめライブ診断（8つの質問）｜${SITE}`, desc: `日程・予算・時間帯・会場・ジャンル・ライブ経験などの質問に答えると、下北沢のライブから今のあなたに合う公演を提案します。インディーズのライブがはじめての人にも。`, h1: 'おすすめライブ診断', lead: '8つの質問に答えると、これからの下北沢のライブから合う公演を提案します。結果はマイリストの「診断履歴」に残ります。', show: ['top'], css: '#top .hero{display:none}#top{padding-top:0}', ld: [bcLD([['トップ', '/'], ['おすすめライブ診断', '/shindan/']])] }));
// バンド
const bandIdx = `<h2>これから出演するバンド（${futBands.length}組）</h2><nav class="kana" aria-label="頭文字">${gOrder.map(g => `<a href="#${gid(g)}">${esc(g)}</a>`).join('')}</nav>${gOrder.map(g => `<h3 id="${gid(g)}">${esc(g)}</h3><ul class="blinks">${groups[g].sort((a, b) => a.localeCompare(b, 'ja')).map(b => `<li><a href="${bandPath(b)}">${esc(b)}<small>${(bandEv[b] || []).filter(e => e.date >= today).length}</small></a></li>`).join('')}</ul>`).join('')}<p class="note">数字はこれからの出演予定の数です。バンド名を選ぶと、出演予定・よく対バンしているバンド・音源へのリンクが見られます。</p>`;
write('/bands/index.html', appPage({ pg: 'bands', p: '/bands/', title: `下北沢のライブに出演するバンド一覧（${futBands.length}組）｜${SITE}`, desc: `下北沢のライブハウスで、これから出演予定のあるインディーズバンド${futBands.length}組。ジャンルや名前で探して、出演予定・よく対バンしているバンド・音源へのリンクを見られます。`, h1: '出演バンドから探す', lead: `これから下北沢に出演するバンド${futBands.length}組。ジャンルや名前で絞り込めます。`, show: ['bands', 'xtra'], extra: bandIdx, ld: [bcLD([['トップ', '/'], ['出演バンド一覧', '/bands/']])] }));
// ライブハウス
write('/venues/index.html', appPage({ pg: 'venues', p: '/venues/', title: `下北沢のライブハウス一覧・地図（${j.venues.length}会場）｜${SITE}`, desc: `下北沢のライブハウス${j.venues.length}会場の地図・住所・キャパ・コインロッカー・駅からの道順と、これからのライブスケジュール。`, h1: '下北沢のライブハウス', lead: `${j.venues.length}会場の地図と、キャパ・ロッカー・駅からの道順。会場名を選ぶと、その会場のスケジュールが見られます。`, show: ['venues', 'xtra'], extra: `<h2>会場ごとのページ</h2><ul class="blinks">${j.venues.map(v => `<li><a href="/venues/${v.id}/">${esc(vname(v))}<small>${future.filter(e => e.venue === v.id).length}</small></a></li>`).join('')}</ul>`, ld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: '下北沢のライブハウス', itemListElement: j.venues.map((v, i) => ({ '@type': 'ListItem', position: i + 1, url: url(`/venues/${v.id}/`), name: vname(v) })) }, bcLD([['トップ', '/'], ['ライブハウス一覧', '/venues/']])] }));
// はじめての方へ
write('/guide/index.html', appPage({ pg: 'guide', p: '/guide/', title: `はじめてのライブハウスガイド（ドリンク代・取り置き・よくある質問）｜${SITE}`, desc: 'インディーズのライブに初めて行く人向けに、チケットの取り方、ドリンク代、取り置きの頼み方（例文つき）、服装や荷物などのよくある質問をまとめました。', h1: 'はじめてのライブハウス', lead: 'チケットの取り方から当日の流れ、取り置きの頼み方、よくある質問まで。', show: ['guide'], ld: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }, bcLD([['トップ', '/'], ['はじめてのライブハウス', '/guide/']])] }));
// マイリスト（個人のページなので検索には載せない）
write('/my/index.html', appPage({ pg: 'my', p: '/my/', noindex: true, title: `マイリスト｜${SITE}`, desc: '行きたい公演、お気に入りのアーティストとライブハウス、診断の履歴。', h1: 'マイリスト', lead: '行きたい公演、お気に入りのアーティストとライブハウス、診断の履歴を保存できます（このブラウザにだけ保存されます）。', show: ['my'], css: '#my .lead{display:none}' }));
// 掲載依頼
write('/listing/index.html', appPage({ pg: 'listing', p: '/listing/', title: `掲載・ピックアップのご相談｜${SITE}`, desc: `下北沢の公演のスケジュール掲載（無料）・情報の修正・ピックアップ枠のご相談はこちら。フォームで文面をつくって、Gmail・メール・DMで送れます。`, h1: '掲載・ピックアップのご相談', lead: 'バンド・主催者・ライブハウスの方へ。スケジュール掲載は無料です。', show: ['listing'], ld: [bcLD([['トップ', '/'], ['掲載・ピックアップのご相談', '/listing/']])] }));
// 製作者について
const aboutExtra = `<h2>このサイトについて</h2><p>${SITE}は、「インディーズのライブに行ってみたいけど、どうやって探せばいいかわからない」人のための、下北沢のライブ情報サイトです。</p><dl class="facts"><dt>運営</dt><dd>${esc(c.name)}（バンドのライブ写真・MV撮影）</dd><dt>SNS</dt><dd><a href="${esc(c.x)}" rel="noopener">X（@${esc(c.handle)}）</a>／<a href="${esc(c.instagram)}" rel="noopener">Instagram</a></dd><dt>Webサイト</dt><dd><a href="${esc(c.web)}" rel="noopener">${esc(c.web)}</a></dd>${j.site.listing && j.site.listing.email ? `<dt>お問い合わせ</dt><dd>${esc(j.site.listing.email)}</dd>` : ''}</dl><h3>掲載情報について</h3><p>下北沢のライブハウス${j.venues.length}会場の公式スケジュールを毎週確認し、公演日・時間・料金・出演者・チケットページを掲載しています。出演者のジャンルは、各アーティストのジャンル登録や共演の傾向をもとにした目安です。会場のキャパ・ロッカーなどはチケットサイトや紹介記事の情報です。</p><p>内容は変更になることがあります。最新の情報は会場・主催者の発表をご確認ください。誤りや掲載の依頼は<a href="/listing/">掲載・ピックアップのご相談</a>からお知らせください。</p>${j.site.gaId ? '<h3>アクセス解析について</h3><p>サイトをよくするために、Googleアナリティクスでアクセス状況と、診断の「合ってた／あまり合ってない」などの操作を、個人が分からない形で集計しています。Googleアナリティクスはクッキーを使います。ブラウザの設定でクッキーを無効にすると、集計されません。</p>' : ''}<p class="note">最終更新：${esc(j.updated)}</p>`;
write('/about/index.html', appPage({ pg: 'about', p: '/about/', title: `製作者について・運営者情報｜${SITE}`, desc: `${SITE}を作っている${c.name}の紹介と、掲載情報の集め方・更新頻度・お問い合わせ先。`, h1: '製作者について', lead: '', show: ['creator', 'xtra'], extra: aboutExtra, ld: [{ '@context': 'https://schema.org', '@type': 'AboutPage', name: '製作者について', url: url('/about/'), mainEntity: { '@type': 'Person', name: c.name, url: c.web, sameAs: [c.x, c.instagram, c.web] } }, bcLD([['トップ', '/'], ['製作者について', '/about/']])] }));
const jj = JSON.parse(JSON.stringify(j)); jj.site.static = true; jj.site.baseUrl = BASE;
write('/events.json', JSON.stringify(jj));

// ---- sitemap / robots / llms.txt ----
const sm = [['/', j.updated], ['/schedule/', j.updated], ...months.map(m => [`/schedule/${m}/`, j.updated]), ['/venues/', j.updated], ...j.venues.map(v => [`/venues/${v.id}/`, j.updated]), ['/guide/', j.updated], ['/about/', j.updated], ['/shindan/', j.updated], ['/listing/', j.updated], ...(TW.from ? [['/this-week/', j.updated]] : []), ['/bands/', j.updated], ...futBands.map(b => [bandPath(b), j.updated]), ...EV.filter(e => e.date >= new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10)).map(e => [`/events/${e.slug}/`, e.added || j.updated])];
write('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm.map(([p, d]) => `<url><loc>${url(p)}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`);
write('/robots.txt', `# 検索エンジン・AI検索のクローラーを含め、すべて許可しています\nUser-agent: *\nAllow: /\n\nSitemap: ${url('/sitemap.xml')}\n`);
write('/llms.txt', `# ${SITE}\n\n> 東京・下北沢のライブハウス${j.venues.length}会場のインディーズライブ情報サイト。各会場の公式スケジュールを毎週確認して、公演日・時間・料金・出演者・チケットページをまとめている。運営：${c.name}（${c.web}）。最終更新：${j.updated}。\n\n## 主なページ\n\n- [ライブスケジュール（これからの全公演）](${url('/schedule/')})\n${months.map(m => `- [${m.slice(0, 4)}年${+m.slice(5)}月のライブ](${url(`/schedule/${m}/`)})`).join('\n')}\n- [今週のおすすめライブ（3本）](${url('/this-week/')})：毎週月曜更新
- [出演バンド一覧](${url('/bands/')})：バンドごとの出演予定・よく対バンしているバンド
- [下北沢のライブハウス一覧](${url('/venues/')})：住所・駅からの徒歩分・キャパ・ロッカー\n- [はじめてのライブハウスガイド](${url('/guide/')})：ドリンク代、取り置きの頼み方、よくある質問\n- [おすすめライブ診断](${url('/shindan/')})：8つの質問から合う公演を提案
- [掲載・ピックアップのご相談](${url('/listing/')})
- [製作者について](${url('/about/')})\n\n## ライブハウス\n\n${j.venues.map(v => `- [${vname(v)}](${url(`/venues/${v.id}/`)})${v.addr ? `：${v.addr}` : ''}${v.cap ? `、キャパ約${v.cap}人` : ''}`).join('\n')}\n\n## データ\n\n- [公演データ（JSON）](${url('/events.json')})\n`);
write('/.nojekyll', ''); fs.copyFileSync(D + '/og.png', OUT + '/og.png');
if (process.env.BASE_URL) write('/CNAME', new URL(BASE).host + '\n');
console.log('static:', BASE, 'events', nEv, 'venues', j.venues.length, 'months', months.length, 'faqs', faqs.length, 'bands', nBand, 'bandIndex', futBands.length, 'sitemap', sm.length);
