/* Café Frimousse : les accessoires des skins du 06/12/2026 (Joffray : « 10 skins mignons/marrants, un en mode boxeur et un savant fou »).
   Chargé après skins.js, avant foxart.js : foxArt appelle skinAcc(id, …) quand son propre catalogue ne connaît pas l'accessoire.
   top : haut de la tête, Y : ligne des yeux, neck : le cou, w : demi-largeur au cou, geo : la brioche {top,bot,hw}. */
function skinAcc(id,{top,Y,neck,w,geo,uid}){
  const A=SKIN_ART[id];return A?A({top,Y,neck,w,geo,uid}):""}
// la brioche, pour découper un vêtement à la forme du corps
function skBun(g){const L=60-g.hw,R=60+g.hw,t=g.top,b=g.bot;
  return `M${L} ${b} C${L-6} ${t+25} 30 ${t} 60 ${t} C90 ${t} ${R+6} ${t+25} ${R} ${b} Q60 ${b+7} ${L} ${b}Z`}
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
  // Professeur Zinzin, le savant fou : cheveux blancs en pétard, lunettes de soudeur sur le front, blouse, fiole qui bouillonne
  savant:({top,Y,neck,w,geo,uid})=>{const id="sk"+uid,b=geo.bot,y0=neck-2;
    const puff=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 4 Q-13 0 -9 -5 Q-10 -11 -3 -11 Q0 -16 6 -12 Q12 -13 11 -6 Q15 -2 10 3 Q8 8 2 6 Q-3 9 -8 4Z" fill="#fbfbff"/><path d="M-3 -4 q3 -3 6 0" fill="none" stroke="#c9cdd8" stroke-width="1.2"/></g>`;
    return `<clipPath id="${id}"><path d="${skBun(geo)}"/></clipPath><g clip-path="url(#${id})">`
      +`<path d="M0 ${y0} H52 L58 ${b+10} H0Z M120 ${y0} H68 L62 ${b+10} H120Z" fill="#fbfbff" stroke-width="2.2"/>`
      +`<rect x="${60-w*.82}" y="${neck+12}" width="11" height="9" rx="1.5" fill="#eef0f6" stroke-width="1.6"/><path d="M${60-w*.82+3} ${neck+13} v-5 M${60-w*.82+7} ${neck+13} v-4" stroke-linecap="round" stroke-width="2.4"/><path d="M${60-w*.82+3} ${neck+13} v-5" stroke="#e2546e" stroke-width="1.2" stroke-linecap="round"/><path d="M${60-w*.82+7} ${neck+13} v-4" stroke="#7ab8e8" stroke-width="1.2" stroke-linecap="round"/>`
      +`</g><path d="M52 ${y0} L44 ${y0+12} L56 ${y0+8}Z M68 ${y0} L76 ${y0+12} L64 ${y0+8}Z" fill="#fbfbff" stroke-width="1.8"/>`
      +puff(28,top+12,1)+puff(92,top+12,1)+puff(23,top+24,.8)+puff(97,top+24,.8)+puff(60,top-3,.75)
      +`<path d="M34 ${top+9} Q60 ${top+1} 86 ${top+9}" fill="none" stroke="#5a4a40" stroke-width="3.4"/>`
      +[50,70].map(x=>`<circle cx="${x}" cy="${top+5}" r="6.6" fill="#a8743a" stroke-width="2"/><circle cx="${x}" cy="${top+5}" r="4.2" fill="#9fe08a" stroke-width="1.4"/><circle cx="${x-1.4}" cy="${top+3.4}" r="1.3" fill="#fff" stroke="none"/>`).join("")
      +`<g transform="translate(${60+w} ${neck+16}) scale(1.2)"><path d="M-3 -16 V-8 L-10 6 Q-11 9 -8 9 H8 Q11 9 10 6 L3 -8 V-16Z" fill="#eaf6fb" fill-opacity=".9" stroke-width="2"/><path d="M-7.6 1 L7.6 1 L9.6 6 Q10.4 8 8 8 H-8 Q-10.4 8 -9.6 6Z" fill="#7be05a" stroke="none"/><rect x="-4.4" y="-19" width="8.8" height="4" rx="1.4" fill="#c08a5a" stroke-width="1.6"/>`
      +`<circle cx="-2" cy="4" r="1.3" fill="#d6ffc8" stroke="none"/><circle cx="3" cy="5.6" r="1" fill="#d6ffc8" stroke="none"/><circle cx="2" cy="-25" r="2.6" fill="#b8f0a0" stroke-width="1.2"/><circle cx="-3" cy="-31" r="1.8" fill="#b8f0a0" stroke-width="1.1"/><circle cx="4" cy="-36" r="1.3" fill="#b8f0a0" stroke-width="1"/></g>`},
  // Cosmo, l'astronaute : combinaison blanche, panneau de boutons, bulle de casque avec antenne
  cosmo:({top,Y,neck,w,geo,uid})=>{const id="sk"+uid,cy=Y-6,r=37;
    return `<clipPath id="${id}"><path d="${skBun(geo)}"/></clipPath><g clip-path="url(#${id})"><path d="M0 ${neck} H120 V130 H0Z" fill="#f2f4f8" stroke-width="2.2"/><path d="M0 ${geo.bot-6} H120" stroke="#9ec3ef" stroke-width="5"/></g>`
      +`<rect x="51" y="${neck+7}" width="18" height="11" rx="2.4" fill="#cfd6e2" stroke-width="1.8"/><circle cx="56" cy="${neck+12.5}" r="2" fill="#e2546e" stroke="none"/><circle cx="62" cy="${neck+11}" r="1.5" fill="#7be05a" stroke="none"/><circle cx="65" cy="${neck+14}" r="1.5" fill="#f2c45a" stroke="none"/>`
      +`<path d="M58 ${cy-r} V${cy-r-9}" stroke-width="2"/><circle cx="58" cy="${cy-r-11}" r="3.2" fill="#e2546e" stroke-width="1.6"/>`
      +`<circle cx="60" cy="${cy}" r="${r}" fill="#cfeaff" fill-opacity=".22" stroke-width="2.6"/><path d="M${60-r*.72} ${cy-r*.36} Q${60-r*.62} ${cy-r*.78} ${60-r*.2} ${cy-r*.9}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/><circle cx="${60+r*.62}" cy="${cy-r*.5}" r="2.2" fill="#fff" stroke="none" opacity=".85"/>`
      +`<path d="M${60-w-4} ${neck-2} Q60 ${neck+8} ${60+w+4} ${neck-2} L${60+w+4} ${neck+4} Q60 ${neck+14} ${60-w-4} ${neck+4}Z" fill="#b8c2d2"/>`},
  // Capitaine Bigorneau, le pirate : tricorne à tête de mort, bandeau sur l'œil, foulard rouge
  pirate:({top,Y,neck,w})=>`<path d="M${60-w*.7} ${neck-3} Q60 ${neck+6} ${60+w*.7} ${neck-3} L${60+w*.4} ${neck+5} L60 ${neck+15} L${60-w*.4} ${neck+5}Z" fill="#e2463c"/><g fill="#fff" stroke="none"><circle cx="54" cy="${neck+4}" r="1.3"/><circle cx="64" cy="${neck+5}" r="1.3"/><circle cx="60" cy="${neck+10}" r="1.2"/></g>`
    +`<path d="M44 ${Y-3} L28 ${Y-14} M52 ${Y-4} L90 ${Y-18}" stroke-width="2.4"/><ellipse cx="48" cy="${Y}" rx="5.8" ry="5.2" fill="#2e2832" stroke-width="1.8"/>`
    +`<path d="M28 ${top+8} Q30 ${top-8} 44 ${top-3} Q50 ${top-19} 60 ${top-19} Q70 ${top-19} 76 ${top-3} Q90 ${top-8} 92 ${top+8} Q60 ${top+1} 28 ${top+8}Z" fill="#3a3040"/><path d="M29 ${top+7} Q60 ${top} 91 ${top+7}" fill="none" stroke="#f2c45a" stroke-width="2.2"/>`
    +`<g transform="translate(60 ${top-7})"><path d="M-6 3 L6 -3 M-6 -3 L6 3" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle r="4" fill="#fff" stroke="none"/><circle cx="-1.5" cy="-.4" r="1" fill="#2e2832" stroke="none"/><circle cx="1.5" cy="-.4" r="1" fill="#2e2832" stroke="none"/></g>`,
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
  // Tuba, le plongeur : masque, tuba jaune, bouée canard
  plongee:({top,Y,neck,w})=>{const rx=w+9,cy=neck+15;
    return `<path d="M${60-rx} ${cy} A${rx} 8 0 0 0 ${60+rx} ${cy} A${rx} 7 0 0 0 ${60-rx} ${cy}Z" fill="#ffd34d"/><path d="M${60-rx*.55} ${cy+5.6} l2 -8 M${60} ${cy+7.8} v-8 M${60+rx*.55} ${cy+5.6} l-2 -8" stroke="#e2463c" stroke-width="4"/>`
      +`<g transform="translate(${60+rx-1} ${cy-6})"><circle r="6.4" fill="#ffd34d" stroke-width="2"/><path d="M5 0 L11 1.6 L5 3.4Z" fill="#f29a3a" stroke-width="1.4"/><circle cx="2" cy="-1.6" r="1.2" fill="#2e2028" stroke="none"/></g>`
      +`<path d="M24 ${Y-2} H37 M83 ${Y-2} H96" stroke="#2e2832" stroke-width="3.4"/>`
      +`<rect x="36" y="${Y-10}" width="48" height="19" rx="8.5" fill="#3aa8c8" stroke-width="2.2"/><rect x="40" y="${Y-7}" width="40" height="13" rx="6" fill="#d8f2fb" fill-opacity=".45" stroke-width="1.6"/><path d="M43 ${Y-3} l4 -2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`
      +`<path d="M84 ${Y+2} Q93 ${Y+3} 93 ${Y-6} V${top-14}" fill="none" stroke-width="7" stroke-linecap="round"/><path d="M84 ${Y+2} Q93 ${Y+3} 93 ${Y-6} V${top-14}" fill="none" stroke="#ffd34d" stroke-width="3.6" stroke-linecap="round"/><rect x="89.6" y="${top-19}" width="7" height="6" rx="2" fill="#f29a3a" stroke-width="1.8"/>`}};
