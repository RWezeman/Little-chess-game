const fs=require('fs');eval(fs.readFileSync('/home/claude/chess-garden/core.js','utf8')+';global.nlSolve=nlSolve;global.nlParse=nlParse;');
const W=process.argv[2];let seed=+process.argv[3]||1;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1));const pickA=a=>a[ri(0,a.length-1)];
const nm=(i,n)=>String.fromCharCode(97+i%n)+(((i/n)|0)+1);
// [n, my types, nTreats, enemy types pool, nEnemies, flags, parMin, parMax, minLoseFrac, kind]
const S={
 NS:[[5,'R',1,'BN',1,'d',1,2,.3],[5,'R',2,'BNP',1,'d',2,3,.3],[5,'R',2,'BN',2,'d',2,4,.35],[5,'B',2,'RN',1,'d',2,3,.3],[5,'B',2,'RNP',2,'d',2,4,.35],[6,'R',3,'BNP',2,'d',3,5,.35],
     [6,'B',3,'RN',2,'d',3,5,.35],[6,'Q',3,'NP',2,'d',3,5,.35],[6,'N',2,'RBP',2,'d',2,5,.3],[6,'R',3,'BN',3,'',3,5,.4],[6,'Q',3,'RBN',3,'',3,6,.4],[6,'N',3,'RB',2,'',3,6,.35]],
 NF:[[5,'R',0,'BN',2,'dc',2,3,.2,'prot'],[5,'R',0,'BNP',2,'dc',2,3,.2,'prot'],[5,'Q',0,'RBN',2,'dc',2,3,.25,'prot'],[5,'B',0,'RNP',2,'dc',2,3,.2,'prot'],[6,'R',0,'BNP',3,'c',3,4,.25,'prot'],[6,'Q',0,'RBNP',3,'c',3,4,.3,'prot'],
     [6,'B',0,'RNP',3,'c',3,5,.25,'prot'],[6,'R',1,'BNP',3,'c',3,5,.3,'prot'],[6,'Q',1,'RBN',3,'c',3,5,.3,'prot'],[6,'N',0,'RBP',2,'c',2,4,.2,'prot'],[6,'R',0,'BNP',4,'c',4,6,.3,'prot'],[6,'Q',0,'RBNP',4,'c',4,6,.35,'prot']],
 NR:[[5,'R',1,'BN',1,'d',1,3,.25,'run'],[5,'R',1,'BN',2,'d',1,3,.35,'run'],[5,'B',1,'RN',1,'d',1,3,.3,'run'],[5,'Q',1,'RBN',2,'d',1,3,.35,'run'],[6,'R',2,'BNP',2,'',2,4,.4,'run'],
     [6,'B',2,'RNP',2,'',2,4,.4,'run'],[6,'N',1,'RBP',2,'',2,4,.35,'run'],[6,'Q',2,'RBN',3,'',2,5,.45,'run'],[6,'R',2,'BNP',3,'',3,5,.45,'run'],[6,'Q',2,'RBNP',3,'',3,5,.5,'run']],
 NP:[[5,'RR',1,'B',1,'d',1,3,.2,'run2'],[5,'RB',1,'RN',1,'d',1,3,.2,'run2'],[5,'RN',1,'BP',2,'d',1,3,.25,'run2'],[6,'RB',2,'RNP',2,'',2,4,.25,'run2'],[6,'QN',2,'RBP',2,'',2,4,.25,'run2'],
     [6,'RR',2,'BNP',2,'',2,4,.3,'run2'],[6,'BB',2,'RNP',2,'',2,4,.25,'run2'],[6,'RN',2,'BP',3,'',2,5,.3,'run2'],[6,'QB',2,'RNP',3,'',3,5,.3,'run2'],[6,'RBN',2,'RBP',3,'',3,5,.3,'run2']],
 NW:[[5,'R',1,'BN',2,'',2,3,.4,'far'],[5,'B',1,'RN',2,'',2,3,.4,'far'],[5,'Q',1,'RBN',3,'',2,3,.5,'far'],[6,'R',1,'BNP',3,'',2,4,.5,'far'],[6,'N',1,'RBP',2,'',2,4,.4,'far'],
     [6,'B',1,'RNP',3,'',2,4,.5,'far'],[6,'Q',1,'RBNP',4,'',2,4,.55,'far'],[6,'R',2,'BNP',3,'',3,5,.5,'far'],[6,'K',1,'RBN',2,'',3,5,.4,'far'],[6,'Q',2,'RBNP',4,'',3,5,.55,'far']]};
const out=[];
for(const [n,mt,nt,pool,ne,fl,pmin,pmax,minL,kind] of S[W]){let best=null;const types=mt.split('');
 for(let k=0;k<60000&&!best;k++){const used=new Set();const at=(lo,hi)=>{for(;;){const i=ri(lo,hi)*n+ri(0,n-1);if(!used.has(i)){used.add(i);return i}}};
  const me=types.map(()=>at(0,kind==='far'?0:n-1));const tr=[];for(let j=0;j<nt;j++)tr.push(at(kind==='far'?n-1:0,n-1));
  // with only bishops of one colour, put the guards on that colour too, so they matter to the bishop
  const col=i=>((i%n)+((i/n)|0))%2,bc=types.every(t=>t==='B')&&new Set(me.map(col)).size===1?col(me[0]):null;
  const at2=(lo,hi)=>{for(let g=0;g<400;g++){const i=ri(lo,hi)*n+ri(0,n-1);if(!used.has(i)&&(bc==null||col(i)===bc)){used.add(i);return i}}return -1};
  const en=[];let bad=false;for(let j=0;j<ne;j++){const t=pickA(pool.split(''));const x=at2(t==='P'?2:1,n-1);if(x<0)bad=true;en.push({t,x})}if(bad)continue;
  const str=[n,types.map((t,j)=>t+nm(me[j],n)).join(' '),tr.map(x=>nm(x,n)).join(' '),en.map(e=>e.t+nm(e.x,n)).join(' '),fl].join('|');
  const lv=nlParse(str);const s0={ps:lv.start,tr:lv.treats,ep:lv.epos};
  const th=nlThreat(lv,s0);
  if((kind==='run'||kind==='run2')!==!!th)continue;
  if(kind==='prot'){const blk=lv.epos.concat(lv.start);if(!lv.epos.some((x,i)=>lv.epos.some((y,j)=>j!==i&&attacks(lv.etypes[j],n,y,blk,true).includes(x))))continue}
  const r=nlSolve(lv);if(r.par<pmin||r.par>pmax)continue;
  const ms=nlMoves(lv,s0);if(!ms.length)continue;const lose=ms.filter(([a,b])=>nlStep(lv,s0,a,b).lost).length/ms.length;if(lose<minL)continue;
  best={str,par:r.par,lose:Math.round(lose*100)}}
 console.error(W,best?best.str:'NONE',best&&best.par,best&&best.lose+'% losing first moves');out.push(best&&best.str)}
console.log(JSON.stringify(out));
