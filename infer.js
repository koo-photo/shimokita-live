// 対バンからジャンルを推定（今回の掲載分＋過去6か月の対バン集計 past/*.tsv）
const fs=require('fs');
const j=JSON.parse(fs.readFileSync(__dirname+'/events.json','utf8'));
const conf=j.bandTags;
const clean=n=>n.replace(/^(OA|Guest|GUEST|O\.A\.?)\s*[:：]\s*/,'').replace(/\s*[\(（][^)）]*[\)）]\s*$/,'').trim();
// 過去の票
const past={};
for(const f of fs.readdirSync(__dirname+'/past').filter(f=>f.endsWith('.tsv'))){
  for(const l of fs.readFileSync(__dirname+'/past/'+f,'utf8').split('\n')){const [b,h,v]=l.split('\t');if(!v)continue;const n=clean(b);if(!n||conf[n]||/^Guest/i.test(b))continue;
    for(const kv of v.split(',')){const [g,x]=kv.split('=');(past[n]=past[n]||{})[g]=(past[n][g]||0)+(+x)*(h==='1'?1:0.8)}}
}
// 今回の掲載分の共演グラフ
const edges=new Map();
const add=(a,b,w)=>{if(!edges.has(a))edges.set(a,new Map());const m=edges.get(a);m.set(b,(m.get(b)||0)+w)};
for(const e of j.events){const L=e.lineup;if(L.length<2)continue;const w=(1/(L.length-1))*(L.length>=12?0.5:1);for(const a of L)for(const b of L)if(a!==b)add(a,b,w)}
const inferred={};
const decide=(acc,via,hop,src)=>{const tot=Object.values(acc).reduce((a,c)=>a+c,0);if(!tot)return null;const [g,v]=Object.entries(acc).sort((x,y)=>y[1]-x[1])[0];const share=v/tot;if(share<0.6||v<0.25)return null;return {g,h:hop,c:+(Math.min(1,share*Math.min(1,v*2))*(hop>1?0.6:1)).toFixed(2),via:(via[g]||[]).slice(0,3),src}};
// 1段目：確定タグのバンドとの共演（今回＋過去）
const names=new Set([...edges.keys(),...Object.keys(past)]);
for(const b of names){if(conf[b])continue;const acc={...(past[b]||{})},via={};for(const [c,w] of (edges.get(b)||[]))if(conf[c])for(const g of conf[c]){acc[g]=(acc[g]||0)+w;(via[g]=via[g]||[]).push(c)}
  const r=decide(acc,via,1,past[b]?(edges.has(b)&&Object.keys(via).length?'both':'past'):'now');if(r){if(r.src==='past')r.c=Math.min(r.c,0.7);inferred[b]=r}}
// 2段目：推定したバンドとの共演（今回の掲載分）
for(let it=0;it<3;it++){const next={};for(const [b,nb] of edges){if(conf[b]||inferred[b])continue;const acc={},via={};for(const [c,w] of nb)if(inferred[c]){const x=inferred[c];acc[x.g]=(acc[x.g]||0)+w*Math.max(0.6,x.c);(via[x.g]=via[x.g]||[]).push(c)}const r=decide(acc,via,2,'now');if(r)next[b]=r}Object.assign(inferred,next)}
j.bandTagsInferred=inferred;
fs.writeFileSync(__dirname+'/events.json',JSON.stringify(j,null,1));
const cur=new Set(j.events.flatMap(e=>e.lineup));
const onSite=Object.keys(inferred).filter(b=>cur.has(b));
const byG={};for(const b of onSite)byG[inferred[b].g]=(byG[b]=0,(byG[inferred[b].g]||0)+1);
console.log('掲載中のバンド',cur.size,'確定',Object.keys(conf).filter(b=>cur.has(b)).length,'推定(掲載中)',onSite.length,'推定(全体)',Object.keys(inferred).length);
console.log(Object.fromEntries(Object.entries(byG).filter(([k])=>j.genres[k])));
console.log('過去の対バンで新たに付いた例:',onSite.filter(b=>inferred[b].src!=='now').slice(0,25).map(b=>b+'→'+j.genres[inferred[b].g]).join('、'));
