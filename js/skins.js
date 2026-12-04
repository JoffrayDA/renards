/* Café Frimousse : skins et pièces (04/12/2026, maquette tools/skins.html, prix dans docs/economie.md).
   Partagé par l'accueil, le Café et la Clairière, chargé après foxes.js et moi.js, avant foxart.js.
   - Skin complet : tu deviens ce renard partout (Café, comptoir, carte, Clairière, dialogues), forme et couleurs comprises.
     Seulement des renards qu'on ne peut pas refaire dans « C'est toi » (fantôme, boule de Noël, bonhomme de neige, Ragnar…).
   - Pièce : un accessoire posé sur ton propre renard, par-dessus ton look.
   Payés en clochettes. Dans la bourse : b.skin = {own:{id:1}, on:"id" ou "", pc:{id:1} (pièces achetées), pw:{id:1} (pièces portées)}. */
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
  {id:"osselet",rar:"commun",f:()=>FOX.osselet}];
// ev : se gagne pendant cet événement (pas en vente)
const PIECES=[
  // casque viking (acc "viking", à gagner pendant l'événement de Ragnar) : retiré pour l'instant
  {id:"vampire",name:"Cape de vampire",acc:"vampire",p:120},
  {id:"magicienne",name:"Chapeau de sorcière",acc:"magicienne",p:100},
  {id:"renne",name:"Bois de renne",acc:"renne",p:100},
  {id:"lutin",name:"Bonnet de lutin",acc:"lutin",p:80},
  {id:"barbe",name:"Barbe et lunettes",acc:"barbe",more:["lunettes"],p:120}];
const skinOf=id=>SKINS.find(s=>s.id===id);
const pieceOf=id=>PIECES.find(p=>p.id===id);
const skinName=s=>s.f().name;
// en vente ? (un skin d'événement attend sa date ; ?skins=tout pour tester)
const skinSale=s=>!s.ev||/[?&]skins=tout/.test(location.search)||new Date().toISOString().slice(0,10)>=s.ev;
const skinDate=s=>{const [y,m,d]=s.ev.split("-");return `${+d} ${["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."][m-1]}`};
function skinSt(){const b=bourse();return Object.assign({own:{},on:"",pc:{},pw:{}},b.skin||{})}
function skinPut(s){const b=bourse();b.skin=s;putBourse(b)}
// ce que foxArt dessine à la place de Roussette (null : son propre look)
function skinLook(){const s=skinSt();if(!s.on||!s.own[s.on])return null;const k=skinOf(s.on);return k?k.f():null}
// les accessoires des pièces portées, ajoutés à son look
function skinPieces(){const s=skinSt(),r=[];for(const id in s.pw){const p=pieceOf(id);if(p&&s.pc[id])r.push(p.acc,...(p.more||[]))}return r}
