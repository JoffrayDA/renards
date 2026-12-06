/* La Clairière : l'atelier de Noël de Mamie Brindille et la boutique de Noël (onglet Noël de la boutique, 01/11/2026).
   Les tenues elles-mêmes (couleurs, dessin, ce que chacun porte) sont dans js/tenues.js, partagé avec le Café.
   La quête du jour rapporte des pelotes et des sucres d'orge ; les pelotes paient le tricot (PEL_COST), les sucres
   d'orge la boutique de Noël (pelotes en plus, objets de Noël pour la clairière). On ne tricote que pendant Noël ;
   ce qui est tricoté se porte toute l'année. */
const pelSVG=`<svg viewBox="0 0 24 24" aria-hidden="true"><g stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M16 17 q4 2 6 -1" fill="none"/><circle cx="11" cy="12" r="8" fill="#f6a5b4"/><path d="M5 9 q6 3 12 -2 M4 13 q7 4 14 -2 M7 18 q5 0 10 -5" fill="none" stroke="#d9788c" stroke-width="1.4"/></g></svg>`;
// la boutique de Noël, en sucres d'orge : des pelotes, et les objets de Noël du calendrier pour ceux qui les ont ratés
const NSHOP=[{k:"pel",name:"Pelote de laine",price:3,desc:"Une pelote toute douce.",hide:1},
  {k:"guirlpin",price:18},{k:"bonhomme",price:25},{k:"luge",price:28},{k:"traineau",price:60}];
const ownTen=id=>tenOwn(id,"h")||tenOwn(id,"s");
const atelierOn=()=>xmasDay()>0||pelN()>0||Object.keys(TEN).some(ownTen);
// qui peut avoir une tenue : Roussette et les renards du refuge (pas les invités de Noël, qui ont déjà la leur)
const tenIds=()=>["roussette",...Object.keys(R.res).filter(id=>TEN[id]&&id!=="roussette")];
// tricoter sans passer par la boutique (06/12/2026, Joffray : « pas évident d'échanger les sucres d'orge et les pelotes ») :
// s'il manque des pelotes, Mamie prend des sucres d'orge à la place (PEL_SUC chacune) ; le bouton dit ce que ça coûte
const PEL_SUC=3;
function knitCost(){const miss=Math.max(0,PEL_COST-pelN()),suc=miss*PEL_SUC;return sucresN()>=suc?{miss,suc}:null}
function knitLabel(){const c=knitCost(),miss=Math.max(0,PEL_COST-pelN());
  return !miss?`${pelSVG}${PEL_COST}`:pelN()?`${pelSVG}${pelN()} + ${sucreSVG}${miss*PEL_SUC}`:`${sucreSVG}${miss*PEL_SUC}`}
function knitPay(){const c=knitCost();if(!c)return false;if(c.miss){const b=bourse();b.sucres-=c.suc;b.pel=(b.pel||0)+c.miss;putBourse(b)}return true}
// les deux pièces d'un renard : tricoter (pendant Noël) ou porter / enlever
function tenRow(id){const piece=(k,n)=>{const own=tenOwn(id,k),on=tenOn(id,k);
    return own?`<button class="btn${on?"":" ghost"}" data-wear="${id}|${k}" type="button">${n} ${on?"porté":"rangé"}</button>`
      :xmasDay()?`<button class="btn" data-knit="${id}|${k}" type="button" ${knitCost()?"":"disabled"}>${n} · ${knitLabel()}</button>`:`<button class="btn ghost" type="button" disabled>${n}</button>`};
  return `<div class="tenrow">${piece("h","Bonnet")}${piece("s","Écharpe")}</div>`}
// dans la fiche d'un renard
function tenueHTML(id){if(!TEN[id]||(!xmasDay()&&!ownTen(id)))return "";const [,,mo]=TEN[id];
  return `<i data-fox-sheet="${id}" hidden></i><h3 class="sec">Tenue d'hiver</h3><p class="sub">${id==="roussette"?"Les tiens":"Ses couleurs à lui"} : bonnet et écharpe ${TEN_MOTIF[mo]}.${xmasDay()&&!(tenOwn(id,"h")&&tenOwn(id,"s"))?` Mamie Brindille les tricote contre ${PEL_COST} pelotes chacun (ou des sucres d'orge s'il en manque). Tu as ${pelN()} pelote${pelN()>1?"s":""} et ${sucresN()} sucre${sucresN()>1?"s":""} d'orge.`:""}</p>${tenRow(id)}`}
function noelTab(){const q=nqDef(),s=nqState(),d=xmasDay();
  const quest=q?`<div class="opt nq${s.paid?" done":""}"><span class="thumb">${pelSVG}</span><div class="txt"><strong>Quête de Noël du jour</strong><span>${q.t}.</span><span class="dcount">${s.paid?"Réussie ! Reviens demain pour la suivante.":`${s.p} / ${q.n} · récompense : ${NQ_GIFT.pel} pelotes et ${NQ_GIFT.sucres} sucres d'orge`}</span></div></div>`:"";
  const ids=tenIds();
  const atelier=`<h3 class="sec">L'atelier de Mamie Brindille</h3><p class="sub">${d?`Mamie tricote chaque pièce contre ${PEL_COST} pelotes. S'il en manque, elle prend ${PEL_SUC} sucres d'orge par pelote. Touche une pièce tricotée pour la mettre ou l'enlever.`:"L'atelier est fermé jusqu'à Noël prochain. Les tenues tricotées se portent toute l'année."}</p>
    <div class="tengrid">${ids.map(id=>`<div class="tencard"><div class="pic">${foxArt(FOX[id],{portrait:1,expr:"joy"})}</div><b>${id==="roussette"?ME():nameOf(id)}</b>${tenRow(id)}</div>`).join("")}</div>`;
  const shop=d?`<h3 class="sec">La boutique de Noël</h3><p class="sub">En sucres d'orge : ils se gagnent avec le calendrier de l'Avent, la quête du jour et les Nuits de Noël du Café.</p>${NSHOP.filter(o=>!o.hide).map(o=>{const D=DECO[o.k],nm=o.name||D.name,can=sucresN()>=o.price;
      return `<div class="opt"><span class="thumb${D?" dthumb":""}">${D?dSvg(o.k,"all"):pelSVG}</span><div class="txt"><strong>${nm}</strong><span>${o.desc||D.desc}</span></div><button class="btn" data-nbuy="${o.k}" type="button" ${can?"":"disabled"}>${sucreSVG} ${o.price}</button></div>`}).join("")}`:"";
  // ce qu'on a, et l'échange sucres d'orge → pelote, juste au-dessus des tricots
  const sn=sucresN(),max=Math.floor(sn/PEL_SUC),ex=n=>`<button class="btn" data-nbuy="pel" data-n="${n}" type="button">+${n} ${pelSVG}<small>${sucreSVG}${n*PEL_SUC}</small></button>`;
  const purse=d?`<div class="nqpurse"><div class="nqhave"><span>${pelSVG}<b>${pelN()}</b> pelote${pelN()>1?"s":""}</span><span>${sucreSVG}<b>${sn}</b> sucre${sn>1?"s":""} d'orge</span></div>
    <p>Échanger : ${PEL_SUC} sucres d'orge = 1 pelote</p><div class="nqex">${max?[1,5,10].filter(n=>n<=max).map(ex).join("")+(max>1&&![1,5,10].includes(max)?`<button class="btn" data-nbuy="pel" data-n="${max}" type="button">Tout · +${max} ${pelSVG}</button>`:""):`<small>Pas assez de sucres d'orge.</small>`}</div></div>`:"";
  return quest+purse+atelier+shop}
function nBuy(k,n=1){const o=NSHOP.find(x=>x.k===k);if(!o||!xmasDay()||n<1||sucresN()<o.price*n)return;const b=bourse();b.sucres-=o.price*n;putBourse(b);
  if(k==="pel"){addPel(n);toast(n>1?`${n} pelotes de plus.`:"Une pelote de plus.");const top=$("sheet-in").scrollTop;if($("sheet-in").querySelector("[data-atelier]"))atelierSheet();else shopSheet("noel");$("sheet-in").scrollTop=top;return}
  R.deco.inv[k]=(R.deco.inv[k]||0)+1;save();decoStart(k);toast(`${DECO[k].name} : fais-le glisser où tu veux, puis touche Terminé.`)}
$("sheet").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  const back=()=>{const top=$("sheet-in").scrollTop;reopen();$("sheet-in").scrollTop=top};
  const reopen=()=>{const h=$("sheet-in").querySelector("[data-fox-sheet]");if(h)(h.dataset.foxSheet==="roussette"?moiSheet():foxSheet(h.dataset.foxSheet));else if($("sheet-in").querySelector("[data-atelier]"))atelierSheet();else shopSheet("noel")};
  if(b.dataset.knit){const [id,k]=b.dataset.knit.split("|");if(!xmasDay())return;
    if(knitPay()&&tenKnit(id,k)){toast(`Mamie Brindille a tricoté ${k==="h"?"le bonnet":"l'écharpe"} de ${id==="roussette"?ME():nameOf(id)} !`);syncWear();back()}}
  else if(b.dataset.wear){const [id,k]=b.dataset.wear.split("|");tenSet(id,k,!tenOn(id,k));syncWear();back()}
  else if(b.dataset.nbuy)nBuy(b.dataset.nbuy,+b.dataset.n||1)});
// redessine les renards de la scène avec leur nouvelle tenue
function syncWear(){for(const f of foxes)if(!f.wild)draw(f);if(!meF.walk)draw(meF)}

/* ---------- le stand de Mamie Brindille, dans la clairière (06/12/2026, Joffray : « on a du mal à le trouver ») ----------
   Le chalet du marché (version A de tools/atelier.html) : posé pendant Noël sur une place libre en bas de la scène,
   Mamie tricote devant. Un « ! » tant qu'on ne l'a jamais ouvert ou qu'on a assez de pelotes pour un tricot.
   Le toucher ouvre l'atelier. Mamie, dessinée au stand, ne se promène pas dans la clairière (sauf pour une histoire). */
const STAND_K=.8;
let standAt=null,standEl=null,standMk=null,standKey="";
// le cadre du stand dans la scène, autour de son pied (x, y) : du toit aux lanternes, Mamie comprise
const standBox=(x,y)=>({x0:x-64,x1:x+61,y0:y-98,y1:y+8});
// la place : jamais sur la mare, le chemin ou le banc ; le moins possible sur les objets, la déco et les endroits des renards
// (07/12/2026 : chez Joffray, tout le bas était occupé et le stand ne venait pas) ; les endroits d'herbe recouverts sont retirés
function standPlace(){if(standAt!==null)return standAt;standAt=false;
  const spots=SPOTS.filter(s=>!s.deco&&!s.obj&&s.y>380),
    objs=Object.keys(R.obj).filter(k=>objOn(k)&&OBJS[k].spot.y>200).map(k=>[OBJS[k].spot.x,OBJS[k].spot.y,(OBJS[k].r||26)*(OBJS[k].k||1)]),
    decos=R.deco.out.map(d=>[d.x,d.y,DECO[d.k].w*.45]);
  const ok=(x,y)=>{const b=standBox(x,y);if(b.x0<2||b.x1>398||b.y1>H-2)return false;
    if(b.x1>255&&b.x0<345&&b.y0<426&&b.y1>395)return false;
    if(b.x1>178&&b.x0<216)return false;
    for(let px=b.x0;px<=b.x1;px+=8)for(let py=b.y0+20;py<=b.y1;py+=8)if(((px-95)/80)**2+((py-420)/40)**2<1)return false;
    return true};
  const hits=(b,L)=>L.filter(([a,c,r])=>a>b.x0-r&&a<b.x1+r&&c>b.y0-r&&c<b.y1+r).length;
  let best=null,bd=1e9;
  // au-dessus de la ligne d'objectif (les 80 du bas), comme les endroits de l'herbe en plus
  const yMax=H-80>=460?H-80:H-8;
  for(let y=yMax;y>=440;y-=6)for(let x=50;x<=344;x+=6)if(ok(x,y)){const b=standBox(x,y);
    const d=Math.hypot(x-300,y-Math.min(H-24,530))+1000*hits(b,objs)+400*hits(b,decos)+60*hits(b,spots.map(s=>[s.x,s.y,10]));
    if(d<bd){bd=d;best={x,y}}}
  if(best){const b=standBox(best.x,best.y);for(const sp of spots)if(/^g\d/.test(sp.id)&&sp.x>b.x0&&sp.x<b.x1&&sp.y>b.y0&&sp.y<b.y1){SPOTS.splice(SPOTS.indexOf(sp),1);delete SPOT[sp.id]}}
  return standAt=best||false}
const standOn=()=>!!xmasDay()&&!!standPlace();
// Mamie reste à son stand : elle ne se promène pas, sauf pour une histoire (life.js, presentIds)
const standBusy=()=>!!xmasDay()&&!!standAt;
const canKnit=()=>pelN()>=PEL_COST&&tenIds().some(id=>!tenOwn(id,"h")||!tenOwn(id,"s"));
const standMark=()=>!R.tips.noel||canKnit();
function standArt(night,mamie){const L=(w=2.6)=>`stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const g=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const pel=(x,y,r,c,d)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${L(1.8)}/><path d="M${x-r*.7} ${y-r*.3} q${r*.7} ${r*.5} ${r*1.4} ${-r*.2} M${x-r*.8} ${y+r*.2} q${r*.8} ${r*.5} ${r*1.6} ${-r*.2}" fill="none" stroke="${d}" stroke-width="1.2" stroke-linecap="round"/>`;
  const sock=(x,y,c)=>`<path d="M${x-3} ${y} v9 q0 4 4 4 h5 v-4 h-4 v-9Z" fill="${c}" ${L(1.5)}/><path d="M${x-3} ${y+3} h5" stroke="#fffaf2" stroke-width="1.6"/>`;
  const hat=(x,y,c)=>`<path d="M${x-6} ${y+9} q0 -10 6 -10 q6 0 6 10Z" fill="${c}" ${L(1.5)}/><rect x="${x-7}" y="${y+7}" width="14" height="4" rx="2" fill="#fffaf2" ${L(1.4)}/><circle cx="${x}" cy="${y-2}" r="2.6" fill="#fffaf2" ${L(1.3)}/>`;
  const lamp=(x,y)=>`<path d="M${x} ${y-4} v4" stroke="${INK}" stroke-width="1.4"/><rect x="${x-4}" y="${y}" width="8" height="10" rx="2" fill="${night?"#ffe08a":"#fff3c8"}" ${L(1.6)}/><path d="M${x-5} ${y} h10" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
  let s=`<defs>${g("atLog","#f2c78f","#d9a26a")}${g("atLogD","#d9a26a","#b9834f")}${g("atRoof","#f3a7b4","#d97a8e")}${g("atSnow","#ffffff","#dfe9f4")}
    <radialGradient id="atSh"><stop offset="0" stop-color="#7a8fbf" stop-opacity=".45"/><stop offset="1" stop-color="#9fb0d6" stop-opacity="0"/></radialGradient>
    <radialGradient id="atWarm"><stop offset="0" stop-color="#ffd98a" stop-opacity=".8"/><stop offset=".5" stop-color="#ffc56a" stop-opacity=".3"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient>
    <pattern id="atVichy" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#fffaf2"/><rect width="4" height="8" fill="#f6b8c4" opacity=".6"/><rect width="8" height="4" fill="#f6b8c4" opacity=".6"/></pattern></defs>
    <ellipse cx="100" cy="146" rx="72" ry="9" fill="url(#atSh)"/><g filter="url(#wobble)">
    <rect x="44" y="70" width="112" height="70" fill="url(#atLog)" ${L()}/>${[84,98,112,126].map(y=>`<path d="M46 ${y} H154" stroke="#c48a58" stroke-width="2"/>`).join("")}
    <rect x="56" y="78" width="88" height="34" rx="3" fill="${night?"#7a4d3a":"#8a5a3a"}" ${L(2.2)}/>${night?`<rect x="58" y="80" width="84" height="30" fill="url(#atWarm)"/>`:""}
    ${pel(70,104,6,"#f6a5b4","#d9788c")}${pel(84,106,5,"#9ec3ef","#6f9bd0")}${pel(128,104,6,"#b9a4d6","#8a74b0")}${hat(114,94,"#a8d8a0")}
    <rect x="50" y="110" width="100" height="9" rx="3" fill="url(#atLogD)" ${L(2.2)}/>
    <path d="M56 119 h88 v14 q-11 6 -22 0 q-11 6 -22 0 q-11 6 -22 0 q-11 6 -22 0Z" fill="url(#atVichy)" ${L(1.8)}/>
    <path d="M30 74 L100 34 L170 74Z" fill="url(#atRoof)" ${L()}/><path d="M30 74 L100 32 L170 74 Q160 80 150 74 Q140 81 128 74 Q116 81 104 74 Q92 81 80 74 Q68 81 56 74 Q44 80 30 74Z" fill="url(#atSnow)" ${L(2.2)}/>
    <path d="M50 76 Q100 92 150 76" fill="none" stroke="${INK}" stroke-width="1.2"/>
    ${[[60,"#f6a5b4"],[78,"#9ec3ef"],[96,"#ffd44a"],[114,"#a8d8a0"],[132,"#b9a4d6"]].map(([x,c])=>sock(x,77+Math.sin((x-50)/100*Math.PI)*8,c)).join("")}
    <path d="M100 36 v6" stroke="${INK}" stroke-width="1.6"/><circle cx="100" cy="50" r="9" fill="#fffaf2" ${L(2)}/>${pel(100,50,6,"#f6a5b4","#d9788c")}<path d="M93 43 L104 56 M107 43 L96 56" stroke="#b9a4d6" stroke-width="1.6" stroke-linecap="round"/>
    ${lamp(36,78)}${lamp(164,78)}</g>${night?`<circle cx="36" cy="84" r="20" fill="url(#atWarm)"/><circle cx="164" cy="84" r="20" fill="url(#atWarm)"/>`:""}`;
  // Mamie qui tricote, devant le comptoir à gauche (aiguilles qui bougent : hors du filtre #wobble)
  if(mamie){const x=52,y=156,w=50,h=w*116/120;
    s+=`<ellipse cx="${x}" cy="${y}" rx="${w*.5}" ry="4" fill="url(#atSh)"/>`+foxArt(FOX.brindille,{pose:"sit",expr:"joy"}).replace("<svg ",`<svg x="${x-w/2}" y="${y-h*.93}" width="${w}" height="${h}" `)
      +`<g transform="translate(${x} ${y-12})"><path class="knit" d="M-7 -6 L-1 4" stroke="#b9a4d6" stroke-width="1.6" stroke-linecap="round"/><path class="knit k2" d="M7 -6 L1 4" stroke="#b9a4d6" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M-4 3 q4 5 8 0 l-1 4 q-3 2 -6 0Z" fill="#f6a5b4" ${L(1.3)}/></g>${pel(x+20,y-4,4.5,"#9ec3ef","#6f9bd0")}<path d="M${x+16} ${y-6} Q${x+10} ${y-2} ${x+2} ${y-8}" fill="none" stroke="#9ec3ef" stroke-width="1.3"/>`}
  return `<svg viewBox="20 28 156 134" aria-hidden="true">${s}</svg>`}
// redessiné seulement quand quelque chose change (nuit, Mamie partie pour une histoire, « ! »)
function standSync(){const on=standOn()&&!(typeof gardenStored==="function"&&gardenStored());
  if(!on){if(standEl){standEl.remove();standMk.remove();standEl=standMk=null;standKey=""}return}
  const {x,y}=standAt;
  if(!standEl){standEl=document.createElement("button");standEl.className="stand";standEl.type="button";standEl.setAttribute("aria-label","L'atelier de Mamie Brindille");
    standEl.style.cssText=pc(x,y)+`;width:${156*STAND_K/W*100}%;z-index:${Math.round(y)}`;
    standEl.onpointerdown=e=>{e.stopPropagation();if(gameOn||!$("talk").hidden)return;bip("pop");standTap()};$("actors").appendChild(standEl);
    // le « ! » au-dessus du toit, dans le calque des lumières : il se voit aussi la nuit
    standMk=document.createElement("div");standMk.className="stmark";standMk.style.cssText=pc(x,y-122);standMk.onpointerdown=standEl.onpointerdown;$("lights").appendChild(standMk)}
  const night=phaseNow()==="nuit",mamie=!sF("brindille"),mark=standMark(),k=[night,mamie,mark].join();if(k===standKey)return;standKey=k;
  standEl.innerHTML=standArt(night,mamie);standMk.innerHTML=mark?`<i class="mark">!</i>`:""}
function standTap(){if(!R.tips.noel){R.tips.noel=1;save();noelHello(atelierSheet)}else atelierSheet();standSync()}
// l'atelier tout seul (le même contenu que l'onglet Noël de la boutique)
function atelierSheet(){openSheet(`<h2>L'atelier de Mamie Brindille</h2><i data-atelier hidden></i>${noelTab().replace(`<h3 class="sec">L'atelier de Mamie Brindille</h3>`,"")}`)}
// la quête de Noël du jour, toujours visible en haut à gauche de la scène (06/12/2026, Joffray : « pas très visible ») ;
// la toucher ouvre l'atelier ; elle sautille quand elle avance, puis s'en va une fois réussie
const nqPill=document.createElement("button");nqPill.className="nqpill";nqPill.type="button";nqPill.hidden=true;$("scene").appendChild(nqPill);
nqPill.onpointerdown=e=>{e.stopPropagation();if(gameOn||!$("talk").hidden)return;bip("pop");if(!R.tips.noel)standTap();else atelierSheet()};
let nqKey="";
function nqSync(){const q=nqDef(),s=q&&nqState(),show=!!q&&!s.paid&&!(typeof gardenStored==="function"&&gardenStored());
  const k=show?s.p+"/"+q.n+q.k:"";if(k===nqKey)return;const grew=nqKey&&show&&nqKey.split("/")[0]!==String(s.p);nqKey=k;nqPill.hidden=!show;if(!show)return;
  nqPill.innerHTML=`${pelSVG}<span><small>Quête de Noël</small><b>${(typeof NQ_SHORT!=="undefined"&&NQ_SHORT[q.k])||"Câlins, photos…"} ${s.p}/${q.n}</b><i><u style="width:${s.p/q.n*100}%"></u></i></span>`;
  if(grew)nqPill.animate([{transform:"scale(1)"},{transform:"scale(1.15)"},{transform:"scale(1)"}],{duration:450,easing:"ease-out"})}
setTimeout(nqSync,0);setInterval(nqSync,1500);
if(xmasDay())standPlace();
shopDot();
setTimeout(standSync,0);setInterval(standSync,1500);
