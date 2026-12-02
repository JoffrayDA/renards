/* Café Frimousse : la vitre des Nuits de Noël (02/12/2026, Joffray : « fais-moi un décor de Noël de ouf », la vitre était celle
   de l'Hiver des saisons). Pendant une nuit (G.noel), outsideSVG (draw.js) prend ce dessin : nuit étoilée et aurore, lune,
   le traîneau de Barbe-Neige qui passe devant (une fois toutes les 18 s), montagnes et forêt sous la neige, village illuminé
   sur sa colline (maisons, chapelle, guirlandes), grand sapin de la place (pane 3) avec ses lumières qui clignotent et son étoile,
   cadeaux, bonhomme de neige, réverbère, neige qui tombe. Même cadre que les autres vitres : 600 × 200, la vitre va de x 84
   à 516 et de y 22 à 192, montants à 192, 300, 408 et traverse à y 60-67. Les animations sont dans `an`, hors du #wobble. */
function outsideNoel(){
  const R=rng(25),f=n=>n.toFixed(1),I=INK,l=(w=2)=>`stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const gr=(id,st)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:""}/>`).join("")}</linearGradient>`;
  const defs=gr("xn-sky",[[0,"#101a44"],[.55,"#2a3a78"],[1,"#5f6aa8"]])+gr("xn-mt",[[0,"#c9d6ee"],[1,"#8c9cc8"]])+gr("xn-hill",[[0,"#f4f8fe"],[1,"#cfdcef"]])
    +gr("xn-snow",[[0,"#ffffff"],[1,"#dbe6f5"]])+gr("xn-tree",[[0,"#3f7a56"],[1,"#2a5a40"]])+gr("xn-mist",[[0,"#c8d4f0",0],[.5,"#c8d4f0",.5],[1,"#c8d4f0",0]])
    +`<linearGradient id="xn-aur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6ff0c0" stop-opacity="0"/><stop offset=".4" stop-color="#6ff0c0" stop-opacity=".55"/><stop offset=".75" stop-color="#c79cf2" stop-opacity=".4"/><stop offset="1" stop-color="#c79cf2" stop-opacity="0"/></linearGradient>
    <radialGradient id="xn-glow"><stop offset="0" stop-color="#ffd970" stop-opacity=".8"/><stop offset="1" stop-color="#ffd970" stop-opacity="0"/></radialGradient>
    <radialGradient id="xn-moon"><stop offset="0" stop-color="#fff6d0" stop-opacity=".7"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></radialGradient>`;
  let st=`<rect width="600" height="200" fill="url(#xn-sky)"/>`,an="";
  // étoiles, aurore, lune
  st+=Array.from({length:46},()=>`<circle cx="${f(70+R()*460)}" cy="${f(16+R()*90)}" r="${f(.6+R()*1.1)}" fill="#fff" opacity="${f(.4+R()*.6)}"/>`).join("");
  an+=`<g opacity=".8"><animate attributeName="opacity" values=".55;.95;.55" dur="7s" repeatCount="indefinite"/><path d="M60 70 Q180 26 300 56 T560 40 L560 64 Q420 58 300 82 T60 96Z" fill="url(#xn-aur)"/><path d="M90 52 Q220 18 330 40 T560 22 L560 34 Q430 34 330 54 T90 64Z" fill="url(#xn-aur)" opacity=".6"/></g>`;
  an+=[[150,34],[262,46],[372,30],[486,80],[214,90]].map(([x,y],i)=>`<path d="M${x} ${y-5} L${x+1.2} ${y-1.2} L${x+5} ${y} L${x+1.2} ${y+1.2} L${x} ${y+5} L${x-1.2} ${y+1.2} L${x-5} ${y} L${x-1.2} ${y-1.2}Z" fill="#fff8d0"><animate attributeName="opacity" values=".2;1;.2" dur="${2+i*.4}s" begin="${i*.5}s" repeatCount="indefinite"/></path>`).join("");
  st+=`<circle cx="462" cy="42" r="48" fill="url(#xn-moon)"/><circle cx="462" cy="42" r="17" fill="#fff6d6" ${l(1.6)}/><circle cx="456" cy="37" r="3.4" fill="#efe2b4"/><circle cx="468" cy="47" r="4.6" fill="#efe2b4"/>`;
  // le traîneau de Barbe-Neige et ses deux rennes, en ombre chinoise, qui passe devant la lune de droite à gauche
  const deer=x=>`<g transform="translate(${x} 0)"><ellipse cx="0" cy="0" rx="8" ry="4"/><path d="M-6 0 l-3 7 M-3 1 l-1 7 M4 1 l2 7 M6 0 l4 6" stroke="#1d2550" stroke-width="1.6" stroke-linecap="round"/><path d="M-7 -2 l-4 -5 l-3 1 l2 3Z"/><path d="M-11 -7 l-2 -5 M-11 -7 l-5 -3 M-12 -9 l-3 -5" stroke="#1d2550" stroke-width="1.3" stroke-linecap="round"/></g>`;
  an+=`<g opacity="0"><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.03;.4;.45;1" dur="18s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="640 30;-160 52;-160 52" keyTimes="0;.45;1" dur="18s" repeatCount="indefinite"/>
    <g fill="#1d2550">${deer(-46)}${deer(-26)}<path d="M-18 1 Q-8 6 2 4" fill="none" stroke="#1d2550" stroke-width="1.2"/><path d="M0 0 Q2 -8 10 -8 H26 Q30 -14 34 -12 Q32 -2 30 4 H4 Q0 4 0 0Z"/><path d="M-2 8 H30 Q36 8 36 3" fill="none" stroke="#1d2550" stroke-width="1.8" stroke-linecap="round"/><circle cx="16" cy="-12" r="5"/><path d="M14 -16 l3 -6 l3 5Z"/></g>
    ${[0,1,2,3,4].map(i=>`<circle cx="${40+i*12}" cy="${2+i*1.5}" r="${1.8-i*.3}" fill="#fff2a8" opacity="${1-i*.18}"/>`).join("")}</g>`;
  // montagnes enneigées et forêt lointaine dans la brume
  st+=`<path d="M60 120 L120 80 L150 96 L210 64 L262 98 L320 78 L372 100 L430 74 L486 96 L540 82 L560 120Z" fill="url(#xn-mt)"/>`
    +`<path d="M210 64 L198 76 L210 74 L216 80 L222 73 L230 76Z M430 74 L418 86 L430 84 L436 90 L442 83 L450 86Z M120 80 L110 90 L120 88 L126 94 L132 88Z" fill="#fff"/>`;
  const pine=(x,y,h,c="#4a6f8a",snow=1)=>`<path d="M${f(x)} ${f(y-h)} L${f(x+h*.22)} ${f(y-h*.6)} H${f(x+h*.12)} L${f(x+h*.34)} ${f(y-h*.25)} H${f(x+h*.2)} L${f(x+h*.42)} ${f(y)} H${f(x-h*.42)} L${f(x-h*.2)} ${f(y-h*.25)} H${f(x-h*.34)} L${f(x-h*.12)} ${f(y-h*.6)} H${f(x-h*.22)}Z" fill="${c}"/>`
    +(snow?`<path d="M${f(x)} ${f(y-h)} L${f(x+h*.13)} ${f(y-h*.78)} Q${f(x)} ${f(y-h*.72)} ${f(x-h*.13)} ${f(y-h*.78)}Z M${f(x-h*.3)} ${f(y-h*.3)} Q${f(x)} ${f(y-h*.2)} ${f(x+h*.3)} ${f(y-h*.3)} L${f(x+h*.22)} ${f(y-h*.26)} Q${f(x)} ${f(y-h*.17)} ${f(x-h*.22)} ${f(y-h*.26)}Z" fill="#fff" opacity=".9"/>`:"");
  for(let x=70;x<540;x+=9+R()*8)st+=pine(x,124+R()*6,16+R()*10,"#5a7798");
  st+=`<rect x="60" y="110" width="500" height="30" fill="url(#xn-mist)"/>`;
  // la colline du village (à gauche), puis le village illuminé : maisons à colombages sous la neige, chapelle, guirlandes
  st+=`<path d="M60 150 Q120 116 200 120 Q260 124 300 142 V200 H60Z" fill="url(#xn-hill)"/>`;
  const house=(x,y,w,h,c,roof)=>{const r=roof||"#c0504a";let s=`<rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="${c}" ${l(1.4)}/>`;
    s+=`<rect x="${x+w*.62}" y="${y-h-12}" width="5" height="10" fill="#a8786a" ${l(1)}/>`;
    s+=`<path d="M${x-3} ${y-h+1} L${x+w/2} ${y-h-w*.42} L${x+w+3} ${y-h+1}Z" fill="${r}" ${l(1.4)}/><path d="M${x-3} ${y-h+1} L${x+w/2} ${y-h-w*.42} L${x+w+3} ${y-h+1} L${x+w} ${y-h+4} Q${x+w*.75} ${y-h} ${x+w/2} ${y-h-w*.36} Q${x+w*.25} ${y-h} ${x} ${y-h+4}Z" fill="#fff"/>`;
    const nw=Math.max(1,Math.floor(w/9));for(let i=0;i<nw;i++)s+=`<rect x="${f(x+3+i*(w-6)/nw+((w-6)/nw-5)/2)}" y="${y-h+5}" width="5" height="6" rx="1" fill="#ffd66b" stroke="${I}" stroke-width=".8"/>`;
    s+=`<rect x="${f(x+w/2-2.5)}" y="${y-8}" width="5" height="8" rx="2" fill="#7a4a32" stroke="${I}" stroke-width=".8"/><circle cx="${f(x+w/2)}" cy="${y-h+8}" r="${w*.7}" fill="url(#xn-glow)" opacity=".35"/>`;
    return s};
  const houses=[[92,146,18,16,"#f2dcc0"],[112,140,22,20,"#f6c9b0","#4f7a5c"],[160,132,18,18,"#f0e2c8"],[182,136,24,18,"#f2cfa8","#8a5a9a"],[212,138,18,16,"#f6dcbc"],[236,144,22,18,"#efc9a8","#4f6fa0"],[262,152,20,15,"#f6e0c4"]];
  st+=`<g>`;
  // la chapelle et son clocher, derrière les maisons
  st+=`<rect x="136" y="104" width="22" height="30" fill="#efe6da" ${l(1.4)}/><path d="M133 105 L147 92 L161 105Z" fill="#fff" ${l(1.4)}/><rect x="142" y="80" width="10" height="14" fill="#efe6da" ${l(1.2)}/><path d="M140 81 L147 66 L154 81Z" fill="#6a7fb0" ${l(1.2)}/><path d="M147 66 V60 M144.5 62.5 H149.5" stroke="#f2c45a" stroke-width="1.6"/><path d="M143 120 Q147 112 151 120 V134 H143Z" fill="#ffd66b" stroke="${I}" stroke-width="1"/><circle cx="147" cy="88" r="2.4" fill="#ffd66b" stroke="${I}" stroke-width=".8"/><circle cx="147" cy="118" r="22" fill="url(#xn-glow)" opacity=".4"/>`;
  st+=houses.map(([x,y,w,h,c,r])=>house(x,y,w,h,c,r)).join("")+`</g>`;
  const fume=houses.map(([x,y,w,h])=>[x+w*.62+2.5,y-h-14]);
  an+=fume.map(([x,y],i)=>[0,1].map(k=>`<circle cx="${f(x)}" cy="${f(y)}" r="2.6" fill="#e8eef8" opacity="0"><animate attributeName="opacity" values="0;.7;0" dur="3.6s" begin="${f(i*.45+k*1.8)}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;5 -18" dur="3.6s" begin="${f(i*.45+k*1.8)}s" repeatCount="indefinite"/></circle>`).join("")).join("");
  // guirlande de lumières entre les maisons
  const lights=(pts)=>{let s=`<path d="M${pts.map(p=>p.join(" ")).join(" L")}" fill="none" stroke="${I}" stroke-width=".9" opacity=".7"/>`,a="";
    for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1];for(let k=0;k<4;k++){const t=(k+.5)/4,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t+Math.sin(t*Math.PI)*3;
      a+=`<circle cx="${f(x)}" cy="${f(y+1.5)}" r="1.8" fill="${["#ff6b6b","#ffd66b","#7fd0ff","#9df29d"][(i*4+k)%4]}"><animate attributeName="opacity" values="1;.35;1" dur="${1.2+((i+k)%3)*.4}s" repeatCount="indefinite"/></circle>`}}
    return [s,a]};
  {const [s,a]=lights([[96,128],[124,118],[170,112],[194,116],[220,120],[247,124],[272,136]]);st+=s;an+=a}
  // le grand sapin de la place (dans le 3e carreau) : étages enneigés, guirlande dorée, boules ; lumières et étoile animées
  const TX=354,TB=178;
  st+=`<ellipse cx="${TX}" cy="${TB+2}" rx="52" ry="7" fill="#b9c8e2" opacity=".7"/><circle cx="${TX}" cy="${TB-50}" r="70" fill="url(#xn-glow)" opacity=".35"/>`;
  st+=`<rect x="${TX-5}" y="${TB-12}" width="10" height="14" fill="#8a5a3a" ${l(1.4)}/>`;
  const tiers=[[TB-6,46,30],[TB-30,38,28],[TB-52,30,26],[TB-72,22,24],[TB-88,13,20]];
  st+=tiers.map(([y,w,h])=>`<path d="M${TX} ${y-h} L${TX+w} ${y} Q${TX+w*.5} ${y+5} ${TX} ${y+2} Q${TX-w*.5} ${y+5} ${TX-w} ${y}Z" fill="url(#xn-tree)" ${l(1.6)}/><path d="M${TX-w*.82} ${y-1} Q${TX-w*.5} ${y+3} ${TX-w*.2} ${y} Q${TX} ${y+4} ${TX+w*.2} ${y} Q${TX+w*.5} ${y+3} ${TX+w*.82} ${y-1}" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`).join("");
  st+=[[TB-14,40],[TB-38,32],[TB-60,24],[TB-80,16]].map(([y,w])=>`<path d="M${TX-w} ${y-6} Q${TX} ${y+4} ${TX+w} ${y-10}" fill="none" stroke="#f2c45a" stroke-width="1.8" stroke-linecap="round"/>`).join("");
  st+=[[-30,-12,"#e0505a"],[22,-20,"#9ec3ef"],[-14,-42,"#f2c45a"],[18,-50,"#e0505a"],[-6,-66,"#c9a8ec"],[8,-84,"#e0505a"],[34,-8,"#f2c45a"],[-38,-4,"#9ec3ef"]].map(([dx,dy,c])=>`<circle cx="${TX+dx}" cy="${TB+dy}" r="3.6" fill="${c}" ${l(1)}/><circle cx="${TX+dx-1.2}" cy="${TB+dy-1.2}" r="1" fill="#fff" opacity=".8"/>`).join("");
  an+=Array.from({length:22},(_,i)=>{const t=i/22,y=TB-6-t*92,w=(1-t)*44+4,x=TX+(R()*2-1)*w*.8;return `<circle cx="${f(x)}" cy="${f(y)}" r="1.5" fill="${["#fff6b0","#ff8a8a","#8ad8ff","#fff6b0"][i%4]}"><animate attributeName="opacity" values="1;.2;1" dur="${f(.9+R()*1.2)}s" begin="${f(R())}s" repeatCount="indefinite"/></circle>`}).join("");
  an+=`<g><circle cx="${TX}" cy="${TB-114}" r="14" fill="url(#xn-glow)"><animate attributeName="r" values="11;17;11" dur="2s" repeatCount="indefinite"/></circle><path d="M${TX} ${TB-124} l3 6.4 7 .8 -5.2 4.8 1.4 7 -6.2 -3.6 -6.2 3.6 1.4 -7 -5.2 -4.8 7 -.8z" fill="#ffe680" ${l(1.4)}/></g>`;
  // les cadeaux au pied du sapin
  st+=[[TX-40,TB+2,14,11,"#e0505a","#f2c45a"],[TX-24,TB+4,11,9,"#9ec3ef","#fff"],[TX+22,TB+3,15,12,"#7fb06a","#e0505a"],[TX+40,TB+5,10,8,"#f6a5c8","#fff"]].map(([x,y,w,h,c,r])=>`<rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" rx="1.5" fill="${c}" ${l(1.2)}/><path d="M${x} ${y-h} V${y} M${x-w/2} ${y-h*.55} H${x+w/2}" stroke="${r}" stroke-width="1.8"/><path d="M${x} ${y-h} q-4 -5 -6 -1 q3 2 6 1 q4 -5 6 -1 q-3 2 -6 1" fill="${r}" stroke="${I}" stroke-width=".8"/>`).join("");
  // le sol enneigé devant, avec ses congères et ses sapins
  st+=`<path d="M60 172 Q150 160 250 168 Q350 176 450 164 Q520 158 560 166 V200 H60Z" fill="url(#xn-snow)" ${l(1.4)}/>`;
  st+=pine(104,182,40,"#3f6f52")+pine(126,186,28,"#4a7a5c")+pine(488,180,42,"#3f6f52")+pine(508,186,26,"#4a7a5c");
  // le bonhomme de neige (2e carreau, à côté du réverbère : le petit sapin de la salle cache le 4e)
  st+=`<g transform="translate(-176 2)"><g ${l(1.4)}><circle cx="446" cy="176" r="11" fill="#fff"/><circle cx="446" cy="160" r="8" fill="#fff"/><path d="M439 155 H453 L451 147 H441Z" fill="#3d3550"/><rect x="438" y="154" width="16" height="2.4" fill="#3d3550"/><path d="M439 166 q7 4 14 0 l-1 4 q-6 2 -12 0Z" fill="#e0505a"/><path d="M446 162 l5 1.5 -5 1Z" fill="#f2a35c"/></g><circle cx="443" cy="158.5" r="1" fill="${I}"/><circle cx="449" cy="158.5" r="1" fill="${I}"/><circle cx="446" cy="174" r="1.2" fill="${I}"/><circle cx="446" cy="179" r="1.2" fill="${I}"/><path d="M435 172 l-8 -6 M457 172 l8 -7" stroke="#7a4a32" stroke-width="1.6" stroke-linecap="round"/></g>`;
  st+=`<circle cx="236" cy="134" r="20" fill="url(#xn-glow)" opacity=".7"/><path d="M236 186 V138" stroke="${I}" stroke-width="2.6"/><path d="M236 186 V138" stroke="#3d4a6a" stroke-width="1.4"/><path d="M229 138 H243 L241 128 H231Z" fill="#ffe28a" ${l(1.3)}/><path d="M228 128 H244 L236 122Z" fill="#3d4a6a" ${l(1.2)}/><path d="M236 150 q-8 -2 -10 4 q6 2 10 -4 q8 -2 10 4 q-6 2 -10 -4" fill="#4f8a5c" stroke="${I}" stroke-width=".8"/><circle cx="236" cy="150" r="2" fill="#e0505a"/>`;
  // la neige qui tombe
  const fx=[fxPat("xn-s1",40,40,`<circle cx="8" cy="10" r="2.2" fill="#fff"/><circle cx="28" cy="30" r="1.6" fill="#fff"/>`,"6 40",5),fxPat("xn-s2",26,26,`<circle cx="6" cy="6" r="1.2" fill="#fff" opacity=".85"/>`,"-4 26",3.4)];
  return {defs:defs+fx.map(x=>x[0]).join(""),st,an:an+fx.map(x=>x[1]).join("")};
}
