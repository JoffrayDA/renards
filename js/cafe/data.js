/* Café Frimousse : données du jeu (recettes, saisons, boutique, quêtes, difficulté). */
/* ---------- données ---------- */
const KEY="cafe-renards-v1";
// un bruitage (js/music.js) ; à la fin d'une journée, des clochettes si c'est réussi
const bip=(k,n)=>{try{MUSIC.sfx(k,n)}catch(e){}},endFx=st=>bip(st?"win":"lose");
// Les mondes du Café (03/11/2026) : "" = le premier (4 saisons, 40 journées), puis les quartiers de la Ville, 30 journées chacun (20 avant le 19/11/2026) :
// "italie" = la Petite Italie (js/cafe/italie.js, S.it), "paris" = Paris (js/cafe/paris.js, S.pa, 04/11/2026).
// Chaque quartier a ses journées, ses étoiles et son équipement ; les pièces, les quêtes, les bonus et le style sont communs.
// WORLDS[id] décrit un quartier (sa sauvegarde sv(), ses journées, ses noms…) : le code commun passe par WD().
let WORLD="";
const WORLDS={};
const WD=()=>WORLDS[WORLD];
// le monde de Noël se joue avec toutes les recettes et son propre équipement (l'atelier de Noël, en sucres d'orge) (01/12/2026, Joffray : « j'ai toutes les améliorations
// direct », monde ouvert à tous) : noelLv vaut 1 pendant la préparation d'une nuit (newNoel), puis G.noel prend le relais
let noelLv=0;
const noelNow=()=>!!(noelLv||(typeof G!=="undefined"&&G&&G.noel&&!WORLD));
let noelOwnC=null;
// toutes les recettes, plus l'équipement de l'atelier de Noël (S.noelOwn, noelnuits.js, 02/12/2026) ; noelOwnC est vidé à chaque achat
const noelOwn=()=>noelOwnC||(noelOwnC={...Object.fromEntries([...Object.keys(REC),...Object.keys(OPTS)].map(k=>[k,1])),...(S.noelOwn||{})});
const OWN=()=>noelNow()?noelOwn():WORLD?WD().sv().own:S.own;
// journée où une recette ou une option se gagne, dans le monde affiché (0 = dès le départ)
const IT_DAY={the:2,cookie:5,choco:8,smoothie:13,chantilly:16,gateau:18,lait:0};
// un quartier peut avoir sa propre table (WD().recDays : Kyoto, 09/11/2026)
const recDay=k=>WORLD?(WD().recDays||IT_DAY)[k]||0:(REC[k]||OPTS[k]).day||0;
// Halloween, la Nuit des citrouilles : du 17 octobre au 2 novembre inclus (?halloween=1 ou =0 pour forcer, pour tester)
const HW=(()=>{const q=new URLSearchParams(location.search).get("halloween");if(q)return q==="1";const d=new Date(),m=d.getMonth(),j=d.getDate();return(m===9&&j>=17)||(m===10&&j<=2)})();
const REC={
  cafe:{name:"Café",pl:"cafés",price:5,cost:4.3,kind:"drink",time:2.4,stn:"Machine à café"},
  croissant:{name:"Croissant",pl:"croissants",price:4,cost:3.4,kind:"bake",time:5,batch:3},
  the:{name:"Thé",pl:"thés",price:5,cost:4.3,kind:"drink",time:2,day:2,stn:"Bouilloire",desc:"Une bouilloire rapide. Infusion express."},
  cookie:{name:"Cookie",pl:"cookies",price:6,cost:5.1,kind:"bake",time:5,batch:4,day:5,desc:"Au four, par fournées de 4."},
  choco:{name:"Chocolat chaud",pl:"chocolats chauds",price:8,cost:6.8,kind:"drink",time:3,day:7,stn:"Chocolatière",desc:"Avec une guimauve qui flotte."},
  smoothie:{name:"Smoothie",pl:"smoothies",price:10,cost:8.5,kind:"drink",time:3.4,day:11,stn:"Blender",desc:"Aux baies des bois, bien mixé."},
  gateau:{name:"Gâteau aux baies",pl:"parts de gâteau",price:14,cost:11.9,kind:"bake",time:7,batch:2,day:16,desc:"Le plus cher de la carte. Par fournées de 2 parts."},
  // recettes propres à un quartier (w) : Kyoto en a trois de plus (09/11/2026, Joffray : « faut que ça se complique ») ;
  // ailleurs, has() les écarte. La brochette de dango se compose comme le plateau de sushis (kind "gel", deuxième comptoir, WD().gel2).
  taiyaki:{name:"Taiyaki",pl:"taiyakis",price:7,cost:6,kind:"bake",time:5.5,batch:3,w:"kyoto"},
  mochi:{name:"Mochi fraise",pl:"mochis fraise",price:9,cost:7.7,kind:"bake",time:6,batch:3,w:"kyoto"},
  dango:{name:"Brochette de dango",pl:"brochettes de dango",price:9,cost:7.7,kind:"gel",w:"kyoto"}
};
// Options : un supplément qu'on ajoute à un article déjà sur le plateau (tuiles rondes au bout du plateau).
// Elles se gagnent comme les recettes, en réussissant leur journée. Un article du plateau s'écrit "cafe" ou "cafe+lait".
const OPTS={
  lait:{name:"Lait",for:["cafe"],price:2,cost:1.2,day:4,desc:"Touche « Lait » pour transformer un café du plateau en café crème."},
  chantilly:{name:"Chantilly",for:["choco","gateau"],price:3,cost:1.8,day:13,desc:"Touche « Chantilly » pour en mettre sur un chocolat chaud ou une part de gâteau du plateau."}
};
// en Petite Italie, le lait devient la mousse (cappuccino) et la chantilly la panna
// à Paris, le lait fait le café crème (« Crème »)
for(const o in OPTS){const x=OPTS[o];x.nm=x.name;Object.defineProperty(x,"name",{get:()=>WORLD?WD().opt[o]:x.nm})}
// Petite Italie : le gelato se compose (Joffray, 04/11/2026) : trois boules, une de chaque parfum, dans l'ordre demandé (de bas en haut).
// Un gelato s'écrit "smoothie~pfl" (p pistacchio, f fragola, l limone) ; pas de station, un comptoir à glaces (renderKitchen, scoop).
// À Paris, c'est la boîte de trois macarons, de gauche à droite (WORLDS.paris.gel, même article "smoothie~fvc").
const GEL={p:{n:"Pistacchio",c:"#b6dc8a"},f:{n:"Fragola",c:"#f9b8c6"},l:{n:"Limone",c:"#fde98a"}};
const gelT=()=>WORLD&&WD().gel||GEL;
const gelOn=()=>!!(WORLD&&WD().gel);
const itemKey=o=>o.r+(o.g?"~"+o.g:"")+(o.o?"+"+o.o:"");
const baseOf=k=>k.split("+")[0].split("~")[0];
const gelName=g=>g.split("").map(x=>gelT()[x].n.toLowerCase()).join(" › ");
const gel2T=()=>WORLD&&WD().gel2?WD().gel2.t:{};
const itemName=k=>{if(k.includes("~")){const [b,g]=k.split("~");return b==="dango"?`${REC.dango.name} ${g.split("").map(x=>gel2T()[x].n.toLowerCase()).join(" › ")}`:`${REC.smoothie.name} ${gelName(g)}`}const [r,o]=k.split("+");if(WORLD&&o)return WD().optItem(r,o);return REC[r].name+(o?` ${o==="lait"?"crème":"chantilly"}`:"")};
const itemPrice=k=>{const [r0,o]=k.split("+"),r=baseOf(r0);return REC[r].price+(o?OPTS[o].price:0)};
const itemCost=k=>{const [r0,o]=k.split("+"),r=baseOf(r0);return REC[r].cost+(o?OPTS[o].cost:0)};
// La carte du café change avec la saison : REC[k].name et REC[k].pl suivent SEA (la saison affichée).
let SEA="automne";
const VAR={
  printemps:{cookie:["Tartelette myrtille","tartelettes myrtille"],the:["Thé sakura","thés sakura"]},
  ete:{croissant:["Tartelette fraise","tartelettes fraise"],the:["Thé glacé","thés glacés"],cookie:["Cookie citron","cookies citron"],choco:["Milkshake choco","milkshakes choco"],gateau:["Fraisier","parts de fraisier"]},
  automne:{croissant:["Tarte aux pommes","tartes aux pommes"],the:["Thé chai","thés chai"],cookie:["Cookie noisette","cookies noisette"],smoothie:["Smoothie pomme","smoothies pomme"],gateau:["Gâteau aux marrons","parts de gâteau aux marrons"]},
  hiver:{croissant:["Pumpkin pie","pumpkin pies"],the:["Thé au miel","thés au miel"],cookie:["Sablé flocon","sablés flocon"],smoothie:["Smoothie myrtille","smoothies myrtille"],gateau:["Bûche de Noël","parts de bûche"]},
  // pendant Halloween, quelle que soit la saison
  halloween:{cookie:["Cookie fantôme","cookies fantômes"],smoothie:["Potion de sorcière","potions de sorcière"],gateau:["Gâteau citrouille","parts de gâteau citrouille"]}
};
// pendant une Nuit de Noël, la carte de Noël passe avant tout (noelnuits.js)
// la carte de Noël pendant une nuit (G.noel), et aussi derrière la carte du monde de Noël (inNoel, noelmonde.js) : le café fermé
// montrait la carte de l'Hiver (sablés, smoothie myrtille) au moment d'entrer dans le monde (03/12/2026, Joffray)
const XN=()=>!!((typeof G!=="undefined"&&G&&G.noel)||(typeof inNoel!=="undefined"&&inNoel));
const vName=(k,sea=SEA)=>(XN()&&VAR.noel&&VAR.noel[k])||(HW&&!WORLDS[sea]&&VAR.halloween[k])||(VAR[sea]||{})[k]||[REC[k].nm,REC[k].npl];
for(const k in REC){const r=REC[k];r.nm=r.name;r.npl=r.pl;Object.defineProperty(r,"name",{get:()=>vName(k)[0]});Object.defineProperty(r,"pl",{get:()=>vName(k)[1]})}
/* La carte : 4 saisons de 10 journées. Une porte demande un total d'étoiles, et un invité d'honneur rejoint le café quand toute la saison est en ★★★. */
// 03/11/2026, Joffray : saisons décalées de deux (Noisette en Automne, Zaza (Pâquerette depuis le 11/11/2026) au Printemps, Flocon en Hiver, Comète la légendaire au jour 40, on finit par l'Été).
// id = clé des portes dans la sauvegarde (S.pass), gardée par position ; sea = la saison affichée (décor, carte, recettes).
const CHAP=[
  {id:"printemps",sea:"automne",name:"Automne",from:1,to:10,gate:0,guest:"noisette"},
  {id:"ete",sea:"hiver",name:"Hiver",from:11,to:20,gate:24,guest:"flocon"},
  {id:"automne",sea:"printemps",name:"Printemps",from:21,to:30,gate:50,guest:"zaza"}, // Zaza, devenue Pâquerette le 11/11/2026 (foxes.js)
  {id:"hiver",sea:"ete",name:"Été",from:31,to:40,gate:78,guest:"comete"}
];
const LASTDAY=40;
// Boutique : chaque achat a un ou plusieurs niveaux (S.own[id] = niveau atteint, 0 ou absent = pas acheté).
const UPG={
  equip:[
    {id:"plateau",name:"Plateau",lv:[{d:"4 places sur le plateau au lieu de 3.",c:60},{d:"5 places sur le plateau.",c:1000,from:21,ic:"plateau5"}]},
    {id:"double",name:"Machine à café",lv:[{d:"Prépare 2 cafés en même temps.",c:80},{d:"Prépare 3 cafés en même temps.",c:1100}]},
    {id:"comptoir1",name:"Comptoir",lv:[{d:"Un 3e client peut commander en même temps.",c:100},{d:"Un 4e client peut commander en même temps.",c:400,ic:"comptoir2"}]},
    {id:"fourpro",name:"Four rapide",lv:[{d:"Cuisson 12 % plus rapide, brûle moins vite.",c:110},{d:"Cuisson 20 % plus rapide, brûle moins vite.",c:1200}]},
    {id:"barista",name:"Gestes de barista",lv:[{d:"Toutes les boissons se préparent 15 % plus vite.",c:150},{d:"Toutes les boissons se préparent 22 % plus vite.",c:950},{d:"Toutes les boissons se préparent 30 % plus vite.",c:2800,from:31}]},
    {id:"machines",name:"Machines doubles",lv:[{d:"Thé, chocolat et smoothie se préparent aussi 2 par 2.",c:1100,from:21}]},
    {id:"four2",name:"Four de boulanger",lv:[{d:"Chaque fournée donne deux fois plus de pâtisseries.",c:1800,from:31}]}
  ],
  deco:[
    {id:"plantes",name:"Plantes vertes",lv:[{d:"Les clients patientent 15 % plus longtemps.",c:50},{d:"Les clients patientent 25 % plus longtemps.",c:800}]},
    {id:"guirlande",name:"Guirlande lumineuse",lv:[{d:"+25 % de pourboires.",c:90},{d:"+40 % de pourboires.",c:1300}]},
    {id:"coussins",name:"Tabourets moelleux",lv:[{d:"Les clients VIP viennent deux fois plus souvent.",c:130},{d:"Les clients VIP viennent 2,5 fois plus souvent.",c:1100}]},
    {id:"disque",name:"Tourne-disque",lv:[{d:"Musique douce : +10 % de patience et +10 % de pourboires.",c:170}]},
    {id:"fauteuils",name:"Fauteuils douillets",lv:[{d:"Les clients patientent 20 % plus longtemps.",c:1000,from:21}]},
    {id:"lanternes",name:"Lanternes de saison",lv:[{d:"+25 % de pourboires.",c:1400,from:31}]}
  ]
};
const lv=id=>+OWN()[id]||0;
// paliers d'étoiles (multiplicateurs de l'objectif) : ★, ★★, ★★★ ; chaque quartier a son ★★★ à lui par journée (IT_S3, PA_S3)
// l'objectif relevé par l'équipement (equipBonus, jusqu'à 25 %) ne relève ★★★ que de 12 % au plus : tout équipé, le jeu parfait
// ne fait que 10 à 25 % de mieux, ★★★ doit rester possible (11/11/2026)
// ★★★ tout équipé (11/11/2026, Joffray : « le but c'est de galérer aux premiers niveaux et revenir après ») : S3 et les tables des
// quartiers sont calculées par tools/balance-bot.py --etoiles (94 % du bot parfait avec toutes les améliorations) ; sans
// améliorations, ★★★ est hors de portée. Le score de ★★★ ne bouge plus avec l'équipement (l'objectif relevé le compense)
const S3=[1.98,2.07,2.56,2.6,2.6,2.4,2.25,2.32,2.46,2.6,2.07,2.14,2.53,2.55,1.98,1.9,2.07,1.92,2.27,1.98,2.28,2.42,1.95,1.9,1.98,2.08,1.84,1.86,1.94,2.03,2.08,2.52,1.84,1.99,1.84,2.07,1.76,1.83,1.85,1.76];
// ★★ reste celui d'avant (1,35 × l'objectif, relevé de 12 % au plus avec l'équipement) : les portes des saisons restent passables ; plafond 2,6
// ★★★ du début (17/11/2026, premiers testeurs frustrés : « je fais tout parfaitement et pas ★★★ ») : aux jours 1 à 10 du
// premier café, ★★★ = 94 % du jeu parfait avec les achats prévus ce jour-là (KIT), pas tout équipé ; aux jours 1 à 3, sans rien
// acheter. Calculé par tools/balance-bot.py --debut. La suite garde « tout équipé ».
const S3_DEBUT=[1.68,1.69,1.69,1.69,1.7,1.69,1.69,1.7,1.69,1.69];
// ★★★ des jours 11 à 40 un peu plus facile (18/11/2026, Joffray bloqué à 49 / 50 étoiles devant la porte du Printemps
// après 20 parties rejouées) : S3 × 0,93, soit environ 88 % du jeu parfait tout équipé au lieu de 94 % ;
// sauf le jour 40, le défi final avec Comète, qui garde l'ancienne difficulté (Joffray)
const S3K=.93;
function cuts(d){const s0=(WORLD?WD().s3[d-1]:(S3_DEBUT[d-1]||S3[d-1]*(d===40?1:S3K)))||1.7,b=equipBonus(d),s2=Math.max(1.1,1.35*(1+Math.min(b,.12))/(1+b));return[1,s2,Math.max(s2+.1,s0/(1+b))]}
// dans un quartier, l'équipement se rachète (30 journées pour tout racheter), et les achats des dernières saisons arrivent plus tôt
const IT_FROM={21:12,31:17};
const IT_PRICE=.7; // prix de l'équipement en Petite Italie (×1,3 au départ : 10 360 pièces pour le kit, inabordable ; python tools/balance-bot.py --italie --economie)
// prix de l'équipement selon le monde (11/11/2026, Joffray : « 10 000 balles, je peux tout m'acheter ») : ×1,5 au premier café,
// puis de plus en plus cher ; le kit d'un monde demande de rejouer des journées (python tools/balance-bot.py --economie)
// baisse du 18/11/2026 (Joffray : « baisse un petit peu, surtout les deuxièmes évolutions ») : -7 % environ partout,
// et les niveaux 2 et 3 coûtent un quart de moins (LV2) ; le n° de niveau est posé sur chaque palier (l.i) après ALLUP
const WPRICE={"":1.31,italie:.95,paris:1.05,kyoto:1.1},LV2=.75;
const upPrice=nx=>Math.round(nx.c*(WPRICE[WORLD]||1.4)*(nx.i?LV2:1)/10)*10;
// achats des dernières saisons : au premier café, avec leur saison ; dans un quartier, aux jours 8 et 12 (IT_FROM). Joffray tient
// à ce blocage (11/11/2026), mais il n'était écrit nulle part : la boutique montre maintenant un cadenas et le jour (upWhen)
const upLocked=nx=>!!nx.from&&(WORLD?WD().sv().day<IT_FROM[nx.from]:S.day<nx.from);
const upWhen=nx=>WORLD?`Jour ${IT_FROM[nx.from]}`:chapOf(nx.from).name;
// Bonus à usage unique (Tisane, Pot à pourboires, Bûches, Invitations) : retirés le 04/12/2026 (Joffray : « jamais utilisés en 3 mois »).
// Les réserves sont remboursées au prix d'achat (state.js) ; les cadeaux en bonus arrivent en pièces (bourse.js, BOOST_PX).
// Style : purement décoratif (papier peint, comptoir, tenue de Roussette sur la carte). S.style garde le choix.
const STYLE={
  wall:{name:"Papier peint",items:[
    {id:"rose",name:"Rose poudré",c:0,w:"#fbe6d6",d:"#f4d3c2",b:"#f2c6b2",l:"#e8b4a0"},
    {id:"menthe",name:"Menthe à l'eau",c:500,w:"#dff3e6",d:"#c4e6cf",b:"#bfe0c9",l:"#a5d1b3"},
    {id:"lavande",name:"Lavande",c:850,w:"#ece4fa",d:"#d9cdf2",b:"#d3c5ee",l:"#bfaee4"},
    {id:"citron",name:"Citron doux",c:1250,w:"#fbf3cf",d:"#f2e3a6",b:"#f2dc9a",l:"#e6c97a"},
    {id:"ciel",name:"Bleu nuage",c:1800,w:"#e0eefb",d:"#c7ddf3",b:"#c3d9f0",l:"#a9c6e6"},
    {id:"nuit",name:"Nuit des citrouilles",cb:40,w:"#5d4a7e",d:"#f2c75c",b:"#463863",l:"#f2a35c"}]},
  counter:{name:"Comptoir",items:[
    {id:"bois",name:"Bois de noisetier",c:0,t:"#c8946a",f:"#e8b07a",p:"#d09a64"},
    {id:"fraise",name:"Fraise",c:650,t:"#e8848f",f:"#f7b7c3",p:"#ec9aa8"},
    {id:"pistache",name:"Pistache",c:1000,t:"#7fbf98",f:"#b6e2c4",p:"#94cfa8"},
    {id:"nuage",name:"Nuage lilas",c:1450,t:"#a99fd8",f:"#e4e0f7",p:"#cbc4ec"},
    {id:"miel",name:"Miel doré",c:2100,t:"#d9a33a",f:"#f6d27a",p:"#e8b94e"},
    {id:"citrouille",name:"Citrouille",cb:40,t:"#5f4f72",f:"#f2a35c",p:"#d9803a"}]},
  acc:{name:"Ta tenue",items:[
    {id:"",name:"Au naturel",c:0},
    {id:"noeud",name:"Petit nœud",c:400},
    {id:"echarpe",name:"Écharpe",c:700},
    {id:"bonnet",name:"Bonnet",c:1000},
    {id:"lunettes",name:"Lunettes rondes",c:1300},
    {id:"etoile",name:"Étoile filante",c:2000},
    {id:"sorciere",name:"Chapeau de sorcière",cb:25},
    {id:"chauvesouris",name:"Serre-tête chauve-souris",cb:25},
    {id:"citrouille",name:"Bonnet citrouille",cb:30},
    {id:"vampire",name:"Cape de vampire",cb:45},
    {id:"couronne",name:"Couronne de citrouilles",album:1}]}
};
// thèmes de café (04/12/2026) : papier peint, comptoir et ampoules de la guirlande assortis, payés en clochettes (S.own["th-id"], choix dans S.style.theme)
const THEMES=[
  {id:"etoiles",name:"Nuit étoilée",b:120,wall:{w:"#3e4a7a",d:"#f6d77a",b:"#2f3961",l:"#5a6aa0"},counter:{t:"#2f3961",f:"#5a6aa0",p:"#f6d77a"},bulbs:["#f6d77a","#fff3b0","#9ec3ef","#f6d77a"]},
  {id:"sakura",name:"Jardin de sakura",b:150,wall:{w:"#fde4ec",d:"#f6a8c0",b:"#cfe6c2",l:"#a9d08f"},counter:{t:"#8fbf7a",f:"#e2f2d6",p:"#f6a8c0"},bulbs:["#f6a8c0","#ffd6e2","#a9d08f","#fff"]},
  {id:"bonbon",name:"Bonbon",b:120,wall:{w:"#fff0f6",d:"#9edbe0",b:"#f9c6dc",l:"#f2a0c4"},counter:{t:"#f2a0c4",f:"#d9f3f5",p:"#f7d77a"},bulbs:["#f2a0c4","#9edbe0","#f7d77a","#c9b2f0"]},
  {id:"chalet",name:"Chalet de montagne",b:150,wall:{w:"#f6ead8",d:"#c8453f",b:"#8a5a3a",l:"#6e4428"},counter:{t:"#6e4428",f:"#a8754a",p:"#e8c48a"},bulbs:["#e2463c","#f6d77a","#5fa86a","#fff"]}];
const themeOf=id=>THEMES.find(t=>t.id===id);
const themeOn=()=>{const t=themeOf((S.style||{}).theme);return t&&S.own["th-"+t.id]?t:null};
const styleOf=k=>{const th=(k==="wall"||k==="counter")&&themeOn();if(th)return {...th[k],id:"th-"+th.id,name:th.name};const it=STYLE[k].items;return it.find(x=>x.id===(S.style||{})[k])||it[0]};
const ALLUP=[...UPG.equip,...UPG.deco];
ALLUP.forEach(u=>u.lv.forEach((l,i)=>{l.i=i}));
const lvDesc=(u,n)=>u.lv[Math.max(0,n-1)].d;
const SPOTX={2:[31,69],3:[20,50,80],4:[14,38,62,86]};
// clients ordinaires ; Roussette n'en fait plus partie : c'est le joueur
const REG=[...FOXES.filter(f=>f.rar==="commun"&&f.id!=="roussette"&&!f.refuge),...FOXES.filter(f=>f.rar==="discret"&&!f.refuge)];
const VIPS=FOXES.filter(f=>f.rar==="discret"&&!f.refuge);
// quêtes du jour (16/11/2026, Joffray : « tu t'en remets pas une nouvelle quand elle est finie, sinon ça n'a plus de sens ») :
// trois par jour réel ; une quête réussie reste affichée en vert jusqu'au lendemain.
// Leur taille suit la progression (16/11/2026, Joffray : une quête finie en une partie « n'a pas de sens ») :
// qProfile estime ce qu'une partie rapporte au point le plus avancé du joueur ; une quête du jour en demande environ 4,5,
// celle de la semaine environ 40. {n} = le nombre, {r} = la recette (nom du monde où on l'a tirée).
const QUESTS=[
  {k:"serve",t:"Sers {n} {r}"},{k:"orders",t:"Complète {n} commandes"},{k:"combo3",t:"Fais {n} combos ×3"},
  {k:"vip",t:"Sers {n} clients VIP"},{k:"perfect",t:"Réussis {n} journées sans client fâché",n:3},
  {k:"big",t:"Complète {n} commandes de 3 articles"},{k:"green",t:"Sers {n} clients quand leur jauge est encore verte"},
  {k:"costume",n:25,t:"Sers 25 clients déguisés",g:30,cdy:1,hw:1},{k:"hwguest",n:6,t:"Sers 6 invités d'Halloween",g:40,cdy:1,hw:1},
  {k:"candy",n:80,t:"Récolte 80 bonbons",g:30,cdy:1,hw:1},{k:"night",n:2,t:"Réussis 2 Nuits d'Halloween",g:40,cdy:1,hw:1}
];
// la quête de la semaine : longue, elle rapporte gros (une par semaine, du lundi au dimanche)
const WQUESTS=[{k:"orders",t:"Complète {n} commandes"},{k:"green",t:"Sers {n} clients quand leur jauge est encore verte"},
  {k:"vip",t:"Sers {n} clients VIP"},{k:"combo3",t:"Fais {n} combos ×3"},{k:"big",t:"Complète {n} commandes de 3 articles"}];
const QV=2; // version des quêtes : une quête plus ancienne est retirée
const qText=q=>q.k==="serve"?`Sers ${q.n} ${vName(q.r,q.sea)[1]}`:q.t;
// pendant une Nuit de Noël (G.noel), toutes les recettes du premier café jusqu'au jour de référence : le monde de Noël est ouvert à tous
const has=k=>{const r=REC[k];if(r&&r.w&&r.w!==WORLD)return false;return !recDay(k)||!!OWN()[k]};
// au menu d'une journée : les recettes gagnées avant elle seulement, même quand on rejoue une ancienne journée
const onMenu=(k,d=G&&G.run?G.day:curDay())=>has(k)&&!(recDay(k)>=d);
const optOn=(o,d=G&&G.run?G.day:curDay())=>has(o)&&recDay(o)<d;
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
// les six renards sauvages viennent d'abord à la gamelle du refuge ; une fois rencontrés, ils passent au Café en VIP
const WILD={somnus:"baies",reglisse:"baies",aurore:"baies",maree:"poisson",perle:"poisson",yeti:"miel"};
const WILD_FOOD={baies:"de baies",poisson:"de poisson",miel:"de miel"};
function wildMet(){try{const R=JSON.parse(localStorage.getItem("clairiere-renards-v2"));return Object.keys(WILD).filter(id=>R&&R.met&&R.met[id]).map(id=>FOX[id])}catch(e){return[]}}
// Difficulté : chaque journée a sa graine (commandes, VIP, arrivées) et son objectif, calculés par
// « python tools/balance-bot.py --calibrer » : ★★★ (1,7 × objectif) demande environ 94 % du score d'un joueur parfait.
// L'écart entre clients ne descend pas sous 4 s (3,2 s à partir de l'Automne) et la patience pas sous 14 s, sinon un bon joueur ne suit plus.
const SEED=[4,12,15,10,7,4,11,11,6,10,4,4,9,3,14,8,8,15,13,13,8,3,1,2,4,5,9,13,12,13,15,8,6,3,13,3,12,14,9,11];
const GOALS=[37,59,73,92,103,124,139,153,162,182,193,210,213,233,254,265,283,295,305,321,321,324,329,341,346,347,364,369,370,379,384,404,405,418,434,439,454,455,472,465];
// Équipement prévu pour chaque jour : [achat, niveau, à partir du jour]. Les objectifs sont calibrés avec lui
// (tools/balance-bot.py le lit ici). Chaque niveau d'amélioration en plus relève l'objectif de 2 % (12 % au plus) :
// tout équipé, ★★★ devenait gratuit (Joffray à 815 / 407 au jour 31). Pas plus de 12 % : tout équipé, le jeu parfait
// ne fait que 10 à 25 % de mieux selon le jour, et ★★★ doit rester possible. EQUIP=0 retire cet ajustement.
const KIT=[["plantes",1,4],["comptoir1",1,6],["double",1,6],["guirlande",1,8],["fourpro",1,8],["barista",1,11],["plateau",1,11],["comptoir1",2,13],["disque",1,13],["coussins",1,16],["machines",1,23],["plateau",2,24],["fauteuils",1,27],["four2",1,33],["lanternes",1,37]];
const EQUIP=.03;
// seulement tant que le jour n'est pas réussi : rejouer un jour avec plus d'équipement doit être plus facile, pas plus dur
// (la copine de Joffray, niveau 19, ne pouvait plus faire ★★★ au jour 1 : il fallait 70 pièces, le bot parfait en fait 71)
function equipBonus(d,fresh=!(((WORLD?WD().sv().stars:S.stars)||{})[d]>0),cap=.25){
  if(!fresh)return 0;
  const kit=WORLD?WD().kit:KIT;
  let n=0;for(const u of ALLUP){const k=Math.max(0,...kit.filter(x=>x[0]===u.id&&x[2]<=d).map(x=>x[1]));n+=Math.max(0,lv(u.id)-k)}
  return Math.min(cap,EQUIP*n);
}
function cfgOf(d){
  const c=d<=10?6+d:Math.min(24,16+Math.floor((d-10)/3)),goal=Math.round(GOALS[d-1]*(1+equipBonus(d)));
  // arrivées serrées (22/10/2026, Joffray passait 70 % du temps à attendre) : une file se forme à la porte
  return{c,gap:Math.max(d<=20?2.8:2.3,4.2-d*.19),pat:Math.max(14,21-d*.6),max:d<2?1:d<4?2:3,goal};
}
const todayStr=()=>{const d=new Date();return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
