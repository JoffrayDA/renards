/* Café Frimousse : effets, événements (touchers) et boucle de jeu. Chargé en dernier. */
// 11/11/2026 : l'Apprenti serveur (le compagnon) est offert dans tous les mondes ; ceux qui l'avaient acheté sont remboursés
if(!S.srvFree){let back=0;for(const [o,c] of [[S.own,320],[S.it&&S.it.own,220],[S.pa&&S.pa.own,220],[S.ky&&S.ky.own,220]])if(o&&o.serveur){back+=c;delete o.serveur}S.coins+=back;S.srvFree=1;save()}
// quêtes tirées ici : tous les quartiers sont chargés, la taille des quêtes suit le plus avancé
fillQuests();save();
/* ---------- effets ---------- */
let toastT;
function toast(m){const t=$("toast");t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,2600)}
function shake(el){if(!el)return;el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake")}
function rel(el){const r=$("scene").getBoundingClientRect(),b=el.getBoundingClientRect();return[b.left+b.width/2-r.left,b.top+b.height*.25-r.top]}
function floatAt(el,t,gold){if(!el)return;const [x,y]=rel(el),s=document.createElement("span");s.className="float"+(gold?" gold":"");s.textContent=t;s.style.left=x+"px";s.style.top=y+"px";$("scene").appendChild(s);setTimeout(()=>s.remove(),1200)}
// le compagnon livre un article : on le voit quitter le plateau, passer par lui et arriver au client
// (la copine de Joffray voyait des pâtisseries disparaître sans comprendre pourquoi)
function flyPastry(k,to,i=1,ti){const from=document.querySelector(ti!=null?`[data-tray="${ti}"]`:`[data-pa="${k}"] .ki`),by=document.querySelector("#helper .buddy");if(!from||!to)return;
  const mid=e=>{const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]},a=mid(from),b=by?mid(by):a,d=mid(to);
  const at=([x,y],sc=1)=>({transform:`translate(${x}px,${y}px) translate(-50%,-50%) scale(${sc})`});
  const s=document.createElement("div");s.className="fly";s.innerHTML=icon(k);document.body.appendChild(s);
  s.animate([at(a),at([(a[0]+b[0])/2,Math.min(a[1],b[1])-40],1.15),at(b),at([(b[0]+d[0])/2,Math.min(b[1],d[1])-50],1.15),at(d,.55)],
    {duration:760,delay:(i-1)*140,easing:"ease-in-out",fill:"backwards"}).onfinish=()=>s.remove()}
// les trois premières fois, une bulle dit qui sert les pâtisseries
function buddyTip(){if((S.buddyTip||0)>=3)return;S.buddyTip=(S.buddyTip||0)+1;save();
  hint(`<b>${FOX[buddy()].name}</b> apporte aux clients ce que tu poses sur le plateau.`)}
function burst(el){const [x,y]=rel(el);for(let i=0;i<3;i++){const s=document.createElement("span");s.className="heart";s.textContent="♥";s.style.left=(x+(i-1)*14)+"px";s.style.top=y+"px";s.style.setProperty("--dx",((i-1)*16)+"px");s.style.animationDelay=(i*.1)+"s";$("scene").appendChild(s);setTimeout(()=>s.remove(),1500)}}

/* ---------- événements ---------- */
// Sur iPhone, le clic n'arrive qu'au relâcher et se perd si la tuile a été redessinée pendant l'appui :
// en jeu, on agit dès que le doigt touche l'écran (le clic clavier, detail 0, marche toujours).
function onTap(el,fn){el.addEventListener("pointerdown",e=>{if(e.button)return;fn(e)});el.addEventListener("click",e=>{if(e.detail===0)fn(e)})}
onTap($("custs"),e=>{const b=e.target.closest("[data-cust]");if(!b||!G||!G.run)return;let c=G.cust.find(x=>x.id==b.dataset.cust);
  // un sumo de défi a deux bulles : toucher son corps sert celle des deux qui peut l'être
  if(c&&c.pair){const can=x=>x&&x.state==="wait"&&x.order.some(o=>!o.done&&G.tray.includes(itemKey(o))),p=G.cust.find(x=>x.id===c.pair);if(!can(c)&&can(p))c=p}
  if(c)deliver(c,b)});
onTap($("kitchen"),e=>{const b=e.target.closest("button");if(!b||!G||!G.run)return;
  if(b.dataset.gel){scoop(b.dataset.gel,b);return}
  if(b.dataset.cone!==undefined){if(G.cone){G.cone="";dirty=true}else hint(WD().coneHint);return}
  if(b.dataset.gel2){scoop2(b.dataset.gel2);return}
  if(b.dataset.cone2!==undefined){if(G.cone2){G.cone2="";dirty=true}else hint(WD().gel2.coneHint);return}
  if(b.dataset.st)tapStation(b.dataset.st,b);else if(b.dataset.bake)bake(b.dataset.bake);
  else if(b.dataset.oven!==undefined){const o=G.ovens[+b.dataset.oven||0];if(o.state==="ready")unload(+b.dataset.oven||0);else if(o.state==="idle")hint("Touche une <b>pâtisserie</b> pour lancer une fournée.")}
  else if(b.dataset.pa){const k=b.dataset.pa,o=ovenFor(k);if(G.vit[k])fromVit(k,b);else if(o.state==="idle")bake(k);else{shake(b);const n=G.ovens.length>1?` ${ovenOf(k)+1}`:"";hint(o.state==="ready"?`<b>Touche le four${n}</b> pour sortir la fournée d'abord.`:`Le four${n} est occupé : attends la fin de la cuisson.`)}}});
onTap($("tray"),e=>{const p=e.target.closest("[data-opt]");if(p&&G&&G.run){applyOpt(p.dataset.opt,p);return}
  const b=e.target.closest("[data-tray]");if(!b||!G||!G.run)return;const i=+b.dataset.tray,now=performance.now();
  if(G.pick&&G.pick.until>now){const o=G.pick.o;G.pick=null;if(optFits(o).includes(i))applyOpt(o,b,i);dirty=true;return}
  if(G.arm&&G.arm.i===i&&G.arm.until>now){G.tray.splice(i,1);G.arm=null;bip("toss")}
  else{G.arm={i,until:now+1800};setTimeout(()=>{dirty=true},1850);hint("Touche encore l'article pour le <b>jeter</b>.")}
  dirty=true});
$("back").onclick=()=>{if(G&&G.run)pauseMenu();else openMap()};
$("open-menu").onclick=openMap;
// ouvre la boutique sur le coin de l'amélioration conseillée, qui clignote
function upGo(id){shopTab="equip";upSide=upSideOf(id);upFocus=id;shop()}
function onAct(a){
  if(a==="shop")shop();else if(a==="carnet")carnet();else if(a==="hw")hwSheet();else if(a==="noel")openNoelWorld();else if(a==="refuge")goRefuge();else if(a==="noelmap")openNoelMap();else if(a==="noelcarnet")noelCarnet();else if(a==="noelshop")noelShop();else if(a==="noelintro"){closeSheet();noelIntro(openNoelMap)}else if(a==="costumes")costumesSheet();else if(a==="hwintro"){closeSheet();hwIntro(hwSheet)}else if(a==="quests")questsSheet();
  else if(a==="map")openMap();else if(a==="worlds")openWorlds();
  else if(a==="rename")renameSheet();else if(a==="italie")goWorld("italie");else if(a==="paris")goWorld("paris");else if(a==="kyoto")goWorld("kyoto");else if(a==="yuzu")kyCarnet();else if(a==="yuzuintro")yuzuIntro();else if(a==="kyparade"){closeSheet();kyParade(kyCarnet)}else if(a==="kyreset")openSheet(`<h2>Recommencer Kyoto ?</h2><p class="sub">Tu repars du jour 1 du quartier : journées, étoiles, recettes, équipement du Shokudō et scènes. Tes pièces, tes clochettes et les autres mondes ne bougent pas.</p><div class="col"><button class="btn big wide" data-act="kyreset2" type="button">Oui, recommencer</button><button class="btn ghost wide" data-act="yuzu" type="button">Non, garder ma partie</button></div>`);else if(a==="kyreset2")kyReset();else if(a==="anatole")paCarnet();else if(a==="anatoleintro")anatoleIntro();else if(a==="finale")paFinaleSheet();else if(a==="monde1")goWorld("");else if(a==="lorenzo")itCarnet();else if(a==="lorenzointro")lorenzoIntro();else if(a==="nonno")nonnoSheet();
  else if(a==="resume"){closeSheet();G.paused=0}
  else if(a==="tuto"){closeSheet();startTuto()}
  // recommencer (09/11/2026, Joffray : « un bouton recommencer ») : la même journée (ou nuit, ou leçon) depuis le début
  else if(a==="restart"){closeSheet();const g=G;if(g.tuto){tuEnd(false);G=null;startTuto();return}
    G=null;if(g.rush){newRush();dirty=true;return}if(g.noel)newNoel(g.noel);else if(g.night)newNight(g.night);else newDay(g.day);dirty=true}
  else if(a==="quit"){closeSheet();tuEnd(false);G=null;$("closed").hidden=false;$("hint").textContent="";dirty=true;save();openMap()}
}
$("map").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.rush!==undefined){rushSheet();return}
  if(b.dataset.itday)itDaySheet(+b.dataset.itday);else if(b.dataset.itguest!==undefined)itGuestSheet();
  else if(b.dataset.day)daySheet(+b.dataset.day);else if(b.dataset.gate)gateSheet(+b.dataset.gate);else if(b.dataset.guest)guestSheet(+b.dataset.guest);else if(b.dataset.act)onAct(b.dataset.act);
});
$("mscroll").addEventListener("scroll",mapLabel,{passive:true});
$("sheet").addEventListener("click",e=>{
  if(e.target.id==="sheet"&&!$("sheet").dataset.lock){closeUser();return}
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.close!==undefined){closeUser();return}
  if(b.dataset.tab){shopTab=b.dataset.tab;styleTry={};skinTry=null;shop();return}
  if(b.dataset.uside){upSide=b.dataset.uside;shop();return}
  if(b.dataset.nside){nupSide=b.dataset.nside;noelShop();return}
  if(b.dataset.push){S.pushAsk=1;save();const box=b.closest(".pask");
    if(b.dataset.push==="no"){if(box)box.remove();return}
    pushEnable(cafePlan()).then(ok=>{toast(ok?"C'est noté : Petit Pois te préviendra.":"Les notifications sont bloquées. Tu peux les autoriser dans les réglages du téléphone.");if(box)box.remove()}).catch(()=>{toast("Impossible pour l'instant. Réessaie plus tard.");if(box)box.remove()});return}
  if(b.dataset.upgo){upGo(b.dataset.upgo);return}
  if(b.dataset.hwshop!==undefined){shopTab="hw";shop();return}
  if(b.dataset.noelnight){noelNightSheet(+b.dataset.noelnight);return}
  if(b.dataset.nnplay){closeSheet();newNoel(+b.dataset.nnplay);return}
  if(b.dataset.night){nightSheet(+b.dataset.night);return}
  if(b.dataset.nplay){closeSheet();newNight(+b.dataset.nplay);return}
  if(b.dataset.nbuy){noelBuy(b.dataset.nbuy);return}
  if(b.dataset.buy){const id=b.dataset.buy,u=ALLUP.find(x=>x.id===id),n=lv(id),nx=u.lv[n];if(!nx||S.coins<upPrice(nx)||upLocked(nx))return;S.coins-=upPrice(nx);OWN()[id]=n+1;fillQuests();save();renderDecor();renderHud();renderKitchen();bip("buy");toast(n?`${u.name} : niveau ${n+1} !`:`${u.name} : acheté !`);shop.y=$("sheet-in").scrollTop;if(id==="serveur"){serveurTalk();return}shop();return} // le compagnon explique ce qu'il fait (tuto.js)
  // onglet Skins (menus.js, js/skins.js)
  if(b.dataset.sktry||b.dataset.pctry||b.dataset.bdtry){skinTry=b.dataset.sktry?{t:"s",id:b.dataset.sktry}:b.dataset.pctry?{t:"p",id:b.dataset.pctry}:{t:"b",id:b.dataset.bdtry};bip("tap");shop.y=$("sheet-in").scrollTop;shop();return}
  if(b.dataset.bdbuy||b.dataset.bdwear||b.dataset.skbuy||b.dataset.pcbuy||b.dataset.skon||b.dataset.skoff!==undefined||b.dataset.pcwear||b.dataset.skme!==undefined){const st=skinSt();
    if(b.dataset.bdbuy){const t=BUDDY_TEN.find(x=>x.id===b.dataset.bdbuy);if(bellsN()<t.p)return;addBells(-t.p);st.bo[t.id]=1;st.bw=t.id;bip("buy");toast(`${t.name} : ${FOX[buddy()].name} la porte !`)}
    else if(b.dataset.bdwear){const id=b.dataset.bdwear;st.bw=st.bw===id?"":id;bip("pop")}
    else if(b.dataset.skbuy){const k=skinOf(b.dataset.skbuy),px=SKIN_PX[k.rar];if(!skinSale(k)||bellsN()<px)return;addBells(-px);st.own[k.id]=1;st.on=k.id;bip("buy");toast(`${skinName(k)} : à toi ! Tu le portes.`)}
    else if(b.dataset.pcbuy){const p=pieceOf(b.dataset.pcbuy);if(p.ev||bellsN()<p.p)return;addBells(-p.p);st.pc[p.id]=1;pcWear(st,p.id);st.on="";bip("buy");toast(`${p.name} : à toi !`)}
    else if(b.dataset.skon){st.on=b.dataset.skon;bip("pop")}
    else if(b.dataset.pcwear){const id=b.dataset.pcwear;if(st.pw[id])delete st.pw[id];else{pcWear(st,id);st.on=""}bip("pop")}
    else{st.on="";if(b.dataset.skme!==undefined)skinTry=null;bip("pop")}
    skinPut(st);renderHud();renderDecor();if(MAPL&&!$("map").hidden)renderMap();shop.y=$("sheet-in").scrollTop;shop();return}
  // thèmes de café (data.js) : essayer, acheter en clochettes, choisir
  if(b.dataset.thtry){const id=b.dataset.thtry;bip("tap");S.style=S.style||{};
    if(S.own["th-"+id]){S.style.theme=S.style.theme===id?"":id;styleTry={};save();renderDecor()}else styleTry={theme:id};
    shop.y=$("sheet-in").scrollTop;shop();return}
  if(b.dataset.thbuy){const t=themeOf(b.dataset.thbuy);if(bellsN()<t.b)return;addBells(-t.b);S.own["th-"+t.id]=1;S.style=S.style||{};S.style.theme=t.id;styleTry={};save();renderDecor();renderHud();bip("buy");toast(`${t.name} : ton café est tout neuf !`);shop.y=$("sheet-in").scrollTop;shop();return}
  if(b.dataset.stry){const [k,id]=b.dataset.stry.split(":"),it=STYLE[k].items.find(x=>x.id===id);bip("tap");delete styleTry.theme;
    if((!it.c&&!it.cb&&!it.album)||S.own[`st-${k}-${id}`]){delete styleTry[k];S.style=S.style||{};S.style[k]=id;S.style.theme="";save();renderDecor()}else styleTry[k]=id;
    shop.y=$("sheet-in").scrollTop;shop();return}
  if(b.dataset.sbuy||b.dataset.style){const [k,id]=(b.dataset.sbuy||b.dataset.style).split(":"),it=STYLE[k].items.find(x=>x.id===id),key=`st-${k}-${id}`;
    if(b.dataset.sbuy){if(it.cb){if(S.candy<it.cb)return;S.candy-=it.cb}else{if(S.coins<it.c)return;S.coins-=it.c}S.own[key]=1;delete styleTry[k];toast(`${it.name} : acheté !`)}
    S.style=S.style||{};S.style[k]=id;save();if(k==="acc"){const m=meB();m.a=id;if(id)m.own["a:"+id]=1;mePut(m)} // la page « C'est toi » suit (js/moi.js)
    renderDecor();renderHud();if(MAPL&&!$("map").hidden)renderMap();shop.y=$("sheet-in").scrollTop;shop();return}
  if(b.dataset.rushplay!==undefined){closeSheet();newRush();return}
  if(b.dataset.rushall!==undefined){rushAll();return}
  if(b.dataset.rushback!==undefined){rushSheet();return}
  if(b.dataset.itplay){closeSheet();newDay(+b.dataset.itplay);return}
  if(b.dataset.itday){itDaySheet(+b.dataset.itday);return}
  if(b.dataset.play){closeSheet();newDay(+b.dataset.play);return}
  if(b.dataset.day){daySheet(+b.dataset.day);return}
  if(b.dataset.act)onAct(b.dataset.act);
});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&G&&G.run&&!G.paused)pauseMenu();if(document.hidden)pushSync(cafePlan())});
pushSync(cafePlan());

/* ---------- le bouton retour du téléphone (09/11/2026, Joffray : « je reviens sur l'accueil, je veux revenir sur la map ») ----------
   Tant qu'une fiche, une journée ou une carte est ouverte, on garde une entrée d'historique en réserve : le retour la consomme
   et recule d'un cran (fermer la fiche, mettre en pause, revenir à l'écran des mondes) au lieu de quitter le jeu. */
let backGuard=false;
const backDeep=()=>!$("sheet").hidden||!!(G&&G.run)||!$("map").hidden||!!($("nmap")&&!$("nmap").hidden);
function armBack(){if(!backGuard&&backDeep()){try{history.pushState({kc:1},"")}catch(e){return}backGuard=true}}
addEventListener("popstate",()=>{if(!backGuard)return;backGuard=false;
  // le jeu vient d'être refermé par le bouton maison de l'accueil : on laisse l'accueil reculer aussi
  try{if(window.frameElement&&window.frameElement.hidden){history.back();return}}catch(e){}
  if(!$("sheet").hidden){if(!$("sheet").dataset.lock)closeUser();else if(G&&G.run&&G.paused&&!G.tuto){closeSheet();G.paused=0}} // en pause, le retour reprend la partie
  else if(G&&G.run){if(!G.paused)pauseMenu()}
  else if(!$("map").hidden||($("nmap")&&!$("nmap").hidden))openWorlds();
  setTimeout(armBack,50)});
/* ---------- boucle ---------- */
function loop(ts){
  const dt=Math.min(.1,(ts-(last||ts))/1000);last=ts;
  if(G&&G.run&&!G.paused)update(dt);
  if(G&&G.tuto)tuTick(); // la leçon de Petit Pois (tuto.js)
  if(dirty)render();else if(G&&G.run)updateBars();
  if(!backGuard)armBack();
  requestAnimationFrame(loop);
}
$("ic-c").innerHTML=coinSVG;$("ic-c2").innerHTML=coinSVG;$("ic-b").innerHTML=bellSVG;
if(HW)$("hwbtn").hidden=false;
if(xmasDay())$("noelbtn").hidden=false; // les nuits de Noël (noelnuits.js)
SEA=seaNow();renderDecor();render();requestAnimationFrame(loop);
if(S.named){openWorlds();if(frWant())frIntro()}else openMap(); // le choix du monde (mondes.js) ; une partie neuve va droit à la carte (bienvenue, leçon)
document.body.classList.remove("booting");
