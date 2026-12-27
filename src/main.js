{
const $=id=>document.getElementById(id);
const SEG=s=>typeof Intl!=="undefined"&&Intl.Segmenter?[...new Intl.Segmenter().segment(s)].map(g=>g.segment):[...s];
const EMO=c=>/\p{Emoji_Presentation}/u.test(c)?c:c+"\uFE0F";
const STICK=SEG("🐣🦋🍓🌈🐞🌻🐸🍉🦄🐢🍒🐝🌷🐰🍦🐙🦊🍄🐬🎈🐨🍭🦒🌟🐧🍩🦁🚂🐳🧁🐼🍌🦜🌸🐠🎀🐯🍪🦔🎠🐮🐵🐔🦉🐴🦓🐘🦛🐿🦩🦚🐌🐛🐚🌵🌴🍀🍁🌙⛄🍎🍐🍊🍋🍇🥝🍑🥕🌽🥨🧀🍕🧃🍿🎂🍬🍫🚲🚁🚀⛵🏰🎪🎨🎸🥁🎺🧸🪁🪀⚽🏀🎾🛝🎡👑💎🔮🪄🧩🦖🦕🐲🐊🦭🦦🦥🐇🦢🦚🐞🐾🌍🌞🪐☁️🌊🦀🦞🦐🦑🐡🦈🐋🦫🦘🦙🐐🐑🐓🦃🐕🐈🐹🐭🐻🥥🍍🥭🫐🍈🦬🐗🐺🐱🐶🐷🐸🐤🦆🦅🦇🐜🦗🕷🦂🐍🦎🦐🐡🦀🍏🍅🍆🥑🥦🥒🌶🍠🥐🥯🥞🧇🍔🍟🌭🌮🌯🥗🍝🍜🍣🍤🍙🍘🍥🥮🍡🥟🥠🍰🍮🍯🥛☕🍵🧋🎃🎄🎋🎍🎎🎏🎐🎑🧧🎟🎫🏅🥇🥈🥉🏆⚾🥎🏐🏈🏉🎱🪃🛼🛹🛷⛸🥌🎿🛶🚤🛥🚢✈🚂🚃🚌🚎🚑🚒🚓🚕🚗🚙🛻🚚🚜🏎🛵🚨").map(c=>c.replace(/\uFE0F/g,"")).filter((c,i,a)=>c.trim()&&a.indexOf(c)===i).map(EMO);
const RARE=SEG("🧚🐉🧜🧞🎆🌠🧝🎁🪅🛸🧙🦸🪩🌌🎢🌋🗻🏝🎇🗽🦹🧛🤴👸🎅🤖👽👻🗼🏯🛕⛲🎉🎊💫🔭").map(c=>c.replace(/\uFE0F/g,"")).filter(c=>c.trim()).map(EMO);
// golden eggs: one for every finished world, a golden animal
const LEGEND=[["🦄","unicorn"],["🐉","dragon"],["🦋","butterfly"],["🐬","dolphin"],["🦁","lion"],["🐼","panda"],["🐰","bunny"],["🦊","fox"],["🐧","penguin"],["🦒","giraffe"],["🐢","turtle"],["🐙","octopus"],["🦜","parrot"],["🐳","whale"]];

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
const BADGE={R:"#3fa9f5",B:"#b28dff",N:"#ff9f1c",Q:"#ff6fa5",K:"#ffd23f"};
const TREAT=o=>o?`<svg viewBox="0 0 100 100" overflow="visible"><g transform="translate(-6 -6) scale(.8)">${treatIn(look.treat)}</g><circle cx="70" cy="70" r="29" fill="${BADGE[o]}" stroke="${INK}" stroke-width="4"/>${piece(o,{}).replace('<svg viewBox','<svg x="45" y="40" width="50" height="57" viewBox')}</svg>`:`<svg viewBox="0 0 100 100">${treatIn(look.treat)}</svg>`;
const STAR=TREAT();
const HATLIST=[["none",0],["bow",0],["party",4],["flower",10],["cap",18],["beanie",24],["bunny",30],["headphones",38],["crown",46],["cowboy",56],["chef",66],["tophat",78],["pirate",90],["wizard",110],["halo",140]];
const GLASSLIST=[["none",0],["round",8],["heart",20],["sun",35],["star",60]];
const NECKLIST=[["none",0],["bowtie",6],["pearls",16],["scarf",28],["lei",45],["medal",70]];
const COLLIST=[["#ffffff",0],["#ffd6e7",6],["#d4efff",14],["#d9f7c8",22],["#fff3a6",32],["#e6dcff",45],["#ffd9b3",60],["#c8fff4",85],["#ff9aa2",95],["#9ad0ff",105],["#a6e3a1",120],["#ffcf70",135],["#c3a6ff",150],["#8ee6d0",170],["#ffe066",190],["#ff8fd0",220]];
const PATLIST=[["none",0],["dots",15],["stripes",32],["hearts",50],["checks",75],["stars",100]];
const TREATLIST=[["star",0],["donut",0],["strawberry",5],["cookie",12],["cupcake",20],["apple",28],["candy",36],["balloon",44],["butterfly",55],["icecream",65],["cherry",80],["carrot",95],["present",115],["gem",140]];

const BIGSTAR=on=>`<svg viewBox="0 0 100 100"><path d="M50 6l13 28 30 3-23 20 7 30-27-16-27 16 7-30L7 37l30-3z" fill="${on?'#ffd23f':'#e6ecef'}" stroke="${on?'#e09b00':'#c3ccd1'}" stroke-width="5" stroke-linejoin="round"/></svg>`;

// ---- progress ----
let prog={};
try{const s=JSON.parse(localStorage.getItem("lcg")||"null");if(s)prog=s}catch(e){}
WORLDS.forEach(w=>{if(!Array.isArray(prog[w.id]))prog[w.id]=[]});
const save=()=>{try{localStorage.setItem("lcg",JSON.stringify(prog))}catch(e){}};
const OFF={};let tot=0;WORLDS.forEach(w=>{OFF[w.id]=tot;tot+=w.levels.length});
const stickFor=(w,i)=>STICK[(OFF[w]+i)%STICK.length];
const owned=()=>{const o=new Set();WORLDS.forEach(w=>prog[w.id].forEach((v,i)=>{if(v)o.add((OFF[w.id]+i)%STICK.length)}));return o};
const totalStars=()=>WORLDS.reduce((a,w)=>a+prog[w.id].reduce((x,y)=>x+(y||0),0),0);
const firstOpen=w=>{const W=WORLDS.find(x=>x.id===w);for(let i=0;i<W.levels.length;i++)if(!prog[w][i])return i;return W.levels.length};
let eggsSeen=0;try{eggsSeen=+(localStorage.getItem("lcg_eggs")||0)}catch(e){}
const eggsEarned=()=>Math.min(RARE.length,Math.floor(owned().size/5));
let goldSeen=[];try{goldSeen=JSON.parse(localStorage.getItem("lcg_gold")||"[]")}catch(e){}
const saveGold=()=>{try{localStorage.setItem("lcg_gold",JSON.stringify(goldSeen))}catch(e){}};
const worldDone=w=>w.levels.every((_,i)=>prog[w.id][i]);
const goldOf=w=>LEGEND[WORLDS.indexOf(w)%LEGEND.length];

// ---- sound ----
let ac=null;
function tone(f,d,t,type){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+(t||0);o.type=type||"sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.25,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d+.05)}catch(e){}}
const sStep=()=>tone(520,.12,0,"triangle"),sGet=()=>{tone(784,.15);tone(1046,.2,.08)},sPick=()=>tone(660,.08,0,"sine"),
 sWin=()=>[523,659,784,1046,1318].forEach((f,i)=>tone(f,.3,i*.11,"triangle")),sNo=()=>tone(180,.18,0,"square"),sLose=()=>[392,330,262].forEach((f,i)=>tone(f,.3,i*.16,"triangle")),
 sCrack=()=>tone(300+Math.random()*200,.1,0,"square");

// ---- navigation ----
let W=WORLDS[0],G=null;
function show(v){document.querySelectorAll(".view").forEach(e=>e.classList.toggle("on",e.id===v));if(v==="home")renderHome();if(v==="book")renderBook();if(v==="wardrobe")renderWardrobe()}
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>show(b.dataset.go));
$("openBook").onclick=()=>show("book");
$("openWard").onclick=()=>show("wardrobe");
$("backLv").onclick=()=>{renderLevels();show("levels")};

let TAB="first";try{TAB=localStorage.getItem("lcg_tab")||"first"}catch(e){}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{TAB=b.dataset.tab;try{localStorage.setItem("lcg_tab",TAB)}catch(e){}sPick();renderHome()});
function renderHome(){
 document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("on",b.dataset.tab===TAB));
 $("tabNote").textContent=TAB==="next"?"Watch out! The dark pieces stand still, but they catch any piece of yours they can reach, unless a friend protects it.":"";
 $("worlds").innerHTML=(TAB==="next"?NORDER:ORDER).map(id=>WORLDS.find(w=>w.id===id)).map(w=>{const s=prog[w.id].reduce((a,b)=>a+(b||0),0),done=firstOpen(w.id)>=w.levels.length&&prog[w.id].filter(Boolean).length>=w.levels.length;
  return `<button class="world${done?" done":""}${s||w.id==="R"||w.id==="B"||w.id==="NS"?"":" new"}" data-w="${w.id}">${done?'<span class="cup">🏆</span>':""}<span class="ic${w.ic.length>1||w.eic?" two":""}">${[...w.ic].map(mine).join("")}${w.eic?piece(w.eic,{evil:1}):""}</span>${w.name}<small>⭐ ${s} / ${w.levels.length*3}</small></button>`}).join("");
 $("worlds").querySelectorAll(".world").forEach(b=>b.onclick=()=>{W=WORLDS.find(w=>w.id===b.dataset.w);renderLevels();show("levels")});
 $("modeRace").querySelector(".ic").innerHTML=piece("P",{})+PAWN;
 $("modeMon").querySelector(".ic").innerHTML=piece("P",{hat:look.hat,col:look.col})+piece("R",{evil:1});
 $("stickCount").textContent="("+(owned().size+eggsEarned()+goldSeen.length)+")";
}
function renderLevels(){
 $("lvTitle").textContent=W.name;
 const done=prog[W.id],fo=firstOpen(W.id),N=W.levels.length,GAP=96,H=(N+1)*GAP+90;
 const pos=i=>({x:50+Math.sin(i*.95)*30,y:H-60-i*GAP});
 const pts=[];for(let i=0;i<=N;i++){const p=pos(i);pts.push(p.x+","+p.y)}
 const allDone=done.filter(Boolean).length>=N;
 let h=`<div class="map" style="height:${H}px"><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none"><polyline points="${pts.join(" ")}" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="2 16" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity=".9"/></svg>`;
 W.levels.forEach((s,i)=>{const p=pos(i),st=done[i]||0,lock=i>fo+1,nx=i===fo,pw=!W.nl&&(s.split("|")[3]||"").trim();
  h+=`<button class="node${lock?" lock":""}${nx?" next":""}${pw?" pawnlv":""}" data-i="${i}" style="left:${p.x}%;top:${p.y}px" ${lock?"disabled":""}>${lock?"🔒":i+1}<span class="st">${"★".repeat(st)}</span></button>`});
 const tp=pos(N);h+=`<div class="node trophy${allDone?"":" dim"}" style="left:${tp.x}%;top:${tp.y}px">🏆</div>`;
 const me=pos(Math.min(fo,N-1));h+=`<div class="me-on-map" style="left:${me.x}%;top:${me.y}px">${[...W.ic].slice(0,1).map(mine).join("")}</div></div>`;
 $("lvGrid").innerHTML=h;
 $("lvGrid").querySelectorAll(".node[data-i]:not(.lock)").forEach(b=>b.onclick=()=>start(+b.dataset.i));
 requestAnimationFrame(()=>{const g=$("lvGrid");g.scrollTop=me.y-g.clientHeight/2});
}
function renderBook(){const o=owned(),e=eggsEarned();
 $("bookGrid").innerHTML=[...o].sort((a,b)=>a-b).map(i=>`<div class="stk">${STICK[i]}</div>`).join("")+`<div class="stk no">?</div>`.repeat(Math.max(0,Math.min(STICK.length,tot)-o.size))
  +`<p class="bookh">🌟 Golden stickers <small style="font-size:14px">(finish a whole world)</small></p>`+WORLDS.map(w=>goldSeen.includes(w.id)?`<div class="stk goldst"><span class="ge">${goldOf(w)[0]}</span></div>`:`<div class="stk no goldegg">🥚</div>`).join("")+`<p class="bookh">🥚 Rare stickers</p>`+RARE.map((x,i)=>i<e?`<div class="stk rare">${x}</div>`:`<div class="stk no">🥚</div>`).join("");
 $("bookGrid").querySelectorAll(".stk:not(.no)").forEach(s=>s.onclick=()=>zoom(s.textContent,s.classList.contains("rare")?"rare":s.classList.contains("goldst")?"gold":""))}
function zoom(e,rare){const z=$("zoom");$("zoomBig").textContent=e;$("zoomBig").classList.toggle("rare",rare==="rare");$("zoomBig").classList.toggle("gold",rare==="gold");z.classList.remove("on");z.offsetWidth;z.classList.add("on");sGet()}
$("zoom").onclick=()=>$("zoom").classList.remove("on");

// ---- dress up ----
const SECTIONS=[["Hats","hat",HATLIST],["Glasses","glass",GLASSLIST],["Neck","neck",NECKLIST],["Colours","col",COLLIST],["Patterns","pat",PATLIST],["What to collect","treat",TREATLIST]];
function renderWardrobe(){const ts=totalStars();
 $("hero").innerHTML=mine("R")+`<span style="position:absolute;right:-6px;bottom:6px;width:38%;aspect-ratio:1">${STAR}</span>`;$("hero").style.position="relative";
 $("wardTitle").textContent="⭐ "+ts+" stars collected";
 $("shelf").innerHTML=SECTIONS.map(([title,key,list])=>`<h3>${title}</h3><div class="items">`+list.map(([v,need])=>{const lock=ts<need,on=look[key]===v;
  const pv=key==="col"?`<span class="swatch" style="background:${v}"></span>`:key==="treat"?`<svg viewBox="0 0 100 100">${treatIn(v)}</svg>`:(v==="none"?'<span style="font-size:30px">🚫</span>':piece(key==="glass"||key==="neck"?"P":"R",Object.assign({},look,{[key]:v})));
  return `<button class="item${on?" on":""}${lock?" lock":""}" data-k="${key}" data-v="${v}" ${lock?"disabled":""}>${pv}${lock?`<span class="need">⭐${need}</span>`:""}</button>`}).join("")+`</div>`).join("");
 $("shelf").querySelectorAll(".item:not(.lock)").forEach(b=>b.onclick=()=>{look[b.dataset.k]=b.dataset.v;saveLook();sPick();const st=$("shelf").scrollTop;renderWardrobe();$("shelf").scrollTop=st});
}

// ---- puzzle play ----
function place(el,i,n,instant){const c=i%n,r=(i/n)|0,sz=100/n;if(instant)el.style.transition="none";el.style.width=el.style.height=sz+"%";el.style.left=c*sz+"%";el.style.top=(n-1-r)*sz+"%";if(instant){el.offsetHeight;el.style.transition=""}}
function cells(b,n,onTap){let h="";for(let y=0;y<n;y++)for(let c=0;c<n;c++){const r=n-1-y;h+=`<div class="cell${(r+c)%2?"":" d"}" data-i="${r*n+c}"></div>`}b.style.gridTemplateColumns=`repeat(${n},1fr)`;return h}
function start(i){
 $("peekBtn").style.display=W.nl?"":"none";if(W.nl){nlStart(i);return}
 const lv=parse(W.levels[i],W.id[0]);let uid=0;
 G={i,lv,n:lv.n,types:lv.types,ps:lv.start.slice(),sel:lv.start.length===1?0:-1,
  stars:lv.stars.map(x=>({id:"s"+uid++,x,o:lv.own[x]})),pawns:lv.pawns.map(x=>({id:"p"+uid++,x})),
  moves:0,hist:[],busy:false,par:solve(lv),speed:lv.speed,hinted:false,hint:null};
 buildBoard();show("play");draw(true);
}
function buildBoard(){
 const b=$("board"),n=G.n;let h=cells(b,n);
 if(G.pawns.length)h+=`<div class="goal" style="height:${100/n}%"></div>`;
 b.innerHTML=h+G.types.map((t,k)=>`<div class="tok me" id="m${k}">${mine(t)}</div>`).join("")+G.stars.map(s=>`<div class="tok star${s.o?" tag":""}" id="${s.id}">${TREAT(s.o)}</div>`).join("")+G.pawns.map(p=>`<div class="tok pawn" id="${p.id}">${PAWN}</div>`).join("");
 b.querySelectorAll(".cell").forEach(c=>c.onclick=()=>tap(+c.dataset.i));
}
const occ=()=>G.stars.map(s=>s.x).concat(G.pawns.map(p=>p.x));
const legalFor=k=>legal(G.types[k],G.n,G.ps[k],occ(),G.ps.filter((_,j)=>j!==k).concat(G.stars.filter(s=>s.o&&s.o!==G.types[k]).map(s=>s.x)));
function draw(instant){
 G.ps.forEach((p,k)=>{const el=$("m"+k);place(el,p,G.n,instant);el.classList.toggle("sel",G.sel===k&&G.ps.length>1);el.classList.toggle("pick",G.sel<0)});
 G.stars.forEach(s=>place($(s.id),s.x,G.n,instant));G.pawns.forEach(p=>place($(p.id),p.x,G.n,instant));
 const o=occ(),L=G.sel>=0?legalFor(G.sel):[];
 $("board").querySelectorAll(".cell").forEach(c=>{const i=+c.dataset.i;c.classList.toggle("can",L.includes(i));c.classList.toggle("hit",o.includes(i));c.classList.toggle("hint",!!G.hint&&G.hint[1]===i)});
 $("plLv").textContent=W.name+" "+(G.i+1);
 $("plLeft").textContent=" · "+(G.pawns.length?"♟":TREATS[look.treat])+" "+(G.stars.length+G.pawns.length);
 $("undo").style.visibility=G.hist.length?"visible":"hidden";
}
function wobble(k){const m=$("m"+k);m.classList.remove("wob");m.offsetWidth;m.classList.add("wob");sNo()}
$("hintBtn").onclick=()=>{if(!G||G.busy)return;if(G.nl){nlHint();return}
 const bm=bestMove(G.lv,{ps:G.ps.slice(),stars:G.stars.map(s=>s.x),pawns:G.pawns.map(p=>p.x),d:G.moves});
 if(!bm){$("undo").animate([{transform:"scale(1)"},{transform:"scale(1.3)"},{transform:"scale(1)"}],{duration:500,iterations:2});sNo();return}
 G.hinted=true;G.hint=bm;G.sel=bm[0];sPick();draw()};
function tap(i){
 if(!G||G.busy)return;
 const mineIx=G.ps.indexOf(i);
 if(mineIx>=0){if(G.ps.length>1){G.sel=mineIx;sPick();draw()}return}
 let k=G.sel;
 if(k<0){const can=G.ps.map((_,j)=>j).filter(j=>legalFor(j).includes(i));if(can.length===1)k=can[0];else{G.ps.forEach((_,j)=>wobble(j));return}}
 if(!legalFor(k).includes(i)){wobble(k);return}
 G.sel=k;G.hint=null;
 G.hist.push(JSON.stringify({ps:G.ps,stars:G.stars,pawns:G.pawns,moves:G.moves,sel:G.sel}));
 G.busy=true;G.moves++;
 const r=step(G.n,{ps:G.ps,stars:G.stars.map(s=>s.x),pawns:G.pawns.map(p=>p.x)},k,i,G.moves,G.speed);
 G.ps[k]=i;
 const hitS=G.stars.find(s=>s.x===i),hitP=G.pawns.find(p=>p.x===i);
 draw();sStep();
 setTimeout(()=>{
  [hitS,hitP].forEach(h=>{if(h){$(h.id).classList.add("gone");sGet()}});
  G.stars=G.stars.filter(s=>s!==hitS);G.pawns=G.pawns.filter(p=>p!==hitP);
  if(r.won){draw();setTimeout(win,450);return}
  if(G.pawns.length&&r.moved.length){setTimeout(()=>{r.moved.forEach(([a,b])=>{const p=G.pawns.find(q=>q.x===a&&!q.m);if(p){p.x=b;p.m=1}});G.pawns.forEach(p=>delete p.m);draw();
    if(r.lost)setTimeout(lose,450);else G.busy=false},hitS||hitP?320:180)}
  else{draw();G.busy=false}
 },280);
}
$("undo").onclick=()=>{if(!G||G.busy||!G.hist.length)return;if(G.nl){nlUndo();return}const s=JSON.parse(G.hist.pop());Object.assign(G,s);G.hint=null;buildBoard();draw(true)};

function confetti(){const cs=["#ff5a4e","#ffd23f","#7cc95a","#8fd3ff","#ff9aa2","#b28dff"];for(let k=0;k<60;k++){const d=document.createElement("div");d.className="conf";d.style.left=Math.random()*100+"vw";d.style.background=cs[k%cs.length];d.style.animationDuration=(1.6+Math.random()*1.6)+"s";d.style.animationDelay=Math.random()*.5+"s";document.body.appendChild(d);setTimeout(()=>d.remove(),4000)}}
function guard(ids,ms){ids.forEach(id=>$(id).disabled=true);setTimeout(()=>ids.forEach(id=>$(id).disabled=false),ms)}
function win(){
 const stars=G.hinted?2:(G.par>0&&G.moves<=G.par?3:2);
 const had=prog[W.id][G.i]||0;prog[W.id][G.i]=Math.max(had,stars);save();
 $("winStars").innerHTML=[1,2,3].map(k=>BIGSTAR(k<=stars)).join("");
 $("prize").textContent=stickFor(W.id,G.i);
 $("winMsg").textContent=had?"Well done!":"New sticker!";
 $("next").textContent=G.i>=W.levels.length-1?"Home 🏠":"Next ▶";
 $("win").classList.add("on");confetti();sWin();guard(["next","again"],900);
}
function lose(msg){$("loseMsg").textContent=msg||"A pawn got home! Try again?";$("loseBack").style.display=G&&G.hist.length?"":"none";$("lose").classList.add("on");sLose();guard(["retry"],700)}
// mystery egg: one for every 5 stickers
function maybeEgg(then){
 if(eggsEarned()<=eggsSeen){const gw=WORLDS.find(w=>worldDone(w)&&!goldSeen.includes(w.id));if(gw)goldEgg(gw,then);else then();return}
 const idx=eggsSeen;let hits=0;
 $("egg").innerHTML=`<svg viewBox="0 0 100 110" width="100%" height="100%"><path d="M50 4C26 4 10 44 10 68c0 22 18 38 40 38s40-16 40-38C90 44 74 4 50 4z" fill="#fff7d1" stroke="#c99a00" stroke-width="4"/><g fill="#ffb3d1"><circle cx="34" cy="50" r="7"/><circle cx="62" cy="36" r="6"/><circle cx="66" cy="74" r="8"/><circle cx="38" cy="86" r="5"/></g><path id="crk" d="" fill="none" stroke="#7a5200" stroke-width="3" stroke-linejoin="round"/></svg>`;
 $("egg").style.display="";$("rarePrize").style.display="none";$("eggDone").style.display="none";$("eggMsg").textContent="A mystery egg! Tap it!";
 const cracks=["M30 60l8 6 6-8 8 7","M30 60l8 6 6-8 8 7 7-8 9 6","M18 62l12-2 8 6 6-8 8 7 7-8 9 6 12-2"];
 $("egg").onclick=()=>{if(hits>=3)return;hits++;sCrack();const e=$("egg");e.classList.remove("hit");e.offsetWidth;e.classList.add("hit");
  e.querySelector("#crk").setAttribute("d",cracks[hits-1]);
  if(hits===3)setTimeout(()=>{e.style.display="none";$("rarePrize").textContent=RARE[idx];$("rarePrize").style.display="block";$("eggMsg").textContent="A rare sticker!";
   $("eggDone").style.display="";guard(["eggDone"],900);eggsSeen=idx+1;try{localStorage.setItem("lcg_eggs",eggsSeen)}catch(x){}confetti();sWin()},300)};
 $("eggDone").onclick=()=>{$("eggOv").classList.remove("on","goldov");$("rarePrize").classList.remove("gold");maybeEgg(then)};
 $("eggOv").classList.add("on");
}
function goldEgg(w,then){let hits=0;const [emo,nm]=goldOf(w);
 $("egg").innerHTML=`<svg viewBox="0 0 100 110" width="100%" height="100%"><defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3a6"/><stop offset=".5" stop-color="#ffd23f"/><stop offset="1" stop-color="#e09b00"/></linearGradient></defs><path d="M50 4C26 4 10 44 10 68c0 22 18 38 40 38s40-16 40-38C90 44 74 4 50 4z" fill="url(#gg)" stroke="#b07800" stroke-width="4"/><g fill="#fff" opacity=".9"><path d="M32 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M66 62l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"/><path d="M44 78l1.3 3 3 1.3-3 1.3-1.3 3-1.3-3-3-1.3 3-1.3z"/></g><path id="crk" d="" fill="none" stroke="#7a4a00" stroke-width="3" stroke-linejoin="round"/></svg>`;
 $("egg").style.display="";$("rarePrize").style.display="none";$("eggDone").style.display="none";$("eggMsg").textContent="A GOLDEN egg for finishing "+w.name+"! Tap it 5 times!";$("eggOv").classList.add("goldov");
 const cracks=["M40 30l6 5","M40 30l6 5 5-6 6 6","M30 50l10-20 6 5 5-6 6 6","M30 50l10-20 6 5 5-6 6 6 8-4","M16 60l14-10 10-20 6 5 5-6 6 6 8-4 12 6"];
 $("egg").onclick=()=>{if(hits>=5)return;hits++;sCrack();const e=$("egg");e.classList.remove("hit");e.offsetWidth;e.classList.add("hit");e.querySelector("#crk").setAttribute("d",cracks[hits-1]);
  if(hits===5)setTimeout(()=>{e.style.display="none";const p=$("rarePrize");p.textContent=emo;p.classList.add("gold");p.style.display="block";$("eggMsg").textContent="A golden "+nm+"!";
   $("eggDone").style.display="";guard(["eggDone"],1200);goldSeen.push(w.id);saveGold();confetti();setTimeout(confetti,600);sWin();setTimeout(sWin,700)},300)};
 $("eggDone").onclick=()=>{$("eggOv").classList.remove("on","goldov");$("rarePrize").classList.remove("gold");maybeEgg(then)};
 $("eggOv").classList.add("on")}
$("next").onclick=()=>{$("win").classList.remove("on");maybeEgg(()=>{if(G.i>=W.levels.length-1){show("home");return}const f=firstOpen(W.id);start(G.i+1<=f+1?G.i+1:f)})};
$("again").onclick=()=>{$("win").classList.remove("on");maybeEgg(()=>start(G.i))};
$("retry").onclick=()=>{$("lose").classList.remove("on");start(G.i)};
$("loseBack").onclick=()=>{$("lose").classList.remove("on");G.busy=false;if(G.nl)nlUndo();else{const s=JSON.parse(G.hist.pop());Object.assign(G,s);G.hint=null;buildBoard();draw(true)}};
// ---- next level: enemy guards ----
const NAME={R:"rook",B:"bishop",Q:"queen",N:"knight",K:"king",P:"pawn"};
const nst=()=>({ps:G.ps,tr:G.tr.map(t=>t.x),ep:G.en.map(e=>e.x)});
function nlStart(i){const lv=nlParse(W.levels[i]);let uid=0;
 G={nl:true,i,lv,n:lv.n,types:lv.types,ps:lv.start.slice(),sel:lv.types.length===1?0:-1,tr:lv.treats.map(x=>({id:"t"+uid++,x})),en:lv.epos.map((x,j)=>({id:"e"+j,x,t:lv.etypes[j]})),
  moves:0,hist:[],busy:false,par:nlSolve(lv).par,hinted:false,hint:null,peek:false};
 nlBuild();show("play");nlDraw(true)}
function nlBuild(){const b=$("board"),n=G.n;let h=cells(b,n);
 b.innerHTML=h+G.types.map((t,k)=>`<div class="tok me" id="m${k}">${mine(t)}</div>`).join("")+G.tr.map(s=>`<div class="tok star" id="${s.id}">${STAR}</div>`).join("")+G.en.map(e=>`<div class="tok enemy" id="${e.id}"${e.x<0?' style="display:none"':""}>${piece(e.t,{evil:1})}</div>`).join("");
 b.querySelectorAll(".cell").forEach(c=>c.onclick=()=>nlTap(+c.dataset.i))}
const nlOcc=()=>G.tr.map(t=>t.x).concat(G.en.filter(e=>e.x>=0).map(e=>e.x));
const nlLegal=k=>legal(G.types[k],G.n,G.ps[k],nlOcc(),G.ps.filter((_,j)=>j!==k));
function nlDraw(instant){
 G.ps.forEach((p,k)=>{const el=$("m"+k);el.style.display="";place(el,p,G.n,instant);el.classList.toggle("sel",G.sel===k&&G.ps.length>1);el.classList.toggle("pick",G.sel<0)});
 G.tr.forEach(s=>place($(s.id),s.x,G.n,instant));G.en.forEach(e=>{if(e.x>=0)place($(e.id),e.x,G.n,instant)});
 const L=G.sel>=0?nlLegal(G.sel):[],occ=nlOcc(),dg=(G.lv.show||G.peek)?nlDanger(G.lv,nst()):{};
 $("board").querySelectorAll(".cell").forEach(c=>{const i=+c.dataset.i;c.classList.toggle("can",L.includes(i));c.classList.toggle("hit",occ.includes(i));c.classList.toggle("hint",!!G.hint&&G.hint[1]===i);c.classList.toggle("danger",dg[i]!=null)});
 $("plLv").textContent="Level "+(G.i+1);
 const need=G.tr.length+(G.lv.cap?G.en.filter(e=>e.x>=0).length:0);$("plLeft").textContent=" · "+(G.lv.cap&&!G.tr.length?"♟":TREATS[look.treat])+" "+need;
 $("undo").style.visibility=G.hist.length?"visible":"hidden";$("peekBtn").style.display=G.lv.show?"none":""}
function nlTap(i){if(!G||G.busy)return;
 const mi=G.ps.indexOf(i);if(mi>=0){if(G.ps.length>1){G.sel=mi;sPick();nlDraw()}return}
 let k=G.sel;if(k<0){const can=G.ps.map((_,j)=>j).filter(j=>nlLegal(j).includes(i));if(can.length===1)k=can[0];else{G.ps.forEach((_,j)=>wobble(j));return}}
 if(!nlLegal(k).includes(i)){wobble(k);return}
 G.sel=k;G.hint=null;G.hist.push(JSON.stringify({ps:G.ps,tr:G.tr,en:G.en,moves:G.moves,sel:G.sel}));G.busy=true;G.moves++;
 const r=nlStep(G.lv,nst(),k,i);G.ps[k]=i;
 const hitT=G.tr.find(t=>t.x===i),hitE=G.en.find(e=>e.x===i);nlDraw();sStep();
 setTimeout(()=>{if(hitT){$(hitT.id).classList.add("gone");G.tr=G.tr.filter(t=>t!==hitT);sGet()}if(hitE){$(hitE.id).classList.add("gone");hitE.x=-1;sGet()}
  nlDraw();
  if(r.won){setTimeout(win,450);return}
  if(r.lost){const e=G.en[r.threat.e],vic=G.ps[r.threat.k],who=G.types[r.threat.k];setTimeout(()=>{const el=$(e.id);el.style.zIndex=3;place(el,vic,G.n);setTimeout(()=>{$("m"+r.threat.k).classList.add("gone");sNo();
   setTimeout(()=>lose("Oops! The "+NAME[e.t]+" could catch your "+NAME[who]+"."),500)},300)},250);return}
  G.busy=false},280)}
function nlUndo(){if(!G.hist.length)return;const s=JSON.parse(G.hist.pop());Object.assign(G,s);G.hint=null;G.busy=false;nlBuild();nlDraw(true)}
function nlHint(){const f=nlSolve(G.lv,{ps:G.ps.slice(),tr:G.tr.map(t=>t.x),ep:G.en.map(e=>e.x)}).first;
 if(!f){$("undo").animate([{transform:"scale(1)"},{transform:"scale(1.3)"},{transform:"scale(1)"}],{duration:500,iterations:2});sNo();return}
 G.hinted=true;G.hint=f;G.sel=f[0];sPick();nlDraw()}
$("peekBtn").onclick=()=>{if(!G||!G.nl)return;G.peek=true;sPick();nlDraw();clearTimeout(G.pt);G.pt=setTimeout(()=>{G.peek=false;if(G.nl)nlDraw()},2500)};
window.addEventListener("resize",()=>{if(G&&$("play").classList.contains("on"))(G.nl?nlDraw:draw)(true);if(D&&$("duel").classList.contains("on"))drawDuel(true)});

// ---- play modes: pawn race & little monsters ----
let D=null,setup={race:{n:6,bot:false},mon:{lvl:0,side:"pawns"}};
const MONP=[{t:"R",name:"Rook",sub:"Sleepy pawns · Easy",ic:"🙂",lazy:.55},{t:"R",name:"Rook",sub:"Clever pawns · Medium",ic:"🤔",lazy:.1},{t:"Q",name:"Queen",sub:"Clever pawns · Easy",ic:"😎",lazy:.1}];
const MON=[{t:"R",name:"Sleepy rook",sub:"Easy",ic:"😴",lazy:.5},{t:"R",name:"Rook",sub:"Medium",ic:"🙂",lazy:.1},{t:"Q",name:"Queen",sub:"Hard",ic:"😈",lazy:0}];
$("modeRace").onclick=()=>openSetup("race");$("modeMon").onclick=()=>openSetup("mon");
function openSetup(m){
 const S=setup[m];$("setTitle").textContent=m==="race"?"Pawn race":"Little monsters";
 if(m==="race"){
  $("setBody").innerHTML=`<p class="setlabel">Who plays?</p>
   <button class="opt${S.bot?"":" on"}" data-bot="0"><span class="ic">👨‍👧</span><span>Two players<small>Take turns on one phone</small></span></button>
   <button class="opt${S.bot?" on":""}" data-bot="1"><span class="ic">📱</span><span>Against the phone<small>You are white, the phone is black</small></span></button>
   <p class="setlabel">How many pawns each?</p><div class="sizes">${[4,5,6,8].map(n=>`<button class="size${S.n===n?" on":""}" data-n="${n}">${n}</button>`).join("")}</div>
   <p style="color:#fff;text-shadow:0 1px 0 #3b8f3a;text-align:center;margin:4px 16px;flex:none">Get one pawn to the other side to win! Pawns walk straight, catch diagonally, may jump 2 squares on their first move, and can catch en passant.</p>`;
  $("setBody").querySelectorAll("[data-bot]").forEach(b=>b.onclick=()=>{S.bot=b.dataset.bot==="1";openSetup(m)});
  $("setBody").querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{S.n=+b.dataset.n;openSetup(m)});
 }else{
  const sides=[["pawns","♟","I am the pawns","The phone is the monster"],["monster","👾","I am the monster","The phone plays the pawns"],["two","👨‍👧","Two players","One plays pawns, one the monster"]];
  const list=S.side==="monster"?MONP:MON;
  $("setBody").innerHTML=`<p class="setlabel">Who plays?</p>`+sides.map(([k,ic,nm,sub])=>`<button class="opt${S.side===k?" on":""}" data-side="${k}"><span class="ic">${ic}</span><span>${nm}<small>${sub}</small></span></button>`).join("")
   +`<p class="setlabel">Which monster?</p>`+list.map((x,i)=>`<button class="opt${S.lvl===i?" on":""}" data-l="${i}"><span class="ic">${piece(x.t,{evil:1})}</span><span>${S.side==="two"?x.name:x.ic+" "+x.name}<small>${S.side==="two"?(x.t==="Q"?"Strong monster":"Normal monster"):x.sub}</small></span></button>`).join("")
   +`<p style="color:#fff;text-shadow:0 1px 0 #3b8f3a;text-align:center;margin:4px 16px;flex:none">${S.side==="monster"?"You are the monster! Catch all the pawns before one gets to the top.":S.side==="two"?"Pawns win by reaching the top or catching the monster. The monster wins by catching all pawns.":"You are the pawns! Get one pawn to the top, or catch the monster, to win."}</p>`;
  $("setBody").querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{S.lvl=+b.dataset.l;openSetup(m)});
  $("setBody").querySelectorAll("[data-side]").forEach(b=>b.onclick=()=>{S.side=b.dataset.side;openSetup(m)});
 }
 $("setGo").onclick=()=>startDuel(m);show("setup");
}
function startDuel(m){
 const S=setup[m];
 if(m==="race"){const C=S.n,R=8;D={m,C,R,n:C,bot:S.bot,w:[],b:[],ep:-1,turn:"w",sel:-1,hist:[],busy:false};
  for(let c=0;c<C;c++){D.w.push(1*C+c);D.b.push((R-2)*C+c)}}
 else{const n=6,mo=(S.side==="monster"?MONP:MON)[S.lvl];D={m,C:n,R:n,n,mon:mo,side:S.side,w:[],ep:-1,e:(n-1)*n+Math.floor(Math.random()*n),turn:"w",sel:-1,hist:[],busy:false};for(let c=0;c<n;c++)D.w.push(n+c)}
 buildDuel();show("duel");drawDuel(true);
 if(D.m==="mon"&&D.side==="monster"){D.busy=true;drawDuel();setTimeout(pawnAI,800)}
}
function placeRC(el,i,instant){const C=D.C,R=D.R,c=i%C,r=(i/C)|0;if(instant)el.style.transition="none";el.style.width=100/C+"%";el.style.height=100/R+"%";el.style.left=c*100/C+"%";el.style.top=(R-1-r)*100/R+"%";if(instant){el.offsetHeight;el.style.transition=""}}
function buildDuel(){const b=$("dboard"),C=D.C,R=D.R;let h="";
 for(let y=0;y<R;y++)for(let c=0;c<C;c++){const r=R-1-y;h+=`<div class="cell${(r+c)%2?"":" d"}" data-i="${r*C+c}"></div>`}
 b.style.gridTemplateColumns=`repeat(${C},1fr)`;b.style.aspectRatio=C+"/"+R;
 b.style.width=`min(98vw, calc((100dvh - 100px - env(safe-area-inset-top) - env(safe-area-inset-bottom)) * ${C/R}))`;
 h+=`<div class="goal top" style="height:${100/R}%"></div>`;
 if(D.m==="race")h+=`<div class="goal" style="height:${100/R}%"></div>`;
 h+=D.w.map((_,k)=>`<div class="tok wp" id="w${k}">${piece("P",D.m==="mon"&&D.side!=="monster"?look:{})}</div>`).join("");
 if(D.m==="race")h+=D.b.map((_,k)=>`<div class="tok bp" id="b${k}">${PAWN}</div>`).join("");else h+=`<div class="tok" id="en">${piece(D.mon.t,{evil:1})}</div>`;
 b.innerHTML=h;b.querySelectorAll(".cell").forEach(c=>c.onclick=()=>duelTap(+c.dataset.i));}
const alive=a=>a.map((x,k)=>[x,k]).filter(([x])=>x>=0);
// pawn moves: 1 step, 2 steps from the start row (race), diagonal capture, en passant (race)
function pawnMoves(color,x){const C=D.C,R=D.R,c=x%C,r=(x/C)|0,dir=color==="w"?1:-1,nr=r+dir,out=[];if(nr<0||nr>=R)return out;
 const own=color==="w"?D.w:(D.b||[]),opp=color==="w"?(D.m==="race"?D.b:[D.e]):D.w,empty=s=>!own.includes(s)&&!opp.includes(s),f=nr*C+c;
 if(empty(f)){out.push(f);const startRow=color==="w"?1:R-2,f2=(r+2*dir)*C+c;if(D.m==="race"&&r===startRow&&r+2*dir>=0&&r+2*dir<R&&empty(f2))out.push(f2)}
 [c-1,c+1].forEach(cc=>{if(cc>=0&&cc<C){const t=nr*C+cc;if(opp.includes(t)||(D.m==="race"&&t===D.ep&&D.epBy!==color))out.push(t)}});return out}
function drawDuel(instant){
 D.w.forEach((x,k)=>{const el=$("w"+k);if(x<0){el.style.display="none";return}el.style.display="";placeRC(el,x,instant);el.classList.toggle("sel2",D.sel===k&&D.turn==="w");el.classList.toggle("pick",D.turn==="w"&&D.sel<0&&!D.busy)});
 if(D.m==="race")D.b.forEach((x,k)=>{const el=$("b"+k);if(x<0){el.style.display="none";return}el.style.display="";placeRC(el,x,instant);el.classList.toggle("sel2",D.sel===k&&D.turn==="b");el.classList.toggle("pick",D.turn==="b"&&!D.bot&&D.sel<0&&!D.busy)});
 else{const el=$("en");placeRC(el,D.e,instant);const my=D.turn==="b"&&D.side!=="pawns"&&!D.busy;el.classList.toggle("sel2",my);el.classList.toggle("pick",false)}
 const monHuman=D.m==="mon"&&D.turn==="b"&&D.side!=="pawns"&&!D.busy;
 const arr=D.turn==="w"?D.w:D.b,L=monHuman?legal(D.mon.t,D.n,D.e,alive(D.w).map(([x])=>x),[]):(D.sel>=0&&arr&&D.turn==="w"||D.m==="race"&&D.sel>=0?pawnMoves(D.turn,arr[D.sel]):[]);
 $("dboard").querySelectorAll(".cell").forEach(c=>{const i=+c.dataset.i;c.classList.toggle("can",L.includes(i));c.classList.toggle("hit",monHuman&&D.w.includes(i))});
 const t=$("turn");t.className="turn"+(D.turn==="b"?" b":"");
 t.innerHTML=D.m==="mon"?(D.turn==="w"?piece("P",D.side!=="monster"?look:{})+({pawns:" Your turn",monster:" Pawns…",two:" Pawns' turn"})[D.side]:piece(D.mon.t,{evil:1})+({pawns:" Monster…",monster:" Your turn",two:" Monster's turn"})[D.side]):(D.turn==="w"?piece("P",{})+(D.bot?" Your turn":" White's turn"):PAWN+(D.bot?" Phone…":" Black's turn"));
 $("duelUndo").style.visibility=D.hist.length&&!D.busy?"visible":"hidden";
}
function duelTap(i){if(!D||D.busy)return;
 if(D.m==="mon"){
  if(D.turn==="b"){if(D.side==="pawns")return;const L=legal(D.mon.t,D.n,D.e,alive(D.w).map(([x])=>x),[]);
   if(!L.includes(i)){sNo();return}D.hist.push(JSON.stringify({w:D.w,e:D.e,turn:D.turn}));applyMonster(i);return}
  if(D.side==="monster")return}
 else if(D.turn==="b"&&D.bot)return;
 const arr=D.turn==="w"?D.w:D.b,k=arr.indexOf(i);
 if(k>=0){D.sel=k;sPick();drawDuel();return}
 if(D.sel<0){const can=alive(arr).filter(([x])=>pawnMoves(D.turn,x).includes(i));if(can.length===1)D.sel=can[0][1];else{sNo();return}}
 if(!pawnMoves(D.turn,arr[D.sel]).includes(i)){sNo();return}
 D.hist.push(JSON.stringify({w:D.w,b:D.b,e:D.e,ep:D.ep,epBy:D.epBy,turn:D.turn}));
 doPawn(D.turn,D.sel,i);
}
function finish(msg,icon,good){D.busy=true;drawDuel();setTimeout(()=>{$("deMsg").textContent=msg;$("deIcon").innerHTML=icon;$("duelEnd").classList.add("on");if(good){confetti();sWin()}else sLose();guard(["deAgain","deHome"],900)},500)}
function doPawn(color,k,to){const C=D.C,R=D.R,arr=color==="w"?D.w:D.b,from=arr[k];
 if(D.m==="race"){const oc=color==="w"?"b":"w",opp=color==="w"?D.b:D.w;
  let j=opp.indexOf(to);
  if(j<0&&to===D.ep&&D.epBy!==color)j=opp.indexOf(to+(color==="w"?-C:C));   // en passant: the pawn that jumped past
  if(j>=0){opp[j]=-1;$(oc+j).classList.add("gone");sGet()}else sStep();
  const jumped=Math.abs(to-from)===2*C;D.ep=jumped?(from+to)/2:-1;D.epBy=jumped?color:null}
 else if(to===D.e){arr[k]=to;D.sel=-1;$("en").classList.add("gone");sGet();
  if(D.side==="monster")finish("A pawn caught you! Try again?","🙈",false);else finish(D.side==="two"?"The pawns caught the monster!":"You caught the monster!","🎉",true);return}
 else sStep();
 arr[k]=to;D.sel=-1;const r=(to/C)|0;
 if(color==="w"&&r===R-1&&D.m==="mon"&&D.side==="monster"){finish("A pawn got home! Try again?","🙈",false);return}
 if(color==="w"&&r===R-1){finish(D.m==="mon"?(D.side==="two"?"A pawn got home! The pawns win!":"A pawn got home! You win!"):(D.bot?"You win!":"White wins!"),D.m==="mon"?"🏆":piece("P",{}),true);return}
 if(color==="b"&&r===0){finish(D.bot?"The phone wins this time!":"Black wins!",PAWN,!D.bot);return}
 nextTurn();
}
function nextTurn(){
 if(D.m==="race"){D.turn=D.turn==="w"?"b":"w";const arr=D.turn==="w"?D.w:D.b;
  if(!alive(arr).length||!alive(arr).some(([x])=>pawnMoves(D.turn,x).length)){const winner=D.turn==="w"?"b":"w";
   finish(winner==="w"?(D.bot?"You win! Black can't move.":"White wins!"):(D.bot?"The phone wins this time!":"Black wins!"),winner==="w"?piece("P",{}):PAWN,winner==="w"||!D.bot);return}
  drawDuel();if(D.turn==="b"&&D.bot){D.busy=true;drawDuel();setTimeout(botRace,650)}}
 else{D.turn="b";if(D.side==="pawns"){D.busy=true;drawDuel();setTimeout(monsterMove,700)}else{D.busy=false;drawDuel()}}
}
function botRace(){const C=D.C,R=D.R,mv=[];
 const wAtt=new Set();alive(D.w).forEach(([x])=>{const c=x%C,r=(x/C)|0;[c-1,c+1].forEach(cc=>{if(cc>=0&&cc<C&&r+1<R)wAtt.add((r+1)*C+cc)})});
 alive(D.b).forEach(([x,k])=>pawnMoves("b",x).forEach(to=>{let s=Math.random()*2;const r=(to/C)|0;if(r===0)s+=100;if(D.w.includes(to)||to===D.ep)s+=8;if(wAtt.has(to))s-=5;s+=(R-1-r)*.6;mv.push([s,k,to])}));
 D.busy=false;if(!mv.length){nextTurn();return}
 mv.sort((a,b)=>b[0]-a[0]);const pick=Math.random()<.25?mv[Math.floor(Math.random()*mv.length)]:mv[0];
 doPawn("b",pick[1],pick[2]);
}
function monsterMove(){const n=D.n,mo=D.mon,pw=alive(D.w).map(([x])=>x);
 const attacked=ex=>{const s=new Set();pw.filter(x=>x!==ex).forEach(x=>{const c=x%n,r=(x/n)|0;[c-1,c+1].forEach(cc=>{if(cc>=0&&cc<n&&r+1<n)s.add((r+1)*n+cc)})});return s};
 const L=legal(mo.t,n,D.e,pw,[]);let to=null;
 const caps=L.filter(x=>pw.includes(x)),safeCaps=caps.filter(x=>!attacked(x).has(x));
 const danger=pw.filter(x=>((x/n)|0)===n-2).sort((a,b)=>b-a);
 if(Math.random()<mo.lazy)to=L[Math.floor(Math.random()*L.length)];
 else if(danger.length&&caps.includes(danger[0]))to=danger[0];
 else if(safeCaps.length)to=safeCaps.sort((a,b)=>b-a)[0];
 else if(danger.length&&L.includes(danger[0]+n)&&!attacked(-1).has(danger[0]+n))to=danger[0]+n;
 else{const safe=L.filter(x=>!attacked(-1).has(x)&&!pw.includes(x));to=(safe.length?safe:L)[Math.floor(Math.random()*(safe.length?safe:L).length)]}
 D.busy=false;
 if(to==null){D.turn="w";drawDuel();return}
 applyMonster(to);
}
function applyMonster(to){const j=D.w.indexOf(to);D.e=to;if(j>=0){D.w[j]=-1;$("w"+j).classList.add("gone");D.side==="pawns"?sNo():sGet()}else sStep();
 if(!alive(D.w).length){if(D.side==="pawns")finish("The monster caught all pawns! Try again?","🙈",false);else finish(D.side==="two"?"The monster caught all pawns!":"You caught all the pawns!","🎉",true);return}
 D.turn="w";
 if(!alive(D.w).some(([x])=>pawnMoves("w",x).length)){D.turn="b";if(D.side==="pawns"){D.busy=true;drawDuel();setTimeout(monsterMove,700)}else drawDuel();return}
 if(D.side==="monster"){D.busy=true;drawDuel();setTimeout(pawnAI,700)}else drawDuel();
}
// the phone plays the pawns: catch the monster, run home, stay protected, avoid the monster
function pawnAI(){const n=D.n,pw=alive(D.w),mo=D.mon,mv=[];D.busy=false;
 const reach=new Set(legal(mo.t,n,D.e,pw.map(([x])=>x),[]));
 pw.forEach(([x,k])=>pawnMoves("w",x).forEach(to=>{const c=to%n,r=(to/n)|0;let s=Math.random()*1.5+r;
  if(to===D.e)s+=1000;if(r===n-1)s+=500;
  const guarded=pw.some(([y])=>y!==x&&((y/n)|0)===r-1&&Math.abs(y%n-c)===1);
  if(reach.has(to)&&to!==D.e)s-=guarded?2:12;
  mv.push([s,k,to])}));
 if(!mv.length){D.turn="b";drawDuel();return}
 mv.sort((a,b)=>b[0]-a[0]);const p=Math.random()<mo.lazy?mv[Math.floor(Math.random()*mv.length)]:mv[0];
 if(mv[0][0]>=500)doPawn("w",mv[0][1],mv[0][2]);else doPawn("w",p[1],p[2]);
}
$("duelUndo").onclick=()=>{if(!D||D.busy||!D.hist.length)return;const s=JSON.parse(D.hist.pop());Object.assign(D,s);D.sel=-1;buildDuel();drawDuel(true)};
$("duelBack").onclick=()=>openSetup(D?D.m:"race");
$("deAgain").onclick=()=>{$("duelEnd").classList.remove("on");startDuel(D.m)};
$("deHome").onclick=()=>{$("duelEnd").classList.remove("on");show("home")};

// ---- grown-up reset: hold 3 s ----
{const b=$("reset"),f=$("resetFill");let t=null;
 const stop=()=>{clearTimeout(t);t=null;f.style.transition="transform .2s";f.style.transform="scaleY(0)"};
 b.addEventListener("pointerdown",e=>{e.preventDefault();f.style.transition="transform 3s linear";f.style.transform="scaleY(1)";
  t=setTimeout(()=>{WORLDS.forEach(w=>prog[w.id]=[]);save();eggsSeen=0;goldSeen=[];saveGold();try{localStorage.setItem("lcg_eggs",0)}catch(x){}stop();renderBook();$("resetHint").textContent="All reset! Fresh start 🌱";sLose()},3000)});
 ["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,()=>{if(t)stop()}));
 b.addEventListener("contextmenu",e=>e.preventDefault());}

// ---- backup code: 2 levels per letter (stars 0-3 each), worlds split by "-" ----
const AL="abcdefghijklmnop";
function encode(){return "LCG1-"+WORLDS.map(w=>{let s="";for(let i=0;i<w.levels.length;i+=2)s+=AL[((prog[w.id][i]||0)&3)*4+((prog[w.id][i+1]||0)&3)];return s}).join("-")}
function decode(code){const parts=code.trim().replace(/\s+/g,"").split("-");if(parts.shift()!=="LCG1")return null;const out={};
 for(let k=0;k<WORLDS.length;k++){const w=WORLDS[k],s=parts[k]||"",arr=[];for(let j=0;j<s.length;j++){const v=AL.indexOf(s[j]);if(v<0)return null;arr[2*j]=v>>2;arr[2*j+1]=v&3}
  out[w.id]=arr.slice(0,w.levels.length).map(x=>x||undefined)}return out}
$("openBk").onclick=()=>{$("bkCode").value=encode();$("bkIn").value="";$("bkMsg").textContent="";$("bk").classList.add("on")};
$("bkClose").onclick=()=>{$("bk").classList.remove("on");renderBook()};
$("bkCopy").onclick=()=>{const c=$("bkCode");c.select();(navigator.clipboard?navigator.clipboard.writeText(c.value):Promise.reject()).then(()=>{$("bkCopy").textContent="Copied ✓"},()=>{$("bkCopy").textContent="Select the text and copy"});setTimeout(()=>$("bkCopy").textContent="Copy code",2500)};
$("bkRestore").onclick=()=>{const d=decode($("bkIn").value);if(!d){$("bkMsg").textContent="That code doesn't look right. Check it starts with LCG1-";$("bkMsg").style.color="#c0392b";return}
 WORLDS.forEach(w=>{prog[w.id]=d[w.id]||[]});save();eggsSeen=eggsEarned();goldSeen=WORLDS.filter(worldDone).map(w=>w.id);saveGold();try{localStorage.setItem("lcg_eggs",eggsSeen)}catch(x){}$("bkCode").value=encode();$("bkMsg").style.color="#2e7d32";$("bkMsg").textContent="Restored! "+owned().size+" stickers are back 🎉";sWin()};
renderHome();
}
