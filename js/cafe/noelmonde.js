/* Café Frimousse : le monde de Noël (01/12/2026, Joffray : « un évent spécial Noël en dehors des saisons, Japon, France et Italie »,
   « un monde mais éphémère », « ouvert à tous »). Visible du 1er décembre au 6 janvier sur l'écran des mondes (MONDES), en premier.
   En y entrant, l'animation de Noël se lance à chaque fois (Joffray : « dès qu'on rentre dans le monde de Noël bien sûr »), puis la
   carte : un chemin dans la neige de 24 nuits (les Nuits de Noël de noelnuits.js), du chalet-café de Barbe-Neige en bas jusqu'au grand
   sapin en haut. Ce qu'on y gagne reste : sucres d'orge, Guimauve au café toute l'année (S.noelKeep), étoiles gardées pour l'an prochain.
   L'histoire (idée de Joffray : « la préparation de Noël qui prend du temps, chaque renard qui arrive est perdu… y'en a à chaque fois
   qui propose d'aller le retrouver ») suit les chapitres de Noël de la Clairière : Guimauve tient le chalet, Grelot part chercher une
   graine de sapin et ne revient pas, Ramure part le chercher, puis Paillette, la bande de Balafre pille le goûter, Boule-de-Neige file
   à son record, Barbe-Neige part sans renne et s'écrase… et tout le monde rentre pour la Grande nuit de Noël. Les indices renvoient
   vers la clairière du joueur, sans rien bloquer. Scènes NOEL_SCENES jouées à la première réussite d'une nuit, pas avant leur date (S.noelRead). */
// la bande de Balafre vit dans la Clairière (sauvages.js) : le Café n'en a que le dessin, pour les dialogues (jamais clients)
if(!FOX.balafre)FOX.balafre={id:"balafre",name:"Balafre",mark:"balafre",eye:"#f2c94a",line:"#0d0b10",c:{b:"#2b2730",ch:"#57505d",e:"#15121a",s:"#15121a",t:"#4b4552"}};
if(!FOX.filou)FOX.filou={id:"filou",name:"Filou",mark:"masque",c:{b:"#9a9aa6",ch:"#f1f1f4",e:"#3f3f4c",s:"#3f3f4c",t:"#f1f1f4"}};
if(!FOX.radar)FOX.radar={id:"radar",name:"Radar",ears:1.75,c:{b:"#f0d6a4",ch:"#fffaf0",e:"#c79a5a",s:"#c79a5a",t:"#fffaf0"}};
S.noelRead=S.noelRead||{};S.noelSeen=S.noelSeen||{};
// les invités de Noël déjà croisés : dans une scène, ou servis pendant une nuit (01/12/2026, Joffray : ils n'étaient pas grisés)
const noelMet=id=>!!(S.noelSeen[id]||S.happy[id]);
const noelTalk=(lines,done)=>{lines.forEach(l=>{if(FOX[l[0]])S.noelSeen[l[0]]=1});save();itTalk(lines,done)};
let inNoel=false;

/* ---------- l'histoire ---------- */
const NOEL_HELLO=()=>[
  ["guimauve","joy",`Bienvenue au chalet de Barbe-Neige, ${ME()} ! Moi, c'est Guimauve.`],
  ["guimauve","open","Chaque hiver, on prépare ici le goûter de la grande tournée : vin chaud, pain d'épice, sucres d'orge… Il y a du monde à servir !"],
  ["grelot","joy","Et moi, c'est Grelot, le lutin ! Gling-gling ! Je m'occupe du grand sapin."],
  ["grelot","surprise","Enfin… il n'y a pas encore de sapin. Mais j'ai un plan !"],
  ["guimauve","joy","Vingt-quatre nuits jusqu'à Noël. Suis le chemin dans la neige : chaque nuit réussie ouvre la suivante."]];
// chaque scène a sa nuit et sa date (d = jour de décembre, xmasDay) : l'histoire du Café suit le calendrier de la Clairière
// (01/12/2026, Joffray : « on voit déjà Ramure au deuxième jour », il arrive le 8 à la Clairière). Grelot le 1er, Ramure le 8,
// Paillette le 15, la bande le 19, Barbe-Neige le 24 : chacun part du chalet quelques jours avant d'arriver chez le joueur.
// Une nuit réussie avant la date garde sa scène pour plus tard (noelPending, jouée à l'entrée de la carte).
const NOEL_SCENES={
  1:{d:1,l:()=>[["grelot","open","Il nous faut une graine de sapin magique. J'en ai senti une, au sud, du côté d'une clairière."],
    ["guimauve","sad","Grelot, il neige fort… Tu reviens avant la nuit ?"],["grelot","joy","Promis ! Gling-gling !"]]},
  2:{d:2,l:()=>[["guimauve","sad","Grelot n'est pas rentré. Son bonnet n'est plus au clou, sa tasse est encore pleine…"],
    ["guimauve","open","Il est têtu, ce lutin. Quand il a une idée en tête… Il reviendra, j'en suis sûre."]]},
  4:{d:3,l:()=>[["guimauve","surprise","Une chouette est passée. Elle a vu un petit lutin planter une graine devant une maison en rondins."],
    ["guimauve","joy",`Une maison en rondins dans une clairière… c'est chez toi, ${ME()} ! Grelot y est peut-être.`]]},
  6:{d:4,l:()=>[["guimauve","joy",`Une lettre de Grelot ! « Je suis chez ${ME()}, la graine a germé. Je reste veiller sur le petit sapin. »`],
    ["guimauve","sad","Veiller sur un sapin… Et la tournée, alors ? Barbe-Neige a besoin de lui ici."]]},
  8:{d:6,l:()=>[["ramure","open","Je vais chercher Grelot et le ramener. Je connais la forêt mieux que personne."],
    ["guimauve","surprise","Ramure, la mare est gelée par là-bas. Toi et la glace…"],["ramure","shy","Je… marcherai doucement."]]},
  10:{d:8,l:()=>[["guimauve","surprise",`Des traces de sabots jusqu'à une mare gelée… Ramure a glissé, c'est sûr. Encore du côté de ta clairière, ${ME()}.`]]},
  12:{d:13,l:()=>[["paillette","joy","Bonsoir ! Je suis Paillette. Je suis tombée d'un sapin il y a très longtemps… depuis, je roule."],
    ["paillette","open","Moi, je brille : on me verra de très loin. Je vais retrouver Ramure !"],
    ["guimauve","sad","Ne roule pas trop vite dans les descentes…"]]},
  13:{d:14,l:()=>[["guimauve","sad","Paillette ne revient pas non plus. Je tiens le chalet toute seule…"],
    ["bouleneige","joy","Pas toute seule ! Je suis Boule-de-Neige. Je reste avec toi. Et je fonds jamais, promis."],
    ["guimauve","joy",`Merci… Avec ${ME()} au service, on va y arriver.`]]},
  14:{d:15,l:()=>[["bouleneige","surprise","Quelqu'un a allumé des lanternes dans la forêt. Paillette adore les lumières : elle a dû les suivre."]]},
  16:{d:16,l:()=>[["balafre","open","C'est ici, le goûter ? Les biscuits, c'est pour nous. C'est le tribut."],
    ["filou","joy","Ouais ouais, bien vu chef !"],["radar","shy","Et… le chocolat chaud aussi ?"],
    ["guimauve","surprise","Hé ! C'est pour la tournée !"],["bouleneige","sad","Trop tard, ils sont partis avec le panier…"]]},
  18:{d:18,l:()=>[["bouleneige","open","Ils avaient surtout l'air d'avoir froid. Ils sont partis vers ta clairière."],
    ["bouleneige","joy","Et là-bas, on peut rouler une boule de neige géante… Un record du monde ! Il faut que j'y aille !"],
    ["guimauve","sad","Toi aussi ?…"]]},
  20:{d:22,l:()=>[["barbeneige","open","Plus de lutin, plus de renne, plus de boule… La tournée, c'est dans deux nuits !"],
    ["barbeneige","joy","Je pars les chercher moi-même. En traîneau !"],
    ["guimauve","surprise","Sans Ramure pour le tirer ? Chef…"],["barbeneige","joy","Tout est calculé !"]]},
  22:{d:24,l:()=>[["guimauve","surprise",`Tu as entendu ce BOUM ? Du côté de ta clairière, ${ME()}…`],["guimauve","sad","Barbe-Neige… Pourvu qu'il aille bien."]]},
  23:{d:24,l:()=>[["guimauve","joy",`Une lettre de Grelot ! « Tout le monde est chez ${ME()}. Le chef a réparé son traîneau. On rentre pour la Grande nuit ! »`]]},
  24:{d:25,l:()=>[["barbeneige","joy","Oh oh oh ! On est rentrés, Guimauve !"],
    ["grelot","joy","Le sapin a poussé, Ramure a retrouvé ses sabots, et Paillette brille sur la plus haute branche !"],
    ["ramure","shy","J'ai… un peu glissé."],["paillette","joy","On a vu le chalet de loin, tout illuminé !"],
    ["balafre","shy","On… rapporte le panier. Il manque quelques biscuits."],["radar","joy","Mais on a gardé du chocolat chaud pour toi !"],
    ["guimauve","joy","Tout le monde est là… C'est le plus beau des Noëls."],
    ["barbeneige","joy",`${ME()}, tu as tenu le chalet vingt-quatre nuits. Guimauve viendra au Café toute l'année !`]]}};
const noelDate=d=>d>31?`${d-31} janvier`:`${d===1?"1er":d} décembre`;
// une scène est prête quand sa nuit est réussie et que sa date est arrivée
const noelReady=n=>{const sc=NOEL_SCENES[n];return !!sc&&!S.noelRead[n]&&(S.noelStars[n]||0)>0&&xmasDay()>=sc.d};
function noelScene(n,done){if(!noelReady(n)){done();return}S.noelRead[n]=1;save();noelTalk(NOEL_SCENES[n].l(),done)}
// les scènes en attente (nuit réussie avant leur date), jouées dans l'ordre en arrivant sur la carte
function noelPending(){const n=Object.keys(NOEL_SCENES).map(Number).find(noelReady);if(n)noelScene(n,()=>{renderNoelMap();setTimeout(noelPending,250)})}

/* ---------- entrer dans le monde ---------- */
function openNoelWorld(){
  if(!xmasDay()){toast("Le monde de Noël revient le 1er décembre.");return}
  inNoel=true;closeSheet();closeWorlds();closeMap();
  if(WORLD){WORLD="";fillQuests()} // les nuits reprennent les journées du premier café
  if(!G||!G.run){SEA="hiver";renderDecor();dirty=true}
  noelIntro(()=>{openNoelMap();if(!S.noelHello){S.noelHello=1;save();setTimeout(()=>noelTalk(NOEL_HELLO(),noelPending),300)}else setTimeout(noelPending,300)});
}
function closeNoelMap(){const m=$("nmap");if(m)m.hidden=true;document.body.style.overflow=""}
const noelCur=()=>{for(let n=1;n<=NOEL_NIGHTS.length;n++)if(!(S.noelStars[n]>0))return n;return NOEL_NIGHTS.length};

/* ---------- la carte ---------- */
const NM_W=400,NM_GAP=84,NM_TOP=300,NM_BOT=450,NM_H=NM_TOP+NM_BOT+(NOEL_NIGHTS.length-1)*NM_GAP;
const nmPt=n=>({x:200+105*Math.sin((n-1)*.85),y:NM_H-NM_BOT-(n-1)*NM_GAP});
const nmFir=(x,y,s,c="#2f7050")=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="${(2.6/s).toFixed(2)}" stroke-linejoin="round"><rect x="-4" y="6" width="8" height="10" fill="#7a4a2e"/><path d="M0 -72 L17 -44 H9 L25 -18 H14 L31 8 H-31 L-14 -18 H-25 L-9 -44 H-17Z" fill="${c}"/>`
  +`<path d="M0 -72 L7 -61 Q0 -57 -7 -61Z M-17 -44 Q0 -37 17 -44 L12 -51 Q0 -46 -12 -51Z M-25 -18 Q0 -9 25 -18 L19 -26 Q0 -19 -19 -26Z M-31 8 Q0 17 31 8 L25 0 Q0 8 -25 0Z" fill="#f4f8ff" stroke="none"/></g>`;
const nmLamp=(x,y)=>`<g transform="translate(${x} ${y})"><circle cy="-40" r="14" fill="#ffe08a" opacity=".3"/><g stroke="${INK}" stroke-width="2"><path d="M0 0 V-34" stroke-width="4"/><path d="M0 0 V-34" stroke="#3d4560" stroke-width="2"/><rect x="-6" y="-46" width="12" height="13" rx="2" fill="#ffe08a"/><path d="M-8 -46 H8 L4 -51 H-4Z" fill="#3d4560"/></g><ellipse cy="-52" rx="6" ry="2.2" fill="#f8fbff"/></g>`;
const nmGift=(x,y,c,b,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="2" stroke-linejoin="round"><rect x="-8" y="-12" width="16" height="12" rx="1.5" fill="${c}"/><path d="M0 -12 V0" stroke="${b}" stroke-width="3"/><path d="M0 -12 q-6 -6 -7 -1 q2 2 7 1 q6 -6 7 -1 q-2 2 -7 1Z" fill="${b}" stroke-width="1.4"/></g>`;
const nmSnowman=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="2.4"><circle cy="-14" r="14" fill="#f8fbff"/><circle cy="-36" r="10" fill="#f8fbff"/><circle cx="-3.6" cy="-38" r="1.3" fill="${INK}" stroke="none"/><circle cx="3.6" cy="-38" r="1.3" fill="${INK}" stroke="none"/><path d="M0 -34 l8 2 -8 2Z" fill="#f0903a" stroke-width="1.2"/><path d="M-9 -28 Q0 -24 9 -28" stroke="#e0505a" stroke-width="4.4" fill="none"/></g>`;
// le grand chalet de Barbe-Neige (01/12/2026, Joffray : « le chalet faut qu'il en impose, c'est celui du père Noël ») : soubassement de
// pierre, deux ailes et un grand corps central à étage, toits lourds de neige et de glaçons, clocheton à grelot d'or, deux cheminées
// qui fument, balcon à l'enseigne, grande porte cintrée à clous dorés et couronne, lanternes, sucres d'orge géants, cadeaux.
// Repère local : centre en x = 0, sol en y = 0 ; environ 330 de large et 305 de haut.
function nmLodge(cx,by,k=1){const I=INK,L=(w=2.6)=>`stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`,C=["#ffe08a","#ff9aae","#a8e2ff","#b8f0a0"];
  const logs=(x,y,w,h)=>{let s="";for(let v=y+9;v<y+h;v+=9)s+=`<path d="M${x+2} ${v} H${x+w-2}" stroke="#8a5a34" stroke-width="1.5"/>`;return s};
  // un toit à deux pentes : bois sombre, épaisse couche de neige, glaçons, guirlande d'ampoules
  const roof=(x1,yb,xm,yt,x2,lights)=>{const P=`M${x1} ${yb} L${xm} ${yt} L${x2} ${yb}`;let ic="",lt="";
    for(let i=1;i<14;i++){const t=i/14,x=x1+(x2-x1)*t,y=t<.5?yb+(yt-yb)*t*2:yt+(yb-yt)*(t-.5)*2;if(Math.abs(t-.5)<.06)continue;
      ic+=`<path d="M${(x-2).toFixed(1)} ${(y+5).toFixed(1)} L${x.toFixed(1)} ${(y+11+(i%3)*3).toFixed(1)} L${(x+2).toFixed(1)} ${(y+5).toFixed(1)}Z" fill="#e4f2ff"/>`;
      if(lights)lt+=`<circle cx="${x.toFixed(1)}" cy="${(y+7).toFixed(1)}" r="2.6" fill="${C[i%4]}" ${L(1)}/>`}
    return `<path d="${P}" fill="none" stroke="${I}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="${P}" fill="none" stroke="#6e3434" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`
      +`<g stroke="${I}" stroke-width="1">${ic}</g>`
      +`<path d="M${x1-4} ${yb-6} L${xm} ${yt-9} L${x2+4} ${yb-6}" fill="none" stroke="${I}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1-4} ${yb-6} L${xm} ${yt-9} L${x2+4} ${yb-6}" fill="none" stroke="#fbfdff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`
      +`<path d="M${x1+6} ${yb-13} L${xm} ${yt-13}" stroke="#dbe7f6" stroke-width="2.4" stroke-linecap="round"/>`+lt};
  const win=(x,y,w,h)=>`<rect x="${x-6}" y="${y-6}" width="${w+12}" height="${h+12}" rx="8" fill="#ffd27a" opacity=".22"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#ffd98a" ${L(2.2)}/><path d="M${x+w/2} ${y} V${y+h} M${x} ${y+h*.45} H${x+w}" stroke="#8a5a34" stroke-width="2"/>`
    +`<rect x="${x-3}" y="${y-4}" width="${w+6}" height="5" rx="2" fill="#fbfdff" ${L(1.6)}/><rect x="${x-3}" y="${y+h-1}" width="${w+6}" height="5" rx="2" fill="#fbfdff" ${L(1.6)}/>`;
  const smoke=(x,y)=>[0,1,2].map(i=>`<circle cx="${x+i*5}" cy="${y-8-i*11}" r="${5+i*2.4}" fill="#eef2fb" opacity="${.75-i*.2}"/>`).join("");
  const chimney=(x,y,h)=>smoke(x+8,y)+`<rect x="${x}" y="${y}" width="17" height="${h}" fill="#a04a3a" ${L(2.4)}/><path d="M${x} ${y+9} H${x+17} M${x} ${y+18} H${x+17} M${x+8} ${y} V${y+9} M${x+4} ${y+9} V${y+18} M${x+12} ${y+18} V${y+27}" stroke="#7a3028" stroke-width="1.2"/><rect x="${x-3}" y="${y-6}" width="23" height="8" rx="4" fill="#fbfdff" ${L(2)}/>`;
  const cane=x=>`<g ${L(2)}><path d="M${x} 0 V-38 a7 7 0 0 1 14 0" fill="none" stroke-width="7.5"/><path d="M${x} 0 V-38 a7 7 0 0 1 14 0" fill="none" stroke="#fffaf2" stroke-width="4.4" stroke-linecap="round"/><path d="M${x} 0 V-38 a7 7 0 0 1 14 0" fill="none" stroke="#e0505a" stroke-width="4.4" stroke-dasharray="3.4 3.4"/></g>`;
  const lantern=(x,y)=>`<circle cx="${x}" cy="${y}" r="11" fill="#ffd27a" opacity=".35"/><path d="M${x} ${y-12} V${y-8}" ${L(1.6)}/><rect x="${x-5}" y="${y-8}" width="10" height="13" rx="2" fill="#ffe08a" ${L(1.8)}/><path d="M${x-6} ${y-8} H${x+6} L${x+4} ${y-11} H${x-4}Z" fill="#3d3550"/>`;
  const gift=(x,c,b,w,h)=>`<g ${L(2)}><rect x="${x-w/2}" y="${-h}" width="${w}" height="${h}" rx="1.5" fill="${c}"/><path d="M${x} ${-h} V0" stroke="${b}" stroke-width="3"/><path d="M${x} ${-h} q-6 -6 -7 -1 q2 2 7 1 q6 -6 7 -1 q-2 2 -7 1Z" fill="${b}" stroke-width="1.4"/></g>`;
  let s=`<ellipse cx="0" cy="4" rx="170" ry="12" fill="#ffd27a" opacity=".25"/>`;
  s+=chimney(-128,-152,44)+chimney(104,-148,40);
  // les deux ailes
  s+=`<g ${L(3)}><rect x="-148" y="-110" width="92" height="88" fill="#a8703f"/><rect x="56" y="-110" width="92" height="88" fill="#a8703f"/></g>`+logs(-148,-110,92,88)+logs(56,-110,92,88);
  s+=win(-136,-88,24,28)+win(-92,-88,24,28)+win(68,-88,24,28)+win(112,-88,24,28);
  s+=roof(-160,-104,-102,-150,-44,1)+roof(44,-104,102,-150,160,1);
  // le corps central, son pignon, le clocheton et son grelot d'or
  s+=`<g ${L(3)}><rect x="-66" y="-164" width="132" height="142" fill="#b9814f"/><path d="M-66 -160 L0 -230 L66 -160Z" fill="#b9814f"/></g>`+logs(-66,-164,132,142);
  for(let v=-216;v<-162;v+=9){const hw=(v+230)*66/70;s+=`<path d="M${(-hw+3).toFixed(1)} ${v} H${(hw-3).toFixed(1)}" stroke="#8a5a34" stroke-width="1.5"/>`}
  s+=`<circle cx="0" cy="-190" r="16" fill="#ffd27a" opacity=".3"/><circle cx="0" cy="-190" r="12" fill="#ffd98a" ${L(2.4)}/><path d="M0 -199 l2.4 5 5.4.6 -4 3.8 1 5.4 -4.8 -2.6 -4.8 2.6 1 -5.4 -4 -3.8 5.4 -.6z" fill="#f2c45a" ${L(1.2)}/>`;
  s+=win(-50,-150,22,26)+win(28,-150,22,26);
  s+=`<g ${L(2.4)}><rect x="-14" y="-276" width="28" height="30" fill="#b9814f"/><path d="M-20 -276 L0 -300 L20 -276Z" fill="#c0453f"/><circle cx="0" cy="-303" r="3" fill="#f2c45a"/></g><path d="M-8 -270 Q0 -280 8 -270 V-252 H-8Z" fill="#3d2a35"/><path d="M-6 -258 Q-6 -268 0 -268 Q6 -268 6 -258Z" fill="#f2c45a" ${L(1.4)}/><circle cx="0" cy="-256" r="1.6" fill="${I}"/><path d="M-22 -276 Q0 -282 22 -276" stroke="#fbfdff" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  s+=roof(-80,-152,0,-238,80,1);
  // le balcon et son enseigne
  s+=`<g ${L(2.4)}><rect x="-60" y="-118" width="120" height="7" fill="#8a5a34"/><path d="M-58 -111 V-96 M-44 -111 V-96 M-30 -111 V-96 M30 -111 V-96 M44 -111 V-96 M58 -111 V-96 M-60 -96 H60" stroke="#8a5a34"/><rect x="-60" y="-121" width="120" height="5" rx="2.5" fill="#fbfdff"/></g>`
    +`<rect x="-54" y="-112" width="108" height="17" rx="4" fill="#efcf9c" ${L(2.2)}/><text x="0" y="-100" text-anchor="middle" font-family="'Mochiy Pop One',sans-serif" font-size="9" fill="#a8303a">Chez Barbe-Neige</text>`
    +`<path d="M-60 -121 Q-45 -112 -30 -121 Q-15 -112 0 -121 Q15 -112 30 -121 Q45 -112 60 -121" fill="none" stroke="#4f8a5a" stroke-width="3.4"/>${[-45,-15,15,45].map(x=>`<circle cx="${x}" cy="-114" r="2.4" fill="#e0505a"/>`).join("")}`;
  // la grande porte cintrée, ses clous dorés, sa couronne, les lanternes
  s+=`<path d="M-30 -22 V-66 Q0 -96 30 -66 V-22Z" fill="#b8343a" ${L(3)}/><path d="M0 -88 V-22" stroke="#8a2530" stroke-width="2"/><path d="M-30 -66 Q0 -96 30 -66" fill="none" stroke="#f2c45a" stroke-width="3"/>`
    +[-20,-10,10,20].map(x=>[-58,-44,-30].map(y=>`<circle cx="${x}" cy="${y}" r="1.5" fill="#f2c45a"/>`).join("")).join("")+`<circle cx="-5" cy="-44" r="2" fill="#f2c45a" ${L(1)}/><circle cx="5" cy="-44" r="2" fill="#f2c45a" ${L(1)}/>`
    +`<circle cx="0" cy="-70" r="11" fill="none" stroke="${I}" stroke-width="8"/><circle cx="0" cy="-70" r="11" fill="none" stroke="#4f8a5a" stroke-width="5"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${(Math.cos(i*1.05)*11).toFixed(1)}" cy="${(-70+Math.sin(i*1.05)*11).toFixed(1)}" r="1.8" fill="#e0505a"/>`).join("")}<path d="M0 -60 l-6 7 M0 -60 l6 7" stroke="#e0505a" stroke-width="3.4" stroke-linecap="round"/><circle cx="0" cy="-60" r="3" fill="#e0505a"/>`
    +lantern(-44,-58)+lantern(44,-58);
  // soubassement de pierre et marches
  s+=`<rect x="-152" y="-24" width="304" height="24" fill="#9aa0b8" ${L(3)}/><path d="M-152 -12 H152" stroke="#6f7590" stroke-width="1.4"/>`;
  for(let r=0;r<2;r++)for(let x=-138+(r?14:0);x<150;x+=28)s+=`<path d="M${x} ${-24+r*12} v12" stroke="#6f7590" stroke-width="1.4"/>`;
  s+=`<g ${L(2.4)}><rect x="-38" y="-10" width="76" height="10" fill="#c5cad8"/><rect x="-32" y="-20" width="64" height="10" fill="#d6dae6"/></g><path d="M-36 -10 h72" stroke="#fbfdff" stroke-width="3"/>`;
  s+=cane(-64)+cane(50)+gift(-96,"#e0505a","#f2c45a",18,14)+gift(-80,"#7fb06a","#fffaf2",14,10)+gift(-112,"#9ec3ef","#e0505a",12,9)+gift(88,"#c9a8ec","#f2c45a",16,12)+gift(104,"#f2c45a","#e0505a",12,16);
  s+=`<path d="M-176 2 Q-150 -10 -128 0 M128 0 Q150 -10 176 2" fill="#fbfdff" stroke="${I}" stroke-width="2.4"/>`;
  return `<g transform="translate(${cx} ${by}) scale(${k})">${s}</g>`}
// le grand sapin du sommet, décoré ; son étoile ne s'allume qu'après la Grande nuit
function nmBigTree(cx,by,lit){const L=["#ffe08a","#ff9aae","#a8e2ff","#b8f0a0"];let b="";
  [[-15,-47,15,-45],[-23,-21,23,-19],[-30,4,30,6]].forEach(([a,y1,c,y2],j)=>{for(let t=.1;t<.95;t+=.2){const x=a+(c-a)*t,y=y1+(y2-y1)*t+Math.sin(t*Math.PI)*6;b+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2" fill="${L[(j*5+Math.round(t*10))%4]}" stroke="${INK}" stroke-width=".5"/>`}});
  return `<g transform="translate(${cx} ${by}) scale(2.2)">${lit?`<circle cy="-80" r="20" fill="#fff3a8" opacity=".35"/>`:""}<g stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"><rect x="-5" y="6" width="10" height="12" fill="#7a4a2e"/><path d="M0 -72 L17 -44 H9 L25 -18 H14 L31 8 H-31 L-14 -18 H-25 L-9 -44 H-17Z" fill="#2f7050"/></g>
    <path d="M0 -72 L7 -61 Q0 -57 -7 -61Z M-17 -44 Q0 -37 17 -44 L12 -51 Q0 -46 -12 -51Z M-25 -18 Q0 -9 25 -18 L19 -26 Q0 -19 -19 -26Z M-31 8 Q0 17 31 8 L25 0 Q0 8 -25 0Z" fill="#f4f8ff"/>${b}
    <path d="M0 -88 l2.5 5.2 5.7.8 -4.1 4 1 5.6 -5.1 -2.7 -5.1 2.7 1 -5.6 -4.1 -4 5.7 -.8z" fill="${lit?"#ffe680":"#d8d2c0"}" stroke="${INK}" stroke-width="1" stroke-linejoin="round"/></g>`}
// les étapes de l'histoire sur le chemin (dessinées du côté libre du chemin)
function nmMarks(){const side=n=>nmPt(n).x>200?95:305,y=n=>nmPt(n).y;let s="";
  // un panneau vers la clairière (nuit 4)
  s+=`<g transform="translate(${side(4)} ${y(4)+20})" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"><path d="M0 0 V-40" stroke-width="4"/><path d="M0 0 V-40" stroke="#8a5a3a" stroke-width="2"/><path d="M-34 -48 H24 L32 -40 L24 -32 H-34Z" fill="#e8c08a"/><text x="-4" y="-36.5" text-anchor="middle" font-family="'Zen Maru Gothic',sans-serif" font-weight="900" font-size="9" fill="#5b4250" stroke="none">Clairière</text><path d="M-30 -48 q8 -6 16 0 q8 -6 16 0" fill="none" stroke="#f8fbff" stroke-width="4" stroke-linecap="round"/></g>`;
  // la mare gelée et les traces de sabots (nuit 9)
  { const x=side(9),Y=y(9)+10;s+=`<ellipse cx="${x}" cy="${Y}" rx="54" ry="20" fill="#bfe3f5" stroke="${INK}" stroke-width="2.4"/><path d="M${x-30} ${Y-6} l16 0 M${x+6} ${Y+4} l20 0 M${x-10} ${Y-12} l10 0" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`
    +[0,1,2,3].map(i=>`<path d="M${x-62+i*-12} ${Y+22+i*10} q2 -5 4 0 M${x-56+i*-12} ${Y+24+i*10} q2 -5 4 0" stroke="#8fa2c8" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join("")}
  // une rangée de lanternes (nuit 14)
  s+=[0,1,2].map(i=>nmLamp(side(14)-34+i*34,y(14)+28-i*6)).join("");
  // le panier renversé de la bande et ses biscuits (nuit 16)
  { const x=side(16),Y=y(16)+20;s+=`<g stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"><path d="M${x-20} ${Y} L${x-14} ${Y-20} H${x+14} L${x+20} ${Y}Z" fill="#d8a46a" transform="rotate(-70 ${x} ${Y})"/>${[[18,4],[30,-2],[40,6]].map(([d,e])=>`<circle cx="${x+d}" cy="${Y+e}" r="5" fill="#c8844a"/>`).join("")}</g>`
    +[0,1,2,3,4].map(i=>`<g fill="#9aa8c6"><circle cx="${x+50+i*14}" cy="${Y-8-i*12}" r="2.4"/><circle cx="${x+46+i*14}" cy="${Y-13-i*12}" r="1.3"/><circle cx="${x+51+i*14}" cy="${Y-15-i*12}" r="1.3"/><circle cx="${x+55+i*14}" cy="${Y-12-i*12}" r="1.3"/></g>`).join("")}
  // la boule de neige géante du record (nuit 18)
  { const x=side(18),Y=y(18)+24;s+=`<ellipse cx="${x}" cy="${Y+2}" rx="40" ry="7" fill="#c7d3ec"/><circle cx="${x}" cy="${Y-30}" r="34" fill="#f8fbff" stroke="${INK}" stroke-width="2.6"/><path d="M${x-22} ${Y-44} q8 -12 22 -14" stroke="#dbe5f6" stroke-width="6" fill="none" stroke-linecap="round"/>`}
  // le traîneau planté dans la neige (nuit 22)
  { const x=side(22),Y=y(22)+20;s+=`<g transform="translate(${x} ${Y}) rotate(-24) scale(.62)" stroke-linejoin="round" stroke-linecap="round"><path d="M16 66 H120 Q134 66 134 54 M16 66 Q4 66 4 57 Q4 48 12 50" fill="none" stroke="${INK}" stroke-width="7"/><path d="M16 66 H120 Q134 66 134 54 M16 66 Q4 66 4 57 Q4 48 12 50" fill="none" stroke="#f2c45a" stroke-width="3.6"/><path d="M22 52 Q16 32 22 22 Q36 30 54 30 H104 Q118 28 124 12 Q138 30 128 52Z" fill="#d9414b" stroke="${INK}" stroke-width="3"/><path d="M24 46 H126" stroke="#f2c45a" stroke-width="2.6"/></g><path d="M${x-60} ${Y+16} Q${x} ${Y+2} ${x+60} ${Y+18}" fill="#f8fbff" stroke="${INK}" stroke-width="2.2"/>`
    +[0,1,2].map(i=>`<path d="M${x+20+i*10} ${Y-40-i*8} l3 -3 m-3 0 l3 3" stroke="#ffe08a" stroke-width="2" stroke-linecap="round"/>`).join("")}
  return s}
function nmSVG(){const r=rng(1225),H=NM_H,P=[];for(let n=1;n<=NOEL_NIGHTS.length;n++)P.push(nmPt(n));
  const start={x:200,y:H-400},end={x:200,y:NM_TOP-110},all=[start,...P,end];
  let d=`M${all[0].x} ${all[0].y}`;for(let i=1;i<all.length;i++){const a=all[i-1],b=all[i];d+=` C${a.x} ${(a.y+b.y)/2} ${b.x} ${(a.y+b.y)/2} ${b.x} ${b.y}`}
  const near=(x,y,m)=>all.some(p=>Math.hypot(p.x-x,p.y-y)<m)||P.some((p,i)=>{const q=P[i+1];if(!q)return false;const t=.5,mx=(p.x+q.x)/2,my=(p.y+q.y)/2;return Math.hypot(mx-x,my-y)<m});
  let stars="";for(let i=0;i<50;i++)stars+=`<circle cx="${(r()*400).toFixed(1)}" cy="${(r()*220).toFixed(1)}" r="${(.6+r()*1.3).toFixed(1)}" fill="#fff8e0" opacity="${(.5+r()*.5).toFixed(2)}"/>`;
  // sapins et décor tirés au hasard, jamais sur le chemin ni sur une étape
  const MK=[4,9,14,16,18,22].map(n=>({x:nmPt(n).x>200?95:305,y:nmPt(n).y}));
  let deco=[];for(let i=0;i<220&&deco.length<70;i++){const x=10+r()*380,y=NM_TOP-40+r()*(H-NM_TOP-470);if(near(x,y,62)||MK.some(m=>Math.hypot(m.x-x,m.y-y)<75)||deco.some(o=>Math.hypot(o.x-x,o.y-y)<34))continue;deco.push({x,y,k:r()})}
  deco.sort((a,b)=>a.y-b.y);
  const dHTML=deco.map(o=>o.k<.72?nmFir(o.x.toFixed(1),o.y.toFixed(1),(.55+o.k*.5).toFixed(2),o.k<.36?"#2f7050":"#356f54"):o.k<.82?nmSnowman(o.x.toFixed(1),o.y.toFixed(1),.8):o.k<.92?nmGift(o.x.toFixed(1),o.y.toFixed(1),["#e0505a","#7fb06a","#9ec3ef","#c9a8ec"][Math.floor(o.k*40)%4],"#f2c45a"):`<ellipse cx="${o.x.toFixed(1)}" cy="${o.y.toFixed(1)}" rx="20" ry="6" fill="#dbe4f5"/>`).join("");
  // des réverbères au bord du chemin, jamais dessus
  let lamps="";for(let n=2;n<=NOEL_NIGHTS.length;n+=3){const p=nmPt(n),x=p.x>200?p.x-62:p.x+62;lamps+=nmLamp(x.toFixed(1),(p.y+26).toFixed(1))}
  // tout le monde est rentré une fois la scène de la Grande nuit jouée (le 25 au plus tôt)
  const lit=!!S.noelRead[NOEL_NIGHTS.length];
  // autour du grand sapin, les amis perdus : en silhouette tant que la Grande nuit n'est pas réussie
  const gang=[["grelot",-120,-6],["ramure",-74,14],["paillette",74,14],["barbeneige",120,-6]].map(([id,dx,dy])=>`<g transform="translate(${200+dx-26} ${NM_TOP-78+dy}) scale(.44)">${foxArt(FOX[id],lit?{pose:"happy"}:{pose:"sit",sil:true}).replace("<svg ",'<svg width="120" height="116" ')}</g>`).join("");
  return `<svg viewBox="0 0 ${NM_W} ${H}" aria-hidden="true"><defs><linearGradient id="nm-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121a4a"/><stop offset=".7" stop-color="#3d4a92"/><stop offset="1" stop-color="#8a8cc8"/></linearGradient>
      <linearGradient id="nm-aur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cf2c0" stop-opacity="0"/><stop offset=".6" stop-color="#7cf2c0" stop-opacity=".45"/><stop offset="1" stop-color="#7cf2c0" stop-opacity="0"/></linearGradient>
      <linearGradient id="nm-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3eaf8"/><stop offset=".5" stop-color="#f4f7fd"/><stop offset="1" stop-color="#eaf0fa"/></linearGradient></defs>
    <rect width="${NM_W}" height="260" fill="url(#nm-sky)"/>${stars}<path d="M-20 90 Q100 30 200 80 Q300 130 420 60 L420 140 Q300 200 200 150 Q100 110 -20 170Z" fill="url(#nm-aur)"/>
    <circle cx="330" cy="54" r="26" fill="#fff6d0" opacity=".2"/><circle cx="330" cy="54" r="18" fill="#fff8dc"/>
    <path d="M-10 230 L60 150 L120 210 L190 130 L260 205 L330 140 L410 220 V280 H-10Z" fill="#5a64a4"/><path d="M60 150 L75 168 L66 166 L55 172Z M190 130 L206 150 L196 147 L184 154Z M330 140 L346 158 L336 156 L325 162Z" fill="#dfe6ff"/>
    <path d="M0 240 Q100 210 200 236 Q300 210 400 240 V${H} H0Z" fill="url(#nm-snow)"/>
    ${[...Array(9)].map((_,i)=>nmFir(10+i*48,262+(i%2)*8,.5,"#2f4a78")).join("")}
    <path d="${d}" fill="none" stroke="#c7d3ec" stroke-width="34" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fbfdff" stroke-width="25" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#c9d4ea" stroke-width="3" stroke-dasharray="3 11" stroke-linecap="round"/>
    ${nmMarks()}${dHTML}${lamps}
    ${nmBigTree(200,NM_TOP-40,lit)}${gang}
    ${nmFir(24,H-170,.9)}${nmFir(378,H-170,.9)}${nmLodge(200,H-36,1.12)}</svg>`}
function renderNoelMap(){
  const m=$("nmap"),cur=noelCur(),tot=Object.values(S.noelStars).reduce((a,b)=>a+b,0),H=NM_H;
  let h=nmSVG();
  NOEL_NIGHTS.forEach((N,i)=>{const n=i+1,p=nmPt(n),op=noelNightOpen(n),st=S.noelStars[n]||0;
    const cls=!op?"lock":st===3?"gold":st?"done":n===cur?"cur":"";
    h+=`<button class="node ${cls}${n===NOEL_NIGHTS.length?" nbig":""}" style="left:${(p.x/NM_W*100).toFixed(2)}%;top:${(p.y/H*100).toFixed(3)}%" data-noelnight="${n}" type="button" aria-label="${NOEL_NAMES[i]}, ${st} étoile${st>1?"s":""}${op?"":", verrouillée"}"><b>${n}</b>${NOEL_SCENES[n]&&!S.noelRead[n]&&op?(xmasDay()>=NOEL_SCENES[n].d?`<span class="nb nscene">!</span>`:`<span class="nsoon">suite le ${noelDate(NOEL_SCENES[n].d)}</span>`):""}<span class="nst">${[0,1,2].map(k=>`<i${k<st?' class="on"':""}>★</i>`).join("")}</span></button>`});
  const pc=noelNightOpen(cur)?nmPt(cur):{x:200,y:H-130};
  h+=`<div class="mfox" style="left:${(pc.x/NM_W*100).toFixed(2)}%;top:${(pc.y/H*100).toFixed(3)}%">${foxSVG({...FOX.roussette,acc:styleOf("acc").id||undefined},{pose:"happy"})}</div>`;
  // ceux qui sont au chalet à ce moment de l'histoire ; Guimauve ouvre le carnet, les autres bavardent (nmChat)
  h+=nmPresent().map(id=>`<button class="nmguim" style="left:${(NM_SPOT[id]/NM_W*100).toFixed(2)}%;top:${((H-10)/H*100).toFixed(3)}%" data-nmf="${id}"${id==="guimauve"?' data-act="noelcarnet"':""} type="button" aria-label="${FOX[id].name}">${foxSVG(FOX[id],{pose:"happy"})}</button>`).join("");
  const w=m.querySelector(".mwrap");w.style.aspectRatio=`${NM_W}/${H}`;w.innerHTML=h;
  m.querySelector(".nm-st").textContent=`★ ${tot}`;m.querySelector(".nm-su").textContent=sucresN();
  m.querySelector(".mtt span").textContent=`${Object.values(S.noelStars).filter(x=>x).length} / ${NOEL_NIGHTS.length} nuits · jusqu'au 6 janvier`;
}
function openNoelMap(){
  if(!xmasDay()){inNoel=false;openWorlds();return}
  inNoel=true;closeSheet();closeMap();closeWorlds();
  let m=$("nmap");
  if(!m){m=document.createElement("div");m.className="map nmap";m.id="nmap";
    m.innerHTML=`<div class="mtop"><button class="home" data-act="worlds" type="button" aria-label="Retour aux mondes"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M13 4l-6 6 6 6" fill="none" stroke="#5b4250" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="mtt"><b>Noël</b><span></span></div><span class="pill mst nm-st"></span><div class="coin" title="Sucres d'orge">${sucreSVG}<span class="nm-su">0</span></div><button class="snd" data-sound type="button"></button></div>
      <div class="mscroll"><div class="mwrap"></div></div>
      <div class="mbar"><button class="btn ghost" data-act="noelcarnet" type="button">Carnet de Noël</button><button class="btn ghost" data-act="shop" type="button">Boutique</button><button class="btn ghost" data-act="quests" type="button">Quêtes</button></div>`;
    document.body.insertBefore(m,$("sheet"));
    m.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.noelnight){bip("tap");noelNightSheet(+b.dataset.noelnight)}else if(b.dataset.act)onAct(b.dataset.act);else if(b.dataset.nmf){bip("pop");nmChat(b.dataset.nmf)}});
    if(MUSIC.paint)MUSIC.paint()}
  m.hidden=false;document.body.style.overflow="hidden";MUSIC.want("noel");
  if(!G||!G.run){SEA="hiver";renderDecor();dirty=true}
  renderNoelMap();
  const sc=m.querySelector(".mscroll"),n=m.querySelector(".node.cur")||m.querySelector(`.node[data-noelnight="${noelCur()}"]`);
  requestAnimationFrame(()=>{sc.scrollTop=n?n.offsetTop-sc.clientHeight*.55:sc.scrollHeight});
}
// le carnet de Noël (Guimauve) : où on en est, les scènes déjà vues, l'animation
function noelCarnet(){const tot=Object.values(S.noelStars).reduce((a,b)=>a+b,0),done=Object.values(S.noelStars).filter(x=>x).length;
  const seen=Object.keys(NOEL_SCENES).filter(n=>S.noelRead[n]);
  openSheet(`<h2>Le carnet de Noël</h2><div class="pthead" style="display:flex;gap:10px;align-items:center"><div style="width:84px;flex:none">${foxSVG(FOX.guimauve,{pose:"happy"})}</div><p class="sub" style="margin:0">Jusqu'au 6 janvier, le chalet de Barbe-Neige sert sa carte de Noël. Les invités de Noël passent en VIP. Chaque nouvelle étoile rapporte des sucres d'orge (tu en as <b>${sucresN()}</b>), et tout ce que tu gagnes ici reste à toi.</p></div>
  <p class="sub" style="margin:8px 0 6px"><b>${done} / ${NOEL_NIGHTS.length} nuits</b> · ${tot} étoiles${S.noelKeep?" · Guimauve vient au Café toute l'année":" · réussis la Grande nuit de Noël pour que Guimauve vienne au Café toute l'année"}</p>
  <p class="sub" style="margin:0 0 6px"><b>L'histoire</b></p>
  <div class="col">${S.noelHello?`<button class="btn ghost wide" data-nsc="0" type="button">L'arrivée au chalet</button>`:""}${seen.map(n=>`<button class="btn ghost wide" data-nsc="${n}" type="button">Après la nuit ${n} · ${NOEL_NAMES[n-1]}</button>`).join("")}${seen.length?"":`<p class="sub">Réussis des nuits pour connaître la suite.</p>`}</div>
  <p class="sub" style="margin:10px 0 6px"><b>Les invités de Noël</b></p><div class="fgrid" style="grid-template-columns:repeat(3,1fr);max-width:380px;margin:0 auto 12px">${NOELF.map(f=>noelMet(f.id)?`<div class="fc hwc">${foxSVG(f,{pose:"happy"})}${f.name}</div>`:`<div class="fc hwc">${foxSVG(f,{pose:"sit",sil:true})}???</div>`).join("")}</div>
  <div class="col"><button class="btn ghost wide" data-act="noelintro" type="button">Revoir l'animation</button><button class="btn wide" data-act="noelmap" type="button">Retour à la carte</button></div>`)}
$("sheet").addEventListener("click",e=>{const b=e.target.closest("[data-nsc]");if(!b)return;const n=+b.dataset.nsc;itTalk(n?NOEL_SCENES[n].l():NOEL_HELLO(),noelCarnet)});

/* ---------- les petites conversations devant le chalet (01/12/2026, Joffray : « une micro interaction de temps en temps entre les
   différents personnages ») : ceux qui sont au chalet à ce moment de l'histoire (nmPresent) se tiennent devant la porte ; de temps en
   temps, deux d'entre eux échangent une ou deux phrases dans de petites bulles (NM_CHAT) ; toucher l'un d'eux en lance une. ---------- */
function nmPresent(){const R=S.noelRead;
  if(R[NOEL_NIGHTS.length])return ["guimauve","barbeneige","grelot","ramure","paillette","bouleneige"];
  const l=["guimauve"];if(!R[1])l.push("grelot");if(!R[8])l.push("ramure");if(R[13]&&!R[18])l.push("bouleneige");if(!R[20])l.push("barbeneige");return l}
// place de chacun devant le chalet (x sur la carte), Guimauve toujours à gauche
const NM_SPOT={guimauve:40,barbeneige:360,ramure:300,grelot:100,bouleneige:150,paillette:250};
const NM_CHAT=[
  [["guimauve","Tu as encore mangé la guimauve de mon chocolat ?"],["grelot","Gling… non ?"]],
  [["grelot","Ramure, tu me portes sur ton dos ?"],["ramure","Si tu arrêtes de faire gling-gling dans mes oreilles."]],
  [["barbeneige","Il reste du vin chaud ?"],["guimauve","Pour vous, chef, toujours."]],
  [["barbeneige","On s'entraîne à décoller, Ramure ?"],["ramure","…On peut attendre qu'il gèle moins ?"]],
  [["ramure","J'ai glissé sur le perron."],["guimauve","Encore ?!"]],
  [["barbeneige","Grelot, la liste des cadeaux ?"],["grelot","Elle fait trois mètres, chef !"]],
  [["grelot","Guimauve, tu sens le feu de bois."],["guimauve","C'est mon parfum. Guimauve grillée."]],
  [["bouleneige","Tu crois que je peux goûter le chocolat chaud ?"],["guimauve","Toi ? Tu vas fondre !"],["bouleneige","Jamais, promis."]],
  [["bouleneige","Chef, je peux rouler une boule plus grosse que le chalet ?"],["barbeneige","Pas avant la tournée !"]],
  [["bouleneige","Guimauve, tu veux faire une bataille de boules de neige ?"],["guimauve","Pas avec mon tablier propre !"]],
  [["paillette","Tu as encore glissé, Ramure ?"],["ramure","Un tout petit peu."]],
  [["grelot","Paillette, tu brilles encore plus qu'avant !"],["paillette","C'est le chocolat chaud."]],
  [["barbeneige","Guimauve, tu as tenu le chalet toute seule…"],["guimauve",()=>`Pas seule : avec ${ME()}.`]],
  [["paillette","Je peux monter tout en haut du sapin ?"],["barbeneige","C'est ta place, Paillette."]],
  [["ramure","Le traîneau a une bosse."],["barbeneige","Ce n'est pas une bosse. C'est du caractère."]],
  [["bouleneige","Grelot, ton sapin a poussé ?"],["grelot","Il est plus grand que toi maintenant !"],["bouleneige","Impossible."]]];
// quand quelqu'un est seul devant le chalet
const NM_SOLO={guimauve:[()=>`Plus que ${Math.max(0,25-xmasDay())} nuits avant Noël !`,"Je garde une tasse au chaud pour chacun.","C'est calme sans eux…","Un peu de cannelle, et hop !"],
  barbeneige:["Oh oh oh !","Ma barbe a encore gelé."],grelot:["Gling-gling !","Il me faut une graine de sapin…"],ramure:["Doucement, la glace…"],
  bouleneige:["Je fonds jamais, promis."],paillette:["Je brille, je brille !"]};
let nmChatOn=false;
function nmSay(id,txt,ms){const el=document.querySelector(`#nmap [data-nmf="${id}"]`);if(!el)return;const old=el.querySelector(".nmb");if(old)old.remove();
  const b=document.createElement("span");b.className="nmb"+(NM_SPOT[id]<90?" l":NM_SPOT[id]>310?" r":"");b.textContent=typeof txt==="function"?txt():txt;el.appendChild(b);
  setTimeout(()=>b.remove(),ms)}
function nmChat(who){
  const m=$("nmap");if(!m||m.hidden||nmChatOn||!$("sheet").hidden||document.querySelector(".vn")||$("noelintro"))return;
  const P=nmPresent(),ok=NM_CHAT.filter(c=>c.every(([id])=>P.includes(id))&&(!who||c.some(([id])=>id===who)));
  let lines;
  if(ok.length)lines=ok[Math.floor(Math.random()*ok.length)];
  else{const id=who||P[Math.floor(Math.random()*P.length)],L=NM_SOLO[id]||[];if(!L.length)return;lines=[[id,L[Math.floor(Math.random()*L.length)]]]}
  nmChatOn=true;lines.forEach(([id,t],i)=>setTimeout(()=>{nmSay(id,t,2600);if(i===lines.length-1)setTimeout(()=>nmChatOn=false,2600)},i*2000));
}
// une conversation toutes les 20 à 35 s environ, tant que la carte de Noël est ouverte
setInterval(()=>{if(Math.random()<.4)nmChat()},9000);

/* ---------- le monde sur l'écran des mondes ---------- */
function mondeArtNoel(){
  const R=rng(9);let s=`<rect width="320" height="150" fill="url(#mwn)"/>`;
  for(let i=0;i<40;i++)s+=`<circle cx="${(R()*320).toFixed(1)}" cy="${(R()*80).toFixed(1)}" r="${(.5+R()*1.1).toFixed(1)}" fill="#fff8e0" opacity="${(.5+R()*.5).toFixed(2)}"/>`;
  s+=`<path d="M-10 64 Q70 18 150 46 Q230 74 330 26 L330 70 Q230 118 150 88 Q70 60 -10 104Z" fill="url(#mwa)"/><path d="M-10 84 Q90 54 170 76 Q250 98 330 64 L330 84 Q250 120 170 100 Q90 80 -10 110Z" fill="url(#mwb)"/>`;
  s+=`<circle cx="270" cy="30" r="20" fill="#fff6d0" opacity=".18"/><circle cx="270" cy="30" r="12" fill="#fff8dc"/><path d="M40 22 L76 34" stroke="#fff6c0" stroke-width="2" stroke-linecap="round" opacity=".8"/><circle cx="76" cy="34" r="2" fill="#fff"/>`;
  s+=`<path d="M-10 112 L30 80 L60 100 L100 72 L140 104 V150 H-10Z M200 104 L240 74 L280 98 L330 70 V150 H200Z" fill="#4a5594" opacity=".8"/>`;
  for(let i=0;i<14;i++)s+=nmFir((i*24+6).toFixed(1),(116+(i%3)*3).toFixed(1),.3,"#2f4a78");
  s+=`<path d="M-4 120 Q90 108 170 116 T324 114 V154 H-4Z" fill="#eef3fb" ${BO}/><path d="M-4 138 Q100 130 200 138 T324 136 V154 H-4Z" fill="#dfe8f6"/>`;
  s+=nmFir(14,136,.55)+nmFir(304,134,.5,"#356f54")+nmLamp(84,134)+nmLamp(256,134);
  // le traîneau garé, chargé de cadeaux
  s+=`<g transform="translate(20 116) scale(.36)" stroke-linejoin="round" stroke-linecap="round"><path d="M16 66 H120 Q134 66 134 54 M16 66 Q4 66 4 57 Q4 48 12 50 Q17 52 13 57" fill="none" stroke="${INK}" stroke-width="7"/><path d="M16 66 H120 Q134 66 134 54 M16 66 Q4 66 4 57 Q4 48 12 50 Q17 52 13 57" fill="none" stroke="#f2c45a" stroke-width="3.6"/><path d="M38 50 V64 M104 50 V64" stroke="${INK}" stroke-width="5"/>
    <path d="M100 30 Q94 2 112 -2 Q130 -4 130 16 Q130 28 120 30Z" fill="#a8744a" stroke="${INK}" stroke-width="3"/><rect x="100" y="-14" width="16" height="14" rx="2" fill="#7fb06a" stroke="${INK}" stroke-width="2.4"/><rect x="116" y="-8" width="13" height="11" rx="2" fill="#9ec3ef" stroke="${INK}" stroke-width="2.4"/>
    <path d="M22 52 Q16 32 22 22 Q36 30 54 30 H104 Q118 28 124 12 Q138 30 128 52Z" fill="#d9414b" stroke="${INK}" stroke-width="3.4"/><path d="M24 46 H126" stroke="#f2c45a" stroke-width="3"/></g>`;
  s+=nmLodge(168,142,.44);
  for(let i=0;i<26;i++)s+=`<circle cx="${(R()*320).toFixed(1)}" cy="${(R()*150).toFixed(1)}" r="${(.8+R()*1.4).toFixed(1)}" fill="#fff" opacity=".85"/>`;
  return `<defs>${mSky("mwn","#121a4a","#5a62ac")}<linearGradient id="mwa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cf2c0" stop-opacity="0"/><stop offset=".6" stop-color="#7cf2c0" stop-opacity=".45"/><stop offset="1" stop-color="#7cf2c0" stop-opacity="0"/></linearGradient><linearGradient id="mwb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d79cf2" stop-opacity="0"/><stop offset=".6" stop-color="#d79cf2" stop-opacity=".35"/><stop offset="1" stop-color="#d79cf2" stop-opacity="0"/></linearGradient></defs>`+s}
MONDES.unshift({id:"noel",name:"Noël",sub:"Le chalet de Barbe-Neige · jusqu'au 6 janvier",host:"guimauve",unit:"Nuit",show:()=>xmasDay()>0,max:()=>NOEL_NIGHTS.length*3,
  stars:()=>Object.values(S.noelStars).reduce((a,b)=>a+b,0),day:()=>noelCur(),last:()=>NOEL_NIGHTS.length,open:()=>xmasDay()>0,art:()=>mondeArtNoel()});
