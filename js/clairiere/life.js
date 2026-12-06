/* La Clairière : la vie des renards par petits sauts. Chaque renard a une activité à un endroit,
   puis trottine jusqu'au suivant. Les sauvages entrent par la forêt, mangent à la gamelle et repartent. */
const foxes=[];

// qui est dans la clairière : tout le monde s'il y a de la place, sinon un groupe qui change toutes les 4 heures
// (avec des croquettes dans la gamelle, ceux qui étaient là restent)
// toujours là : ceux de l'histoire en cours, et Boule-de-Neige pendant son record (noel.js)
const mustHere=()=>[...storyFoxes(),...(typeof gardenCleared==="function"&&gardenCleared()&&R.res.bouleneige?["bouleneige"]:[])];
function presentIds(){
  // Mamie Brindille tient son stand pendant Noël (atelier.js) : elle ne vient que pour une histoire
  const ids=Object.keys(R.res).filter(id=>!noelAway(id)&&!(id==="brindille"&&typeof standBusy==="function"&&standBusy()&&!mustHere().includes(id))); if(ids.length<=MAXHERE)return ids; // les invités de Noël repartent après le 6 janvier
  const block=R.bowl&&R.bowl.type==="croquettes"&&R.here?R.here.block:Math.floor(Date.now()/(4*36e5));
  // ceux de l'histoire en cours et les nouveaux venus du jour sont toujours là, même arrivés en cours de route (Joffray devait recharger)
  const fresh=ids.filter(id=>Date.now()-R.res[id].at<864e5||(R.env&&R.env.cur&&R.env.cur.id===id)); // et celui qui a une petite envie
  if(R.here&&R.here.block===block)return [...new Set([...mustHere(),...fresh,...R.here.ids.filter(isRes),...ids])].slice(0,MAXHERE);
  const r=rng(block%2147483646+1),pool=ids.slice();for(let i=pool.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
  const pick=[...new Set([...mustHere(),...fresh,...pool])].slice(0,MAXHERE);
  R.here={block,ids:pick};save();return pick;
}

function makeFox(id,spot,o={}){
  const el=document.createElement("div");el.className="fox";
  const f={id,el,spot:null,pose:"sit",x:0,y:0,until:0,walk:null,inside:false,wild:!!o.wild};
  el.onpointerdown=e=>{e.stopPropagation();tapFox(f)};
  foxes.push(f);$("actors").appendChild(el);
  f.badge=document.createElement("div");f.badge.className="fbadge";$("lights").appendChild(f.badge); // ses signes, au-dessus de la nuit
  if((LOOK[id]||{}).mark==="lueur"){f.light=document.createElement("div");f.light.className="flight";f.light.innerHTML=`<i><svg viewBox="-50 -50 100 100" aria-hidden="true">${[[9,-12,1.3,0],[-12,-5,1,.5],[7,11,.9,1],[-6,10,.8,1.4],[14,2,.7,.8],[-2,-16,.7,1.1]].map(([x,y,k,d])=>`<path class="spark" style="animation-delay:${d}s" d="M${x} ${y-4*k} q${.8*k} ${3.2*k} ${4*k} ${4*k} q${-3.2*k} ${.8*k} ${-4*k} ${4*k} q${-.8*k} ${-3.2*k} ${-4*k} ${-4*k} q${3.2*k} ${-.8*k} ${4*k} ${-4*k}Z" fill="#fffbe0"/>`).join("")}</svg></i>`;$("lights").appendChild(f.light)}
  if(spot)place(f,spot);else{f.x=EDGE.x;f.y=EDGE.y;el.style.cssText+=";"+pc(EDGE.x,EDGE.y)}
  return f;
}
function removeFox(f){uncuddle(f);f.el.remove();f.badge.remove();if(f.light)f.light.remove();foxes.splice(foxes.indexOf(f),1);if(f.wild)drawBowl()}
function draw(f){
  if(f.cuddle&&(f.pose!=="sleep"||f.walk))uncuddle(f); // une scène d'histoire le réveille
  const art=FOX[f.id],o={pose:f.walk?"walk":f.pose,frame:0,expr:f.walk?undefined:f.expr,toy:f.toy};
  const ob=!f.walk&&objOf(f.spot);f.el.style.width=ob&&ob.k?13.5*ob.k+"%":""; // les grands objets (potager, tunnel)
  if(f.walk&&f.walk.climb)f.el.innerHTML=`<div class="flip"><div class="bob">${foxArt(art,{pose:"up"})}</div></div>`; // il grimpe à l'échelle
  else if(f.walk)f.el.innerHTML=`<div class="flip"><div class="bob"><div class="w0">${foxArt(art,o)}</div><div class="w1">${foxArt(art,{pose:"walk",frame:1})}</div></div></div>`;
  else if(objOf(f.spot)){f.el.innerHTML=`<div class="flip">${objOf(f.spot).svg(f.id)}</div>`;f.el.classList.toggle("left",!!(R.objAt[f.spot.obj]||{}).f)} // dans un objet du refuge (objets.js)
  else f.el.innerHTML=`<div class="flip">${foxArt(art,o)}</div>`+(f.cuddle&&f.cuddle.heart?CUD_HEART:"");
  f.el.classList.toggle("cuddle-r",!f.walk&&!!f.cuddle&&f.cuddle.dir>0);f.el.classList.toggle("cuddle-l",!f.walk&&!!f.cuddle&&f.cuddle.dir<0);
  setBadge(f); // « ! » de l'histoire, « … » d'une petite envie ou cœur du câlin (envies.js)
  f.el.classList.toggle("walking",!!f.walk);f.glowAt=o.glowAt;moveLight(f);drawObjs();
}
// la lumière de Luciole passe au-dessus du voile de la nuit : elle suit le bout de sa queue
// ses signes suivent le renard (même boîte, même trajet), et disparaissent quand il est dans la maison
function moveBadge(f,dur){const B=f.badge;if(!B)return;if(dur!=null)B.style.transitionDuration=dur+"s";B.style.left=f.x/W*100+"%";B.style.top=f.y/H*100+"%";B.classList.toggle("off",f.inside)}
function moveLight(f,dur){moveBadge(f,dur);if(!f.light)return;const L=f.light,g=f.glowAt||[107,64],left=f.el.classList.contains("left");
  L.classList.toggle("off",!dark()||f.inside);
  if(dur!=null)L.style.transitionDuration=dur+"s";
  L.style.left=f.x/W*100+"%";L.style.top=f.y/H*100+"%";
  const i=L.firstChild;i.style.left=(left?120-g[0]:g[0])/120*100+"%";i.style.top=(g[1]+16)/116*100+"%"}
function place(f,sp){f.spot=sp;f.x=sp.x;f.y=sp.y;f.el.style.transitionDuration="0s";f.badge.style.transitionDuration="0s";if(f.light)f.light.style.transitionDuration="0s";f.el.style.cssText+=";"+pc(sp.x,sp.y);f.el.style.zIndex=Math.round(sp.z||sp.y);settle(f)}
// choisit une pose qui va avec l'endroit, l'heure et la pluie
function settle(f){
  uncuddle(f);
  const sp=f.spot;
  if(sp.deco&&sp.fav===f.id&&typeof cpFind==="function")cpFind(sp.deco,f.id); // son coin préféré (deco.js)
let poses=sp.poses.slice();
  // le ventre en l'air et les jouets : de jour, au sec (10/11/2026, Joffray : « j'ai jamais vu ! »)
  if(phaseNow()==="nuit"||scn.rain)poses=poses.filter(p=>p!=="belly"&&p!=="play");if(!poses.length)poses=["sit"];
  if(phaseNow()==="nuit")poses=poses.concat(poses.filter(p=>p==="sleep"||p==="lie"),["sleep","sleep"].filter(()=>sp.poses.includes("sleep")));
  if(scn.rain&&sp.cov)poses=poses.concat(["up","up","sleep"]);
  if(FOX[f.id].sleepy&&sp.poses.includes("sleep"))poses=poses.concat(["sleep","sleep","sleep"]);
  f.pose=sp.lamp&&f.id==="luciole"?"up":poses[Math.floor(Math.random()*poses.length)];
  if(sp.bowl)f.pose="eat";f.expr=undefined;
  // un sauvage selon sa confiance : la 1re fois, assis, aux aguets (oreilles en arrière) ; ensuite il mange, puis s'installe
  if(f.wild){const tr=wildTrust(f.id);if(f.rest){f.pose=["lie","groom","happy","sleep"][Math.floor(Math.random()*4)]}
    else if(sp.bowl&&tr===0){f.pose="sit";f.expr=Math.random()<.5?"surprise":"shy"}}
  if(sp.lamp&&f.id==="luciole"&&dark()&&!scn.lamps[sp.lamp]){scn.lamps[sp.lamp]=true;drawGlow()}
  f.walk=null;f.until=Date.now()+(f.pose==="sleep"?16000:7000)+Math.random()*12000;
  if(f.wild)f.until=Date.now()+(f.rest?18000:[9000,14000,16000][wildTrust(f.id)]);
  if(objOf(sp)){f.pose=objOf(sp).pose;f.until=Date.now()+30000+Math.random()*30000} // un long moment dans un objet du refuge
  if(f.pose==="belly")f.until=Date.now()+9000+Math.random()*6000;
  f.toy=f.pose==="play"?TOYS[Math.floor(Math.random()*TOYS.length)]:undefined;
  draw(f);
  tryCuddle(f);
}
// deux amis collés pour la sieste (10/11/2026, Joffray) : sous le porche (p1-p2, p3-p4) ou sur le banc, quand le voisin se repose aussi
const TOYS=["pelote","balle","papillon"],CUD_PAIRS={p1:"p2",p2:"p1",p3:"p4",p4:"p3",bench1:"bench2",bench2:"bench1"};
const CUD_HEART=`<i class="cudheart"><svg viewBox="-12 -12 24 22" aria-hidden="true"><path d="M0 -3 c-4 -7 -12 0 0 9 c12 -9 4 -16 0 -9Z" fill="#f6a5b4" stroke="#5b4250" stroke-width="2"/></svg></i>`;
function tryCuddle(f){
  const sp=f.spot,mate=sp&&CUD_PAIRS[sp.id];if(!mate||f.wild||(typeof meF==="object"&&f===meF)||f.cuddle)return;
  const g=foxes.find(o=>o!==f&&!o.wild&&!o.walk&&!o.inside&&o.spot&&o.spot.id===mate&&!o.cuddle&&!o.watch&&!o.shock);if(!g)return;
  const rest=p=>p==="sleep"||p==="lie";
  if(!(rest(f.pose)||rest(g.pose))||Math.random()>(phaseNow()==="nuit"?.8:.55))return;
  const until=Date.now()+30000+Math.random()*25000,l=f.x<g.x?f:g,r=l===f?g:f;
  for(const o of [f,g]){o.pose="sleep";o.expr=undefined;o.toy=undefined;o.until=until}
  l.cuddle={with:r,dir:1,heart:1};r.cuddle={with:l,dir:-1};draw(l);draw(r);
}
function uncuddle(f){const c=f.cuddle;if(!c)return;f.cuddle=null;const g=c.with;if(g&&g.cuddle&&g.cuddle.with===f){g.cuddle=null;if(!g.walk&&g.spot)draw(g)}}
// les obstacles posés par terre (la boule géante, le tas de neige : noelObst dans noel.js), en ellipses au sol ;
// on ne s'assoit pas dessous, et on en fait le tour (Joffray : des renards passaient au travers de la boule)
const obst=()=>typeof noelObst==="function"?noelObst():[];
const inObst=(p,m=0)=>!!p&&obst().some(o=>((p.x-o.x)/(o.rx+m))**2+((p.y-o.y)/(o.ry+m))**2<1);
// en marchant, on contourne aussi la mare et les objets posés par terre (04/11/2026, Joffray : des renards marchaient sur la mare,
// sur le carton) ; un obstacle qui contient le départ ou l'arrivée (on va dans le carton, au bord de l'eau) ne compte pas
const walkObst=()=>[...obst(),{x:96,y:421,rx:64,ry:24},...Object.keys(R.obj||{}).filter(k=>typeof objOn==="function"&&objOn(k)&&OBJS[k].spot&&OBJS[k].spot.y>266&&!OBJS[k].spot.via)
  .map(k=>({x:OBJS[k].spot.x,y:OBJS[k].spot.y-3,rx:20*(OBJS[k].k||1),ry:9*(OBJS[k].k||1)}))];
const inEll=(p,o)=>((p.x-o.x)/o.rx)**2+((p.y-o.y)/o.ry)**2<1;
function crossObst(a,b,m=1){for(const o of walkObst()){if(inEll(a,o)||inEll(b,o))continue;const ax=(a.x-o.x)/o.rx,ay=(a.y-o.y)/o.ry,bx=(b.x-o.x)/o.rx,by=(b.y-o.y)/o.ry,dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1,
  t=Math.max(0,Math.min(1,-(ax*dx+ay*dy)/L));if((ax+dx*t)**2+(ay+dy*t)**2<m*m)return o}return null}
// un détour par le côté le plus court de l'obstacle
function aroundObst(a,b){const o=crossObst(a,b);if(!o)return [];
  // des points de passage autour (à 22 px du bord pour la boule, sur un anneau à 1,4 fois l'ellipse pour la mare, plus plate)
  const C=[[o.x-o.rx-22,o.y],[o.x+o.rx+22,o.y],[o.x,o.y+o.ry+20],[o.x-o.rx*.85,o.y+o.ry*1.05],[o.x+o.rx*.85,o.y+o.ry*1.05],[o.x,o.y-o.ry-20],[o.x-o.rx*.85,o.y-o.ry*1.05],[o.x+o.rx*.85,o.y-o.ry*1.05],
    ...Array.from({length:12},(_,i)=>[o.x+Math.cos(i*Math.PI/6)*o.rx*1.4,o.y+Math.sin(i*Math.PI/6)*o.ry*1.4])]
    .map(([x,y])=>({x:Math.max(16,Math.min(384,x)),y:Math.max(250,Math.min(H-20,y))})),D=(p,q)=>Math.hypot(q.x-p.x,q.y-p.y);
  // un point de passage, sinon deux (par devant la boule, de préférence), toujours avec de la marge
  let best=null,bl=1e9;for(const c of C)if(!crossObst(a,c,1.08)&&!crossObst(c,b,1.08)){const l=D(a,c)+D(c,b);if(l<bl){bl=l;best=[c]}}
  if(!best)for(const c of C)for(const d of C)if(c!==d&&!crossObst(a,c,1.08)&&!crossObst(c,d,1.08)&&!crossObst(d,b,1.08)){const l=D(a,c)+D(c,d)+D(d,b);if(l<bl){bl=l;best=[c,d]}}
  return best||[]}
// Roussette (roussette.js) occupe aussi son endroit, et personne ne s'assoit sous un obstacle
const taken=sp=>inObst(sp)||[...foxes,...(typeof meF==="object"?[meF]:[])].some(o=>(o.spot===sp&&!o.walk)||(o.walk&&o.walk.to===sp));
// un trajet se fait par étapes : pour la cabane (via), on passe par le pied de l'échelle et on grimpe (climb)
function goTo(f,sp){
  if(f.cuddle){const c=f.cuddle;uncuddle(f);c.with.until=Math.min(c.with.until,Date.now()+4000+Math.random()*6000)}
  f.toy=undefined;
  const legs=[];
  if(f.spot&&f.spot.via&&f.spot!==sp)legs.push(f.spot.via[1],{...f.spot.via[0],climb:1});
  if(sp&&sp.via)legs.push(sp.via[0],{...sp.via[1],climb:1});
  legs.push(sp==="door"?DOOR:sp==="edge"?EDGE:sp);
  // les obstacles au sol : on en fait le tour
  {let p={x:f.x,y:f.y};for(let i=0;i<legs.length;i++){const q=legs[i];if(!q.climb){const d=aroundObst(p,q);if(d.length){legs.splice(i,0,...d);i+=d.length}}p=legs[i]}}
  f.walk={to:sp,legs};f.spot=null;leg(f);
}
function leg(f){
  const w=f.walk,to=w.legs.shift(),from={x:f.x,y:f.y},d=Math.hypot(to.x-from.x,to.y-from.y),dur=to.climb?Math.max(1.5,d/24):Math.max(.8,d/(f.fast?95:38)); // fast : il accourt (comeIn, story.js)
  Object.assign(w,{t0:Date.now(),dur:dur*1000,from,goal:to,climb:!!to.climb});
  if(!to.climb&&Math.abs(to.x-from.x)>2)f.el.classList.toggle("left",to.x<from.x);draw(f);
  w.raf=requestAnimationFrame(()=>{f.el.style.transitionDuration=dur+"s";f.el.style.left=to.x/W*100+"%";f.el.style.top=to.y/H*100+"%";f.x=to.x;f.y=to.y;moveLight(f,dur)});
}
function arrive(f){
  const w=f.walk;f.x=w.goal.x;f.y=w.goal.y;
  // page cachée (Joffray passait sur WhatsApp), l'animation du trajet n'a jamais démarré : sans ça, au retour, le renard et son objet
  // (balançoire, cabane…) glissaient lentement depuis leur ancienne place
  cancelAnimationFrame(w.raf);f.el.style.transitionDuration="0s";f.el.style.left=f.x/W*100+"%";f.el.style.top=f.y/H*100+"%";moveLight(f,0);
  if(w.legs.length){leg(f);return} // étape suivante (l'échelle de la cabane)
  f.fast=0;
  if(w.to==="edge"){removeFox(f);return}
  if(w.to==="door"){f.inside=true;f.walk=null;f.el.classList.add("inside");moveLight(f);f.until=Date.now()+9000+Math.random()*9000;drawGlow();return}
  f.spot=w.to;f.el.style.zIndex=Math.round(w.to.z||f.y);settle(f);
}
// où aller ensuite
function choose(f){
  // un sauvage repart dans la forêt après son repas, la gamelle est vide ; s'il se sent chez lui, il traîne un peu dans l'herbe d'abord
  if(f.wild){f.food=null;drawBowl();if(!f.rest&&wildTrust(f.id)>=2){const g=SPOTS.filter(s=>!taken(s)&&!s.bowl&&!s.lamp&&!s.obj&&!s.deco&&!s.cov);if(g.length){f.rest=1;return g[Math.floor(Math.random()*g.length)]}}return "edge"}
  const free=SPOTS.filter(s=>!taken(s)&&s!==f.spot&&!s.bowl);
  if(scn.rain){
    const cov=free.filter(s=>s.cov);
    if(f.spot&&f.spot.cov)return Math.random()<.85?null:cov[0]||null;
    if(cov.length)return cov[Math.floor(Math.random()*cov.length)];
    // le renard d'une petite envie reste dehors, même mouillé : sinon on ne peut plus le toucher
    if(envWants(f.id)){const o=free.filter(s=>!s.lamp&&!s.obj);return o[Math.floor(Math.random()*o.length)]||null}
    return "door";
  }
  if(phaseNow()==="nuit"&&houseOpen()&&!isTarget(f.id)&&Math.random()<.35)return "door"; // la nuit, on rentre dormir près du feu (maison.js)
  if(f.id==="luciole"&&dark()){const l=free.find(s=>s.lamp&&!scn.lamps[s.lamp]);if(l)return l}
  // de temps en temps, un renard va grignoter à la gamelle quand il y a des croquettes
  if(R.bowl&&R.bowl.type==="croquettes"&&!taken(SPOT.bowl)&&Math.random()<.25)return SPOT.bowl;
  // son objet préféré l'attire souvent (deco.js), les autres objets du refuge aussi
  const fav=free.find(s=>s.fav===f.id);if(fav&&!isTarget(f.id)&&Math.random()<((R.cp||{})[fav.deco]?.5:.95))return fav; // pas encore trouvé : il y file
  const ob=free.filter(s=>s.obj);if(ob.length&&!objOf(f.spot)&&!isTarget(f.id)&&Math.random()<.25)return ob[Math.floor(Math.random()*ob.length)];
  const pool=free.filter(s=>(!s.lamp||f.id==="luciole")&&!s.obj);
  return pool[Math.floor(Math.random()*pool.length)]||null;
}
// le renard attendu par l'histoire vient attendre au milieu de la clairière, bien en vue, même sous la pluie (Joffray, 03/11/2026 :
// « va voir Pain d'épice », et il n'était nulle part : rentré dans la maison, caché dans un objet ou pas encore dans la scène)
function waitSpot(f){const ok=SPOTS.filter(s=>(!taken(s)||s===f.spot)&&!s.bowl&&!s.lamp&&!s.obj&&!s.deco&&!s.via);
  const cov=scn.rain?ok.filter(s=>s.cov):[],L=cov.length?cov:ok;return L.sort((a,b)=>Math.hypot(a.x-200,a.y-330)-Math.hypot(b.x-200,b.y-330))[0]||SPOT.g3}
function storyWait(){const c=cur();if(!c||!c.b||gameOn)return;const id=c.b.at;if(!FOX[id]||!isRes(id)||isHidden(id))return;
  let f=foxes.find(x=>x.id===id&&!x.wild);
  if(!f){f=makeFox(id,null);goTo(f,waitSpot(f));return}
  if(f.walk)return;
  if(f.inside){f.inside=false;f.el.classList.remove("inside");f.x=DOOR.x;f.y=DOOR.y;goTo(f,waitSpot(f));drawGlow();return}
  if(!f.spot||f.spot.obj||f.spot.deco||f.spot.via||f.spot.lamp)goTo(f,waitSpot(f))}
function tick(){
  const now=Date.now();storyWait();
  for(const f of foxes.slice()){
    if(f.walk){const t=Math.min(1,(now-f.walk.t0)/f.walk.dur);f.el.style.zIndex=Math.round(f.walk.from.y+(f.walk.goal.y-f.walk.from.y)*t);if(t>=1)arrive(f);continue}
    // pendant un dialogue, personne ne change de place (Joffray : Grelot et Petit Pois partaient au milieu de la conversation) ;
    // seules les scènes font bouger les renards (actGo, actIn…), et ceux qui marchaient finissent leur trajet
    if(!$("talk").hidden){if(!f.inside)f.until=Math.max(f.until,now+4000);continue}
    // un renard attendu par l'histoire ressort même sous la pluie, puis ne bouge plus
    if(f.inside){if(isHidden(f.id))continue;if((!scn.rain||isTarget(f.id)||envWants(f.id))&&now>f.until){const sp=choose({...f,spot:null});if(sp&&sp!=="door"){f.inside=false;f.el.classList.remove("inside");f.x=DOOR.x;f.y=DOOR.y;goTo(f,sp);drawGlow()}}continue}
    if(now>f.until&&(isTarget(f.id)||envHold(f)||storyStay(f.id))){f.until=now+5000;continue}
    // sous le choc après l'arrivée de la bande de Balafre : ils ne bougent plus jusqu'à la fin de la bataille (noel.js)
    if(f.shock){if((R.beat.balafre||0)<2){f.until=now+5000;continue}f.shock=0}
    // la bande reste plantée devant la boule cassée jusqu'à la bataille (avant, elle repartait sur le perron au bout de 30 s)
    if(["balafre","filou","radar"].includes(f.id)&&!f.wild&&noelOn()&&!storyDone("balafre")&&(R.beat.balafre>=1&&R.beat.balafre<=4||typeof adieuxWait==="function"&&adieuxWait()||typeof bandeOn!=="undefined"&&bandeOn&&!(R.beat.balafre>0)||bandIncog())){f.until=now+5000;continue} // et pendant la scène du chocolat chaud (4)
    // pendant le record, personne ne bouge, même ceux qui n'ont pas de place de spectateur (Joffray : Paillette n'arrêtait pas de bouger)
    if(typeof gardenCleared==="function"&&gardenCleared()&&!f.wild&&f.id!=="bouleneige"&&!(R.beat.balafre>0)&&!(typeof bandMove!=="undefined"&&bandMove&&BAND.includes(f.id))){f.until=now+5000;continue}
    if(f.spot&&!f.spot.via&&!f.inside&&inObst(f)&&!f.wild&&f.id!=="bouleneige"){const sp=choose(f);if(sp){goTo(f,sp);continue}} // assis là où la boule vient d'apparaître : il se pousse
    // et même si le jeu a été fermé entre l'arrivée de la bande et la bataille : tout le refuge reste sous le choc
    if(R.beat.balafre===1&&noelOn()&&!f.wild&&!["balafre","filou","radar","bouleneige"].includes(f.id)&&!storyDone("balafre")){
      if(!f.walk&&f.expr!=="surprise"&&f.expr!=="sad"){f.pose="sit";f.expr=f.id.length%2?"surprise":"sad";draw(f)}f.until=now+5000;continue}
    if(now>f.until){const sp=choose(f);if(sp)goTo(f,sp);else f.until=now+5000}
  }
  const f1=Math.floor(now/200)%2===1;for(const f of foxes)if(f.walk)f.el.classList.toggle("f1",f1);
}
// remet la scène d'accord avec la sauvegarde (nouvel arrivant, groupe qui change)
function syncFoxes(){
  const want=presentIds(),keep=typeof bandExtra==="function"?bandExtra():[]; // la bande incognito (noel.js) se place toute seule
  for(const f of foxes.slice())if(!f.wild&&!f.walk&&!want.includes(f.id)&&!keep.includes(f.id))removeFox(f);
  const free=()=>SPOTS.filter(s=>!taken(s)&&!s.bowl&&!s.lamp&&!s.obj);
  for(const id of want)if(!foxes.some(f=>f.id===id)){const fs=free();makeFox(id,fs[Math.floor(Math.random()*fs.length)]||SPOT.g3)}
}
// un sauvage vient manger pendant qu'on regarde
function wildVisit(id,food,near){
  if(typeof gardenCleared==="function"&&gardenCleared())return; // pas pendant le record de Boule-de-Neige (gamelle rangée)
  const f=makeFox(id,null,{wild:true});f.food=food;drawBowl();
  // un inconnu du lot 3 va droit à son objet (le carton, la tente, le hamac)
  const sp=near&&(OBJS[near]?OBJS[near].spot:SPOTS.find(s=>s.deco===near));if(sp&&SPOT[sp.id]&&!taken(sp)){setTimeout(()=>goTo(f,sp),60);return}
  if(taken(SPOT.bowl)){const o=foxes.find(x=>x.spot===SPOT.bowl&&!x.wild);if(o)o.until=0}
  setTimeout(()=>goTo(f,SPOT.bowl),60);
}
function rainChanged(){
  for(const f of foxes)if(!f.walk&&!f.inside&&!f.wild&&(scn.rain?!(f.spot&&f.spot.cov):Math.random()<.5))f.until=Date.now()+Math.random()*1500;
  if(scn.rain)startRain();
  decoRefresh("fontaine");
  drawGlow();drawPills();
}
