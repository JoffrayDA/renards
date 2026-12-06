/* Café Frimousse : skins et pièces (04/12/2026, maquette tools/skins.html, prix dans docs/economie.md).
   Partagé par l'accueil, le Café et la Clairière, chargé après foxes.js et moi.js, avant foxart.js.
   - Skin complet : tu deviens ce renard partout (Café, comptoir, carte, Clairière, dialogues), forme et couleurs comprises.
     Seulement des renards qu'on ne peut pas refaire dans « C'est toi » (fantôme, boule de Noël, bonhomme de neige, Ragnar…).
   - Pièce : un accessoire posé sur ton propre renard, par-dessus ton look.
   Payés en clochettes. Dans la bourse : b.skin = {own:{id:1}, on:"id" ou "", pc:{id:1} (pièces achetées), pw:{id:1} (pièces portées),
   bo:{id:1} (tenues du compagnon achetées), bw:"id" (celle qu'il porte)}. */
const SKIN_PX={commun:150,rare:300,legend:600};
const SKIN_RN={commun:"Commun",rare:"Rare",legend:"Légendaire"};
// ev : un skin d'événement, en vente à partir de cette date (aaaa-mm-jj)
const SKINS=[
  // Ragnar (légendaire, événement du 24/01/2027) : retiré pour l'instant (Joffray, 04/12/2026) ; à remettre avec sa date de vente au 24 janvier
  {id:"comete",rar:"legend",f:()=>FOX.comete},
  {id:"feufollet",rar:"rare",f:()=>FOX.feufollet},
  {id:"paillette",rar:"rare",f:()=>FOX.paillette},
  {id:"barbeneige",rar:"legend",f:()=>FOX.barbeneige},
  {id:"croquignol",rar:"rare",f:()=>FOX.croquignol},
  {id:"bouleneige",rar:"commun",f:()=>FOX.bouleneige},
  {id:"mirabelle",rar:"commun",f:()=>FOX.mirabelle},
  {id:"osselet",rar:"commun",f:()=>FOX.osselet},
  {id:"zombidou",rar:"commun",f:()=>FOX.zombidou},
  {id:"paille",rar:"rare",f:()=>FOX.paille},
  {id:"grelot",rar:"commun",f:()=>FOX.grelot},
  {id:"ramure",rar:"rare",f:()=>FOX.ramure},
  {id:"guimauve",rar:"rare",f:()=>FOX.guimauve},
  // les renards des quartiers ne sont définis que dans le Café (italie.js, paris.js, kyoto.js) : copiés ici pour la Clairière et l'accueil
  {id:"kyubi",rar:"legend",f:()=>({id:"kyubi",name:"Kyūbi",acc:"inari",tail:"neuf",eye:"#d8283a",flick:1,c:{b:"#fbf4ea",ch:"#ffffff",e:"#e0b860",s:"#d4a84a",t:"#f7d77a"}})},
  {id:"celeste",rar:"legend",f:()=>({id:"celeste",name:"Céleste",acc:"diva",c:{b:"#f4ead8",ch:"#ffffff",e:"#c9a86a",s:"#b8965a",t:"#ffffff"}})},
  {id:"donnalimone",rar:"legend",f:()=>({id:"donnalimone",name:"Donna Limone",acc:"citrons",c:{b:"#f7d46a",ch:"#fffbe8",e:"#c99a3a",s:"#b88a2a",t:"#fffbe8"}})},
  {id:"oyama",rar:"rare",f:()=>({id:"oyama",name:"Ōyama",acc:"sumob",wide:1.26,c:{b:"#e8d2b8",ch:"#fffaf2",e:"#a88a6a",s:"#8a6e52",t:"#fffaf2"}})},
  {id:"chanko",rar:"commun",f:()=>({id:"chanko",name:"Chanko",acc:"sumo",wide:1.22,c:{b:"#d99a6a",ch:"#fff2e4",e:"#8a5a3a",s:"#7a4a2e",t:"#fff2e4"}})},
  {id:"lorenzo",rar:"commun",f:()=>({id:"lorenzo",name:"Lorenzo",acc:"coppola",c:{b:"#e8955a",ch:"#fff4e6",e:"#8a4a2a",s:"#7a4028",t:"#fff4e6"}})},
  {id:"anatole",rar:"commun",f:()=>({id:"anatole",name:"Anatole",acc:"garconb",c:{b:"#e8955a",ch:"#fff4e6",e:"#8a4a2a",s:"#7a4028",t:"#fff4e6"}})},
  {id:"yuzu",rar:"commun",f:()=>({id:"yuzu",name:"Yuzu",acc:"kimono",c:{b:"#f4c060",ch:"#fffaf0",e:"#a87a2a",s:"#946a24",t:"#fffaf0"}})},
  // les skins déguisés du 06/12/2026 (Joffray : « 10 skins mignons/marrants, un boxeur et un savant fou ») : dessins dans js/skinart.js
  {id:"rocco",rar:"legend",f:()=>({id:"rocco",name:"Rocco",acc:"boxe",c:{b:"#e8955a",ch:"#fff4e6",e:"#8a4a2a",s:"#7a4028",t:"#fff4e6"}})},
  {id:"zinzin",rar:"legend",f:()=>({id:"zinzin",name:"Professeur Zinzin",acc:"savant",c:{b:"#d8cfc4",ch:"#ffffff",e:"#9a8a7c",s:"#8a7a6c",t:"#ffffff"}})},
  {id:"cosmo",rar:"rare",f:()=>({id:"cosmo",name:"Cosmo",acc:"cosmo",c:{b:"#f2a65a",ch:"#fff6ea",e:"#9a5a2a",s:"#8a4e24",t:"#fff6ea"}})},
  {id:"bigorneau",rar:"rare",f:()=>({id:"bigorneau",name:"Capitaine Bigorneau",acc:"pirate",c:{b:"#d9784a",ch:"#fff0e0",e:"#7a3a22",s:"#6a321e",t:"#fff0e0"}})},
  {id:"dinou",rar:"rare",f:()=>({id:"dinou",name:"Dinou",acc:"dino",c:{b:"#8fd07a",ch:"#fffbe8",e:"#5a9a4a",s:"#4e8a40",t:"#f7c84a"}})},
  {id:"supertruffe",rar:"rare",f:()=>({id:"supertruffe",name:"Super Truffe",acc:"hero",c:{b:"#e8955a",ch:"#fff4e6",e:"#8a4a2a",s:"#7a4028",t:"#fff4e6"}})},
  {id:"riff",rar:"commun",f:()=>({id:"riff",name:"Riff",acc:"crete",c:{b:"#b8a4d8",ch:"#fbf6ff",e:"#6a5a8a",s:"#5a4a7a",t:"#fbf6ff"}})},
  // Inspecteur Flair (acc "detective") : gardé pour un futur événement d'enquête (Joffray, 06/12/2026), pas encore en vente
  {id:"pepite",rar:"commun",f:()=>({id:"pepite",name:"Shérif Pépite",acc:"cowboy",c:{b:"#e8a85a",ch:"#fff6e6",e:"#9a6a2a",s:"#8a5a24",t:"#fff6e6"}})},
  {id:"tuba",rar:"commun",f:()=>({id:"tuba",name:"Tuba",acc:"plongee",c:{b:"#f2a65a",ch:"#fff6ea",e:"#9a5a2a",s:"#8a4e24",t:"#fff6ea"}})},
  {id:"bouee",rar:"commun",f:()=>({id:"bouee",name:"Bouée",acc:"plongeeb",c:{b:"#e8955a",ch:"#fff4e6",e:"#8a4a2a",s:"#7a4028",t:"#fff4e6"}})},
  {id:"palmito",rar:"commun",f:()=>({id:"palmito",name:"Palmito",acc:"plongeec",c:{b:"#f4c060",ch:"#fffaf0",e:"#a87a2a",s:"#946a24",t:"#fffaf0"}})}];
// ev : se gagne pendant cet événement (pas en vente)
const PIECES=[
  // casque viking (acc "viking", à gagner pendant l'événement de Ragnar) : retiré pour l'instant
  {id:"vampire",name:"Cape de vampire",acc:"vampire",p:120},
  {id:"magicienne",name:"Chapeau de sorcière",acc:"magicienne",p:100},
  {id:"renne",name:"Bois de renne",acc:"renne",p:100},
  {id:"lutin",name:"Bonnet de lutin",acc:"lutin",p:80},
  {id:"barbe",name:"Barbe et lunettes",acc:"barbe",more:["lunettes"],p:120}];
// tenues du compagnon (le renard assis à côté pendant le service) : un accessoire à la place du sien
const BUDDY_TEN=[
  {id:"noeudpap",name:"Nœud papillon",p:60},{id:"ruban",name:"Gros ruban",p:60},{id:"fleur",name:"Fleur",p:60},
  {id:"bonnet",name:"Bonnet",p:80},{id:"lutin",name:"Bonnet de lutin",p:80},
  {id:"magicienne",name:"Chapeau de sorcière",p:100},{id:"renne",name:"Bois de renne",p:100},{id:"hautforme",name:"Haut-de-forme",p:120}];
// ce que porte le compagnon (id d'accessoire ou null)
function buddyWear(){const s=skinSt();return s.bw&&s.bo&&s.bo[s.bw]?s.bw:null}
const skinOf=id=>SKINS.find(s=>s.id===id);
const pieceOf=id=>PIECES.find(p=>p.id===id);
const skinName=s=>s.f().name;
// en vente ? (un skin d'événement attend sa date ; ?skins=tout pour tester)
const skinSale=s=>!s.ev||/[?&]skins=tout/.test(location.search)||new Date().toISOString().slice(0,10)>=s.ev;
const skinDate=s=>{const [y,m,d]=s.ev.split("-");return `${+d} ${["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."][m-1]}`};
function skinSt(){const b=bourse();return Object.assign({own:{},on:"",pc:{},pw:{},bo:{},bw:""},b.skin||{})}
function skinPut(s){const b=bourse();b.skin=s;putBourse(b)}
// ce que foxArt dessine à la place de Roussette (null : son propre look)
function skinLook(){const s=skinSt();if(!s.on||!s.own[s.on])return null;const k=skinOf(s.on);return k?k.f():null}
// mettre une pièce : une seule pièce de tête à la fois (05/12/2026 : bonnet de lutin et bonnet de Barbe-Neige l'un sur l'autre)
function pcWear(st,id){const hd=x=>{const p=pieceOf(x);return p&&[p.acc,...(p.more||[])].some(a=>HEADACC.includes(a)||PIECE_HEAD.includes(a))};
  if(hd(id))for(const o in st.pw)if(o!==id&&hd(o))delete st.pw[o];st.pw[id]=1}
// 05/12/2026 : les pièces deviennent des accessoires du look (js/moi.js) ; celles qu'on avait sont gardées, celles qu'on portait aussi
(function(){try{const b=bourse(),sk=b.skin;if(!sk||sk.pcMig)return;const M={renne:"a",magicienne:"a",lutin:"a",barbe:"a",vampire:"k"};
  b.me=b.me||{};b.me.own=b.me.own||{};
  for(const id in sk.pc||{})if(M[id])b.me.own[M[id]+":"+id]=1;
  for(const id in sk.pw||{})if(M[id]&&sk.pc&&sk.pc[id])b.me[M[id]]=id;
  sk.pw={};sk.pcMig=1;putBourse(b)}catch(e){}})();
// les accessoires des pièces portées, ajoutés à son look (plus rien depuis le 05/12/2026, gardé pour les vieilles sauvegardes)
function skinPieces(){const s=skinSt(),r=[];for(const id in s.pw){const p=pieceOf(id);if(p&&s.pc[id])r.push(p.acc,...(p.more||[]))}return r}
