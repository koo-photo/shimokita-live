// バンドの「近さ」を学習する（対バンのつながりから埋め込みベクトルを作る）
// 1) 同じ日に出たバンド同士の共起行列 → 2) PPMI（偶然より多く一緒に出ているか）
// 3) 乱択SVDで32次元に圧縮 → 4) コサイン類似度で各バンドの近いバンド上位を events.json に保存
const fs = require('fs');
const D = __dirname;
const j = JSON.parse(fs.readFileSync(D + '/events.json', 'utf8'));
const K = 32, TOP = 6, MIN_SIM = 0.3;

// 乱数は毎回同じになるように固定（ビルドのたびに結果が変わらないように）
let seed = 20270103; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff - 0.5; };

const names = [...new Set(j.events.flatMap(e => e.lineup))].sort((a, b) => a.localeCompare(b, 'ja'));
const id = new Map(names.map((n, i) => [n, i])), N = names.length;
const C = Array.from({ length: N }, () => new Map());
for (const e of j.events) {
  const L = [...new Set(e.lineup)]; if (L.length < 2 || L.length > 15) continue;
  const w = 1 / (L.length - 1);
  for (const a of L) for (const b of L) if (a !== b) { const m = C[id.get(a)], k = id.get(b); m.set(k, (m.get(k) || 0) + w); }
}
const rowSum = C.map(m => [...m.values()].reduce((s, x) => s + x, 0)), total = rowSum.reduce((s, x) => s + x, 0);
// PPMI（文脈分布は0.75乗でならす）
const colP = rowSum.map(x => Math.pow(x, 0.75)), colTot = colP.reduce((s, x) => s + x, 0);
const P = C.map((m, i) => { const r = new Map(); for (const [k, v] of m) { const pmi = Math.log((v / total) / ((rowSum[i] / total) * (colP[k] / colTot))); if (pmi > 0) r.set(k, pmi); } return r; });

// 乱択SVD：Y = P·Ω → 直交化 → B = Qᵀ·P → 小さな行列の固有分解の代わりに冪乗法でもう一度絞る
const mulP = (X, k) => { const Y = Array.from({ length: N }, () => new Float64Array(k)); for (let i = 0; i < N; i++) for (const [c, v] of P[i]) { const x = X[c], y = Y[i]; for (let t = 0; t < k; t++) y[t] += v * x[t]; } return Y; };
const orth = (Y, k) => { // 修正グラム・シュミット（列ごと）
  for (let t = 0; t < k; t++) {
    for (let s = 0; s < t; s++) { let d = 0; for (let i = 0; i < N; i++) d += Y[i][t] * Y[i][s]; for (let i = 0; i < N; i++) Y[i][t] -= d * Y[i][s]; }
    let n = 0; for (let i = 0; i < N; i++) n += Y[i][t] * Y[i][t]; n = Math.sqrt(n) || 1; for (let i = 0; i < N; i++) Y[i][t] /= n;
  }
  return Y;
};
const KP = K + 8;
let Q = orth(mulP(Array.from({ length: N }, () => Float64Array.from({ length: KP }, rnd)), KP), KP);
for (let it = 0; it < 3; it++) Q = orth(mulP(Q, KP), KP); // Pは対称なので P·Q を繰り返すだけでよい
// 小さな行列 T = Qᵀ P Q（KP×KP）を作り、ヤコビ法で固有分解
const PQ = mulP(Q, KP), T = Array.from({ length: KP }, () => new Float64Array(KP));
for (let a = 0; a < KP; a++) for (let b = 0; b < KP; b++) { let s = 0; for (let i = 0; i < N; i++) s += Q[i][a] * PQ[i][b]; T[a][b] = s; }
const V = Array.from({ length: KP }, (_, i) => Float64Array.from({ length: KP }, (_, k) => +(i === k)));
for (let sweep = 0; sweep < 60; sweep++) {
  let off = 0; for (let p = 0; p < KP; p++) for (let q = p + 1; q < KP; q++) off += T[p][q] * T[p][q]; if (off < 1e-12) break;
  for (let p = 0; p < KP; p++) for (let q = p + 1; q < KP; q++) {
    if (Math.abs(T[p][q]) < 1e-14) continue;
    const th = (T[q][q] - T[p][p]) / (2 * T[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
    for (let k = 0; k < KP; k++) { const a = T[k][p], b = T[k][q]; T[k][p] = c * a - s * b; T[k][q] = s * a + c * b; }
    for (let k = 0; k < KP; k++) { const a = T[p][k], b = T[q][k]; T[p][k] = c * a - s * b; T[q][k] = s * a + c * b; }
    for (let k = 0; k < KP; k++) { const a = V[k][p], b = V[k][q]; V[k][p] = c * a - s * b; V[k][q] = s * a + c * b; }
  }
}
const order = [...Array(KP).keys()].sort((a, b) => Math.abs(T[b][b]) - Math.abs(T[a][a])).slice(0, K);
// 埋め込み = Q·V·sqrt(|λ|)
const Em = Array.from({ length: N }, (_, i) => { const v = new Float64Array(K); order.forEach((o, t) => { let s = 0; for (let a = 0; a < KP; a++) s += Q[i][a] * V[a][o]; v[t] = s * Math.sqrt(Math.abs(T[o][o])); }); let n = 0; for (const x of v) n += x * x; n = Math.sqrt(n); if (n) for (let t = 0; t < K; t++) v[t] /= n; return n ? v : null; });

// 近いバンド上位（直接の共演が1回だけのような弱いつながりも拾える）
const nb = [];
for (let i = 0; i < N; i++) {
  if (!Em[i]) { nb.push([]); continue; }
  const sc = [];
  for (let k = 0; k < N; k++) { if (k === i || !Em[k]) continue; let s = 0; for (let t = 0; t < K; t++) s += Em[i][t] * Em[k][t]; if (s >= MIN_SIM) sc.push([k, s]); }
  sc.sort((a, b) => b[1] - a[1]); nb.push(sc.slice(0, TOP).map(([k, s]) => [k, Math.round(s * 100)]));
}
j.sim = { names, nb };
fs.writeFileSync(D + '/events.json', JSON.stringify(j));
const withNb = nb.filter(x => x.length).length;
const sample = ['kogare', 'ウマシカて', 'CARAMEL CANDiD'].filter(n => id.has(n)).map(n => n + '→' + nb[id.get(n)].slice(0, 4).map(([k, s]) => names[k] + ':' + s).join(','));
console.log('embed: bands', N, 'with neighbors', withNb, '| ' + sample.join(' | '));
