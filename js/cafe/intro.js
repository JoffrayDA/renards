/* Café Frimousse : l'intro du jeu (02/12/2026, retours d'un testeur : « je savais pas c'était quoi le jeu principal »).
   Jouée une fois, au premier lancement du Café, avant le prénom (S.frIntro) ; on la revoit depuis l'accueil (cafe.html?intro=1).
   On touche pour passer. Allongée le même jour (Joffray : « elle pourrait être plus longue ») :
   0. 0-6 s : la façade, la porte marquée « Fermé » ; Roussette sort, la porte se referme, elle retourne le panneau : « Ouvert »
   1. 6-12 s : la salle (agrandie en haut et en bas, sans sapin ni citrouilles : PLAIN dans draw.js), trois clients entrent
      ensemble sans se marcher dessus, commandent, paient
   2. 12-17 s : trois cartes postales des vitres des quartiers, Petite Italie, Paris, Kyoto, avec leur hôte
   3. 17-22 s : les fêtes : la Nuit des citrouilles et Noël, avec leurs invités
   4. 22-27 s : le refuge le soir (maison en rondins, mare, lanternes), Roussette rentre, les autres l'accueillent
   5. 27 s : le logo, « Touche pour commencer ».
   Les légendes sont en bas de l'écran, sans points de suspension. Les dessins du jeu (bgSVG, counterSVG, outsideIt/Pa/Ky,
   foxSVG) ont leurs ids préfixés pour ne pas se mélanger avec la salle déjà dessinée dans la page, et sans le filtre #wobble
   (rien ne doit être recalculé à chaque image). Mouvements en CSS ; les temps sont ceux du jingle frintro (music.js). */
const FR_Q=new URLSearchParams(location.search).get("intro");
let frDone=false;
// la première fois (partie neuve), ou demandée depuis l'accueil
const frWant=()=>!frDone&&(!!FR_Q||!S.named&&!S.frIntro);
// début de chaque scène (secondes)
const FR_T=[0,6.2,12.6,17.4,22.4,27];
function frIntro(done){
  frDone=true;S.frIntro=1;save();
  const old=$("frintro");if(old)old.remove();
  let n=0;const pre=s=>{const p="fi"+(n++)+"-";return s.replace(/ filter="url\(#wobble\)"/g,"").replace(/id="([^"]+)"/g,`id="${p}$1"`).replace(/url\(#([^)]+)\)/g,`url(#${p}$1)`).replace(/href="#([^"]+)"/g,`href="#${p}$1"`)};
  const fox=(id,o={})=>FOX[id]?foxSVG(FOX[id],{pose:"happy",...o}):"";
  const T=FR_T,I=INK,f1=v=>v.toFixed(1),sec=v=>f1(v)+"s";
  const L=(w=2.4)=>`stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const el=document.createElement("div");el.id="frintro";el.setAttribute("role","button");el.setAttribute("aria-label","Présentation du jeu : touche pour passer");

  // 0. la façade du café, le matin
  const front=(()=>{const r=rng(9);
    let s=`<defs><linearGradient id="ff-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93cdef"/><stop offset=".65" stop-color="#d6eef6"/><stop offset="1" stop-color="#fdebd3"/></linearGradient>
      <linearGradient id="ff-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8ea"/><stop offset="1" stop-color="#f1d9bd"/></linearGradient>
      <linearGradient id="ff-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ee8c72"/><stop offset="1" stop-color="#c95f52"/></linearGradient>
      <linearGradient id="ff-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0bd"/><stop offset="1" stop-color="#f7bc6c"/></linearGradient>
      <linearGradient id="ff-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6a6"/><stop offset="1" stop-color="#e9a868"/></linearGradient>
      <linearGradient id="ff-pave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eadcc8"/><stop offset="1" stop-color="#d8c2a6"/></linearGradient>
      <radialGradient id="ff-sun"><stop offset="0" stop-color="#fff6cf"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></radialGradient>
      <radialGradient id="ff-tree" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#a6d68c"/><stop offset="1" stop-color="#5f9a5a"/></radialGradient></defs>
      <rect width="400" height="480" fill="url(#ff-sky)"/><circle cx="338" cy="62" r="70" fill="url(#ff-sun)"/><circle cx="338" cy="62" r="20" fill="#fff6d0" ${L(2)}/>`;
    const cloud=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" ${L(2)}><path d="M-34 8 Q-38 -6 -22 -8 Q-18 -24 0 -20 Q14 -30 26 -14 Q42 -14 38 8Z"/></g>`;
    s+=`<g class="fr-cloud">${cloud(70,60,1)}${cloud(250,34,.7)}</g>`;
    // arbres de chaque côté, derrière la maison
    [[18,300,58],[384,290,62],[352,330,40]].forEach(([x,y,R])=>s+=`<path d="M${x-5} ${y+R*.6} V${y+R+90}" stroke="#8a5a3a" stroke-width="12"/><circle cx="${x}" cy="${y}" r="${R}" fill="url(#ff-tree)" ${L(2.2)}/><path d="M${x-R*.5} ${y-R*.3} q${R*.2} ${-R*.25} ${R*.45} ${-R*.2}" fill="none" stroke="#c8ebb0" stroke-width="3" stroke-linecap="round"/>`);
    // cheminée, puis le toit à deux pentes et le pignon à colombages
    s+=`<rect x="270" y="58" width="30" height="70" fill="#d9a184" ${L()}/><rect x="264" y="52" width="42" height="12" rx="3" fill="#c98a6e" ${L()}/>`;
    s+=`<path d="M64 168 L200 64 L336 168Z" fill="url(#ff-wall)" ${L()}/>`;
    s+=`<path d="M130 116 V168 M270 116 V168 M200 64 V96 M98 142 L130 116 M302 142 L270 116" stroke="#8a5a3a" stroke-width="6" stroke-linecap="round"/>`;
    s+=`<circle cx="200" cy="124" r="22" fill="url(#ff-glass)" ${L(2.6)}/><path d="M200 102 V146 M178 124 H222" stroke="#8a5a3a" stroke-width="4"/><circle cx="200" cy="124" r="22" fill="none" stroke="#8a5a3a" stroke-width="5"/>`;
    s+=`<path d="M22 182 L200 36 L378 182 L358 186 L200 62 L42 186Z" fill="url(#ff-roof)" ${L(2.8)}/>`;
    for(let i=1;i<6;i++){const k=i/6;s+=`<path d="M${f1(200-178*k)} ${f1(36+146*k+3)} L${f1(200-158*k)} ${f1(62+124*k)} M${f1(200+178*k)} ${f1(36+146*k+3)} L${f1(200+158*k)} ${f1(62+124*k)}" stroke="#b44f45" stroke-width="2"/>`}
    s+=`<path d="M40 176 L200 46 L360 176" fill="none" stroke="#ffb8a2" stroke-width="2.4" opacity=".7" stroke-linecap="round"/>`;
    // le mur du rez-de-chaussée, ses colombages, le soubassement en pierres
    s+=`<rect x="48" y="184" width="304" height="242" fill="url(#ff-wall)" ${L()}/>`;
    s+=`<path d="M48 190 H352" stroke="#8a5a3a" stroke-width="10"/><path d="M54 190 V400 M346 190 V400" stroke="#8a5a3a" stroke-width="9"/>`;
    s+=`<rect x="48" y="398" width="304" height="28" fill="#d9cbb8" ${L()}/>`+[56,92,128,248,284,320].map((x,i)=>`<rect x="${x}" y="${i%2?404:402}" width="30" height="${i%2?16:18}" rx="6" fill="#e9ddcc" stroke="#b7a690" stroke-width="1.6"/>`).join("");
    // l'enseigne en bois, suspendue à la poutre
    s+=`<path d="M120 194 V206 M280 194 V206" stroke="${I}" stroke-width="2"/><rect x="98" y="204" width="204" height="44" rx="12" fill="#8a5a3a" ${L(2.6)}/><rect x="104" y="209" width="192" height="34" rx="9" fill="#fff3df" stroke="#d9b48a" stroke-width="2"/>
      <text x="200" y="233" text-anchor="middle" font-family="Mochiy Pop One,sans-serif" font-size="19" fill="#5b4250">Café Frimousse</text>`;
    // les vitrines, leurs stores rayés et leurs jardinières ; dedans, un gâteau et des tasses
    const win=(x)=>{let w=`<rect x="${x}" y="276" width="82" height="80" rx="6" fill="url(#ff-glass)" ${L(2.6)}/>`;
      w+=x<200?`<ellipse cx="${x+41}" cy="340" rx="22" ry="4" fill="#fff" ${L(1.6)}/><rect x="${x+39}" y="326" width="4" height="12" fill="#fff" ${L(1.4)}/><path d="M${x+22} 326 Q${x+22} 306 ${x+41} 304 Q${x+60} 306 ${x+60} 326Z" fill="#f6a5c8" ${L(1.8)}/><path d="M${x+24} 314 q8 6 17 0 q9 6 17 0" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="${x+41}" cy="301" r="4" fill="#e2445e" ${L(1.4)}/>`
        :[18,41,64].map((d,i)=>`<path d="M${x+d-8} 326 H${x+d+8} Q${x+d+8} 340 ${x+d} 340 Q${x+d-8} 340 ${x+d-8} 326Z" fill="${["#fff","#9ec3ef","#fff"][i]}" ${L(1.6)}/><path d="M${x+d-3} 320 q-2 -4 0 -8" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`).join("");
      w+=`<path d="M${x+41} 276 V356 M${x} 312 H${x+82}" stroke="#8a5a3a" stroke-width="4" opacity=".85"/><path d="M${x+8} 284 L${x+30} 284 L${x+8} 306Z" fill="#fff" opacity=".45"/>`;
      w+=`<path d="M${x-8} 258 H${x+90} L${x+96} 276 H${x-14}Z" fill="#fff" ${L(2.2)}/>`+[0,1,2,3,4,5].map(i=>i%2?"":`<path d="M${f1(x-8+i*16.3)} 258 H${f1(x-8+(i+1)*16.3)} L${f1(x-14+(i+1)*18.3)} 276 H${f1(x-14+i*18.3)}Z" fill="#f47f9a"/>`).join("")
        +`<path d="M${x-14} 276 ${Array.from({length:6},(_,i)=>`q${f1(55/3.33)} 12 ${f1(110/6)} 0`).join(" ")}" fill="#fff" ${L(2)}/>`;
      w+=`<rect x="${x-6}" y="356" width="94" height="14" rx="4" fill="#a9785a" ${L(2.2)}/>`+Array.from({length:7},(_,i)=>`<circle cx="${x+2+i*13}" cy="${352-(i%2)*3}" r="5.4" fill="${["#f47f9a","#f7d77a","#c9a8ec","#f6a5b4"][i%4]}" ${L(1.4)}/><circle cx="${x+2+i*13}" cy="${352-(i%2)*3}" r="1.6" fill="#fff6c8"/>`).join("")
        +`<path d="M${x-2} 356 q4 -8 10 -6 M${x+84} 356 q-4 -8 -10 -6" fill="none" stroke="#6aa65c" stroke-width="3" stroke-linecap="round"/>`;
      return w};
    s+=win(66)+win(252);
    // la porte : l'intérieur chaud derrière (la porte elle-même est en HTML pour s'ouvrir), le chambranle, la marche
    s+=`<path d="M160 412 V300 A40 40 0 0 1 240 300 V412Z" fill="url(#ff-in)" ${L(2.6)}/><path d="M160 412 V300 A40 40 0 0 1 240 300 V412" fill="none" stroke="#8a5a3a" stroke-width="7"/>
      <rect x="172" y="330" width="56" height="8" rx="3" fill="#d9915a" opacity=".6"/><rect x="176" y="360" width="48" height="52" fill="#c88a5a" opacity=".35"/>`;
    s+=`<rect x="146" y="410" width="108" height="14" rx="5" fill="#cbbba6" ${L(2.2)}/>`;
    // applique à côté de la porte
    s+=`<circle cx="142" cy="318" r="20" fill="#ffd66b" opacity=".35"/><path d="M134 304 h8 v6" fill="none" stroke="${I}" stroke-width="2.4"/><path d="M136 310 H148 L146 330 H138Z" fill="#ffe28a" ${L(2)}/>`;
    // le trottoir pavé, les pots de fleurs
    s+=`<rect x="0" y="424" width="400" height="56" fill="url(#ff-pave)" ${L(2)}/>`;
    for(let y=432;y<480;y+=12)for(let x=(y/12%2)*14-10;x<410;x+=28)s+=`<rect x="${x}" y="${y}" width="24" height="9" rx="4" fill="#f4e8d6" stroke="#cdb898" stroke-width="1.2"/>`;
    [[28,450,"#f47f9a"],[372,450,"#c9a8ec"]].forEach(([x,y,c])=>s+=`<path d="M${x-16} ${y-20} H${x+16} L${x+12} ${y+6} H${x-12}Z" fill="#d9915a" ${L(2.2)}/><circle cx="${x}" cy="${y-34}" r="18" fill="url(#ff-tree)" ${L(2)}/>`+[[-8,-40],[6,-46],[9,-30],[-6,-26]].map(([dx,dy])=>`<circle cx="${x+dx}" cy="${y+dy}" r="4.4" fill="${c}" ${L(1.2)}/>`).join(""));
    // la petite terrasse à gauche de la porte (02/12/2026, Joffray : « ça fait un peu vide ») : table ronde à nappe festonnée,
    // deux chaises de bistrot, une tasse qui fume, une part de gâteau et une fleur
    s+=`<g transform="translate(102 472) scale(1.15) translate(-102 -472)">`;
    {const tx=102,chair=(x,d)=>`<path d="M${x-9*d} 470 L${x-7*d} 448 M${x+9*d} 470 L${x+7*d} 448" stroke="#8a5a3a" stroke-width="3" stroke-linecap="round"/>
        <path d="M${x+10*d} 447 Q${x+16*d} 428 ${x+12*d} 414 Q${x+4*d} 408 ${x-2*d} 416" fill="none" stroke="#8a5a3a" stroke-width="3.4" stroke-linecap="round"/><path d="M${x+11*d} 438 Q${x+5*d} 432 ${x+1*d} 434 M${x+13*d} 426 Q${x+7*d} 420 ${x+2*d} 423" fill="none" stroke="#b07a4e" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="${x}" cy="447" rx="13" ry="4.6" fill="#f6a5b4" ${L(2)}/><ellipse cx="${x}" cy="445.6" rx="9" ry="2.4" fill="#ffd0da"/>`;
      s+=`<ellipse cx="${tx}" cy="472" rx="50" ry="6" fill="#3d2a35" opacity=".12"/>`+chair(tx-34,-1)+chair(tx+34,1);
      s+=`<path d="M${tx} 436 V468" stroke="#6b4a3a" stroke-width="4"/><ellipse cx="${tx}" cy="470" rx="13" ry="3.4" fill="#6b4a3a" ${L(1.8)}/>`;
      s+=`<path d="M${tx-29} 428 Q${tx} 420 ${tx+29} 428 L${tx+29} 436 ${Array.from({length:6},(_,i)=>`Q${f1(tx+29-i*9.67-4.8)} 444 ${f1(tx+29-(i+1)*9.67)} 436`).join(" ")}Z" fill="#fff" ${L(2.2)}/>`
        +Array.from({length:5},(_,i)=>`<circle cx="${f1(tx-20+i*10)}" cy="${432+(i%2)*3}" r="2" fill="#f47f9a"/>`).join("")
        +`<ellipse cx="${tx}" cy="428" rx="29" ry="5.4" fill="#fff8ee" ${L(2.2)}/>`;
      s+=`<path d="M${tx-20} 418 H${tx-8} V424 Q${tx-14} 428 ${tx-20} 424Z" fill="#9ec3ef" ${L(1.8)}/><path d="M${tx-8} 419 q5 1 0 5" fill="none" stroke="${I}" stroke-width="1.6"/><ellipse cx="${tx-14}" cy="426.4" rx="9" ry="2" fill="#fff" ${L(1.4)}/>
        <path class="fr-steam" d="M${tx-16} 414 q-3 -4 0 -8 M${tx-12} 414 q3 -5 0 -9" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/>`;
      s+=`<rect x="${tx-2.5}" y="414" width="5" height="11" rx="2" fill="#c9e6f7" ${L(1.4)}/><path d="M${tx} 414 V404" stroke="#6aa65c" stroke-width="1.8"/>`+[0,72,144,216,288].map(a=>`<circle cx="${f1(tx+Math.cos(a*Math.PI/180)*3.6)}" cy="${f1(401+Math.sin(a*Math.PI/180)*3.6)}" r="2.8" fill="#f7d77a" stroke="${I}" stroke-width="1"/>`).join("")+`<circle cx="${tx}" cy="401" r="2" fill="#f47f9a"/>`;
      s+=`<ellipse cx="${tx+15}" cy="426" rx="10" ry="2.6" fill="#fff" ${L(1.4)}/><path d="M${tx+8} 424 L${tx+22} 424 L${tx+20} 414 Z" fill="#f6dcb6" ${L(1.6)}/><path d="M${tx+8} 424 L${tx+20} 414" stroke="#f6a5c8" stroke-width="3"/><circle cx="${tx+20}" cy="412" r="2.4" fill="#e2445e" stroke="${I}" stroke-width="1"/>`}
    s+=`</g>`;
    s+=Array.from({length:5},()=>`<circle cx="${f1(70+r()*260)}" cy="${f1(20+r()*60)}" r="1.6" fill="#fff" opacity=".8"/>`).join("");
    return `<svg viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`})();
  const doorSVG=`<svg viewBox="0 0 80 112" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="fd-g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fbcaa"/><stop offset="1" stop-color="#5f9a88"/></linearGradient></defs>
    <path d="M1 111 V40 A39 39 0 0 1 79 40 V111Z" fill="url(#fd-g)" ${L(2.4)}/><path d="M12 46 A28 28 0 0 1 68 46 V60 H12Z" fill="#fff0bd" ${L(2)}/><path d="M40 20 V60 M12 46 H68" stroke="#5f9a88" stroke-width="3"/>
    <rect x="12" y="70" width="56" height="34" rx="4" fill="none" stroke="#4f8676" stroke-width="2.4"/><circle cx="66" cy="76" r="3.6" fill="#f2c45a" ${L(1.6)}/></svg>`;
  const ro=`<div class="fr-ro"><div class="fr-ro-w">${fox("roussette",{pose:"walk",frame:1})}</div><div class="fr-ro-h">${fox("roussette")}</div></div>`;
  const facade=`<div class="fr-card fr-front">${front}<div class="fr-door">${doorSVG}<div class="fr-dsign"><i></i><div class="fr-dsign-in"><b>Fermé</b><b class="o">Ouvert</b></div></div></div>${ro}
    <div class="fr-spark">${[0,1,2,3].map(i=>`<i style="left:${[42,58,50,66][i]}%;top:${[50,46,40,56][i]}%;animation-delay:${sec(3.3+i*.12)}">✦</i>`).join("")}</div></div>`;

  // 1. la salle du café : sans fête, agrandie en haut (plafond, fanions, suspensions) et en bas (parquet)
  PLAIN=1;let bg,ct;try{bg=bgSVG();ct=counterSVG()}finally{PLAIN=0}
  const VB='viewBox="0 -70 600 500"';
  const ceil=`<rect x="-6" y="-74" width="612" height="72" fill="#c99868"/>${[-60,-44,-28,-12].map(y=>`<path d="M-6 ${y} H612" stroke="#a87a50" stroke-width="2"/>`).join("")}
    ${[60,300,540].map(x=>`<rect x="${x-9}" y="-74" width="18" height="70" fill="#8a5a3a" stroke="${I}" stroke-width="2"/>`).join("")}
    <path d="M-6 -50 Q150 -22 300 -46 T612 -50" fill="none" stroke="${I}" stroke-width="1.8"/>${Array.from({length:13},(_,i)=>{const x=10+i*46,y=-50+18*Math.sin(Math.PI*((x%300)/300))*(x<300?1.2:.9);return `<path d="M${f1(x-9)} ${f1(y)} L${f1(x+9)} ${f1(y)} L${x} ${f1(y+16)}Z" fill="${["#f47f9a","#f7d77a","#9ec3ef","#a9d68f","#c9a8ec"][i%5]}" ${L(1.6)}/>`}).join("")}
    ${[150,450].map(x=>`<path d="M${x} -74 V-34" stroke="${I}" stroke-width="2"/><circle cx="${x}" cy="-18" r="26" fill="#ffe08a" opacity=".35"/><path d="M${x-15} -18 Q${x} -42 ${x+15} -18Z" fill="#f2c45a" ${L(2)}/><ellipse cx="${x}" cy="-17" rx="7" ry="2.6" fill="#fff6c8"/>`).join("")}`;
  const floor=`<rect x="-6" y="376" width="612" height="60" fill="#e5bf8f"/>${[392,410].map(y=>`<path d="M-6 ${y} H612" stroke="#c99a68" stroke-width="2"/>`).join("")}${Array.from({length:14},(_,i)=>`<path d="M${i*46+(i%2)*20} ${376+(i%3)*17} v17" stroke="#c99a68" stroke-width="2"/>`).join("")}<rect x="-6" y="376" width="612" height="10" fill="#3d2a35" opacity=".12"/>`;
  const big=(svg,add)=>svg.replace('viewBox="0 0 600 375"',VB).replace("</defs>","</defs>"+add);
  const clients=[["mitaine",18,"cafe"],["luciole",50,"croissant"],["gaston",82,"cafe"]].filter(c=>FOX[c[0]]);
  const R1=T[1];
  const room=`<div class="fr-card fr-room">${pre(big(bg,ceil))}
    ${clients.map(([id,x,k],i)=>`<div class="fr-cust" style="left:${x}%;animation-delay:${sec(R1+.7)}"><div class="fr-bub" style="animation-delay:${sec(R1+2.1+i*.3)}">${icon(k,SEA)}</div>
      <div class="fr-paid" style="animation-delay:${sec(R1+3.8+i*.35)}">${coinSVG}</div>${fox(id,{pose:"sit"})}</div>`).join("")}
    <div class="fr-counter">${pre(big(ct,floor))}</div>
    <div class="fr-me">${fox("roussette")}</div></div>`;

  // 2. les cartes postales des quartiers
  const post=(f,name,host,t)=>{let o;try{o=f()}catch(e){return ""}
    return `<div class="fr-post" style="animation-delay:${sec(t)}"><svg viewBox="60 0 480 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${pre(`<defs>${o.defs}</defs>${o.st}${o.an}`)}</svg>
      <em>${name}</em><div class="fr-host">${fox(host)}</div></div>`};
  const posts=post(outsideIt,"Petite Italie","lorenzo",T[2]+.2)+post(outsidePa,"Paris","anatole",T[2]+1)+post(outsideKy,"Kyoto","yuzu",T[2]+1.8);

  // 3. les fêtes : la Nuit des citrouilles, puis Noël, chacune avec ses invités
  const R=rng(7);
  const stars=(k,y)=>Array.from({length:k},()=>`<circle cx="${f1(R()*480)}" cy="${f1(R()*y)}" r="${f1(.8+R()*1.2)}" fill="#fff" opacity="${f1(.5+R()*.5)}"/>`).join("");
  const hwSVG=`<svg viewBox="0 0 480 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="fh-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2350"/><stop offset=".6" stop-color="#5d4482"/><stop offset="1" stop-color="#c98a9a"/></linearGradient>
      <radialGradient id="fh-moon"><stop offset="0" stop-color="#fff4c8" stop-opacity=".7"/><stop offset="1" stop-color="#fff4c8" stop-opacity="0"/></radialGradient></defs>
    <rect width="480" height="240" fill="url(#fh-sky)"/>${stars(26,120)}<circle cx="372" cy="62" r="70" fill="url(#fh-moon)"/><circle cx="372" cy="62" r="30" fill="#fff4c8" ${L(2)}/><circle cx="362" cy="54" r="5" fill="#f1e2a8"/><circle cx="382" cy="72" r="7" fill="#f1e2a8"/>
    ${[[300,52,1],[330,90,.7],[420,40,.8],[250,80,.6]].map(([x,y,k],i)=>`<g class="fr-bat" style="animation-delay:${sec(i*.3)}"><path transform="translate(${x} ${y}) scale(${k})" d="M0 0 q-8 -10 -20 -6 q5 3 4 8 q6 -3 8 2 q3 -4 8 -4 q5 0 8 4 q2 -5 8 -2 q-1 -5 4 -8 q-12 -4 -20 6Z" fill="#2a2140"/></g>`).join("")}
    <path d="M0 170 Q80 130 170 150 Q260 168 330 140 Q410 116 480 150 V240 H0Z" fill="#3e2f5c"/>
    <g fill="#2a2140"><path d="M60 156 V108 L76 92 L92 108 V100 L104 84 L116 100 V156Z"/><path d="M74 92 V76 h4 v12"/><rect x="88" y="78" width="4" height="14"/></g>
    ${[[68,116],[80,132],[100,112],[106,132]].map(([x,y])=>`<rect x="${x}" y="${y}" width="7" height="9" rx="2" fill="#ffcf5a"/>`).join("")}
    <path d="M430 160 V110 M430 128 L452 108 M430 140 L410 118 M444 120 l8 -4" stroke="#2a2140" stroke-width="6" stroke-linecap="round"/>
    <path d="M0 196 Q120 182 240 192 T480 188 V240 H0Z" fill="#4b3a6c"/>
    ${jack(40,214,1.1)}${jack(440,216,1.2)}${jack(220,200,.7)}${ghostie(150,120,.9)}${ghostie(330,140,.7)}</svg>`;
  const xmSVG=`<svg viewBox="0 0 480 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="fx-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2f5c"/><stop offset=".6" stop-color="#3f5f94"/><stop offset="1" stop-color="#9fbde0"/></linearGradient>
      <linearGradient id="fx-aur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7ef0c4" stop-opacity="0"/><stop offset=".5" stop-color="#7ef0c4" stop-opacity=".5"/><stop offset="1" stop-color="#d79cf0" stop-opacity="0"/></linearGradient></defs>
    <rect width="480" height="240" fill="url(#fx-sky)"/>${stars(30,130)}<path d="M-20 70 Q120 20 240 60 T500 40 L500 80 Q360 60 240 96 T-20 104Z" fill="url(#fx-aur)"/>
    <path d="M0 160 Q120 128 250 150 T480 140 V240 H0Z" fill="#dfe9f6"/>
    <g ${L(2.2)}><rect x="40" y="118" width="86" height="56" fill="#b07a4a"/><path d="M30 122 L83 84 L136 122Z" fill="#fff"/><rect x="56" y="134" width="18" height="16" rx="3" fill="#ffd66b"/><rect x="92" y="134" width="18" height="16" rx="3" fill="#ffd66b"/><rect x="100" y="90" width="12" height="20" fill="#d9a184"/></g>
    <circle cx="66" cy="144" r="22" fill="#ffd66b" opacity=".25"/>
    <g ${L(2.2)}><rect x="380" y="186" width="14" height="16" fill="#8a5a3a"/><path d="M387 70 L420 120 H406 L432 158 H414 L444 192 H330 L360 158 H342 L368 120 H354Z" fill="#4f8a5c"/></g>
    ${[[372,130,"#e0505a"],[400,150,"#f2c45a"],[360,172,"#9ec3ef"],[420,176,"#f6a5b4"],[388,104,"#f2c45a"],[396,180,"#e0505a"]].map(([x,y,c],i)=>`<circle class="fr-blink" style="animation-delay:${sec(i*.2)}" cx="${x}" cy="${y}" r="5" fill="${c}" ${L(1.4)}/>`).join("")}
    <path d="M387 52 l4 8.4 9 1 -6.8 6.2 1.8 9 -8 -4.6 -8 4.6 1.8 -9 -6.8 -6.2 9 -1z" fill="#ffe680" ${L(1.6)}/>
    <path d="M0 200 Q120 188 240 198 T480 194 V240 H0Z" fill="#f4f8fd"/>
    ${Array.from({length:22},(_,i)=>`<circle class="fr-snow" style="animation-delay:${sec(-R()*4)};animation-duration:${sec(3+R()*2)}" cx="${f1(R()*480)}" cy="-6" r="${f1(1.6+R()*2)}" fill="#fff"/>`).join("")}</svg>`;
  // le nom de la fête est au-dessus de sa tuile, pas dans l'image (02/12/2026, Joffray : « ça prend de la place »)
  const fete=(svg,name,ids,t)=>`<div class="fr-fw" style="animation-delay:${sec(t)}"><em>${name}</em><div class="fr-fete">${svg}
    ${ids.filter(id=>FOX[id]).map((id,i)=>`<div class="fr-ff" style="left:${36+i*21}%;animation-delay:${sec(t+.5+i*.15)}">${fox(id)}</div>`).join("")}</div></div>`;
  const fetes=fete(hwSVG,"Halloween",["feufollet","mirabelle","paille"],T[3]+.2)+fete(xmSVG,"Noël",["barbeneige","grelot","paillette"],T[3]+1.9);

  // 4. le refuge, le soir : ciel du couchant, forêt sur trois rangées dans la brume, maison en rondins, mare, lanternes, lucioles
  const g=rng(5),R4=T[4];
  const pine=(x,y,h,c,d)=>`<path d="M${f1(x)} ${f1(y-h)} L${f1(x+h*.2)} ${f1(y-h*.64)} H${f1(x+h*.11)} L${f1(x+h*.3)} ${f1(y-h*.3)} H${f1(x+h*.18)} L${f1(x+h*.4)} ${f1(y)} H${f1(x-h*.4)} L${f1(x-h*.18)} ${f1(y-h*.3)} H${f1(x-h*.3)} L${f1(x-h*.11)} ${f1(y-h*.64)} H${f1(x-h*.2)}Z" fill="${c}" stroke="${d}" stroke-width="1.4" stroke-linejoin="round"/>`;
  let fo="";[[118,"#7d7fb0","#6c6e9e",30,16],[132,"#58747e","#465f68",38,22],[146,"#456650","#36523f",46,30]].forEach(([y,c,d,h,st])=>{for(let x=-10;x<420;x+=st+g()*st*.6){if(x>130&&x<272&&y>130)continue;fo+=pine(x,y+g()*6,h*(.75+g()*.5),c,d)}});
  const log=(y)=>`<rect x="148" y="${y}" width="106" height="9" rx="4.5" fill="url(#fg-log)" stroke="${I}" stroke-width="1.3"/>`;
  let cab=`<rect x="244" y="70" width="16" height="44" fill="#a99a94" ${L(2)}/>${[78,88,98].map((y,i)=>`<path d="M${246+i%2*4} ${y} h8" stroke="#8a7c76" stroke-width="2"/>`).join("")}`;
  for(let y=122;y<180;y+=8.5)cab+=log(y);
  [142,260].forEach(x=>{for(let y=126;y<182;y+=8.5)cab+=`<circle cx="${x}" cy="${y}" r="4.6" fill="#e6b47e" stroke="${I}" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="1.6" fill="none" stroke="#b07a4a" stroke-width=".9"/>`});
  cab+=`<path d="M148 124 L201 88 L254 124Z" fill="url(#fg-log)" ${L(1.6)}/>${[100,108,116].map(y=>`<path d="M${f1(201-(y-88)*1.47)} ${y} H${f1(201+(y-88)*1.47)}" stroke="#9a6038" stroke-width="1.2"/>`).join("")}
    <circle cx="201" cy="108" r="8" fill="#ffd66b" ${L(1.6)}/><path d="M201 100 V116 M193 108 H209" stroke="#8a5a3a" stroke-width="2"/>`;
  cab+=`<path d="M126 128 L201 74 L276 128 L266 134 L201 88 L136 134Z" fill="url(#fg-roof)" ${L(2.4)}/>`;
  for(let i=1;i<5;i++){const k=i/5;cab+=`<path d="M${f1(201-75*k)} ${f1(74+54*k+2)} l9 5 M${f1(201+75*k)} ${f1(74+54*k+2)} l-9 5" stroke="#7a3a3a" stroke-width="1.6"/>`}
  cab+=`<path d="M131 126 L201 76 L271 126" fill="none" stroke="#e98a7a" stroke-width="1.8" opacity=".8"/>`;
  cab+=`<rect x="138" y="180" width="126" height="14" rx="4" fill="#b9aea8" ${L(1.8)}/>${[146,166,188,214,236,254].map(x=>`<ellipse cx="${x}" cy="187" rx="7" ry="3.6" fill="#d4cac4"/>`).join("")}`;
  cab+=`<path d="M190 182 V158 Q190 147 201 147 Q212 147 212 158 V182Z" fill="#7a4a32" ${L(2)}/><path d="M197 151 V182 M205 151 V182" stroke="#5f3826" stroke-width="1.2"/><circle cx="208" cy="168" r="1.8" fill="#f2c45a"/>`;
  [[156,"#6aa65c"],[222,"#6aa65c"]].forEach(([x,c])=>cab+=`<circle cx="${x+12}" cy="152" r="22" fill="#ffd66b" opacity=".22"/><rect x="${x}" y="142" width="24" height="20" rx="3" fill="#ffd879" ${L(1.8)}/><path d="M${x+12} 142 V162 M${x} 152 H${x+24}" stroke="#8a5a3a" stroke-width="1.8"/>
    <path d="M${x+2} 144 Q${x+6} 152 ${x+3} 160 M${x+22} 144 Q${x+18} 152 ${x+21} 160" fill="none" stroke="#f6a5b4" stroke-width="2.4"/><rect x="${x-7}" y="141" width="7" height="22" rx="2" fill="${c}" ${L(1.4)}/><rect x="${x+24}" y="141" width="7" height="22" rx="2" fill="${c}" ${L(1.4)}/>
    <rect x="${x-2}" y="162" width="28" height="6" rx="2" fill="#a9785a" ${L(1.4)}/>${[0,1,2,3].map(i=>`<circle cx="${x+2+i*7}" cy="161" r="2.6" fill="${["#f47f9a","#f7d77a","#c9a8ec","#f6a5b4"][i]}" stroke="${I}" stroke-width=".8"/>`).join("")}`);
  cab+=`<circle cx="184" cy="160" r="10" fill="#ffd66b" opacity=".35"/><rect x="181" y="156" width="6" height="8" rx="2" fill="#ffe28a" ${L(1.2)}/>`;
  // fanions entre la maison et le grand arbre
  const flags=Array.from({length:7},(_,i)=>{const x=62+i*12,y=118+Math.sin(i/6*Math.PI)*10;return `<path d="M${x-4} ${f1(y)} L${x+4} ${f1(y)} L${x} ${f1(y+8)}Z" fill="${["#f47f9a","#f7d77a","#9ec3ef","#a9d68f"][i%4]}" stroke="${I}" stroke-width=".9"/>`}).join("");
  const flies=Array.from({length:16},()=>`<circle class="fr-fly" cx="${f1(20+g()*360)}" cy="${f1(100+g()*120)}" r="${f1(1.4+g()*1.2)}" fill="#fff3a8" style="animation-delay:${f1(g()*2)}s"/>`).join("");
  const lamp=x=>`<circle cx="${x}" cy="168" r="18" fill="#ffd66b" opacity=".28"/><g ${L(1.8)}><path d="M${x} 210 V174" /><rect x="${x-6}" y="162" width="12" height="13" rx="3" fill="#ffd66b"/><path d="M${x-7} 162 h14 l-7 -6z" fill="#5b4250"/></g>`;
  const glade=`<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><linearGradient id="fg-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4c4a8e"/><stop offset=".4" stop-color="#9a76b0"/><stop offset=".75" stop-color="#ee9f8c"/><stop offset="1" stop-color="#ffd8a0"/></linearGradient>
      <linearGradient id="fg-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93c276"/><stop offset="1" stop-color="#5c8c55"/></linearGradient>
      <linearGradient id="fg-log" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d29a62"/><stop offset="1" stop-color="#a86c40"/></linearGradient>
      <linearGradient id="fg-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c06a58"/><stop offset="1" stop-color="#94483f"/></linearGradient>
      <linearGradient id="fg-pond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fc8e6"/><stop offset="1" stop-color="#5e8fb8"/></linearGradient>
      <linearGradient id="fg-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#ffe6d6" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <radialGradient id="fg-moon"><stop offset="0" stop-color="#fff2c4" stop-opacity=".8"/><stop offset="1" stop-color="#fff2c4" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="250" fill="url(#fg-sky)"/>${Array.from({length:14},()=>`<circle cx="${f1(g()*400)}" cy="${f1(g()*60)}" r="${f1(.7+g())}" fill="#fff" opacity=".85"/>`).join("")}
    <circle cx="322" cy="46" r="48" fill="url(#fg-moon)"/><circle cx="322" cy="46" r="14" fill="#fff4cc" ${L(1.6)}/>
    <g fill="#f7c3b0" opacity=".7"><ellipse cx="80" cy="56" rx="34" ry="7"/><ellipse cx="104" cy="50" rx="20" ry="7"/><ellipse cx="250" cy="70" rx="40" ry="6"/></g>
    <path d="M0 112 L50 84 L96 100 L150 72 L206 98 L262 80 L318 100 L370 82 L400 92 V130 H0Z" fill="#9d93c4"/>
    ${fo}<rect x="0" y="118" width="400" height="40" fill="url(#fg-mist)"/>
    <path d="M0 150 Q100 140 200 146 T400 142 V250 H0Z" fill="url(#fg-grass)"/>
    <ellipse cx="201" cy="196" rx="74" ry="12" fill="#ffd66b" opacity=".22"/>
    <path d="M30 250 Q80 214 150 204 Q182 198 201 190" fill="none" stroke="#d8bd8a" stroke-width="20" stroke-linecap="round"/><path d="M30 250 Q80 214 150 204 Q182 198 201 190" fill="none" stroke="#ecd6a8" stroke-width="13" stroke-linecap="round"/>
    <path d="M40 184 V60" stroke="#7a5236" stroke-width="10"/><circle cx="40" cy="70" r="40" fill="#4f7a52" ${L(2)}/><circle cx="62" cy="96" r="26" fill="#5c8a5c" ${L(2)}/><circle cx="20" cy="98" r="24" fill="#5c8a5c" ${L(2)}/>
    <path d="M58 116 Q90 132 142 124" fill="none" stroke="${I}" stroke-width="1.2"/>${flags}
    <g ${L(1.6)}>${[84,96,108,120].map(x=>`<path d="M${x} 196 V182 l3 -4 3 4 V196Z" fill="#fff6e8"/>`).join("")}<path d="M80 186 H126 M80 192 H126" /></g>
    ${cab}
    <ellipse cx="322" cy="196" rx="50" ry="13" fill="url(#fg-pond)" ${L(2)}/><ellipse cx="322" cy="192" rx="12" ry="3" fill="#fff4cc" opacity=".7"/><ellipse cx="300" cy="199" rx="7" ry="2.6" fill="#7fb87a" stroke="${I}" stroke-width="1"/><circle cx="342" cy="200" r="2.6" fill="#f6a5c8"/>
    <path d="M364 196 q2 -14 0 -22 M370 197 q3 -12 6 -18 M276 194 q-2 -12 -6 -18" fill="none" stroke="#4f7a52" stroke-width="2.4" stroke-linecap="round"/>
    ${lamp(118)}${lamp(282)}
    ${[[66,228],[350,232],[250,236]].map(([x,y])=>`<path d="M${x-6} ${y} q6 -12 12 0Z" fill="#f47f9a" ${L(1.2)}/><rect x="${x-1.5}" y="${y}" width="3" height="5" fill="#fff6e8"/>`).join("")}
    ${[0,1,2].map(i=>`<circle class="fr-smoke" style="animation-delay:${sec(i*.9)}" cx="252" cy="64" r="6" fill="#fff" opacity=".6"/>`).join("")}${flies}</svg>`;
  const home=`<div class="fr-card fr-glade">${glade}
    <div class="fr-gf" style="left:50%;animation-delay:${sec(R4+1.5)}">${fox("petitpois")}</div><div class="fr-gf" style="left:68%;animation-delay:${sec(R4+1.7)}">${fox("mitaine",{pose:"sit"})}</div>
    <div class="fr-gf" style="left:84%;animation-delay:${sec(R4+1.9)}">${fox("luciole",{pose:"sit"})}</div>
    <div class="fr-walk" style="animation-delay:${sec(R4+.2)}">${fox("roussette",{pose:"walk",frame:1})}</div>
    <div class="fr-hearts">${[0,1,2].map(i=>`<i style="left:${26+i*9}%;animation-delay:${sec(R4+2.2+i*.2)}">♥</i>`).join("")}</div></div>`;

  const cap=(t,txt)=>`<p class="fr-cap" style="animation-delay:${sec(t)}">${txt}</p>`;
  const sc=(i,body,txt,ct)=>`<div class="fr-s fr-s${i}" style="--d:${sec(T[i])};--l:${sec(T[i+1]-T[i]+.1)}">${body}${cap(ct,txt)}</div>`;
  el.innerHTML=sc(0,facade,"Le Café Frimousse ouvre !",3.4)
    +sc(1,room,"Des clients gourmands à régaler",T[1]+.5)
    +sc(2,`<div class="fr-posts">${posts}</div>`,"Des cafés partout dans le monde",T[2]+.4)
    +sc(3,`<div class="fr-fetes">${fetes}</div>`,"Des fêtes toute l'année",T[3]+.4)
    +sc(4,home,"Et un refuge pour souffler",T[4]+.5)
    +`<div class="fr-s fr-s5" style="--d:${sec(T[5])}"><img src="icons/icon-512.png" alt=""><h2>Café Frimousse</h2><p>Touche pour commencer</p></div>
    <span class="fr-skip" style="animation-delay:${sec(T[5])}">Toucher pour passer</span>`;
  document.body.appendChild(el);
  try{MUSIC.jingle("frintro")}catch(e){}
  let gone=false;const end=()=>{if(gone)return;gone=true;clearTimeout(auto);try{MUSIC.jingleEnd()}catch(e){}el.classList.add("fr-out");setTimeout(()=>{el.remove();done&&done()},380)};
  const auto=setTimeout(end,45000);
  // un toucher trop tôt (celui qui vient d'entrer) ne doit pas tout passer
  setTimeout(()=>el.addEventListener("pointerdown",end),400);
}
