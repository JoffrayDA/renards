/* Café Frimousse : le choix du monde (08/11/2026, Joffray : « des carrés avec les différents mondes, genre saisons, Petite Italie, Paris »).
   En entrant dans le Café, une carte illustrée par monde ; un monde fermé se montre en gris avec ce qu'il faut faire pour l'ouvrir.
   La flèche de retour d'une carte ramène ici ; celle de cet écran ramène à l'accueil. */
const MONDES=[
  {id:"",name:"Les quatre saisons",sub:"Le premier café",host:"petitpois",max:()=>LASTDAY*3,
    stars:()=>starSum(),day:()=>Math.min(S.day,LASTDAY),last:()=>LASTDAY,open:()=>true,art:()=>mondeArt1()},
  {id:"italie",name:"Petite Italie",sub:"Le Caffè de Lorenzo",host:"lorenzo",max:()=>IT_LAST*3,
    stars:()=>Object.values(S.it.stars).reduce((a,b)=>a+b,0),day:()=>Math.min(S.it.day,IT_LAST),last:()=>IT_LAST,open:()=>itOpen(),art:()=>mondeArtIt()},
  {id:"paris",name:"Paris",sub:"Le Café d'Anatole",host:"anatole",max:()=>PA_DAYS.length*3,
    stars:()=>Object.values(S.pa.stars).reduce((a,b)=>a+b,0),day:()=>Math.min(S.pa.day,PA_DAYS.length),last:()=>PA_DAYS.length,open:()=>paOpen(),art:()=>mondeArtPa()},
  {id:"kyoto",name:"Kyoto",sub:"Le Kitsune Shokudō de Yuzu",host:"yuzu",max:()=>KY_DAYS.length*3,
    stars:()=>Object.values(S.ky.stars).reduce((a,b)=>a+b,0),day:()=>Math.min(S.ky.day,KY_DAYS.length),last:()=>KY_DAYS.length,open:()=>kyOpen(),art:()=>mondeArtKy()}
];
const mSky=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
// les quatre saisons côte à côte, dans la DA de la véranda (01/12/2026, Joffray : « c'est l'ancienne DA ») : chaque bande est
// un morceau du vrai paysage de sa saison (outsideSVG), et le Café Frimousse au premier plan, avec sa terrasse
function mondeArt1(){
  const S4=["automne","hiver","printemps","ete"],CX=[150,300,170,420];let s="",defs="";
  S4.forEach((k,i)=>{const o=outsideSVG(k),p="m1s"+i+"-",vb=`${CX[i]-60} 30 120 170`;
    s+=`<svg x="${i*80}" y="0" width="80" height="150" viewBox="${vb}" preserveAspectRatio="xMidYMax slice">${wScope(`<defs>${o.defs}</defs>${o.st}${o.an}`,p)}</svg>`});
  // fondu entre deux saisons
  for(let i=1;i<4;i++)s+=`<rect x="${i*80-6}" y="0" width="12" height="150" fill="url(#m1fade)"/>`;
  defs+=`<linearGradient id="m1fade" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="m1grd" x1="0" x2="1"><stop offset="0" stop-color="#e8c38e"/><stop offset=".3" stop-color="#eef3fa"/><stop offset=".62" stop-color="#cfe6b0"/><stop offset="1" stop-color="#bfe2a0"/></linearGradient>
    <linearGradient id="m1roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7a99c"/><stop offset="1" stop-color="#e8806f"/></linearGradient>
    <radialGradient id="m1glow"><stop offset="0" stop-color="#ffd66b" stop-opacity=".75"/><stop offset="1" stop-color="#ffd66b" stop-opacity="0"/></radialGradient>`;
  // le sol devant le café, qui passe d'une saison à l'autre, et le chemin
  s+=`<path d="M-4 136 Q80 126 160 132 Q240 126 324 134 V154 H-4Z" fill="url(#m1grd)" ${BO}/><path d="M146 150 Q152 140 160 137 Q168 140 174 150Z" fill="#f2e2c4"/>`;
  // le café : maison à colombages, toit rose en tuiles, cheminée qui fume, store rayé, fenêtres chaudes, jardinières, enseigne
  const cx=160,by=136,L=`stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`;
  s+=`<ellipse cx="${cx}" cy="${by+1}" rx="62" ry="5" fill="#5b4250" opacity=".14"/>
    <circle cx="${cx+30}" cy="${by-74}" r="5" fill="#fff" opacity=".7"/><circle cx="${cx+36}" cy="${by-84}" r="6.5" fill="#fff" opacity=".55"/><circle cx="${cx+44}" cy="${by-95}" r="8" fill="#fff" opacity=".4"/>
    <rect x="${cx+22}" y="${by-76}" width="12" height="22" fill="#c98f6a" ${L}/><rect x="${cx+20}" y="${by-79}" width="16" height="5" rx="2" fill="#a8705a" ${L}/>
    <rect x="${cx-46}" y="${by-44}" width="92" height="44" fill="#fff5e8" ${L}/>
    <path d="M${cx-46} ${by-30} H${cx+46} M${cx-24} ${by-44} V${by} M${cx+24} ${by-44} V${by}" stroke="#c8946a" stroke-width="2.6"/>
    <path d="M${cx-56} ${by-40} L${cx} ${by-82} L${cx+56} ${by-40}Z" fill="url(#m1roof)" ${L}/>
    ${[0,1,2,3].map(j=>`<path d="M${cx-48+j*6} ${by-46-j*6} Q${cx} ${by-50-j*7.6} ${cx+48-j*6} ${by-46-j*6}" fill="none" stroke="#d9705f" stroke-width="1.4"/>`).join("")}
    <circle cx="${cx}" cy="${by-60}" r="7" fill="#ffe3a0" ${L}/><path d="M${cx} ${by-67} V${by-53} M${cx-7} ${by-60} H${cx+7}" stroke="#c8946a" stroke-width="1.6"/>
    ${[-35,35].map(d=>`<circle cx="${cx+d}" cy="${by-20}" r="16" fill="url(#m1glow)"/><rect x="${cx+d-9}" y="${by-28}" width="18" height="15" rx="2" fill="#ffe3a0" ${L}/><path d="M${cx+d} ${by-28} V${by-13} M${cx+d-9} ${by-20.5} H${cx+d+9}" stroke="#c8946a" stroke-width="1.6"/>
      <rect x="${cx+d-11}" y="${by-13}" width="22" height="5" rx="1.5" fill="#a8705a" ${L}/>${[-7,-2,3,8].map((e,j)=>`<circle cx="${cx+d+e}" cy="${by-14.5}" r="2.2" fill="${["#f6a5c0","#e2546e","#f7d77a","#f6a5c0"][j]}"/>`).join("")}`).join("")}
    <path d="M${cx-14} ${by} V${by-24} Q${cx} ${by-36} ${cx+14} ${by-24} V${by}Z" fill="#c8946a" ${L}/><circle cx="${cx+8}" cy="${by-12}" r="1.4" fill="${INK}"/>
    <path d="M${cx-20} ${by-30} H${cx+20} L${cx+23} ${by-25} H${cx-23}Z" fill="#fff" ${L}/>${[0,1,2,3,4,5,6,7].map(j=>`<path d="M${cx-20+j*5} ${by-30} h2.6 l1 5 h-2.8Z" fill="#f59a8b"/>`).join("")}
    <path d="M${cx-23} ${by-25} ${[0,1,2,3,4,5,6,7,8].map(j=>`q2.55 3.4 5.1 0`).join(" ")}" fill="#f59a8b" ${L}/>
    <rect x="${cx-15}" y="${by-43}" width="30" height="11" rx="3" fill="#fffaf2" ${L}/><text x="${cx}" y="${by-34.6}" text-anchor="middle" font-family="'Mochiy Pop One',sans-serif" font-size="7.4" fill="#e8806f">Café</text>`;
  // la terrasse : petite table ronde et deux chaises, une tasse qui fume
  s+=`<g ${L}><path d="M${cx-78} ${by} V${by-14}" /><ellipse cx="${cx-78}" cy="${by-15}" rx="10" ry="3" fill="#fffaf2"/><path d="M${cx-84} ${by} h12" />
    <path d="M${cx-96} ${by} V${by-16} M${cx-96} ${by-9} h8 V${by}" fill="none" stroke="#c8946a" stroke-width="2.6"/><path d="M${cx-60} ${by} V${by-16} M${cx-60} ${by-9} h-8 V${by}" fill="none" stroke="#c8946a" stroke-width="2.6"/>
    <rect x="${cx-81}" y="${by-22}" width="6" height="5" rx="1.5" fill="#fff"/></g><path d="M${cx-79} ${by-24} q-1.4 -2 0 -4" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>`;
  return `<defs>${defs}</defs>`+s;
}
// la tour penchée, les cyprès et le Caffè au coucher du soleil
function mondeArtIt(){
  let s=`<rect width="320" height="150" fill="url(#mw2)"/><circle cx="250" cy="58" r="22" fill="#ffe3a0" opacity=".9"/>`;
  s+=`<path d="M0 112 Q80 86 170 104 T320 96 V150 H0Z" fill="#e9c98f" ${BO}/><path d="M0 132 Q100 116 200 128 T320 124 V150 H0Z" fill="#d7b67a" ${BO}/>`;
  s+=pisaSVG(64,128,.58)+itCypress(112,130,.8)+itCypress(296,128,.9)+itCypress(276,132,.7);
  s+=`<g transform="translate(196 134) scale(.52)">${itCafeSVG(0,0)}</g>`;
  return `<defs>${mSky("mw2","#f6b48a","#fde7c4")}</defs>`+s;
}
// la tour Eiffel, les arbres des quais et le Café
function mondeArtPa(){
  let s=`<rect width="320" height="150" fill="url(#mw3)"/>`;
  s+=`<path d="M0 118 Q160 104 320 118 V150 H0Z" fill="#cfdcc4" ${BO}/><path d="M0 136 H320 V150 H0Z" fill="#e6dccb" ${BO}/>`;
  s+=paEiffel(70,132,124)+paTree(26,134,.9)+paTree(122,136,.8)+paTree(300,134,.9);
  s+=`<g transform="translate(212 136) scale(.48)">${paCafeSVG(0,0)}</g>`;
  return `<defs>${PA_DEFS}${mSky("mw3","#bcd6ee","#f3eee6")}</defs>`+s;
}
// le chemin des torii, la pagode et la cantine au soir du Matsuri
function mondeArtKy(){
  let s=`<rect width="320" height="150" fill="url(#mw4)"/><circle cx="60" cy="50" r="18" fill="#fff2c8" opacity=".95"/>`;
  s+=`<path d="M0 108 Q90 82 180 100 T320 92 V150 H0Z" fill="#a9c79a" ${BO}/><path d="M0 132 Q120 120 220 130 T320 128 V150 H0Z" fill="#e6dccb" ${BO}/>`;
  s+=kyPagoda(272,124,.62)+kySakura(16,136,.66)+kyTorii(64,138,1);
  s+=`<g transform="translate(176 138) scale(.5)">${kyCafeSVG(0,0)}</g>`;
  return `<defs>${KY_DEFS}${mSky("mw4","#eaa6b6","#fde6d4")}</defs>`+s;
}
// ids propres à chaque vignette : sinon url(#ky-wood) visait la carte du quartier, cachée, et le Shokudō devenait invisible (Joffray, 12/11/2026)
const wScope=(svg,p)=>svg.replace(/id="([^"]+)"/g,`id="${p}$1"`).replace(/url\(#([^)]+)\)/g,`url(#${p}$1)`).replace(/href="#([^"]+)"/g,`href="#${p}$1"`);
function openWorlds(){
  closeSheet();closeMap();$("worlds").hidden=false;document.body.style.overflow="hidden";
  MUSIC.want(HW?"fantomes":xmasDay()?"xm5":"ukulele");
  inNoel=false;
  // le monde de Noël (noelmonde.js) n'apparaît que du 1er décembre au 6 janvier
  $("wlist").innerHTML=MONDES.filter(m=>!m.show||m.show()).map(m=>{const ok=m.open(),f=FOX[m.host],st=m.stars(),mx=m.max();
    const fox=foxSVG({...f,scale:1},ok?{pose:"sit"}:{pose:"sit",sil:true});
    const info=ok?`<span class="wst">★ ${st} / ${mx}</span><span class="wbar"><i style="width:${Math.round(st/mx*100)}%"></i></span><span class="wday">${m.day()>=m.last()&&st>=mx?"Tout en ★★★ !":`${m.unit||"Jour"} ${m.day()} / ${m.last()}`}</span>`
      :`<span class="wlock">${WORLDS[m.id].lockMsg}</span>`;
    return `<button class="wcard${ok?"":" locked"}${m.id==="noel"?" wnoel":WORLD===m.id?" cur":""}" data-world="${m.id}" type="button"><span class="wart"><svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${wScope(m.art(),"w"+m.id+"-")}</svg><span class="wfox">${fox}</span></span>
      <span class="wtxt"><b>${m.name}</b><small>${m.sub}</small>${info}</span></button>`}).join("")
    +`<div class="wcard soon"><b>Bientôt</b><small>D'autres quartiers arrivent…</small></div>`;
}
function closeWorlds(){$("worlds").hidden=true}

/* ---------- la barre d'onglets en bas (04/12/2026, Joffray : version B de tools/onglets.html) ----------
   la même partout : écran des mondes, carte d'un café, carte de Noël (où Boutique devient l'Atelier et Carnet le carnet de Noël) */
const TAB_INK="#5b4250";
const TAB_ICO={
  worlds:`<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="#9fd3e8"/><path d="M8 11c3 1 4 4 7 3s2-5 6-5M6 19c4-1 5 3 9 2s3 4 7 3" fill="none" stroke="#7cbf6a" stroke-width="3.4" stroke-linecap="round"/><circle cx="16" cy="16" r="12" fill="none" stroke="${TAB_INK}" stroke-width="2.6"/></svg>`,
  map:`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 8l8-3 8 3 8-3v19l-8 3-8-3-8 3z" fill="#fff3d6" stroke="${TAB_INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M12 5v19M20 8v19" stroke="${TAB_INK}" stroke-width="2"/><path d="M7 20c3-2 5 1 8-2s5-4 10-6" fill="none" stroke="#f08a6c" stroke-width="2.2" stroke-dasharray="2.5 2.5" stroke-linecap="round"/></svg>`,
  shop:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="6" y="13" width="20" height="14" rx="2" fill="#fff3d6" stroke="${TAB_INK}" stroke-width="2.6"/><path d="M4 13l3-7h18l3 7z" fill="#f08a6c" stroke="${TAB_INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M11 6l-1.5 7M16 6v7M21 6l1.5 7" stroke="#fff" stroke-width="2"/><rect x="13" y="18" width="6" height="9" rx="1" fill="#c99e6e" stroke="${TAB_INK}" stroke-width="2"/></svg>`,
  quests:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="7" y="4" width="18" height="24" rx="3" fill="#fff" stroke="${TAB_INK}" stroke-width="2.6"/><path d="M11 11l2 2 3-4M11 18l2 2 3-4" fill="none" stroke="#7cbf6a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 12h4M18 19h4" stroke="${TAB_INK}" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  carnet:`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 6h9c1 0 1 1 1 2v19c0-1-1-2-2-2H6z" fill="#ffd8c7" stroke="${TAB_INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M26 6h-9c-1 0-1 1-1 2v19c0-1 1-2 2-2h8z" fill="#ffd8c7" stroke="${TAB_INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M9 14q1.5-3 3 0M20 14q1.5-3 3 0" fill="none" stroke="${TAB_INK}" stroke-width="1.8"/><path d="M10 18h3M20 18h3" stroke="#f3a3b4" stroke-width="2.2" stroke-linecap="round"/></svg>`};
// les pastilles d'événement posées sur la carte (Halloween, Noël)
const EV_ICO={
  noel:`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4l7 10h-4l6 8h-5l5 6H7l5-6H7l6-8H9z" fill="#3f9a5b" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><circle cx="16" cy="4.5" r="2.6" fill="#f6cc4e"/></svg>`,
  hw:`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 9c-1-3 0-5 2-6" fill="none" stroke="#3f7a3a" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="16" cy="19" rx="12" ry="10" fill="#f6a03c" stroke="#fff" stroke-width="2"/><path d="M16 9v20M9 11c-2 5-2 11 0 16M23 11c2 5 2 11 0 16" fill="none" stroke="#d9762a" stroke-width="1.6"/><path d="M10 17l3 2-3 1zM22 17l-3 2 3 1zM11 23q5 4 10 0" fill="#5b4250" stroke="#5b4250" stroke-width="1.4" stroke-linejoin="round"/></svg>`};
// noel : la carte de Noël (Atelier, carnet de Noël, retour à sa propre carte)
function tabBar(on,noel){
  const T=[["worlds","Mondes","worlds"],["map","Carte",noel?"noelmap":"map"],["shop",noel?"Atelier":"Boutique",noel?"noelshop":"shop"],["quests","Quêtes","quests"],["carnet","Carnet",noel?"noelcarnet":"carnet"]];
  return T.map(([k,n,a])=>`<button class="tb${k===on?" on":""}${noel&&k==="shop"?" nm-shop":""}" data-act="${a}" type="button">${TAB_ICO[k]}<span>${n}</span></button>`).join("")}
for(const t of document.querySelectorAll(".tabbar[data-on]"))t.innerHTML=tabBar(t.dataset.on==="mondes"?"worlds":"map");
// sur l'écran des mondes : « Carte » rouvre le café où l'on était
$("worlds").querySelector(".tabbar").addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;bip("tap");
  const a=b.dataset.act;if(a==="worlds")return;if(a==="map"){closeWorlds();goWorld(WORLD&&!WORLDS[WORLD].isOpen()?"":WORLD);return}onAct(a)});
$("wlist").addEventListener("click",e=>{const b=e.target.closest("[data-world]");if(!b)return;const id=b.dataset.world,m=MONDES.find(x=>x.id===id);
  if(id==="noel"){bip("tap");openNoelWorld();return}
  if(!m.open()){toast(WORLDS[id].lockMsg);return}
  bip("tap");closeWorlds();goWorld(id)});
