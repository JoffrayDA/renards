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
  S.streak=S.lastDay===ys?S.streak+1:1;S.lastDay=td;
  // une semaine de 7 coffres, un par jour (06/12/2026, Joffray : « je veux une barre des 7 jours », « un coffre par jour ») ;
  // après la 1re semaine, chaque jour donne le plus gros bonus et la barre recommence au jour 1
  const wk=Math.ceil(S.streak/7),p=(S.streak-1)%7+1;
  // pièces relevées (06/12/2026, Joffray : « 20 c'est ridiculement bas ») : de 50 à 300, une journée jouée rapporte 150 à 400
  // jours 1 à 6 : des pièces seulement ; 7e jour (grand coffre) : 10 clochettes seulement (06/12/2026, Joffray)
  const DBX_C=[50,75,100,125,150,200];
  const gainOf=j=>j===7?{c:0,b:10}:{c:wk>1?200:DBX_C[j-1],b:0};
  const g=gainOf(p);S.coins+=g.c;if(g.b)addBells(g.b);save();renderHud();
  const cells=[1,2,3,4,5,6,7].map(j=>`<div class="dbx-d${j<p?" dbx-past":j===p?" dbx-now":""}${j===7?" dbx-big":""}"><span class="dbx-j">Jour ${j}</span><span class="dbx-ch">${dbxChest(j<p?2:0,j===7)}</span><span class="dbx-r">${j===7?bellSVG+gainOf(7).b:coinSVG+gainOf(j).c}</span></div>`).join("");
  const done=p===7;
  openSheet(`<h2>Bonus du jour</h2><div class="dbx-top">Jour <b>${p}</b> / 7</div>
  <div class="dbx-track" style="--dbx:${(p-1)/6}">${cells}</div>
  <div class="dbx-gain" id="dbx-gain" hidden><div class="egain">${g.c?`<span>${coinSVG}<b>+${g.c}</b></span>`:""}${g.b?`<span>${bellSVG}<b>+${g.b}</b></span>`:""}</div>
  <p class="sub">${done?"7 jours d'affilée, bravo ! Le grand coffre est à toi.":`Reviens demain pour le coffre du jour ${p+1}.`}</p></div>
  <p class="sub dbx-rule">Un coffre par jour. 7 jours d'affilée = grand coffre. Un jour manqué, et ça repart au jour 1.</p>
  <button class="btn big wide" id="dbx-open" type="button">Ouvrir le coffre</button>`,1);
  $("dbx-open").onclick=e=>{const btn=e.currentTarget;
    if(btn.dataset.done){closeSheet();return}
    const now=$("sheet-in").querySelector(".dbx-now");now.querySelector(".dbx-ch").innerHTML=dbxChest(1,p===7);now.classList.add("dbx-pop");
    $("dbx-gain").hidden=false;$("sheet-in").querySelector(".dbx-rule").hidden=true;btn.textContent="Merci !";btn.dataset.done=1;if(window.MUSIC&&MUSIC.sfx)MUSIC.sfx("good")};
}
// coffre du bonus du jour : st 0 fermé, 1 ouvert et plein (celui du jour), 2 déjà ouvert ; big = le grand coffre doré du 7e jour
function dbxChest(st,big){
  const sk=(w=2)=>`stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`,K=sk(2.2);
  // bois clair (couvercle), bois foncé (caisse), ferrures, serrure ; le grand coffre est doré à ferrures roses
  const w1=big?"#f8d566":"#eab27a",w2=big?"#efbb3c":"#d39762",pl=big?"#d99a26":"#b8784a",bd=big?"#f48aa6":"#f2cf72",lk=big?"#fff6cf":"#f6cc4e";
  const rv=(x,y)=>`<circle cx="${x}" cy="${y}" r="1.1" fill="${INK}" opacity=".55"/>`;
  const shadow=`<ellipse cx="24" cy="44.6" rx="17" ry="2.4" fill="${INK}" opacity=".16"/>`;
  // la caisse : deux planches, deux ferrures rivetées, coins arrondis
  const body=`<path d="M5 26 H43 V39.6 Q43 43 39.6 43 H8.4 Q5 43 5 39.6Z" fill="${w2}"/><path d="M5.6 34.6 H42.4" stroke="${pl}" stroke-width="1.5"/>
    <path d="M7.4 30.4 H9.6 M37 38.8 H40" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".45"/>
    <rect x="10.6" y="26" width="4.6" height="17" fill="${bd}" ${sk(1.6)}/><rect x="32.8" y="26" width="4.6" height="17" fill="${bd}" ${sk(1.6)}/>${rv(12.9,29.4)}${rv(12.9,39.6)}${rv(35.1,29.4)}${rv(35.1,39.6)}
    <path d="M5 26 H43 V39.6 Q43 43 39.6 43 H8.4 Q5 43 5 39.6Z" fill="none" ${K}/>`;
  const heart=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 2.6 L-2.5 0.1 A1.45 1.45 0 0 1 0 -1.8 A1.45 1.45 0 0 1 2.5 0.1Z" fill="#f48aa6" ${sk(.9)}/>`;
  const lockPlate=(y)=>`<rect x="19.4" y="${y}" width="9.2" height="10" rx="3" fill="${lk}" ${sk(2)}/>`+(big?heart(24,y+5.2,1.15):`<circle cx="24" cy="${y+4}" r="1.5" fill="${INK}"/><path d="M24 ${y+4.6} V${y+7.2}" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>`);
  if(st===0){
    const lidP="M5 27 V20.5 Q5 9 24 9 Q43 9 43 20.5 V27Z";
    return `<svg viewBox="0 0 48 48" aria-hidden="true">${shadow}${body}<path d="${lidP}" fill="${w1}"/>
    <path d="M5.6 19.6 Q24 15 42.4 19.6" fill="none" stroke="${pl}" stroke-width="1.5" opacity=".8"/>
    <path d="M10.6 27 V13.2 Q12.8 11.8 15.2 11.1 V27Z M32.8 27 V11.1 Q35.2 11.8 37.4 13.2 V27Z" fill="${bd}" ${sk(1.6)}/>${rv(12.9,23.6)}${rv(35.1,23.6)}
    <path d="${lidP}" fill="none" ${K}/><path d="M5 27 H43" stroke="${INK}" stroke-width="2.2"/>
    <path d="M8.6 17.2 Q10.4 13.2 16 11.6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>
    ${lockPlate(22)}${big?`<path d="M24 9.6 Q19 4.2 17.4 7.6 Q16.6 10.6 24 9.6 Q31.4 10.6 30.6 7.6 Q29 4.2 24 9.6Z" fill="#f48aa6" ${sk(1.6)}/><circle cx="24" cy="9.4" r="1.9" fill="#f9b3c6" ${sk(1.4)}/>`:""}</svg>`}
  // ouvert : le couvercle bascule en arrière, on voit son dessous en bois ; plein de pièces (aujourd'hui) ou vide (déjà pris)
  const lid=`<path d="M6.4 26 Q5.4 14 9 8.6 Q24 3.4 39 8.6 Q42.6 14 41.6 26Z" fill="${w1}" ${K}/><path d="M10 26 Q9.4 16 12 11.6 Q24 7.8 36 11.6 Q38.6 16 38 26Z" fill="${big?"#a77894":pl}"/><path d="M9.8 18.4 Q24 14.6 38.2 18.4" fill="none" stroke="${INK}" stroke-width="1.2" opacity=".3"/><path d="M11 26 V12.6 Q12.8 11.6 15.2 11 V26Z M32.8 26 V11 Q35.2 11.6 37 12.6 V26Z" fill="${bd}" ${sk(1.4)}/>`;
  const hole=`<path d="M6.4 26 Q24 21.6 41.6 26 V29 H6.4Z" fill="#6b4a40" ${sk(1.8)}/>`;
  const rays=st===1?`<g fill="#ffe680" opacity=".7"><path d="M24 22 L13 0 H20Z"/><path d="M24 22 L28 0 H35Z"/><path d="M24 22 L46 5 L47 12Z"/><path d="M24 22 L1 12 L2 5Z"/></g>`:"";
  const coin=(x,y,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f7d77a" ${sk(1.6)}/><circle cx="${x}" cy="${y}" r="${r*.6}" fill="none" stroke="#e8b84a" stroke-width="1"/><circle cx="${x}" cy="${y+.5}" r="${r*.26}" fill="#c98a1e"/>`;
  const bel=(x,y,w)=>bellSVG.replace('<svg ',`<svg x="${x-w/2}" y="${y-w/2}" width="${w}" height="${w}" `);
  // le grand coffre du 7e jour donne des clochettes : il en est rempli
  const fill=st===1?(big?bel(13.6,22.4,10)+bel(34.4,22.4,10)+bel(19,18.6,11)+bel(29,18.6,11)+bel(24,14.6,12.5):coin(13.4,23.6,4.2)+coin(34.6,23.6,4.2)+coin(18.8,20.4,4.5)+coin(29.2,20.4,4.5)+coin(24,16.8,5)):"";
  const spark=st===1?`<g fill="#fff" ${sk(1.3)}><path d="M5 6 l1.3 2.8 2.8 1.3 -2.8 1.3 -1.3 2.8 -1.3 -2.8 -2.8 -1.3 2.8 -1.3Z"/><path d="M42.4 2.4 l1 2.2 2.2 1 -2.2 1 -1 2.2 -1 -2.2 -2.2 -1 2.2 -1Z"/></g>`:"";
  const chk=st===2?`<circle cx="39" cy="38.6" r="6.6" fill="#8fd17a" ${sk(2)}/><path d="M35.9 38.8 l2.2 2.2 4 -4.4" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`:"";
  return `<svg viewBox="0 0 48 48" aria-hidden="true">${shadow}${rays}${lid}${hole}${fill}${body}${lockPlate(28.4)}${spark}${chk}</svg>`;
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
// onglet « Ton renard » (05/12/2026, js/tonrenard.js) : look, pièces et skins, puis les tenues du compagnon
trSetup({coins:()=>S.coins,spend:n=>{if(S.coins<n)return false;S.coins-=n;save();return true},coin:()=>coinSVG,wallet:false,
  hasAcc:id=>!!S.own["st-acc-"+id],buddyFox:()=>FOX[buddy()],onAcc:id=>{S.style=S.style||{};S.style.acc=id;save()},
  refresh:()=>{shop.y=$("sheet-in").scrollTop;renderHud();renderDecor();if(MAPL&&!$("map").hidden)renderMap();shop()}});
// le compagnon a son onglet dans « Ton renard » (05/12/2026, Joffray : il revenait en bas de chaque onglet)
function skinsHTML(){return trHTML()}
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
  openSheet(`<div class="shophd"><h2>${WORLD?`Boutique du ${WD().short}`:"Boutique"}</h2>${wal}</div>${WORLD?`<p class="sub" style="background:#fff3d6;border-radius:12px;padding:8px 10px">L'équipement d'ici ne sert qu'au ${WD().cafe}. Le style est commun.</p>`:""}<div class="tabs">${[["equip","Améliorations"],["skins","Ton renard"],["style","Style"],...(HW?[["hw","Halloween"]]:[])].map(([k,n])=>`<button class="tab${shopTab===k?" on":""}" data-tab="${k}" type="button">${n}</button>`).join("")}</div><div class="shop">${list}</div>`);
  const sc=$("sheet-in");if(shop.y!=null){sc.scrollTop=shop.y;shop.y=null}
  // l'aperçu des skins se colle juste sous la cagnotte (.shophd, collée à -18 px)
  {const hd=sc.querySelector(".shophd");if(hd)sc.style.setProperty("--trtop",Math.max(0,hd.offsetHeight-18)+"px")}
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
