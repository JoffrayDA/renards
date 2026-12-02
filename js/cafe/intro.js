/* Café Frimousse : l'intro du jeu (02/12/2026, retours d'un testeur : « je savais pas c'était quoi le jeu principal » ; Joffray a
   choisi la version de 15 secondes). Jouée une fois, au premier lancement du Café, avant le prénom (S.frIntro) ; on la revoit depuis
   l'accueil (cafe.html?intro=1). On touche pour passer.
   1. 0-6 s : le Café Frimousse ouvre (pancarte retournée), des clients entrent, commandent, paient (« Un petit café… »)
   2. 6-10 s : trois cartes postales des vitres des quartiers, Petite Italie, Paris, Kyoto, avec leur hôte (« …à ouvrir partout »)
   3. 10-13 s : le soir, Roussette rentre au refuge, Petit Pois et les autres l'accueillent (« …et un refuge pour souffler »)
   4. 13 s : le logo, « Touche pour commencer ».
   Les dessins sont ceux du jeu (bgSVG, counterSVG, outsideIt/Pa/Ky, foxSVG) ; leurs ids sont préfixés pour ne pas se mélanger avec
   la salle déjà dessinée dans la page, et sans le filtre #wobble (rien ne doit être recalculé à chaque image). Mouvements en CSS. */
const FR_Q=new URLSearchParams(location.search).get("intro");
let frDone=false;
// la première fois (partie neuve), ou demandée depuis l'accueil
const frWant=()=>!frDone&&(!!FR_Q||!S.named&&!S.frIntro);
function frIntro(done){
  frDone=true;S.frIntro=1;save();
  const old=$("frintro");if(old)old.remove();
  let n=0;const pre=s=>{const p="fi"+(n++)+"-";return s.replace(/ filter="url\(#wobble\)"/g,"").replace(/id="([^"]+)"/g,`id="${p}$1"`).replace(/url\(#([^)]+)\)/g,`url(#${p}$1)`).replace(/href="#([^"]+)"/g,`href="#${p}$1"`)};
  const fox=(id,o={})=>FOX[id]?foxSVG(FOX[id],{pose:"happy",...o}):"";
  const el=document.createElement("div");el.id="frintro";el.setAttribute("role","button");el.setAttribute("aria-label","Présentation du jeu : touche pour passer");

  // 1. la salle du café
  const clients=[["mitaine",14,2.5,"cafe"],["luciole",62,2.9,"croissant"],["gaston",80,3.3,"cafe"]].filter(c=>FOX[c[0]]);
  const room=`<div class="fr-room">${pre(bgSVG())}
    ${clients.map(([id,x,t,k])=>`<div class="fr-cust" style="left:${x}%;animation-delay:${t}s"><div class="fr-bub" style="animation-delay:${t+1.2}s">${icon(k,SEA)}</div>
      <div class="fr-paid" style="animation-delay:${t+2.3}s">${coinSVG}</div>${fox(id,{pose:"sit"})}</div>`).join("")}
    <div class="fr-counter">${pre(counterSVG())}</div>
    <div class="fr-sign"><div class="fr-sign-in"><b>Fermé</b><b class="o">Ouvert</b></div></div>
    <div class="fr-me">${fox("roussette")}</div></div>`;

  // 2. les cartes postales des quartiers
  const post=(f,name,host,t)=>{let o;try{o=f()}catch(e){return ""}
    return `<div class="fr-post" style="animation-delay:${t}s"><svg viewBox="60 0 480 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${pre(`<defs>${o.defs}</defs>${o.st}${o.an}`)}</svg>
      <em>${name}</em><div class="fr-host">${fox(host)}</div></div>`};
  const posts=post(outsideIt,"Petite Italie","lorenzo",6.3)+post(outsidePa,"Paris","anatole",7.2)+post(outsideKy,"Kyoto","yuzu",8.1);

  // 3. le refuge, le soir : ciel du couchant, forêt, maison en rondins, mare, lanternes, lucioles
  const r=rng(5),f1=v=>v.toFixed(1),I=INK;
  let trees="";for(let x=-10;x<420;x+=22+r()*14)trees+=`<ellipse cx="${f1(x)}" cy="${f1(120+r()*10)}" rx="${f1(18+r()*10)}" ry="${f1(30+r()*14)}" fill="${r()<.5?"#3f5f4a":"#4a6d50"}"/>`;
  let flies="";for(let i=0;i<14;i++)flies+=`<circle class="fr-fly" cx="${f1(20+r()*360)}" cy="${f1(110+r()*110)}" r="${f1(1.4+r()*1.2)}" fill="#fff3a8" style="animation-delay:${f1(r()*2)}s"/>`;
  const lamp=x=>`<g stroke="${I}" stroke-width="2"><path d="M${x} 214 V176" /><rect x="${x-6}" y="166" width="12" height="13" rx="3" fill="#ffd66b"/></g><circle cx="${x}" cy="172" r="16" fill="#ffd66b" opacity=".3"/>`;
  const glade=`<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><linearGradient id="fr-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5c5a9c"/><stop offset=".55" stop-color="#e99a8a"/><stop offset="1" stop-color="#ffd49a"/></linearGradient>
      <linearGradient id="fr-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fbf72"/><stop offset="1" stop-color="#5f8f55"/></linearGradient></defs>
    <rect width="400" height="250" fill="url(#fr-sky)"/><circle cx="300" cy="118" r="26" fill="#ffe9b0" opacity=".9"/>
    ${[[40,30],[120,18],[200,40],[330,24],[370,50]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#fff"/>`).join("")}
    ${trees}<path d="M0 140 Q100 128 200 136 T400 132 V250 H0Z" fill="url(#fr-grass)"/>
    <path d="M60 250 Q120 200 190 186" fill="none" stroke="#e8cf9c" stroke-width="16" stroke-linecap="round"/>
    <g stroke="${I}" stroke-width="2.6" stroke-linejoin="round"><path d="M150 186 V132 L200 100 L250 132 V186Z" fill="#b07a4a"/>${[142,152,162,172].map(y=>`<path d="M152 ${y} H248" stroke-width="1.4" opacity=".5"/>`).join("")}
      <path d="M138 136 L200 92 L262 136" fill="none" stroke="#7a4a32" stroke-width="9"/><rect x="190" y="150" width="20" height="36" rx="9" fill="#7a4a32"/>
      <rect x="162" y="142" width="18" height="16" rx="3" fill="#ffd66b"/><rect x="220" y="142" width="18" height="16" rx="3" fill="#ffd66b"/>
      <ellipse cx="320" cy="200" rx="46" ry="14" fill="#7fb6d6"/></g>
    <ellipse cx="310" cy="197" rx="14" ry="3" fill="#fff" opacity=".5"/>${lamp(110)}${lamp(282)}${flies}</svg>`;
  const home=`<div class="fr-glade">${glade}
    <div class="fr-gf" style="left:52%">${fox("petitpois")}</div><div class="fr-gf" style="left:70%;animation-delay:10.9s">${fox("mitaine",{pose:"sit"})}</div>
    <div class="fr-gf" style="left:84%;animation-delay:11.1s">${fox("luciole",{pose:"sit"})}</div>
    <div class="fr-walk">${fox("roussette",{pose:"walk",frame:1})}</div>
    <div class="fr-hearts">${[0,1,2].map(i=>`<i style="left:${26+i*9}%;animation-delay:${12.1+i*.2}s">♥</i>`).join("")}</div></div>`;

  el.innerHTML=`
    <div class="fr-s fr-s1" style="--d:0s;--l:6.2s">${room}<p class="fr-cap"><span style="animation-delay:.4s">Un petit café…</span><span style="animation-delay:2.8s">…des clients gourmands…</span></p></div>
    <div class="fr-s fr-s2" style="--d:6.1s;--l:4.3s"><div class="fr-posts">${posts}</div><p class="fr-cap"><span style="animation-delay:6.4s">…des cafés à ouvrir partout dans le monde…</span></p></div>
    <div class="fr-s fr-s3" style="--d:10.3s;--l:3.3s">${home}<p class="fr-cap"><span style="animation-delay:10.6s">…et un refuge pour souffler.</span></p></div>
    <div class="fr-s fr-s4" style="--d:13.5s;--l:999s"><img src="icons/icon-512.png" alt=""><h2>Café Frimousse</h2><p>Touche pour commencer</p></div>
    <span class="fr-skip">Toucher pour passer</span>`;
  document.body.appendChild(el);
  try{MUSIC.jingle("frintro")}catch(e){}
  let gone=false;const end=()=>{if(gone)return;gone=true;clearTimeout(auto);try{MUSIC.jingleEnd()}catch(e){}el.classList.add("fr-out");setTimeout(()=>{el.remove();done&&done()},380)};
  const auto=setTimeout(end,30000);
  // un toucher trop tôt (celui qui vient d'entrer) ne doit pas tout passer
  setTimeout(()=>el.addEventListener("pointerdown",end),400);
}
