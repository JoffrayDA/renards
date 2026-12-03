/* Café Frimousse : la carte du monde de Noël, redessinée le 03/12/2026 (Joffray : « la map de Noël, elle est immonde » : un champ
   blanc plat semé de sapins au hasard). C'est la nuit sur toute la carte, neige bleutée au clair de lune, lumières chaudes ; le chemin
   traverse cinq coins, du chalet de Barbe-Neige en bas au grand sapin en haut :
   - nuits 1-5 : le village des lutins (chalets éclairés, marché de Noël, guirlandes entre les maisons) ;
   - nuits 6-10 : le lac gelé (patineurs passés par là, cabane de pêche sur la glace, roseaux givrés) ;
   - nuits 11-16 : la forêt des lanternes (sapins serrés, lanternes, champignons qui luisent, chouette) ;
   - nuits 17-20 : le pays des sucres d'orge (maison en pain d'épice, sucres d'orge géants, cadeaux) ;
   - nuits 21-24 : la colline du grand sapin (écurie des rennes, bonshommes de neige, cristaux de glace), sous l'aurore.
   Remplace nmSVG de noelmonde.js (chargé avant). Ids préfixés nc-, rien sous #wobble ; seules les lumières clignotent (CSS). */
function nmSVG(){
  const r=rng(1225),H=NM_H,I=INK,f=n=>(+n).toFixed(1),X=n=>nmPt(n).x,Y=n=>nmPt(n).y;
  const L=(w=2.2)=>`stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const BUL=["#ffe08a","#ff9aae","#a8e2ff","#b8f0a0"];
  const P=[];for(let n=1;n<=NOEL_NIGHTS.length;n++)P.push(nmPt(n));
  const start={x:200,y:H-400},end={x:200,y:NM_TOP-110},all=[start,...P,end];
  let d=`M${all[0].x} ${all[0].y}`;for(let i=1;i<all.length;i++){const a=all[i-1],b=all[i];d+=` C${a.x} ${(a.y+b.y)/2} ${b.x} ${(a.y+b.y)/2} ${b.x} ${b.y}`}
  // points du chemin (pour garder le décor à distance)
  const pathPts=[];for(let i=1;i<all.length;i++){const a=all[i-1],b=all[i];for(let t=0;t<1;t+=.1){const u=1-t,x=u*u*u*a.x+3*u*u*t*a.x+3*u*t*t*b.x+t*t*t*b.x,y=u*u*u*a.y+3*u*u*t*((a.y+b.y)/2)+3*u*t*t*((a.y+b.y)/2)+t*t*t*b.y;pathPts.push({x,y})}}
  const busy=[];const block=(x,y,rx,ry=rx)=>busy.push({x,y,rx,ry});
  const free=(x,y,m)=>!pathPts.some(p=>Math.hypot(p.x-x,(p.y-y)*1.1)<m)&&!busy.some(b=>((x-b.x)/b.rx)**2+((y-b.y)/b.ry)**2<1);
  const glow=(x,y,rr,o=.5)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="url(#nc-glow)" opacity="${o}"/>`;
  const tw=i=>` class="nc-tw nc-tw${i%3}"`;

  /* ---------- petits dessins ---------- */
  // un sapin à trois étages, ombré à droite, chargé de neige ; tone 0 = devant, 1 = loin (bleuté)
  const fir=(x,y,h,tone=0,deco=0)=>{const c=tone?["#3f6488","#36597c"]:["#2f7a5a","#25664a"],sh=tone?"#2c4a6a":"#1d5540",w=h*.36,sw=Math.max(1.4,h/34);
    let s=`<g ${L(f(sw))}><rect x="${f(x-h*.05)}" y="${f(y-h*.12)}" width="${f(h*.1)}" height="${f(h*.14)}" fill="#6e4430"/>`;
    [[0,.44,.42],[.24,.7,.66],[.46,.94,1]].forEach(([a,b,k],i)=>{const yt=y-h+a*h,yb=y-h+b*h,hw=w*k;
      s+=`<path d="M${f(x)} ${f(yt)} Q${f(x+hw*.45)} ${f(yt+(yb-yt)*.55)} ${f(x+hw)} ${f(yb)} Q${f(x)} ${f(yb+h*.07)} ${f(x-hw)} ${f(yb)} Q${f(x-hw*.45)} ${f(yt+(yb-yt)*.55)} ${f(x)} ${f(yt)}Z" fill="${c[i%2]}"/>`
       +`<path d="M${f(x+hw*.12)} ${f(yt+(yb-yt)*.25)} Q${f(x+hw*.5)} ${f(yt+(yb-yt)*.6)} ${f(x+hw*.92)} ${f(yb-1)} Q${f(x+hw*.4)} ${f(yb+h*.045)} ${f(x+hw*.1)} ${f(yb+h*.03)}Z" fill="${sh}" opacity=".55" stroke="none"/>`
       +`<path d="M${f(x-hw*.96)} ${f(yb-1)} Q${f(x-hw*.5)} ${f(yb-h*.05)} ${f(x-hw*.2)} ${f(yb+h*.025)} Q${f(x+hw*.2)} ${f(yb-h*.04)} ${f(x+hw*.5)} ${f(yb+h*.02)} Q${f(x+hw*.75)} ${f(yb-h*.035)} ${f(x+hw*.96)} ${f(yb-1)} Q${f(x)} ${f(yb+h*.075)} ${f(x-hw*.96)} ${f(yb-1)}Z" fill="#f4f7ff" stroke-width="${f(sw*.6)}"/>`});
    s+=`<path d="M${f(x)} ${f(y-h)} Q${f(x+w*.16)} ${f(y-h*.86)} ${f(x+w*.12)} ${f(y-h*.8)} Q${f(x)} ${f(y-h*.84)} ${f(x-w*.12)} ${f(y-h*.8)} Q${f(x-w*.16)} ${f(y-h*.86)} ${f(x)} ${f(y-h)}Z" fill="#f4f7ff" stroke-width="${f(sw*.6)}"/></g>`;
    if(deco){let b="";for(let i=0;i<7;i++){const t=.3+i*.1,yy=y-h+t*h,hw=w*(.25+t*.7)*.75,xx=x+(i%2?hw:-hw)*(.3+r()*.6);b+=`<circle cx="${f(xx)}" cy="${f(yy)}" r="${f(h/38)}" fill="${BUL[i%4]}"/>`}s+=`<g${tw(Math.floor(x))} stroke="${I}" stroke-width=".6">${b}</g>`}
    return `<ellipse cx="${f(x+h*.08)}" cy="${f(y+1)}" rx="${f(w*.9)}" ry="${f(h*.07)}" fill="#9fb0d8" opacity=".45"/>`+s};
  const lamp=(x,y)=>glow(x,y-44,30,.7)+`<g ${L(2)}><path d="M${x} ${y} V${y-36}" stroke-width="4.4"/><path d="M${x} ${y} V${y-36}" stroke="#3d4560" stroke-width="2.2"/><path d="M${x-7} ${y-1} h14" stroke-width="3"/><rect x="${x-6.5}" y="${y-49}" width="13" height="14" rx="2.5" fill="#ffe08a"/><path d="M${x-9} ${y-49} H${x+9} L${x+4} ${y-55} H${x-4}Z" fill="#3d4560"/><circle cx="${x}" cy="${y-57}" r="1.8" fill="#3d4560"/></g><path d="M${x-8} ${y-55} q8 -5 16 0" stroke="#f8fbff" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M${x-3} ${y-43} v4" stroke="#fff6c8" stroke-width="2" stroke-linecap="round"/>`;
  const gift=(x,y,c,b,s=1)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${s})" ${L(2)}><rect x="-9" y="-14" width="18" height="14" rx="1.5" fill="${c}"/><rect x="-10" y="-17" width="20" height="5" rx="1.5" fill="${c}"/><path d="M0 -17 V0" stroke="${b}" stroke-width="3.2"/><path d="M0 -17 q-7 -7 -8 -1 q2 2 8 1 q7 -7 8 -1 q-2 2 -8 1Z" fill="${b}" stroke-width="1.4"/></g>`;
  const cane=(x,y,h,s=1)=>{const p=`M${x} ${y} V${y-h} a${7*s} ${7*s} 0 0 1 ${14*s} 0 v${4*s}`;return `<path d="${p}" fill="none" stroke="${I}" stroke-width="${f(9*s)}" stroke-linecap="round"/><path d="${p}" fill="none" stroke="#fffaf2" stroke-width="${f(5.6*s)}" stroke-linecap="round"/><path d="${p}" fill="none" stroke="#e0505a" stroke-width="${f(5.6*s)}" stroke-dasharray="${f(4*s)} ${f(4*s)}"/><ellipse cx="${x+2}" cy="${y+1}" rx="${f(8*s)}" ry="${f(2.5*s)}" fill="#9fb0d8" opacity=".5"/>`};
  const snowman=(x,y,s=1,hat="#3d3550",sc="#e0505a")=>`<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><ellipse cx="3" cy="1" rx="18" ry="4" fill="#9fb0d8" opacity=".5"/><g ${L(2.4)}><circle cy="-15" r="15" fill="#f8fbff"/><circle cy="-38" r="11" fill="#f8fbff"/><path d="M-6 -48 H6 V-58 H-6Z M-10 -48 H10" fill="${hat}"/></g><path d="M-10 -12 a15 15 0 0 0 14 13" stroke="#d8e1f3" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-4" cy="-40" r="1.5" fill="${I}"/><circle cx="4" cy="-40" r="1.5" fill="${I}"/><path d="M0 -37 l9 2.4 -9 2.2Z" fill="#f0903a" ${L(1.1)}/><path d="M-10 -29 Q0 -24 10 -29" stroke="${I}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-10 -29 Q0 -24 10 -29" stroke="${sc}" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M6 -27 l3 9" stroke="${sc}" stroke-width="4" stroke-linecap="round"/><circle cy="-18" r="1.6" fill="${I}"/><circle cy="-11" r="1.6" fill="${I}"/><path d="M-14 -20 l-12 -8 M12 -20 l12 -9" stroke="#7a4a2e" stroke-width="2.4" stroke-linecap="round"/></g>`;
  const smoke=(x,y)=>[0,1,2,3].map(i=>`<circle cx="${f(x+i*4+Math.sin(i)*3)}" cy="${f(y-6-i*10)}" r="${f(3.6+i*2)}" fill="#e6ecf8" opacity="${f(.7-i*.15)}"/>`).join("");
  // un chalet du village : rondins, toit lourd de neige, fenêtres chaudes, guirlande sous le toit
  const chalet=(x,y,w,h,wall,roof,flip=0)=>{const hw=w/2,ry=y-h,top=ry-w*.42;let s=glow(x,y-h*.4,w*.9,.35);
    s+=smoke(x+hw*.5*(flip?-1:1),top+w*.12);
    s+=`<g ${L(2.2)}><rect x="${f(x+hw*.38*(flip?-1:1)-5)}" y="${f(top+w*.06)}" width="10" height="${f(w*.22)}" fill="#a04a3a"/><rect x="${f(x-hw)}" y="${f(ry)}" width="${w}" height="${h}" fill="${wall}"/></g>`;
    for(let v=ry+7;v<y-2;v+=7)s+=`<path d="M${f(x-hw+2)} ${f(v)} H${f(x+hw-2)}" stroke="#00000022" stroke-width="1.3"/>`;
    const wx=x+(flip?hw*.42:-hw*.42);
    s+=`<rect x="${f(wx-8)}" y="${f(ry+h*.22)}" width="16" height="15" rx="2" fill="#ffd36e" ${L(1.8)}/><path d="M${f(wx)} ${f(ry+h*.22)} v15 M${f(wx-8)} ${f(ry+h*.22+7.5)} h16" stroke="#a0683e" stroke-width="1.6"/><rect x="${f(wx-10)}" y="${f(ry+h*.22+14)}" width="20" height="4" rx="2" fill="#f8fbff" ${L(1.4)}/>`;
    const dx=x+(flip?-hw*.3:hw*.3);
    s+=`<path d="M${f(dx-7)} ${y} V${f(y-h*.6)} Q${f(dx)} ${f(y-h*.6-8)} ${f(dx+7)} ${f(y-h*.6)} V${y}Z" fill="#b8343a" ${L(2)}/><circle cx="${f(dx+3.4)}" cy="${f(y-h*.28)}" r="1.4" fill="#f2c45a"/><circle cx="${f(dx)}" cy="${f(y-h*.6-1)}" r="4.4" fill="none" stroke="#4f8a5a" stroke-width="2.6"/>`;
    // toit
    const RP=`M${f(x-hw-8)} ${f(ry+2)} L${f(x)} ${f(top)} L${f(x+hw+8)} ${f(ry+2)}`;
    s+=`<path d="${RP}Z" fill="${roof}" ${L(2.4)}/><path d="M${f(x-hw-10)} ${f(ry-3)} L${f(x)} ${f(top-6)} L${f(x+hw+10)} ${f(ry-3)}" fill="none" stroke="${I}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M${f(x-hw-10)} ${f(ry-3)} L${f(x)} ${f(top-6)} L${f(x+hw+10)} ${f(ry-3)}" fill="none" stroke="#fbfdff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
    for(let i=1;i<8;i++){const t=i/8,xx=x-hw-6+(w+12)*t,yy=ry+3+(t<.5?(top-ry)*t*2:(top-ry)*(1-t)*2)*.0;s+=`<path d="M${f(xx-1.6)} ${f(ry+3)} l1.6 ${4+(i%3)*2} l1.6 ${-4-(i%3)*2}Z" fill="#e4f2ff" stroke="${I}" stroke-width=".8"/>`}
    let b="";for(let i=0;i<7;i++){const t=(i+.5)/7,xx=x-hw+w*t,yy=ry+5+Math.sin(t*Math.PI)*3;b+=`<circle cx="${f(xx)}" cy="${f(yy)}" r="2.2" fill="${BUL[i%4]}"/>`}
    s+=`<path d="M${f(x-hw)} ${f(ry+5)} Q${f(x)} ${f(ry+11)} ${f(x+hw)} ${f(ry+5)}" fill="none" stroke="${I}" stroke-width=".9"/><g${tw(i0++)} stroke="${I}" stroke-width=".7">${b}</g>`;
    s+=`<path d="M${f(x-hw-10)} ${y+1} Q${f(x-hw)} ${y-7} ${f(x-hw+12)} ${y+1}Z M${f(x+hw-12)} ${y+1} Q${f(x+hw)} ${y-6} ${f(x+hw+10)} ${y+1}Z" fill="#f8fbff" ${L(1.6)}/>`;
    block(x,y-h*.6,hw+26,h*.9+26);return s};
  let i0=0;
  // un étal du marché de Noël : auvent rayé, comptoir, petits pains d'épice, lanterne
  const stall=(x,y,c)=>{let s=glow(x,y-22,44,.4)+`<g ${L(2.2)}><rect x="${x-26}" y="${y-48}" width="4" height="48" fill="#8a5a34"/><rect x="${x+22}" y="${y-48}" width="4" height="48" fill="#8a5a34"/><rect x="${x-30}" y="${y-22}" width="60" height="22" fill="#c08a58"/></g>`;
    for(let i=0;i<5;i++)s+=`<path d="M${x-30+i*12} ${y-48} h12 v10 q-6 5 -12 0Z" fill="${i%2?"#fffaf2":c}" ${L(1.8)}/>`;
    s+=`<path d="M${x-33} ${y-48} L${x-24} ${y-64} H${x+24} L${x+33} ${y-48}Z" fill="${c}" ${L(2.2)}/><path d="M${x-34} ${y-52} L${x-24} ${y-68} H${x+24} L${x+34} ${y-52}" fill="none" stroke="#fbfdff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`
      +`<path d="M${x-30} ${y-14} H${x+30}" stroke="#8a5a34" stroke-width="1.4"/>`+[-18,-6,6,18].map((dx,i)=>`<circle cx="${x+dx}" cy="${y-26}" r="4.4" fill="${["#c8844a","#e0505a","#7fb06a","#f2c45a"][i]}" ${L(1.4)}/>`).join("")
      +`<path d="M${x} ${y-38} v4" ${L(1.2)}/><rect x="${x-4}" y="${y-35}" width="8" height="9" rx="2" fill="#ffe08a" ${L(1.4)}/>`;
    block(x,y-30,48,48);return s};
  const glowshroom=(x,y,s=1)=>glow(x,y-6*s,16*s,.55)+`<g transform="translate(${f(x)} ${f(y)}) scale(${s})" ${L(1.6)}><path d="M-2.4 0 V-7 H2.4 V0Z" fill="#eef2fb"/><path d="M-8 -6 Q0 -18 8 -6Z" fill="#8fe6ff"/><circle cx="-3" cy="-10" r="1.3" fill="#fff" stroke="none"/><circle cx="2.6" cy="-8.6" r="1" fill="#fff" stroke="none"/></g>`;

  /* ---------- le fond ---------- */
  let stars="";for(let i=0;i<70;i++)stars+=`<circle cx="${f(r()*400)}" cy="${f(r()*230)}" r="${f(.5+r()*1.3)}" fill="#fff8e0" opacity="${f(.45+r()*.55)}"/>`;
  for(let i=0;i<6;i++){const x=20+r()*360,y=10+r()*170,k=2+r()*2;stars+=`<path d="M${f(x)} ${f(y-k*2)} Q${f(x)} ${f(y)} ${f(x+k*2)} ${f(y)} Q${f(x)} ${f(y)} ${f(x)} ${f(y+k*2)} Q${f(x)} ${f(y)} ${f(x-k*2)} ${f(y)} Q${f(x)} ${f(y)} ${f(x)} ${f(y-k*2)}Z" fill="#fffbe8"${tw(i)}/>`}
  // des congères qui donnent du relief au champ de neige
  let drifts="";for(let y=330;y<H-60;y+=150+r()*60){const a=r()*60,b2=r()*60;drifts+=`<path d="M-10 ${f(y+a*.3)} Q100 ${f(y-30+a*.4)} 200 ${f(y+b2*.2)} Q300 ${f(y+30-b2*.4)} 410 ${f(y-10)} V${f(y+70)} Q300 ${f(y+50)} 200 ${f(y+62)} Q100 ${f(y+74)} -10 ${f(y+60)}Z" fill="#dbe3f5" opacity=".7"/><path d="M-10 ${f(y+a*.3)} Q100 ${f(y-30+a*.4)} 200 ${f(y+b2*.2)} Q300 ${f(y+30-b2*.4)} 410 ${f(y-10)}" fill="none" stroke="#fbfdff" stroke-width="5" opacity=".9"/>`}
  let sparkle="";for(let i=0;i<120;i++){const x=r()*400,y=260+r()*(H-300);sparkle+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(.6+r()*.9)}" fill="#fff"/>`}

  /* ---------- les coins du chemin ---------- */
  let zone="",back="";
  // le chalet de Barbe-Neige et sa cour : traîneau garé, bûches, réverbères
  { const y0=H-60;
    zone+=`<g transform="translate(316 ${y0-262}) scale(.52)" stroke-linejoin="round" stroke-linecap="round"><path d="M16 66 H120 Q134 66 134 54 M16 66 Q4 66 4 57 Q4 48 12 50 Q17 52 13 57" fill="none" stroke="${I}" stroke-width="7"/><path d="M16 66 H120 Q134 66 134 54 M16 66 Q4 66 4 57 Q4 48 12 50 Q17 52 13 57" fill="none" stroke="#f2c45a" stroke-width="3.6"/><path d="M38 50 V64 M104 50 V64" stroke="${I}" stroke-width="5"/><path d="M100 30 Q94 2 112 -2 Q130 -4 130 16 Q130 28 120 30Z" fill="#a8744a" stroke="${I}" stroke-width="3"/><rect x="100" y="-14" width="16" height="14" rx="2" fill="#7fb06a" stroke="${I}" stroke-width="2.4"/><rect x="116" y="-8" width="13" height="11" rx="2" fill="#9ec3ef" stroke="${I}" stroke-width="2.4"/><path d="M22 52 Q16 32 22 22 Q36 30 54 30 H104 Q118 28 124 12 Q138 30 128 52Z" fill="#d9414b" stroke="${I}" stroke-width="3.4"/><path d="M24 46 H126" stroke="#f2c45a" stroke-width="3"/><path d="M20 22 Q60 16 100 24 Q112 18 124 12" fill="none" stroke="#fbfdff" stroke-width="7"/></g>`;
    block(352,y0-228,46,34);
    zone+=`<g ${L(2)}>${[0,1,2].map(i=>`<rect x="${26+i*4}" y="${y0-232-i*9}" width="${46-i*8}" height="9" rx="4.5" fill="#a8703f"/><circle cx="${26+i*4}" cy="${y0-227.5-i*9}" r="4.5" fill="#e2b27a"/>`).join("")}</g><path d="M24 ${y0-252} q22 -8 46 0" stroke="#fbfdff" stroke-width="5" stroke-linecap="round"/>`;
    block(48,y0-240,34,26);
    zone+=lamp(130,y0-200)+lamp(270,y0-200);block(130,y0-220,14,30);block(270,y0-220,14,30)}
  // nuits 1-5 : le village des lutins
  { const hs=[[64,Y(1)+30,58,42,"#c98c58","#c0453f",0],[118,Y(2)+40,46,36,"#e8c590","#4f8a5a",0],[52,Y(3)+20,52,40,"#b9814f","#5a6fb0",0],[96,Y(4)-10,44,34,"#e7b28a","#c0453f",0]];
    hs.forEach(h=>zone+=chalet(...h));
    zone+=stall(330,Y(5)+30,"#e0505a")+stall(262,Y(5)-38,"#4f8a5a");
    zone+=snowman(350,Y(4)-40,.8,"#3d3550","#4f8a5a");block(350,Y(4)-60,22,40);
    zone+=lamp(232,Y(3)+28);block(232,Y(3),14,30)}
  // nuits 6-10 : le lac gelé
  { const cx=296,cy=Y(7)+6,rx=98,ry=54;
    back+=`<ellipse cx="${cx}" cy="${cy+6}" rx="${rx+12}" ry="${ry+12}" fill="#c9d4ec"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#nc-ice)" ${L(2.6)}/>`
      +`<ellipse cx="${cx+30}" cy="${cy-14}" rx="16" ry="6" fill="#fff8dc" opacity=".45"/>`
      +`<path d="M${cx-60} ${cy+10} q30 -24 60 -6 t52 4 M${cx-40} ${cy+26} q40 -14 80 -2" fill="none" stroke="#ffffff" stroke-width="2" opacity=".8" stroke-linecap="round"/>`
      +`<path d="M${cx-70} ${cy-6} l14 4 l6 -6 l10 6 M${cx+40} ${cy+30} l10 -8 l12 2" fill="none" stroke="#8fb4d8" stroke-width="1.4"/>`
      +`<path d="M${cx-84} ${cy+4} q10 -30 60 -40" fill="none" stroke="#ffffff" stroke-width="4" opacity=".6" stroke-linecap="round"/>`;
    // cabane de pêche sur la glace et son trou
    zone+=`<ellipse cx="${cx+44}" cy="${cy+22}" rx="9" ry="3.6" fill="#3d6a92" ${L(1.6)}/><g ${L(2.2)}><rect x="${cx+6}" y="${cy-4}" width="30" height="26" fill="#c0453f"/><path d="M${cx+2} ${cy-2} L${cx+21} ${cy-20} L${cx+40} ${cy-2}Z" fill="#8a5a34"/><rect x="${cx+15}" y="${cy+6}" width="11" height="16" rx="2" fill="#5b3a2a"/></g><path d="M${cx} ${cy-4} L${cx+21} ${cy-24} L${cx+42} ${cy-4}" fill="none" stroke="#fbfdff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${glow(cx+20,cy+14,14,.5)}<path d="M${cx+36} ${cy+8} L${cx+48} ${cy-8} V${cy+20}" fill="none" stroke="${I}" stroke-width="1.4"/>`;
    // roseaux givrés
    for(let i=0;i<6;i++){const x=cx-rx+6+i*6,y=cy+ry-14+((i*7)%5);zone+=`<path d="M${x} ${y} q${i%2?2:-2} -12 0 -24" stroke="#6a7fa4" stroke-width="2" fill="none"/><ellipse cx="${x}" cy="${y-24}" rx="2.4" ry="5" fill="#8a5a34" stroke="${I}" stroke-width="1"/><path d="M${x-1} ${y-28} v-2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`}
    block(cx,cy,rx+14,ry+16);
    // la patinoire du village de l'autre côté, petite, avec un panneau
    const px=cx+58,py=cy-ry-8;
    zone+=snowman(66,Y(9)+10,.7,"#c0453f","#f2c45a");block(66,Y(9)-10,22,36);
    zone+=`<g ${L(2)}><path d="M${px} ${py+10} V${py-24}" stroke-width="4"/><path d="M${px} ${py+10} V${py-24}" stroke="#8a5a3a" stroke-width="2"/><path d="M${px-30} ${py-36} H${px+30} V${py-18} H${px-30}Z" fill="#e8c08a"/></g><text x="${px}" y="${py-23.5}" text-anchor="middle" font-family="'Zen Maru Gothic',sans-serif" font-weight="900" font-size="9.5" fill="#5b4250">Lac gelé</text><path d="M${px-30} ${py-36} q10 -6 20 0 q10 -6 20 0 q10 -6 20 0" fill="none" stroke="#f8fbff" stroke-width="4" stroke-linecap="round"/>`;
    block(px,py-14,34,30)}
  // nuits 11-16 : la forêt des lanternes (sapins serrés de chaque côté, lanternes, champignons, chouette)
  { const y1=Y(16)-40,y2=Y(11)+50;
    [[X(13)+66,Y(13)+4],[X(15)+70,Y(15)+26],[X(12)-62,Y(12)+40],[X(16)+66,Y(16)+30]].forEach(([x,y])=>{zone+=lamp(x,y);block(x,y-28,16,34)});
    [[X(14)+48,Y(14)+30],[X(13)+46,Y(13)+44],[X(16)-60,Y(16)+36],[X(11)-70,Y(11)+10]].forEach(([x,y],i)=>{zone+=glowshroom(x,y,.9+(i%2)*.3)+glowshroom(x+12,y+4,.6);block(x+6,y-6,20,16)});
    // la chouette sur sa souche
    { const x=X(14)+120,y=Y(14)+40;zone+=`<g ${L(2)}><path d="M${x-14} ${y} V${y-14} H${x+14} V${y}Z" fill="#8a5a34"/><ellipse cx="${x}" cy="${y-14}" rx="14" ry="4" fill="#d8a46a"/><ellipse cx="${x}" cy="${y-30}" rx="10" ry="13" fill="#b08a68"/><circle cx="${x-4}" cy="${y-34}" r="4.4" fill="#fffaf0"/><circle cx="${x+4}" cy="${y-34}" r="4.4" fill="#fffaf0"/></g><circle cx="${x-4}" cy="${y-34}" r="2" fill="${I}"/><circle cx="${x+4}" cy="${y-34}" r="2" fill="${I}"/><path d="M${x-1.6} ${y-30} l1.6 3 1.6 -3Z" fill="#f2c45a"/><path d="M${x-9} ${y-41} l3 4 M${x+9} ${y-41} l-3 4" stroke="${I}" stroke-width="2" stroke-linecap="round"/><path d="M${x-14} ${y-14} q14 -6 28 0" stroke="#fbfdff" stroke-width="3" fill="none" stroke-linecap="round"/>`;block(x,y-20,22,30)}
    for(let i=0;i<70;i++){const x=10+r()*380,y=y1+r()*(y2-y1);if(!free(x,y,52))continue;back+=fir(x,y,40+r()*34,r()<.35?1:0);block(x,y-20,13,16)}}
  // nuits 17-20 : le pays des sucres d'orge
  { const gx=86,gy=Y(18)+20;
    // maison en pain d'épice
    zone+=glow(gx,gy-30,60,.4)+`<g ${L(2.4)}><rect x="${gx-34}" y="${gy-44}" width="68" height="44" fill="#c8844a"/><path d="M${gx-44} ${gy-40} L${gx} ${gy-80} L${gx+44} ${gy-40}Z" fill="#8a4f2a"/></g>`
      +`<path d="M${gx-44} ${gy-40} L${gx} ${gy-80} L${gx+44} ${gy-40}" fill="none" stroke="#fffaf2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
      +`<path d="M${gx-40} ${gy-36} ${[...Array(10)].map((_,i)=>`q${4} 7 8 0`).join(" ")}" fill="none" stroke="#fffaf2" stroke-width="3" stroke-linecap="round"/>`
      +[[-22,-56],[0,-68],[22,-56],[-10,-50],[12,-50]].map(([dx,dy],i)=>`<circle cx="${gx+dx}" cy="${gy+dy}" r="4" fill="${["#e0505a","#7fb06a","#f2c45a","#9ec3ef","#c9a8ec"][i]}" ${L(1.4)}/>`).join("")
      +`<path d="M${gx-8} ${gy} V${gy-22} Q${gx} ${gy-30} ${gx+8} ${gy-22} V${gy}Z" fill="#e0505a" ${L(2)}/><rect x="${gx-28}" y="${gy-30}" width="13" height="12" rx="2" fill="#ffd36e" ${L(1.8)}/><rect x="${gx+15}" y="${gy-30}" width="13" height="12" rx="2" fill="#ffd36e" ${L(1.8)}/><path d="M${gx-28} ${gy-30} q6.5 4 13 0 M${gx+15} ${gy-30} q6.5 4 13 0" stroke="#fffaf2" stroke-width="2.4" fill="none"/>`
      +`<g ${L(2)}><path d="M${gx+44} ${gy} V${gy-26}" stroke-width="4"/><path d="M${gx+44} ${gy} V${gy-26}" stroke="#fffaf2" stroke-width="2"/><circle cx="${gx+44}" cy="${gy-34}" r="10" fill="#ff9aae"/></g><path d="M${gx+44} ${gy-34} m-6 0 a6 6 0 1 1 6 6 a3.6 3.6 0 1 1 -3.6 -3.6" fill="none" stroke="#fffaf2" stroke-width="2.2"/>`;
    block(gx+4,gy-36,58,56);
    zone+=cane(40,Y(20)+30,40,1.1)+cane(62,Y(19)+40,28,.8);block(46,Y(20)+10,18,34);block(66,Y(19)+26,14,24);
    zone+=cane(332,Y(20)-6,46,1.2)+cane(360,Y(20)+18,30,.9)+cane(306,Y(19)+60,24,.7);block(336,Y(20)-10,40,44);
    zone+=gift(300,Y(20)+30,"#e0505a","#f2c45a",1.1)+gift(320,Y(20)+36,"#7fb06a","#fffaf2",.9)+gift(284,Y(20)+38,"#9ec3ef","#e0505a",.8)+gift(310,Y(20)+20,"#c9a8ec","#f2c45a",.7);block(302,Y(20)+28,30,20);
    // un ours en peluche géant ? non : un soldat de bois, original, qui monte la garde
    { const x=X(17)-90,y=Y(17)+10;zone+=`<g ${L(2)}><rect x="${x-7}" y="${y-22}" width="6" height="22" fill="#3d5590"/><rect x="${x+1}" y="${y-22}" width="6" height="22" fill="#3d5590"/><rect x="${x-9}" y="${y-44}" width="18" height="24" rx="3" fill="#d9414b"/><circle cx="${x}" cy="${y-52}" r="8" fill="#f6d2b0"/><rect x="${x-8}" y="${y-72}" width="16" height="16" rx="3" fill="#3d3550"/></g><path d="M${x-9} ${y-36} h18 M${x-9} ${y-30} h18" stroke="#f2c45a" stroke-width="2"/><circle cx="${x-3}" cy="${y-53}" r="1.2" fill="${I}"/><circle cx="${x+3}" cy="${y-53}" r="1.2" fill="${I}"/><circle cx="${x-5}" cy="${y-49}" r="2" fill="#ff9aae"/><circle cx="${x+5}" cy="${y-49}" r="2" fill="#ff9aae"/><path d="M${x+10} ${y-44} V${y-80}" stroke="${I}" stroke-width="3"/><path d="M${x+10} ${y-44} V${y-80}" stroke="#f2c45a" stroke-width="1.4"/>`;block(x,y-36,16,44)}}
  // nuits 21-24 : la colline du grand sapin (écurie des rennes, bonshommes de neige, cristaux)
  { const sx=316,sy=Y(22)+40;
    zone+=glow(sx,sy-30,56,.4)+`<g ${L(2.4)}><rect x="${sx-40}" y="${sy-46}" width="80" height="46" fill="#a8703f"/><path d="M${sx-50} ${sy-42} L${sx} ${sy-82} L${sx+50} ${sy-42}Z" fill="#6e3434"/><path d="M${sx-16} ${sy} V${sy-30} H${sx+16} V${sy}Z" fill="#7a4a2e"/></g>`
      +`<path d="M${sx-16} ${sy-30} L${sx+16} ${sy} M${sx+16} ${sy-30} L${sx-16} ${sy}" stroke="#c08a58" stroke-width="3"/><path d="M${sx-52} ${sy-44} L${sx} ${sy-86} L${sx+52} ${sy-44}" fill="none" stroke="${I}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M${sx-52} ${sy-44} L${sx} ${sy-86} L${sx+52} ${sy-44}" fill="none" stroke="#fbfdff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`
      +`<circle cx="${sx}" cy="${sy-58}" r="9" fill="#ffd36e" ${L(1.8)}/><path d="M${sx-4} ${sy-62} q-6 -6 -8 -12 M${sx-6} ${sy-66} l-6 0 M${sx+4} ${sy-62} q6 -6 8 -12 M${sx+6} ${sy-66} l6 0" stroke="#8a5a34" stroke-width="2" fill="none" stroke-linecap="round"/>`
      +`<rect x="${sx+42}" y="${sy-14}" width="22" height="14" rx="3" fill="#e8c86a" ${L(1.8)}/><path d="M${sx+48} ${sy-14} v14 M${sx+58} ${sy-14} v14" stroke="#b8923a" stroke-width="1.6"/><path d="M${sx+42} ${sy-14} h22" stroke="#fbfdff" stroke-width="3" stroke-linecap="round"/>`;
    for(let i=0;i<5;i++)zone+=`<path d="M${sx-30-i*14} ${sy+16+i*8} q2 -5 4 0 M${sx-24-i*14} ${sy+18+i*8} q2 -5 4 0" stroke="#8fa2c8" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    block(sx,sy-40,60,56);
    zone+=snowman(X(21)+88,Y(21)+30,.9)+snowman(X(21)+120,Y(21)+38,.6,"#4f8a5a","#9ec3ef");block(X(21)+100,Y(21)+10,40,40);
    // cristaux de glace qui scintillent
    const cr=(x,y,s)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${s})" ${L(1.8)}><path d="M0 0 L-6 -16 L0 -30 L6 -16Z" fill="#cdeeff"/><path d="M-8 0 L-14 -10 L-10 -20 L-4 -8Z M8 0 L14 -12 L10 -18 L4 -8Z" fill="#a8dcf7"/><path d="M-2 -14 L0 -26" stroke="#fff" stroke-width="1.6"/></g>`;
    [[40,Y(23)+20,1],[64,Y(23)+34,.7],[350,Y(24)+30,.9],[372,Y(24)+44,.6]].forEach(([x,y,s])=>{zone+=glow(x,y-14,22,.45)+cr(x,y,s);block(x,y-10,16,18)})}

  // des sapins partout ailleurs, plus serrés sur les bords, jamais sur le chemin ni sur un dessin
  const trees=[];for(let i=0;i<900&&trees.length<110;i++){const edge=r()<.6,x=edge?(r()<.5?8+r()*60:332+r()*60):10+r()*380,y=NM_TOP-30+r()*(H-NM_TOP-330);
    if(!free(x,y,48)||trees.some(t=>Math.hypot(t.x-x,t.y-y)<26))continue;trees.push({x,y,h:34+r()*36,t:r()<.3?1:0,d:r()<.08})}
  trees.sort((a,b)=>a.y-b.y);const tHTML=trees.map(t=>fir(t.x,t.y,t.h,t.t,t.d)).join("");
  // des réverbères au bord du chemin, un nuit sur trois
  let lamps="";for(let n=2;n<=NOEL_NIGHTS.length;n+=3){const p=nmPt(n),x=p.x>200?p.x-58:p.x+58;if(free(x,p.y+20,30))lamps+=lamp(f(x),f(p.y+26))}
  // des traces de pas sur le chemin
  let steps="";for(let i=0;i<pathPts.length;i+=3){const p=pathPts[i],q=pathPts[i+1]||p,a=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;steps+=`<g transform="translate(${f(p.x)} ${f(p.y)}) rotate(${f(a+90)})"><ellipse cx="-4" cy="0" rx="2" ry="3" fill="#b8c6e4"/><ellipse cx="4" cy="6" rx="2" ry="3" fill="#b8c6e4"/></g>`}

  const lit=!!S.noelRead[NOEL_NIGHTS.length];
  const gang=[["grelot",-120,-6],["ramure",-74,14],["paillette",74,14],["barbeneige",120,-6]].map(([id,dx,dy])=>`<g transform="translate(${200+dx-26} ${NM_TOP-78+dy}) scale(.44)">${foxArt(FOX[id],lit?{pose:"happy"}:{pose:"sit",sil:true}).replace("<svg ",'<svg width="120" height="116" ')}</g>`).join("");
  return `<svg viewBox="0 0 ${NM_W} ${H}" aria-hidden="true"><defs>
      <linearGradient id="nc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1640"/><stop offset=".65" stop-color="#2e3c86"/><stop offset="1" stop-color="#6a70b8"/></linearGradient>
      <linearGradient id="nc-aur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cf2c0" stop-opacity="0"/><stop offset=".6" stop-color="#7cf2c0" stop-opacity=".5"/><stop offset="1" stop-color="#7cf2c0" stop-opacity="0"/></linearGradient>
      <linearGradient id="nc-aur2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d79cf2" stop-opacity="0"/><stop offset=".6" stop-color="#d79cf2" stop-opacity=".35"/><stop offset="1" stop-color="#d79cf2" stop-opacity="0"/></linearGradient>
      <linearGradient id="nc-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d3ef"/><stop offset=".08" stop-color="#e4eaf8"/><stop offset=".5" stop-color="#eef2fb"/><stop offset="1" stop-color="#e6ecf9"/></linearGradient>
      <linearGradient id="nc-ice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6f6ff"/><stop offset=".5" stop-color="#b6dcf2"/><stop offset="1" stop-color="#8fc0e4"/></linearGradient>
      <radialGradient id="nc-glow"><stop offset="0" stop-color="#ffe7a0" stop-opacity=".9"/><stop offset=".45" stop-color="#ffd27a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
    <rect width="${NM_W}" height="${H}" fill="url(#nc-snow)"/>
    <rect width="${NM_W}" height="270" fill="url(#nc-sky)"/>${stars}
    <path d="M-20 70 Q100 10 200 60 Q300 110 420 40 L420 120 Q300 190 200 130 Q100 80 -20 150Z" fill="url(#nc-aur)"/><path d="M-20 110 Q120 60 220 100 Q320 140 420 90 L420 120 Q320 180 220 140 Q120 110 -20 160Z" fill="url(#nc-aur2)"/>
    <circle cx="332" cy="50" r="34" fill="#fff6d0" opacity=".14"/><circle cx="332" cy="50" r="19" fill="#fff8dc"/><circle cx="326" cy="46" r="4" fill="#efe4bc"/><circle cx="338" cy="56" r="2.6" fill="#efe4bc"/>
    <path d="M-10 214 L50 146 L96 186 L160 118 L222 182 L282 128 L346 190 L410 150 V290 H-10Z" fill="#4c5698"/><path d="M50 146 L64 162 L56 160 L46 166Z M160 118 L176 138 L166 135 L154 142Z M282 128 L298 146 L288 144 L276 150Z" fill="#dfe6ff"/>
    <path d="M-10 236 L40 200 L90 232 L150 196 L210 236 L270 204 L330 236 L410 206 V290 H-10Z" fill="#6670b0"/>
    ${[...Array(12)].map((_,i)=>fir(8+i*36,252+(i%2)*6,26+(i%3)*6,1)).join("")}
    <path d="M-10 256 Q100 236 200 254 Q300 236 410 256 V300 H-10Z" fill="#e2e8f7"/>
    ${drifts}${sparkle}${back}
    <path d="${d}" fill="none" stroke="#9fb0d8" stroke-width="38" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f9fbff" stroke-width="29" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#e3e9f7" stroke-width="12" stroke-linecap="round"/>${steps}
    ${zone}${tHTML}${lamps}
    ${nmBigTree(200,NM_TOP-40,lit)}${gang}
    ${fir(22,H-150,64)}${fir(380,H-156,70)}${fir(52,H-120,44,1)}${nmLodge(200,H-36,1.12)}</svg>`}
