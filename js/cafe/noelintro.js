/* Café Frimousse : animation d'ouverture des Nuits de Noël (9 s environ, demande de Joffray : « comme pour Halloween »), montrée une
   fois par an avant la feuille des nuits de Noël, et à revoir depuis cette feuille. On touche pour passer.
   Refaite le 01/12/2026 (Joffray : « pas terrible niveau graphisme ») : ciel de nuit et aurore, la lune se lève, montagnes et forêt
   sous la neige, le chalet du Café en rondins (neige sur le toit, fumée, fenêtres qui s'allument, guirlande du toit), le grand sapin
   qui s'illumine guirlande après guirlande jusqu'à l'étoile, le traîneau de Barbe-Neige tiré par Ramure qui passe devant la lune,
   les invités de Noël qui sautent dans la neige, puis le titre et une pluie de cadeaux et de sucres d'orge.
   Le décor du bas est un seul SVG large (-300 à 700) coupé au centre : sur téléphone on voit le milieu (0 à 400), sur un écran large
   les côtés (forêt, cabane, bonhomme de neige, luge). Mouvements en CSS (comme hwintro.js : les « begin » SMIL partent du
   chargement de la page) ; aucun filtre SVG sur ce qui bouge. */
function noelIntro(done){
  const old=$("noelintro");if(old)old.remove();
  const el=document.createElement("div");el.id="noelintro";el.setAttribute("role","button");el.setAttribute("aria-label","Les nuits de Noël : touche pour continuer");
  const r=rng(47),f2=n=>n.toFixed(1),I=INK;
  // ciel : étoiles qui scintillent, quelques grandes étoiles à quatre branches
  let stars="";
  for(let i=0;i<60;i++)stars+=`<circle cx="${f2(r()*400)}" cy="${f2(r()*460)}" r="${f2(.6+r()*1.3)}" fill="#fff8e0" style="animation-delay:${f2(r()*2.4)}s"/>`;
  for(let i=0;i<7;i++){const x=f2(20+r()*360),y=f2(20+r()*300),k=f2(2.4+r()*2);stars+=`<path d="M${x} ${y-k*2} Q${x} ${y} ${+x+k*2} ${y} Q${x} ${y} ${x} ${+y+k*2} Q${x} ${y} ${x-k*2} ${y} Q${x} ${y} ${x} ${y-k*2}Z" fill="#fffbe8" style="animation-delay:${f2(r()*2.4)}s"/>`}
  // la neige tombe pendant toute l'animation (flocons doux, trois tailles)
  let flakes="";
  for(let i=0;i<54;i++){const s=i%7===0?8:i%3===0?5:3;flakes+=`<i class="ni-flake" style="left:${f2(r()*100)}%;width:${s}px;height:${s}px;animation-duration:${f2(s>6?6+r()*2:8+r()*6)}s;animation-delay:-${f2(r()*12)}s;--dx:${f2(r()*50-25)}px;opacity:${s>6?.95:.75}"></i>`}
  // la pluie de cadeaux et de sucres d'orge quand le titre arrive
  const gift=(c,b)=>`<svg viewBox="0 0 30 30" aria-hidden="true"><g stroke="${I}" stroke-width="2" stroke-linejoin="round"><rect x="4" y="11" width="22" height="16" rx="2" fill="${c}"/><rect x="2" y="7" width="26" height="6" rx="2" fill="${c}"/><path d="M15 7 V27" stroke="${b}" stroke-width="4"/><path d="M15 7 V27 M2 10 H28" fill="none"/></g><path d="M15 7 q-8 -7 -9 -1 q2 2 9 1 q8 -7 9 -1 q-2 2 -9 1Z" fill="${b}" stroke="${I}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  let gifts="";
  for(let i=0;i<16;i++)gifts+=`<div class="hi-candy ni-gift" style="left:${f2(4+r()*88)}%;width:${f2(6+r()*4)}vmin;animation-delay:${f2(6+r()*.9)}s;--rot:${Math.round(r()*540-270)}deg">${i%3?gift(["#e0505a","#7fb06a","#9ec3ef","#c9a8ec"][i%4],["#f2c45a","#fffaf2"][i%2]):sucreSVG}</div>`;

  // le traîneau : patins dorés à volute, caisse rouge à filets d'or, hotte de cadeaux, rênes jusqu'à Ramure
  const sleigh=`<div class="ni-sleigh"><div class="ni-sl-in">
    <div class="ni-sl-fox ni-ram">${foxSVG(FOX.ramure,{pose:"walk",frame:1})}</div>
    <svg class="ni-sl-body" viewBox="0 0 140 76" overflow="visible" aria-hidden="true"><g stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 34 Q4 36 -14 46" fill="none" stroke="${I}" stroke-width="3.4"/><path d="M20 34 Q4 36 -14 46" fill="none" stroke="#c0453f" stroke-width="1.6"/>
      <path d="M38 50 V64 M104 50 V64" stroke="${I}" stroke-width="5"/><path d="M38 50 V64 M104 50 V64" stroke="#e0b040" stroke-width="2.4"/>
      <path d="M16 66 H120 Q134 66 134 54 M16 66 Q4 66 4 57 Q4 48 12 50 Q17 52 13 57" fill="none" stroke="${I}" stroke-width="7"/>
      <path d="M16 66 H120 Q134 66 134 54 M16 66 Q4 66 4 57 Q4 48 12 50 Q17 52 13 57" fill="none" stroke="#f2c45a" stroke-width="3.6"/>
      <path d="M104 26 Q100 6 114 2 Q128 0 128 16 Q128 26 120 28Z" fill="#a8744a" stroke="${I}" stroke-width="2.6"/>
      <rect x="104" y="-6" width="13" height="12" rx="2" fill="#7fb06a" stroke="${I}" stroke-width="2"/><path d="M110.5 -6 V6" stroke="#f2c45a" stroke-width="2.6"/>
      <rect x="117" y="-1" width="11" height="10" rx="2" fill="#9ec3ef" stroke="${I}" stroke-width="2"/><path d="M122.5 -1 V9" stroke="#e0505a" stroke-width="2.4"/>
      <path d="M22 52 Q16 32 22 22 Q36 30 54 30 H104 Q118 28 124 12 Q138 30 128 52Z" fill="#d9414b" stroke="${I}" stroke-width="3"/>
      <path d="M24 46 H126" stroke="#f2c45a" stroke-width="2.6"/><path d="M24 30 Q36 34 54 34 H104 Q116 32 122 20" fill="none" stroke="#f2c45a" stroke-width="2"/>
      <path d="M44 40 q6 -6 12 0 q-6 4 -12 0Z M86 40 q6 -6 12 0 q-6 4 -12 0Z" fill="#f2c45a" stroke="${I}" stroke-width="1.2"/><circle cx="71" cy="40" r="3" fill="#f2c45a" stroke="${I}" stroke-width="1.2"/>
      <path d="M118 28 Q122 40 120 50" fill="none" stroke="#a8303a" stroke-width="2"/></g></svg>
    <div class="ni-sl-fox ni-bn">${foxSVG(FOX.barbeneige,{pose:"happy"})}</div></div>
    <div class="ni-trail"></div>${[0,1,2,3,4,5].map(i=>`<i class="ni-spark" style="left:${100+i*13}%;top:${55+(i%2?10:-6)+i*2}%;animation-delay:${f2(i*.12)}s"></i>`).join("")}</div>`;

  // un sapin : trois étages, la neige sur chaque étage ; sans contour au loin, avec contour devant
  const fir=(x,y,s,c,sn,ink)=>`<g transform="translate(${x} ${y}) scale(${s})"${ink?` stroke="${I}" stroke-width="${f2(2.6/s)}" stroke-linejoin="round"`:""}>${ink?`<rect x="-4" y="6" width="8" height="10" fill="#6a4026"/>`:""}<path d="M0 -72 L17 -44 H9 L25 -18 H14 L31 8 H-31 L-14 -18 H-25 L-9 -44 H-17Z" fill="${c}"/>`
    +`<path d="M0 -72 L7 -61 Q0 -57 -7 -61Z M-17 -44 Q0 -37 17 -44 L12 -51 Q0 -46 -12 -51Z M-25 -18 Q0 -9 25 -18 L19 -26 Q0 -19 -19 -26Z M-31 8 Q0 17 31 8 L25 0 Q0 8 -25 0Z" fill="${sn}" stroke="none"/></g>`;
  // montagnes : deux rangées, le sommet enneigé (la neige suit les deux pentes)
  const range=(pk,base,col,cap)=>{let d=`M-320 ${base}`;pk.forEach(([x,y])=>d+=` L${x} ${y}`);d+=` L720 ${base} V360 H-320Z`;let caps="";
    pk.forEach(([x,y],i)=>{const a=pk[i-1]||[x-90,base],b=pk[i+1]||[x+90,base];if(y>=base-30)return;const t=.3,ax=x+(a[0]-x)*t,ay=y+(a[1]-y)*t,bx=x+(b[0]-x)*t,by=y+(b[1]-y)*t;
      caps+=`M${x} ${y} L${f2(bx)} ${f2(by)} L${f2(x+(bx-x)*.6)} ${f2(by-4)} L${f2(x+(bx-x)*.3)} ${f2(by+3)} L${x} ${f2(by-2)} L${f2(x+(ax-x)*.35)} ${f2(ay+3)} L${f2(x+(ax-x)*.65)} ${f2(ay-3)} L${f2(ax)} ${f2(ay)}Z `});
    return `<path d="${d}" fill="${col}"/><path d="${caps}" fill="${cap}"/>`};
  const far=range([[-300,140],[-230,70],[-160,118],[-80,52],[0,112],[80,66],[150,104],[230,38],[310,100],[380,58],[460,108],[540,46],[620,100],[700,70]],150,"#5a64a4","#dfe6ff");
  const near=range([[-300,170],[-200,120],[-120,150],[-40,104],[40,150],[120,118],[200,152],[290,112],[360,150],[440,116],[520,150],[600,108],[700,150]],178,"#46518e","#c9d4f4");
  // forêt : deux rangées de sapins bleutés, plus quelques lumières de village au loin
  let forest="";
  for(let x=-310;x<720;x+=17+r()*10)forest+=fir(f2(x),f2(196+r()*8),f2(.42+r()*.16),"#2f4a78","#b9c6e8",0);
  for(let x=-300;x<720;x+=22+r()*12)if(x<10||x>390||r()<.35)forest+=fir(f2(x),f2(222+r()*8),f2(.55+r()*.2),"#2a5562","#d6e2f4",0);
  const village=[[-150,170],[-140,172],[-128,168],[455,168],[466,171],[478,166],[60,176],[72,178]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#ffd98a" class="ni-vl" style="animation-delay:${f2(1.4+i*.15)}s"/>`).join("");

  // le grand sapin : guirlandes qui s'allument l'une après l'autre, boules, étoile qui éclate en rayons
  const swags=[[[-15,-47],[0,-41],[15,-45]],[[-23,-21],[0,-13],[23,-19]],[[-30,4],[0,13],[30,6]]];
  let garl="",bulbs="",k=0;
  swags.forEach(([a,m,b])=>{garl+=`<path d="M${a[0]} ${a[1]} Q${m[0]} ${m[1]+5} ${b[0]} ${b[1]}" fill="none" stroke="#f2c45a" stroke-width=".9"/>`;
    for(let t=.08;t<.95;t+=.17){const x=(1-t)*(1-t)*a[0]+2*t*(1-t)*m[0]+t*t*b[0],y=(1-t)*(1-t)*a[1]+2*t*(1-t)*(m[1]+5)+t*t*b[1];
      bulbs+=`<circle class="ni-lt" cx="${f2(x)}" cy="${f2(y+1)}" r="1.9" fill="${["#ffe08a","#ff9aae","#a8e2ff","#b8f0a0"][k%4]}" stroke="${I}" stroke-width=".5" style="animation-delay:${f2(3.3+k*.07)}s,${f2(4.4+k*.07)}s"/>`;k++}});
  const balls=[[-6,-55,"#e0505a"],[7,-30,"#f2c45a"],[-12,-30,"#9ec3ef"],[16,-5,"#e0505a"],[-4,-3,"#c9a8ec"],[-20,-6,"#f2c45a"],[22,17,"#9ec3ef"],[-24,18,"#e0505a"],[4,20,"#f2c45a"]]
    .map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="2.8" fill="${c}" stroke="${I}" stroke-width=".7"/><circle cx="${x-.9}" cy="${y-.9}" r=".8" fill="#fff" stroke="none"/>`).join("");
  const burst=Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<path d="M${f2(Math.cos(a)*11)} ${f2(-80+Math.sin(a)*11)} L${f2(Math.cos(a)*(i%2?17:22))} ${f2(-80+Math.sin(a)*(i%2?17:22))}" stroke="#fff3a8" stroke-width="1.4" stroke-linecap="round"/>`}).join("");
  const tree=`<g class="ni-tree" transform="translate(92 296) scale(2.45)"><g stroke="${I}" stroke-width="1.1" stroke-linejoin="round">
      <rect x="-5" y="6" width="10" height="12" fill="#7a4a2e"/><path d="M0 -72 L17 -44 H9 L25 -18 H14 L31 8 H-31 L-14 -18 H-25 L-9 -44 H-17Z" fill="#2f7050"/></g>
      <path d="M-4 -66 L-12 -46 M-8 -40 L-20 -20 M-12 -14 L-26 6" stroke="#3f8f62" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M0 -72 L7 -61 Q0 -57 -7 -61Z M-17 -44 Q0 -37 17 -44 L12 -51 Q0 -46 -12 -51Z M-25 -18 Q0 -9 25 -18 L19 -26 Q0 -19 -19 -26Z M-31 8 Q0 17 31 8 L25 0 Q0 8 -25 0Z" fill="#f4f8ff"/>
      ${garl}${balls}${bulbs}
      <g class="ni-burst">${burst}</g><circle class="ni-halo" cx="0" cy="-80" r="16" fill="url(#ni-hal)"/>
      <path class="ni-star" d="M0 -88 l2.5 5.2 5.7.8 -4.1 4 1 5.6 -5.1 -2.7 -5.1 2.7 1 -5.6 -4.1 -4 5.7 -.8z" fill="#ffe680" stroke="${I}" stroke-width="1" stroke-linejoin="round"/></g>`;
  const presents=[[52,292,"#e0505a","#f2c45a",16,12],[70,296,"#7fb06a","#fffaf2",14,10],[118,293,"#9ec3ef","#e0505a",15,11],[134,297,"#c9a8ec","#f2c45a",11,8]]
    .map(([x,y,c,b,w,h])=>`<g stroke="${I}" stroke-width="2" stroke-linejoin="round"><rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" rx="1.5" fill="${c}"/><path d="M${x} ${y-h} V${y}" stroke="${b}" stroke-width="3"/><path d="M${x} ${y-h} q-6 -6 -7 -1 q2 2 7 1 q6 -6 7 -1 q-2 2 -7 1Z" fill="${b}" stroke-width="1.4"/></g>`).join("");

  // le chalet du Café : rondins, pignon, toit enneigé, cheminée qui fume, fenêtres chaudes, couronne sur la porte, guirlande du toit
  let logs="";for(let y=214;y<284;y+=10)logs+=`<path d="M230 ${y} H370" stroke="#8f5f3a" stroke-width="1.6"/>`;
  let ends="";for(let y=212;y<286;y+=10)ends+=`<circle cx="228" cy="${y}" r="4.4"/><circle cx="372" cy="${y}" r="4.4"/>`;
  let gab="";for(let y=166;y<206;y+=9){const hw=(y-150)*72/56;gab+=`<path d="M${f2(300-hw+3)} ${y} H${f2(300+hw-3)}" stroke="#8f5f3a" stroke-width="1.4"/>`}
  const roofPts=[];for(let i=0;i<=16;i++){const t=i/16,x=208+t*184,y=t<.5?214-(t*2)*76:138+((t-.5)*2)*76;roofPts.push([x,y+5+Math.sin(t*Math.PI*8)*1.2])}
  const eave=roofPts.map(([x,y],i)=>`<circle class="ni-lt" cx="${f2(x)}" cy="${f2(y)}" r="3" fill="${["#ffe08a","#ff9aae","#a8e2ff","#b8f0a0"][i%4]}" stroke="${I}" stroke-width="1.2" style="animation-delay:${f2(1.7+i*.05)}s,${f2(2.6+i*.05)}s"/>`).join("");
  let drips="";for(let i=1;i<16;i++){const t=i/16,x=206+t*188,y=(t<.5?212-(t*2)*82:130+((t-.5)*2)*82)+5;if(i!==8)drips+=`<path d="M${f2(x-2.4)} ${f2(y-2)} Q${f2(x)} ${f2(y+5+(i%3)*2)} ${f2(x+2.4)} ${f2(y-2)}Z"/>`}
  const smoke=[0,1,2].map(i=>`<circle class="ni-smoke" cx="345" cy="128" r="${8+i*2}" fill="url(#ni-smk)" style="animation-delay:${f2(1.2+i*.9)}s"/>`).join("");
  const win=x=>`<circle cx="${x}" cy="238" r="24" fill="#ffd27a" opacity=".18" class="ni-wglow"/><rect class="ni-win" x="${x-13}" y="226" width="26" height="24" rx="3" fill="#ffd27a" stroke="${I}" stroke-width="2.6"/>
    <path d="M${x} 227 V249 M${x-12} 238 H${x+12}" stroke="#8a5a3a" stroke-width="2.4"/><rect x="${x-16}" y="248" width="32" height="5" rx="2.5" fill="#f8fbff" stroke="${I}" stroke-width="2"/>`;
  const cafe=`<g class="ni-cafe">
    <ellipse cx="300" cy="296" rx="96" ry="9" fill="#ffd27a" opacity=".28"/>
    ${smoke}<g stroke="${I}" stroke-width="2.6"><rect x="337" y="138" width="16" height="40" fill="#a04a3a"/><path d="M337 150 H353 M337 162 H353 M345 138 V150 M341 150 V162 M349 162 V174" stroke="#7a3028" stroke-width="1.2"/><rect x="333" y="132" width="24" height="8" rx="4" fill="#f8fbff"/></g>
    <g stroke="${I}" stroke-width="3" stroke-linejoin="round"><path d="M228 206 L300 150 L372 206Z" fill="#b9814f"/><rect x="228" y="204" width="144" height="84" fill="#b9814f"/></g>
    ${gab}${logs}<g fill="#d8a46c" stroke="${I}" stroke-width="1.6">${ends}</g>
    <circle cx="300" cy="182" r="11" fill="#ffd27a" stroke="${I}" stroke-width="2.4" class="ni-win"/><path d="M300 171 V193 M289 182 H311" stroke="#8a5a3a" stroke-width="2"/>
    ${win(254)}${win(346)}
    <rect x="273" y="208" width="54" height="16" rx="3" fill="#efcf9c" stroke="${I}" stroke-width="2.2"/><text x="300" y="220.5" text-anchor="middle" font-family="'Mochiy Pop One',sans-serif" font-size="10" fill="#8a3a3a">Café</text>
    <path d="M286 290 V252 Q300 234 314 252 V290Z" fill="#c0453f" stroke="${I}" stroke-width="2.6"/><path d="M300 240 V290" stroke="#9a3530" stroke-width="1.4"/><circle cx="309" cy="272" r="1.8" fill="#f2c45a"/>
    <circle cx="300" cy="256" r="7" fill="none" stroke="${I}" stroke-width="6"/><circle cx="300" cy="256" r="7" fill="none" stroke="#4f8a5a" stroke-width="3.6"/><path d="M300 262 l-4 4 M300 262 l4 4" stroke="#e0505a" stroke-width="2.4" stroke-linecap="round"/><circle cx="300" cy="262" r="2.2" fill="#e0505a"/>
    <path d="M206 216 L300 136 L394 216" fill="none" stroke="${I}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M206 216 L300 136 L394 216" fill="none" stroke="#7a3a3a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M202 210 L300 127 L398 210" fill="none" stroke="${I}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M202 210 L300 127 L398 210" fill="none" stroke="#f8fbff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <g fill="#f8fbff" stroke="${I}" stroke-width="1.4">${drips}</g>
    <path d="M${roofPts.map(([x,y])=>f2(x)+" "+f2(y)).join(" L")}" fill="none" stroke="#2f4030" stroke-width="1"/>${eave}
    <g transform="translate(328 270)" stroke="${I}" stroke-width="1.6"><path d="M0 -14 V-20" /><rect x="-5" y="-14" width="10" height="13" rx="2" fill="#ffe08a" class="ni-win"/><path d="M-6 -14 H6 L4 -17 H-4Z" fill="#5b4250"/></g></g>`;
  // réverbère entre le sapin et le café
  const lamp=x=>`<g transform="translate(${x} 296)"><circle cy="-62" r="16" fill="#ffe08a" opacity=".22" class="ni-lglow"/><g stroke="${I}" stroke-width="2.4" stroke-linejoin="round"><path d="M0 0 V-52" stroke-width="5"/><path d="M0 0 V-52" stroke="#3d4560" stroke-width="2.4"/><rect x="-7" y="-70" width="14" height="16" rx="2" fill="#ffe08a"/><path d="M-9 -70 H9 L5 -76 H-5Z" fill="#3d4560"/></g><ellipse cx="0" cy="-77" rx="7" ry="2.6" fill="#f8fbff"/></g>`;
  const snowman=(x,y)=>`<g transform="translate(${x} ${y})" stroke="${I}" stroke-width="2.4"><circle cy="-14" r="15" fill="#f8fbff"/><circle cy="-38" r="11" fill="#f8fbff"/><circle cx="-4" cy="-40" r="1.4" fill="${I}" stroke="none"/><circle cx="4" cy="-40" r="1.4" fill="${I}" stroke="none"/><path d="M0 -36 l9 2 -9 2Z" fill="#f0903a" stroke-width="1.2"/><path d="M-10 -29 Q0 -25 10 -29" stroke="#e0505a" stroke-width="5" fill="none"/><path d="M-9 -47 H9 M-6 -47 V-56 H6 V-47" fill="#3d3550" stroke-width="2"/></g>`;
  const cabin=`<g transform="translate(-190 244) scale(.6)" stroke="${I}" stroke-width="3"><rect x="-40" y="-34" width="80" height="40" fill="#9a6a44"/><path d="M-50 -30 L0 -66 L50 -30" fill="none" stroke="#f8fbff" stroke-width="12" stroke-linecap="round"/><rect x="-26" y="-24" width="16" height="14" fill="#ffd27a" class="ni-win"/><rect x="10" y="-24" width="16" height="14" fill="#ffd27a" class="ni-win"/></g>`;
  const sled=`<g transform="translate(-60 300)" stroke="${I}" stroke-width="2.4"><path d="M-26 -4 H24 Q32 -4 32 -12" fill="none" stroke-width="3"/><rect x="-22" y="-16" width="40" height="8" rx="2" fill="#c0453f"/><path d="M-14 -8 V-4 M10 -8 V-4"/></g>`;
  let sparkle="";for(let i=0;i<14;i++)sparkle+=`<circle class="ni-gl" cx="${f2(-280+r()*960)}" cy="${f2(300+r()*50)}" r="1.2" fill="#fff" style="animation-delay:${f2(r()*3)}s"/>`;

  const ground=`<svg viewBox="-300 0 1000 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><linearGradient id="ni-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d3f4" stop-opacity="0"/><stop offset="1" stop-color="#c9d3f4" stop-opacity=".45"/></linearGradient>
      <radialGradient id="ni-hal"><stop offset="0" stop-color="#fff3a8" stop-opacity=".9"/><stop offset=".45" stop-color="#ffe680" stop-opacity=".35"/><stop offset="1" stop-color="#ffe680" stop-opacity="0"/></radialGradient><radialGradient id="ni-smk"><stop offset="0" stop-color="#eef2fb" stop-opacity=".85"/><stop offset="1" stop-color="#eef2fb" stop-opacity="0"/></radialGradient>
      <linearGradient id="ni-snw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f9ff"/><stop offset="1" stop-color="#dfe7f7"/></linearGradient></defs>
    <g class="ni-far">${far}<rect x="-320" y="100" width="1040" height="60" fill="url(#ni-mist)"/>${near}${village}<rect x="-320" y="150" width="1040" height="40" fill="url(#ni-mist)"/></g>
    <path d="M-320 200 Q-100 186 100 198 Q300 188 720 200 V360 H-320Z" fill="#cdd8f0"/>
    <g class="ni-forest">${forest}</g>
    <path d="M-320 236 Q-100 226 100 234 Q300 224 720 236 V360 H-320Z" fill="#dde5f6"/>
    ${cabin}
    <g class="ni-near">${fir(-250,300,1.3,"#2d6a4c","#f4f8ff",1)}${fir(-130,296,1.05,"#2f7050","#f4f8ff",1)}${fir(440,298,1.15,"#2f7050","#f4f8ff",1)}${fir(600,300,1.4,"#2d6a4c","#f4f8ff",1)}${fir(530,292,.8,"#356f54","#f4f8ff",1)}${fir(-30,290,.7,"#356f54","#f4f8ff",1)}</g>
    ${tree}${cafe}${lamp(186)}${lamp(-90)}${lamp(500)}
    <path d="M-320 290 Q-150 278 0 290 Q130 300 220 290 Q330 280 430 292 Q560 302 720 288 V360 H-320Z" fill="url(#ni-snw)"/>
    <path d="M120 312 q6 -3 12 0 M150 322 q6 -3 12 0 M180 332 q6 -3 12 0 M210 342 q6 -3 12 0" stroke="#c6d2ea" stroke-width="3" stroke-linecap="round" fill="none"/>
    ${presents}${snowman(400,302)}${sled}${sparkle}</svg>`;

  // les invités de Noël (Barbe-Neige et Ramure sont dans le traîneau)
  const crew=["grelot","paillette","guimauve","bouleneige"].map((id,i)=>`<div class="hi-fox" style="animation-delay:${f2(4.8+[.2,0,0,.2][i])}s"><div style="animation-delay:-${f2(i*.37)}s">${foxSVG(FOX[id],{pose:"happy"})}</div></div>`).join("");
  const holly=`<svg class="ni-holly" viewBox="-30 -12 60 22" aria-hidden="true"><g stroke="${I}" stroke-width="1.6" stroke-linejoin="round"><path d="M0 0 q-10 -10 -24 -6 q4 3 1 7 q9 5 23 -1Z" fill="#4f8a5a"/><path d="M0 0 q10 -10 24 -6 q-4 3 -1 7 q-9 5 -23 -1Z" fill="#5ea86c"/><circle cx="-3" cy="-2" r="4" fill="#e0505a"/><circle cx="3.6" cy="-2.6" r="4" fill="#e0505a"/><circle cx="0" cy="3" r="4" fill="#e0505a"/></g><circle cx="-4" cy="-3.4" r="1.2" fill="#fff"/><circle cx="2.6" cy="-4" r="1.2" fill="#fff"/></svg>`;
  el.innerHTML=`<svg class="hi-bg" viewBox="0 0 400 700" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs><linearGradient id="ni-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1236"/><stop offset=".45" stop-color="#1c2a66"/><stop offset=".75" stop-color="#3d4a92"/><stop offset="1" stop-color="#8a7ab8"/></linearGradient>
</defs>
      <rect width="400" height="700" fill="url(#ni-sky)"/><g class="hi-stars">${stars}</g>
</svg>
    <svg class="ni-aursvg" viewBox="-40 70 480 260" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="ni-aur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cf2c0" stop-opacity="0"/><stop offset=".55" stop-color="#7cf2c0" stop-opacity=".5"/><stop offset="1" stop-color="#5fd0e8" stop-opacity="0"/></linearGradient>
        <linearGradient id="ni-aur2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d79cf2" stop-opacity="0"/><stop offset=".6" stop-color="#d79cf2" stop-opacity=".35"/><stop offset="1" stop-color="#d79cf2" stop-opacity="0"/></linearGradient></defs><g class="ni-aurora"><path d="M-240 160 Q60 80 160 130 Q260 180 340 110 Q400 70 640 100 L640 230 Q360 200 300 250 Q200 300 120 240 Q40 190 -240 260Z" fill="url(#ni-aur)"/>
        <path d="M-240 250 Q80 190 200 230 Q320 270 640 200 L640 280 Q320 330 200 300 Q80 270 -240 320Z" fill="url(#ni-aur2)"/></g></svg>
    <svg class="hi-moon ni-moon" viewBox="-80 -80 160 160" aria-hidden="true"><circle r="76" fill="#fff6d0" opacity=".12"/><circle r="60" fill="#fff6d0" opacity=".18"/><circle r="46" fill="#fff8dc"/><circle cx="-16" cy="-12" r="8" fill="#efe2b8" opacity=".7"/><circle cx="14" cy="16" r="5" fill="#efe2b8" opacity=".7"/><circle cx="18" cy="-18" r="3.4" fill="#efe2b8" opacity=".6"/></svg>
    ${sleigh}
    <div class="hi-title ni-title"><b>Les nuits<br>de Noël</b>${holly}<span>Au Café Frimousse, jusqu'au 6 janvier</span><small class="hi-tap">Touche pour continuer</small></div>
    ${gifts}
    <div class="ni-ground">${ground}<div class="hi-crew ni-crew">${crew}</div></div>
    <div class="ni-snow">${flakes}</div>`;
  document.body.appendChild(el);
  if(MUSIC.jingle)MUSIC.jingle("noelintro");
  let gone=false;const end=()=>{if(gone)return;gone=true;if(MUSIC.jingleEnd)MUSIC.jingleEnd();el.classList.add("hi-out");setTimeout(()=>{el.remove();if(done)done()},350)};
  el.addEventListener("click",end);
}
