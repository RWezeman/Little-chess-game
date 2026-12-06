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
