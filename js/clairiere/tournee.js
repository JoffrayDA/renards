/* La veille de Noël (histoire de Barbe-Neige, 03/11/2026, Joffray : « faut que ça claque ») : le traîneau sans renne s'écrase devant
   la maison, on retrouve le marteau, Copeau répare le patin, on fait la tournée des maisons (jeu tournee), et Barbe-Neige et Ramure
   livrent en dernier un énorme cadeau chez nous : la boule à neige de la clairière (objet de la maison, jamais en boutique). */
const noWob=s=>s.replace(/ ?filter="url\(#wobble\)"/g,"");
// le traîneau, patins à plat en (0,0), tourné vers la droite ; riders : qui est dedans, ram : Ramure devant, broken : le patin cassé
function sleighArt(o={}){const fox=(id,x,y,w,op)=>`<g transform="translate(${x} 0) scale(-1 1)">${noWob(foxAt(id,0,y,w,op||{pose:"happy"}))}</g>`;
  const run=o.broken?"M-58 -4 H-6 L8 2 M16 -10 L34 -2 Q52 -6 50 -20":"M-58 -4 H42 Q60 -4 58 -20 Q56 -30 46 -25";
  return `<svg viewBox="-80 -112 ${o.ram?260:170} 124" aria-hidden="true" style="display:block;width:100%;overflow:visible">
    ${o.ram?`<path d="M36 -44 Q70 -34 104 -28" fill="none" stroke="#8a5a3a" stroke-width="3"/>${fox("ramure",128,-2,84,{pose:"walk",frame:1})}`:""}
    <path d="${run}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="${run}" fill="none" stroke="#f2c75c" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M-42 -4 V-18 M-8 -4 V-18 M26 -4 V-18" stroke="${INK}" stroke-width="3"/>
    <g stroke="${INK}" stroke-width="2.6" stroke-linejoin="round">${/* la hotte de Barbe-Neige, pleine à craquer (Joffray : pas deux carrés) */""}
      <rect x="-50" y="-112" width="16" height="14" rx="2" fill="#7cb8e0" transform="rotate(-14 -42 -105)"/><rect x="-30" y="-110" width="14" height="13" rx="2" fill="#f2c45a" transform="rotate(12 -23 -103)"/><path d="M-40 -118 l2 9 M-26 -116 l-1 9" stroke="#e2445e" stroke-width="3"/>
      <path d="M-62 -42 Q-74 -70 -60 -94 Q-52 -106 -40 -104 Q-26 -108 -16 -96 Q-4 -76 -12 -42Z" fill="#9a4a3a"/>
      <path d="M-58 -94 Q-38 -86 -18 -96" fill="none" stroke="#f2c45a" stroke-width="3.4"/><path d="M-36 -90 q-8 10 -4 18 M-36 -90 q8 9 6 17" fill="none" stroke="#f2c45a" stroke-width="2.6"/></g>
    <path d="M-60 -60 Q-62 -78 -54 -88" fill="none" stroke="#c46a52" stroke-width="3" stroke-linecap="round"/><path d="M-50 -66 l3 3 M-26 -70 l3 3 M-44 -54 l3 3" stroke="#7a3428" stroke-width="2" stroke-linecap="round"/>
    ${o.empty?"":fox("barbeneige",4,-30,58)}${o.me?fox("roussette",-26,-30,50):""}
    <path d="M-60 -18 V-66 Q-60 -76 -50 -72 L-40 -42 H22 Q32 -42 38 -56 Q44 -70 56 -64 Q60 -42 48 -26 Q42 -18 30 -18Z" fill="#d9584e" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-56 -28 H40" stroke="#f2c75c" stroke-width="4"/>${[-44,-16,12].map(x=>`<circle cx="${x}" cy="-35" r="3" fill="#f2c75c"/>`).join("")}<circle cx="54" cy="-58" r="3.6" fill="#f2c75c" stroke="${INK}" stroke-width="1.6"/></svg>`}
const giftSVG=(c="#e2445e",r="#f7d77a")=>`<rect x="-9" y="-8" width="18" height="16" rx="2" fill="${c}" stroke="${INK}" stroke-width="2"/><path d="M0 -8 V8" stroke="${r}" stroke-width="4"/><path d="M0 -8 q-8 -8 -9 -1 q4 3 9 1 q8 -8 9 -1 q-4 3 -9 1" fill="${r}" stroke="${INK}" stroke-width="1.4"/>`;

/* ---------- le jeu : la tournée ---------- */
// refait le 03/11/2026 (Joffray : « on comprend pas ce qu'il faut faire ») : le traîneau vole tout seul ; une ligne en pointillés montre où
// tombera le cadeau ; on touche l'écran quand il passe au-dessus de la cheminée signalée par la flèche. 3 ratés : on recommence la tournée.
// Tout au bout, le grand sapin de la clairière : même geste pour y poser l'étoile.
GAMES.tournee=function(g,A){const sv=A.sv,N=g.n||7,SXL=118,SY=Math.max(-EXT+120,150),ids=Object.keys(R.res).filter(i=>FOX[i]&&!["barbeneige","ramure"].includes(i));
  const COL=["#d98a5c","#a9785a","#c97f6a","#8d7ba8","#7a9a8a"];let st,scroll,left,miss,items,lastX,bob=0,done=0,spd,fall=[];
  sv.innerHTML=`<defs><linearGradient id="tkS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121a44"/><stop offset=".65" stop-color="#3b3a78"/><stop offset="1" stop-color="#7a6aa0"/></linearGradient>
    <radialGradient id="tkG"><stop offset="0" stop-color="#fff6c0"/><stop offset="1" stop-color="#ffe680" stop-opacity="0"/></radialGradient></defs>
    <rect y="${-EXT}" width="400" height="${H}" fill="url(#tkS)"/>
    ${Array.from({length:50},(_,i)=>`<circle cx="${(i*83)%400}" cy="${-EXT+((i*57)%(EXT+330))}" r="${1+i%2*.8}" fill="#fff" opacity="${.4+(i%3)*.25}"/>`).join("")}
    <circle cx="330" cy="${SY-40}" r="28" fill="#fff4cc"/><circle cx="330" cy="${SY-40}" r="70" fill="url(#tkG)" opacity=".5"/>
    <g id="tkH"></g><g id="tkW"></g><path id="tkAim" d="M${SXL} ${SY+6} V470" stroke="#fff6c0" stroke-width="3" stroke-dasharray="4 9" stroke-linecap="round" opacity=".55"/><g id="tkF"></g><g id="tkSl"></g><g id="tkN"></g>`;
  const $$=q=>sv.querySelector(q),hills=$$("#tkH"),w=$$("#tkW"),fx=$$("#tkF"),sl=$$("#tkSl"),flakes=$$("#tkN"),aim=$$("#tkAim");
  hills.innerHTML=[0,1].map(k=>`<path transform="translate(${k*800} 0)" d="M0 480 V410 Q100 360 220 405 T430 385 T640 405 T800 410 V480Z" fill="#2b2f60"/>`).join("");
  // le traîneau : le point de chute (sous la hotte) est en (SXL, SY)
  sl.innerHTML=`<g transform="translate(-58 -82) scale(.66)">${sleighArt({ram:1,me:1}).replace(/^<svg/,`<svg x="-30" y="-10" width="240" height="114"`)}</g>`;
  const fl=Array.from({length:26},(_,i)=>({x:(i*61)%400,y:-EXT+((i*97)%H),r:1.4+i%3,el:mk(flakes,"circle",{fill:"#fff",opacity:.8})}));fl.forEach(f=>f.el.setAttribute("r",f.r));
  // une maison : sa cheminée est en (x+24, cy) ; une flèche qui sautille montre la prochaine
  const house=(x,cy,c)=>{const y=cy+34,id=ids.length?ids[Math.floor(Math.random()*ids.length)]:"petitpois";
    return grp(w,`<rect x="${x-54}" y="${y+40}" width="108" height="${480-y-40}" fill="${c}" stroke="${INK}" stroke-width="3"/><rect x="${x-18}" y="${y+56}" width="36" height="32" rx="5" fill="#2a2850" stroke="${INK}" stroke-width="2.6"/>
      <g class="lit" opacity="0"><rect x="${x-18}" y="${y+56}" width="36" height="32" rx="5" fill="#ffe08a" stroke="${INK}" stroke-width="2.6"/>${noWob(faceAt(id,x,y+72,30))}</g>
      <path d="M${x-72} ${y+44} L${x} ${y-14} L${x+72} ${y+44}Z" fill="#a0463e" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M${x-72} ${y+44} L${x} ${y-14} L${x+72} ${y+44} Q${x+46} ${y+34} ${x+30} ${y+24} Q${x+6} ${y+34} ${x-14} ${y+18} Q${x-34} ${y+42} ${x-72} ${y+44}Z" fill="#fff" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="${x+14}" y="${cy}" width="20" height="${Math.max(10,y+20-cy)}" fill="#9a6a58" stroke="${INK}" stroke-width="3"/><rect x="${x+10}" y="${cy-5}" width="28" height="9" rx="3" fill="#fff" stroke="${INK}" stroke-width="2.4"/>
      <g class="arw"><path d="M${x+24} ${cy-14} l-11 -14 h7 v-14 h8 v14 h7Z" fill="#ffe27a" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/></g>`)};
  const bigtree=(x,y)=>grp(w,`${[0,1,2,3,4,5].map(i=>`<path d="M${x} ${y+i*58} L${x-(40+i*22)} ${y+78+i*58} H${x+40+i*22}Z" fill="#2c5f46" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${[-1,1].map(s=>`<circle cx="${x+s*(18+i*11)}" cy="${y+66+i*58}" r="6" fill="${["#e2445e","#7cb8e0","#f2c45a"][(i+s+3)%3]}" stroke="${INK}" stroke-width="1.8"/>`).join("")}`).join("")}
    <g class="tst" opacity="0" transform="translate(${x} ${y-8})"><circle r="70" fill="url(#tkG)"/><path d="M0 -24 L6 -7 L24 -6 L10 5 L14 23 L0 12 L-14 23 L-10 5 L-24 -6 L-6 -7Z" fill="#ffe27a" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/></g>
    <g class="arw"><path d="M${x} ${y-14} l-11 -14 h7 v-14 h8 v14 h7Z" fill="#ffe27a" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/></g>`);
  const addHouse=()=>{const cy=300+Math.random()*60,x=lastX+(items.length?300:440);items.push({k:"h",x,cx:x+24,cy,el:house(x,cy,COL[Math.floor(Math.random()*COL.length)])});lastX=x};
  const finale=()=>{const x=lastX+460,y=Math.max(SY+90,200);items.push({k:"t",x,cx:x,cy:y,el:bigtree(x,y)});lastX=x};
  const next=()=>items.find(i=>!i.done&&!i.gone);
  const say=t=>A.say(t||(left>0?`Plus que ${left} maison${left>1?"s":""} ! Touche l'écran au-dessus de la cheminée.`:"La dernière maison : la tienne ! Lâche l'étoile au-dessus du sapin !"));
  const reset=()=>{w.innerHTML="";fx.innerHTML="";fall=[];items=[];lastX=400;scroll=0;left=N;miss=0;done=0;spd=120;st="play";for(let i=0;i<N;i++)addHouse();
    say("Touche l'écran quand le traîneau passe au-dessus de la cheminée (la flèche) : le cadeau tombe dedans !")};
  const rate=t=>{miss++;A.sfx("bad");try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
    if(miss>=3){st="lost";A.sfx("lose");A.say("Trois ratés : Barbe-Neige reprend la tournée du début !");A.later(reset,1700);return}
    A.say(`${t} Encore ${3-miss} raté${3-miss>1?"s":""} permis.`)};
  // lâcher : un cadeau (ou l'étoile) tombe tout droit ; il entre s'il arrive au-dessus de la cheminée
  A.tap=()=>{if(st!=="play"||fall.length)return;const it=next(),star=!!it&&it.k==="t";
    const e=grp(fx,star?`<path d="M0 -16 L4 -5 L16 -4 L7 3 L10 15 L0 8 L-10 15 L-7 3 L-16 -4 L-4 -5Z" fill="#ffe27a" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`:giftSVG(["#e2445e","#7cb8e0","#8fca7a","#c9a0ec"][done%4]));
    fall.push({x:scroll+SXL,y:SY+10,t:0,e,it,star});A.sfx("whoosh")};
  A.dbg=()=>({st,scroll,left,miss,sled:SXL,falling:fall.length,items:items.filter(i=>!i.gone&&!i.done).map(i=>({k:i.k,x:i.cx-scroll,cy:i.cy}))});
  A.loop(dt=>{bob+=dt*5;if(st==="play"){scroll+=spd*dt;spd=Math.min(190,spd+dt*3)}
    w.setAttribute("transform",`translate(${(-scroll).toFixed(1)} 0)`);hills.setAttribute("transform",`translate(${(-(scroll*.25)%800).toFixed(1)} 0)`);
    sl.setAttribute("transform",`translate(${SXL} ${(SY+Math.sin(bob)*3).toFixed(1)})`);aim.setAttribute("opacity",fall.length?".2":".55");
    fl.forEach(f=>{f.x-=(spd*.45+f.r*20)*dt;f.y+=(24+f.r*10)*dt;if(f.x<0)f.x+=400;if(f.y>480)f.y=-EXT;f.el.setAttribute("cx",f.x.toFixed(0));f.el.setAttribute("cy",f.y.toFixed(0))});
    const nx=next();for(const it of items){const a=it.el&&it.el.querySelector(".arw");if(a){a.style.display=it===nx?"":"none";if(it===nx)a.setAttribute("transform",`translate(0 ${(Math.sin(bob*1.6)*5).toFixed(1)})`)}}
    for(const f of fall){f.t+=dt;f.y+=(80+f.t*460)*dt;f.e.setAttribute("transform",`translate(${(f.x-scroll).toFixed(1)} ${f.y.toFixed(1)})${f.star?` rotate(${(f.t*300).toFixed(0)})`:""}`);
      const it=f.it,tg=it?it.cy:470;if(f.y<tg)continue;f.dead=1;f.e.remove();if(st!=="play")continue;
      if(it&&!it.gone&&Math.abs(f.x-it.cx)<(f.star?24:20)){it.done=1;it.el.querySelector(".arw")?.remove();
        if(f.star){st="won";spd=40;it.el.querySelector(".tst").setAttribute("opacity",1);A.win(g.win||"L'étoile brille en haut du sapin !");continue}
        done++;left--;A.sfx("good",done);A.sfx("pop");it.el.querySelector(".lit").setAttribute("opacity",1);A.cheer(["SUPER !","BRAVO !","PILE DEDANS !"][done%3]);
        if(!left)finale();say()}
      else rate(f.star?"L'étoile est tombée à côté !":"Raté, à côté de la cheminée !")}
    fall=fall.filter(f=>!f.dead);
    if(st!=="play")return;
    // une maison passée sans cadeau : ratée, elle revient plus loin
    for(const it of items)if(!it.done&&!it.gone&&it.cx-scroll<SXL-70&&!fall.some(f=>f.it===it)){it.gone=1;it.el.querySelector(".arw")?.remove();
      if(it.k==="t"){finale();rate("Le sapin est passé ! Ramure refait un tour.")}else{addHouse();rate("Une maison oubliée ! Elle revient plus loin.")}}
    for(const it of items)if(it.el&&it.cx-scroll<-260){it.el.remove();it.el=null}
    items=items.filter(i=>i.el)});
  reset()};

/* ---------- le jeu de Ramure : la clochette sur la glace ---------- */
// Joffray trouvait la recherche sous la neige « nulle » : la clochette glisse sur la mare gelée, on guide Ramure du doigt (il patine :
// il glisse et met du temps à tourner) ; l'attraper 3 fois, de plus en plus vite ; deux trous dans la glace (plouf, il repart du bord).
GAMES.skate=function(g,A){const sv=A.sv,N=g.n||3,CY=-EXT+H/2+10,RX=172,RY=Math.min(215,H/2-60);
  let st="play",p,v,b,bv,got=0,down=false,tx=0,ty=0,holes=[],t=0,splash=0;
  sv.innerHTML=`<defs><radialGradient id="skI" cx=".45" cy=".4" r=".75"><stop offset="0" stop-color="#eef8fd"/><stop offset=".7" stop-color="#cfe7f4"/><stop offset="1" stop-color="#a9d0e6"/></radialGradient></defs>
    <rect y="${-EXT}" width="400" height="${H}" fill="#f4f8fc"/>${Array.from({length:30},(_,i)=>`<circle cx="${(i*137)%400}" cy="${-EXT+(i*89)%H}" r="${1.5+i%3}" fill="#fff"/>`).join("")}
    <ellipse cx="200" cy="${CY+8}" rx="${RX+16}" ry="${RY+14}" fill="#fff" stroke="${INK}" stroke-width="3"/>
    <ellipse cx="200" cy="${CY}" rx="${RX}" ry="${RY}" fill="url(#skI)" stroke="${INK}" stroke-width="3"/>
    ${[[110,CY-60,60],[250,CY+40,70],[160,CY+110,50],[280,CY-110,44]].map(([x,y,l])=>`<path d="M${x} ${y} l${l*.4} ${l*.15} l${l*.3} -${l*.2} M${x+l*.4} ${y+l*.15} l${l*.1} ${l*.3}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>`).join("")}
    <g id="skH"></g><g id="skT"></g><g id="skB"></g><g id="skR"></g>`;
  const $$=q=>sv.querySelector(q),gH=$$("#skH"),gT=$$("#skT"),gB=$$("#skB"),gR=$$("#skR");
  const inside=(x,y,m=0)=>((x-200)/(RX-m))**2+((y-CY)/(RY-m))**2<1;
  const rnd=m=>{for(;;){const x=200+(Math.random()*2-1)*RX,y=CY+(Math.random()*2-1)*RY;if(inside(x,y,m))return {x,y}}};
  gB.innerHTML=`<g transform="scale(1.15)">${ITEM.bell}</g>`;
  const fx=(on,frame)=>noWob(foxAt("ramure",0,0,74,{pose:on?"walk":"sit",frame})).replace(/^<svg/,"<svg");
  const start=()=>({x:200,y:CY+RY-40});
  const placeBell=()=>{let q;do{q=rnd(40)}while(Math.hypot(q.x-p.x,q.y-p.y)<150);b=q;const a=Math.random()*6.28,sp=95+got*55;bv={x:Math.cos(a)*sp,y:Math.sin(a)*sp}};
  const reset=()=>{p=start();v={x:0,y:0};got=0;st="play";holes=[];
    while(holes.length<2){const q=rnd(50);if(Math.hypot(q.x-p.x,q.y-p.y)>110&&holes.every(h=>Math.hypot(h.x-q.x,h.y-q.y)>120))holes.push({...q,r:24})}
    gH.innerHTML=holes.map(h=>`<ellipse cx="${h.x.toFixed(0)}" cy="${h.y.toFixed(0)}" rx="${h.r+6}" ry="${(h.r+6)*.7}" fill="#fff" stroke="${INK}" stroke-width="2.4"/><ellipse cx="${h.x.toFixed(0)}" cy="${(h.y+1).toFixed(0)}" rx="${h.r}" ry="${h.r*.66}" fill="#2f5f86" stroke="${INK}" stroke-width="2"/><path d="M${(h.x-10).toFixed(0)} ${(h.y-3).toFixed(0)} q6 -4 12 0" stroke="#7fb6dc" stroke-width="2" fill="none"/>`).join("");
    placeBell();clk.reset();A.say(g.say||"La clochette glisse sur la glace ! Guide Ramure du doigt pour l'attraper. Attention aux trous !")};
  const clk=A.clock(g.time||19,()=>{st="lost";A.say(`Trop tard ! ${got} sur ${N}… On recommence !`);A.later(reset,1500)});
  drag(A,(pt,d)=>{down=d;tx=pt.x;ty=pt.y});
  A.loop(dt=>{t+=dt;if(st!=="play"&&st!=="splash")return;
    if(st==="splash"){splash-=dt;if(splash<=0){p=start();v={x:0,y:0};st="play"}}
    else{if(down){const dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy)||1;if(d>8){v.x+=dx/d*560*dt;v.y+=dy/d*560*dt}}
      v.x*=1-.55*dt;v.y*=1-.55*dt;const sp=Math.hypot(v.x,v.y);if(sp>380){v.x*=380/sp;v.y*=380/sp}
      p.x+=v.x*dt;p.y+=v.y*dt;
      if(!inside(p.x,p.y,18)){const ang=Math.atan2((p.y-CY)/(RY-18),(p.x-200)/(RX-18));p.x=200+Math.cos(ang)*(RX-19);p.y=CY+Math.sin(ang)*(RY-19);const nx=Math.cos(ang),ny=Math.sin(ang),dot=v.x*nx+v.y*ny;if(dot>0){v.x=(v.x-2*dot*nx)*.55;v.y=(v.y-2*dot*ny)*.55;A.sfx("knock")}}
      for(const h of holes)if(Math.hypot(p.x-h.x,(p.y-h.y)/.7)<h.r){st="splash";splash=1.1;A.sfx("splash");A.say("Plouf ! Ramure est passé dans un trou. Il repart du bord…");try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}break}}
    // la clochette glisse, tourne un peu, rebondit sur le bord
    if(Math.random()<dt*.8){const a=Math.atan2(bv.y,bv.x)+(Math.random()-.5)*1.4,s=Math.hypot(bv.x,bv.y);bv={x:Math.cos(a)*s,y:Math.sin(a)*s}}
    b.x+=bv.x*dt;b.y+=bv.y*dt;if(!inside(b.x,b.y,22)){const ang=Math.atan2((b.y-CY)/(RY-22),(b.x-200)/(RX-22)),nx=Math.cos(ang),ny=Math.sin(ang),dot=bv.x*nx+bv.y*ny;b.x=200+nx*(RX-23);b.y=CY+ny*(RY-23);if(dot>0){bv.x-=2*dot*nx;bv.y-=2*dot*ny}}
    gB.setAttribute("transform",`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${(Math.sin(t*9)*14).toFixed(0)})`);
    const moving=Math.hypot(v.x,v.y)>30,fr=Math.floor(t*6)%2;gR.innerHTML=`<g transform="translate(${p.x.toFixed(1)} ${(p.y+(st==="splash"?14:0)).toFixed(1)})${v.x<0?" scale(-1 1)":""}" opacity="${st==="splash"?.35:1}">${fx(moving,fr)}</g>`;
    if(st==="play"&&Math.hypot(p.x-b.x,p.y-30-b.y)<40){got++;A.sfx("gling");A.sfx("good",got);
      if(got>=N){st="won";A.win(g.win||"Gling ! La clochette !");return}A.cheer(got===N-1?"ENCORE UNE !":"ATTRAPÉE !");A.say(`${got} sur ${N} ! Elle repart encore plus vite…`);placeBell()}});
  reset()};

/* ---------- la boule à neige : l'énorme cadeau ---------- */
// la clairière en tout petit, sous verre (big : avec les renards et la neige qui tombe)
function globeArt(big){const fl=big?Array.from({length:22},(_,i)=>{const x=-58+(i*37)%116,d=3+i%4;return `<circle cx="${x}" r="${1.4+i%3*.6}" fill="#fff"><animate attributeName="cy" from="-112" to="-30" dur="${d}s" begin="-${(i*.7).toFixed(1)}s" repeatCount="indefinite"/></circle>`}).join(""):[[-30,-90],[8,-104],[32,-78],[-14,-64],[22,-54]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join("");
  return `<defs><clipPath id="glc${big?1:0}"><circle cy="-66" r="58"/></clipPath><radialGradient id="glg${big?1:0}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#3b4a8a"/><stop offset="1" stop-color="#1a2358"/></radialGradient></defs>
    <path d="M-44 0 L-36 -20 H36 L44 0Z" fill="#b9814a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-38 -9 H38" stroke="#f2c45a" stroke-width="3.4"/>
    <circle cy="-66" r="58" fill="url(#glg${big?1:0})"/>
    <g clip-path="url(#glc${big?1:0})"><path d="M-62 -34 Q0 -50 62 -34 V0 H-62Z" fill="#f6f9fc"/>
      <path d="M-4 -50 L12 -66 L28 -50 V-34 H-4Z" fill="#a9785a" stroke="${INK}" stroke-width="2"/><path d="M-9 -49 L12 -70 L33 -49Z" fill="#fff" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><rect x="8" y="-46" width="8" height="12" fill="#ffe08a" stroke="${INK}" stroke-width="1.4"/>
      ${[0,1,2].map(i=>`<path d="M-28 ${-92+i*14} L${-38-i*5} ${-74+i*14} H${-18+i*5}Z" fill="#2f6a4c" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`).join("")}
      <path d="M-28 -102 l2.4 5.6 l6 .4 l-4.6 3.8 l1.6 6 l-5.4 -3.2 l-5.4 3.2 l1.6 -6 l-4.6 -3.8 l6 -.4Z" fill="#ffe27a" stroke="${INK}" stroke-width="1.4"/>
      ${big?["petitpois","roussette","ramure"].map((id,i)=>noWob(foxAt(id,-22+i*22,-24+(i%2)*2,26))).join(""):`<circle cx="-14" cy="-32" r="5" fill="#8fca7a" stroke="${INK}" stroke-width="1.4"/><circle cx="4" cy="-30" r="5" fill="#f39a5c" stroke="${INK}" stroke-width="1.4"/>`}
      ${fl}</g>
    <circle cy="-66" r="58" fill="none" stroke="${INK}" stroke-width="3.4"/><path d="M-40 -88 Q-30 -112 -6 -116" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>`}
DECO.globe={name:"La boule à neige de la clairière",noel:1,home:1,w:58,h:128,desc:"Le cadeau de Barbe-Neige et Ramure : ton refuge en tout petit, ton sapin, ton étoile. Il y neige toute l'année.",
  art:L=>`${dSh(40)}${globeArt(0)}`};

// on secoue l'énorme cadeau trois fois, il s'ouvre, la boule à neige sort
function openBigGift(done){const o=document.createElement("div");o.className="bgift";
  o.innerHTML=`<div class="bgrays"></div><button class="bgbox" type="button" aria-label="Ouvrir le cadeau"><svg viewBox="-70 -90 140 170" aria-hidden="true"><g class="bglid"><rect x="-58" y="-36" width="116" height="22" rx="4" fill="#ef5c70" stroke="${INK}" stroke-width="3.4"/><path d="M0 -36 V-14" stroke="#f7d77a" stroke-width="16"/><path d="M0 -38 q-34 -32 -38 -4 q16 12 38 4 q34 -32 38 -4 q-16 12 -38 4" fill="#f7d77a" stroke="${INK}" stroke-width="3"/></g><rect x="-50" y="-14" width="100" height="84" rx="5" fill="#e2445e" stroke="${INK}" stroke-width="3.4"/><path d="M0 -14 V70" stroke="#f7d77a" stroke-width="16"/></svg></button>
    <div class="bgtxt"><b>Vas-y, ouvre !</b><span>Touche le cadeau.</span></div>`;
  $("scene").parentNode.appendChild(o);let n=0;const box=o.querySelector(".bgbox"),txt=o.querySelector(".bgtxt");
  box.onpointerdown=()=>{if(n>=3)return;n++;try{MUSIC.sfx("knock",n)}catch(e){}box.animate([{transform:"rotate(0) scale(1)"},{transform:`rotate(-${4+n*3}deg) scale(1.05)`},{transform:`rotate(${4+n*3}deg) scale(1.05)`},{transform:"rotate(0) scale(1)"}],{duration:360});
    if(n<3){txt.innerHTML=`<b>${n===1?"Ça bouge là-dedans…":"Encore !"}</b><span>Touche le cadeau.</span>`;return}
    try{MUSIC.sfx("win")}catch(e){}o.classList.add("open");
    box.querySelector(".bglid").animate([{transform:"translate(0,0) rotate(0)"},{transform:"translate(90px,-260px) rotate(50deg)",opacity:0}],{duration:700,easing:"ease-out",fill:"forwards"});box.animate([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(160px)"}],{duration:800,fill:"forwards"});
    for(let i=0;i<40;i++){const c=document.createElement("i");c.className="bgconf";const a=Math.random()*6.28,r=120+Math.random()*260;c.style.background=["#ffe27a","#ef5c70","#9ec3ef","#8fca7a","#fff"][i%5];o.appendChild(c);c.animate([{transform:"translate(-50%,-50%)",opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r+120}px)) rotate(${i*40}deg)`,opacity:0}],{duration:1500+i*20,easing:"cubic-bezier(.1,.7,.3,1)",fill:"forwards"})}
    setTimeout(()=>{const g=document.createElement("div");g.className="bgglobe";g.innerHTML=`<svg viewBox="-70 -128 140 132" aria-hidden="true">${globeArt(1)}</svg>`;o.insertBefore(g,txt);g.animate([{transform:"scale(.1) translateY(160px)",opacity:0},{transform:"scale(1.1)",opacity:1,offset:.75},{transform:"scale(1)",opacity:1}],{duration:900,easing:"ease-out"});
      txt.innerHTML=`<b>La boule à neige de la clairière</b><span>Ton refuge en tout petit, ton sapin, ton étoile. Il y neige toute l'année : pose-la dans ta maison.</span><div class="bgrew"><em>+10 clochettes</em><em>+500 pièces</em><em>+10 sucres d'orge</em></div><button class="btn" type="button">Joyeux Noël !</button>`;
      txt.querySelector("button").onclick=()=>{o.remove();try{MUSIC.want(clMusic())}catch(e){}done()}},750)};
  o.animate([{opacity:0},{opacity:1}],{duration:350})}
function bigGiftReward(){if(R.bigGift)return;R.bigGift=1;R.deco.inv.globe=(R.deco.inv.globe||0)+1;addBells(10);const b=bourse();b.sucres=(b.sucres||0)+10;(b.gift=b.gift||{}).coins=(b.gift.coins||0)+500;putBourse(b);deliverGifts();save();renderHud()}

/* ---------- le traîneau dans la scène ---------- */
const SLP={x:230,y:392},SLF={x:306,y:424}; // là où il s'écrase ; là où il se pose au retour de la tournée
let slEl=null,slMode=null,slOv=null,bgEl=null;
// le moment joué impose son état tant que R.beat n'a pas avancé (la scène du crash, le retour de la tournée)
const slBeat=()=>R.beat.barbeneige||0;
function slWant(){if(!noelOn()||storyDone("barbeneige"))return null;const b=slBeat();if(slOv&&slOv.b===b)return slOv.mode;return b===2||b===3?"broken":b===4?"fixed":null}
const slPos=m=>m==="back"?SLF:SLP;
function sleighSync(){const m=slWant();if(m!==slMode){slMode=m;if(slEl){slEl.remove();slEl=null}
    if(m){const p=slPos(m);slEl=document.createElement("div");slEl.className="sleighfx parked";slEl.style.cssText=pc(p.x,p.y)+`;width:${140/W*100}%;z-index:${p.y};transform:translate(-50%,-92%)${m==="broken"?" rotate(7deg)":""}`;slEl.innerHTML=sleighArt({broken:m==="broken",empty:1});$("actors").appendChild(slEl)}}
  const away=noelOn()&&!storyDone("barbeneige")&&slBeat()===5&&!(slOv&&slOv.b===5&&slOv.land);
  for(const id of ["barbeneige","ramure"]){const f=sF(id);if(f){f.el.style.display=away?"none":"";f.badge.style.display=away?"none":""}}}
setInterval(sleighSync,1000);setTimeout(sleighSync,0);
// un obstacle tant qu'il est garé (noel.js, noelObst)
// la zone du crash reste libre tant que le traîneau n'est pas tombé (Joffray : pas de renard dessous)
const CRASHZ={x:276,y:388,rx:118,ry:40},crashWait=()=>noelOn()&&!storyDone("barbeneige")&&slBeat()===1&&!crashHit;let crashHit=0;
const sleighObst=()=>{const L=crashWait()?[CRASHZ]:[];if(slMode){const p=slPos(slMode);L.push({x:p.x,y:p.y-6,rx:82,ry:24})}if(bgEl)L.push({x:BG.x,y:BG.y-6,rx:64,ry:22});return L};
// il traverse la scène : pts = [[x, y, angle], ...]
function sleighFly(pts,ms,o={}){const e=document.createElement("div");e.className="sleighfx";e.style.cssText=`width:${(o.ram?190:130)/W*100}%;z-index:906;left:0;top:0`;e.innerHTML=sleighArt(o);$("actors").appendChild(e);
  const a=e.animate(pts.map(([x,y,r=0])=>({left:`${x/W*100}%`,top:`${y/H*100}%`,transform:`translate(-50%,-90%) rotate(${r}deg)`})),{duration:ms,easing:o.ease||"linear",fill:"forwards"});try{MUSIC.sfx("whoosh")}catch(err){}
  a.onfinish=()=>{e.remove();o.then&&o.then()};return e}
function snowPoof(x,y,r=60){const p=document.createElement("div");p.className="ssplat";p.style.cssText=pc(x,y)+`;width:${r*3/W*100}%;z-index:907`;p.innerHTML=`<svg viewBox="-40 -30 80 60" aria-hidden="true" style="display:block;width:100%">${[[-24,4,14],[-8,-10,17],[12,-8,16],[26,6,13],[0,8,18]].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="${c}" fill="#fff" stroke="#cfdbea" stroke-width="1.2"/>`).join("")}</svg>`;$("scene").appendChild(p);setTimeout(()=>p.remove(),600);
  const s=$("scene");s.animate([{transform:"translateY(0)"},{transform:"translateY(5px)"},{transform:"translateY(-4px)"},{transform:"translateY(2px)"},{transform:"translateY(0)"}],{duration:380});try{MUSIC.sfx("splash");navigator.vibrate&&navigator.vibrate(90)}catch(e){}}
function foxDrop(id,x,y,pose,expr){if(!R.res[id]){R.res[id]={at:Date.now(),h:0,pet:""};save()}const f=sF(id)||makeFox(id,null);if(f.inside){f.inside=false;f.el.classList.remove("inside")}f.walk=null;f.el.style.display="";f.badge.style.display="";place(f,{id:"act-"+id,x,y,z:y,poses:[pose]});f.pose=pose;f.expr=expr;f.until=Date.now()+60000;draw(f)}
// le traîneau passe, de travers : personne pour le tirer
function sceneSkyPass(){bnMusic=1;try{MUSIC.want(clMusic())}catch(e){}setTimeout(()=>{try{MUSIC.sfx("sleighbad")}catch(e){}},200);sleighFly([[-90,150,-6],[60,110,8],[180,150,-10],[300,95,10],[490,140,-4]],2900)}
// il s'écrase devant la maison
function sceneCrash(){// ceux qui sont encore dans la zone s'écartent avant l'impact (puis la zone n'est plus gardée : Barbe-Neige y atterrit)
  setTimeout(()=>crashHit=1,1200);
  for(const f of foxes)if(!f.wild&&!f.walk&&!f.inside&&inObst(f,10)){const sp=choose(f);if(sp&&sp!=="door"){f.fast=1;goTo(f,sp)}}
  if(inObst(meF,10))meGo(meBeside(140,330),["up"],12000);
  sleighFly([[470,20,18],[350,190,24],[SLP.x+20,SLP.y-4,30]],1250,{ease:"ease-in",then:()=>{
    slOv={b:1,mode:"broken"};sleighSync();snowPoof(SLP.x,SLP.y-20,70);
    // boum, la musique s'arrête net, et Barbe-Neige est K.O., la tête en bas, les yeux en croix (Joffray)
    musHush=1;try{MUSIC.sfx("boom");MUSIC.want(clMusic())}catch(e){}
    foxDrop("barbeneige",SLP.x+96,SLP.y-18,"sit","ko");bnKO(1);
    setTimeout(()=>actNear("ramure","barbeneige","up"),250)}})}
// Barbe-Neige K.O. : retourné, des étoiles qui tournent (avec 0, il se remet sur ses pattes)
let bnDizzy=null;
function bnKO(on){clearInterval(bnDizzy);bnDizzy=null;if(on){const tw=()=>{try{MUSIC.sfx("dizzy")}catch(e){}};setTimeout(tw,500);bnDizzy=setInterval(tw,1500)} // les petits oiseaux tant qu'il est sonné
  const f=sF("barbeneige");if(!f)return;f.el.classList.toggle("upside",!!on);f.badge.style.visibility=on?"hidden":"";f.el.querySelector(".kostars")?.remove();
  if(on){const s=document.createElement("div");s.className="kostars";s.innerHTML=`<svg viewBox="-30 -12 60 24" aria-hidden="true">${[0,1,2].map(i=>`<path style="animation-delay:-${i*.4}s" d="M0 -5 l1.4 3.4 3.6 .4 -2.7 2.4 .8 3.6 -3.1 -1.9 -3.1 1.9 .8 -3.6 -2.7 -2.4 3.6 -.4z" fill="#ffe680" stroke="${INK}" stroke-width="1"/>`).join("")}</svg>`;f.el.appendChild(s)}
  else{f.pose="sit";f.expr="joy";draw(f)}}
// le retour : le traîneau passe avec Ramure, lâche l'énorme cadeau au milieu de la clairière et repart ; Barbe-Neige et Ramure sautent
// dans la neige, et tout le monde se met en rond autour du cadeau, ceux qui parlent devant (Joffray : on en voyait parler derrière)
const BG={x:200,y:380};
const giftBox=()=>`<svg viewBox="-70 -90 140 170" aria-hidden="true" style="display:block;width:100%"><rect x="-58" y="-36" width="116" height="22" rx="4" fill="#ef5c70" stroke="${INK}" stroke-width="3.4"/><path d="M0 -36 V-14" stroke="#f7d77a" stroke-width="16"/><path d="M0 -38 q-34 -32 -38 -4 q16 12 38 4 q34 -32 38 -4 q-16 12 -38 4" fill="#f7d77a" stroke="${INK}" stroke-width="3"/><rect x="-50" y="-14" width="100" height="84" rx="5" fill="#e2445e" stroke="${INK}" stroke-width="3.4"/><path d="M0 -14 V70" stroke="#f7d77a" stroke-width="16"/></svg>`;
function drawBigGift(){if(bgEl)return;bgEl=document.createElement("div");bgEl.className="sleighfx parked";bgEl.style.cssText=pc(BG.x,BG.y)+`;width:${118/W*100}%;z-index:${BG.y};transform:translate(-50%,-96%)`;
  bgEl.innerHTML=giftBox();$("actors").appendChild(bgEl)}
// le rond autour du cadeau : ceux qui parlent sur l'arc de devant, les autres derrière et sur les côtés
const RING_FRONT=["radar","filou","balafre","petitpois","me","barbeneige","ramure"];
function ringAround(){const cx=BG.x,cy=BG.y-8,rx=150,ry=64,now=Date.now();
  const front=RING_FRONT.filter(id=>id==="me"||sF(id)),back=foxes.filter(f=>!f.wild&&!RING_FRONT.includes(f.id)&&f.el.style.display!=="none").map(f=>f.id);
  const put=(id,a,i)=>{const x=Math.max(26,Math.min(374,cx+Math.cos(a)*rx)),y=Math.min(H-26,cy+Math.sin(a)*ry);
    if(id==="me"){meGo({x,y,face:cx},["sit"],60000);return}
    const f=sF(id);if(!f)return;if(f.inside){f.inside=false;f.el.classList.remove("inside");f.x=DOOR.x;f.y=DOOR.y}
    f.fast=1;goTo(f,{id:"ring"+i,x,y,poses:["sit"]});f.until=now+60000;setTimeout(()=>{if(!f.walk)f.el.classList.toggle("left",cx<f.x)},3200)};
  front.forEach((id,i)=>put(id,Math.PI*(.12+.76*(front.length>1?i/(front.length-1):.5)),i));
  back.forEach((id,i)=>put(id,Math.PI*(1.08+.84*(back.length>1?i/(back.length-1):.5)),10+i))}
function sceneBigGift(){slOv={b:5,mode:null};setTimeout(()=>{try{MUSIC.sfx("sleighok")}catch(e){}},300);
  sleighFly([[-120,110,-8],[BG.x,96,2],[520,70,-6]],3000,{ram:1});
  setTimeout(()=>{const e=document.createElement("div");e.className="sleighfx";e.style.cssText=`width:${118/W*100}%;z-index:906;left:0;top:0`;e.innerHTML=giftBox();$("actors").appendChild(e);
    e.animate([{left:`${BG.x/W*100}%`,top:`${110/H*100}%`,transform:"translate(-50%,-96%) rotate(-10deg)"},{left:`${BG.x/W*100}%`,top:`${BG.y/H*100}%`,transform:"translate(-50%,-96%) rotate(0)"}],{duration:620,easing:"cubic-bezier(.5,0,1,.6)"}).onfinish=()=>{e.remove();drawBigGift();snowPoof(BG.x,BG.y,70);foxes.filter(f=>!f.wild).slice(0,8).forEach((f,i)=>setTimeout(()=>actEmote(f.id,"!",1500),i*60))}},1450);
  // Barbe-Neige et Ramure sautent du traîneau, puis tout le monde fait le rond
  setTimeout(()=>{slOv.land=1;foxDrop("barbeneige",BG.x+60,BG.y+40,"happy","joy");foxDrop("ramure",BG.x+110,BG.y+30,"happy","joy");snowPoof(BG.x+80,BG.y+40,40)},2300);
  setTimeout(ringAround,2600)}
// la fin : la boule à neige sortie, le traîneau se range derrière la maison, tout le monde fait la fête
function bigGiftEnd(){bigGiftReward();if(bgEl){bgEl.remove();bgEl=null}
  setTimeout(()=>openBigGift(()=>{slOv=null;sleighSync();["petitpois","grelot","paillette","ramure","barbeneige","copeau","balafre","filou","radar"].forEach((id,i)=>setTimeout(()=>{actTrick(id,["salto","toupie","boing"][i%3]);actEmote(id,"coeur",1800)},i*140));drawBg();drawGlow()}),900)}

/* ---------- la photo de Noël (04/12/2026, Joffray : « une photo d'équipe d'évènement avec tous les renards ») ----------
   Fin du chapitre de Guimauve : tout le refuge pose en gradins devant le grand sapin décoré, les invités de Noël et le joueur
   au premier rang autour de Barbe-Neige ; compte à rebours, clic, flash. La liste des renards est gardée (R.noelPhoto) pour
   la revoir telle quelle depuis l'album (g.view). */
// une douzaine au plus (04/12/2026, Joffray : « une dizaine, avec des poses mignonnes ; s'il n'y en a que 2, il n'y en a que 2 ») :
// l'équipe de Noël et le joueur d'abord, puis la bande, puis les favoris et les plus anciens du refuge
const NP_FRONT=["grelot","paillette","guimauve","barbeneige","roussette","petitpois","ramure"],NP_MAX=12;
function noelPhotoIds(){const all=Object.keys(R.res).filter(id=>FOX[id]&&!noelAway(id)&&!(INC[id]&&!incOf(id).found));
  const front=NP_FRONT.filter(id=>id==="roussette"||all.includes(id)),then=["bouleneige","balafre","filou","radar"].filter(id=>all.includes(id));
  const rest=all.filter(id=>!front.includes(id)&&!then.includes(id)).sort((a,b)=>(R.fav[b]?1:0)-(R.fav[a]?1:0)||(R.res[a].at||0)-(R.res[b].at||0));
  return [...front,...then,...rest].slice(0,NP_MAX)}
// des poses mignonnes pour la photo, toujours les mêmes pour un renard ; Barbe-Neige au milieu, tout content
const NP_POSE=[{pose:"happy"},{pose:"up"},{pose:"play",toy:"nez"},{pose:"sit"},{pose:"happy"},{pose:"play",toy:"pelote"},{pose:"groom"}];
const npPose=(id,front)=>id==="barbeneige"||id==="roussette"?{pose:"happy"}:front&&(i0(id)%5===0)?{pose:"belly",toy:"balle"}:NP_POSE[i0(id)%NP_POSE.length];
// le sapin décoré, en fond de photo
function npTree(cx,by,k){const L=["#ffe08a","#ff8fa6","#9fdcff","#b8f0a0"],f=v=>v.toFixed(1);let s="";
  [[-40,10,42],[-60,-16,32],[-77,-40,23],[-91,-62,14]].forEach(([yT,yB,w],j)=>{const n=Math.max(3,Math.round(w/7)),bw=2*w/n;let d=`M0 ${yT} Q${f(w*.35)} ${f(yT+(yB-yT)*.45)} ${w} ${yB}`,sn=`M${w-1} ${yB-1.2}`;
    for(let i=0;i<n;i++){const x1=w-bw*(i+1);d+=` Q${f(x1+bw/2)} ${f(yB+5)} ${f(x1)} ${yB}`;sn+=` Q${f(x1+bw/2)} ${f(yB+3.4)} ${f(i===n-1?x1+1:x1)} ${f(yB-1.2)}`}
    d+=` Q${f(-w*.35)} ${f(yT+(yB-yT)*.45)} 0 ${yT}Z`;
    s+=`<path d="${d}" fill="#357a52" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/><path d="M0 ${yT} Q${f(w*.3)} ${f(yT+(yB-yT)*.5)} ${f(w*.92)} ${yB} L${f(w*.2)} ${yB+2}Z" fill="#1d4a35" opacity=".3"/><path d="${sn}" fill="none" stroke="#f4f8ff" stroke-width="2.6" stroke-linecap="round"/>`;
    for(let t=.15;t<.9;t+=.18){const x=-w*.6+t*w*1.3,y=yT+(yB-yT)*(.45+t*.35);s+=`<circle cx="${f(x)}" cy="${f(y)}" r="2" fill="${L[(j+Math.round(t*10))%4]}" stroke="${INK}" stroke-width=".5"/>`}});
  s+=`<path d="M0 -104 l3.4 7 7.7 1.1 -5.6 5.4 1.3 7.6 -6.8 -3.6 -6.8 3.6 1.3 -7.6 -5.6 -5.4 7.7 -1.1z" fill="#ffe680" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/>`;
  return `<g transform="translate(${cx} ${by}) scale(${k})"><circle cy="-92" r="24" fill="url(#np-glow)"/><rect x="-5" y="8" width="10" height="10" fill="#7a4a2e" stroke="${INK}" stroke-width="1.2"/>${s}</g>`}
// la scène de la photo, dans un cadre x0..x1 / t..b ; ids dans l'ordre : premier rang d'abord
function npScene(ids,x0,x1,t,b,pre){const W=x1-x0,HH=b-t,F=Math.min(1.1,Math.max(.75,HH/440));
  const base=Math.min(118,W/(Math.min(ids.length,5)*.8+.2))*Math.min(1,F*1.1),rows=[];let at=0;for(let i=0;at<ids.length&&i<9;i++){const sz=Math.round(Math.max(30,base*(1-i*.11))),cap=Math.max(1,Math.floor(W/(sz*.74))),y=b-8-rows.reduce((a,r)=>a+r.sz*.46,0);rows.push({sz,y,ids:ids.slice(at,at+cap)});at+=cap}
  const draw=(r,ri)=>{const k=r.ids.length,step=Math.min(r.sz*.86,(W-r.sz*.6)/Math.max(1,k-1)),cx=x0+W/2+(ri%2?r.sz*.2:0);
    return r.ids.map((id,i)=>foxAt(id,cx+(i-(k-1)/2)*step,r.y+(i%2?2:0),r.sz,{...npPose(id,ri===0),expr:"joy"})).join("")};
  const topRow=rows.length?rows[rows.length-1].y-rows[rows.length-1].sz*.75:b-60,TB=Math.max(t+HH*.42,Math.min(t+HH*.7,topRow+24)),treeK=Math.max(.8,Math.min(2.3,(TB-t-34)/112)),HZ=TB-HH*.04;
  const snow=Array.from({length:40},(_,i)=>`<circle cx="${x0+((i*71)%W)}" cy="${t+((i*53)%HH)}" r="${1+(i%3)*.6}" fill="#fff" opacity=".8"/>`).join("");
  return `<defs><radialGradient id="np-glow"><stop offset="0" stop-color="#ffe7a0" stop-opacity=".9"/><stop offset=".5" stop-color="#ffd27a" stop-opacity=".3"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient><linearGradient id="${pre}sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2a6a"/><stop offset="1" stop-color="#6a70b8"/></linearGradient><clipPath id="${pre}c"><rect x="${x0}" y="${t}" width="${W}" height="${HH}"/></clipPath></defs>
    <g clip-path="url(#${pre}c)"><rect x="${x0}" y="${t}" width="${W}" height="${HH}" fill="url(#${pre}sk)"/>
    <path d="M${x0} ${HZ-HH*.02} L${x0+W*.2} ${HZ-HH*.18} L${x0+W*.42} ${HZ-HH*.06} L${x0+W*.66} ${HZ-HH*.22} L${x1} ${HZ-HH*.08} V${b} H${x0}Z" fill="#4c5698"/>
    <path d="M${x0} ${HZ+HH*.05} Q${x0+W/2} ${HZ-HH*.05} ${x1} ${HZ+HH*.05} V${b} H${x0}Z" fill="#e6ecf9" stroke="${INK}" stroke-width="1.6"/>
    ${npTree(x0+W/2,TB,treeK)}${rows.map((r,ri)=>({r,ri})).reverse().map(({r,ri})=>draw(r,ri)).join("")}${snow}</g>`}
// la vignette de l'album
function noelPhotoThumb(){const p=R.noelPhoto;if(!p)return "";return `<svg viewBox="0 0 400 300" style="width:100%;height:auto;display:block;border-radius:8px">${npScene(p.ids,0,400,0,300,"npt")}</svg>`}
GAMES.noelphoto=function(g,A){const sv=A.sv,BOT=H-EXT,X0=26,X1=374,T=Math.max(-EXT+84,-170),B=Math.min(BOT-70,T+560);
  const ids=g.view&&R.noelPhoto?R.noelPhoto.ids:noelPhotoIds(),yr=new Date(g.view&&R.noelPhoto?R.noelPhoto.t:Date.now()).getFullYear();
  sv.innerHTML=`<rect y="${-EXT}" width="400" height="${H}" fill="#2a2440"/>
    <g transform="rotate(-1.5 200 ${(T+B)/2})"><rect x="${X0-12}" y="${T-12}" width="${X1-X0+24}" height="${B-T+58}" rx="4" fill="#fffaf0" stroke="${INK}" stroke-width="3"/>
    ${npScene(ids,X0,X1,T,B,"np")}<rect x="${X0}" y="${T}" width="${X1-X0}" height="${B-T}" fill="none" stroke="${INK}" stroke-width="2"/>
    <text x="200" y="${B+32}" text-anchor="middle" font-family="Mochiy Pop One,sans-serif" font-size="16" fill="${INK}">Noël au refuge · ${yr}</text></g>
    <text id="npcount" x="200" y="${(T+B)/2}" text-anchor="middle" font-family="Mochiy Pop One,sans-serif" font-size="110" fill="#fff" stroke="${INK}" stroke-width="5" paint-order="stroke" opacity="0"></text>
    <rect id="npf" y="${-EXT}" width="400" height="${H}" fill="#fff" opacity="0" pointer-events="none"/>`;
  const cnt=sv.querySelector("#npcount"),fl=sv.querySelector("#npf");let st="look",t=0;
  if(g.view){st="done";A.say("La photo de Noël.");A.tap=()=>A.close();return}
  A.say("Tout le monde se serre… Ramure, baisse un peu les bois !");
  A.later(()=>{st="count";t=0},2200);
  A.loop(dt=>{if(st==="count"){t+=dt;const n=3-Math.floor(t/.8);
      if(n>0){if(cnt.textContent!==String(n)){cnt.textContent=n;A.sfx("tap",3-n)}cnt.setAttribute("opacity",(1-(t%.8)/.8*.6).toFixed(2))}
      else{st="flash";t=0;cnt.setAttribute("opacity",0);A.sfx("shutter");R.noelPhoto={t:Date.now(),ids};save()}}
    else if(st==="flash"){t+=dt;fl.setAttribute("opacity",Math.max(0,1-t/.7).toFixed(2));if(t>=.7){st="done";A.sfx("cheer");A.say("Clic ! Tout le refuge est sur la photo. Touche pour continuer.")}}});
  A.tap=()=>{if(st==="done")A.win(g.win||"La photo de Noël est dans l'album !")};
};
