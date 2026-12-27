var DIRS={R:[[1,0],[-1,0],[0,1],[0,-1]],B:[[1,1],[1,-1],[-1,1],[-1,-1]]};DIRS.Q=DIRS.R.concat(DIRS.B);
var JUMPS={N:[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],K:DIRS.Q};
function sq(s,n){return (s.charCodeAt(1)-49)*n+(s.charCodeAt(0)-97)}
function parse(str,def){var a=str.split("|"),n=+a[0],L=function(x){return x.trim()?x.trim().split(/\s+/):[]};
 var pcs=L(a[1]).map(function(t){return /^[RBQNK]/.test(t)?{t:t[0],x:sq(t.slice(1),n)}:{t:def,x:sq(t,n)}});
 var own={},stars=L(a[2]).map(function(s){if(/^[RBQNK]/.test(s)){var q=sq(s.slice(1),n);own[q]=s[0];return q}return sq(s,n)});
 return{n:n,own:own,types:pcs.map(function(p){return p.t}),start:pcs.map(function(p){return p.x}),stars:stars,pawns:L(a[3]).map(function(s){return sq(s,n)}),speed:+(a[4]||1)}}
function legal(t,n,p,occ,own){var out=[],c0=p%n,r0=(p/n)|0;
 if(JUMPS[t]){JUMPS[t].forEach(function(d){var c=c0+d[0],r=r0+d[1];if(c>=0&&r>=0&&c<n&&r<n){var i=r*n+c;if(own.indexOf(i)<0)out.push(i)}});return out}
 DIRS[t].forEach(function(d){var c=c0+d[0],r=r0+d[1];while(c>=0&&r>=0&&c<n&&r<n){var i=r*n+c;if(own.indexOf(i)>=0)break;out.push(i);if(occ.indexOf(i)>=0)break;c+=d[0];r+=d[1]}});return out}
// one full turn: piece k moves to "to"; then pawns walk (every sp-th move)
function step(n,s,k,to,mv,sp){var ps=s.ps.slice();ps[k]=to;
 var st=s.stars.filter(function(x){return x!==to}),pw=s.pawns.filter(function(x){return x!==to});
 var r={ps:ps,stars:st,pawns:pw,lost:false,won:!st.length&&!pw.length,moved:[]};
 if(!r.won&&pw.length&&(!sp||mv%sp===0)){var cur=pw.slice();pw.slice().sort(function(a,b){return a-b}).forEach(function(x){var b=x-n,j=cur.indexOf(x);if(b<0)return;if(ps.indexOf(b)>=0||cur.indexOf(b)>=0||st.indexOf(b)>=0)return;cur[j]=b;r.moved.push([x,b]);if(b<n)r.lost=true});r.pawns=cur}
 return r}
// a star with a piece badge can only be collected by that kind of piece; for others it is in the way
function blocked(lv,stars,t){return lv.own?stars.filter(function(x){return lv.own[x]&&lv.own[x]!==t}):[]}
function moves(lv,s){var out=[],occ=s.stars.concat(s.pawns);s.ps.forEach(function(p,k){var own=s.ps.filter(function(_,j){return j!==k}).concat(blocked(lv,s.stars,lv.types[k]));legal(lv.types[k],lv.n,p,occ,own).forEach(function(to){out.push([k,to])})});return out}
function skey(lv,s){return (s.d%lv.speed)+"|"+s.ps.join()+"|"+s.stars.slice().sort().join()+"|"+s.pawns.slice().sort().join()}
function solve(lv){var s0={ps:lv.start,stars:lv.stars,pawns:lv.pawns,d:0},q=[s0],seen={},h=0;seen[skey(lv,s0)]=1;
 while(h<q.length&&h<400000){var s=q[h++];if(s.d>30)break;var ms=moves(lv,s);for(var k=0;k<ms.length;k++){var r=step(lv.n,s,ms[k][0],ms[k][1],s.d+1,lv.speed);r.d=s.d+1;if(r.won)return r.d;if(r.lost)continue;var kk=skey(lv,r);if(!seen[kk]){seen[kk]=1;q.push(r)}}}return -1}
// best next move from a position (for the hint button): returns [piece, square] or null
function bestMove(lv,s0){s0=Object.assign({},s0);var q=[s0],seen={},h=0;seen[skey(lv,s0)]=1;s0.first=null;
 while(h<q.length&&h<400000){var s=q[h++];if(s.d-s0.d>30)break;var ms=moves(lv,s);for(var k=0;k<ms.length;k++){var r=step(lv.n,s,ms[k][0],ms[k][1],s.d+1,lv.speed);r.d=s.d+1;r.first=s.first||ms[k];if(r.won)return r.first;if(r.lost)continue;var kk=skey(lv,r);if(!seen[kk]){seen[kk]=1;q.push(r)}}}return null}
// ===== Next level: enemy guards that stand still but grab any unprotected piece they can reach =====
// level string: "n|my pieces|treats|enemy pieces|flags"  flags: d = show danger squares, c = enemies must be captured too
function nlParse(str){var a=str.split("|"),n=+a[0],L=function(x){return x&&x.trim()?x.trim().split(/\s+/):[]};
 var me=L(a[1]).map(function(t){return{t:t[0],x:sq(t.slice(1),n)}}),en=L(a[3]).map(function(t){return{t:t[0],x:sq(t.slice(1),n)}});
 return{n:n,types:me.map(function(p){return p.t}),start:me.map(function(p){return p.x}),treats:L(a[2]).map(function(s){return sq(s,n)}),
  etypes:en.map(function(p){return p.t}),epos:en.map(function(p){return p.x}),show:(a[4]||"").indexOf("d")>=0,cap:(a[4]||"").indexOf("c")>=0}}
// squares a piece attacks; lines stop at any piece in "block" (that square is still attacked); enemy pawns attack downwards
function attacks(t,n,p,block,down){var out=[],c0=p%n,r0=(p/n)|0;
 if(t==="P"){var dr=down?-1:1;[-1,1].forEach(function(dc){var c=c0+dc,r=r0+dr;if(c>=0&&c<n&&r>=0&&r<n)out.push(r*n+c)});return out}
 if(JUMPS[t]){JUMPS[t].forEach(function(d){var c=c0+d[0],r=r0+d[1];if(c>=0&&r>=0&&c<n&&r<n)out.push(r*n+c)});return out}
 DIRS[t].forEach(function(d){var c=c0+d[0],r=r0+d[1];while(c>=0&&r>=0&&c<n&&r<n){var i=r*n+c;out.push(i);if(block.indexOf(i)>=0)break;c+=d[0];r+=d[1]}});return out}
function nlLive(lv,s){var e=[];s.ep.forEach(function(x,i){if(x>=0)e.push(i)});return e}
// squares where an enemy could grab a piece of mine
function nlDanger(lv,s){var block=s.ps.concat(s.ep.filter(function(x){return x>=0})),d={};
 nlLive(lv,s).forEach(function(i){attacks(lv.etypes[i],lv.n,s.ep[i],block,true).forEach(function(q){d[q]=i})});return d}
function nlProtected(lv,s,k){var block=s.ps.concat(s.ep.filter(function(x){return x>=0}));
 for(var j=0;j<s.ps.length;j++)if(j!==k&&attacks(lv.types[j],lv.n,s.ps[j],block,false).indexOf(s.ps[k])>=0)return true;return false}
// which enemy grabs which of my pieces after my move (or null if all safe)
function nlThreat(lv,s){var d=nlDanger(lv,s);for(var k=0;k<s.ps.length;k++){if(d[s.ps[k]]!=null&&!nlProtected(lv,s,k))return{k:k,e:d[s.ps[k]]}}return null}
function nlMoves(lv,s){var out=[],en=s.ep.filter(function(x){return x>=0}),occ=s.tr.concat(en);
 s.ps.forEach(function(p,k){legal(lv.types[k],lv.n,p,occ,s.ps.filter(function(_,j){return j!==k})).forEach(function(to){out.push([k,to])})});return out}
function nlStep(lv,s,k,to){var ps=s.ps.slice();ps[k]=to;var r={ps:ps,tr:s.tr.filter(function(x){return x!==to}),ep:s.ep.map(function(x){return x===to?-1:x})};
 // you are only safe if no guard can grab you after this move, also on the very last move
 r.threat=nlThreat(lv,r);r.lost=!!r.threat;r.won=!r.lost&&!r.tr.length&&(!lv.cap||r.ep.every(function(x){return x<0}));return r}
function nlKey(s){return s.ps.join()+"|"+s.tr.slice().sort().join()+"|"+s.ep.join()}
function nlSolve(lv,from){var s0=from||{ps:lv.start,tr:lv.treats,ep:lv.epos};s0.d=0;s0.first=null;var q=[s0],seen={},h=0;seen[nlKey(s0)]=1;
 while(h<q.length&&h<200000){var s=q[h++];if(s.d>20)break;var ms=nlMoves(lv,s);for(var i=0;i<ms.length;i++){var r=nlStep(lv,s,ms[i][0],ms[i][1]);r.d=s.d+1;r.first=s.first||ms[i];
  if(r.won)return{par:r.d,first:r.first};if(r.lost)continue;var kk=nlKey(r);if(!seen[kk]){seen[kk]=1;q.push(r)}}}return{par:-1,first:null}}
