/* Café Frimousse : les Nuits de Noël (01/11/2026, demande de Joffray : « beaucoup plus de niveaux que 5 », une carte toute de Noël).
   24 nuits, du 1er décembre au 6 janvier (xmasDay, js/tenues.js) : chacune reprend le rythme d'un jour de référence (base) avec
   d'autres commandes (graine), objectifs calculés par `python tools/balance-bot.py --noel`. Une nuit s'ouvre quand son jour de
   référence est réussi et la nuit précédente a ★. Les recettes y changent de nom et de dessin (VAR.noel, ICON["clé@noel"]) : vin chaud,
   thé de Noël, pain d'épice, sucre d'orge, chocolat cannelle, lait de poule, bûche ; la clé, le prix et la cuisson ne changent pas.
   Les VIP sont les invités de Noël (NOELF), qui donnent un sucre d'orge ; les nouvelles étoiles paient en sucres d'orge.
   Réussir la dernière garde Guimauve au café toute l'année (S.noelKeep). Étoiles dans S.noelStars. */
// recalculées le 02/12/2026 avec l'équipement de l'atelier prévu à chaque nuit (NOEL_KIT), départ au jour 5 (python tools/balance-bot.py --noel)
const NOEL_NIGHTS=[{base:5,seed:68,goal:103},{base:6,seed:62,goal:123},{base:7,seed:76,goal:138},{base:8,seed:60,goal:142},{base:9,seed:61,goal:157},{base:10,seed:68,goal:176},{base:11,seed:71,goal:212},{base:12,seed:65,goal:209},{base:13,seed:60,goal:209},{base:14,seed:68,goal:253},{base:15,seed:61,goal:246},{base:16,seed:63,goal:257},{base:17,seed:76,goal:277},{base:18,seed:62,goal:293},{base:20,seed:61,goal:343},{base:22,seed:71,goal:388},{base:24,seed:63,goal:353},{base:26,seed:77,goal:358},{base:28,seed:60,goal:349},{base:30,seed:73,goal:401},{base:32,seed:61,goal:484},{base:34,seed:64,goal:409},{base:37,seed:71,goal:416},{base:40,seed:60,goal:404}];
const NOEL_NAMES=["Nuit des premiers flocons","Nuit des guirlandes","Nuit des bougies","Nuit du pain d'épice","Nuit des lutins","Nuit des clochettes","Nuit des marrons chauds","Nuit des étoiles filantes",
  "Nuit du chocolat chaud","Nuit des bonhommes de neige","Nuit des aurores","Nuit des cadeaux","Nuit du gui","Nuit des lanternes de glace","Nuit des chants","Nuit du traîneau",
  "Nuit des rennes","Nuit du grand froid","Nuit des biscuits","Nuit des souhaits","Nuit des sucres d'orge","Nuit de la bûche","Nuit des lumières","Grande nuit de Noël"];
const NOELF=FOXES.filter(f=>f.event==="noel");
S.noelStars=S.noelStars||{};
// ouvert à tous (01/12/2026, choix de Joffray) : plus besoin d'avoir réussi le jour de référence, seulement la nuit précédente
// la Grande nuit (24) attend le 24 décembre : sa scène voit Barbe-Neige partir seul, le soir de son crash à la Clairière (03/12/2026, Joffray)
const NOEL_LAST_DAY=24,noelDateLock=n=>n===NOEL_NIGHTS.length&&xmasDay()<NOEL_LAST_DAY&&!S.noelStars[n];
const noelNightOpen=n=>xmasDay()>0&&!noelDateLock(n)&&(n===1||(S.noelStars[n-1]||0)>0);
/* ---------- l'atelier de Noël ---------- */
// le monde de Noël a son propre équipement, payé en sucres d'orge (02/12/2026, Joffray : « on va pas faire un vin chaud par un
// vin chaud, il faut qu'il y ait de la difficulté ») : S.noelOwn, lu par noelOwn (data.js) pendant une nuit. Avant, aucune
// amélioration (01/12/2026 : avec celles du café, « j'ai toutes les améliorations direct »). Prix par niveau (NOEL_UP) ;
// les achats des dernières saisons s'ouvrent aux nuits 12 et 18 (NOEL_FROM). NOEL_KIT : les achats prévus à chaque nuit,
// avec lesquels python tools/balance-bot.py --noel calcule les objectifs ; chaque niveau en plus relève l'objectif de 3 %
// (25 % au plus), seulement tant que la nuit n'est pas réussie, comme equipBonus au café
const NOEL_UP={plantes:[2,7],double:[3,9],comptoir1:[4,7],fourpro:[4,9],guirlande:[3,9],plateau:[4,9],barista:[5,8,12],coussins:[4,8],disque:[5],machines:[8],four2:[12],fauteuils:[8],lanternes:[10]};
const NOEL_FROM={21:12,31:18};
const NOEL_KIT=[["double",1,2],["plantes",1,3],["comptoir1",1,4],["fourpro",1,5],["plateau",1,6],["guirlande",1,7],["barista",1,9],["coussins",1,10],["double",2,12],["comptoir1",2,13],["machines",1,14],["disque",1,15],["plantes",2,17],["plateau",2,19],["fourpro",2,20],["barista",2,22]];
S.noelOwn=S.noelOwn||{};
const nlv=id=>+S.noelOwn[id]||0;
const noelBest=()=>Math.max(0,...Object.keys(S.noelStars).filter(k=>S.noelStars[k]>0).map(Number));
const nupLocked=nx=>!!nx.from&&noelBest()<NOEL_FROM[nx.from]-1;
function noelBonus(n){if((S.noelStars[n]||0)>0)return 0;let c=0;
  for(const u of ALLUP){const k=Math.max(0,...NOEL_KIT.filter(x=>x[0]===u.id&&x[2]<=n).map(x=>x[1]));c+=Math.max(0,nlv(u.id)-k)}
  return Math.min(.25,EQUIP*c)}
const noelGoal=n=>Math.round(NOEL_NIGHTS[n-1].goal*(1+noelBonus(n)));
// le prochain achat prévu qui manque (conseil de la fiche d'une nuit)
const noelMiss=n=>NOEL_KIT.find(([id,l,d])=>d<=n&&nlv(id)<l);
const nupCan=()=>ALLUP.some(u=>{const n=nlv(u.id),nx=u.lv[n];return nx&&NOEL_UP[u.id]&&!nupLocked(nx)&&sucresN()>=NOEL_UP[u.id][n]});
// même mise en page que la boutique des autres mondes (02/12/2026, Joffray : « pourquoi l'Atelier est différent ? ») :
// deux coins Comptoir et Salle avec pastille, cadenas et nuit à la place du bouton, « Améliorer » pour un niveau de plus
let nupSide="equip";
const nupAny=g=>UPG[g].some(u=>{const P=NOEL_UP[u.id],n=nlv(u.id),nx=u.lv[n];return P&&nx&&n<P.length&&!nupLocked(nx)&&sucresN()>=P[n]});
function noelShop(){
  const lockSVG=`<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4" y="9" width="12" height="9" rx="2.5" fill="#f2c75c" ${K}/><path d="M7 9 V6.5 a3 3 0 0 1 6 0 V9" fill="none" ${K}/></svg>`;
  const row=u=>{const P=NOEL_UP[u.id];if(!P)return "";const n=nlv(u.id),max=Math.min(u.lv.length,P.length),nx=n<max?u.lv[n]:null,early=nx&&nupLocked(nx);
    const dots=max>1?`<span class="lvd">${u.lv.slice(0,max).map((_,i)=>`<i${i<n?' class="on"':""}></i>`).join("")}</span>`:"";
    const desc=nx?(n?`<b>Niv. ${n+1} :</b> ${nx.d}`:nx.d)+(early?` <b>Se débloque à la nuit ${NOEL_FROM[nx.from]}.</b>`:""):lvDesc(u,n);
    return `<div class="it" data-uid="${u.id}"><span class="ic">${icon((nx||u.lv[n-1]).ic||u.id)}</span><span class="tx"><strong>${u.name}${dots}</strong><span>${desc}</span></span><span class="side">${nx?`<span class="price">${sucreSVG}${P[n]}</span>${early?`<span class="ulock" aria-label="Se débloque à la nuit ${NOEL_FROM[nx.from]}">${lockSVG}Nuit ${NOEL_FROM[nx.from]}</span>`:`<button class="btn" data-nbuy="${u.id}" type="button" ${sucresN()>=P[n]?"":"disabled"}>${n?"Améliorer":"Acheter"}</button>`}`:`<span class="owned">${max>1?"Niveau max":"Acheté"}</span>`}</span></div>`};
  const sd=nupSide;
  const seg=`<div class="useg">${[["equip","Comptoir","préparer plus vite"],["deco","Salle","patience, pourboires, VIP"]].map(([g,t,s])=>`<button class="${sd===g?"on":""}" data-nside="${g}" type="button">${nupAny(g)?`<i class="udot" aria-label="À acheter"></i>`:""}<span class="ic">${icon(g==="equip"?"double":"plantes")}</span><b>${t}</b><small>${s}</small></button>`).join("")}</div>`;
  openSheet(`<div class="shophd"><h2>L'atelier de Noël</h2><div class="wallet"><span>${sucreSVG}<b>${sucresN()}</b></span></div></div>
  <p class="sub" style="background:#fde8ea;border-radius:12px;padding:8px 10px">L'équipement du chalet ne sert qu'aux nuits de Noël. Il se paie en sucres d'orge.</p>
  <div class="shop">${seg}${UPG[sd].map(row).join("")}</div>`);
  const sc=$("sheet-in");if(noelShop.y!=null){sc.scrollTop=noelShop.y;noelShop.y=null}
}
function noelBuy(id){const u=ALLUP.find(x=>x.id===id),n=nlv(id),nx=u&&u.lv[n],p=nx&&NOEL_UP[id]&&NOEL_UP[id][n];
  if(!p||nupLocked(nx)||sucresN()<p)return;addSucres(-p);S.noelOwn[id]=n+1;noelOwnC=null;save();bip("buy");toast(n?`${u.name} : niveau ${n+1} !`:`${u.name} : installé au chalet !`);
  noelShop.y=$("sheet-in").scrollTop;noelShop();if(typeof renderNoelMap==="function"&&!$("nmap").hidden)renderNoelMap()}
function addSucres(n){const b=bourse();b.sucres=(b.sucres||0)+n;putBourse(b)}

/* ---------- la carte de Noël ---------- */
VAR.noel={cafe:["Vin chaud","vins chauds"],the:["Thé de Noël","thés de Noël"],croissant:["Pain d'épice","pains d'épice"],cookie:["Sucre d'orge","sucres d'orge"],
  choco:["Chocolat cannelle","chocolats cannelle"],smoothie:["Lait de poule","laits de poule"],gateau:["Bûche de Noël","parts de bûche"]};
Object.assign(ICON,{
  "cafe@noel":cup("#e8a0a0","#9a3a4a",`<circle cx="25" cy="15.5" r="4.6" fill="#f7a64a" stroke="${INK}" stroke-width="1.6"/><path d="M25 11 V20 M20.4 15.5 H29.6" stroke="#fbd28a" stroke-width="1.2"/><path d="M9 6 L15 14" stroke="#a8603a" stroke-width="3" stroke-linecap="round"/>`),
  "the@noel":cup("#cfe8d6","#d9a85a",`<g transform="translate(17 8)" stroke="${INK}" stroke-width="1.2">${[0,60,120,180,240,300].map(a=>`<ellipse cx="0" cy="-3.6" rx="1.8" ry="3.6" fill="#a8603a" transform="rotate(${a})"/>`).join("")}<circle r="1.6" fill="#7a4028"/></g>`),
  "croissant@noel":`<ellipse cx="20" cy="35" rx="13" ry="2.4" fill="#f7b7c3" opacity=".7"/><path d="M20 4 a6 6 0 0 1 6 6 a6 6 0 0 1 -1.2 3.6 L33 16 Q37 18 34 22 L27 21 L30 32 Q31 36 27 35 L20 28 L13 35 Q9 36 10 32 L13 21 L6 22 Q3 18 7 16 L15.2 13.6 A6 6 0 0 1 14 10 a6 6 0 0 1 6 -6Z" fill="#c8844a" ${K}/><path d="M9 18.6 q2 -1.4 4 0 M27 18.6 q2 -1.4 4 0 M14 30 q1.6 -1.6 3.2 0 M22.8 30 q1.6 -1.6 3.2 0" fill="none" stroke="#fffaf2" stroke-width="1.6" stroke-linecap="round"/><circle cx="17.6" cy="9" r="1.1" fill="${INK}"/><circle cx="22.4" cy="9" r="1.1" fill="${INK}"/><path d="M18 12 q2 1.6 4 0" fill="none" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/><circle cx="20" cy="18" r="1.6" fill="#e0505a"/><circle cx="20" cy="23" r="1.6" fill="#7fb06a"/>`,
  "cookie@noel":`<path d="M24 35 V14 a6 6 0 0 0 -12 0" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M24 35 V14 a6 6 0 0 0 -12 0" fill="none" stroke="#fffaf2" stroke-width="5.4" stroke-linecap="round"/><path d="M24 35 V14 a6 6 0 0 0 -12 0" fill="none" stroke="#e0505a" stroke-width="5.4" stroke-dasharray="3.4 3.4" stroke-linecap="butt"/>`,
  "choco@noel":`<path d="M30 15 Q38 16 36 23 Q34 29 28 27" fill="none" ${K}/><path d="M6 12 L9 33 Q18 36 27 33 L30 12Z" fill="#fffaf2" ${K}/><path d="M7.6 18 L28.4 18 L27 32 Q18 35 9 32Z" fill="#8a5a3a"/><path d="M7 12 Q18 16 29 12" fill="none" ${K}/><rect x="22" y="2" width="4" height="16" rx="2" fill="#b8703e" stroke="${INK}" stroke-width="1.6" transform="rotate(14 24 10)"/><rect x="11" y="9" width="7" height="6" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`,
  "smoothie@noel":glass("#fbe6a8",`<path d="M9 11 Q12 6 16 9 Q20 4 24 8 Q29 5 31 11Z" fill="#fffaf2" stroke="${INK}" stroke-width="1.6"/><circle cx="17" cy="9" r=".9" fill="#a8603a"/><circle cx="23" cy="8" r=".9" fill="#a8603a"/><circle cx="20" cy="10.4" r=".9" fill="#a8603a"/>`),
  // la bûche de Noël à elle (02/12/2026, Joffray : même nom que l'Hiver, mais son dessin) : glaçage de neige qui coule, houx,
  // champignon en meringue et un petit lutin en sucre
  "gateau@noel":`<ellipse cx="19" cy="35" rx="16" ry="2.4" fill="#f7b7c3" opacity=".7"/><rect x="2" y="17" width="30" height="16" rx="8" fill="#7a4a30" ${K}/><path d="M6 23 q7 3 14 0 M9 29 q7 2 13 0" fill="none" stroke="#5a3422" stroke-width="1.5" stroke-linecap="round"/>
    <ellipse cx="31" cy="25" rx="5" ry="8" fill="#b98258" ${K}/><path d="M31 21 a2.6 3.4 0 1 1 -.8 6 a1.4 1.8 0 1 1 .8 -3" fill="none" stroke="#7a4a30" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M3 22 Q3 16 10 16 H26 Q31 16 31 20 Q29 23 27 21 Q25 25 22 21 Q19 24 16 21 Q12 25 9 21 Q6 24 3 22Z" fill="#fffaf2" ${K}/>
    <path d="M22 17 q-5 -6 0 -8 q2 4 0 8Z M24 17 q6 -5 9 -1 q-4 3 -9 1Z" fill="#5f9a54" stroke="${INK}" stroke-width="1.3"/><circle cx="23" cy="15.6" r="1.9" fill="#e2445e" stroke="${INK}" stroke-width="1"/><circle cx="25.6" cy="16.8" r="1.6" fill="#e2445e" stroke="${INK}" stroke-width="1"/>
    <path d="M7 16 q0 -3 3 -3 q3 0 3 3Z" fill="#f6e6d6" stroke="${INK}" stroke-width="1.1"/><rect x="9" y="15.6" width="2" height="1.6" fill="#f6e6d6"/>
    <g stroke="${INK}" stroke-width="1"><rect x="13.6" y="9" width="4.8" height="7" rx="2" fill="#8fca7a"/><circle cx="16" cy="7.6" r="2.6" fill="#ffd9c4"/><path d="M13.2 6.6 L16 0.6 L18.8 6.6Z" fill="#e0505a"/></g><circle cx="16" cy="0.8" r="1.1" fill="#fff" stroke="${INK}" stroke-width=".8"/><path d="M13.6 6.4 H18.4" stroke="#fff" stroke-width="1.2"/>`});

/* ---------- jouer une nuit ---------- */
function newNoel(n){const N=NOEL_NIGHTS[n-1];noelLv=1;try{newDay(N.base)}finally{noelLv=0}G.rng=rng(N.base*7919+N.seed+1);G.noel=n;G.cfg={...G.cfg,goal:noelGoal(n)};G.replay=(S.noelStars[n]||0)>0;
  SEA="hiver";renderDecor();dirty=true;MUSIC.want(n%2?"noel":"xm9")} // une nuit sur deux : le Jingle Bells d'origine ou sa version swing (02/12/2026, Joffray) ; le dehors est sous la neige, quelle que soit la saison du jour de référence
function endNoel(){
  const n=G.noel,g=G.cfg.goal,e=G.earned,st=e>=g*1.7?3:e>=g*1.35?2:e>=g?1:0,prev=S.noelStars[n]||0;
  G.run=0;
  if(!G.lost&&st)qEvent("perfect");if(st===3)qEvent("stars3");if(st)qEvent("night");
  const nq=st?noelEvent("star"):"";if(nq)setTimeout(()=>toast(nq),1600);
  S.noelStars[n]=Math.max(prev,st);
  // les nouvelles étoiles paient en sucres d'orge (boutique de Noël de la Clairière)
  let su=0;if(st>prev){su=2*(st-prev)+(st===3?5:0);addSucres(su)}
  const news=[],last=n===NOEL_NIGHTS.length;
  if(last&&st&&!S.noelKeep){S.noelKeep=1;news.push(itRow(foxSVG(FOX.guimauve,{pose:"happy"}),"Guimauve reste au café !","Elle a tant aimé la Grande nuit de Noël qu'elle viendra toute l'année, en invitée d'honneur.","background:#fde8ea"))}
  if(st&&!last&&!prev)news.push(itRow(sucreSVG,`${NOEL_NAMES[n]} ouverte !`,"La nuit suivante t'attend.","background:#fde8ea"));
  const bRow=buddyRow(),qShow=S.quests.map(q=>({...q,gain:q.p-(G.q0[q.t]||0)}));
  fillQuests();save();
  const nxt=st<3?(e<g?`Il manquait ${g-e} points pour réussir.`:`Plus que ${Math.ceil(g*(st===1?1.35:1.7))-e} points pour ${st===1?"★★":"★★★"} !`):"Nuit parfaite !";
  const canNext=st&&!last&&noelNightOpen(n+1);
  // l'écran de fin est écrit tout de suite : la partie (G) est effacée avant la scène de l'histoire
  const html=`<h2>${st?"Nuit réussie !":"Objectif manqué"}</h2><div class="stars">${"★".repeat(st)}<em>${"★".repeat(3-st)}</em></div><p class="sub" style="text-align:center"><b>${NOEL_NAMES[n-1]}</b><br>${nxt}</p>
  ${endStats({e,g,c2:1.35,c3:1.7,coins:G.gain,sucres:su+(G.sucres||0),replay:G.replay})}
  ${news.join("")}${bRow}
  ${questHTML(qShow)}
  <div class="col">${canNext?`<button class="btn big wide" data-nnplay="${n+1}" type="button">Nuit ${n+1}</button>`:""}<button class="btn ${canNext?"ghost":"big"} wide" data-nnplay="${n}" type="button">${st?"Rejouer":"Réessayer"} la nuit ${n}</button><button class="btn ghost wide" data-act="noelmap" type="button">Retour à la carte de Noël</button></div>`;
  const fin=()=>{endFx(st);openSheet(html)};
  G=null;$("closed").hidden=false;$("hint").textContent="";renderDecor();dirty=true;
  // la scène de l'histoire (noelmonde.js) passe avant les résultats
  if(st)noelScene(n,fin);else fin();
}

/* ---------- les feuilles ---------- */
const sapinMini=(k=1)=>`<svg viewBox="0 0 40 44" aria-hidden="true"><g stroke="${INK}" stroke-width="${2/k}" stroke-linejoin="round"><rect x="17" y="34" width="6" height="7" fill="#a9785a"/><path d="M20 4 L32 20 H26 L35 34 H5 L14 20 H8Z" fill="#5f9468"/></g><circle cx="15" cy="27" r="2" fill="#e0505a"/><circle cx="25" cy="23" r="2" fill="#f2c45a"/><circle cx="22" cy="30" r="2" fill="#9ec3ef"/><path d="M20 0 l1.4 3 3.2.4 -2.4 2.2 .6 3.2 -2.8 -1.6 -2.8 1.6 .6 -3.2 -2.4 -2.2 3.2 -.4z" fill="#ffe680" stroke="${INK}" stroke-width="1.2"/></svg>`;
function noelSheet(){const tot=Object.values(S.noelStars).reduce((a,b)=>a+b,0),done=Object.values(S.noelStars).filter(x=>x).length;
  const cell=(N,i)=>{const n=i+1,op=noelNightOpen(n),st=S.noelStars[n]||0;
    return `<button class="nn${op?"":" nlock"}${st?" ok":""}" data-noelnight="${n}" type="button" aria-label="${NOEL_NAMES[i]}"><b>${n}</b><span>${st?`${"★".repeat(st)}<em>${"★".repeat(3-st)}</em>`:op?"Jouer":noelDateLock(n)?"24 déc.":`<svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><rect x="5" y="9" width="10" height="8" rx="2" fill="currentColor"/><path d="M7 9 V6 a3 3 0 0 1 6 0 V9" fill="none" stroke="currentColor" stroke-width="2"/></svg>`}</span></button>`};
  openSheet(`<h2>Les nuits de Noël</h2><p class="sub">Jusqu'au 6 janvier, le café sert sa carte de Noël : vin chaud, pain d'épice, sucres d'orge, bûche… Les invités de Noël passent en VIP et donnent un sucre d'orge. Chaque nouvelle étoile rapporte des sucres d'orge, à dépenser dans la boutique de Noël de la Clairière. Tu en as <b>${sucresN()}</b>.</p>
  <p class="sub" style="margin:0 0 6px"><b>${done} / ${NOEL_NIGHTS.length} nuits</b> · ${tot} étoiles${S.noelKeep?" · Guimauve vient toute l'année":" · réussis la Grande nuit de Noël pour garder Guimauve au café"}</p>
  <div class="nngrid">${NOEL_NIGHTS.map(cell).join("")}</div>
  <p class="sub" style="margin:0 0 6px"><b>Les invités de Noël</b> · ils passent en VIP pendant les nuits</p><div class="fgrid" style="grid-template-columns:repeat(3,1fr);max-width:380px;margin:0 auto 12px">${NOELF.map(f=>`<div class="fc hwc">${foxSVG(f,{pose:"happy"})}${f.name}</div>`).join("")}</div>
  <div class="col"><button class="btn ghost wide" data-act="noelintro" type="button">Revoir l'animation</button></div>`);
}
function noelNightSheet(n){
  if(!noelNightOpen(n)){const N=NOEL_NIGHTS[n-1];toast(!xmasDay()?"Les nuits de Noël sont finies pour cette année.":noelDateLock(n)?"La Grande nuit de Noël ouvre le 24 décembre.":"Réussis d'abord la nuit précédente.");return}
  const N=NOEL_NIGHTS[n-1],c=cfgOf(N.base),g=noelGoal(n),st=S.noelStars[n]||0,menu=Object.keys(REC).filter(k=>!REC[k].w&&!(REC[k].day>=N.base));
  openSheet(`<h2>${NOEL_NAMES[n-1]}</h2><div class="stars" style="font-size:30px">${"★".repeat(st)}<em>${"★".repeat(3-st)}</em></div>
  <p class="sub">Nuit ${n} sur ${NOEL_NIGHTS.length}. ${c.c} clients${c.max>1?`, jusqu'à ${c.max} articles par commande`:""}. Les VIP sont les invités de Noël.</p>
  <p class="sub" style="margin-bottom:6px">À la carte : ${menu.map(k=>VAR.noel[k][0]).join(", ")}.</p>
  ${noelMiss(n)?`<p class="sub" style="background:#fde8ea;border-radius:12px;padding:8px 10px">Il manque des améliorations pour cette nuit (${ALLUP.find(u=>u.id===noelMiss(n)[0]).name}…). <button class="btn ghost" data-act="noelshop" type="button">L'atelier</button></p>`:""}
  <p class="sub" style="margin-bottom:6px">Objectif de recette (en pièces)</p><div class="goals"><span><em>★</em>${g}</span><span><em>★★</em>${Math.ceil(g*1.35)}</span><span><em>★★★</em>${Math.ceil(g*1.7)}</span></div>
  ${st<3?itRow(sucreSVG,"Hotte de sucres d'orge","Chaque nouvelle étoile rapporte 2 sucres d'orge, et ★★★ ouvre la grande hotte (+5)."):""}
  ${n===NOEL_NIGHTS.length&&!S.noelKeep?itRow(foxSVG(FOX.guimauve,{pose:"happy"}),"Récompense : Guimauve","Réussis cette nuit et elle restera au café toute l'année.","background:#fde8ea"):""}
  ${st?itRow(icon("coeur"),"Nuit déjà réussie","La rejouer ne rapporte qu'un quart des pièces."):""}
  ${boostHTML(()=>noelNightSheet(n))}
  <div class="col" style="margin-top:6px"><button class="btn big wide" data-nnplay="${n}" type="button">Commencer la nuit</button><button class="btn ghost wide" data-act="noelmap" type="button">Retour</button></div>`);
}
