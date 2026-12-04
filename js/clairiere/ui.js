/* La Clairière : interface (compteurs, bulles, dialogues, gamelle, carnet, photos). */
function acornSVG(){return `<svg viewBox="0 0 24 24" aria-hidden="true"><g filter="url(#wobble)" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"><path d="M5 10 Q5 21 12 22 Q19 21 19 10Z" fill="#d9a06a"/><path d="M3.5 10.5 Q12 2 20.5 10.5 Q12 13 3.5 10.5Z" fill="#a9785a"/><path d="M12 6 q1 -3 3 -4" fill="none"/></g></svg>`}
const HEART=`<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 20 C4 14 1.5 10 1.5 6.5 A5 5 0 0 1 12 4.5 A5 5 0 0 1 22.5 6.5 C22.5 10 20 14 12 20Z" fill="#f48aa6" stroke="#5b4250" stroke-width="2.2" stroke-linejoin="round"/><path d="M5.5 7 q.5 -2 2.5 -2.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>`;
// câlin : le renard frotte sa tête comme un chat, des petits cœurs s'envolent ; de temps en temps, il fait une figure
// (Joffray : « une roulade de temps en temps, impressionne-moi ») : roulade, salto, toupie, boing, zoomies, chacune avec ses effets.
// Jamais dans un objet (la balançoire ferait la roulade avec lui) ni en marchant ; une figure à chaque niveau d'amitié gagné.
const TRICKS={roll:{ms:1000,fx:"dust",notes:[67,71,74]},salto:{ms:1100,fx:"stars",notes:[72,76,79,84]},toupie:{ms:1100,fx:"swirl",notes:[76,74,72,74,76]},
  boing:{ms:1100,fx:"rings",notes:[60,67,72]},zoom:{ms:1200,fx:"dust",notes:[79,77,79,77,84]}};
function hugFx(f,o={}){const can=!f.walk&&!f.inside&&!objOf(f.spot),ks=Object.keys(TRICKS);
  const k=o.trick&&TRICKS[o.trick]?o.trick:can&&(o.big||Math.random()<(o.p??.5))?(o.big?"salto":ks[Math.floor(Math.random()*ks.length)]):"rub",T=TRICKS[k];
  f.badge.querySelector(".want")?.remove();f.el.classList.remove("hug");f.el.dataset.trick=k;void f.el.offsetWidth;f.el.classList.add("hug");
  clearTimeout(f.hugT);f.hugT=setTimeout(()=>f.el.classList.remove("hug"),T?T.ms+100:1700);
  if(o.hearts!==false)for(let i=0;i<5;i++){const h=document.createElement("i");h.className="lovep";h.innerHTML=HEART;
    h.style.cssText=pc(f.x+(i-2)*8,f.y-38)+`;animation-delay:${(i*.16+(T?.35:0)).toFixed(2)}s;--dx:${(i-2)*14}px`;$("scene").appendChild(h);setTimeout(()=>h.remove(),2800)}
  if(!T){if(o.hearts!==false)bip("purr");return}
  T.notes.forEach((n,i)=>setTimeout(()=>{try{MUSIC.note(n)}catch(e){}},i*110));
  // les effets autour du renard : poussière, étoiles, tourbillon, ondes
  const N=T.fx==="stars"?(o.big?14:9):T.fx==="rings"?3:7;
  for(let i=0;i<N;i++){const p=document.createElement("i"),a=i/N*6.28+Math.random()*.4,d=T.fx==="stars"?34+Math.random()*26:18+Math.random()*16;
    p.className="tfx "+T.fx;p.style.cssText=pc(f.x,f.y-(T.fx==="dust"||T.fx==="rings"?2:26))+`;--dx:${(Math.cos(a)*d).toFixed(0)}px;--dy:${(Math.sin(a)*d*(T.fx==="dust"?.35:1)-(T.fx==="dust"?6:0)).toFixed(0)}px;animation-delay:${(T.fx==="rings"?i*.28:k==="salto"?.45+Math.random()*.2:Math.random()*.25).toFixed(2)}s`;
    if(T.fx==="stars")p.innerHTML=`<svg viewBox="-10 -10 20 20" aria-hidden="true"><path d="M0 -9 L2.4 -2.6 L9 -2.4 L3.8 1.8 L5.6 8.4 L0 4.6 L-5.6 8.4 L-3.8 1.8 L-9 -2.4 L-2.4 -2.6Z" fill="${["#ffe08a","#f6a5b4","#9ec3ef","#c9a8ec"][i%4]}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
    $("scene").appendChild(p);setTimeout(()=>p.remove(),2200)}}
const heartsHTML=h=>{const l=lvOf(h);return `<span class="hs5" aria-label="Amitié ${l} sur 5">${"♥".repeat(l)}<i>${"♥".repeat(5-l)}</i></span>`};
function renderHud(){$("glands").textContent=R.glands;$("fishc").hidden=!R.fish;$("fishn").textContent=R.fish;drawBowl();drawDrops()}
const fishSVG=()=>`<svg viewBox="-24 -16 48 32" aria-hidden="true"><g filter="url(#wobble)">${ITEM.fish}</g></svg>`;

/* ---------- la mare : pêche quand on veut ---------- */
const pondEl=document.createElement("button");pondEl.className="pondbtn";pondEl.type="button";pondEl.setAttribute("aria-label","Pêcher dans la mare");
pondEl.style.cssText=pc(96,424)+";z-index:300";
const canFish=()=>STORIES.gaston&&storyDone("gaston");
pondEl.onpointerdown=e=>{e.stopPropagation();if(storyTap("@pond"))return;if(gameOn||!$("talk").hidden||!$("sheet").hidden)return;
  if(!canFish()){toast("La mare est calme. Il faudrait une canne à pêche…");return}
  playGame({k:"fish",free:1,need:NEED_FISH,have:()=>R.fish,onFish:()=>{R.fish++;save();renderHud();
    return R.fish>=NEED_FISH?`Un poisson ! Tu en as ${R.fish} : de quoi remplir la gamelle.`:`Un poisson ! ${R.fish} sur ${NEED_FISH} pour la gamelle.`}},()=>{})};
let toastT;function toast(t){const el=$("toast");el.textContent=t;el.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>el.hidden=true,2600)}

/* ---------- gamelle dans la scène ---------- */
const bowlEl=document.createElement("button");bowlEl.className="bowl";bowlEl.type="button";bowlEl.setAttribute("aria-label","La gamelle");
bowlEl.onpointerdown=e=>{e.stopPropagation();bowlSheet()};
// zone de toucher posée au-dessus des renards (15/11/2026, Joffray : « des fois ça marche pas ») : un renard qui passe
// devant la gamelle, ou le sauvage qui y mange, prenait le toucher pour un câlin
const bowlHit=document.createElement("button");bowlHit.className="bowl bowlhit";bowlHit.type="button";bowlHit.setAttribute("aria-label","La gamelle");
bowlHit.onpointerdown=bowlEl.onpointerdown;
// tant qu'un sauvage est venu manger, la gamelle montre encore ce qu'il est venu chercher
function drawBowl(){const v=foxes.find(f=>f.wild&&f.food);
  // une jauge sous la gamelle dit ce qu'il reste (05/11/2026, Joffray : il fallait ouvrir la feuille pour le savoir)
  const B=R.bowl&&BOWLS[R.bowl.type],fr=B?Math.max(0,Math.min(1,(R.bowl.until-Date.now())/(B.hours*36e5))):0;
  bowlEl.style.cssText=pc(240,268)+";z-index:269";bowlHit.style.cssText=pc(240,268)+";z-index:899";bowlEl.innerHTML=bowlSVG(v?v.food:R.bowl&&R.bowl.type,B?Math.max(1,Math.ceil(fr*3)):3)+(B&&!v?`<i class="bgauge"><b style="width:${(fr*100).toFixed(0)}%;background:${B.col}"></b></i>`:"");
  bowlEl.classList.toggle("want",!R.bowl&&!v&&typeof wildLeft==="function"&&wildLeft().length>0&&!nextId())}
setInterval(()=>{if(!document.hidden)drawBowl()},6e4);

/* ---------- glands dans l'herbe ---------- */
// les glands rapportés par les renards (R.pend) traînent dans l'herbe : 6 tas au plus, on les touche pour les ramasser
const DROPS=[[122,352],[284,296],[48,336],[236,424],[340,452],[148,470]],dropEls=[];
// chaque tas garde son nombre de glands (R.drops) : toucher un tas le vide, lui et pas un autre (29/10/2026 : avant, c'était
// toujours le dernier tas qui disparaissait, et aucun quand il restait beaucoup de glands). Les nouveaux vont d'abord aux places vides.
function syncDrops(){const d=R.drops=(R.drops||[]).slice(0,DROPS.length);
  let have=0;for(let i=0;i<DROPS.length;i++)have+=d[i]=d[i]||0;
  let extra=(R.pend||0)-have;if(extra<0){d.fill(0);extra=R.pend||0}
  while(extra-->0){let i=d.indexOf(0);if(i<0)i=d.indexOf(Math.min(...d));d[i]++}}
function drawDrops(){syncDrops();
  DROPS.forEach(([x,y],i)=>{let el=dropEls[i];
    if(!el){el=dropEls[i]=document.createElement("button");el.className="drop";el.type="button";el.setAttribute("aria-label","Des glands");el.innerHTML=acornSVG();
      el.style.cssText=pc(x,y)+`;z-index:${900+y}`; // toujours devant les renards (Joffray : des glands cachés sous un renard)
      el.onpointerdown=e=>{e.stopPropagation();pickDrop(i)};$("actors").appendChild(el)}
    el.hidden=!R.drops[i]})}
function pickDrop(i){syncDrops();const v=R.drops[i];if(!v)return;setTimeout(()=>ppTip("glands"),400);
  R.drops[i]=0;R.pend-=v;R.glands+=v;bip("acorn");save();$("glands").textContent=R.glands;drawDrops();
  const [x,y]=DROPS[i],p=document.createElement("div");p.className="plus";p.textContent=`+${v}`;p.style.cssText=pc(x,y-14);$("scene").appendChild(p);setTimeout(()=>p.remove(),900)}

/* ---------- bulles ---------- */
let bubT;
function bubble(f,txt){const b=document.querySelector(".bubble")||document.createElement("div");b.className="bubble";
  b.innerHTML=`${nameOf(f.id)}<small>${txt}</small>`;b.style.cssText=pc(f.x,f.y-58);$("scene").appendChild(b);
  // la bulle reste entière dans l'image, même pour un renard tout au bord (Luciole sous les lanternes de gauche)
  const sw=$("scene").clientWidth,hw=b.offsetWidth/2+6;b.style.left=Math.max(hw,Math.min(sw-hw,f.x/W*sw))+"px";clearTimeout(bubT);bubT=setTimeout(()=>b.remove(),2600)}
function tapFox(f){
  if(shooting){shootFox(f);return} // l'appareil photo est sorti (photo.js)
  setTimeout(()=>meJoin(f)); // Roussette vient le voir (roussette.js), après le câlin qui fixe son attente
  if(!f.wild&&storyTap(f.id))return;
  if(f.wild){const tr=wildTrust(f.id);bubble(f,f.rest?"se prélasse : il se sent chez lui !":tr===0?"se méfie… il recule d'un pas.":tr===1?(known(f.id)?"mange en te surveillant du coin de l'œil.":"un inconnu… il mange en te surveillant."):"n'a plus peur de toi !");return}
  if(snowballTap(f))return; // Boule-de-Neige propose sa bataille (noel.js)
  if(envieTap(f))return; // une petite envie (envies.js)
  const what=f.walk?"trottine":f.inside?"est à l'intérieur":`${TOYTXT[f.toy]||ACT[f.pose]} ${PLACE[f.spot.id]||"dans l'herbe"}`;
  const r=pet(f.id);
  if(r){f.pose="happy";f.until=Date.now()+3000;if(!f.walk)draw(f);hugFx(f,{big:r===2,p:.7});renderHud();bubble(f,r===2?`ronronne : niveau ${lvOf(R.res[f.id].h)}, ${LV_N[lvOf(R.res[f.id].h)]} !`:"adore les câlins (+1 cœur, +1 gland)")}
  else{bubble(f,what);if(Math.random()<.3)hugFx(f,{p:1,hearts:false})} // déjà câliné aujourd'hui : une figure de temps en temps
}

/* ---------- boîte de dialogue ---------- */
// comme les quartiers du Café (16/11/2026, Joffray : « DA commune ») : grand portrait au-dessus d'un panneau, au milieu de l'écran ;
// le premier qui parle à gauche, les autres à droite ; on touche pour passer à la réplique suivante ; "me", c'est Roussette (le joueur).
// Un dialogue qui arrive tout seul (accueil, arrivée, explication) ne montre d'abord que la tête de celui qui parle, dans un carré de
// bois miel sous l'heure, avec un « ! » (peek) : on la touche et la bulle s'ouvre. Juste après un toucher, la bulle s'ouvre directement.
let talkQ=[],talkDone=null,tapAt=0,talkFirst=null,talkLast=null;
document.addEventListener("pointerdown",()=>{tapAt=Date.now()},true);
const talkWho=id=>id==="me"?{...FOX.roussette,name:ME()}:{...FOX[id],name:nameOf(id)}; // un inconnu ne dit pas son nom
// le carré de bois miel (choix de Joffray parmi les cadres de tools/dialogues.html) : quatre planches en onglet, veines, nœud, clous
const woodFrame=(()=>{const W={b:"#e9b46c",g:"#c98a45",d:"#a86a32",l:"#f8d9a2",k:"#9a5f2c"},o=7,i=22,I=100-i,O=100-o,h=(i-o)/2,wv=v=>Math.sin(v*1.7)*2;
  const hg=(y0,y1)=>{let s="";for(let y=y0+2;y<y1;y+=4.2){const a=wv(y);s+=`<path d="M${o} ${y} C${o+26} ${y+a} ${o+52} ${y-a} ${O} ${y+.5}" fill="none" stroke="${W.g}" stroke-width="1.3" stroke-linecap="round"/>`}return s};
  const vg=(x0,x1)=>{let s="";for(let x=x0+2;x<x1;x+=4.2){const a=wv(x);s+=`<path d="M${x} ${o} C${x+a} ${o+30} ${x-a} ${o+56} ${x+.5} ${O}" fill="none" stroke="${W.g}" stroke-width="1.3" stroke-linecap="round"/>`}return s};
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="tfT"><path d="M${o} ${o} H${O} L${I} ${i} H${i}Z"/></clipPath><clipPath id="tfB"><path d="M${o} ${O} H${O} L${I} ${I} H${i}Z"/></clipPath>
    <clipPath id="tfL"><path d="M${o} ${o} L${i} ${i} V${I} L${o} ${O}Z"/></clipPath><clipPath id="tfR"><path d="M${O} ${o} L${I} ${i} V${I} L${O} ${O}Z"/></clipPath></defs>
    <rect x="${o}" y="${o+3}" width="${O-o}" height="${O-o}" rx="9" fill="${INK}"/><rect x="${o}" y="${o}" width="${O-o}" height="${O-o}" rx="9" fill="${W.b}"/>
    <g clip-path="url(#tfT)">${hg(o,i)}<path d="M${o+6} ${o+3} H${O-6}" stroke="${W.l}" stroke-width="2" stroke-linecap="round"/></g><g clip-path="url(#tfB)">${hg(I,O)}</g>
    <g clip-path="url(#tfL)">${vg(o,i)}<path d="M${o+3} ${o+8} V${O-8}" stroke="${W.l}" stroke-width="2" stroke-linecap="round"/></g><g clip-path="url(#tfR)">${vg(I,O)}</g>
    <ellipse cx="${O-h}" cy="62" rx="3" ry="4.6" fill="${W.d}" stroke="${W.k}" stroke-width="1"/><ellipse cx="${O-h}" cy="62" rx="1.2" ry="2" fill="${W.k}"/>
    ${[[o,o,i,i],[O,o,I,i],[o,O,i,I],[O,O,I,I]].map(([a,b,c,d])=>`<path d="M${a} ${b} L${c} ${d}" stroke="${W.k}" stroke-width="1.6"/>`).join("")}
    ${[[o+h,o+h],[O-h,o+h],[o+h,O-h],[O-h,O-h]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#d8d2cc" stroke="${INK}" stroke-width="1.2"/><circle cx="${x-.8}" cy="${y-.8}" r=".8" fill="#fff"/>`).join("")}
    <rect x="${o}" y="${o}" width="${O-o}" height="${O-o}" rx="9" fill="none" stroke="${INK}" stroke-width="3.2"/><rect x="${i}" y="${i}" width="${I-i}" height="${I-i}" rx="4" fill="none" stroke="${INK}" stroke-width="2.6"/></svg>`})();
function talk(lines,done,peek){talkQ=lines.slice();talkDone=done||null;talkFirst=talkQ.length?talkQ[0][0]:null;talkLast=null;
  if(peek===undefined)peek=Date.now()-tapAt>900;
  if(peek&&talkQ.length){const el=$("talk"),[id,expr]=talkQ[0];el.className="talk peek";
    el.innerHTML=`${woodFrame}<div class="pic">${foxArt(talkWho(id),{expr:expr==="open"?"surprise":expr,portrait:1})}</div><i class="tcall">!</i>`;el.hidden=false;bip("pop");return}
  nextLine()}
const talkNow=(l,d)=>talk(l,d,false);
function nextLine(){const el=$("talk");el.className="talk";
  if(!talkQ.length){el.hidden=true;talkLast=null;const d=talkDone;talkDone=null;if(d)d();return}
  const [id,expr,txt,act]=talkQ.shift(),f=talkWho(id),r=id!==talkFirst?" r":"",nw=id!==talkLast?" in":"";talkLast=id;
  el.innerHTML=`<div class="tw${r}${nw}">${foxArt(f,{expr,portrait:1})}</div><div class="tbox"><span class="tnm${r}">${f.name}</span><p>${txt}</p><small>Touche pour continuer <span>▸</span></small></div>`;el.hidden=false;
  try{meLine(id,expr)}catch(e){} // Roussette se tourne vers celui qui parle (roussette.js)
  if(typeof act==="function")try{act()}catch(e){} // les renards jouent la scène pendant la réplique (scenes.js)
}
$("talk").onclick=()=>{if(typeof talkHeld!=="undefined"&&talkHeld)return;nextLine()};
/* ---------- Petit Pois explique (05/11/2026, Joffray : « comme pour l'Italie et Paris ») ----------
   La première fois qu'on ouvre quelque chose, Petit Pois vient voir Roussette et explique en deux ou trois répliques (R.tips). */
const PP_TIPS={
  terrain:[["joy","Le terrain de jeu ! Copeau y monte de gros jeux, payés en clochettes."],["open","Touche un jeu pour le relancer : plus vite, plus haut. Ceux qui jouent ont droit à leur câlin."]],
  potager:[["joy","Le potager ! On plante, on arrose deux fois, on récolte."],["open","Les baies et le miel remplissent la gamelle. La camomille part au Café, en Tisane calmante."]],
  gamelle:[["joy","La gamelle ! Ce que tu y mets attire des renards sauvages."],["open","Baies, poisson, miel : chacun attire d'autres renards. La petite jauge dessous dit ce qu'il reste."],["shy","Ils passent surtout quand tu n'es pas là. Mais ils laissent toujours une photo !"]],
  boutique:[["joy","La boutique ! Les objets du jour changent chaque nuit."],["open","Les pièces viennent du Café, les clochettes de tes étoiles. Les glands, eux, se trouvent ici, au refuge : chaque jour, un objet se paie en glands."],["joy","Dans Refuge, Copeau construit contre des glands. Dans Mes objets, tu retrouves tout ce que tu as."]],
  glands:[["surprise","Des glands ! Les renards du refuge t'en rapportent chaque jour."],["joy","Un câlin par renard et par jour en donne un, et les histoires beaucoup plus. Ramasse-les dans l'herbe !"]],
  photos:[["joy","L'album ! Chaque renard a son dossier, une photo par pose."],["open","Touche l'appareil en haut de l'écran, puis un renard. Dans un objet ou sur une déco, c'est une pose de plus !"]],
  appareil:[["joy","Clic-clac ! Touche un renard pour le prendre en photo."],["shy","Il ne doit pas bouger. Les sauvages, eux, sont trop farouches : c'est la gamelle qui les photographie."]],
  carnet:[["joy","Le carnet du refuge : tous les renards que tu as croisés."],["open","Touche un renard pour voir sa fiche. L'étoile en fait un favori. Et en haut, tu choisis qui t'accompagne au Café."]],
  deco:[["joy","On décore ! Fais glisser les objets du doigt."],["open","Touche un objet pour le retourner ou le ranger. Quand c'est joli, touche Terminé."]],
  maison:[["joy",`Bienvenue chez toi, ${ME()} ! Ici, tout le refuge dort au chaud.`],["open","Copeau peut l'aménager contre des glands : touche Aménager. Et Décorer pour y poser tes objets."]]
};
R.tips=R.tips||{};
// la première fois : Petit Pois vient et explique, puis then() ; sinon then() tout de suite
function ppTip(k,then,peek){const L=PP_TIPS[k];
  if(!L||R.tips[k]||!R.intro||(typeof gameOn!=="undefined"&&gameOn)||!$("talk").hidden){if(then)then();return}
  R.tips[k]=1;save();
  talk(L.map(([e,t],i)=>["petitpois",e,t,i===0?()=>{try{if(!houseEl)actNear("petitpois","me")}catch(x){}}:undefined]),then,peek)}
const INTRO=[
  ["petitpois","joy",`${ME()} ! Te voilà ! J'ai gardé la maison toute la journée.`],
  ["petitpois","shy","Enfin… j'ai surtout dormi sous le porche."],
  ["petitpois","open","Tu sais, d'autres renards vont venir vivre ici. Chacun a son histoire, tu verras."],
  ["petitpois","surprise","Et dans la forêt, il y a des renards sauvages ! Ils sentent la nourriture de très loin. Essaie de remplir la gamelle."],
  ["petitpois","joy","Les pièces que tu gagnes au Café servent ici aussi : objets, déco… Le Café, c'est le travail ; ici, on souffle."]
];
const arrLines=id=>[[id,"joy",`Bonsoir ${ME()} ! Ton café m'a tellement plu que j'ai suivi ta trace jusqu'ici. Je peux rester ?`],
  ["petitpois","joy",`Bienvenue au refuge, ${nameOf(id)} ! Il y a de la place pour tout le monde.`]];

/* ---------- feuilles ---------- */
let afterSheet=null; // ce qui se passe quand on ferme la feuille (par exemple le dialogue d'arrivée)
function openSheet(h,back){$("sheet-in").innerHTML=`<button class="btn ghost sheetback" ${back?`data-go="${back}"`:"data-close"} type="button">‹ Retour</button>`+h+`<button class="btn ghost close" data-close type="button">Fermer</button>`;$("sheet").hidden=false;$("sheet-in").scrollTop=0}
function closeSheet(){$("sheet").hidden=true;const d=afterSheet;afterSheet=null;if(d)d()}
$("sheet").onclick=e=>{if(e.target.id==="sheet"||e.target.closest("[data-close]"))return closeSheet();
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.dinfo!==undefined){const t=b.closest(".dtile");for(const o of $("sheet-in").querySelectorAll(".dtile.open"))if(o!==t)o.classList.remove("open");t.classList.toggle("open");return}
  if(b.dataset.buy)buyBowl(b.dataset.buy);
  else if(b.dataset.obj)buyObj(b.dataset.obj);
  else if(b.dataset.jeu)buyJeu(b.dataset.jeu);
  else if(b.dataset.crop){const [i,k]=b.dataset.crop.split("|");plantCrop(+i,k)}
  else if(b.dataset.buyp)buyBowlPot(b.dataset.buyp);
  else if(b.dataset.dbuy)buyDeco(b.dataset.dbuy);
  else if(b.dataset.dtab)shopSheet(b.dataset.dtab);
  else if(b.dataset.dput)decoStart(b.dataset.dput);
  else if(b.dataset.deco)decoStart(null,b.dataset.deco);
  else if(b.dataset.house)buildHouse(b.dataset.house);
  else if(b.dataset.fox)foxSheet(b.dataset.fox);
  else if(b.dataset.reread)reread(b.dataset.reread);
  else if(b.dataset.buddy){R.buddy=b.dataset.buddy;save();toast(`${FOX[R.buddy].name} t'accompagnera au Café.`);b.dataset.back==="pick"?carnet():foxSheet(R.buddy)}
  else if(b.dataset.fav){const id=b.dataset.fav;if(R.fav[id])delete R.fav[id];else R.fav[id]=1;save();const y=$("sheet-in").scrollTop;b.dataset.from==="folder"?photoFolder(id):foxSheet(id);$("sheet-in").scrollTop=y}
  else if(b.dataset.skinoff!==undefined){const st=skinSt();st.on="";skinPut(st);toast("Skin enlevé : te revoilà !");meRefresh();moiSheet()}
  else if(b.dataset.go==="buddy")buddyPick();
  else if(b.dataset.inco)incoSheet(b.dataset.inco);
  else if(b.dataset.push==="on")pushEnable(pushPlan()).then(ok=>{toast(ok?"C'est noté : Petit Pois te préviendra.":"Les notifications sont bloquées. Tu peux les autoriser dans les réglages du téléphone.");drawBell();closeSheet()}).catch(()=>{toast("Impossible pour l'instant. Réessaie plus tard.");drawBell()});
  else if(b.dataset.push==="off")pushOff().then(()=>{toast("D'accord, plus de notifications.");drawBell();closeSheet()});
  else if(b.dataset.guess){const [id,n]=b.dataset.guess.split("|");guessInco(id,n)}
  else if(b.dataset.ask)askInco(b.dataset.ask);
  else if(b.dataset.noelpic){closeSheet();playGame({k:"noelphoto",free:1,view:1},()=>photos())}
  else if(b.dataset.pfold)photoFolder(b.dataset.pfold);else if(b.dataset.go==="carnet")carnet();else if(b.dataset.go==="journal")journal();else if(b.dataset.go==="moi")moiSheet();else if(b.dataset.me)meBuy(b.dataset.me);else if(b.dataset.mcol!=null)meColor(b.dataset.mcol);else if(b.dataset.munlock)meUnlock(b.dataset.munlock);else if(b.dataset.mslide0){const m=meB();delete m[b.dataset.mslide0];mePut(m);meRefresh()}else if(b.dataset.metab)moiSheet(b.dataset.metab);else if(b.dataset.go==="photos")photos()};

function hoursLeft(){if(!R.bowl)return "";const h=(R.bowl.until-Date.now())/36e5;return h>=1?`encore ${Math.round(h)} h`:"presque vide"}
function bowlSheet(){
  // (05/11/2026, Joffray : « trop de texte ») : ce qu'il reste en jauge, une ligne par gamelle
  const B=R.bowl&&BOWLS[R.bowl.type],fr=B?Math.max(0,Math.min(1,(R.bowl.until-Date.now())/(B.hours*36e5))):0;
  const cur=B?`<div class="bnow"><b>${B.name}</b> · ${hoursLeft()}<i class="bgauge"><b style="width:${(fr*100).toFixed(0)}%;background:${B.col}"></b></i></div>`:`<p class="sub">La gamelle est vide.</p>`;
  openSheet(`<h2>La gamelle</h2>${cur}${Object.entries(BOWLS).map(([k,B])=>`<div class="opt"><span class="thumb">${bowlSVG(k)}</span><div class="txt"><strong>${B.name} · ${B.hours} h</strong><span>${B.desc}</span></div><button class="btn" data-buy="${k}" type="button" ${R.glands<B.price||R.fish<(B.fish||0)||(B.fish&&!canFish())?"disabled":""}>${B.fish?`${fishSVG()} ${R.fish}/${B.fish}`:B.price?`${acornSVG()} ${B.price}`:"Gratuit"}</button>${POT_NEED[k]&&R.obj.potager&&!POT_SOON?`<button class="btn ghost bpot" data-buyp="${k}" type="button" ${R.pot[k]<POT_NEED[k]?"disabled":""}>${potIcon[k]()} ${R.pot[k]}/${POT_NEED[k]}</button>`:""}</div>`).join("")}<p class="sub">Chaque visiteur laisse une photo.${canFish()?"":" Le poisson se pêche dans la mare, avec une canne."}</p>`);
}
function buyBowl(k){const B=BOWLS[k];if(R.glands<B.price||R.fish<(B.fish||0))return;
  R.glands-=B.price;R.fish-=B.fish||0;bip("kibble");R.bowl={type:k,until:Date.now()+B.hours*36e5};save();renderHud();closeSheet();
  toast(k==="croquettes"?"La gamelle est pleine de croquettes.":`${B.name} dans la gamelle. Qui va venir ?`)}

// une visite à la gamelle a sa photo à part ; les autres sont des cadrages de la scène (photo.js)
function photoSVG(p){return p.bowl!==undefined&&!p.obj&&!p.deco?wildPhoto(p,FOX[p.id]):shotSVG(p)}
// photo de la gamelle : jamais deux pareilles (Joffray recevait trois fois la même). L'instant de la visite fixe l'heure
// (aube, jour, soir, nuit), la pluie de ce moment-là, la pose, le côté et quelques détails ; les anciennes photos changent aussi
const PH_TINT={aube:["#f7b8a8",.28],jour:["#fff",0],crepu:["#e98a6a",.3],nuit:["#2b3466",.36]};
function wildPhoto(p,f){let x=Math.floor((p.t||0)/1e3)|0;x=Math.imul(x^x>>>16,0x45d9f3b);x=Math.imul(x^x>>>16,0x45d9f3b);x^=x>>>16; // instants proches, photos différentes
  const r=rng((x>>>0)%2147483646+1);
  const h=new Date(p.t).getHours(),ph=h>=6&&h<8?"aube":h>=8&&h<18?"jour":h>=18&&h<21?"crepu":"nuit",wet=rainAt(p.t),night=ph==="nuit";
  // une photo sur deux le prend en train de manger (Joffray : « un peu des deux »), sinon repu à côté de la gamelle vide
  const T=p.tr??1,poses=night?["sleep","sleep","lie","sit"]:T===0?["sit","sit","up"]:T===1?["sit","groom","up","eat"]:["happy","groom","lie","sleep","happy"],cl=p.clue!=null&&INC[p.id]&&INC[p.id].clues[p.clue];
  const pose=!p.near&&T>0&&r()<(T===1?.5:.3)?"eat":poses[Math.floor(r()*poses.length)],pz=cl?cl.pose:pose; // la photo d'un inconnu montre son indice
  const tr=p.tr??-1,flip=r()<.5,eat=pz==="eat",sc=.62+r()*.14,inner=s=>s.replace(/^<svg[^>]*>|<\/svg>$/g,"");
  // le renard mange au-dessus de la gamelle, ou se tient à côté de la gamelle vide
  const fx=eat?60-42*sc/.7:flip?120-120*sc-r()*10:r()*10, // jamais en miroir : la cicatrice de Balafre reste du même côté
   fy=eat?10+(.7-sc)*60:14+(.7-sc)*80;
  let fox=`<g transform="translate(${fx.toFixed(1)} ${fy.toFixed(1)}) scale(${sc.toFixed(3)})">${inner(foxArt(f,{pose:pz,expr:tr===0&&pz==="sit"?"surprise":undefined}))}</g>`;
  // sa confiance se voit : une goutte de stress la 1re fois, des petits cœurs quand il se sent chez lui
  if(tr===0)fox+=`<path transform="translate(${(fx+92*sc).toFixed(1)} ${(fy+30*sc).toFixed(1)})" d="M0 -7 Q5 0 4 3 a4 4 0 0 1 -8 0 Q-5 0 0 -7Z" fill="#bfe3f6" stroke="${INK}" stroke-width="1.4"/>`;
  if(tr===2)fox+=[[82,8,1],[96,18,.7]].map(([x,y,k])=>`<path transform="translate(${(fx+x*sc).toFixed(1)} ${(fy+y*sc).toFixed(1)}) scale(${k})" d="M0 6 C-8 0 -7 -6 -3.5 -6 Q-1 -6 0 -3 Q1 -6 3.5 -6 C7 -6 8 0 0 6Z" fill="#f48aa6" stroke="${INK}" stroke-width="1.4"/>`).join("");
  // ce que l'indice montre (la chaussette que Filou a « empruntée »)
  if(cl&&cl.prop==="chaussette")fox+=`<g transform="translate(${(fx+78*sc).toFixed(1)} ${(fy+86*sc).toFixed(1)}) rotate(-18)" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"><path d="M0 -10 h7 v9 q0 3 3 3 h6 v6 h-11 q-5 0 -5 -5Z" fill="#f48aa6"/><path d="M0 -6 h7 M0 -2 h7" stroke="#fff" stroke-width="1.6"/><path d="M-.6 -10 h8.2" stroke-width="2"/></g>`;
  let bowl=p.near?(OBJS[p.near]?`<svg x="${flip?-6:58}" y="34" width="70" height="68" viewBox="${OBJS[p.near].thumb}" overflow="visible">${inner(OBJS[p.near].svg())}</svg>`:DECO[p.near]?`<svg x="${flip?-10:50}" y="${100-DECO[p.near].h*.8}" width="80" height="${(DECO[p.near].h*.8).toFixed(0)}" viewBox="-50 -${DECO[p.near].h} 100 ${DECO[p.near].h}" overflow="visible">${inner(dSvg(p.near,"all"))}</svg>`:"")
    :eat?`<g transform="translate(36 63) scale(1.2)">${inner(bowlSVG(p.bowl))}</g>`:`<g transform="translate(${flip?2:84} 72) scale(.85)">${inner(bowlSVG(null))}</g>`;
  // un inconnu du lot 3 dans son objet (Cachou dans le carton) : l'objet le dessine, comme dans la clairière
  // (05/11/2026, Joffray : le renard flottait à côté de l'objet) : toujours dedans pour un objet du refuge
  if(p.near&&OBJS[p.near]){fox="";bowl=`<svg x="16" y="14" width="88" height="86" viewBox="0 -16 120 116" overflow="visible">${inner(OBJS[p.near].svg(p.id))}</svg>`}
  // une déco (tente, hamac) : dedans comme dans la clairière si la pose s'y prête, sinon juste devant
  else if(p.near&&DECO[p.near]&&DECO[p.near].seat){const o=DECO[p.near],s=o.seat,k=o.w/100,sc=Math.min(1.2,78/(o.h*k),100/o.w),ix=60,base=94,
      L=`stroke="${INK}" stroke-width="${dLw(o.w)}" stroke-linejoin="round" stroke-linecap="round"`,
      box=part=>`<svg x="${(ix-o.w*sc/2).toFixed(1)}" y="${(base-o.h*k*sc).toFixed(1)}" width="${(o.w*sc).toFixed(1)}" height="${(o.h*k*sc).toFixed(1)}" viewBox="-50 -${o.h} 100 ${o.h}" overflow="visible">${o[part](L)}</svg>`,
      inside=s.poses.concat(p.near==="hamac"?["happy"]:[]).includes(pz),
      me=inside?foxAt(f,ix+s.dx*sc,base+s.dy*sc,54*sc,{pose:pz}):foxAt(f,ix+(flip?-1:1)*Math.min(30,o.w*sc*.22),base+4,46*sc,{pose:pz,expr:tr===0&&pz==="sit"?"surprise":undefined});
    fox="";bowl=inside?box("art")+me+(o.front?box("front"):""):box("art")+(o.front?box("front"):"")+me}
  const [tc,ta]=PH_TINT[ph],ex=[];
  if(ph==="jour"&&!wet&&r()<.6)ex.push(`<path transform="translate(${80+r()*24} ${10+r()*14})" d="M0 0 q-6 -7 -8 0 q2 5 8 0 q6 -7 8 0 q-2 5 -8 0Z" fill="#f6a5b4" stroke="${INK}" stroke-width="1.2"/>`);
  if(night)for(let i=0;i<6;i++)ex.push(`<circle cx="${(r()*120).toFixed(0)}" cy="${(r()*24).toFixed(0)}" r="${(.8+r()).toFixed(1)}" fill="#fff6c8"/>`);
  if(ph==="crepu"||night)for(let i=0;i<3;i++)ex.push(`<circle cx="${(10+r()*100).toFixed(0)}" cy="${(36+r()*50).toFixed(0)}" r="1.8" fill="#f8ec7a"/>`);
  if(wet)ex.push(Array.from({length:16},()=>{const x=r()*130,y=r()*90;return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} l-3 8" stroke="#dfeaf6" stroke-width="1.4" stroke-linecap="round" opacity=".85"/>`}).join("")+`<ellipse cx="${flip?30:90}" cy="90" rx="16" ry="3.5" fill="#a9c6dd" opacity=".55"/>`);
  if(!night&&!wet&&r()<.5)ex.push(`<g fill="#fff" stroke="${INK}" stroke-width="1"><circle cx="${8+r()*10}" cy="${84+r()*8}" r="2.4"/><circle cx="${100+r()*12}" cy="${80+r()*10}" r="2.4"/></g>`);
  const ground=wet?"#b9d29a":"#cfe3a8",bush=wet?"#79a978":"#8dbd86";
  return `<svg viewBox="0 0 120 100" aria-hidden="true"><rect width="120" height="100" fill="${ground}"/><path d="M0 34 Q30 ${24+r()*6} 60 32 Q90 ${24+r()*6} 120 34 V0 H0Z" fill="${bush}"/>`+
    `<g>${eat?fox+bowl:bowl+fox}</g>`+
    `<rect width="120" height="100" fill="${tc}" opacity="${ta}"/>${ex.join("")}</svg>`}
const fmtDate=t=>new Date(t).toLocaleDateString("fr-FR",{day:"numeric",month:"long"})+" à "+new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});
function status(id,M){
  const f=FOX[id];
  if(R.res[id])return {ok:1,txt:`Au refuge · ${LV_N[lvOf(R.res[id].h)]}`};
  if(WILD[id])return R.met[id]?{ok:1,txt:"Sauvage · vient à la gamelle"}:{ok:0,txt:`Vit dans ${WILD_HINT[WILD[id]]}. Une gamelle de ${BOWLS[WILD[id]].name.toLowerCase()} l'attirera peut-être.`};
  if(STORIES[id])return {ok:0,seen:M.cafe.has(id),txt:"Viendra au refuge pour son histoire."};
  if(M.cafe.has(id))return {ok:0,seen:1,txt:chainDone()?"Croisé au Café. Sers-le bien, il te suivra peut-être.":"Croisé au Café. Il viendra au refuge après les histoires."};
  const guest={noisette:"l'Automne",flocon:"l'Hiver",zaza:"le Printemps",comete:"l'Été"}[id]; // saisons du Café (CHAP, décalées le 03/11/2026)
  if(guest)return (load(CAFEKEY)||{guest:{}}).guest?.[id]?{ok:0,seen:1,txt:"Invité d'honneur du Café. Il viendra au refuge après les histoires."}:{ok:0,txt:`Invité d'honneur du Café : ★★★ sur tout ${guest}.`};
  return {ok:0,txt:M.old.has(id)?"Déjà croisé dans l'ancienne clairière. Retrouve-le au Café.":"Pas encore venu au Café."};
}
function carnet(){
  const M=metIds(),n=ROSTER.filter(id=>R.res[id]||R.met[id]).length;
  const extra=FOXES.filter(f=>f.event&&R.res[f.id]); // invités d'Halloween et de Noël passés au refuge
  const card=id=>{const f=FOX[id],s=status(id,M),r=RAR[f.rar];
    return `<button class="card${s.ok?"":" unseen"}" data-fox="${id}" type="button"><div class="pic ${r.cls}">${foxArt(f,{sil:!s.ok&&!s.seen})}</div><h3>${R.fav[id]?favStar(1)+" ":""}${s.ok||s.seen?f.name:"???"}</h3>${R.res[id]?heartsHTML(R.res[id].h):""}<p>${s.txt}</p></button>`};
  meBack="carnet";const favs=Object.keys(R.fav).filter(id=>FOX[id]&&R.res[id]);
  openSheet(`<h2>Le carnet du refuge</h2><button class="mecard" type="button" data-go="moi"><span class="pic">${foxArt(FOX.roussette,{expr:"joy",portrait:1})}</span><span><b>C'est toi : ${ME()}</b><small>Ton look, tes chiffres. Touche pour te personnaliser.</small></span><i aria-hidden="true">›</i></button>
    <button class="mecard bud" type="button" data-go="buddy"><span class="pic">${foxArt(FOX[R.buddy]||FOX.petitpois,{expr:"joy",portrait:1})}</span><span><b>Compagnon au Café : ${(FOX[R.buddy]||FOX.petitpois).name}</b><small>Touche pour changer.</small></span><i aria-hidden="true">›</i></button><button class="btn ghost jbtn" type="button" data-go="journal">Les histoires</button>${favs.length?`<h3 class="sec">${favStar(1)} Mes favoris</h3><div class="grid">${favs.map(card).join("")}</div>`:""}<p class="sub">Le grand portrait : <b>${n} / ${ROSTER.length}</b> renards réunis. Quand tout le monde sera là, on fera une photo de famille.</p><div class="progress"><i style="width:${(n/ROSTER.length*100).toFixed(1)}%"></i></div><div class="grid">${ROSTER.map(card).join("")}${extra.map(f=>card(f.id)).join("")}</div>${incoCards()}`);incoBack="carnet"; // les inconnus de la forêt aussi (08/11/2026, Joffray)
}
/* ---------- favoris et compagnon (05/11/2026, Joffray) ---------- */
const favStar=on=>`<svg class="favstar" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" fill="${on?"#f2c45a":"#fffaf2"}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></svg>`;
const favBtn=(id,from="")=>`<button class="btn ghost favbtn${R.fav[id]?" on":""}" data-fav="${id}"${from?` data-from="${from}"`:""} type="button">${favStar(R.fav[id])} ${R.fav[id]?"Favori":"Mettre en favori"}</button>`;
// choisir le compagnon du Café : les favoris d'abord, puis Petit Pois et ceux dont l'histoire est finie
function buddyPick(){const ids=Object.keys(R.res).filter(canBuddy).sort((a,b)=>(R.fav[b]?1:0)-(R.fav[a]?1:0)||(b==="petitpois")-(a==="petitpois"));
  openSheet(`<h2>Compagnon au Café</h2><p class="sub">Il s'assoit à côté de toi pendant le service. Une journée ensemble = un cœur.</p><div class="grid">${ids.map(id=>`<button class="card${R.buddy===id?" on":""}" data-buddy="${id}" data-back="pick" type="button"><div class="pic ${RAR[FOX[id].rar].cls}">${foxArt(FOX[id],{expr:"joy",portrait:1})}</div><h3>${R.fav[id]?favStar(1)+" ":""}${FOX[id].name}</h3><p>${R.buddy===id?"Avec toi":(R.tog[id]?`${R.tog[id]} journée${R.tog[id]>1?"s":""}`:"")}</p></button>`).join("")}</div><p class="sub">Un renard peut venir quand son histoire est finie.</p>`,"carnet")}
/* ---------- « C'est toi » : Roussette, ses chiffres et son look (js/moi.js) ---------- */
let meTab="corps",meBack="carnet"; // touchée dans la scène, la fiche se ferme au lieu de revenir au carnet
// un accessoire acheté dans la boutique Style du Café compte aussi
const meHas=(k,id)=>meOwn(k,id)||(k==="a"&&!!((load(CAFEKEY)||{}).own||{})["st-acc-"+id]);
const mePrice=it=>it.cp?`${it.cp} coins`:it.b?`${bellSVG} ${it.b}`:`${coinIcon()} ${it.p}`,meCan=it=>it.cp?false:it.b?bellsN()>=it.b:cafeCoins()>=(it.p||0);
// refaite le 16/11/2026 (Joffray : « il y a 10 000 trucs, ça va pas… impressionne-moi ») : l'aperçu reste en haut, quatre onglets,
// des curseurs pour la forme et une palette pour la couleur des chapeaux, du cou, de l'objet et du motif
function moiSheet(tab,back){if(tab)meTab=tab;if(back!==undefined)meBack=back;if(!ME_TABS.some(([k])=>k===meTab))meTab="corps";const m=meB();
  const done=Object.keys(R.souv).filter(id=>STORIES[id]).length,met=ROSTER.filter(id=>R.res[id]||R.met[id]).length,days=Math.max(1,Math.round((Date.now()-((R.res.petitpois||{}).at||Date.now()))/864e5));
  const look=over=>({...FOX.roussette,...meLook(FOX.roussette,over)});
  // une grille d'essais : chaque vignette montre tout le look avec cette pièce à la place (face = en portrait, pour les yeux et la tête)
  const grid=(k,face)=>{const cur=m[k]??"";return `<div class="grid megrid">${ME_LIST[k].map(it=>{const own=meHas(k,it.id),on=cur===it.id;
    return `<button class="card mecell${on?" on":""}" data-me="${k}|${it.id}" type="button" ${!own&&!meCan(it)?"disabled":""}><div class="pic">${face?foxArt(look({[k]:it.id}),{expr:"open",portrait:1,plain:1}):foxArt(look({[k]:it.id}),{pose:"sit",plain:1})}</div><h3>${it.name}</h3><p>${on?"Porté":own?"À toi":mePrice(it)}</p></button>`}).join("")}</div>`};
  // des pastilles de couleur (pelage, yeux) : la pièce s'achète en touchant la pastille
  const dots=(k,col)=>`<div class="medots">${ME_LIST[k].map(it=>{const own=meHas(k,it.id),on=(m[k]??"")===it.id||(k==="c"&&!m.c&&it.id==="roux");
    return `<button class="medot${on?" on":""}${own?"":" buy"}" data-me="${k}|${it.id}" type="button" ${!own&&!meCan(it)&&!it.cp?"disabled":""} aria-label="${it.name}"><i style="background:${col(it)}"></i>${own?"":`<small>${mePrice(it)}</small>`}</button>`}).join("")}</div>`;
  // la palette d'une pièce portée (gratuite) ; « d'origine » remet sa couleur de départ
  const pal=ck=>`<div class="medots pal"><button class="medot orig${m[ck]?"":" on"}" data-mcol="${ck}|" type="button" aria-label="Couleur d'origine"><i></i></button>${ME_PAL.map(c=>`<button class="medot${m[ck]===c?" on":""}" data-mcol="${ck}|${c}" type="button" aria-label="Couleur"><i style="background:${c}"></i></button>`).join("")}</div>`;
  const slider=sh=>{const own=!!m.own["s:"+sh.k],v=typeof m[sh.k]==="number"?m[sh.k]:1;
    return `<div class="meslide"><span>${sh.name}</span>${own?`<input type="range" min="${sh.min}" max="${sh.max}" step="0.01" value="${v}" data-mslide="${sh.k}" aria-label="${sh.name}"><button class="mereset" data-mslide0="${sh.k}" type="button" aria-label="Normal">↺</button>`:`<button class="btn mini" data-munlock="${sh.k}" type="button" ${cafeCoins()<sh.p?"disabled":""}>Débloquer · ${coinIcon()} ${sh.p}</button>`}</div>`};
  const sec=t=>`<h3 class="sec mesec">${t}</h3>`;
  const body={
    corps:()=>sec("Pelage")+dots("c",it=>`linear-gradient(135deg,${it.c.b} 60%,${it.c.ch} 60%)`)
      +sec("Forme")+ME_SHAPE.map(slider).join("")
      +sec("Forme de la queue")+grid("q")
      +sec("Motif")+grid("m")+(ME_MCOL.includes(m.m)?sec("Couleur du motif")+pal("mc"):""),
    visage:()=>sec("Regard")+grid("ys",1)+sec("Couleur des yeux")+dots("y",it=>it.e)+sec("Nez")+grid("n",1)+sec("Sur le visage")+grid("v",1),
    tenue:()=>sec("Tête")+(m.a&&ACCOL[m.a]?pal("ac"):"")+grid("a",1)+sec("Cou")+(m.k&&ACCOL[m.k]?pal("kc"):"")+grid("k")+(tenueHTML?tenueHTML("roussette"):""),
    objet:()=>sec("Dans la patte")+(m.p&&ACCOL[m.p]?pal("pc"):"")+grid("p").replace('megrid"','megrid held"')};
  openSheet(`<div class="foxhead"><div class="pic">${foxArt(FOX.roussette,{expr:"joy",portrait:1})}</div><div><h2>${ME()}</h2><span class="chip">C'est toi</span></div></div>${typeof skinLook==="function"&&skinLook()?`<div class="skinon"><span>Tu portes le skin <b>${skinLook().name}</b> : ton look ci-dessous revient quand tu l'enlèves.</span><button class="btn ghost" data-skinoff type="button">Enlever</button></div>`:""}
    <div class="mestats"><div><b>${met} / ${ROSTER.length}</b>renards</div><div><b>${done}</b>histoires</div><div><b>${days}</b>jour${days>1?"s":""}</div></div>
    <div class="melook"><div class="merow"><div class="wallet"><span>${coinIcon()} ${cafeCoins()}</span><span>${bellSVG} ${bellsN()}</span></div><div class="mebig">${foxArt(FOX.roussette,{pose:"sit"})}</div></div>
    <div class="tabs metabs">${ME_TABS.map(([k,n])=>`<button class="tab${meTab===k?" on":""}" data-metab="${k}" type="button">${n}</button>`).join("")}</div></div>
    ${body[meTab]()}`,meBack)}
function meRefresh(){$("logo").innerHTML=foxArt(FOX.roussette,{pose:"happy"});if(!meF.walk)draw(meF);const y=$("sheet-in").scrollTop;moiSheet();$("sheet-in").scrollTop=y}
function meBuy(v){const [k,id]=v.split("|"),L=ME_LIST[k],it=L&&L.find(x=>x.id===id),m=meB();if(!it)return;
  if(!meHas(k,id)&&it.cp){toast(`Trouve ${it.cp} coins préférés pour l'avoir (Boutique, Mes objets).`);return}
  if(!meHas(k,id)){if(it.b){if(bellsN()<it.b)return;addBells(-it.b)}else if(it.p&&!spendCoins(it.p))return;m.own[k+":"+id]=1;bip("buy");toast(`${it.name} : acheté !`)}
  m[k]=id;mePut(m);
  // l'accessoire de tête est aussi celui de la carte du Café
  if(k==="a"){const C=load(CAFEKEY);if(C){C.style=C.style||{};C.style.acc=id;try{localStorage.setItem(CAFEKEY,JSON.stringify(C))}catch(e){}}}
  meRefresh()}
function meColor(v){const [ck,c]=v.split("|"),m=meB();if(c)m[ck]=c;else delete m[ck];mePut(m);meRefresh()}
function meUnlock(k){const sh=ME_SHAPE.find(x=>x.k===k),m=meB();if(!sh||m.own["s:"+k])return;if(!spendCoins(sh.p))return;m.own["s:"+k]=1;mePut(m);bip("buy");toast(`${sh.name} : à toi de régler !`);meRefresh()}
// un curseur : l'aperçu suit le doigt, on enregistre en le lâchant
$("sheet").addEventListener("input",e=>{const k=e.target.dataset&&e.target.dataset.mslide;if(!k)return;const b=$("sheet-in").querySelector(".mebig");
  if(b)b.innerHTML=foxArt({...FOX.roussette,...meLook(FOX.roussette,{[k]:+e.target.value})},{pose:"sit",plain:1})});
$("sheet").addEventListener("change",e=>{const k=e.target.dataset&&e.target.dataset.mslide;if(!k)return;const m=meB();m[k]=+e.target.value;mePut(m);meRefresh()});
function foxSheet(id){
  const f=FOX[id],r=R.res[id],M=metIds(),s=status(id,M),show=s.ok||s.seen;
  openSheet(`<div class="foxhead"><div class="pic ${RAR[f.rar].cls}">${foxArt(f,{expr:r?"joy":"open",portrait:1,sil:!show})}</div><div><h2>${show?f.name:"???"}</h2><span class="chip ${RAR[f.rar].cls}">${RAR[f.rar].label}</span>${r?`<div class="lvl">${heartsHTML(r.h)} Niv. ${lvOf(r.h)} · ${LV_N[lvOf(r.h)]}</div>${favBtn(id)}`:""}</div></div><p>${show?f.bio:""}</p><p class="sub">${s.txt}${r?" Un câlin par jour fait grandir votre amitié : touche-le dans la clairière.":""}</p>${r?storyHTML(id)+buddyHTML(id):""}${r||id==="roussette"?tenueHTML(id):""}<button class="btn ghost close" data-go="carnet" type="button">Retour au carnet</button>`,"carnet");
}

/* ---------- nouvelles au retour ---------- */
// les visites des sauvages pendant ton absence, puis l'arrivée du jour en dialogue
function showNews(){
  const wild=R.news.filter(n=>n.k==="wild"&&!n.live),arr=R.news.filter(n=>n.k==="arr");
  R.news=[];save();
  const next=()=>{if(arr.length){const n=arr.shift();syncFoxes();talk(arrLines(n.id),next)}else renderStory()};
  if(wild.length){
    openSheet(`<h2>Qui est venu ?</h2><p class="sub">Pendant ton absence.</p><div class="pgrid">${wild.map(n=>`<figure class="photo">${photoSVG(R.photos.find(p=>p.t===n.t&&p.id===n.id)||{id:n.id,t:n.t,clue:n.clue,bowl:WILD[n.id]})}<figcaption><b>${nameOf(n.id)}</b>${n.clue!=null?`Indice ${n.clue+1} sur 5 : ${INC[n.id].clues[n.clue].txt}`:n.first?"Première visite ! Il pourra passer au Café.":fmtDate(n.t)}</figcaption></figure>`).join("")}</div>`);
    afterSheet=next;
  }else next();
}
