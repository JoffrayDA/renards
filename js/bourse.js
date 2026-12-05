/* La bourse commune aux deux jeux (docs/economie.md, 30/10/2026).
   Les pièces restent dans la sauvegarde du Café (S.coins) : la Clairière les lit et les dépense directement là
   (un seul jeu est ouvert à la fois dans l'app). Les clochettes, la monnaie rare, ont leur propre clé :
   nouvelles étoiles et quêtes du Café, histoires finies de la Clairière ; elles achètent les beaux objets de la boutique du jour. */
const BOURSE_KEY="kitsune-bourse";
const bourse=()=>{try{return JSON.parse(localStorage.getItem(BOURSE_KEY))||{}}catch(e){return {}}};
const bellsN=()=>bourse().bells||0;
function addBells(n){const b=bourse();b.bells=Math.max(0,(b.bells||0)+n);try{localStorage.setItem(BOURSE_KEY,JSON.stringify(b))}catch(e){}return b.bells}
// une clochette dorée nouée d'un ruban rose
const bellSVG=`<svg viewBox="0 0 24 24" aria-hidden="true"><g stroke="#5b4250" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M12 5.5C7.8 5.5 6.6 9 6.6 12.4V15.6L5 18.4H19L17.4 15.6V12.4C17.4 9 16.2 5.5 12 5.5Z" fill="#f6cc4e"/><path d="M8.6 10.4Q9.2 8 11.2 7.6" fill="none" stroke="#fff6cf" stroke-width="1.6"/><circle cx="12" cy="20" r="1.9" fill="#e0a52e"/><path d="M12 5.5L8.4 2.6Q7.4 4.8 9.4 5.6M12 5.5L15.6 2.6Q16.6 4.8 14.6 5.6" fill="#f48aa6"/></g></svg>`;
// des sucres d'orge, la monnaie de Noël (docs/economie.md) : rayés rouge et blanc
// le sucre d'orge (refait le 03/12/2026 : les rayures dépassaient du contour) : rayures en pointillés sur le même tracé, jamais en dehors
const sucreSVG=`<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke-linejoin="round"><path d="M8.6 21.4V9.2a4.2 4.2 0 0 1 8.4 0v1.6" stroke="#5b4250" stroke-width="6" stroke-linecap="round"/><path d="M8.6 21.4V9.2a4.2 4.2 0 0 1 8.4 0v1.6" stroke="#fffaf2" stroke-width="3.4" stroke-linecap="round"/><path d="M8.6 21.4V9.2a4.2 4.2 0 0 1 8.4 0v1.6" stroke="#e8505e" stroke-width="3.4" stroke-dasharray="2.1 2.1"/></g></svg>`;
const sucresN=()=>bourse().sucres||0;
const putBourse=b=>{try{localStorage.setItem(BOURSE_KEY,JSON.stringify(b))}catch(e){}};
/* Les cadeaux venus d'ailleurs (calendrier de l'Avent, sur l'accueil) attendent dans b.gift = {coins, boost:{id:n}, deco:{clé:n}}.
   deliverGifts les range dans les sauvegardes qui existent déjà : chaque jeu l'appelle avant de lire la sienne
   (sinon il réécrirait par-dessus), l'accueil juste après avoir ouvert une case (aucun jeu n'est alors ouvert). */
// les clochettes n'arrivent qu'avec les nouvelles étoiles : les parties commencées avant la bourse (31/10/2026) n'en avaient aucune
// (Joffray : tout le Café réussi, 0 clochette). Une fois, on rattrape ce qui aurait été gagné : étoiles du Café (+2 à ★★★),
// histoires finies de la Clairière (+2), moins ce qu'on a déjà.
function retroBells(b){if(b.retro)return;b.retro=1;let n=0;
  try{const C=JSON.parse(localStorage.getItem("cafe-renards-v1"));for(const st of Object.values((C&&C.stars)||{}))n+=st+(st===3?2:0)}catch(e){}
  try{const R=JSON.parse(localStorage.getItem("clairiere-renards-v2"));n+=2*Object.keys((R&&R.souv)||{}).length}catch(e){}
  b.bells=Math.max(b.bells||0,n);putBourse(b)}
// prix des anciens bonus du Café (retirés le 04/12/2026) : un cadeau en bonus arrive en pièces
const BOOST_PX={patience:270,tips:360,four:240,vip:420};
// un cadeau pour un seul téléphone, reconnu par sa connexion anonyme (js/push.js), versé une fois (b.got)
// 05/12/2026 : 3 000 clochettes pour Joffray (fiche Le_Jox), qui avait perdu des clochettes sur des achats sans confirmation
const GIFT_UID={ukVqv25LFBMLmLoFx2ANFkFnCEj1:{id:"jox-1205",bells:3000}};
function uidGift(){try{const u=(JSON.parse(localStorage.getItem("renards-push"))||{}).uid,g=GIFT_UID[u];if(!g)return;
  const b=bourse();b.got=b.got||{};if(b.got[g.id])return;b.got[g.id]=1;b.bells=(b.bells||0)+g.bells;localStorage.setItem(BOURSE_KEY,JSON.stringify(b));
  setTimeout(()=>{try{toast(`Cadeau : ${g.bells} clochettes !`)}catch(e){}},1500)}catch(e){}}
function deliverGifts(){uidGift();const b=bourse(),g=b.gift;retroBells(b);if(!g)return;
  const rw=(k,ok,f)=>{let s=null;try{s=JSON.parse(localStorage.getItem(k))}catch(e){}if(!s||!ok(s))return false;f(s);try{localStorage.setItem(k,JSON.stringify(s));return true}catch(e){return false}};
  if((g.coins||g.boost)&&rw("cafe-renards-v1",C=>C.own,C=>{C.coins=(C.coins||0)+(g.coins||0);for(const k in g.boost||{})C.coins+=g.boost[k]*(BOOST_PX[k]||0)})){delete g.coins;delete g.boost}
  if(g.deco&&rw("clairiere-renards-v2",R=>R.ver===2,R=>{R.deco=R.deco||{inv:{},out:[],home:[],n:0,sold:{}};for(const k in g.deco)R.deco.inv[k]=(R.deco.inv[k]||0)+g.deco[k]}))delete g.deco;
  if(!g.coins&&!g.boost&&!g.deco)delete b.gift;putBourse(b)}
