// ---- piece drawings (with dress-up) ----
let look={hat:"none",col:"#ffffff",glass:"none",neck:"none",pat:"none",treat:"star"};
try{const l=JSON.parse(localStorage.getItem("lcg_look")||"null");if(l)look=Object.assign(look,l)}catch(e){}
const saveLook=()=>{try{localStorage.setItem("lcg_look",JSON.stringify(look))}catch(e){}};
const FACE=(y,o)=>o.evil
 ?`<circle cx="43" cy="${y}" r="4.5" fill="#fff"/><circle cx="57" cy="${y}" r="4.5" fill="#fff"/><circle cx="44" cy="${y+.5}" r="2.2" fill="#1d1a2b"/><circle cx="58" cy="${y+.5}" r="2.2" fill="#1d1a2b"/><path d="M36 ${y-9}l9 4M64 ${y-9}l-9 4" stroke="#1d1a2b" stroke-width="3" stroke-linecap="round"/><path d="M45 ${y+10}q5-3 10 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
 :`<circle cx="43" cy="${y}" r="4.5" fill="#24452a"/><circle cx="57" cy="${y}" r="4.5" fill="#24452a"/><circle cx="44.5" cy="${y-1.5}" r="1.5" fill="#fff"/><circle cx="58.5" cy="${y-1.5}" r="1.5" fill="#fff"/><path d="M44 ${y+8}q6 5 12 0" stroke="#24452a" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="36" cy="${y+7}" r="4" fill="#ff9aa2"/><circle cx="64" cy="${y+7}" r="4" fill="#ff9aa2"/>`;
const SHAPES={
 R:{d:"M22 88h56l-4-12H26zM30 76h40l-4-34H34zM26 42h48V20h-11v9h-8v-9h-10v9h-8v-9H26z",f:55,hat:[50,22],eye:[50,55],neck:[50,71]},
 B:{d:"M24 88h52l-4-11H28zM34 77h32c3-12 12-22 12-36 0-15-13-27-28-31-15 4-28 16-28 31 0 14 9 24 12 36z",x:'<path d="M58 20 46 36" stroke="INK" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="8" r="5" fill="COL" stroke="INK" stroke-width="3.5"/>',f:52,hat:[50,12],eye:[50,52],neck:[50,71]},
 Q:{d:"M22 88h56l-4-12H26zM32 76h36l-3-30H35zM27 46h46l6-30-15 13-14-21-14 21-15-13z",x:'<g fill="#ffd23f" stroke="INK" stroke-width="3"><circle cx="21" cy="14" r="5"/><circle cx="50" cy="7" r="5"/><circle cx="79" cy="14" r="5"/></g>',f:57,hat:[50,14],eye:[50,57],neck:[50,73]},
 K:{d:"M22 88h56l-4-12H26zM32 76h36l-3-32H35zM27 44h46c0-12-10-20-23-20s-23 8-23 20zM46 2h8v7h7v8h-7v7h-8v-7h-7V9h7z",f:56,hat:[50,26],eye:[50,56],neck:[50,72]},
 N:{d:"M24 88h56l-4-12H28zM34 76h42c1-22-3-38-13-51-6-8-14-12-23-12l-2 8c-9 4-15 12-18 22-2 7 2 11 9 10l12-3c2 9-5 14-7 26z",x:'<path d="M62 22c7 9 10 22 11 38" stroke="INK" stroke-width="3.5" fill="none" stroke-linecap="round"/>',knight:1,hat:[42,15],eye:[47,33],neck:[57,68],single:1},
 P:{d:"M28 88h44l-4-12H32zM36 76h28c-2-10-6-16-6-24h-16c0 8-4 14-6 24zM33 36a17 17 0 1 0 34 0a17 17 0 1 0-34 0",f:35,hat:[50,21],eye:[50,35],neck:[50,55]}};
const INK="#24452a";
const HATS={
 none:()=>"",
 party:(x,y)=>`<path d="M${x-12} ${y+2}L${x} ${y-24}L${x+12} ${y+2}z" fill="#ff5a4e" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M${x-7} ${y-8}l9 3M${x-3} ${y-16}l7 3" stroke="#ffd23f" stroke-width="3"/><circle cx="${x}" cy="${y-25}" r="4" fill="#ffd23f" stroke="${INK}" stroke-width="2.5"/>`,
 bow:(x,y)=>`<path d="M${x} ${y-4}l-15-9v18zM${x} ${y-4}l15-9v18z" fill="#ff7eb6" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="${x}" cy="${y-4}" r="4.5" fill="#ff7eb6" stroke="${INK}" stroke-width="3"/>`,
 flower:(x,y)=>`<g transform="translate(${x+10} ${y-6})">${[0,72,144,216,288].map(a=>`<circle cx="${7*Math.cos(a*Math.PI/180)}" cy="${7*Math.sin(a*Math.PI/180)}" r="5.5" fill="#fff36b" stroke="${INK}" stroke-width="2"/>`).join("")}<circle r="4.5" fill="#ff9f1c" stroke="${INK}" stroke-width="2"/></g>`,
 crown:(x,y)=>`<path d="M${x-14} ${y+1}l-2-18 9 8 7-12 7 12 9-8-2 18z" fill="#ffd23f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="${x}" cy="${y-7}" r="3" fill="#ff5a4e"/>`,
 cap:(x,y)=>`<path d="M${x-14} ${y+1}c0-14 28-14 28 0z" fill="#3fa9f5" stroke="${INK}" stroke-width="3"/><path d="M${x+10} ${y+1}h12" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
 beanie:(x,y)=>`<path d="M${x-14} ${y+2}c0-18 28-18 28 0z" fill="#ff9f1c" stroke="${INK}" stroke-width="3"/><path d="M${x-14} ${y+1}h28" stroke="#fff" stroke-width="4"/><circle cx="${x}" cy="${y-15}" r="5" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`,
 bunny:(x,y)=>`<g fill="#fff" stroke="${INK}" stroke-width="3"><ellipse cx="${x-7}" cy="${y-14}" rx="5" ry="14"/><ellipse cx="${x+7}" cy="${y-14}" rx="5" ry="14"/></g><g fill="#ff9aa2"><ellipse cx="${x-7}" cy="${y-14}" rx="2" ry="9"/><ellipse cx="${x+7}" cy="${y-14}" rx="2" ry="9"/></g>`,
 headphones:(x,y)=>`<path d="M${x-17} ${y+8}c0-26 34-26 34 0" fill="none" stroke="${INK}" stroke-width="4"/><rect x="${x-22}" y="${y+2}" width="9" height="14" rx="4" fill="#ff5a4e" stroke="${INK}" stroke-width="2.5"/><rect x="${x+13}" y="${y+2}" width="9" height="14" rx="4" fill="#ff5a4e" stroke="${INK}" stroke-width="2.5"/>`,
 cowboy:(x,y)=>`<path d="M${x-22} ${y}c6 5 38 5 44 0" fill="none" stroke="${INK}" stroke-width="3"/><path d="M${x-21} ${y-1}c8 4 34 4 42 0l-4-3H${x-17}z" fill="#c68642" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M${x-11} ${y-3}c-1-10 2-15 6-15 3 0 3 3 5 3s2-3 5-3c4 0 7 5 6 15z" fill="#c68642" stroke="${INK}" stroke-width="3"/>`,
 chef:(x,y)=>`<path d="M${x-11} ${y+1}v-8c-9-1-9-14 0-13 1-7 21-7 22 0 9-1 9 12 0 13v8z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
 tophat:(x,y)=>`<path d="M${x-16} ${y+1}h32M${x-10} ${y}v-20h20v20" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${x-10} ${y-5}h20" stroke="#ff5a4e" stroke-width="4"/>`,
 pirate:(x,y)=>`<path d="M${x-20} ${y+1}c4-16 36-16 40 0c-6-4-34-4-40 0z" fill="#2b2b3a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="${x}" cy="${y-6}" r="3.5" fill="#fff"/><path d="M${x-3} ${y-1}l6-3M${x+3} ${y-1}l-6-3" stroke="#fff" stroke-width="1.6"/>`,
 wizard:(x,y)=>`<path d="M${x-16} ${y+2}h32L${x+4} ${y-30}z" fill="#7b5cff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M${x-2} ${y-12}l1.5 3 3 .5-2 2 .5 3-3-1.5-3 1.5.5-3-2-2 3-.5z" fill="#ffd23f"/>`,
 halo:(x,y)=>`<ellipse cx="${x}" cy="${y-10}" rx="15" ry="5" fill="none" stroke="#ffd23f" stroke-width="5"/>`};
const lens=(kind,x,y)=>({
 round:`<circle cx="${x}" cy="${y}" r="7.5" fill="rgba(255,255,255,.3)" stroke="${INK}" stroke-width="2.5"/>`,
 sun:`<rect x="${x-8}" y="${y-6}" width="16" height="12" rx="5" fill="#24303a" stroke="${INK}" stroke-width="2"/><path d="M${x-4} ${y-3}l3-1" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
 heart:`<path d="M${x} ${y+7}c-11-7-10-15-5-15 3 0 5 3 5 3s2-3 5-3c5 0 6 8-5 15z" fill="#ff6fa5" stroke="${INK}" stroke-width="2"/>`,
 star:`<path d="M${x} ${y-9}l2.6 5.6 6.1.6-4.6 4.1 1.4 6-5.5-3.2-5.5 3.2 1.4-6-4.6-4.1 6.1-.6z" fill="#ffd23f" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`})[kind];
const GLASSES=(kind,S)=>{if(kind==="none")return "";const [x,y]=S.eye;
 if(S.single)return lens(kind,x,y)+`<path d="M${x+7} ${y}l8 -2" stroke="${INK}" stroke-width="2.5"/>`;
 return lens(kind,x-7,y)+lens(kind,x+7,y)+`<path d="M${x-1.5} ${y-1}h3" stroke="${INK}" stroke-width="2.5"/>`};
const NECKS={
 none:()=>"",
 bowtie:(x,y)=>`<path d="M${x} ${y}l-11-7v14zM${x} ${y}l11-7v14z" fill="#ff5a4e" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="3.5" fill="#ff5a4e" stroke="${INK}" stroke-width="2.5"/>`,
 pearls:(x,y)=>[-12,-6,0,6,12].map(d=>`<circle cx="${x+d}" cy="${y-4+Math.abs(d)*-.25+5}" r="3.3" fill="#fffaf0" stroke="${INK}" stroke-width="1.6"/>`).join(""),
 scarf:(x,y)=>`<rect x="${x-17}" y="${y-5}" width="34" height="9" rx="4" fill="#3fa9f5" stroke="${INK}" stroke-width="2.5"/><path d="M${x+6} ${y+3}l3 13h7l-3-13" fill="#3fa9f5" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x-9} ${y-5}v9M${x} ${y-5}v9" stroke="#fff" stroke-width="3"/>`,
 lei:(x,y)=>[-14,-7,0,7,14].map((d,i)=>`<circle cx="${x+d}" cy="${y+1+Math.abs(d)*-.2+2}" r="4" fill="${["#ff6fa5","#ffd23f","#ff9f1c","#b28dff","#7cc95a"][i]}" stroke="${INK}" stroke-width="1.5"/>`).join(""),
 medal:(x,y)=>`<path d="M${x-8} ${y-6}l8 10 8-10" fill="none" stroke="#3fa9f5" stroke-width="5"/><circle cx="${x}" cy="${y+8}" r="6.5" fill="#ffd23f" stroke="${INK}" stroke-width="2.5"/><path d="M${x} ${y+5}v6" stroke="#c99a00" stroke-width="2"/>`};
const MOTIF={dots:'<circle cx="6" cy="6" r="2.2" fill="#ff7eb6"/>',stripes:'<rect width="12" height="4" fill="#8fd3ff"/>',hearts:'<path d="M6 10c-5-3-4.5-7-2-7 1.3 0 2 1.3 2 1.3S6.7 3 8 3c2.5 0 3 4-2 7z" fill="#ff6fa5"/>',
 checks:'<rect width="6" height="6" fill="#c9b8ff"/><rect x="6" y="6" width="6" height="6" fill="#c9b8ff"/>',stars:'<path d="M6 1.5l1.3 2.9 3.1.3-2.4 2.1.7 3.1L6 8.3 3.3 9.9 4 6.8 1.6 4.7l3.1-.3z" fill="#ffc400"/>'};
function piece(t,o={}){const S=SHAPES[t],ink=o.evil?"#1d1a2b":INK,col=o.col||(o.evil?"#3a3550":"#ffffff");let defs="",fill=col;
 if(o.pat&&o.pat!=="none"&&MOTIF[o.pat]){const id="pt-"+o.pat+"-"+col.slice(1);defs=`<defs><pattern id="${id}" patternUnits="userSpaceOnUse" width="12" height="12"${o.pat==="stripes"?' patternTransform="rotate(45)"':""}><rect width="12" height="12" fill="${col}"/>${MOTIF[o.pat]}</pattern></defs>`;fill=`url(#${id})`}
 let s=defs+`<path d="${S.d}" fill="${fill}" stroke="${ink}" stroke-width="${t==="P"?3.5:4}" stroke-linejoin="round"/>`+(S.x||"").replace(/INK/g,ink).replace(/COL/g,col);
 if(S.knight)s+=o.evil?`<circle cx="47" cy="33" r="5" fill="#fff"/><circle cx="46" cy="34" r="2.3" fill="#1d1a2b"/><path d="M40 25l10 4" stroke="#1d1a2b" stroke-width="3" stroke-linecap="round"/><circle cx="26" cy="47" r="2.5" fill="#fff"/>`:`<circle cx="47" cy="33" r="5" fill="${INK}"/><circle cx="48.5" cy="31.5" r="1.7" fill="#fff"/><circle cx="26" cy="47" r="2.5" fill="${INK}"/><circle cx="41" cy="45" r="4" fill="#ff9aa2"/><path d="M30 54q5 3 9-1" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 else s+=FACE(S.f,o);
 if(o.neck&&NECKS[o.neck])s+=NECKS[o.neck](S.neck[0],S.neck[1]);
 if(o.glass)s+=GLASSES(o.glass,S);
 if(o.hat&&HATS[o.hat])s+=HATS[o.hat](S.hat[0],S.hat[1]);
 return `<svg viewBox="0 -14 100 114">${s}</svg>`}
const mine=t=>piece(t,look);
const PAWN=piece("P",{evil:1});
const STARIN='<path d="M50 6l13 28 30 3-23 20 7 30-27-16-27 16 7-30L7 37l30-3z" fill="#ffd23f" stroke="#e09b00" stroke-width="4" stroke-linejoin="round"/><circle cx="42" cy="48" r="3.5" fill="#7a5200"/><circle cx="58" cy="48" r="3.5" fill="#7a5200"/><path d="M44 57q6 5 12 0" stroke="#7a5200" stroke-width="3" fill="none" stroke-linecap="round"/>';
const TREATS={star:"⭐",donut:"🍩",strawberry:"🍓",cookie:"🍪",cupcake:"🧁",apple:"🍎",candy:"🍬",balloon:"🎈",butterfly:"🦋",icecream:"🍦",cherry:"🍒",gem:"💎",carrot:"🥕",present:"🎁"};
const treatIn=k=>k==="star"?STARIN:`<text x="50" y="76" font-size="70" text-anchor="middle">${TREATS[k]||"⭐"}</text>`;
// a treat on the board; o = piece type that must collect it (badge in the corner)
const TREAT=o=>`<svg viewBox="0 0 100 100" overflow="visible">${treatIn(look.treat)}${o?`<circle cx="80" cy="80" r="23" fill="#fff" stroke="${INK}" stroke-width="3.5"/>${piece(o,{}).replace('<svg viewBox','<svg x="60" y="58" width="40" height="44" viewBox')}`:""}</svg>`;
const STAR=TREAT();
const HATLIST=[["none",0],["bow",0],["party",4],["flower",10],["cap",18],["beanie",24],["bunny",30],["headphones",38],["crown",46],["cowboy",56],["chef",66],["tophat",78],["pirate",90],["wizard",110],["halo",140]];
const GLASSLIST=[["none",0],["round",8],["heart",20],["sun",35],["star",60]];
const NECKLIST=[["none",0],["bowtie",6],["pearls",16],["scarf",28],["lei",45],["medal",70]];
const COLLIST=[["#ffffff",0],["#ffd6e7",6],["#d4efff",14],["#d9f7c8",22],["#fff3a6",32],["#e6dcff",45],["#ffd9b3",60],["#c8fff4",85],["#ff9aa2",95],["#9ad0ff",105],["#a6e3a1",120],["#ffcf70",135],["#c3a6ff",150],["#8ee6d0",170],["#ffe066",190],["#ff8fd0",220]];
const PATLIST=[["none",0],["dots",15],["stripes",32],["hearts",50],["checks",75],["stars",100]];
const TREATLIST=[["star",0],["donut",0],["strawberry",5],["cookie",12],["cupcake",20],["apple",28],["candy",36],["balloon",44],["butterfly",55],["icecream",65],["cherry",80],["carrot",95],["present",115],["gem",140]];
