/* Café Frimousse : affichage de la salle, du plateau et de la cuisine. */
/* ---------- rendu ---------- */
function renderHud(){
  $("coins").textContent=S.coins;$("coins2").textContent=S.coins;$("bells").textContent=bellsN();
  if(xmasDay())$("noelbtn").innerHTML=`${EV_ICO.noel}<b>Noël</b><span class="hwn">${sucreSVG}${sucresN()}</span>`;
  if(HW)$("hwbtn").innerHTML=`${EV_ICO.hw}<b>Halloween</b><span class="hwn">${candySVG}${S.candy}</span>`;
  // pendant le service, plus de pièces en haut (07/11/2026, Joffray : la barre de l'objectif était toute petite) : la barre prend la place
  document.querySelector("header").classList.toggle("playing",!!(G&&G.run));
  // ton renard devant le comptoir : seulement pendant le service (draw.js)
  {const me=$("mefox"),on=!!(G&&G.run&&!G.tuto);if(me&&on!==!!me.innerHTML){if(on)drawMe();else me.innerHTML=""}}
  // pastille sur l'onglet Boutique quand une amélioration peut s'acheter
  if(!G||!G.run)for(const sb of document.querySelectorAll('.tabbar [data-act="shop"]'))sb.classList.toggle("hasdot",upAny());
  if(!G||!G.run){$("hud").innerHTML=`<span class="pill day">Jour ${curDay()}</span><span class="pill">★ ${WORLD?itStarSum():starSum()}</span>`;$("chips").innerHTML="";return}
  if(G.tuto){$("hud").innerHTML=`<span class="pill day">Leçon de Petit Pois</span>`;$("chips").innerHTML="";return}
  if(G.rush){$("hud").innerHTML=rushHud();$("chips").innerHTML=G.combo>=2?`<span class="pill combo">Combo ×${G.combo}</span>`:"";return}
  const g=G.cfg.goal,cu=G.night||G.noel?[1,1.35,1.7]:cuts(G.day),mx=g*cu[2],e=G.earned;
  $("hud").innerHTML=`<span class="pill day">${G.noel?`Noël ${G.noel}`:G.night?`Nuit ${G.night}`:`Jour ${G.day}`}</span><div class="goal"><div class="gbar"><i id="gfill" style="width:${Math.min(100,e/mx*100)}%"></i>${cu.map(m=>`<span class="tick${e>=Math.ceil(g*m)?" on":""}" style="left:${m/cu[2]*100}%">★</span>`).join("")}${G.duel?`<span class="tick duel${e>=G.duel?" on":""}" style="left:${Math.min(100,G.duel/mx*100)}%" title="Firmin : ${G.duel}">${icon("croissant","paris")}</span>`:""}<b class="gnum">${e} / ${g}</b></div></div>`;
  if(G.sumo){$("chips").innerHTML=`<span class="pill" id="sumot">${sumoLeft()}</span>${G.combo>=2?`<span class="pill combo">Combo ×${G.combo}</span>`:""}`;return}
  $("chips").innerHTML=`<span class="pill">Clients ${G.cfg.c-G.spawned+G.cust.filter(c=>c.state==="wait"||c.state==="walkin"||c.state==="queue").length}</span>${G.combo>=2?`<span class="pill combo">Combo ×${G.combo}</span>`:""}${HW&&!G.noel?`<span class="pill cnd">${candySVG}${S.candy}</span>`:""}`;
}
function render(){
  dirty=false;renderHud();
  if(!G||!G.run){$("custs").innerHTML="";const tl=$("ctags");if(tl){tl.innerHTML="";tl._h=""}renderKitchen();renderTray();return}
  const X=SPOTX[G.sumo?4:spotsN()];
  const box=$("custs"),keep=new Set();
  let qi=0,tags="";
  for(const c of G.cust){if(c.state==="door")continue;const f=FOX[c.fox];
    const fx=c.costume?{...f,acc:c.costume}:f,walking=c.state==="walkin"||c.state==="walkout",inQ=c.state==="queue"||(c.gave&&c.state==="angry");
    // position : la file à gauche (petits renards), sa place au comptoir, ou la sortie à droite
    // un sumo de défi : son corps entre ses deux places, une bulle de chaque côté (le twin ne dessine que sa bulle)
    const pr=c.pair!=null&&c.spot>=0,left=inQ?5+(qi++)*6:c.state==="walkout"?114:pr?(X[c.spot-c.twin]+X[c.spot-c.twin+1])/2:X[c.spot];
    // fâché (19/11/2026, Joffray : « c'est limite si on le voit pas partir ») : sourcils froncés, nuage d'orage au-dessus de la tête,
    // il trépigne, puis sort à droite d'un pas rapide et lourd (classe mad, css)
    const mad=!!c.lostIt&&(c.state==="angry"||c.state==="walkout");
    const ic=c.state==="angry"?icon("ennui"):c.state==="happy"?icon("coeur"):c.order.map(o=>`<span class="oi${o.done?" done":""}">${icon(itemKey(o))}</span>`).join("");
    const cls=`cust ${c.state}${c.low&&c.state==="wait"?" low":""}${walking?" walk":""}${inQ?" q":""}${mad?" mad":""}${pr?(c.twin?" twin":" sumo2"):""}`,bub=!walking&&!inQ&&!mad&&c.state!=="fin"?`<span class="bub${c.vip?" vipb":""}${pr?(c.twin?" br":" bl"):""}">${c.vip?`<em class="vip">${CROWN}${f.event==="noel"?"Noël ×3":f.event?"Halloween ×3":"VIP ×3"}</em>`:""}<span class="oi-row">${c.state==="wait"?ic:`<span class="oi">${ic}</span>`}</span>${c.state==="wait"?`<span class="pb"><i id="pb-${c.id}"></i></span>`:""}</span>`:"";
    // « Nouveau » sous le renard, posé sur le comptoir (18/11/2026, Joffray : le message gris en haut ne se voyait pas) :
    // calque à part, au-dessus du comptoir ; le VIP garde son badge doré sur la bulle (Joffray l'aimait), juste plus visible
    if(!inQ&&!walking&&!mad&&c.nw&&!c.vip)tags+=`<span class="ctag new" style="left:${left}%"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 L12.4 7.2 L18.5 7.7 L13.8 11.6 L15.3 17.6 L10 14.4 L4.7 17.6 L6.2 11.6 L1.5 7.7 L7.6 7.2Z" fill="#fff3c4" stroke="#5b4250" stroke-width="1.8" stroke-linejoin="round"/></svg>Nouveau client<i class="tw a"></i><i class="tw b"></i></span>`;
    const inner=c.twin?bub+`<svg viewBox="0 -16 120 116" aria-hidden="true"></svg>`:bub+(mad?STORM:"")+foxSVG(fx,{pose:c.state==="happy"||c.state==="walkout"&&!c.lostIt?"happy":"sit",expr:mad?"angry":undefined});
    let el=custEl(c);
    // un nouveau client apparaît hors champ à gauche, puis la transition CSS le fait marcher jusqu'à sa place
    if(!el){el=document.createElement("button");el.type="button";el.dataset.cust=c.id;el.setAttribute("aria-label",f.name);el.style.left="-14%";if(c.slow)el.style.transition="left 3.8s linear,opacity .5s";box.appendChild(el);void el.offsetWidth}
    if(el.dataset.c!==cls){el.className=cls;el.dataset.c=cls}
    if(mad&&c.state==="walkout"&&!el._mad){el._mad=1;el.style.transition="left .95s cubic-bezier(.5,0,1,1),opacity .5s"}
    if(el._l!==left){el.style.left=left+"%";el._l=left}
    if(el._h!==inner){el.innerHTML=inner;el._h=inner}
    keep.add(el);
  }
  [...box.children].forEach(e=>{if(!keep.has(e))e.remove()});
  let tl=$("ctags");if(!tl){tl=document.createElement("div");tl.id="ctags";$("scene").insertBefore(tl,$("helper"))}
  if(tl._h!==tags){tl.innerHTML=tags;tl._h=tags}
  renderKitchen();renderTray();updateBars();
  // gelato (ou macarons à Paris) : on explique le comptoir aux trois premières commandes (gtip du quartier)
  if(G.it&&(WD().sv().gtip||0)<3){const c=G.cust.find(c=>c.state==="wait"&&!c.gt&&c.order.some(o=>o.g));
    if(c){c.gt=1;const V=WD().sv();V.gtip=(V.gtip||0)+1;const o=c.order.find(o=>o.g);hint(o.r==="dango"?WD().gel2.hint(o.g):WD().gelHint(o.g))}}
}
// le petit nuage d'orage du client fâché, avec son éclair qui clignote
const STORM=`<span class="storm" aria-hidden="true"><svg viewBox="0 0 60 44"><path class="bolt" d="M30 24 L24 35 H30 L26 44 L38 30 H32 L36 24Z" fill="#ffd84a" stroke="#5b4250" stroke-width="2" stroke-linejoin="round"/><path d="M12 26 Q3 26 4 18 Q5 11 13 12 Q15 3 25 4 Q33 1 37 8 Q46 5 50 12 Q58 13 56 21 Q55 27 47 26Z" fill="#6f6577" stroke="#5b4250" stroke-width="2.6" stroke-linejoin="round"/><path d="M14 18 Q18 13 24 15" fill="none" stroke="#9c93a6" stroke-width="2.2" stroke-linecap="round"/></svg></span>`;
const CROWN=`<svg viewBox="0 0 20 14" aria-hidden="true"><path d="M2 12.5 L2.8 3.5 L7.2 7.5 L10 1.5 L12.8 7.5 L17.2 3.5 L18 12.5 Z" fill="#fff3c4" stroke="#5b4250" stroke-width="1.7" stroke-linejoin="round"/></svg>`;
function renderTray(){
  const cap=trayCap(),t=G&&G.run?G.tray:[],arm=G&&G.run&&G.arm&&G.arm.until>performance.now()?G.arm.i:-1;
  const pk=G&&G.run&&G.pick&&G.pick.until>performance.now()?G.pick.o:null,pks=pk?optFits(pk):[];
  let h=`<span class="tl">Plateau</span>`;
  for(let i=0;i<cap;i++)h+=t[i]?`<button class="ts${i===arm?" arm":""}${pks.includes(i)?" pick":""}${G.popI===i?" new":""}" data-tray="${i}" type="button" aria-label="${i===arm?`Toucher encore pour jeter ${itemName(t[i])}`:itemName(t[i])}">${icon(t[i])}${i===arm?`<span class="bin">${icon("bin")}</span>`:""}</button>`:`<span class="ts"></span>`;
  const ops=Object.keys(OPTS).filter(o=>optOn(o));
  if(ops.length)h+=`<span class="tps">${ops.map(o=>`<button class="tp${pk===o?" on":""}" data-opt="${o}" type="button" aria-label="Ajouter ${OPTS[o].name.toLowerCase()}" ${G&&G.run?"":"disabled"}>${icon(o)}<em>${OPTS[o].name}</em></button>`).join("")}</span>`;
  else h+=`<small>Touche un client pour le servir.<br>Touche 2 fois un article pour le jeter.</small>`;
  if($("tray")._h!==h){$("tray").innerHTML=h;$("tray")._h=h}
  if(G)G.popI=-1;
}
// Cuisine : une rangée de boissons, puis le four et une tuile par pâtisserie (la tuile sert aussi de vitrine).
function renderKitchen(){
  const on=G&&G.run;
  const tile=(inner,attrs,cls,extra="")=>`<div class="kw"><button class="kb ${cls}" type="button" ${attrs} ${on?"":"disabled"}>${inner}</button>${extra}</div>`;
  let dr="";
  const gel=gelOn()&&onMenu("smoothie");
  for(const k of Object.keys(REC)){if(REC[k].kind!=="drink"||!onMenu(k)||gel&&k==="smoothie")continue;
    const sl=on?G.st[k]:[{}],rd=sl.some(s=>s.ready);
    dr+=tile(`<span class="ki">${icon(k)}</span><span class="kn">${REC[k].name}</span><span class="slots">${sl.map((s,i)=>`<span class="sl${s.ready?" ready":""}"><i id="sp-${k}-${i}"></i></span>`).join("")}</span>`,`data-st="${k}" aria-label="${REC[k].name}${rd?", prêt":""}"`,rd?"rdy":"");
  }
  // les fours (deux à Kyoto à partir du jour 8 : chacun en tête d'une rangée de vitrine) ; « Sortir » sur celui qui est prêt
  const bakes=Object.keys(REC).filter(k=>REC[k].kind==="bake"&&onMenu(k)).sort((a,b)=>recDay(a)-recDay(b)),ovs=on?G.ovens:[{state:"idle"}],two=ovs.length>1;
  const ovTile=(o,i)=>{const sx=i?"-"+i:"",ot=o.state==="bake"?"Cuisson…":o.state==="ready"?`Sortir ×${batchOf(o.r)}`:o.state==="burnt"?"Brûlé…":two?`Four ${i+1}`:"Four";
    return tile(`<span class="ki">${icon("four")}${o.state!=="idle"?`<span class="mini">${icon(o.state==="burnt"?"burnt":o.r)}</span>`:""}</span><span class="kn">${ot}</span>${o.state==="bake"?`<span class="obar"><i id="ov-p${sx}"></i></span>`:o.state==="ready"?`<span class="obar"><i id="ov-b${sx}" style="background:#fff"></i></span>`:""}`,`data-oven="${i}" id="unl${sx}" aria-label="Four${two?" "+(i+1):""}"`,`oven ${o.state}`)};
  const paT=k=>{const n=on?G.vit[k]:0;
    return tile(`<span class="ki">${icon(k)}</span><span class="kn">${REC[k].name}</span>`,`data-pa="${k}" aria-label="${REC[k].name} : ${n} en vitrine"`,n?"":"empty",
      `<span class="badge${n?"":" zero"}">${n}</span>${on&&n&&ovenFor(k).state==="idle"?`<button class="kbake" data-bake="${k}" type="button" aria-label="En cuire ${batchOf(k)} de plus">${icon("four")}</button>`:""}`)};
  const rows=two?[0,1].map(i=>ovTile(ovs[i],i)+bakes.filter(k=>ovenOf(k)===i).map(paT).join("")):[ovTile(ovs[0],0)+bakes.map(paT).join("")];
  // un comptoir à composer : le cornet (ou la boîte, la brochette…) en cours, puis un bac par parfum
  const comp=(T,cur,svg,tub,lab,cone,dc,dg)=>`<div class="krow gelrow"><button class="gcone${cur?" on":""}" type="button" ${dc} aria-label="${cur?`Jeter ${cone}`:"Vide"}" ${on?"":"disabled"}><svg viewBox="0 0 40 40" aria-hidden="true">${svg(cur)}</svg>${cur?`<span class="gx">${icon("bin")}</span>`:""}</button>${Object.keys(T).map(x=>`<button class="kb gtub" type="button" ${dg}="${x}" aria-label="${lab} ${T[x].n}" ${on?"":"disabled"}><svg viewBox="0 0 40 40" aria-hidden="true">${tub(x)}</svg><span class="kn">${T[x].n}</span></button>`).join("")}</div>`;
  // le comptoir à glaces de la Petite Italie, la boîte de macarons de Paris, le plateau de sushis de Kyoto ; et à Kyoto, la brochette de dango
  const gr=gel?comp(gelT(),on?G.cone:"",gelSVG,x=>WD().tubSVG?WD().tubSVG(x):`<path d="M7 20 H33 L30 35 H10Z" fill="#dfeef6" ${K}/><path d="M7 20 Q8 9 20 10 Q32 9 33 20Z" fill="${gelT()[x].c}" ${K}/><circle cx="15" cy="15" r="1.6" fill="#fff"/>`,WD().tubLabel||"Une boule",WD().cone||"le cornet","data-cone","data-gel"):"";
  const g2=WORLD&&WD().gel2&&onMenu("dango"),Q2=g2&&WD().gel2;
  const gr2=g2?comp(Q2.t,on?G.cone2:"",Q2.svg,Q2.tub,Q2.label,Q2.cone,"data-cone2","data-gel2"):"";
  const h=`<div class="krow">${dr}</div>${gr2}${gr}${rows.map(r=>`<div class="krow">${r}</div>`).join("")}`;
  if($("kitchen")._h!==h){const kc=$("kitchen").classList;kc.toggle("gel",!!(gel||g2));kc.toggle("gel2",!!(gel&&g2));kc.toggle("ov2",two);$("kitchen").innerHTML=h;$("kitchen")._h=h;updateBars();fitScene()}
}
// Kyoto sur téléphone : la salle garde toujours sa hauteur normale (11/11/2026, Joffray : l'écran « sautait », zoomait et
// dézoomait pendant le jeu ; avant, la salle s'aplatissait de ce qui dépassait, recalculé à chaque changement de la cuisine,
// et passait sans cesse d'une taille à l'autre. Il préfère la grande salle : on la garde, la cuisine se resserre)
function fitScene(){const sc=$("scene");sc.style.height="";sc.classList.remove("short")}
function updateBars(){
  if(!G||!G.run)return;
  for(const c of G.cust){const e=$("pb-"+c.id);if(e){const r=c.pat/c.patMax;e.style.width=(r*100).toFixed(1)+"%";e.style.background=r<.3?"var(--bad)":r<.6?"var(--warn)":"var(--good)"}}
  for(const k in G.st)G.st[k].forEach((s,i)=>{const e=$(`sp-${k}-${i}`);if(e)e.style.width=s.busy?(s.t/REC[k].time*100)+"%":"0"});
  G.ovens.forEach((o,i)=>{const sx=i?"-"+i:"";if(o.state==="bake"){const e=$("ov-p"+sx);if(e)e.style.width=(o.t/o.dur*100)+"%"}
    if(o.state==="ready"){const e=$("ov-b"+sx);if(e)e.style.width=(o.burn/o.burnMax*100)+"%";const u=$("unl"+sx);if(u)u.classList.toggle("danger",o.burn<2)}});
  const gf=$("gfill");if(gf)gf.style.width=Math.min(100,G.earned/(G.cfg.goal*(G.night||G.noel?1.7:cuts(G.day)[2]))*100)+"%";
  if(G.tuto&&!(TU&&TU_STEPS[TU.i]&&TU_STEPS[TU.i].free)){if($("hint").innerHTML)$("hint").innerHTML=""}else if(G.day<=1&&!G.it&&!hintLock)autoHint();else if($("hint").innerHTML)$("hint").innerHTML=""; // pendant la leçon, Petit Pois parle à la place
}
let hintLock=0;
// un conseil ponctuel (« le four est occupé »…) passe dans une petite bulle en bas de la salle, qui s'efface :
// plus de phrase sous les tuiles (09/11/2026, Joffray : « pas besoin de la phrase tout en bas ») ;
// la ligne du bas ne reste que pour les conseils guidés des jours 1 et 2 du premier café (autoHint)
function hint(h){hintLock=1;clearTimeout(hint.t);hint.t=setTimeout(()=>{hintLock=0;const t=$("htoast");if(t)t.classList.remove("on")},G&&G.day<=1&&!G.it?3500:2500);
  if(G&&G.tuto)return;
  let t=$("htoast");if(!t){t=document.createElement("div");t.id="htoast";$("scene").appendChild(t)}
  t.innerHTML=h;t.classList.add("on")}
function autoHint(){
  const w=G.cust.filter(c=>c.state==="wait");let h="";
  if(!w.length)h=`Les clients arrivent. <b>Touche « ${REC.croissant.name} »</b> pour en cuire d'avance.`;
  else{
    const need=[];w.forEach(c=>c.order.forEach(o=>{if(!o.done)need.push(itemKey(o))}));
    const opt=need.find(k=>k.includes("+")&&G.tray.includes(baseOf(k)));
    if(need.some(k=>G.tray.includes(k)))h="Ton plateau a ce qu'il faut : <b>touche le client</b> pour le servir.";
    else if(opt)h=`Touche <b>« ${OPTS[opt.split("+")[1]].name} »</b>, au bout du plateau, pour compléter la commande.`;
    else if(G.oven.state==="ready")h="<b>Touche le four</b> pour sortir la fournée avant qu'elle brûle !";
    else{const nb=need.map(baseOf);const d=nb.find(r=>REC[r].kind==="drink"&&G.st[r]);const b=nb.find(r=>REC[r].kind==="bake");
      if(d&&G.st[d].some(s=>s.ready))h=`« ${REC[d].name} » est prêt : <b>touche-le</b> pour le poser sur le plateau.`;
      else if(b&&G.vit[b])h=`Il y en a en vitrine : <b>touche « ${REC[b].name} »</b> pour le mettre sur le plateau.`;
      else if(d&&!G.st[d].some(s=>s.busy))h=`<b>Touche « ${REC[d].name} »</b> pour lancer la préparation.`;
      else if(b&&G.oven.state==="idle")h=`Vitrine vide : <b>touche « ${REC[b].name} »</b> pour lancer une fournée.`;
      else h="Ça chauffe… Garde un œil sur la patience des clients.";}
  }
  if($("hint").innerHTML!==h)$("hint").innerHTML=h;
}
