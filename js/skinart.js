/* Café Frimousse : les accessoires des skins du 06/12/2026 (Joffray : « 10 skins mignons/marrants, un en mode boxeur et un savant fou »).
   Chargé après skins.js, avant foxart.js : foxArt appelle skinAcc(id, …) quand son propre catalogue ne connaît pas l'accessoire.
   top : haut de la tête, Y : ligne des yeux, neck : le cou, w : demi-largeur au cou, geo : la brioche {top,bot,hw}. */
function skinAcc(id,{top,Y,neck,w,geo,uid}){
  const A=SKIN_ART[id];return A?A({top,Y,neck,w,geo,uid}):""}
// la brioche, pour découper un vêtement à la forme du corps
function skBun(g){const L=60-g.hw,R=60+g.hw,t=g.top,b=g.bot;
  return `M${L} ${b} C${L-6} ${t+25} 30 ${t} 60 ${t} C90 ${t} ${R+6} ${t+25} ${R} ${b} Q60 ${b+7} ${L} ${b}Z`}
// une spirale de savant fou (toupie dans les yeux)
const skSpiral=(x,y,s,col)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 m.6 0 a.6 .6 0 1 0 -1.2 0 a1.6 1.6 0 1 0 3.2 0 a2.6 2.6 0 1 0 -5.2 0 a3.4 3.4 0 1 0 6.6 .4" fill="none" stroke="${col}" stroke-width="${(1.2/s).toFixed(2)}"/>`;
function skSavant({top,Y,neck,w,geo,uid},v){const id="sk"+uid,b=geo.bot,y0=neck-2,WH="#fbfbff";
  let h=`<clipPath id="${id}"><path d="${skBun(geo)}"/></clipPath><g clip-path="url(#${id})">`
    +`<path d="M0 ${y0} H52 L58 ${b+10} H0Z M120 ${y0} H68 L62 ${b+10} H120Z" fill="${WH}" stroke-width="2.2"/>`
    +`<rect x="${60-w*.82}" y="${neck+12}" width="11" height="9" rx="1.5" fill="#eef0f6" stroke-width="1.6"/><path d="M${60-w*.82+3} ${neck+13} v-5 M${60-w*.82+7} ${neck+13} v-4" stroke-linecap="round" stroke-width="2.4"/><path d="M${60-w*.82+3} ${neck+13} v-5" stroke="#e2546e" stroke-width="1.2" stroke-linecap="round"/><path d="M${60-w*.82+7} ${neck+13} v-4" stroke="#7ab8e8" stroke-width="1.2" stroke-linecap="round"/>`
    +`</g><path d="M52 ${y0} L44 ${y0+12} L56 ${y0+8}Z M68 ${y0} L76 ${y0+12} L64 ${y0+8}Z" fill="${WH}" stroke-width="1.8"/>`;
  // les cheveux
  if(v==="c"){const cx=60,cy=top+22;
    h+=Array.from({length:13},(_,i)=>{const a=Math.PI*(1.02+i*.96/12),c1=Math.cos(a),s1=Math.sin(a),da=.13,L=i%2?40:46,
      p=(ang,rx,ry)=>`${(cx+rx*Math.cos(ang)).toFixed(1)} ${(cy+ry*Math.sin(ang)).toFixed(1)}`;
      return `<path d="M${p(a-da,30,19)} L${p(a,L,L-12)} L${p(a+da,30,19)}Z" fill="${WH}" stroke-linejoin="round" stroke-width="2"/>`}).join("")
      +`<path d="M${cx-30} ${cy-1} Q${cx} ${cy-34} ${cx+30} ${cy-1} Q${cx} ${cy-14} ${cx-30} ${cy-1}Z" fill="${WH}" stroke="none"/>`
      +`<path d="M14 ${top-2} l5 4 -3 1 5 5 M104 ${top-6} l-4 4 3 1 -5 5" fill="none" stroke="#f2c45a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`}
  else{const side=k=>`<path transform="translate(${60+k*25} ${top+8}) scale(${k} 1)" d="M0 -3 L12 -12 L9 -4 L19 -8 L13 0 L22 2 L13 5 L19 11 L10 9 L12 17 L4 11 L2 16 Q-2 8 0 -3Z" fill="${WH}" stroke-linejoin="round" stroke-width="2"/>`;
    h+=side(-1)+side(1)+`<path d="M47 ${top+4} Q44 ${top-9} 51 ${top-12} Q51 ${top-5} 55 ${top-3} Q55 ${top-15} 63 ${top-16} Q60 ${top-8} 64 ${top-4} Q68 ${top-12} 74 ${top-10} Q70 ${top-4} 73 ${top+4} Q60 ${top-1} 47 ${top+4}Z" fill="${WH}" stroke-linejoin="round" stroke-width="2"/>`}
  // sourcils broussailleux et moustache blanche
  h+=`<path d="M42 ${Y-9} q6 -5 12 -1 M66 ${Y-10} q6 -4 12 1" fill="none" stroke-width="5" stroke-linecap="round"/><path d="M42 ${Y-9} q6 -5 12 -1 M66 ${Y-10} q6 -4 12 1" fill="none" stroke="${WH}" stroke-width="2.6" stroke-linecap="round"/>`
    +`<path d="M60 ${Y+5.4} C55 ${Y+3.4} 49 ${Y+4.4} 46 ${Y+9.4} C51 ${Y+11.4} 56 ${Y+9.4} 60 ${Y+7.8} C64 ${Y+9.4} 69 ${Y+11.4} 74 ${Y+9.4} C71 ${Y+4.4} 65 ${Y+3.4} 60 ${Y+5.4}Z" fill="${WH}" stroke-width="1.8"/>`;
  // les lunettes
  if(v==="c")h+=`<path d="M24 ${Y-1} H37 M83 ${Y-1} H96" stroke="#5a4a40" stroke-width="3.6"/>`+[48,72].map(x=>`<circle cx="${x}" cy="${Y}" r="9" fill="#a8743a" stroke-width="2"/><circle cx="${x}" cy="${Y}" r="6.4" fill="#c8f0b0" stroke-width="1.4"/>`+skSpiral(x,Y,1.5,"#4a9a3a")).join("")+`<path d="M57 ${Y} H63" stroke-width="3"/>`;
  else h+=[48,72].map(x=>`<circle cx="${x}" cy="${Y}" r="7.6" fill="${v==="b"?"#fff":"#fff"}" fill-opacity="${v==="b"?1:.3}" stroke-width="2.4"/>`+(v==="b"?skSpiral(x,Y,1.5,"#8a6ac0"):"")).join("")
    +`<path d="M55.6 ${Y-1} Q60 ${Y-4} 64.4 ${Y-1} M40.4 ${Y-1} L30 ${Y-4} M79.6 ${Y-1} L90 ${Y-4}" fill="none" stroke-width="2"/>`;
  // la fiole qui bouillonne
  return h+`<g transform="translate(${60+w} ${neck+16}) scale(1.2)"><path d="M-3 -16 V-8 L-10 6 Q-11 9 -8 9 H8 Q11 9 10 6 L3 -8 V-16Z" fill="#eaf6fb" fill-opacity=".9" stroke-width="2"/><path d="M-7.6 1 L7.6 1 L9.6 6 Q10.4 8 8 8 H-8 Q-10.4 8 -9.6 6Z" fill="#7be05a" stroke="none"/><rect x="-4.4" y="-19" width="8.8" height="4" rx="1.4" fill="#c08a5a" stroke-width="1.6"/>`
    +`<circle cx="-2" cy="4" r="1.3" fill="#d6ffc8" stroke="none"/><circle cx="3" cy="5.6" r="1" fill="#d6ffc8" stroke="none"/><circle cx="2" cy="-25" r="2.6" fill="#b8f0a0" stroke-width="1.2"/><circle cx="-3" cy="-31" r="1.8" fill="#b8f0a0" stroke-width="1.1"/><circle cx="4" cy="-36" r="1.3" fill="#b8f0a0" stroke-width="1"/></g>`}
function skPirate({top,Y,neck,w},n){
  let h=`<path d="M${60-w*.7} ${neck-3} Q60 ${neck+6} ${60+w*.7} ${neck-3} L${60+w*.4} ${neck+5} L60 ${neck+15} L${60-w*.4} ${neck+5}Z" fill="#e2463c"/><g fill="#fff" stroke="none"><circle cx="54" cy="${neck+4}" r="1.3"/><circle cx="64" cy="${neck+5}" r="1.3"/><circle cx="60" cy="${neck+10}" r="1.2"/></g>`;
  // barbe noire en broussaille
  if(n>1)h+=`<path d="M43 ${Y+6} Q44 ${Y+17} 52 ${Y+20} L55 ${Y+25} L58 ${Y+21} L60 ${Y+26} L62 ${Y+21} L65 ${Y+25} L68 ${Y+20} Q76 ${Y+17} 77 ${Y+6} Q72 ${Y+13} 60 ${Y+13} Q48 ${Y+13} 43 ${Y+6}Z" fill="#3a2c30" stroke-linejoin="round"/>`;
  h+=`<path d="M44 ${Y-3} L28 ${Y-14} M52 ${Y-4} L90 ${Y-18}" stroke-width="2.4"/><ellipse cx="48" cy="${Y}" rx="5.8" ry="5.2" fill="#2e2832" stroke-width="1.8"/>`
    +`<circle cx="25.5" cy="${Y+7}" r="3.4" fill="none" stroke-width="3.6"/><circle cx="25.5" cy="${Y+7}" r="3.4" fill="none" stroke="#f2c45a" stroke-width="1.8"/>`
    +`<path d="M28 ${top+8} Q30 ${top-8} 44 ${top-3} Q50 ${top-19} 60 ${top-19} Q70 ${top-19} 76 ${top-3} Q90 ${top-8} 92 ${top+8} Q60 ${top+1} 28 ${top+8}Z" fill="#3a3040"/><path d="M29 ${top+7} Q60 ${top} 91 ${top+7}" fill="none" stroke="#f2c45a" stroke-width="2.2"/>`
    +`<g transform="translate(60 ${top-7})"><path d="M-6 3 L6 -3 M-6 -3 L6 3" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle r="4" fill="#fff" stroke="none"/><circle cx="-1.5" cy="-.4" r="1" fill="#2e2832" stroke="none"/><circle cx="1.5" cy="-.4" r="1" fill="#2e2832" stroke="none"/></g>`
  // le crochet, à la place d'une patte
    +`<g transform="translate(${60+w*.62} ${neck+9})"><rect x="-6" y="-2" width="12" height="9" rx="3" fill="#8a5a3a" stroke-width="2"/><path d="M-6 1.5 H6" stroke="#6a4026" stroke-width="1.2"/><path d="M0 7 V13 Q0 21 -7 21 Q-12 21 -12 16" fill="none" stroke-width="5" stroke-linecap="round"/><path d="M0 7 V13 Q0 21 -7 21 Q-12 21 -12 16" fill="none" stroke="#d8dee8" stroke-width="2.6" stroke-linecap="round"/></g>`;
  // le perroquet sur l'épaule
  if(n)h+=`<g transform="translate(${60-w-2} ${neck-12})"><path d="M-3 10 Q-6 18 -9 22 L-4 21 L-1 13Z" fill="#3a8ad8" stroke-width="1.6"/><ellipse cx="0" cy="4" rx="6.6" ry="9" fill="#e2463c"/><path d="M-5 1 Q-9 8 -4 13 Q1 9 -1 2Z" fill="#5ab85a" stroke-width="1.6"/><circle cx="1" cy="-5" r="5.6" fill="#e2463c"/><path d="M5.6 -6 Q11 -5 9 0 Q7 -2 5 -2Z" fill="#f7c84a" stroke-width="1.6"/><circle cx="2.4" cy="-6" r="1.3" fill="#2e2028" stroke="none"/><circle cx="2.8" cy="-6.4" r=".4" fill="#fff" stroke="none"/><path d="M-1 12 v3 M2 12 v3" stroke-width="1.6"/></g>`;
  return h}
// Tuba, le plongeur : v 0 (A, grand masque), 1 (B, nageur : bonnet de bain et lunettes), 2 (C, masque à deux hublots, tuba et palmes)
function skPlongee({top,Y,neck,w,geo},v){const rx=w+9,cy=neck+15;
  let h=`<path d="M${60-rx} ${cy} A${rx} 8 0 0 0 ${60+rx} ${cy} A${rx} 7 0 0 0 ${60-rx} ${cy}Z" fill="#ffd34d"/><path d="M${60-rx*.55} ${cy+5.6} l2 -8 M${60} ${cy+7.8} v-8 M${60+rx*.55} ${cy+5.6} l-2 -8" stroke="#e2463c" stroke-width="4"/>`
    +`<g transform="translate(${60+rx-1} ${cy-6})"><circle r="6.4" fill="#ffd34d" stroke-width="2"/><path d="M5 0 L11 1.6 L5 3.4Z" fill="#f29a3a" stroke-width="1.4"/><circle cx="2" cy="-1.6" r="1.2" fill="#2e2028" stroke="none"/></g>`;
  const snork=`<path d="M84 ${Y+2} Q93 ${Y+3} 93 ${Y-6} V${top-14}" fill="none" stroke-width="7" stroke-linecap="round"/><path d="M84 ${Y+2} Q93 ${Y+3} 93 ${Y-6} V${top-14}" fill="none" stroke="#ffd34d" stroke-width="3.6" stroke-linecap="round"/><rect x="89.6" y="${top-19}" width="7" height="6" rx="2" fill="#f29a3a" stroke-width="1.8"/>`;
  if(v===1)h+=`<path d="M33 ${top+13} Q32 ${top-11} 60 ${top-13} Q88 ${top-11} 87 ${top+13} Q60 ${top+6} 33 ${top+13}Z" fill="#f6a5c8"/>`
    +[[44,top-2],[60,top-7],[76,top-2],[52,top+5],[69,top+5]].map(([x,y])=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<circle cx="${(2.4*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(2.4*Math.sin(a*Math.PI/180)).toFixed(1)}" r="1.8" fill="#fff" stroke="none"/>`).join("")}<circle r="1.3" fill="#f7c84a" stroke="none"/></g>`).join("")
    +`<path d="M24 ${Y-1} H40 M80 ${Y-1} H96 M54.6 ${Y-1} Q60 ${Y-4} 65.4 ${Y-1}" fill="none" stroke="#3aa8c8" stroke-width="2.8"/>`
    +[48,72].map(x=>`<ellipse cx="${x}" cy="${Y}" rx="7" ry="6.4" fill="#3aa8c8" stroke-width="2"/><ellipse cx="${x}" cy="${Y}" rx="4.8" ry="4.2" fill="#d8f2fb" fill-opacity=".5" stroke-width="1.4"/><path d="M${x-3} ${Y-1.6} l2 -1.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`).join("");
  else if(v===2)h+=`<path d="M24 ${Y-2} H38 M82 ${Y-2} H96" stroke="#2e2832" stroke-width="3.4"/>`
    +`<path d="M37 ${Y} Q37 ${Y-11} 48 ${Y-11} Q56 ${Y-11} 60 ${Y-6} Q64 ${Y-11} 72 ${Y-11} Q83 ${Y-11} 83 ${Y} Q83 ${Y+10} 72 ${Y+10} Q64 ${Y+10} 60 ${Y+4} Q56 ${Y+10} 48 ${Y+10} Q37 ${Y+10} 37 ${Y}Z" fill="#f29a3a" stroke-width="2.2"/>`
    +[48,72].map(x=>`<circle cx="${x}" cy="${Y-.5}" r="7" fill="#d8f2fb" fill-opacity=".5" stroke-width="1.6"/><path d="M${x-4} ${Y-3} l3 -2" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`).join("")+snork
    +[[47,-1],[73,1]].map(([x,k])=>`<path d="M${x-4} ${geo.bot-2} L${x+4} ${geo.bot-2} L${x+8+k*3} ${geo.bot+8} Q${x+k*2} ${geo.bot+11} ${x-8+k*3} ${geo.bot+8}Z" fill="#f29a3a" stroke-linejoin="round"/><path d="M${x+k*1.5} ${geo.bot+1} V${geo.bot+8} M${x-4+k*2} ${geo.bot+2} L${x-5+k*3} ${geo.bot+8} M${x+4+k*2} ${geo.bot+2} L${x+5+k*3} ${geo.bot+8}" stroke="#c9742a" stroke-width="1.2"/>`).join("");
  else h+=`<path d="M24 ${Y-2} H37 M83 ${Y-2} H96" stroke="#2e2832" stroke-width="3.4"/>`
    +`<rect x="36" y="${Y-10}" width="48" height="19" rx="8.5" fill="#3aa8c8" stroke-width="2.2"/><rect x="40" y="${Y-7}" width="40" height="13" rx="6" fill="#d8f2fb" fill-opacity=".45" stroke-width="1.6"/><path d="M43 ${Y-3} l4 -2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`+snork;
  return h}
const SKIN_ART={
  // Rocco, le boxeur : bonnet noir, serviette sur les épaules, pansement, gants rouges en garde
  boxe:({top,Y,neck,w})=>{
    const glove=(x,k)=>`<g transform="translate(${x} ${neck+3}) rotate(${k*-14})"><rect x="-6" y="7" width="12" height="7" rx="2" fill="#fff4ea" stroke-width="2"/><ellipse cx="0" cy="0" rx="10" ry="10.5" fill="#e0443c"/><ellipse cx="${k*-7}" cy="2" rx="4.4" ry="5.6" fill="#e0443c" stroke-width="2"/><path d="M${k*-4} -6 q${k*3} -3 ${k*6} -1" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".75"/></g>`;
    return `<path d="M${60-w} ${neck-4} Q60 ${neck+5} ${60+w} ${neck-4} L${60+w+3} ${neck+4} Q60 ${neck+14} ${60-w-3} ${neck+4}Z" fill="#f4f1ea"/>`
      +`<path d="M${60-w*.62} ${neck+5} L${60-w*.68} ${neck+20} L${60-w*.36} ${neck+21} L${60-w*.32} ${neck+8}Z" fill="#f4f1ea" stroke-width="2"/><path d="M${60-w*.67} ${neck+17} L${60-w*.35} ${neck+18}" stroke="#e0443c" stroke-width="1.8"/>`
      +`<path d="M40 ${top+9} Q41 ${top-15} 60 ${top-16} Q79 ${top-15} 80 ${top+9}Z" fill="#3a3040"/><path d="M48 ${top-8} V${top+4} M54 ${top-12} V${top+4} M60 ${top-13} V${top+4} M66 ${top-12} V${top+4} M72 ${top-8} V${top+4}" stroke="#55495e" stroke-width="1.4"/>`
      +`<rect x="38" y="${top+4}" width="44" height="9" rx="4.5" fill="#2e2832"/>`
      +`<g transform="rotate(-28 80 ${Y-5})"><rect x="73" y="${Y-8}" width="14" height="6" rx="2.4" fill="#f2cfa4" stroke-width="1.6"/><path d="M78 ${Y-6.6} v3.2 M82 ${Y-6.6} v3.2" stroke="#c99a6a" stroke-width="1"/></g>`
      +glove(43,1)+glove(77,-1)},
  // Professeur Zinzin, le savant fou : cheveux blancs en pétard, moustache, lunettes sur les yeux, blouse, fiole qui bouillonne
  // essais du 06/12/2026 (tools/skins-retouches.html) : savant (A, lunettes rondes), savantb (B, spirales dans les lunettes), savantc (C, électrocuté, lunettes de soudeur)
  savant:a=>skSavant(a,"a"),savantb:a=>skSavant(a,"b"),savantc:a=>skSavant(a,"c"),
  // Cosmo, l'astronaute : combinaison blanche, panneau de boutons, bulle de casque qui garde toute la tête et les oreilles, antenne
  cosmo:({Y,neck,w,geo,uid})=>{const id="sk"+uid,hf=w+4,c=neck-31,r=Math.hypot(hf,31);
    return `<clipPath id="${id}"><path d="${skBun(geo)}"/></clipPath><g clip-path="url(#${id})"><path d="M0 ${neck} H120 V130 H0Z" fill="#f2f4f8" stroke-width="2.2"/><path d="M0 ${geo.bot-6} H120" stroke="#9ec3ef" stroke-width="5"/></g>`
      +`<rect x="51" y="${neck+7}" width="18" height="11" rx="2.4" fill="#cfd6e2" stroke-width="1.8"/><circle cx="56" cy="${neck+12.5}" r="2" fill="#e2546e" stroke="none"/><circle cx="62" cy="${neck+11}" r="1.5" fill="#7be05a" stroke="none"/><circle cx="65" cy="${neck+14}" r="1.5" fill="#f2c45a" stroke="none"/>`
      +(()=>{const ax=60+r*.6,ay=c-r*.8,bx=ax+5,by=ay-7;return `<path d="M${ax.toFixed(1)} ${ay.toFixed(1)} L${bx.toFixed(1)} ${by.toFixed(1)}" stroke-width="2"/><circle cx="${(bx+1).toFixed(1)}" cy="${(by-2).toFixed(1)}" r="3.2" fill="#e2546e" stroke-width="1.6"/>`})()
      +`<path d="M${60-hf} ${neck} A${r.toFixed(1)} ${r.toFixed(1)} 0 1 1 ${60+hf} ${neck}Z" fill="#cfeaff" fill-opacity=".22" stroke-width="2.6"/><path d="M${(60-r*.74).toFixed(1)} ${(c-r*.3).toFixed(1)} Q${(60-r*.64).toFixed(1)} ${(c-r*.74).toFixed(1)} ${(60-r*.22).toFixed(1)} ${(c-r*.88).toFixed(1)}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/><circle cx="${(60+r*.6).toFixed(1)}" cy="${(c-r*.52).toFixed(1)}" r="2.2" fill="#fff" stroke="none" opacity=".85"/>`
      +`<path d="M${60-w-5} ${neck-3} Q60 ${neck+7} ${60+w+5} ${neck-3} L${60+w+5} ${neck+4} Q60 ${neck+14} ${60-w-5} ${neck+4}Z" fill="#b8c2d2"/>`},
  // Capitaine Bigorneau, le pirate : tricorne à tête de mort, bandeau sur l'œil, foulard rouge, crochet, anneau d'or
  // essais du 06/12/2026 : pirate (A), pirateb (B, + perroquet), piratec (C, + perroquet et barbe noire)
  pirate:a=>skPirate(a,0),pirateb:a=>skPirate(a,1),piratec:a=>skPirate(a,2),
  // Dinou : en grenouillère de dinosaure, capuche verte à pics, petits yeux et dents en feutrine
  dino:({top,Y})=>{const sp=[[36,top+8],[44,top-2],[53,top-7],[63,top-8],[73,top-4],[82,top+4]];
    return sp.map(([x,y],i)=>`<path d="M${x-5} ${y+3} L${x+(i<3?-2:2)} ${y-9} L${x+5} ${y+3}Z" fill="#f7c84a" stroke-width="2"/>`).join("")
      +`<path d="M27 ${Y-1} Q24 ${top-10} 60 ${top-12} Q96 ${top-10} 93 ${Y-1} Q60 ${Y-15} 27 ${Y-1}Z" fill="#8fd07a"/>`
      +Array.from({length:7},(_,i)=>{const t=(i+.5)/7,x=27+66*t,y=Y-1-14*4*t*(1-t)*.5-.2;return `<path d="M${(x-3.4).toFixed(1)} ${(y-1.6).toFixed(1)} L${x.toFixed(1)} ${(y+3.4).toFixed(1)} L${(x+3.4).toFixed(1)} ${(y-1.6).toFixed(1)}Z" fill="#fff" stroke-width="1.3"/>`}).join("")
      +[47,73].map(x=>`<circle cx="${x}" cy="${top-1}" r="4.6" fill="#fff" stroke-width="1.8"/><circle cx="${x+.8}" cy="${top-.4}" r="2.2" fill="#2e2028" stroke="none"/>`).join("")
      +`<ellipse cx="38" cy="${top+11}" rx="2" ry="1.4" fill="#6aaa5a" stroke="none"/><ellipse cx="82" cy="${top+11}" rx="2" ry="1.4" fill="#6aaa5a" stroke="none"/>`},
  // Super Truffe, le super-héros : cape rouge au vent, masque, écusson éclair
  hero:({Y,neck,w})=>`<path d="M${60-w*.8} ${neck-3} Q${60-w-16} ${neck+8} ${60-w-20} ${neck+22} L${60-w-6} ${neck+16} L${60-w+2} ${neck+6}Z M${60+w*.8} ${neck-3} Q${60+w+16} ${neck+8} ${60+w+20} ${neck+22} L${60+w+6} ${neck+16} L${60+w-2} ${neck+6}Z" fill="#e2463c"/>`
    +`<path d="M${60-w*.8} ${neck-3} Q60 ${neck+6} ${60+w*.8} ${neck-3}" fill="none" stroke="#c0302a" stroke-width="3.4"/>`
    +`<circle cx="60" cy="${neck+11}" r="7.6" fill="#f7d34a" stroke-width="2"/><path d="M61.6 ${neck+5.4} L56.4 ${neck+11.6} L60.2 ${neck+11.6} L58.4 ${neck+16.6} L63.6 ${neck+10.2} L59.8 ${neck+10.2}Z" fill="#e2463c" stroke-width="1.1" stroke-linejoin="round"/>`
    +`<path fill-rule="evenodd" d="M36 ${Y-1} Q38 ${Y-9} 48 ${Y-8} Q56 ${Y-7} 60 ${Y-5} Q64 ${Y-7} 72 ${Y-8} Q82 ${Y-9} 84 ${Y-1} Q82 ${Y+6} 72 ${Y+5.4} Q64 ${Y+4.6} 60 ${Y+1.6} Q56 ${Y+4.6} 48 ${Y+5.4} Q38 ${Y+6} 36 ${Y-1}Z M43.6 ${Y} a4.4 4.8 0 1 0 8.8 0 a4.4 4.8 0 1 0 -8.8 0Z M67.6 ${Y} a4.4 4.8 0 1 0 8.8 0 a4.4 4.8 0 1 0 -8.8 0Z" fill="#3d4f9a" stroke-width="2"/><path d="M36 ${Y-1} l-8 -3 M36 ${Y+1} l-7 3" stroke="#3d4f9a" stroke-width="2.6" stroke-linecap="round"/>`,
  // Riff, le rockeur : crête rose, lunettes noires, collier à clous
  crete:({top,Y,neck,w})=>`<path d="M${60-w*.9} ${neck-3} Q60 ${neck+6} ${60+w*.9} ${neck-3} L${60+w*.9} ${neck+2} Q60 ${neck+11} ${60-w*.9} ${neck+2}Z" fill="#2e2832"/>`
    +[-.6,-.3,0,.3,.6].map(k=>`<path d="M${(60+w*k-2).toFixed(1)} ${neck+3.4-Math.abs(k)*4} l2 -3 l2 3Z" fill="#dfe4ec" stroke-width="1"/>`).join("")
    +`<path d="M50 ${top+5} L42 ${top-10} L53 ${top-3} L52 ${top-19} L60 ${top-5} L63 ${top-21} L67 ${top-4} L76 ${top-15} L72 ${top+5} Q60 ${top+1} 50 ${top+5}Z" fill="#f05a9a" stroke-linejoin="round"/><path d="M55 ${top} L54 ${top-11} M62 ${top-2} L63 ${top-13}" stroke="#ffb3d4" stroke-width="2" stroke-linecap="round"/>`
    +`<path d="M37 ${Y-5} H56 Q56 ${Y+5} 47 ${Y+5} Q37 ${Y+5} 37 ${Y-5}Z M64 ${Y-5} H83 Q83 ${Y+5} 73 ${Y+5} Q64 ${Y+5} 64 ${Y-5}Z" fill="#2e2832" stroke-width="2"/><path d="M56 ${Y-4} Q60 ${Y-6} 64 ${Y-4}" fill="none" stroke-width="2"/><path d="M41 ${Y-2} l5 4 M67 ${Y-2} l5 4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>`,
  // Inspecteur Flair : chapeau mou, col d'imperméable (et la loupe de la boutique dans la patte)
  detective:({top,neck,w})=>`<path d="M${60-w*.75} ${neck-4} L${60-w*.3} ${neck+12} L60 ${neck+2} L${60+w*.3} ${neck+12} L${60+w*.75} ${neck-4} Q60 ${neck+4} ${60-w*.75} ${neck-4}Z" fill="#d8b47a" stroke-width="2"/>`
    +`<ellipse cx="60" cy="${top+7}" rx="30" ry="6.5" fill="#8a6a4a"/><path d="M44 ${top+6} L46 ${top-13} Q53 ${top-9} 60 ${top-15} Q67 ${top-9} 74 ${top-13} L76 ${top+6} Q60 ${top+10} 44 ${top+6}Z" fill="#a07e58"/><path d="M45 ${top-1} Q60 ${top+3} 75 ${top-1} L75.6 ${top+4} Q60 ${top+8} 44.4 ${top+4}Z" fill="#3a3040" stroke-width="1.6"/><path d="M60 ${top-14} Q59 ${top-9} 61 ${top-4}" fill="none" stroke="#7a5a3a" stroke-width="1.4"/>`,
  // Shérif Pépite : chapeau de cow-boy, bandana, étoile de shérif
  cowboy:({top,neck,w})=>`<path d="M${60-w*.75} ${neck-3} Q60 ${neck+6} ${60+w*.75} ${neck-3} L60 ${neck+15}Z" fill="#e2463c"/><g fill="#fff" stroke="none"><circle cx="55" cy="${neck+4}" r="1.2"/><circle cx="64" cy="${neck+4}" r="1.2"/><circle cx="60" cy="${neck+9}" r="1.1"/></g>`
    +`<g transform="translate(${60+w*.52} ${neck+8})"><path d="M0 -6.4 L1.9 -2.6 L6.1 -2 L3 1 L3.8 5.2 L0 3.2 L-3.8 5.2 L-3 1 L-6.1 -2 L-1.9 -2.6Z" fill="#f2c45a" stroke-width="1.5" stroke-linejoin="round"/><circle r="1.4" fill="#fff3b0" stroke="none"/></g>`
    +`<path d="M42 ${top+7} Q39 ${top-14} 50 ${top-16} Q60 ${top-9} 70 ${top-16} Q81 ${top-14} 78 ${top+7}Z" fill="#b07a4a"/><path d="M42.4 ${top+1} Q60 ${top+4} 77.6 ${top+1} L78 ${top+6} Q60 ${top+9} 42 ${top+6}Z" fill="#5b3a2a" stroke-width="1.6"/>`
    +`<path d="M22 ${top+2} Q28 ${top+14} 60 ${top+12} Q92 ${top+14} 98 ${top+2} Q92 ${top+4} 86 ${top+7} Q60 ${top+11} 34 ${top+7} Q28 ${top+4} 22 ${top+2}Z" fill="#c48a56"/>`,
  // Tuba, le plongeur : essais du 06/12/2026, plongee (A), plongeeb (B), plongeec (C)
  plongee:a=>skPlongee(a,0),plongeeb:a=>skPlongee(a,1),plongeec:a=>skPlongee(a,2)};
