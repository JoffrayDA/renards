/* Café Frimousse : « Ton renard » (05/12/2026, Joffray : « revoir cette section en mode ton renard, avec skins, pièces et tous les
   éléments pour le modifier » ; « tu dois cliquer sur l'élément et après remonter tout en haut pour l'acheter »).
   Un seul écran pour le look de « C'est toi » (js/moi.js), les pièces et les skins (js/skins.js), partagé par le Café
   (onglet « Ton renard » de la boutique) et la Clairière (fiche « C'est toi »). Chargé après skins.js.
   - L'aperçu reste collé en haut pendant qu'on fait défiler, avec le bouton d'achat : toucher une vignette pas encore à soi
     l'essaie, toucher une vignette à soi la met tout de suite.
   - Les skins sont en vitrine de la semaine (1 légendaire, 2 rares, 3 communs, les mêmes pour tous, changent le lundi) ;
     ceux qu'on a achetés restent toujours dans « Mes skins ».
   Chaque jeu branche son porte-monnaie et son rafraîchissement par trSetup({...}). */
// trTry : ce qu'on essaie ; t = "m" un élément du look (avec k), "p" une pièce, "s" un skin, "b" une tenue du compagnon
// (tout achat passe par l'aperçu : toucher la vignette, puis le prix ; 05/12/2026, Joffray avait perdu 150 clochettes sans le vouloir)
let trTab="skins",trTry=null;
// « À la une » d'abord (skins et nouveautés de la semaine, Joffray : « mettre en avant ») ; « Compagnon » seulement au Café (TR.buddyFox)
// (05/12/2026, Joffray : « À la une » et « Skins » réunis, les pièces devenues des accessoires, Tenue et Objets réunis)
const trTabs=()=>[["skins","Skins"],["corps","Corps"],["visage","Visage"],["acc","Accessoires"],...(TR.buddyFox?[["compagnon","Compagnon"]]:[])];
let TR={coins:()=>0,spend:()=>false,coin:()=>"",refresh:()=>{},hasAcc:()=>false,onAcc:()=>{},extra:()=>""};
function trSetup(o){TR={...TR,...o}}
const trHas=(k,id)=>meOwn(k,id)||(k==="a"&&!!TR.hasAcc(id));
const trPrice=it=>it.cp?`${it.cp} coins`:it.b?`${bellSVG}${it.b}`:`${TR.coin()}${it.p||0}`;
const trCan=it=>it.cp?false:it.b?bellsN()>=it.b:TR.coins()>=(it.p||0);
const trItem=(k,id)=>(ME_LIST[k]||[]).find(x=>x.id===id);
// la semaine commence le lundi (heure du téléphone)
function trWeek(){const d=new Date();d.setHours(12,0,0,0);return Math.floor((Math.floor(d.getTime()/864e5)+3)/7)}
function trWeekSkins(){
  if(/[?&]skins=tout/.test(location.search))return SKINS.filter(skinSale);
  let x=(trWeek()*2654435761)>>>0;const rnd=()=>(x=(Math.imul(x,1103515245)+12345)>>>0)/4294967296;
  const pick=(r,n)=>{const l=SKINS.filter(k=>k.rar===r&&skinSale(k));for(let i=l.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l.slice(0,n)};
  return [...pick("legend",1),...pick("rare",2),...pick("commun",3)]}
function trWeekLeft(){const n=7-((new Date().getDay()+6)%7);return n<=1?"demain":`dans ${n} jours`}

// l'aperçu : ce qu'on essaie, sinon ce qu'on porte
function trPreview(){const R0=FOX.roussette;
  if(trTry&&trTry.t==="s")return foxArt(skinOf(trTry.id).f(),{pose:"happy"});
  if(trTry&&trTry.t==="p"){const p=pieceOf(trTry.id);return foxArt({...R0,more:[p.acc,...(p.more||[])]},{pose:"happy",noskin:1})}
  if(trTry&&trTry.t==="m")return foxArt({...R0,...meLook(R0,{[trTry.k]:trTry.id})},{pose:"happy",plain:1});
  if(trTry&&trTry.t==="b"){const t=BUDDY_TEN.find(x=>x.id===trTry.id);return foxArt({...TR.buddyFox(),acc:t.id},{pose:"happy"})}
  return foxArt(R0,{pose:"happy"})}
function trInfo(){const st=skinSt(),bl=bellsN(),cancel=`<button class="btn ghost" data-trcancel type="button">Annuler</button>`;
  if(trTry&&trTry.t==="m"){const it=trItem(trTry.k,trTry.id);
    return {n:it.name,s:it.cp?`Se gagne en trouvant ${it.cp} coins préférés à la Clairière.`:"Essai",a:(it.cp?"":`<button class="btn gold" data-trbuy type="button" ${trCan(it)?"":"disabled"}>${trPrice(it)}</button>`)+cancel}}
  if(trTry&&trTry.t==="p"){const p=pieceOf(trTry.id);
    return {n:p.name,s:p.ev?"Se gagne pendant un événement.":"Pièce · par-dessus ton look",a:(p.ev?"":`<button class="btn gold" data-trpbuy type="button" ${bl>=p.p?"":"disabled"}>${bellSVG}${p.p}</button>`)+cancel}}
  if(trTry&&trTry.t==="b"){const t=BUDDY_TEN.find(x=>x.id===trTry.id),bf=TR.buddyFox();
    return {n:t.name,s:`Pour ${bf.name}, pendant le service`,a:`<button class="btn gold" data-trbdbuy type="button" ${bl>=t.p?"":"disabled"}>${bellSVG}${t.p}</button>`+cancel}}
  if(trTry&&trTry.t==="s"){const k=skinOf(trTry.id);
    return {n:skinName(k),s:!skinSale(k)?`En vente à partir du ${skinDate(k)}.`:`Skin ${SKIN_RN[k.rar].toLowerCase()} · tu deviens ce renard`,a:(skinSale(k)?`<button class="btn gold" data-trsbuy type="button" ${bl>=SKIN_PX[k.rar]?"":"disabled"}>${bellSVG}${SKIN_PX[k.rar]}</button>`:"")+cancel}}
  const k=st.on&&st.own[st.on]?skinOf(st.on):null;
  return {n:ME(),s:k?`Tu portes le skin ${skinName(k)}`:"Touche un élément pour l'essayer",a:k?`<button class="btn ghost" data-trskoff type="button">Enlever le skin</button>`:""}}

// une vignette : ce qu'elle montre, son état (porté, à toi, prix), et ce qu'elle fait au toucher
const trTile=(art,name,lab,cls,attr)=>`<button class="trt${cls}" ${attr} type="button"><span class="trpic">${art}</span><span class="trn">${name}</span><span class="trl">${lab}</span></button>`;
function trBody(){const m=meB(),st=skinSt(),R0=FOX.roussette,look=over=>({...R0,...meLook(R0,over)});
  const sel=(t,id,k)=>trTry&&trTry.t===t&&trTry.id===id&&(!k||trTry.k===k)?" sel":"";
  // ce qu'on porte, puis ce qu'on a, puis le reste (Joffray ne retrouvait pas ses achats)
  const rank=(k,it)=>(m[k]??"")===it.id?0:trHas(k,it.id)?1:2,sorted=k=>ME_LIST[k].map((it,i)=>[it,i]).sort((a,b)=>rank(k,a[0])-rank(k,b[0])||a[1]-b[1]).map(x=>x[0]);
  const grid=(k,face,extra)=>`<div class="trgrid${extra||""}">${sorted(k).map(it=>{const own=trHas(k,it.id),on=(m[k]??"")===it.id;
    return trTile(face?foxArt(look({[k]:it.id}),{expr:"open",portrait:1,plain:1}):foxArt(look({[k]:it.id}),{pose:"sit",plain:1}),it.name,on?"Porté":own?"À toi":trPrice(it),`${on?" on":""}${own?" own":""}${sel("m",it.id,k)}`,`data-trm="${k}|${it.id}"`)}).join("")}</div>`;
  const dots=(k,col)=>`<div class="trdots">${ME_LIST[k].map(it=>{const own=trHas(k,it.id),on=(m[k]??"")===it.id||(k==="c"&&!m.c&&it.id==="roux");
    return `<button class="trdot${on?" on":""}${own?"":" buy"}${sel("m",it.id,k)}" data-trm="${k}|${it.id}" type="button" aria-label="${it.name}"><i style="background:${col(it)}"></i>${own?"":`<small>${trPrice(it)}</small>`}</button>`}).join("")}</div>`;
  const pal=ck=>`<div class="trdots pal"><button class="trdot orig${m[ck]?"":" on"}" data-trc="${ck}|" type="button" aria-label="Couleur d'origine"><i></i></button>${ME_PAL.map(c=>`<button class="trdot${m[ck]===c?" on":""}" data-trc="${ck}|${c}" type="button" aria-label="Couleur"><i style="background:${c}"></i></button>`).join("")}</div>`;
  const slider=sh=>{const own=!!m.own["s:"+sh.k],v=typeof m[sh.k]==="number"?m[sh.k]:1;
    return `<div class="trslide"><span>${sh.name}</span>${own?`<input type="range" min="${sh.min}" max="${sh.max}" step="0.01" value="${v}" data-trsl="${sh.k}" aria-label="${sh.name}"><button class="trreset" data-trs0="${sh.k}" type="button" aria-label="Normal">↺</button>`:`<button class="btn" data-trunlock="${sh.k}" type="button" ${TR.coins()<sh.p?"disabled":""}>Débloquer · ${TR.coin()}${sh.p}</button>`}</div>`};
  const sec=(t,s)=>`<h3 class="trsec">${t}${s?`<small>${s}</small>`:""}</h3>`;
  const skinT=k=>{const own=st.own[k.id],on=own&&st.on===k.id;
    return trTile(foxArt(k.f(),{pose:"sit"}),skinName(k),on?"Porté":own?"À toi":!skinSale(k)?skinDate(k):bellSVG+SKIN_PX[k.rar],` r-${k.rar}${on?" on":""}${own?" own":""}${sel("s",k.id)}`,`data-trsk="${k.id}"`).replace('<span class="trpic">',`<span class="trrar r-${k.rar}">${SKIN_RN[k.rar]}</span><span class="trpic">`)};
  const B={
    corps:()=>sec("Pelage")+dots("c",it=>`linear-gradient(135deg,${it.c.b} 60%,${it.c.ch} 60%)`)
      +sec("Forme","à débloquer une fois, puis réglable")+ME_SHAPE.map(slider).join("")
      +sec("Queue")+grid("q")+sec("Motif")+grid("m")+(ME_MCOL.includes(m.m)?sec("Couleur du motif")+pal("mc"):""),
    visage:()=>sec("Regard")+grid("ys",1)+sec("Couleur des yeux")+dots("y",it=>it.e)+sec("Nez")+grid("n",1),
    acc:()=>sec("Tête")+(m.a&&ACCOL[m.a]?pal("ac"):"")+grid("a",1)+sec("Sur le visage")+grid("v",1)+sec("Cou")+(m.k&&ACCOL[m.k]?pal("kc"):"")+grid("k")
      +sec("Dans la patte")+(m.p&&ACCOL[m.p]?pal("pc"):"")+grid("p",0," held")+(TR.extra("tenue")||""),
    compagnon:()=>{const bf=TR.buddyFox();return sec("Ton compagnon",`${bf.name}, assis à côté de toi pendant le service`)+`<div class="trgrid">${BUDDY_TEN.map(t=>{const own=st.bo[t.id],on=own&&st.bw===t.id;
      return trTile(foxArt({...bf,acc:t.id},{pose:"sit"}),t.name,on?"Portée":own?"À lui":bellSVG+t.p,`${on?" on":""}${own?" own":""}${sel("b",t.id)}`,`data-trbd="${t.id}"`)}).join("")}</div>`},
    skins:()=>{const mine=SKINS.filter(k=>st.own[k.id]),wk=trWeekSkins();
      // ceux de la semaine en haut, ceux qu'on a en bas (Joffray)
      return sec("En vente cette semaine",`nouveaux ${trWeekLeft()}`)+`<div class="trgrid">${wk.map(skinT).join("")}</div>`
        +(mine.length?sec("Mes skins","touche pour le porter ou l'enlever")+`<div class="trgrid">${mine.map(skinT).join("")}</div>`:"")}};
  return B[trTab]()}
function trHTML(){const T=trTabs();if(!T.some(([k])=>k===trTab))trTab=trTab==="tenue"||trTab==="objet"?"acc":"skins";const I=trInfo();
  return `<div class="trpv"><div class="trrow"><div class="trbig">${trPreview()}</div><div class="trinfo"><b>${I.n}</b><small>${I.s}</small><div class="tract">${I.a}</div></div></div>
    ${TR.wallet===false?"":`<div class="trwal"><span>${TR.coin()}${TR.coins()}</span><span>${bellSVG}${bellsN()}</span></div>`}
    <div class="trtabs">${T.map(([k,n])=>`<button class="trtab${trTab===k?" on":""}" data-trtab="${k}" type="button">${n}</button>`).join("")}</div></div>
  <div class="trbody">${trBody()}</div>`}

// les touchers (un seul écouteur pour les deux jeux, sur des data-tr… que rien d'autre n'utilise)
function trSnd(k){try{bip(k)}catch(e){}}
function trEquip(k,id){const m=meB();m[k]=id;mePut(m);if(k==="a")TR.onAcc(id);const st=skinSt();if(st.on){st.on="";skinPut(st)}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button");if(!b)return;const d=b.dataset;
  if(!Object.keys(d).some(x=>x.startsWith("tr")))return;
  const st=skinSt();
  if(d.trtab){trTab=d.trtab;trTry=null;trSnd("tap")}
  else if(d.trcancel!==undefined){trTry=null;trSnd("tap")}
  else if(d.trm){const [k,id]=d.trm.split("|"),it=trItem(k,id);if(!it)return;
    if(trHas(k,id)){trEquip(k,id);trTry=null;trSnd("pop")}else{trTry={t:"m",k,id};trSnd("tap")}}
  else if(d.trbuy!==undefined){if(!trTry||trTry.t!=="m")return;const {k,id}=trTry,it=trItem(k,id),m=meB();if(!it||it.cp)return;
    if(it.b){if(bellsN()<it.b)return;addBells(-it.b)}else if(it.p&&!TR.spend(it.p))return;
    m.own[k+":"+id]=1;mePut(m);trEquip(k,id);trTry=null;trSnd("buy");toast(`${it.name} : à toi !`)}
  else if(d.trc!==undefined){const [ck,c]=d.trc.split("|"),m=meB();if(c)m[ck]=c;else delete m[ck];mePut(m);trSnd("pop")}
  else if(d.trunlock){const sh=ME_SHAPE.find(x=>x.k===d.trunlock),m=meB();if(!sh||m.own["s:"+sh.k]||!TR.spend(sh.p))return;m.own["s:"+sh.k]=1;mePut(m);trSnd("buy");toast(`${sh.name} : à toi de régler !`)}
  else if(d.trs0){const m=meB();delete m[d.trs0];mePut(m);trSnd("pop")}
  else if(d.trpc){const id=d.trpc;if(st.pc[id]){if(st.pw[id])delete st.pw[id];else{pcWear(st,id);st.on=""}skinPut(st);trTry=null;trSnd("pop")}else{trTry={t:"p",id};trSnd("tap")}}
  else if(d.trpbuy!==undefined){if(!trTry||trTry.t!=="p")return;const p=pieceOf(trTry.id);if(p.ev||bellsN()<p.p)return;addBells(-p.p);st.pc[p.id]=1;pcWear(st,p.id);st.on="";skinPut(st);trTry=null;trSnd("buy");toast(`${p.name} : à toi !`)}
  else if(d.trsk){const id=d.trsk;if(st.own[id]){st.on=st.on===id?"":id;skinPut(st);trTry=null;trSnd("pop")}else{trTry={t:"s",id};trSnd("tap")}}
  else if(d.trsbuy!==undefined){if(!trTry||trTry.t!=="s")return;const k=skinOf(trTry.id),px=SKIN_PX[k.rar];if(!skinSale(k)||bellsN()<px)return;addBells(-px);st.own[k.id]=1;st.on=k.id;skinPut(st);trTry=null;trSnd("buy");toast(`${skinName(k)} : à toi ! Tu le portes.`)}
  else if(d.trbd){const id=d.trbd;if(st.bo[id]){st.bw=st.bw===id?"":id;skinPut(st);trTry=null;trSnd("pop")}else{trTry={t:"b",id};trSnd("tap")}}
  else if(d.trbdbuy!==undefined){if(!trTry||trTry.t!=="b")return;const t=BUDDY_TEN.find(x=>x.id===trTry.id);if(bellsN()<t.p)return;addBells(-t.p);st.bo[t.id]=1;st.bw=t.id;skinPut(st);trTry=null;trSnd("buy");toast(`${t.name} : ${TR.buddyFox().name} la porte !`)}
  else if(d.trskoff!==undefined){st.on="";skinPut(st);trSnd("pop")}
  else return;
  TR.refresh()});
// les curseurs de forme : l'aperçu suit le doigt, on enregistre en le lâchant
document.addEventListener("input",e=>{const k=e.target.dataset&&e.target.dataset.trsl;if(!k)return;const b=document.querySelector(".trbig");
  if(b)b.innerHTML=foxArt({...FOX.roussette,...meLook(FOX.roussette,{[k]:+e.target.value})},{pose:"happy",plain:1})});
document.addEventListener("change",e=>{const k=e.target.dataset&&e.target.dataset.trsl;if(!k)return;const m=meB();m[k]=+e.target.value;mePut(m);const st=skinSt();if(st.on){st.on="";skinPut(st)}TR.refresh()});
