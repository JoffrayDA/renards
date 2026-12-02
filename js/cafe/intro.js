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
    let s=`<defs><linearGradient id="ff-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fbbea"/><stop offset=".45" stop-color="#a9dcf3"/><stop offset=".8" stop-color="#e3f3f4"/><stop offset="1" stop-color="#fde6cc"/></linearGradient>
      <linearGradient id="ff-hl1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe6c4"/><stop offset="1" stop-color="#b3d4a8"/></linearGradient>
      <linearGradient id="ff-hl2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d48e"/><stop offset="1" stop-color="#86bd72"/></linearGradient>
      <linearGradient id="ff-trunk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9a6a48"/><stop offset="1" stop-color="#74492e"/></linearGradient>
      <radialGradient id="ff-tr2" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#b8e29a"/><stop offset=".6" stop-color="#7fbc68"/><stop offset="1" stop-color="#5a9650"/></radialGradient>
      <linearGradient id="ff-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8ea"/><stop offset="1" stop-color="#f1d9bd"/></linearGradient>
      <linearGradient id="ff-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ee8c72"/><stop offset="1" stop-color="#c95f52"/></linearGradient>
      <linearGradient id="ff-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0bd"/><stop offset="1" stop-color="#f7bc6c"/></linearGradient>
      <linearGradient id="ff-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6a6"/><stop offset="1" stop-color="#e9a868"/></linearGradient>
      <linearGradient id="ff-pave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eadcc8"/><stop offset="1" stop-color="#d8c2a6"/></linearGradient>
      <radialGradient id="ff-sun"><stop offset="0" stop-color="#fff6cf"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></radialGradient>
      <radialGradient id="ff-tree" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#a6d68c"/><stop offset="1" stop-color="#5f9a5a"/></radialGradient></defs>
      <rect width="400" height="480" fill="url(#ff-sky)"/><circle cx="338" cy="62" r="70" fill="url(#ff-sun)"/><circle cx="338" cy="62" r="20" fill="#fff6d0" ${L(2)}/>`;
    // le soleil et ses rayons qui tournent doucement, des nuages moelleux ombrés dessous, des oiseaux
    s+=`<g class="fr-rays" style="transform-origin:338px 62px">${Array.from({length:12},(_,i)=>`<path d="M338 62 L${f1(338+Math.cos(i*Math.PI/6-.06)*110)} ${f1(62+Math.sin(i*Math.PI/6-.06)*110)} L${f1(338+Math.cos(i*Math.PI/6+.06)*110)} ${f1(62+Math.sin(i*Math.PI/6+.06)*110)}Z" fill="#fff8d8" opacity=".22"/>`).join("")}</g>`;
    const cloud=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-40 10 Q-46 -6 -28 -8 Q-26 -26 -6 -22 Q6 -36 24 -22 Q44 -26 44 -6 Q56 -2 50 10Z" fill="#fff" ${L(2)}/><path d="M-38 8 Q-10 14 48 8 Q40 2 30 6 Q10 0 -10 6 Q-26 2 -38 8Z" fill="#dcebf7"/><circle cx="-16" cy="-12" r="4" fill="#fff" opacity=".9"/></g>`;
    s+=`<g class="fr-cloud">${cloud(66,58,1)}${cloud(232,30,.62)}</g>`;
    s+=[[120,110,1],[140,100,.8],[260,96,.7]].map(([x,y,k])=>`<path d="M${x-6*k} ${y} q${3*k} ${-4*k} ${6*k} 0 q${3*k} ${-4*k} ${6*k} 0" fill="none" stroke="${I}" stroke-width="1.6" stroke-linecap="round"/>`).join("");
    // deux collines au loin, des arbres ronds et une petite maison dessus
    s+=`<path d="M-10 330 Q60 270 150 292 Q230 310 300 276 Q360 250 410 286 V480 H-10Z" fill="url(#ff-hl1)"/>`;
    s+=[[30,300],[52,292],[300,282],[326,276],[384,280]].map(([x,y])=>`<path d="M${x} ${y+10} V${y}" stroke="#8fae84" stroke-width="2"/><circle cx="${x}" cy="${y-4}" r="7" fill="#9cc78e"/>`).join("");
    s+=`<path d="M-10 360 Q80 318 170 340 Q260 362 330 332 Q380 314 410 330 V480 H-10Z" fill="url(#ff-hl2)"/>`;
    // arbres de chaque côté, derrière la maison : feuillage en grappes ombrées, reflets, quelques fleurs
    const tree=(x,y,R,fl)=>{let t=`<path d="M${x-7} ${y+R+110} Q${x-4} ${y+R*.4} ${x} ${y} L${x+6} ${y} Q${x+4} ${y+R*.4} ${x+7} ${y+R+110}Z" fill="url(#ff-trunk)" ${L(2)}/><path d="M${x} ${y+R*.5} Q${x+R*.4} ${y+R*.2} ${x+R*.5} ${y-R*.1}" fill="none" stroke="#74492e" stroke-width="4" stroke-linecap="round"/>`;
      const bl=[[-.55,.15,.6],[.55,.12,.62],[0,-.35,.72],[-.3,.45,.55],[.32,.45,.55],[0,.15,.75]];
      t+=bl.map(([a,b,k])=>`<circle cx="${f1(x+a*R)}" cy="${f1(y+b*R)}" r="${f1(k*R)}" fill="url(#ff-tr2)" ${L(2.2)}/>`).join("");
      t+=bl.map(([a,b,k])=>`<circle cx="${f1(x+a*R)}" cy="${f1(y+b*R)}" r="${f1(k*R-1.2)}" fill="url(#ff-tr2)"/>`).join("");
      t+=[[-.4,-.4],[.2,-.7],[.5,-.1]].map(([a,b])=>`<path d="M${f1(x+a*R-6)} ${f1(y+b*R)} q5 -5 11 -3" fill="none" stroke="#e2f5cc" stroke-width="2.6" stroke-linecap="round"/>`).join("");
      if(fl)t+=[[-.5,.3],[.1,-.2],[.45,.4],[-.15,.6],[.6,-.15],[-.6,-.1]].map(([a,b])=>`<circle cx="${f1(x+a*R)}" cy="${f1(y+b*R)}" r="3.2" fill="${fl}" stroke="${I}" stroke-width="1"/>`).join("");
      return t};
    s+=tree(14,290,50,"#f6a5b4")+tree(390,282,52,"#fff0a8")+tree(350,330,32,"");
    // cheminée, puis le toit à deux pentes et le pignon à colombages
    s+=`<rect x="270" y="58" width="30" height="70" fill="#d9a184" ${L()}/><rect x="264" y="52" width="42" height="12" rx="3" fill="#c98a6e" ${L()}/>`;
    // le mur monte jusque sous le toit : avant, le ciel passait entre le pignon et le mur (02/12/2026, Joffray : « un grand trait bleu »)
    s+=`<path d="M48 192 V166 L200 50 L352 166 V192Z" fill="url(#ff-wall)"/>`;
    s+=`<path d="M64 168 L200 64 L336 168Z" fill="url(#ff-wall)" ${L()}/>`;
    s+=`<path d="M42 186 L200 62 L358 186 L352 192 L200 70 L48 192Z" fill="#3d2a35" opacity=".1"/>`;
    s+=`<path d="M130 116 V168 M270 116 V168 M200 64 V96 M98 142 L130 116 M302 142 L270 116" stroke="#8a5a3a" stroke-width="6" stroke-linecap="round"/>`;
    s+=`<circle cx="200" cy="124" r="22" fill="url(#ff-glass)" ${L(2.6)}/><path d="M200 102 V146 M178 124 H222" stroke="#8a5a3a" stroke-width="4"/><circle cx="200" cy="124" r="22" fill="none" stroke="#8a5a3a" stroke-width="5"/>`;
    s+=`<path d="M22 182 L200 36 L378 182 L358 186 L200 62 L42 186Z" fill="url(#ff-roof)" ${L(2.8)}/>`;
    for(let i=1;i<6;i++){const k=i/6;s+=`<path d="M${f1(200-178*k)} ${f1(36+146*k+3)} L${f1(200-158*k)} ${f1(62+124*k)} M${f1(200+178*k)} ${f1(36+146*k+3)} L${f1(200+158*k)} ${f1(62+124*k)}" stroke="#b44f45" stroke-width="2"/>`}
    s+=`<path d="M40 176 L200 46 L360 176" fill="none" stroke="#ffb8a2" stroke-width="2.4" opacity=".7" stroke-linecap="round"/>`;
    // le mur du rez-de-chaussée, ses colombages, le soubassement en pierres
    s+=`<rect x="48" y="184" width="304" height="242" fill="url(#ff-wall)" ${L()}/>`;
    s+=`<path d="M48 190 H352" stroke="#8a5a3a" stroke-width="10"/><path d="M54 190 V400 M346 190 V400" stroke="#8a5a3a" stroke-width="9"/>`;
    s+=`<rect x="48" y="398" width="304" height="28" fill="#d9cbb8" ${L()}/>`+[56,92,128,248,284,320].map((x,i)=>`<rect x="${x}" y="${i%2?404:402}" width="30" height="${i%2?16:18}" rx="6" fill="#e9ddcc" stroke="#b7a690" stroke-width="1.6"/>`).join("");
    // des roses grimpantes le long du poteau de droite
    s+=`<path d="M348 398 Q340 370 350 344 Q358 318 346 292 Q338 270 350 246 Q356 232 348 214" fill="none" stroke="#5f9a54" stroke-width="2.4" stroke-linecap="round"/>`
      +[[342,380],[354,356],[344,330],[356,306],[342,282],[354,258],[346,232]].map(([x,y],i)=>`<path d="M${x} ${y} q${i%2?6:-6} -4 ${i%2?10:-10} 2 q${i%2?-6:6} 4 ${i%2?-10:10} -2Z" fill="#7fbc68" stroke="${I}" stroke-width="1"/><circle cx="${x+(i%2?-4:4)}" cy="${y-6}" r="4.2" fill="${i%3?"#f47f9a":"#fff"}" stroke="${I}" stroke-width="1.2"/><circle cx="${x+(i%2?-4:4)}" cy="${y-6}" r="1.5" fill="${i%3?"#d2546e":"#f7d77a"}"/>`).join("");
    // l'enseigne en bois, suspendue à la poutre
    s+=`<path d="M120 194 V206 M280 194 V206" stroke="${I}" stroke-width="2"/><rect x="98" y="204" width="204" height="44" rx="12" fill="#8a5a3a" ${L(2.6)}/><rect x="104" y="209" width="192" height="34" rx="9" fill="#fff3df" stroke="#d9b48a" stroke-width="2"/>
      <text x="200" y="233" text-anchor="middle" font-family="Mochiy Pop One,sans-serif" font-size="19" fill="#5b4250">Café Frimousse</text>`;
    // les vitrines, leurs stores rayés et leurs jardinières ; dedans, un gâteau et des tasses
    const win=(x)=>{let w=`<rect x="${x}" y="276" width="82" height="80" rx="6" fill="url(#ff-glass)" ${L(2.6)}/>`;
      // dedans : le mur du fond, une étagère à bocaux et à tasses, une suspension qui luit
      w+=`<rect x="${x+3}" y="279" width="76" height="22" rx="3" fill="#f5c98c" opacity=".55"/><path d="M${x+4} 300 H${x+78}" stroke="#a9785a" stroke-width="2.4"/>`
        +[[10,"#f6a5b4"],[20,"#a9d68f"],[30,"#f7d77a"],[52,"#9ec3ef"],[62,"#f6a5b4"],[72,"#c9a8ec"]].map(([dx,c],i)=>i%3===1?`<path d="M${x+dx-4} 293 H${x+dx+4} Q${x+dx+4} 299 ${x+dx} 299 Q${x+dx-4} 299 ${x+dx-4} 293Z" fill="#fff" stroke="${I}" stroke-width="1"/>`:`<rect x="${x+dx-3.4}" y="290" width="6.8" height="9" rx="2" fill="${c}" stroke="${I}" stroke-width="1"/><rect x="${x+dx-3}" y="288" width="6" height="2.6" rx="1" fill="#d9a184" stroke="${I}" stroke-width=".8"/>`).join("")
        +`<path d="M${x+(x<200?64:18)} 276 V286" stroke="${I}" stroke-width="1.2"/><circle cx="${x+(x<200?64:18)}" cy="292" r="9" fill="#fff4c0" opacity=".55"/><path d="M${x+(x<200?58:12)} 291 Q${x+(x<200?64:18)} 282 ${x+(x<200?70:24)} 291Z" fill="#f2c45a" stroke="${I}" stroke-width="1.2"/>`;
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
    // deux chaises de bistrot vues de côté (dossier rembourré entier), une tasse qui fume, une part de gâteau et une fleur
    s+=`<g transform="translate(102 472) scale(1.15) translate(-102 -472)">`;
    {const tx=102,chair=(x,d)=>{const bx=x-11*d,fx=x+11*d;
        return `<path d="M${bx} 449 L${bx-2*d} 471 M${fx} 449 L${fx+2*d} 471" stroke="#8a5a3a" stroke-width="3.2" stroke-linecap="round"/><path d="M${bx-1*d} 462 H${fx+1*d}" stroke="#8a5a3a" stroke-width="2"/>
        <path d="M${bx} 449 Q${bx-3*d} 428 ${bx-4*d} 404 Q${bx+4*d} 397 ${bx+6*d} 409 Q${bx+5*d} 428 ${bx+2*d} 446Z" fill="#f6a5b4" stroke="#8a5a3a" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M${bx+1*d} 412 Q${bx+2.6*d} 424 ${bx+1*d} 436" fill="none" stroke="#ffd0da" stroke-width="2" stroke-linecap="round"/><circle cx="${bx+1.4*d}" cy="425" r="1.4" fill="#e07890"/>
        <path d="M${bx-1*d} 449 H${fx+1*d}" stroke="#8a5a3a" stroke-width="3.4" stroke-linecap="round"/>
        <rect x="${x-13}" y="441" width="26" height="7" rx="3.5" fill="#f6a5b4" ${L(2)}/><path d="M${x-8} 443.6 H${x+8}" stroke="#ffd0da" stroke-width="1.8" stroke-linecap="round"/>`};
      s+=`<ellipse cx="${tx}" cy="472" rx="50" ry="6" fill="#3d2a35" opacity=".12"/>`+chair(tx-36,1)+chair(tx+36,-1);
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
  const doorSVG=`<svg viewBox="0 0 80 152" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="fd-g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fbcaa"/><stop offset="1" stop-color="#5f9a88"/></linearGradient></defs>
    <path d="M1 151 V40 A39 39 0 0 1 79 40 V151Z" fill="url(#fd-g)" ${L(2.4)}/><path d="M12 46 A28 28 0 0 1 68 46 V60 H12Z" fill="#fff0bd" ${L(2)}/><path d="M40 20 V60 M12 46 H68" stroke="#5f9a88" stroke-width="3"/>
    <rect x="12" y="74" width="56" height="30" rx="4" fill="none" stroke="#4f8676" stroke-width="2.4"/><rect x="12" y="112" width="56" height="30" rx="4" fill="none" stroke="#4f8676" stroke-width="2.4"/><circle cx="68" cy="96" r="3.6" fill="#f2c45a" ${L(1.6)}/></svg>`;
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
  // dans le jeu, la guirlande de Kyoto tient aux montants de la vitre ; sur la carte postale, deux poteaux rouges la portent
  // (02/12/2026, Joffray : elle « flotte dans le ciel »)
  const KY_POLES=[406,518].map(x=>`<rect x="${x-3}" y="24" width="6" height="168" rx="2" fill="#d2483a" stroke="${I}" stroke-width="1.6"/><rect x="${x-5}" y="20" width="10" height="6" rx="2" fill="#3a3030" stroke="${I}" stroke-width="1.4"/><rect x="${x-4.4}" y="176" width="8.8" height="16" rx="2" fill="#3a3030" stroke="${I}" stroke-width="1.4"/>`).join("");
  const post=(f,name,host,t,add="")=>{let o;try{o=f()}catch(e){return ""}
    return `<div class="fr-post" style="animation-delay:${sec(t)}"><svg viewBox="60 0 480 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${pre(`<defs>${o.defs}</defs>${o.st}${o.an}`)}${add}</svg>
      <em>${name}</em><div class="fr-host">${fox(host)}</div></div>`};
  const posts=post(outsideIt,"Petite Italie","lorenzo",T[2]+.2)+post(outsidePa,"Paris","anatole",T[2]+1)+post(outsideKy,"Kyoto","yuzu",T[2]+1.8,KY_POLES);

  // 3. les fêtes : la Nuit des citrouilles, puis Noël, chacune avec ses invités
  const R=rng(7);
  const stars=(k,y)=>Array.from({length:k},()=>`<circle cx="${f1(R()*480)}" cy="${f1(R()*y)}" r="${f1(.8+R()*1.2)}" fill="#fff" opacity="${f1(.5+R()*.5)}"/>`).join("");
  // Halloween redessiné (02/12/2026, Joffray : « ça fait vraiment amateur ») : ciel violet dégradé, grande lune voilée,
  // colline lointaine et son clocher, manoir hanté à tourelles et fenêtres qui luisent, arbre mort à lanterne, brume qui glisse,
  // cimetière, citrouilles qui brillent, guirlande de fanions, chauves-souris et fantômes
  const hwSVG=(()=>{const g=(id,st)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:""}/>`).join("")}</linearGradient>`;
    let d=g("fh-sky",[[0,"#1d1640"],[.5,"#47306e"],[.85,"#8a4f86"],[1,"#d9837a"]])+g("fh-far",[[0,"#5a3f7e"],[1,"#3c2a5c"]])+g("fh-mid",[[0,"#35264f"],[1,"#271c3c"]])
      +g("fh-gr",[[0,"#2b2044"],[1,"#1a1330"]])+g("fh-wall",[[0,"#4a3866"],[1,"#2e2246"]])+g("fh-fog",[[0,"#d9c8f0",0],[.5,"#d9c8f0",.35],[1,"#d9c8f0",0]])
      +`<radialGradient id="fh-moon"><stop offset="0" stop-color="#fff1c0" stop-opacity=".85"/><stop offset=".4" stop-color="#ffd9a0" stop-opacity=".3"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient>
      <radialGradient id="fh-win"><stop offset="0" stop-color="#ffcf5a" stop-opacity=".9"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
      <radialGradient id="fh-jack"><stop offset="0" stop-color="#ffb347" stop-opacity=".7"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
      <radialGradient id="fh-mc" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff8dc"/><stop offset="1" stop-color="#f3d995"/></radialGradient>`;
    let t=`<rect width="480" height="240" fill="url(#fh-sky)"/>${stars(34,130)}`;
    // la lune voilée d'un nuage
    t+=`<circle cx="360" cy="70" r="92" fill="url(#fh-moon)"/><circle cx="360" cy="70" r="34" fill="url(#fh-mc)" ${L(2)}/><circle cx="348" cy="60" r="6" fill="#ecd795" opacity=".8"/><circle cx="372" cy="80" r="8.5" fill="#ecd795" opacity=".8"/><circle cx="366" cy="54" r="3.4" fill="#ecd795" opacity=".8"/>`;
    t+=`<path d="M300 86 Q314 74 332 80 Q344 68 362 76 Q380 70 390 82 Q410 80 412 92 H298Z" fill="#6a4f8e" opacity=".85"/><path d="M304 88 H408" stroke="#9c7ac0" stroke-width="2" opacity=".6" stroke-linecap="round"/>`;
    // la colline lointaine et son village, un clocher pointu
    t+=`<path d="M0 150 Q70 118 150 128 Q230 138 300 118 Q390 96 480 124 V240 H0Z" fill="url(#fh-far)"/>`;
    t+=`<g fill="#2e2148"><path d="M246 128 V100 L254 80 L262 100 V128Z"/><rect x="226" y="112" width="20" height="18"/><path d="M224 112 L236 102 L248 112Z"/><rect x="264" y="116" width="18" height="14"/><path d="M262 116 L273 106 L284 116Z"/></g>`
      +[[251,104],[230,118],[270,120]].map(([x,y])=>`<rect x="${x}" y="${y}" width="4" height="5" rx="1" fill="#ffcf5a"/>`).join("");
    // le manoir hanté sur sa colline
    t+=`<path d="M0 176 Q60 146 130 150 Q200 156 240 176 V240 H0Z" fill="url(#fh-mid)"/>`;
    t+=`<g ${L(2)}><rect x="52" y="108" width="74" height="54" fill="url(#fh-wall)"/><path d="M44 110 L89 76 L134 110Z" fill="#2a1f40"/>
      <rect x="34" y="96" width="24" height="66" fill="url(#fh-wall)"/><path d="M30 98 L46 62 L62 98Z" fill="#2a1f40"/>
      <rect x="116" y="118" width="22" height="44" fill="url(#fh-wall)"/><path d="M112 120 L127 92 L142 120Z" fill="#2a1f40"/>
      <path d="M100 86 V70 l8 -3 v14" fill="#3a2c52"/><path d="M80 162 V142 Q89 132 98 142 V162Z" fill="#1e1530"/></g>`;
    t+=`<path d="M46 62 V54 M127 92 V86" stroke="${I}" stroke-width="2"/><path d="M46 54 l5 2 -5 2Z" fill="#e0505a"/>`;
    t+=[[42,108,7,10],[42,128,7,10],[62,118,9,12],[104,118,9,12],[120,130,7,10],[86,90,0,0]].map(([x,y,w,h])=>w?`<circle cx="${x+w/2}" cy="${y+h/2}" r="${w*1.5}" fill="url(#fh-win)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#ffd36a" stroke="${I}" stroke-width="1.4"/><path d="M${x+w/2} ${y} V${y+h} M${x} ${y+h/2} H${x+w}" stroke="#c9862a" stroke-width="1"/>`:`<circle cx="89" cy="96" r="12" fill="url(#fh-win)"/><circle cx="89" cy="96" r="5.5" fill="#ffd36a" stroke="${I}" stroke-width="1.4"/>`).join("");
    t+=`<path d="M14 168 V160 M14 162 H140 M140 168 V160"/>`+Array.from({length:12},(_,i)=>`<path d="M${16+i*11} 170 V158 l2 -3 2 3 V170" fill="#2a1f40" stroke="#1a1330" stroke-width="1"/>`).join("");
    // l'arbre mort et sa lanterne
    t+=`<path d="M430 196 Q426 160 432 136 Q420 122 404 118 M432 140 Q446 120 466 114 M430 156 Q414 150 404 140 M440 126 Q448 110 444 98 M418 120 Q414 108 418 100" fill="none" stroke="#1e1530" stroke-width="7" stroke-linecap="round"/>
      <path d="M430 196 Q426 160 432 136" fill="none" stroke="#1e1530" stroke-width="11" stroke-linecap="round"/>
      <path d="M408 120 V130" stroke="${I}" stroke-width="1.4"/><circle cx="408" cy="136" r="12" fill="url(#fh-win)"/><rect x="403" y="130" width="10" height="12" rx="2" fill="#ffd36a" ${L(1.4)}/><path d="M402 130 H414" ${L(1.6)}/>`;
    // la brume qui glisse
    t+=`<g class="fr-fog"><rect x="-40" y="150" width="300" height="26" rx="13" fill="url(#fh-fog)"/><rect x="230" y="166" width="300" height="22" rx="11" fill="url(#fh-fog)"/></g>`;
    // le sol, le cimetière et les citrouilles
    t+=`<path d="M0 194 Q120 178 240 188 T480 182 V240 H0Z" fill="url(#fh-gr)" ${L(2)}/>`;
    t+=[[178,186,1],[204,190,.8],[300,184,.9]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-9 0 V-18 Q-9 -28 0 -28 Q9 -28 9 -18 V0Z" fill="#8c80a8" ${L(1.6)}/><path d="M0 -22 V-10 M-4 -18 H4" stroke="#5d5278" stroke-width="2" stroke-linecap="round"/><path d="M-12 0 H12" stroke="#1a1330" stroke-width="3"/></g>`).join("");
    t+=`<path d="M20 226 Q60 214 90 222 Q130 230 170 218" fill="none" stroke="#4f8a4a" stroke-width="2.6" stroke-linecap="round"/><path d="M310 222 Q350 210 390 220 Q430 230 470 216" fill="none" stroke="#4f8a4a" stroke-width="2.6" stroke-linecap="round"/>`;
    t+=[[40,218,1.15],[150,214,.75],[338,212,.8],[448,220,1.25]].map(([x,y,k])=>`<circle cx="${x}" cy="${y-10*k}" r="${26*k}" fill="url(#fh-jack)"/>${jack(x,y,k)}`).join("");
    // la guirlande de fanions orange et violets
    t+=`<path d="M-4 6 Q120 34 240 14 T484 8" fill="none" stroke="${I}" stroke-width="1.4"/>`+Array.from({length:12},(_,i)=>{const x=12+i*40,y=6+16*Math.sin(Math.PI*((x%240)/240))+(x<240?6:0)*Math.sin(Math.PI*x/240);return `<path d="M${f1(x-8)} ${f1(y)} L${f1(x+8)} ${f1(y)} L${x} ${f1(y+14)}Z" fill="${i%2?"#8a5ac0":"#f28a3a"}" stroke="${I}" stroke-width="1.2"/>`}).join("");
    t+=[[280,40,1],[318,108,.7],[420,46,.8],[214,66,.6],[160,30,.55]].map(([x,y,k],i)=>`<g class="fr-bat" style="animation-delay:${sec(i*.3)}"><path transform="translate(${x} ${y}) scale(${k})" d="M0 0 q-8 -10 -20 -6 q5 3 4 8 q6 -3 8 2 q3 -4 8 -4 q5 0 8 4 q2 -5 8 -2 q-1 -5 4 -8 q-12 -4 -20 6Z" fill="#1a1224"/></g>`).join("");
    t+=ghostie(182,118,.85)+ghostie(300,140,.7);
    return `<svg viewBox="0 0 480 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${d}</defs>${t}</svg>`})();
  // Noël : la vitre des Nuits de Noël (vitre-noel.js : aurore, lune, traîneau, village illuminé, grand sapin, neige)
  const xmSVG=(()=>{let o;try{o=outsideNoel()}catch(e){return ""}
    return `<svg viewBox="96 6 408 204" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${pre(`<defs>${o.defs}</defs>${o.st}${o.an}`)}</svg>`})();
  // le nom de la fête est au-dessus de sa tuile, pas dans l'image (02/12/2026, Joffray : « ça prend de la place »)
  const fete=(svg,name,ids,fly,t)=>`<div class="fr-fw" style="animation-delay:${sec(t)}"><em>${name}</em><div class="fr-fete">${svg}
    ${FOX[fly]?`<div class="fr-flyer" style="animation-delay:${sec(t+.4)}"><div>${fox(fly)}</div></div>`:""}
    ${(k=>k.map((id,i)=>`<div class="fr-ff" style="left:${f1(50+(i-(k.length-1)/2)*24)}%;animation-delay:${sec(t+.5+i*.15)}">${fox(id)}</div>`).join(""))(ids.filter(id=>FOX[id]))}</div></div>`;
  // un invité vole dans le ciel de chaque fête (02/12/2026, Joffray) : Feu Follet en fantôme, Ramure en renne du traîneau
  const fetes=fete(hwSVG,"Halloween",["osselet","croquignol","paille"],"feufollet",T[3]+.2)+fete(xmSVG,"Noël",["paillette","barbeneige","guimauve"],"ramure",T[3]+1.9);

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
  // en portrait comme la façade (02/12/2026, Joffray : « agrandis-le comme le tout premier ») : ciel étoilé en haut (y < 0),
  // premier plan en bas (y > 250) : le chemin qui descend, buissons fleuris, champignons, herbes, lucioles
  const glade=`<svg viewBox="0 -120 400 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="fg-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4c4a8e"/><stop offset=".4" stop-color="#9a76b0"/><stop offset=".75" stop-color="#ee9f8c"/><stop offset="1" stop-color="#ffd8a0"/></linearGradient>
      <linearGradient id="fg-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93c276"/><stop offset="1" stop-color="#5c8c55"/></linearGradient>
      <linearGradient id="fg-log" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d29a62"/><stop offset="1" stop-color="#a86c40"/></linearGradient>
      <linearGradient id="fg-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c06a58"/><stop offset="1" stop-color="#94483f"/></linearGradient>
      <linearGradient id="fg-pond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fc8e6"/><stop offset="1" stop-color="#5e8fb8"/></linearGradient>
      <linearGradient id="fg-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#ffe6d6" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <radialGradient id="fg-moon"><stop offset="0" stop-color="#fff2c4" stop-opacity=".8"/><stop offset="1" stop-color="#fff2c4" stop-opacity="0"/></radialGradient></defs>
    <rect y="-120" width="400" height="370" fill="url(#fg-sky)"/>${Array.from({length:26},()=>`<circle cx="${f1(g()*400)}" cy="${f1(-116+g()*120)}" r="${f1(.7+g()*1.2)}" fill="#fff" opacity="${f1(.5+g()*.5)}"/>`).join("")}${[[60,-80],[180,-100],[300,-60],[370,-96],[120,-30]].map(([x,y],i)=>`<path class="fr-tw" style="animation-delay:${sec(i*.4)}" d="M${x} ${y-5} L${x+1.2} ${y-1.2} L${x+5} ${y} L${x+1.2} ${y+1.2} L${x} ${y+5} L${x-1.2} ${y+1.2} L${x-5} ${y} L${x-1.2} ${y-1.2}Z" fill="#fff8d0"/>`).join("")}${Array.from({length:14},()=>`<circle cx="${f1(g()*400)}" cy="${f1(g()*60)}" r="${f1(.7+g())}" fill="#fff" opacity=".85"/>`).join("")}
    <circle cx="322" cy="46" r="48" fill="url(#fg-moon)"/><circle cx="322" cy="46" r="14" fill="#fff4cc" ${L(1.6)}/>
    <g fill="#f7c3b0" opacity=".7"><ellipse cx="80" cy="56" rx="34" ry="7"/><ellipse cx="104" cy="50" rx="20" ry="7"/><ellipse cx="250" cy="70" rx="40" ry="6"/></g>
    <path d="M0 112 L50 84 L96 100 L150 72 L206 98 L262 80 L318 100 L370 82 L400 92 V130 H0Z" fill="#9d93c4"/>
    ${fo}<rect x="0" y="118" width="400" height="40" fill="url(#fg-mist)"/>
    <path d="M0 150 Q100 140 200 146 T400 142 V360 H0Z" fill="url(#fg-grass)"/><path d="M-10 270 Q120 252 240 262 T410 258 V360 H-10Z" fill="#5c8c55" opacity=".35"/>
    <ellipse cx="201" cy="196" rx="74" ry="12" fill="#ffd66b" opacity=".22"/>
    <path d="M60 360 Q40 300 80 250 Q110 214 150 204 Q182 198 201 190" fill="none" stroke="#d8bd8a" stroke-width="20" stroke-linecap="round"/><path d="M60 360 Q40 300 80 250 Q110 214 150 204 Q182 198 201 190" fill="none" stroke="#ecd6a8" stroke-width="13" stroke-linecap="round"/>
    ${(()=>{const tree=(x,y,R,fr)=>{const bl=[[-.6,.2,.55],[.6,.18,.58],[0,-.4,.7],[-.35,.5,.5],[.35,.52,.5],[0,.12,.72]];
      let t=`<path d="M${x-8} ${y+R+70} Q${x-10} ${y+R+78} ${x-18} ${y+R+80} H${x+18} Q${x+10} ${y+R+78} ${x+8} ${y+R+70} Q${x+5} ${y+R*.3} ${x} ${y} Q${x-5} ${y+R*.3} ${x-8} ${y+R+70}Z" fill="url(#fg-trunk)" ${L(2)}/>`
        +`<path d="M${x+2} ${y+R*.7} Q${x+R*.45} ${y+R*.5} ${x+R*.6} ${y+R*.1}" fill="none" stroke="#6a4630" stroke-width="5" stroke-linecap="round"/>`;
      t+=bl.map(([a,b,k])=>`<circle cx="${f1(x+a*R)}" cy="${f1(y+b*R)}" r="${f1(k*R)}" fill="url(#fg-leaf)" ${L(2.2)}/>`).join("")+bl.map(([a,b,k])=>`<circle cx="${f1(x+a*R)}" cy="${f1(y+b*R)}" r="${f1(k*R-1.3)}" fill="url(#fg-leaf)"/>`).join("");
      t+=[[-.5,.55],[.4,.6],[0,.75]].map(([a,b])=>`<path d="M${f1(x+a*R-10)} ${f1(y+b*R)} q10 6 20 0" fill="none" stroke="#3e6640" stroke-width="2" stroke-linecap="round" opacity=".6"/>`).join("");
      t+=[[-.45,-.45],[.15,-.8],[.55,-.1]].map(([a,b])=>`<path d="M${f1(x+a*R-6)} ${f1(y+b*R)} q5 -5 12 -3" fill="none" stroke="#cdeaa8" stroke-width="2.6" stroke-linecap="round"/>`).join("");
      if(fr)t+=[[-.5,.25],[.1,-.3],[.5,.35],[-.15,.55],[.6,-.1],[-.6,-.15]].map(([a,b])=>`<circle cx="${f1(x+a*R)}" cy="${f1(y+b*R)}" r="3" fill="${fr}" stroke="${I}" stroke-width="1"/><circle cx="${f1(x+a*R-1)}" cy="${f1(y+b*R-1)}" r="1" fill="#fff" opacity=".8"/>`).join("");
      return t};
      return `<defs><radialGradient id="fg-leaf" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#9fcf86"/><stop offset=".6" stop-color="#6a9e62"/><stop offset="1" stop-color="#4c7a4e"/></radialGradient>
        <linearGradient id="fg-trunk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9a6a48"/><stop offset="1" stop-color="#6a4630"/></linearGradient>
        <radialGradient id="fg-bush" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#8fc47a"/><stop offset=".65" stop-color="#5c8f58"/><stop offset="1" stop-color="#43704a"/></radialGradient></defs>`
        +tree(392,92,30,"")+tree(38,74,44,"#f47f9a")})()}
    <path d="M58 116 Q90 132 142 124" fill="none" stroke="${I}" stroke-width="1.2"/>${flags}
    <g ${L(1.6)}>${[84,96,108,120].map(x=>`<path d="M${x} 196 V182 l3 -4 3 4 V196Z" fill="#fff6e8"/>`).join("")}<path d="M80 186 H126 M80 192 H126" /></g>
    ${cab}
    <ellipse cx="322" cy="196" rx="50" ry="13" fill="url(#fg-pond)" ${L(2)}/><ellipse cx="322" cy="192" rx="12" ry="3" fill="#fff4cc" opacity=".7"/><ellipse cx="300" cy="199" rx="7" ry="2.6" fill="#7fb87a" stroke="${I}" stroke-width="1"/><circle cx="342" cy="200" r="2.6" fill="#f6a5c8"/>
    <path d="M364 196 q2 -14 0 -22 M370 197 q3 -12 6 -18 M276 194 q-2 -12 -6 -18" fill="none" stroke="#4f7a52" stroke-width="2.4" stroke-linecap="round"/>
    ${lamp(118)}${lamp(282)}
    ${[[66,228],[350,232],[250,236]].map(([x,y])=>`<path d="M${x-6} ${y} q6 -12 12 0Z" fill="#f47f9a" ${L(1.2)}/><rect x="${x-1.5}" y="${y}" width="3" height="5" fill="#fff6e8"/>`).join("")}
    ${[0,1,2].map(i=>`<circle class="fr-smoke" style="animation-delay:${sec(i*.9)}" cx="252" cy="64" r="6" fill="#fff" opacity=".6"/>`).join("")}${flies}
    ${(()=>{let t="";
      const BL=[[-26,-6,22],[0,-18,26],[26,-6,22],[-12,4,20],[14,4,20]];
      const bush=(x,y,k,fl)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="22" rx="50" ry="8" fill="#2e4a32" opacity=".25"/>${BL.map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="url(#fg-bush)" ${L(2)}/>`).join("")}${BL.map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r-1.4}" fill="url(#fg-bush)"/>`).join("")}${BL.map(([a,b,r])=>`<path d="M${a-r*.55} ${b+r*.55} q${r*.55} ${r*.3} ${r*1.1} 0" fill="none" stroke="#3a6040" stroke-width="1.6" opacity=".5" stroke-linecap="round"/>`).join("")}<path d="M-10 -28 q8 -6 16 -2 M-34 -12 q6 -5 12 -3" fill="none" stroke="#8fc07a" stroke-width="2.6" stroke-linecap="round"/>${[[-20,-14],[4,-26],[22,-12],[-6,0],[16,2],[-28,2]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3.4" fill="${fl}" stroke="${I}" stroke-width="1"/><circle cx="${a}" cy="${b}" r="1.2" fill="#fff6c8"/>`).join("")}</g>`;
      // des renards sauvages (02/12/2026, idée de Joffray) : la gamelle, et un inconnu tout noir qui dépasse du buisson de droite
      t+=`<g transform="translate(178 216)"><ellipse cx="0" cy="4" rx="17" ry="4" fill="#3d2a35" opacity=".15"/><path d="M-15 -4 L-12 4 H12 L15 -4Z" fill="#9ec3ef" ${L(1.8)}/><ellipse cx="0" cy="-4" rx="15" ry="4" fill="#7fa8d6" ${L(1.8)}/>${[[-7,-5],[-2,-6],[4,-5],[8,-6],[0,-4]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2" fill="#c98a5a"/>`).join("")}<path d="M-9 1 q9 3 18 0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/></g>`;
      const peek=FOX.pantoufle?`<g class="fr-peek" style="animation-delay:${sec(R4+3.2)}"><g transform="rotate(-12 348 292)"><g class="fr-bob"><g transform="translate(696 0) scale(-1 1)"><g class="fr-sil">${foxSVG(FOX.pantoufle).replace("<svg",'<svg x="310" y="229" width="76" height="76"')}</g></g><text x="348" y="277" text-anchor="middle" font-family="Mochiy Pop One,sans-serif" font-size="22" fill="#fff">?</text></g></g></g>`:"";
      const paws=`<g class="fr-peek" style="animation-delay:${sec(R4+3.2)}">${[[334,295],[364,287]].map(([x,y])=>`<g transform="rotate(-4 ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="9" ry="6" fill="#000"/><path d="M${x-3.6} ${y+4} v-3.6 M${x} ${y+4.6} v-3.6 M${x+3.6} ${y+4} v-3.6" stroke="#3a3a3a" stroke-width="1.4" stroke-linecap="round"/></g>`).join("")}</g>`;
      t+=bush(-6,340,1.3,"#f6a5b4")+peek+bush(362,346,1.5,"#fff0a8")+paws;
      const shroom=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-4 0 V-10 H4 V0Z" fill="#fff6e8" ${L(1.4)}/><path d="M-12 -9 Q-12 -22 0 -22 Q12 -22 12 -9Z" fill="${c}" ${L(1.6)}/><circle cx="-5" cy="-15" r="2" fill="#fff"/><circle cx="4" cy="-17" r="1.6" fill="#fff"/><circle cx="6" cy="-11" r="1.3" fill="#fff"/></g>`;
      t+=shroom(262,318,1.3,"#e85a5a")+shroom(282,322,.9,"#f47f9a")+shroom(134,330,1,"#e85a5a");
      t+=[[160,300],[200,312],[250,296],[290,340],[110,296],[230,340],[30,290],[180,346],[270,320]].map(([x,y],i)=>`<path d="M${x} ${y} V${y-9}" stroke="#4f7a52" stroke-width="1.6"/><circle cx="${x}" cy="${y-11}" r="3.2" fill="${["#f7d77a","#f6a5b4","#c9a8ec","#fff","#9ec3ef"][i%5]}" stroke="${I}" stroke-width=".9"/><circle cx="${x}" cy="${y-11}" r="1" fill="#f2a43a"/>`).join("");
      t+=[[90,330],[210,290],[20,320],[250,350],[150,270]].map(([x,y])=>`<path d="M${x-6} ${y} q2 -10 0 -16 M${x} ${y} q1 -12 4 -18 M${x+6} ${y} q-1 -9 2 -14" fill="none" stroke="#3f6a44" stroke-width="2" stroke-linecap="round"/>`).join("");
      t+=`<ellipse cx="226" cy="324" rx="14" ry="8" fill="#b9aea8" ${L(1.6)}/><ellipse cx="246" cy="330" rx="8" ry="5" fill="#cfc4be" ${L(1.4)}/><path d="M220 320 q6 -3 12 0" stroke="#e4dcd6" stroke-width="2" fill="none" stroke-linecap="round"/>`;
      t+=Array.from({length:12},()=>`<circle class="fr-fly" cx="${f1(10+g()*380)}" cy="${f1(240+g()*110)}" r="${f1(1.4+g()*1.4)}" fill="#fff3a8" style="animation-delay:${f1(g()*2)}s"/>`).join("");
      return t})()}</svg>`;
  const home=`<div class="fr-card fr-glade">${glade}
    <div class="fr-gf" style="left:50%;animation-delay:${sec(R4+1.5)}">${fox("petitpois")}</div><div class="fr-gf" style="left:63%;animation-delay:${sec(R4+1.7)}">${fox("mitaine",{pose:"sit"})}</div>
    <div class="fr-gf" style="left:75%;animation-delay:${sec(R4+1.9)}">${fox("luciole",{pose:"sit"})}</div>
    ${(()=>{const pataud={id:"pataud",name:"Pataud",scale:1.2,c:{b:"#b5774a",ch:"#fbeedd",e:"#5a3424",s:"#5a3424",t:"#fbeedd"}};
      return (FOX.radar?`<div class="fr-wild" style="left:43%;bottom:30%;width:15%;animation-delay:${sec(R4+2.4)}">${foxSVG(FOX.radar,{pose:"eat"})}</div>`:"")
        +`<div class="fr-wild fr-wl" style="left:14%;bottom:34%;width:14%;animation-delay:${sec(R4+2.9)}">${foxSVG(pataud,{pose:"sit"})}</div>`})()}
    <div class="fr-bang" style="left:50%;animation-delay:${sec(R4+2.6)}">!</div>
    <div class="fr-walk" style="animation-delay:${sec(R4+.2)}">${fox("roussette",{pose:"walk",frame:1})}</div>
    <div class="fr-hearts">${[0,1,2].map(i=>`<i style="left:${26+i*9}%;animation-delay:${sec(R4+2.2+i*.2)}">♥</i>`).join("")}</div></div>`;

  const cap=(t,txt)=>`<p class="fr-cap" style="animation-delay:${sec(t)}">${txt}</p>`;
  const sc=(i,body,txt,ct)=>`<div class="fr-s fr-s${i}" style="--d:${sec(T[i])};--l:${sec(T[i+1]-T[i]+.1)}">${body}${cap(ct,txt)}</div>`;
  el.innerHTML=sc(0,facade,"Le Café Frimousse ouvre !",3.4)
    +sc(1,room,"Des clients gourmands à régaler",T[1]+.5)
    +sc(2,`<div class="fr-posts">${posts}</div>`,"Des cafés partout dans le monde",T[2]+.4)
    +sc(3,`<div class="fr-fetes">${fetes}</div>`,"Des évènements toute l'année",T[3]+.4)
    +sc(4,home,"Et un refuge pour souffler",T[4]+.5)
    +`<div class="fr-s fr-s5" style="--d:${sec(T[5])}"><img src="icons/icon-512.png" alt=""><h2>Café Frimousse</h2><p>Touche pour commencer</p></div>
    <span class="fr-skip" style="animation-delay:${sec(T[5])}">Toucher pour passer</span>`;
  document.body.appendChild(el);
  // la musique part quand l'intro est vraiment affichée, et toutes les animations repartent de zéro au même instant :
  // sur téléphone, dessiner les décors prend du temps, et le jingle avait de l'avance sur l'image (02/12/2026, Joffray)
  requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!el.isConnected)return;
    el.getAnimations({subtree:true}).forEach(a=>{try{a.currentTime=0}catch(e){}});
    el.querySelectorAll("svg").forEach(v=>{try{v.setCurrentTime&&v.setCurrentTime(0)}catch(e){}});
    try{MUSIC.jingle("frintro")}catch(e){}}));
  let gone=false;const end=()=>{if(gone)return;gone=true;clearTimeout(auto);try{MUSIC.jingleEnd()}catch(e){}el.classList.add("fr-out");setTimeout(()=>{el.remove();done&&done()},380)};
  const auto=setTimeout(end,45000);
  // un toucher trop tôt (celui qui vient d'entrer) ne doit pas tout passer
  setTimeout(()=>el.addEventListener("pointerdown",end),400);
}
