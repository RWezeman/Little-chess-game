// Level generator: node gen.js  -> prints verified levels per world
eval(require('fs').readFileSync(__dirname+'/core.js','utf8'));
let seed=12345;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const nm=(i,n)=>String.fromCharCode(97+i%n)+(((i/n)|0)+1);
function safety(lv){const s0={ps:lv.start,stars:lv.stars,pawns:lv.pawns,d:0},adj={},q=[s0],seen={[skey(lv,s0)]:1};let h=0;
 while(h<q.length){if(q.length>60000)return 0;const s=q[h++],k=skey(lv,s);adj[k]=[];for(const [pi,to] of moves(lv,s)){const r=step(lv.n,s,pi,to,s.d+1,lv.speed);r.d=s.d+1;if(r.won){adj[k].push('W');continue}if(r.lost)continue;const kk=skey(lv,r);adj[k].push(kk);if(!seen[kk]){seen[kk]=1;q.push(r)}}}
 const good=new Set(['W']);let ch=true;while(ch){ch=false;for(const k in adj)if(!good.has(k)&&adj[k].some(x=>good.has(x))){good.add(k);ch=true}}
 const ks=Object.keys(adj);return 100*ks.filter(k=>good.has(k)).length/ks.length}
// spec: [n, types, stars, pawns, speed, parMin, parMax, minSafety, startRows]
function make(spec){const [n,types,ns,np,sp,pmin,pmax,minS,sr]=spec;
 for(let tries=0;tries<1200;tries++){const rel=Math.floor(tries/200);const used=new Set();const pick=(rlo,rhi)=>{for(;;){const i=ri(rlo,rhi)*n+ri(0,n-1);if(!used.has(i)){used.add(i);return i}}};
  const ps=types.map(()=>pick(0,sr==null?n-1:sr));
  const pawns=[];for(let k=0;k<np;k++){let i;do{i=(n-1)*n+ri(0,n-1)}while(used.has(i));used.add(i);pawns.push(i)}
  const stars=[];for(let k=0;k<ns;k++)stars.push(pick(np?1:0,np?n-2:n-1));
  const lv={n,types,start:ps,stars,pawns,speed:sp};const par=solve(lv);if(par<1||par<pmin-rel||par>pmax+rel)continue;
  // every star must matter: no star capturable "for free" on the way in a single straight line? keep simple
  let s=100;if(np){s=safety(lv);if(s<minS-5*rel)continue}
  const multi=true;
  const str=[n,ps.map((p,k)=>(multi?types[k]:'')+nm(p,n)).join(' '),stars.map(x=>nm(x,n)).join(' '),pawns.map(x=>nm(x,n)).join(' ')].join('|')+(np?'|'+sp:'');
  return {str,par,s:Math.round(s)}}
 throw new Error('no level for '+JSON.stringify(spec))}
const W={
 RR:[[4,'RR',2,0,2,2,2,0,0],[4,'RR',2,0,2,2,2,0,0],[4,'RR',3,0,2,3,3,0,0],[5,'RR',3,0,2,3,3,0,1],[5,'RR',3,0,2,3,4,0,1],[5,'RR',4,0,2,4,4,0,1],[5,'RR',4,0,2,4,5,0],[6,'RR',4,0,2,4,5,0,1],[6,'RR',5,0,2,5,6,0],
     [5,'RR',0,1,2,2,3,80,0],[6,'RR',0,2,2,3,4,75,0],[6,'RR',2,1,2,3,5,75,0],[5,'RR',0,3,2,3,5,70,0],[5,'RR',2,2,2,4,6,70,0],[5,'RR',3,2,2,4,7,65,0]],
 Q:[[4,'Q',1,0,2,1,1,0],[4,'Q',1,0,2,1,1,0],[4,'Q',2,0,2,2,2,0],[5,'Q',2,0,2,2,2,0],[5,'Q',3,0,2,3,3,0],[5,'Q',3,0,2,3,4,0],[6,'Q',4,0,2,4,4,0],[6,'Q',4,0,2,4,5,0],[6,'Q',5,0,2,5,6,0],
    [5,'Q',0,1,2,1,2,85,0],[6,'Q',0,2,2,2,3,80,0],[6,'Q',2,2,2,4,5,75,0],[6,'Q',0,3,2,3,5,70,0],[7,'Q',0,3,1,3,5,60,0],[7,'Q',2,3,2,5,7,65,0]],
 N:[[4,'N',1,0,2,1,1,0],[5,'N',1,0,2,1,1,0],[5,'N',1,0,2,1,1,0],[5,'N',2,0,2,2,2,0],[5,'N',1,0,2,2,2,0],[5,'N',2,0,2,2,3,0],[5,'N',2,0,2,3,3,0],[6,'N',3,0,2,3,4,0],[6,'N',3,0,2,4,5,0],[6,'N',4,0,2,4,6,0],
    [5,'N',0,1,3,2,3,75,0],[6,'N',0,1,3,2,4,70,0],[6,'N',1,1,3,3,4,70,0],[6,'N',0,2,3,3,5,60,0],[6,'N',2,2,3,4,7,60,0]],
 K:[[4,'K',1,0,2,1,1,0],[4,'K',1,0,2,2,2,0],[4,'K',2,0,2,2,2,0],[4,'K',2,0,2,3,3,0],[5,'K',2,0,2,3,4,0],[5,'K',3,0,2,4,4,0],[5,'K',3,0,2,4,5,0],[5,'K',4,0,2,5,6,0],
    [4,'K',0,1,3,1,2,75,0],[5,'K',0,1,3,2,3,70,0],[5,'K',1,1,3,3,4,70,0],[5,'K',0,2,3,3,5,60,0]],
 M:[[5,'RB',2,0,2,2,2,0,1],[5,'RB',3,0,2,3,3,0,1],[5,'RN',3,0,2,3,3,0,1],[5,'BN',3,0,2,3,4,0,1],[5,'BB',3,0,2,3,4,0,1],[6,'QN',4,0,2,4,4,0,1],[6,'NN',4,0,2,4,5,0,1],[6,'RK',4,0,2,4,5,0,1],[6,'RBN',5,0,2,5,6,0,1],
    [6,'RB',0,2,2,3,4,75,0],[6,'QN',0,2,2,2,4,75,0],[6,'BN',0,2,3,3,5,65,0],[5,'RN',1,2,2,3,6,65,0],[5,'RB',0,3,2,3,5,65,0],[5,'QN',2,2,2,3,6,60,0]]};
const only=process.argv[2];const out={};for(const w in W){if(only&&w!==only)continue;out[w]=W[w].map((sp,ix)=>{if(process.argv[3]&&ix!=process.argv[3])return null;const r=make([sp[0],sp[1].split(''),...sp.slice(2)]);console.error(w,r.str,'par',r.par,'safe',r.s);return r.str})}
console.log(JSON.stringify(out));
