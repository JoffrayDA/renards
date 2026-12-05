/* Café Frimousse : feuilles (fiche du jour, Halloween, boutique, carnet). */
/* ---------- menus ---------- */
function openSheet(h,lock){$("sheet-in").innerHTML=h+(lock?"":`<button class="btn ghost wide" data-close type="button" style="margin-top:10px">Fermer</button>`);$("sheet").hidden=false;$("sheet").dataset.lock=lock?1:"";$("sheet-in").scrollTop=0}
function closeSheet(){$("sheet").hidden=true}
// fermer une fiche à la main : si derrière il n'y a que le café fermé (fin d'une journée ou d'une nuit), on revient droit à la carte,
// celle de Noël dans le monde de Noël (03/12/2026, Joffray : « Fermer » montrait le café fermé avec la carte de l'Hiver)
function closeUser(){closeSheet();
  if(!G&&!$("closed").hidden&&$("map").hidden&&$("worlds").hidden&&!(($("nmap")||{}).hidden===false))openMap()}
/* ---------- accueil : la première fois, Petit Pois présente Roussette et demande son nom ---------- */
function welcome(){
  const say=(expr,txt,extra="")=>`<div style="width:150px;margin:0 auto">${foxSVG(FOX.roussette,{pose:"happy"})}</div><div class="talk"><div class="pic">${foxArt(FOX.petitpois,{expr,portrait:1})}</div><div class="txt"><b>Petit Pois</b><span>${txt}</span>${extra||"<small>Touche pour continuer</small>"}</div></div>`;
  const steps=[()=>say("joy","Coucou ! Ce petit renard, c'est toi ! C'est toi qui tiens le Café Frimousse."),
    ()=>say("shy","Euh… tu t'appelles comment, déjà ?",`<form class="name" id="wname"><input id="wname-in" maxlength="14" value="${ME()}" autocomplete="off" aria-label="Ton nom"><button class="btn" type="submit">C'est moi !</button></form>`),
    ()=>say("joy",S.total?`${ME()} ! Je ne l'oublierai plus. Allez, les clients t'attendent !`:`${ME()} ! Je ne l'oublierai plus. Viens, je vais te montrer comment on tient le café !`)];
  let i=0;const show=()=>{openSheet(steps[i](),1);
    const f=$("wname");if(f)f.onsubmit=e=>{e.preventDefault();S.name=$("wname-in").value.replace(/[<>"&]/g,"").trim().replace(/\s+/g," ")||"Roussette";S.named=1;save();i++;show()};
    else $("sheet-in").querySelector(".talk").onclick=()=>{if(++i<steps.length)show();else if(!S.total&&!S.tuto)startTuto();else{closeSheet();dailyBonus()}}}; // une nouvelle partie : la leçon (tuto.js)
  show();
}
function dailyBonus(){
  const td=todayStr();if(S.lastDay===td)return;
  const y=new Date(Date.now()-864e5),ys=`${y.getFullYear()}-${y.getMonth()+1}-${y.getDate()}`;
  S.streak=S.lastDay===ys?S.streak+1:1;S.lastDay=td;const b=10+Math.min(S.streak,7)*5;S.coins+=b;save();renderHud();
  openSheet(`<h2>Bonus du jour</h2>${itRow(icon("chest"),`+${b} pièces`,S.streak>1?`${S.streak} jours d'affilée ! Reviens demain pour un bonus plus gros.`:"Reviens demain pour un bonus plus gros.")}`);
}
function daySheet(d){
  if(!dayOpen(d)){toast(d>S.day?"Réussis la journée précédente pour ouvrir celle-ci.":"La porte de la saison est encore fermée.");return}
  const c=cfgOf(d),g=c.goal,st=S.stars[d]||0,ch=chapOf(d),rk=Object.keys(REC).find(k=>REC[k].day===d);
  const rw=[];
  if(rk&&!S.own[rk])rw.push(itRow(icon(rk,ch.id),`Recette à gagner : ${vName(rk,ch.id)[0]}`,"Réussis la journée pour l'avoir.","background:#e3f2d6"));
  const ok=Object.keys(OPTS).find(o=>OPTS[o].day===d);
  if(ok&&!S.own[ok])rw.push(itRow(icon(ok),`Option à gagner : ${OPTS[ok].name}`,"Réussis la journée pour l'avoir.","background:#e3f2d6"));
  if(st)rw.push(itRow(icon("coeur"),"Journée déjà réussie","La rejouer rapporte 40 % des pièces."));
  if(SEA_DUEL[d]){const j=FOX[SEA_DUEL[d]];rw.push(itRow(foxSVG(j,{pose:"sit"}),d===40?"La finale du Concours !":`Jour de défi : ${j.name} est juré${SEA_DUEL[d]==="noisette"?"":"e"}`,`Sa note : <b>${seaDuelScore(d)} pièces</b>. Fais mieux${S.sduel[d]?" (déjà battue)":""}.`,"background:#e8f4dc"))}
  if(d===ch.to){const f=FOX[ch.guest];rw.push(itRow(foxSVG(f,{sil:!S.guest[ch.guest]}),S.guest[ch.guest]?`Invité d'honneur : ${f.name}`:"Invité d'honneur mystère",S.guest[ch.guest]?"Il vient partout en VIP.":`★★★ sur tout ${ch.name.replace(/^(Automne|Été|Hiver)$/,"l'$1").replace(/^Printemps$/,"le Printemps")} (${chapStars(ch)} / 30 ★).`,"background:#fbf0cc"))}
  openSheet(`<h2>Jour ${d} · ${ch.name}</h2><div class="stars" style="font-size:30px">${"★".repeat(st)}<em>${"★".repeat(3-st)}</em></div>
  <p class="sub">${c.c} clients${c.max>1?` · ${c.max} articles max`:""} · patience ${Math.round(c.pat*patMult())} s${S.best[d]?` · record <b>${S.best[d]}</b>`:""}</p>
  ${d<=2?`<button class="btn ghost wide" data-act="tuto" type="button" style="margin:0 0 12px">Revoir la leçon de Petit Pois</button>`:""}
  <p class="sub" style="margin-bottom:6px">Objectif (en pièces)</p><div class="goals"><span><em>★</em>${g}</span><span><em>★★</em>${Math.ceil(g*cuts(d)[1])}</span><span><em>★★★</em>${Math.ceil(g*cuts(d)[2])}</span></div>
  ${equipBonus(d)?`<p class="sub" style="margin:6px 0 0;font-size:12.5px">Objectif +${Math.round(equipBonus(d)*100)} % : tu es très bien équipé.</p>`:""}
  ${rw.join("")}
  <div class="col" style="margin-top:10px"><button class="btn big wide" data-play="${d}" type="button">Ouvrir le café</button></div>`);
}
function gateSheet(i){
  const c=CHAP[i],n=starSum();
  openSheet(`<h2>Porte de la saison ${c.name}</h2><div class="stars" style="font-size:30px">★ ${Math.min(n,c.gate)} / ${c.gate}</div><p class="sub" style="text-align:center">${gateOpen(c)?"La porte est ouverte !":`Il te manque <b>${c.gate-n} étoiles</b>. Rejoue les journées où tu n'as pas ★★★ : avec tes nouvelles recettes et ton équipement, c'est plus facile.`}</p>`);
}
function guestSheet(i){
  const c=CHAP[i],f=FOX[c.guest],ok=S.guest[c.guest];
  openSheet(`<h2>${ok?f.name:"Invité mystère"}</h2><div style="width:140px;margin:0 auto">${foxSVG(f,{pose:ok?"happy":"sit",sil:!ok})}</div><p class="sub" style="text-align:center">${ok?`${f.bio} Invité d'honneur : il vient dans toutes les journées, toutes saisons confondues, paie le triple, mais il est pressé.`:`Obtiens ★★★ sur les 10 journées du ${c.name} pour l'inviter au café. Pour l'instant : <b>${chapStars(c)} / 30 ★</b>.`}</p>`);
}
function hwSheet(){
  const nights=NIGHTS.map((N,i)=>{const n=i+1,op=nightOpen(n),st=S.hwStars[n]||0;
    const why=!HW?"L'événement est fini.":S.day<=N.base?`Réussis d'abord le jour ${N.base}.`:"Réussis la nuit précédente.";
    return `<div class="it${op?"":" nlock"}"><span class="ic">${n===5?foxSVG(FOX.feufollet,{pose:"happy",sil:!S.hwKeep}):`<svg viewBox="0 0 40 40" aria-hidden="true">${jack(20,36,.9)}</svg>`}</span><span class="tx"><strong>${n}. ${NIGHT_NAMES[i]}</strong><span>${op?`<span class="nst2">${"★".repeat(st)}<em>${"★".repeat(3-st)}</em></span> Objectif ${N.goal}${n===5&&!S.hwKeep?" · garde Feu Follet pour toujours":""}`:why}</span></span><span class="side">${op?`<button class="btn" data-night="${n}" type="button">${st?"Rejouer":"Jouer"}</button>`:""}</span></div>`}).join("");
  const k=HWF.filter(f=>S.hwServed[f.id]).length,crown=S.own["st-acc-couronne"];
  const album=HWF.map(f=>`<div class="fc hwc">${foxSVG(f,{pose:"happy"})}${f.name}<em>${S.hwServed[f.id]?"<b style=\"color:#4f9a3e\">Servi !</b>":"À servir"}</em></div>`).join("");
  openSheet(`<h2>Nuit des citrouilles</h2><p class="sub">Jusqu'au 3 novembre, le café fête Halloween ! Les clients viennent <b>déguisés</b> : sers-les pour gagner des <b>bonbons</b> (2 si tu es rapide). Six invités très spéciaux passent en VIP : un fantôme, un vampire, un squelette, un mort-vivant, un épouvantail et une sorcière. Ils paient ×3 et donnent 5 bonbons. Tu as <b>${S.candy} bonbons</b>.</p>
  <p class="sub" style="margin:0 0 6px"><b>Les 5 nuits</b> · tous les clients sont déguisés, les étoiles rapportent des bonbons</p><div class="col" style="margin-bottom:14px">${nights}</div>
  <p class="sub" style="margin:0 0 6px"><b>Album des invités : ${k} / ${HWF.length}</b> · ${crown?`complet ! ${ME()} a sa Couronne de citrouilles.`:"sers-les tous pour gagner la Couronne de citrouilles de Roussette."}</p><div class="fgrid" style="grid-template-columns:repeat(3,1fr);max-width:380px;margin:0 auto 12px">${album}</div>
  <div class="col"><button class="btn big wide" data-hwshop type="button">Boutique d'Halloween</button><button class="btn ghost wide" data-act="hwintro" type="button">Revoir l'animation</button><button class="btn ghost wide" data-act="costumes" type="button">Clients déguisés (${Object.keys(S.costSeen).length} / ${REG.length*COSTUMES.length})</button></div>`);
}
// galerie des clients déguisés déjà croisés (visible toute l'année)
function costumesSheet(){
  const tot=REG.length*COSTUMES.length,seen=REG.flatMap(f=>COSTUMES.filter(c=>S.costSeen[f.id+":"+c]).map(c=>[f,c]));
  const cards=seen.map(([f,c])=>{const n=S.costSeen[f.id+":"+c];return `<div class="fc hwc">${foxSVG({...f,acc:c},{pose:"happy"})}${f.name}<em>${COSTNAME[c]} · ${n} visite${n>1?"s":""}</em></div>`}).join("");
  openSheet(`<h2>Clients déguisés</h2><p class="sub"><b>${seen.length} / ${tot}</b> déguisements rencontrés. Chaque client peut venir en sorcière, en citrouille, en chauve-souris ou en vampire, pendant Halloween.</p>${seen.length?`<div class="fgrid">${cards}</div>`:`<p class="sub">Aucun pour l'instant : les clients déguisés viennent pendant Halloween.</p>`}<div class="col" style="margin-top:10px">${HW?`<button class="btn ghost wide" data-act="hw" type="button">Halloween</button>`:""}<button class="btn ghost wide" data-act="carnet" type="button">Carnet des clients</button></div>`);
}
function nightSheet(n){
  if(!nightOpen(n)){toast("Cette nuit n'est pas encore ouverte.");return}
  const N=NIGHTS[n-1],c=cfgOf(N.base),g=Math.round(N.goal*(1+equipBonus(N.base,!(S.hwStars[n]>0),.12))),st=S.hwStars[n]||0;
  openSheet(`<h2>${NIGHT_NAMES[n-1]}</h2><div class="stars" style="font-size:30px">${"★".repeat(st)}<em>${"★".repeat(3-st)}</em></div>
  <p class="sub">Nuit ${n} sur 5. ${c.c} clients, <b>tous déguisés</b>${c.max>1?`, jusqu'à ${c.max} articles par commande`:""}. Les VIP sont les invités d'Halloween.</p>
  <p class="sub" style="margin-bottom:6px">Objectif de recette (en pièces)</p><div class="goals"><span><em>★</em>${g}</span><span><em>★★</em>${Math.ceil(g*1.35)}</span><span><em>★★★</em>${Math.ceil(g*1.7)}</span></div>
  ${st<3?itRow(candySVG,"Coffre de bonbons","Chaque nouvelle étoile rapporte 8 bonbons, et ★★★ ouvre le grand coffre (+15)."):""}
  ${n===5&&!S.hwKeep?itRow(foxSVG(FOX.feufollet,{pose:"happy"}),"Récompense : Feu Follet","Réussis cette nuit et il restera au café toute l'année.","background:#efe4fb"):""}
  ${st?itRow(icon("coeur"),"Nuit déjà réussie","La rejouer ne rapporte qu'un quart des pièces."):""}
  <div class="col" style="margin-top:6px"><button class="btn big wide" data-nplay="${n}" type="button">Commencer la nuit</button><button class="btn ghost wide" data-act="hw" type="button">Retour</button></div>`);
}
function questsSheet(){openSheet(`<h2>Quêtes</h2>${questHTML()}`)}
let shopTab="equip",upSide="",upFocus="";
// les améliorations en deux coins, Comptoir et Salle (18/11/2026, Joffray : le Four de boulanger à 1 800 faisait mur,
// il n'était jamais descendu jusqu'à la salle) ; une pastille sur le coin où il y a de quoi acheter
const upSideOf=id=>UPG.deco.some(x=>x.id===id)?"deco":"equip";
const upCan=u=>{const nx=u.lv[lv(u.id)];return !!nx&&!upLocked(nx)&&S.coins>=upPrice(nx)};
const upAny=g=>(g?UPG[g]:ALLUP).some(upCan);
// onglet Style en pastilles (04/12/2026, Joffray : « 6 choix qui prennent une grosse ligne chacun, ça va pas ») :
// un aperçu du café en haut, une ligne de carrés de couleur par rubrique ; toucher une couleur pas encore achetée l'essaie dans l'aperçu
let styleTry={};
const stPick=k=>{if(styleTry.theme){const t=themeOf(styleTry.theme);return {...t[k],id:"th-"+t.id,name:t.name}}const it=STYLE[k].items;return it.find(x=>x.id===styleTry[k])||styleOf(k)};
function styleSw(k,it){
  if(k==="wall")return `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="9" fill="${it.w}"/>${[[11,10],[25,10],[18,18],[32,18],[11,25]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="${it.d}"/>`).join("")}<path d="M2 29h36v0a9 9 0 0 1-9 9H11a9 9 0 0 1-9-9z" fill="${it.b}"/><rect x="2" y="2" width="36" height="36" rx="9" fill="none" ${K}/></svg>`;
  return `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="9" fill="${it.f}"/><path d="M2 11a9 9 0 0 1 9-9h18a9 9 0 0 1 9 9v4H2z" fill="${it.t}"/><rect x="8" y="20" width="10" height="12" rx="2.5" fill="none" stroke="${it.p}" stroke-width="2.4"/><rect x="22" y="20" width="10" height="12" rx="2.5" fill="none" stroke="${it.p}" stroke-width="2.4"/><rect x="2" y="2" width="36" height="36" rx="9" fill="none" ${K}/></svg>`}
function styleHTML(){
  const w=stPick("wall"),c=stPick("counter");
  const pv=`<div class="stpv"><svg viewBox="0 0 240 96" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="240" height="96" fill="${w.w}"/>${Array.from({length:18},(_,i)=>`<circle cx="${12+(i%9)*27+(Math.floor(i/9)%2)*13}" cy="${12+Math.floor(i/9)*18}" r="3" fill="${w.d}"/>`).join("")}<rect y="44" width="240" height="8" fill="${w.b}"/><path d="M0 44h240" stroke="${w.l}" stroke-width="2"/><rect x="40" y="56" width="160" height="10" rx="4" fill="${c.t}" ${K}/><rect x="46" y="66" width="148" height="34" fill="${c.f}" ${K}/>${[56,96,136,176].map(x=>`<rect x="${x-4}" y="72" width="26" height="20" rx="4" fill="none" stroke="${c.p}" stroke-width="3"/>`).join("")}<circle cx="70" cy="50" r="6" fill="#fff" ${K}/><path d="M64 50h12v5a6 6 0 0 1-12 0z" fill="#c8946a" ${K}/><rect x="150" y="38" width="22" height="18" rx="4" fill="#fff" ${K}/></svg></div>`;
  // les thèmes : mur, comptoir et guirlande assortis, en clochettes
  const thCur=themeOn(),thTr=styleTry.theme&&themeOf(styleTry.theme);
  const th=`<div class="stl"><div class="stlh"><b>Thèmes</b><span>${thTr?thTr.name:thCur?thCur.name:"mur, comptoir et guirlande"}</span></div><div class="sws">${THEMES.map(t=>{const own=S.own["th-"+t.id],on=thCur&&thCur.id===t.id;
    return `<button class="sw thm${on?" on":""}${thTr&&thTr.id===t.id&&!on?" try":""}${own?"":" lock"}" data-thtry="${t.id}" type="button" aria-label="${t.name}">${styleSw("wall",t.wall)}<span class="thc">${styleSw("counter",t.counter)}</span>${on?`<i class="ok"></i>`:own?"":`<i class="lk"></i>`}</button>`}).join("")}</div>
    ${thTr&&!S.own["th-"+thTr.id]?`<div class="stbuy"><span>Essai : <b>${thTr.name}</b></span><button class="btn gold" data-thbuy="${thTr.id}" type="button" ${bellsN()>=thTr.b?"":"disabled"}>${bellSVG}${thTr.b}</button></div>`:""}</div>`;
  return pv+th+["wall","counter"].map(k=>{const cur=styleOf(k),tr=stPick(k),items=STYLE[k].items.filter(it=>(!it.cb&&!it.album)||S.own[`st-${k}-${it.id}`]);
    const own=it=>(!it.c&&!it.cb&&!it.album)||S.own[`st-${k}-${it.id}`],trOwn=styleTry.theme||own(tr);
    return `<div class="stl"><div class="stlh"><b>${STYLE[k].name}</b><span>${tr.name}</span></div><div class="sws">${items.map(it=>`<button class="sw${it.id===cur.id?" on":""}${it.id===tr.id&&it.id!==cur.id?" try":""}${own(it)?"":" lock"}" data-stry="${k}:${it.id}" type="button" aria-label="${it.name}">${styleSw(k,it)}${it.id===cur.id?`<i class="ok"></i>`:own(it)?"":`<i class="lk"></i>`}</button>`).join("")}</div>
      ${tr.id!==cur.id&&!trOwn?`<div class="stbuy"><span>Essai : <b>${tr.name}</b></span><button class="btn" data-sbuy="${k}:${tr.id}" type="button" ${S.coins>=tr.c?"":"disabled"}>${coinSVG}${tr.c}</button></div>`:""}</div>`}).join("");
}
// onglet Skins (04/12/2026, maquette tools/skins.html) : un aperçu de toi en haut (toucher essaie), skins complets, puis pièces
// skinTry : ce qu on essaie (t = "s" pour un skin, "p" pour une pièce, et son id)
let skinTry=null;
function skinsHTML(){
  const st=skinSt(),bl=bellsN(),me=FOX.roussette;
  const tile=(inner,cls,attr)=>`<button class="skt${cls}" ${attr} type="button">${inner}</button>`;
  // l'aperçu : ce qu'on essaie, sinon ce qu'on porte
  let pf,nm,sub,act="";
  if(skinTry&&skinTry.t==="s"){const k=skinOf(skinTry.id);pf=k.f();nm=skinName(k);const own=st.own[k.id];
    if(own){sub=st.on===k.id?"Tu le portes.":"Il est à toi.";act=st.on===k.id?`<button class="btn ghost" data-skoff type="button">Retirer</button>`:`<button class="btn" data-skon="${k.id}" type="button">Porter</button>`}
    else if(!skinSale(k)){sub=`En vente à partir du ${skinDate(k)}.`}
    else{sub=`Skin ${SKIN_RN[k.rar].toLowerCase()} : tu deviens ce renard, partout.`;act=`<button class="btn gold" data-skbuy="${k.id}" type="button" ${bl>=SKIN_PX[k.rar]?"":"disabled"}>${bellSVG}${SKIN_PX[k.rar]}</button>`}}
  else if(skinTry&&skinTry.t==="p"){const p=pieceOf(skinTry.id);pf={...me,more:[...(me.more||[]),p.acc,...(p.more||[])]};nm=p.name;const own=st.pc[p.id];
    if(own){const on=st.pw[p.id];sub=on?"Tu la portes.":"Elle est à toi.";act=`<button class="btn${on?" ghost":""}" data-pcwear="${p.id}" type="button">${on?"Enlever":"Mettre"}</button>`}
    else if(p.ev){sub="Se gagne pendant l'événement de Ragnar (24 janvier)."}
    else{sub="Se pose sur ton propre renard.";act=`<button class="btn gold" data-pcbuy="${p.id}" type="button" ${bl>=p.p?"":"disabled"}>${bellSVG}${p.p}</button>`}}
  else if(skinTry&&skinTry.t==="b"){const t=BUDDY_TEN.find(x=>x.id===skinTry.id),bf=FOX[buddy()];pf={...bf,acc:t.id};nm=`${bf.name} : ${t.name}`;const own=st.bo[t.id];
    if(own){const on=st.bw===t.id;sub=on?"Il la porte pendant le service.":"Elle est à lui.";act=`<button class="btn${on?" ghost":""}" data-bdwear="${t.id}" type="button">${on?"Enlever":"Mettre"}</button>`}
    else{sub="Pour ton compagnon, pendant le service.";act=`<button class="btn gold" data-bdbuy="${t.id}" type="button" ${bl>=t.p?"":"disabled"}>${bellSVG}${t.p}</button>`}}
  else{const k=st.on&&st.own[st.on]?skinOf(st.on):null;pf=me;nm=k?skinName(k):ME();sub=k?"Ton skin du moment.":"Ton look de « C'est toi »."}
  if(skinTry&&skinTry.t!=="b"||!skinTry&&st.on)act+=`<button class="btn ghost" data-skme type="button">Mon renard</button>`;
  const pvSvg=skinTry&&skinTry.t==="b"?foxArt(pf,{pose:"happy"}):skinTry&&skinTry.t==="p"?foxArt({...pf,id:"roussette"},{pose:"happy",noskin:1}):skinTry&&skinTry.t==="s"?foxArt(pf,{pose:"happy"}):foxArt(me,{pose:"happy"});
  const pv=`<div class="skpv"><div class="skbig">${pvSvg}</div><div><b>${nm}</b><small>${sub}</small><div class="skact">${act}</div></div></div>`;
  // rangés par rareté, une ligne de titre par rareté (05/12/2026, Joffray : « tous mélangés »)
  const skin1=k=>{const own=st.own[k.id],on=st.on===k.id&&own,sel=skinTry&&skinTry.t==="s"&&skinTry.id===k.id;
    return tile(`<span class="rar r-${k.rar}">${SKIN_RN[k.rar]}</span>${foxArt(k.f(),{pose:"sit"})}<span class="n">${skinName(k)}</span><span class="p">${on?"Porté":own?"À toi":!skinSale(k)?skinDate(k):bellSVG+SKIN_PX[k.rar]}</span>`,` ${k.rar}${sel?" sel":""}${own?" owned":""}`,`data-sktry="${k.id}"`)};
  const skins=["legend","rare","commun"].map(r=>{const l=SKINS.filter(k=>k.rar===r);return l.length?`<p class="skrar r-${r}">${SKIN_RN[r]}s · ${bellSVG}${SKIN_PX[r]}</p><div class="skgrid">${l.map(skin1).join("")}</div>`:""}).join("");
  const pieces=PIECES.map(p=>{const own=st.pc[p.id],on=own&&st.pw[p.id],sel=skinTry&&skinTry.t==="p"&&skinTry.id===p.id;
    return tile(`${foxArt({...me,more:[p.acc,...(p.more||[])]},{pose:"sit",noskin:1})}<span class="n">${p.name}</span><span class="p">${on?"Portée":own?"À toi":p.ev?"24 janv.":bellSVG+p.p}</span>`,`${sel?" sel":""}${own?" owned":""}`,`data-pctry="${p.id}"`)}).join("");
  const bf=FOX[buddy()],bd=BUDDY_TEN.map(t=>{const own=st.bo[t.id],on=own&&st.bw===t.id,sel=skinTry&&skinTry.t==="b"&&skinTry.id===t.id;
    return tile(`${foxArt({...bf,acc:t.id},{pose:"sit"})}<span class="n">${t.name}</span><span class="p">${on?"Portée":own?"À lui":bellSVG+t.p}</span>`,`${sel?" sel":""}${own?" owned":""}`,`data-bdtry="${t.id}"`)}).join("");
  return pv+`<p class="sub" style="margin:12px 0 6px"><b>Skins complets</b> · tu deviens ce renard</p>${skins}<p class="sub" style="margin:12px 0 6px"><b>Pièces</b> · sur ton propre renard</p><div class="skgrid">${pieces}</div><p class="sub" style="margin:12px 0 6px"><b>Ton compagnon</b> · ${bf.name}, assis à côté pendant le service</p><div class="skgrid">${bd}</div>`;
}
function shop(){
  let list;
  if(shopTab==="boost"||shopTab==="hw"&&!HW)shopTab="style";
  if(shopTab==="deco")shopTab="equip"; // Équipement et Déco réunis (07/11/2026, un pote de Joffray : « la déco, je m'en fiche », alors que ce sont des améliorations)
  if(shopTab==="skins")list=skinsHTML();
  else if(shopTab==="style")list=styleHTML();
  else if(shopTab==="hw"){
    S.style=S.style||{wall:"rose",counter:"bois",acc:""};
    const hw=shopTab==="hw";
    const ak=HWF.filter(f=>S.hwServed[f.id]).length;
    list=(hw?`<div class="hwbox">${foxSVG(FOX.croquignol,{pose:"happy"})}<p><b>Nuit des citrouilles</b><br>Les clients déguisés donnent des bonbons : 1, ou 2 si tu les sers vite. Les invités d'Halloween en donnent 5. Tu as <b>${S.candy} bonbons</b>.</p></div>`:"")+Object.keys(STYLE).filter(k=>hw||k!=="acc").map(k=>`<p class="sub" style="margin:8px 0 4px"><b>${k==="acc"?`Tenue de ${ME()} (toi)`:STYLE[k].name}</b></p>`+STYLE[k].items.filter(it=>hw?it.cb||it.album:(!it.cb&&!it.album)||S.own[`st-${k}-${it.id}`]).map(it=>{
      const key=`st-${k}-${it.id}`,own=(!it.c&&!it.cb&&!it.album)||S.own[key],on=styleOf(k).id===it.id;
      const sw=k==="acc"?foxSVG({...FOX.roussette,acc:it.id||undefined},{pose:"happy"}):k==="wall"?`<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="4" width="32" height="22" rx="4" fill="${it.w}" ${K}/>${[[11,11],[23,11],[17,18],[29,18]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="${it.d}"/>`).join("")}<rect x="4" y="26" width="32" height="10" rx="3" fill="${it.b}" ${K}/></svg>`:`<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="3" y="10" width="34" height="7" rx="3" fill="${it.t}" ${K}/><rect x="5" y="17" width="30" height="18" fill="${it.f}" ${K}/><rect x="9" y="21" width="9" height="10" rx="2" fill="none" stroke="${it.p}" stroke-width="2"/><rect x="22" y="21" width="9" height="10" rx="2" fill="none" stroke="${it.p}" stroke-width="2"/></svg>`;
      return `<div class="it"><span class="ic">${sw}</span><span class="tx"><strong>${it.name}</strong><span>${it.album?`Sers les ${HWF.length} invités d'Halloween pour l'obtenir.`:k==="acc"?`${ME()} la porte sur la carte.`:"Change la couleur de ton café."}</span></span><span class="side">${on?`<span class="owned">Choisi</span>`:own?`<button class="btn ghost" data-style="${k}:${it.id}" type="button">Choisir</button>`:it.album?`<span class="owned">Album ${ak} / ${HWF.length}</span>`:it.cb?`<span class="price cnd">${candySVG}${it.cb}</span><button class="btn" data-sbuy="${k}:${it.id}" type="button" ${S.candy>=it.cb?"":"disabled"}>Acheter</button>`:`<span class="price">${coinSVG}${it.c}</span><button class="btn" data-sbuy="${k}:${it.id}" type="button" ${S.coins>=it.c?"":"disabled"}>Acheter</button>`}</span></div>`}).join("")).join("");
  }else{const sd=upSide||"equip";list=`<div class="useg">${[["equip","Comptoir","préparer plus vite"],["deco","Salle","patience, pourboires, VIP"]].map(([g,t,s])=>`<button class="${sd===g?"on":""}" data-uside="${g}" type="button">${upAny(g)?`<i class="udot" aria-label="À acheter"></i>`:""}<span class="ic">${icon(g==="equip"?"double":"plantes")}</span><b>${t}</b><small>${s}</small></button>`).join("")}</div>`+[sd].map(g=>UPG[g].map(u=>{
    const n=lv(u.id),max=u.lv.length,nx=u.lv[n],early=nx&&upLocked(nx);
    const dots=max>1?`<span class="lvd">${u.lv.map((_,i)=>`<i${i<n?' class="on"':""}></i>`).join("")}</span>`:"";
    const desc=nx?(n?`<b>Niv. ${n+1} :</b> ${nx.d}`:nx.d)+(early?(WORLD?` <b>Se débloque au jour ${IT_FROM[nx.from]} du quartier.</b>`:` <b>Se débloque avec la saison ${chapOf(nx.from).name}.</b>`):""):lvDesc(u,n);
    return `<div class="it${upFocus===u.id?" ufocus":""}" data-uid="${u.id}"><span class="ic">${icon((nx||u.lv[n-1]).ic||u.id)}</span><span class="tx"><strong>${u.name}${dots}</strong><span>${desc}</span></span><span class="side">${nx?`<span class="price">${coinSVG}${upPrice(nx)}</span>${early?`<span class="ulock" aria-label="Se débloque : ${upWhen(nx)}"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4" y="9" width="12" height="9" rx="2.5" fill="#f2c75c" ${K}/><path d="M7 9 V6.5 a3 3 0 0 1 6 0 V9" fill="none" ${K}/></svg>${upWhen(nx)}</span>`:`<button class="btn" data-buy="${u.id}" type="button" ${S.coins>=upPrice(nx)?"":"disabled"}>${n?"Améliorer":"Acheter"}</button>`}`:`<span class="owned">${max>1?"Niveau max":"Acheté"}</span>`}</span></div>`}).join("")).join("")}
  // la cagnotte bien visible, collée en haut pendant qu'on fait défiler (18/11/2026, Joffray : « je vois pas combien d'argent j'ai »)
  const wal=`<div class="wallet"><span>${coinSVG}<b>${S.coins}</b></span>${shopTab==="hw"?`<span>${candySVG}<b>${S.candy}</b></span>`:""}${shopTab==="skins"||shopTab==="style"?`<span>${bellSVG}<b>${bellsN()}</b></span>`:""}</div>`;
  openSheet(`<div class="shophd"><h2>${WORLD?`Boutique du ${WD().short}`:"Boutique"}</h2>${wal}</div>${WORLD?`<p class="sub" style="background:#fff3d6;border-radius:12px;padding:8px 10px">L'équipement d'ici ne sert qu'au ${WD().cafe}. Le style est commun.</p>`:""}<div class="tabs">${[["equip","Améliorations"],["skins","Skins"],["style","Style"],...(HW?[["hw","Halloween"]]:[])].map(([k,n])=>`<button class="tab${shopTab===k?" on":""}" data-tab="${k}" type="button">${n}</button>`).join("")}</div><div class="shop">${list}</div>`);
  const sc=$("sheet-in");if(shop.y!=null){sc.scrollTop=shop.y;shop.y=null}
  // l'aperçu des skins se colle juste sous la cagnotte (.shophd, collée à -18 px)
  {const hd=sc.querySelector(".shophd");if(hd)sc.style.setProperty("--skpvtop",Math.max(0,hd.offsetHeight-18)+"px")}
  if(upFocus){const e=sc.querySelector(".ufocus");if(e)e.scrollIntoView({block:"center"});upFocus=""}
}
// changer de nom (testeurs, 23/11/2026 : « une fois choisi, on ne peut pas le changer ») : la première fois gratuit, ensuite en clochettes
const RENAME_B=10;
function renameSheet(){
  const free=!S.renamed,ok=free||bellsN()>=RENAME_B;
  openSheet(`<h2>Changer de nom</h2><p class="sub" style="text-align:center">${free?"La première fois, c'est gratuit.":`Coûte <b>${RENAME_B} clochettes</b> (tu en as ${bellsN()}).`}</p>
  <form class="name" id="rname"><input id="rname-in" maxlength="14" value="${ME()}" autocomplete="off" aria-label="Ton nom"><button class="btn" type="submit" ${ok?"":"disabled"}>Changer</button></form>`);
  const f=$("rname");f.onsubmit=e=>{e.preventDefault();
    const n=$("rname-in").value.replace(/[<>"&]/g,"").trim().replace(/\s+/g," ");
    if(!n||n===ME()){carnet();return}
    if(!free){if(bellsN()<RENAME_B)return;addBells(-RENAME_B)}
    S.name=n;S.renamed=(S.renamed||0)+1;save();renderHud();toast(`Enchanté, ${n} !`);carnet()}}
function carnet(){
  // Copeau et Sésame ne vivent qu'à la Clairière ; les gens d'un quartier une fois le quartier ouvert, rangés par monde (Kyoto ajouté le 09/11/2026)
  // les invités des fêtes ont leur rubrique (02/12/2026, Joffray ne retrouvait pas ceux d'Halloween) ; ceux d'Halloween sont
  // montrés toute l'année, ceux de Noël restent en silhouette tant qu'on ne les a pas croisés (l'histoire les fait découvrir)
  const groups=[["Le café",FOXES.filter(f=>f.id!=="roussette"&&!f.refuge&&!f.event)],["Halloween",HWF],["Noël",NOELF],["Petite Italie",itOpen()?ITF:[]],["Paris",paOpen()?PAF:[]],["Kyoto",kyOpen()?KYF:[]]].filter(g=>g[1].length);
  const list=groups.flatMap(g=>g[1]),WHERE={italie:"en Petite Italie",paris:"à Paris",kyoto:"à Kyoto"};
  const card=f=>{const n=S.seen[f.id]||0,c=CHAP.find(c=>c.guest===f.id),ok=!c||S.guest[f.id]||n;
    const show=n||f.event==="halloween"||(c&&S.guest[f.id]); // invités d'Halloween pendant l'événement, invités d'honneur débloqués : montrés même pas encore venus
    return `<div class="fc${c?" vipc":f.event?" hwc":""}">${foxSVG(f,{sil:!show})}${show||(c&&S.guest[f.id])?f.name:"???"}<em>${n?`${n} visite${n>1?"s":""}`:c?(ok?"Invité d'honneur : viendra bientôt en VIP":`★★★ au ${c.name}`):f.world?`Vit ${WHERE[f.world]||"en ville"}`:f.event==="noel"?"Vient à Noël":f.event==="halloween"?(HW?"Pendant la Nuit des citrouilles":"Revient en octobre, pour Halloween"):WILD[f.id]?`Sauvage : une gamelle ${WILD_FOOD[WILD[f.id]]} au refuge l'attirera`:"Pas encore venu"}</em></div>`};
  const rows=groups.map(([t,fs])=>`${groups.length>1?`<h3 class="fgh">${t} <small>${fs.filter(f=>S.seen[f.id]).length} / ${fs.length}</small></h3>`:""}<div class="fgrid">${fs.map(card).join("")}</div>`).join("");
  openSheet(`<h2>Carnet des clients</h2><button class="btn ghost wide" data-act="rename" type="button" style="margin-bottom:10px">Ton nom : <b>${ME()}</b> · changer</button><p class="sub">${list.filter(f=>S.seen[f.id]).length} / ${list.length} clients rencontrés.</p>${rows}${Object.keys(S.costSeen).length||HW?`<div class="col" style="margin-top:10px"><button class="btn ghost wide" data-act="costumes" type="button">Clients déguisés (${Object.keys(S.costSeen).length} / ${REG.length*COSTUMES.length})</button></div>`:""}`);
}
function pauseMenu(){if(!G||!G.run)return;G.paused=1;openSheet(`<h2>Pause</h2><p class="sub">Les clients t'attendent sagement.</p><div class="col"><button class="btn big wide" data-act="resume" type="button">Reprendre</button><button class="btn ghost wide" data-act="restart" type="button">Recommencer la journée</button><button class="btn ghost wide" data-act="quit" type="button">Abandonner la journée</button></div>`,true)}
