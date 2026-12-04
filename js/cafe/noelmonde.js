/* Café Frimousse : le monde de Noël (01/12/2026, Joffray : « un évent spécial Noël en dehors des saisons, Japon, France et Italie »,
   « un monde mais éphémère », « ouvert à tous »). Visible du 1er décembre au 6 janvier sur l'écran des mondes (MONDES), en premier.
   En y entrant, l'animation de Noël se lance à chaque fois (Joffray : « dès qu'on rentre dans le monde de Noël bien sûr »), puis la
   carte : un chemin dans la neige de 24 nuits (les Nuits de Noël de noelnuits.js), du chalet-café de Barbe-Neige en bas jusqu'au grand
   sapin en haut. Ce qu'on y gagne reste : sucres d'orge, Guimauve au café toute l'année (S.noelKeep), étoiles gardées pour l'an prochain.
   L'histoire : « Barbe-Neige ne remarque rien » (03/12/2026), voir plus bas. Scènes NOEL_SCENES jouées à la première réussite d'une nuit (S.noelRead). */
// la bande de Balafre vit dans la Clairière (sauvages.js) : le Café n'en a que le dessin, pour les dialogues (jamais clients)
if(!FOX.balafre)FOX.balafre={id:"balafre",name:"Balafre",mark:"balafre",eye:"#f2c94a",line:"#0d0b10",c:{b:"#2b2730",ch:"#57505d",e:"#15121a",s:"#15121a",t:"#4b4552"}};
if(!FOX.filou)FOX.filou={id:"filou",name:"Filou",mark:"masque",c:{b:"#9a9aa6",ch:"#f1f1f4",e:"#3f3f4c",s:"#3f3f4c",t:"#f1f1f4"}};
if(!FOX.radar)FOX.radar={id:"radar",name:"Radar",ears:1.75,c:{b:"#f0d6a4",ch:"#fffaf0",e:"#c79a5a",s:"#c79a5a",t:"#fffaf0"}};
S.noelRead=S.noelRead||{};S.noelSeen=S.noelSeen||{};
// les invités de Noël déjà croisés : dans une scène, ou servis pendant une nuit (01/12/2026, Joffray : ils n'étaient pas grisés)
const noelMet=id=>!!(S.noelSeen[id]||S.happy[id]);
const noelTalk=(lines,done)=>{lines.forEach(l=>{if(FOX[l[0]])S.noelSeen[l[0]]=1});save();itTalk(lines,done)};
let inNoel=false;

/* ---------- l'histoire : « Barbe-Neige ne remarque rien » (03/12/2026, choix de Joffray parmi trois, dialogues validés) ----------
   Barbe-Neige, débordé et un peu fou, prépare la tournée le nez dans sa liste (« pas d'équipe complète, pas de tournée »). Ses aides
   partent un par un vers la clairière du joueur, le jour où ils y arrivent (Grelot le 1er, Boule-de-Neige le 3, Ramure le 8,
   Paillette le 15 ; la bande passe avant d'y arriver le 19) ; Guimauve et le joueur les remplacent par des leurres (NM_DECOY), posés
   devant le chalet sur la carte. Il ne voit rien, et cherche ses lunettes chaque fois qu'il lit. Nuit 20 : le câlin d'équipe fait tout
   tomber, il part les chercher en traîneau sans renne (le crash de la Clairière, le 24). Nuit 24 : tout le monde rentre.
   {behind:leurre} en 4e élément : Guimauve parle cachée derrière son leurre (portrait qui dépasse, itTalk).
   Une ligne ["nar", leurre ou null, texte] est une didascalie : pas de nom, le dessin du leurre en portrait (itTalk, italie.js). */
const NOEL_HELLO=()=>[
  ["guimauve","joy",`Bienvenue au chalet de Barbe-Neige, ${ME()} ! Moi, c'est Guimauve.`],
  ["barbeneige","joy","<i>(il surgit d'une pile de cadeaux)</i> OH OH OH ! Un visiteur ! Tu sais emballer ? Non ? Pas grave, personne ne sait."],
  ["guimauve","shy","Quand il prépare la tournée, il devient un peu… bizarre. L'an dernier, il a emballé le chat."],
  ["barbeneige","joy","Le chat était ravi !"],
  ["grelot","joy","Moi, c'est Grelot ! Je m'occupe du grand sapin. Gling-gling !"],
  ["bouleneige","joy","Et moi, Boule-de-Neige ! Un jour, je roulerai la plus grosse boule du monde. Record du monde !"],
  ["ramure","shy","Moi, je tire le traîneau. Doucement."],
  ["paillette","joy","Et moi, je brille !"],
  ["barbeneige","open","Bon. Lisons la règle numéro un. <i>(il tâte sa barbe, ses poches, son bonnet)</i> … Mes lunettes ?"],
  ["guimauve","open","Sur votre nez, chef."],
  ["barbeneige","joy","<i>(il lit)</i> « Pas d'équipe complète, pas de tournée. » C'est moi qui l'ai écrite. Elle est excellente."]];
// une scène par nuit réussie (la première fois), jouée avant les résultats ; d = ordre du récit (jour de décembre)
const NOEL_SCENES={
  1:{d:1,l:()=>[["guimauve","surprise",`${ME()}… Grelot a laissé un mot. « Parti planter une graine de sapin. Je reviens vite. Gling. »`,{over:"note"}],
    ["guimauve","sad","Si le chef l'apprend, plus de tournée ! Vite, aide-moi."],
    ["nar","l-grelot","Guimauve pose un nain de jardin avec une clochette sur son bonnet, à la place de Grelot."],
    ["barbeneige","joy","<i>(enroulé dans du papier collant)</i> J'ai inventé une nouvelle technique d'emballage. On s'emballe soi-même : comme ça, on est prêt.",{over:"tape"}],
    ["barbeneige","open","<i>(sans regarder)</i> Grelot ! Tu as rapetissé !",{over:"tape"}],
    ["guimauve","shy","C'est… le froid, chef.",{behind:"l-grelot"}],
    ["barbeneige","joy","Ah, le froid. Couvre-toi, mon petit. Ou emballe-toi !",{over:"tape"}],
    ["guimauve","open","<i>(à toi, tout bas)</i> De toute façon, il n'y voit plus rien depuis des années. Avec ou sans lunettes."]]},
  3:{d:3,l:()=>[["guimauve","surprise","Boule-de-Neige aussi ! « Parti m'entraîner pour le record du monde. La neige d'ici est trop molle. »",{over:"note"}],
    ["guimauve","open","Bon. Celui-là, c'est facile."],
    ["nar","l-boule","Elle roule une boule de neige et la pose à sa place."],
    ["paillette","open","… C'est juste une boule."],
    ["guimauve","joy","Exactement. Personne ne verra la différence."],
    ["nar","l-sac","Un sac de lettres tombe par la cheminée."],
    ["barbeneige","surprise","DU COURRIER ! <i>(il cherche ses lunettes et les trouve dans le sac)</i> Ah, elles m'attendaient."],
    ["barbeneige","joy","<i>(il lit)</i> « Un poney. » « Un poney. » « Un dinosaure qui fait poney. » … Les enfants sont fous. J'adore."],
    ["barbeneige","open","Boule-de-Neige, tu es bien sage aujourd'hui. Tiens, trie-moi ça. <i>(il pose le sac sur la boule)</i>"]]},
  6:{d:5,l:()=>[["barbeneige","surprise","APPEL GÉNÉRAL ! Tout le monde en rang, que je vous compte !"],
    ["barbeneige","open","Grelot ?"],
    ["guimauve","shy","Gling… gling ?",{behind:"l-grelot"}],
    ["barbeneige","open","Boule-de-Neige ?"],
    ["guimauve","shy","… Il a fait vœu de silence jusqu'à son record.",{behind:"l-boule"}],
    ["barbeneige","joy","Un vœu de silence ! Magnifique. Moi aussi, j'en fais un."],
    ["barbeneige","surprise","…………… C'EST TROP DUR ! OH OH OH !"],
    ["ramure","open","Et si Grelot s'était perdu ? Je connais la forêt. Je vais le chercher."]]},
  8:{d:7,l:()=>[["guimauve","sad","Des traces de sabots vers la forêt… Ramure est parti chercher Grelot. Lui et la glace…"],
    ["nar","l-ramure","Elle plante un balai avec deux branches en guise de bois."],
    ["paillette","open","On voit que c'est un balai."],
    ["guimauve","open","On voit que c'est un balai <i>triste</i>. C'est très différent."],
    ["barbeneige","joy","<i>(il empile des cadeaux en tour)</i> Plus c'est haut, plus c'est près du ciel. Plus c'est près du ciel, moins il faut voler. Tout est calculé !"],
    ["barbeneige","open","Ramure ! Tu as maigri ! Tiens-moi ça, mon grand. <i>(il pose la tour sur le balai, qui plie)</i>"],
    ["guimauve","shy","<i>(voix grave)</i> … Oui chef.",{behind:"l-ramurec"}]]},
  11:{d:11,l:()=>[["barbeneige","surprise","<i>(il bâille, les yeux ronds)</i> J'ai dormi quatre minutes cette semaine. Deux le mardi, deux dans le four."],
    ["barbeneige","joy","Essayons le harnais sur Ramure !"],
    ["guimauve","surprise","Non ! Il… a mal au dos !"],
    ["barbeneige","joy","Alors je tirerai le traîneau moi-même ! En courant très vite ! … Non. Je vais m'asseoir."],
    ["paillette","open","Regarde ces lanternes, au loin, dans la forêt ! On dirait qu'elles m'appellent…"]]},
  14:{d:14,l:()=>[["guimauve","sad","Paillette a roulé vers les lanternes. Il me reste une boule de sapin et un feutre."],
    ["nar","l-paillette","Elle dessine un sourire sur la boule."],
    ["barbeneige","open","<i>(il lit la liste et cherche ses lunettes : elles sont sur son front)</i> Où sont mes… Ah. Bon."],
    ["barbeneige","shut","« Paillette, sage toute l'année »… Paillette, tu brilles moins. Tu couves quel…",{fx:"zzz"}],
    ["guimauve","shy","C'est le mat, chef. C'est à la mode. … Chef ?",{behind:"l-paillette"}],
    ["barbeneige","surprise","UN DINOSAURE QUI FAIT PONEY !",{fx:"startle"}]]},
  16:{d:16,l:()=>[["balafre","open","C'est ici, le goûter ? Les biscuits, c'est le tribut."],
    ["filou","joy","Ouais ouais, bien vu chef !"],
    ["radar","joy","Et lui, il a l'air sympa. Il vient avec nous."],
    ["nar","l-grelot","Radar emporte le nain de jardin."],
    ["barbeneige","joy","Bonsoir les enfants, servez-vous ! Et si vous voyez mes lunettes, dites-leur que je les aime.",{over:"pile"}],
    ["balafre","shy","… Il est bizarre, le vieux."],
    ["radar","joy","J'aime bien."],
    ["guimauve","surprise","Ils emportent Grelot !!!"],
    ["barbeneige","joy","Amuse-toi bien, Grelot !"],
    ["guimauve","sad","<i>(à toi, en sortant un autre nain du placard)</i> On ne dit rien. J'en ai d'autres."]]},
  // nuit 18 refaite (03/12/2026, Joffray) : la lettre de Ramure, la tape dans le dos, et Barbe-Neige qui casse toute la fausse équipe
  18:{d:18,l:()=>[["barbeneige","surprise","Un papier sous la porte !"],
    ["barbeneige","open",`<i>(il lit)</i> « Chef, on est tous à la clairière de ${ME()}. Boule-de-Neige, Ramure, Paillette et moi. On rentre pour la tournée. Grelot. »`,{over:"note"}],
    ["barbeneige","surprise","Tous à la clairière ? Il a perdu la boule ou quoi ? Ils sont tous là ! Hein, les gars ? <i>(PAF ! une grande tape dans le dos du nain)</i>"],
    ["guimauve","shy","Chef… Grelot est dans la cheminée."],
    ["barbeneige","surprise","GRELOT !!! <i>(il fait un bond en arrière)</i> … SPLOTCH. CRAC."],
    ["guimauve","open","Et là, vous êtes assis sur Boule-de-Neige et Paillette."],
    ["barbeneige","sad","PARDON !!! <i>(il s'accroche aux bois de Ramure pour se relever)</i> … CRAC."],
    ["guimauve","shy","Ça, c'était Ramure."],
    ["barbeneige","surprise","<i>(ses lunettes pendent, toutes fêlées)</i> Je ne vois plus rien ! J'ai cassé toute l'équipe !",{over:"crack"}],
    ["guimauve","shy","<i>(à toi, tout bas)</i> Bon. Je vais chercher la colle."]]},
  20:{d:22,l:()=>[["guimauve","shy","<i>(à toi, tout bas)</i> J'ai tout recollé. Il n'a rien vu."],
    ["barbeneige","joy","FINI ! 4 812 cadeaux ! Câlin d'équipe !"],
    ["nar",null,"Le balai tombe, la boule roule sous le comptoir, la boule de sapin rebondit, le nain tombe la tête la première."],
    ["barbeneige","open","<i>(il met ses lunettes rafistolées au papier collant, les retire, les remet)</i> Depuis quand ?",{over:"fix"}],
    ["guimauve","shy","… Le premier décembre."],
    ["barbeneige","sad","<i>(il enlève ses lunettes)</i> Ils sont tous partis… et je ne les ai même pas vus partir."],
    ["barbeneige","open","Très bien ! Qu'ils restent à la clairière. Je n'ai besoin de personne."],
    ["guimauve","shy","<i>(à toi, tout bas)</i> Il dit ça… mais il dort avec la photo d'équipe sous son oreiller."]]},
  // nuit 24 (03/12/2026, Joffray) : il part seul le 24, s'écrase à la clairière où sont les autres (histoire « La veille de Noël » de la Clairière)
  24:{d:24,l:()=>[["guimauve","surprise","Chef ! Vous partez sans renne ?"],
    ["barbeneige","joy","Ni renne, ni équipe ! J'ai fait cette tournée des centaines de fois."],
    ["guimauve","open","Ramure l'a faite des centaines de fois. Vous, vous dormiez derrière."],
    ["barbeneige","sad","<i>(tout bas, devant les leurres)</i> … C'est quand même moins drôle sans eux."],
    ["nar",null,"Le traîneau décolle de travers, frôle le sapin, perd trois boulons et file vers la forêt."],
    ["guimauve","joy",`Il fonce droit vers ta clairière, ${ME()}, là où sont les autres. Cours vite chez toi !`],
    ["guimauve","shy","Moi, je garde le feu allumé. Il faut bien que quelqu'un les attende."],
    ["guimauve","joy","<i>(elle s'assoit entre le nain et le balai)</i> Bon. On est entre nous."]]},
  // le retour, à partir du 25 (après la tournée partie de la Clairière) : joué en ouvrant le monde de Noël, pas après une nuit
  25:{d:25,back:1,l:()=>[["guimauve","surprise","Des grelots ! Ils rentrent… TOUS !"],
    ["barbeneige","joy","Oh oh oh ! Le traîneau est un peu en accordéon, mais tout était calculé."],
    ["ramure","surprise","<i>(devant le balai)</i> C'est censé être moi ?"],
    ["grelot","surprise","Il a ma clochette !"],
    ["bouleneige","joy","<i>(devant la boule)</i> Lui, il est très bien roulé."],
    ["paillette","sad","Pourquoi je suis mate ?"],
    ["balafre","shy","On rapporte votre nain. Il parlait pas beaucoup."],
    ["ramure","joy","Chef, un cadeau de notre part à tous : des lunettes toutes neuves !"],
    ["barbeneige","surprise","<i>(il les met)</i> Oh ! Je vous vois ! Vous êtes magnifiques. Même le balai."],
    ["barbeneige","joy",`${ME()}, tu as tenu le chalet avec Guimauve. Elle viendra au Café toute l'année ! OH OH OH !`]]}};
// la nouvelle histoire remplace l'ancienne : on la reprend du début (l'accueil, puis les scènes des nuits déjà réussies)
if(S.noelV!==2){S.noelV=2;S.noelRead={};S.noelHello=0}
// ce qu'on dessine par-dessus un portrait (itTalk, {over:k}) : le papier collant enroulé autour de Barbe-Neige (nuit 1) : deux tours, plis sur les côtés là où il passe derrière (Joffray : sinon « on dirait qu'il lui scotche la bouche »)
const NM_OVER={
  // le mot qu'elle lit (nuits 1 et 3) : une feuille griffonnée tenue devant elle
  note:`<g transform="rotate(-8 60 66)"><rect x="40" y="50" width="40" height="34" rx="2" fill="#fffaf0" stroke="${INK}" stroke-width="1.8"/><path d="M40 56 h40" stroke="#e8b0b8" stroke-width="1"/><path d="M45 60 q4 -2 8 0 t8 0 t8 0 M45 66 q4 -2 8 0 t8 0 t10 0 M45 72 q4 -2 8 0 t8 0" stroke="#7a8ac8" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M68 76 q4 -4 8 0" stroke="#e0505a" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="38" cy="64" rx="5" ry="4.4" fill="#fff6ee" stroke="${INK}" stroke-width="1.8"/><ellipse cx="82" cy="64" rx="5" ry="4.4" fill="#fff6ee" stroke="${INK}" stroke-width="1.8"/></g>`,
  // nuit 16 : enseveli sous les lettres, on ne voit plus que son bonnet
  pile:(()=>{const R=rng(77);let s="";for(let i=0;i<130;i++){const x=6+R()*108,y=48+Math.pow((x-60)/56,2)*8+R()*(56-Math.pow((x-60)/56,2)*8),r=Math.round(R()*70-35),c=["#fffaf0","#fff2d8","#f4f0ff","#eaf6ff"][i%4];
    s+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})"><rect x="-9" y="-6" width="18" height="12" rx="1.2" fill="${c}" stroke="${INK}" stroke-width="1.3"/><path d="M-9 -6 L0 1 L9 -6" fill="none" stroke="${INK}" stroke-width="1.1"/>${i%5===0?`<circle cy="1" r="1.8" fill="#e0505a"/>`:""}</g>`}
    // plus de tas blanc dessous (04/12/2026, Joffray : « on voit l'aplat blanc ») : 130 enveloppes serrées font le tas
    return s})(),
  // nuit 18 : les lunettes fêlées, puis rafistolées au papier collant (nuit 20)
  crack:`<g fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M41 48 l5 5 -3 3 6 5 M46 53 l5 -3 M43 56 l-3 3"/><path d="M66 48 l4 6 5 -2 1 7 M70 54 l-4 5 M75 52 l4 -3"/></g><path d="M50 49 l-3 2 M78 57 l-2 2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
  fix:`<g fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"><path d="M43 49 l4 4 -2 3 5 4"/><path d="M68 50 l3 5 4 -1 1 6"/></g><g stroke="${INK}" stroke-width="1" stroke-linejoin="round"><rect x="52" y="48" width="16" height="6" rx="1" fill="#f6e7b0" fill-opacity=".95" transform="rotate(-8 60 51)"/><rect x="40" y="52" width="14" height="5" rx="1" fill="#f6e7b0" fill-opacity=".95" transform="rotate(30 47 54)"/><rect x="68" y="54" width="12" height="5" rx="1" fill="#f6e7b0" fill-opacity=".95" transform="rotate(-24 74 56)"/></g>`,
  tape:`<g stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"><path d="M21 63 Q60 74 99 62 L100 70 Q60 82 20 71Z" fill="#f6e7b0" fill-opacity=".92"/><path d="M21 63 L17 66 L18 73 L20 71Z M99 62 L103 64 L103 72 L100 70Z" fill="#c9b27a"/><path d="M24 76 Q60 87 96 75 L96 81 Q60 93 25 82Z" fill="#f6e7b0" fill-opacity=".92"/><path d="M24 76 L21 78 L22 84 L25 82Z M96 75 L99 77 L99 83 L96 81Z" fill="#c9b27a"/><path d="M103 68 Q110 74 107 82" fill="none" stroke-width="6"/><path d="M103 68 Q110 74 107 82" fill="none" stroke="#f6e7b0" stroke-width="3.6"/><circle cx="107" cy="88" r="7" fill="#f6e7b0"/><circle cx="107" cy="88" r="3.2" fill="#c9a46a"/></g><path d="M30 67 Q45 72 60 72 M32 80 Q46 85 60 85" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>`};
// les leurres de Guimauve : dessin dans le repère des renards (viewBox 0 -16 120 116, sol vers y = 96)
const NM_DECOY={"l-grelot":{name:"Faux Grelot",of:"grelot"},"l-boule":{name:"Fausse Boule-de-Neige",of:"bouleneige"},"l-ramure":{name:"Faux Ramure",of:"ramure"},"l-paillette":{name:"Fausse Paillette",of:"paillette"}};
function nmDecoy(id){const I=INK,L=(w=3)=>`stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;let s=`<ellipse cx="60" cy="97" rx="34" ry="6" fill="#5b4250" opacity=".14"/>`;
  // le faux Grelot : un nain de jardin de Noël (03/12/2026, Joffray : deux bonshommes de neige avec la boule, c'était un de trop)
  if(id==="l-grelot")s+=`<g ${L()}><path d="M47 96 V84 H56 V96Z M64 96 V84 H73 V96Z" fill="#3d3550"/><path d="M44 96 Q44 90 52 90 H57 V96Z M63 96 V90 H68 Q76 90 76 96Z" fill="#5b3a2a"/>
    <path d="M40 88 Q38 62 60 58 Q82 62 80 88Z" fill="#d9414b"/><path d="M40 78 H80" stroke-width="6"/><path d="M40 78 H80" stroke="#3d3550" stroke-width="3.6"/><rect x="55" y="74" width="10" height="8" rx="1.5" fill="#f2c45a" stroke-width="2"/>
    <path d="M38 70 Q30 76 34 84" fill="none" stroke-width="7"/><path d="M38 70 Q30 76 34 84" fill="none" stroke="#d9414b" stroke-width="4"/><circle cx="34" cy="86" r="4" fill="#f6d2b0" stroke-width="2"/>
    <path d="M82 70 Q90 76 86 84" fill="none" stroke-width="7"/><path d="M82 70 Q90 76 86 84" fill="none" stroke="#d9414b" stroke-width="4"/><circle cx="86" cy="86" r="4" fill="#f6d2b0" stroke-width="2"/>
    <ellipse cx="60" cy="44" rx="15" ry="13" fill="#f6d2b0"/><path d="M44 46 Q46 76 60 80 Q74 76 76 46 Q68 54 60 52 Q52 54 44 46Z" fill="#fbfdff"/>
    <path d="M43 40 Q48 10 78 4 Q70 18 77 40Z" fill="#4f9a5a"/><path d="M41 40 Q60 34 79 40 L79 45 Q60 39 41 45Z" fill="#fbfdff" stroke-width="2.2"/></g>
    <circle cx="80" cy="6" r="5.4" fill="#f2c45a" ${L(2)}/><path d="M77 8 h6" stroke="${I}" stroke-width="1.2"/><circle cx="80" cy="9" r="1" fill="${I}"/>
    <circle cx="54" cy="48" r="1.8" fill="${I}"/><circle cx="66" cy="48" r="1.8" fill="${I}"/><circle cx="60" cy="53" r="4.4" fill="#f0a0a0" ${L(1.8)}/><circle cx="50" cy="52" r="2.4" fill="#ff9aae" opacity=".7"/><circle cx="70" cy="52" r="2.4" fill="#ff9aae" opacity=".7"/>
    <path d="M52 62 q8 4 16 0 M54 68 q6 3 12 0" stroke="#d8e1f3" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  // le balai qui plie sous la tour de cadeaux de Barbe-Neige (nuit 8, idée de Joffray)
  else if(id==="l-ramurec"){const g=(x,y,w,h,r,c,b)=>`<g transform="rotate(${r} ${x+w/2} ${y+h})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${c}" ${L(2.2)}/><path d="M${x+w/2} ${y} V${y+h}" stroke="${b}" stroke-width="3"/><path d="M${x+w/2} ${y} q-6 -6 -7 -1 q2 2 7 1 q6 -6 7 -1 q-2 2 -7 1Z" fill="${b}" ${L(1.3)}/></g>`;
    s+=`<g ${L()}><path d="M57 72 Q54 46 66 28 L72 31 Q61 48 63 72Z" fill="#c08a58"/><path d="M50 70 H70 L78 96 H42Z" fill="#e8c86a"/></g><path d="M50 78 L46 96 M56 78 L54 96 M64 78 L66 96 M70 78 L74 96" stroke="#b8923a" stroke-width="1.8"/><path d="M49 72 H71" stroke="#c0453f" stroke-width="3"/>
      <path d="M64 30 Q52 22 46 24 M68 30 Q80 20 86 22" stroke="#8a5a34" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <rect x="40" y="38" width="26" height="20" rx="3" fill="#fffaf0" ${L(2.2)} transform="rotate(-10 53 48)"/><circle cx="48" cy="46" r="1.8" fill="${I}"/><circle cx="58" cy="45" r="1.8" fill="${I}"/><path d="M47 54 Q49 50 52 53 Q55 50 58 52" stroke="${I}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M62 40 q2 4 0 6" stroke="#7fc8f0" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${g(54,14,26,16,8,"#e0505a","#f2c45a")}${g(58,-2,20,15,16,"#7fb06a","#fffaf0")}${g(64,-16,16,13,26,"#9ec3ef","#e0505a")}${g(72,-27,11,10,36,"#c9a8ec","#f2c45a")}`}
  // nuit 18 : le nain dans la cheminée (les bottes dépassent des flammes), la boule et la boule de sapin aplaties, le balai cassé
  else if(id==="l-feu")s+=`<g ${L()}><path d="M14 96 V40 Q60 10 106 40 V96 H88 V58 Q60 42 32 58 V96Z" fill="#b8a8a0"/></g><path d="M14 52 H32 M14 70 H32 M14 86 H32 M88 52 H106 M88 70 H106 M88 86 H106 M40 34 l-4 -12 M60 28 V16 M80 34 l4 -12" stroke="#8a7a74" stroke-width="1.6"/><rect x="32" y="58" width="56" height="38" fill="#3d2a35"/>
    <circle cx="60" cy="84" r="26" fill="#ffb84a" opacity=".35"/>
    <path d="M38 96 Q36 76 46 66 Q46 78 52 80 Q50 66 58 62 Q58 74 64 76 Q66 64 72 62 Q72 72 78 66 Q84 76 82 96Z" fill="#ff9a3a" ${L(2)}/><g ${L(2)}><rect x="51" y="50" width="7" height="30" fill="#3d3550"/><rect x="62" y="50" width="7" height="30" fill="#3d3550"/><path d="M45 52 Q45 43 52 43 H58 V52Z M62 52 V43 H68 Q75 43 75 52Z" fill="#5b3a2a"/></g><path d="M44 96 Q44 84 50 78 Q52 86 56 84 Q58 76 62 74 Q66 84 70 80 Q76 86 76 96Z" fill="#ffe08a" ${L(1.6)}/>
    <g transform="translate(88 14) rotate(30)"><path d="M-10 10 Q-6 -10 12 -14 Q8 -4 12 10Z" fill="#4f9a5a" ${L(2)}/><circle cx="12" cy="-14" r="4" fill="#f2c45a" ${L(1.6)}/></g><path d="M78 18 q4 -4 8 -2 M30 22 q-4 -4 -8 -1" stroke="${I}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  else if(id==="l-ecrase")s+=`<g transform="translate(0 -26)"><path d="M8 96 Q10 84 30 84 Q40 78 52 84 Q60 80 62 90 Q64 96 8 96Z" fill="#f8fbff" ${L(2.4)}/><circle cx="16" cy="80" r="3" fill="#f8fbff" ${L(1.6)}/><circle cx="58" cy="78" r="2.4" fill="#f8fbff" ${L(1.4)}/><path d="M30 88 L46 84 L32 93Z" fill="#f0903a" ${L(1.6)}/>
    <g ${L(2)}><path d="M70 96 L74 84 L82 90 L86 80 L92 92 L98 84 L104 96Z" fill="#c8484e"/><path d="M76 74 l6 -4 4 6 -6 3Z M100 72 l5 2 -2 6 -5 -3Z M90 66 l3 5 -5 1Z" fill="#c8484e"/><rect x="84" y="88" width="12" height="7" rx="1.5" fill="#e0b040" transform="rotate(-20 90 92)"/></g>
    <path d="M78 88 q2 3 0 5 M96 86 q2 3 0 5" stroke="#1d1820" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M10 66 l6 6 M20 62 l2 8 M56 62 l-3 8 M66 66 l-6 6 M84 58 v-8 M100 60 l4 -6" stroke="${I}" stroke-width="1.8" stroke-linecap="round"/></g>`;
  else if(id==="l-balaicasse")s+=`<g ${L()}><path d="M30 70 H50 L58 96 H22Z" fill="#e8c86a" transform="rotate(-10 40 84)"/><path d="M37 70 V52 L41 48 L43 54 V70Z" fill="#c08a58" transform="rotate(-10 40 84)"/>
    <path d="M60 86 L98 50 L102 54 L66 90Z" fill="#c08a58"/><path d="M98 50 l4 -3 1 5 3 0 -2 3" fill="#c08a58"/></g>
    <path d="M94 46 Q88 34 80 32 M86 39 Q84 32 79 30 M100 44 Q108 34 116 34 M106 38 Q110 30 116 28" stroke="#8a5a34" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="70" y="58" width="22" height="17" rx="2" fill="#fffaf0" ${L(2)} transform="rotate(-40 81 66)"/><path d="M76 66 l3 3 m0 -3 l-3 3 M84 61 l3 3 m0 -3 l-3 3" stroke="${I}" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M44 46 l-4 -8 M52 50 l6 -6 M60 80 l-6 -4 M64 94 l4 -2" stroke="${I}" stroke-width="1.8" stroke-linecap="round"/>`;
  else if(id==="l-boule")s+=`<g ${L()}><circle cx="60" cy="70" r="27" fill="#f8fbff"/></g><path d="M58 64 L80 69 L58 73Z" fill="#f0903a" ${L(2)}/><path d="M64 66.5 l2 3 M70 68 l1.4 2.4" stroke="#c0602a" stroke-width="1.2" stroke-linecap="round"/><path d="M42 58 q8 -12 22 -14" stroke="#dbe5f6" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M48 86 q12 6 26 0" stroke="#dbe5f6" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  else if(id==="l-ramure")s+=`<path d="M60 22 Q50 8 40 6 M47 11 Q44 3 38 0 M60 22 Q70 8 80 6 M73 11 Q76 3 82 0" stroke="#8a5a34" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <g ${L()}><path d="M57 20 H63 V72 H57Z" fill="#c08a58"/><path d="M50 70 H70 L78 96 H42Z" fill="#e8c86a"/></g><path d="M50 78 L46 96 M56 78 L54 96 M64 78 L66 96 M70 78 L74 96" stroke="#b8923a" stroke-width="1.8"/><path d="M49 72 H71" stroke="#c0453f" stroke-width="3"/>
    <rect x="46" y="30" width="28" height="22" rx="3" fill="#fffaf2" ${L(2.2)} transform="rotate(-4 60 41)"/><circle cx="54" cy="39" r="1.8" fill="${I}"/><circle cx="66" cy="38" r="1.8" fill="${I}"/><path d="M53 47 Q60 42 67 46" stroke="${I}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  else if(id==="l-paillette")s+=`<path d="M60 22 V30" ${L(2.4)}/><path d="M54 14 a6 6 0 0 1 12 0" fill="none" ${L(2.4)}/><g ${L()}><circle cx="60" cy="66" r="30" fill="#c8484e"/><rect x="51" y="30" width="18" height="10" rx="2" fill="#e0b040"/></g>
    <circle cx="50" cy="60" r="2.6" fill="#1d1820"/><circle cx="70" cy="59" r="2.6" fill="#1d1820"/><path d="M47 70 Q52 80 60 77 Q69 80 73 68" stroke="#1d1820" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M44 54 l3 -3 M76 53 l-3 -3" stroke="#1d1820" stroke-width="2" stroke-linecap="round"/>`;
  else if(id==="l-sac"){
    // le sac de lettres tombé par la cheminée : il tombe, rebondit, et des lettres s'envolent quelques secondes (CSS .nm-sac, .nm-env)
    let env="";const R=rng(31);
    for(let i=0;i<12;i++)env+=`<g class="nm-env" style="--dx:${Math.round(R()*130-65)}px;--dy:${Math.round(-60-R()*70)}px;--r:${Math.round(R()*160-80)}deg;animation-delay:${(.5+i*.16).toFixed(2)}s"><g transform="translate(54 48)"><rect width="13" height="9" rx="1" fill="#fffaf0" ${L(1.4)}/><path d="M0 0 L6.5 5 L13 0" fill="none" ${L(1.2)}/><circle cx="6.5" cy="5" r="1.6" fill="#e0505a"/></g></g>`;
    s=`<ellipse class="nm-sacsh" cx="60" cy="97" rx="30" ry="6" fill="#5b4250" opacity=".14"/><g class="nm-sac"><g ${L()}><path d="M36 94 Q30 70 44 56 L48 50 H72 L76 56 Q90 70 84 94Z" fill="#c09060"/><path d="M46 52 Q60 58 74 52" fill="none" stroke-width="2.4"/></g><path d="M44 60 Q60 66 76 60" stroke="#8a5a34" stroke-width="3" fill="none"/><path d="M44 60 Q60 66 76 60" stroke="#e0505a" stroke-width="1.6" fill="none"/><path d="M42 74 l6 2 M70 82 l7 -1 M50 88 l5 -2" stroke="#9a6e44" stroke-width="1.4" stroke-linecap="round"/><g transform="translate(52 40) rotate(-12)"><rect width="12" height="9" rx="1" fill="#fffaf0" ${L(1.3)}/><path d="M0 0 L6 5 L12 0" fill="none" ${L(1.1)}/></g><g transform="translate(60 38) rotate(14)"><rect width="12" height="9" rx="1" fill="#fff2d8" ${L(1.3)}/><path d="M0 0 L6 5 L12 0" fill="none" ${L(1.1)}/></g></g>${env}`}
  return `<svg viewBox="0 -16 120 116" overflow="visible" aria-hidden="true">${s}</svg>`}
// une scène est prête quand sa nuit est réussie et que sa date est arrivée
// plus d'attente de la date (02/12/2026, Joffray : « je veux que les histoires s'enchaînent », les jours exacts, c'est à la
// Clairière) : la scène se joue dès la nuit réussie ; d ne sert plus qu'à l'ordre du récit
const noelReady=n=>{const sc=NOEL_SCENES[n];return !!sc&&!S.noelRead[n]&&(sc.back?!!S.noelRead[24]&&xmasDay()>=25:(S.noelStars[n]||0)>0)};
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
// refait le 04/12/2026 (Joffray : « pas beau ») : quatre étages festonnés en dégradé, neige sur les bords, guirlande dorée,
// lumières qui scintillent, boules, grande étoile, et des cadeaux au pied
function nmBigTree(cx,by,lit){const I=INK,L=["#ffe08a","#ff8fa6","#9fdcff","#b8f0a0"],f=v=>v.toFixed(1);
  const T=[[-40,10,42],[-60,-16,32],[-77,-40,23],[-91,-62,14]];let tiers="",snow="",gar="",lights="",balls="";
  T.forEach(([yT,yB,w],j)=>{const n=Math.max(3,Math.round(w/7)),bw=2*w/n;let d=`M0 ${yT} Q${f(w*.35)} ${f(yT+(yB-yT)*.45)} ${w} ${yB}`;
    let sn=`M${w-1} ${yB-1.2}`;for(let i=0;i<n;i++){const x1=w-bw*(i+1);d+=` Q${f(x1+bw/2)} ${f(yB+5)} ${f(x1)} ${yB}`;sn+=` Q${f(x1+bw/2)} ${f(yB+3.4)} ${f(i===n-1?x1+1:x1)} ${f(yB-1.2)}`}
    snow+=`<path d="${sn}" fill="none" stroke="#f4f8ff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    d+=` Q${f(-w*.35)} ${f(yT+(yB-yT)*.45)} 0 ${yT}Z`;
    tiers+=`<path d="${d}" fill="url(#nc-tree)" stroke="${I}" stroke-width="1.3" stroke-linejoin="round"/><path d="M0 ${yT} Q${f(w*.3)} ${f(yT+(yB-yT)*.5)} ${f(w*.92)} ${yB} L${f(w*.2)} ${yB+2}Z" fill="#1d4a35" opacity=".28"/>`;
    if(j<3){const y1=yT+(yB-yT)*.42,x1=w*.56,y2=yT+(yB-yT)*.72,x2=w*.8,c=`M${f(-x1)} ${f(y1)} Q0 ${f(y2+6)} ${f(x2)} ${f(y2)}`;
      gar+=`<path d="${c}" fill="none" stroke="#f2c45a" stroke-width="1.6" stroke-linecap="round"/><path d="${c}" fill="none" stroke="#fff3b8" stroke-width=".5" stroke-dasharray="1 2.5"/>`;
      for(let t=.12;t<.95;t+=.19){const u=1-t,x=u*u*-x1+2*u*t*0+t*t*x2,y=u*u*y1+2*u*t*(y2+6)+t*t*y2,k=(j*5+Math.round(t*10))%4;
        lights+=`<circle cx="${f(x)}" cy="${f(y+1.6)}" r="1.9" fill="${L[k]}" stroke="${I}" stroke-width=".5"><animate attributeName="opacity" values="1;.35;1" dur="${1.3+k*.3}s" begin="-${f(t*2+j)}s" repeatCount="indefinite"/></circle>`}}});
  [[-20,-2,"#e0505a"],[16,-6,"#5b8fe0"],[-6,-26,"#f2c45a"],[12,-40,"#e0505a"],[-12,-49,"#5b8fe0"],[22,4,"#f2c45a"],[-2,-62,"#e0505a"]].forEach(([x,y,c])=>{
    balls+=`<g><path d="M${x} ${y-4} v-2" stroke="${I}" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="3.3" fill="${c}" stroke="${I}" stroke-width=".9"/><circle cx="${x-1.1}" cy="${y-1.1}" r="1" fill="#fff" opacity=".8"/></g>`});
  // les cadeaux au pied : x, largeur, hauteur, papier, ruban
  const G=[[-46,15,12,"#e0505a","#ffe08a"],[-31,12,16,"#5b8fe0","#fff"],[-17,13,9,"#f2c45a","#e0505a"],[16,14,11,"#7ac08a","#e0505a"],[30,12,15,"#ff9aae","#fff"],[42,11,8,"#9b86d8","#ffe08a"]];
  const gifts=G.map(([x,w,h,c,r])=>{const y=18-h;return `<g stroke="${I}" stroke-width="1" stroke-linejoin="round"><rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" rx="1.2" fill="${c}"/><rect x="${x-w/2-1}" y="${y}" width="${w+2}" height="3" rx="1" fill="${c}"/><path d="M${x} ${y} V18" stroke="${r}" stroke-width="2.2"/><path d="M${x} ${y} V18 M${x-w/2} ${y+1.5} H${x+w/2}" stroke="none"/><rect x="${x-w/2-1}" y="${y+.6}" width="${w+2}" height="1.6" fill="${r}" stroke="none"/><path d="M${x} ${y} q-4 -4 -5 -1 q1 3 5 1 q4 -4 5 -1 q-1 3 -5 1z" fill="${r}" stroke-width=".8"/></g>`}).join("");
  const star=`<path d="M0 -104 l3.4 7 7.7 1.1 -5.6 5.4 1.3 7.6 -6.8 -3.6 -6.8 3.6 1.3 -7.6 -5.6 -5.4 7.7 -1.1z" fill="${lit?"#ffe680":"#e4dcc4"}" stroke="${I}" stroke-width="1.1" stroke-linejoin="round"/>`;
  return `<g transform="translate(${cx} ${by}) scale(2.2)"><defs><linearGradient id="nc-tree" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f9a68"/><stop offset=".55" stop-color="#357a52"/><stop offset="1" stop-color="#245a3e"/></linearGradient></defs>
    <ellipse cx="0" cy="18" rx="56" ry="6" fill="#dfe6f6"/>${lit?`<circle cy="-92" r="26" fill="url(#nc-glow)"><animate attributeName="r" values="22;28;22" dur="2.4s" repeatCount="indefinite"/></circle>`:""}
    <rect x="-5" y="8" width="10" height="10" fill="#7a4a2e" stroke="${I}" stroke-width="1.2"/>${tiers}${snow}${gar}${lights}${balls}${star}${gifts}</g>`}
// la carte elle-même (nmSVG) est dans noelcarte.js, chargé juste après
function renderNoelMap(){
  const m=$("nmap"),cur=noelCur(),tot=Object.values(S.noelStars).reduce((a,b)=>a+b,0),H=NM_H;
  let h=nmSVG();
  NOEL_NIGHTS.forEach((N,i)=>{const n=i+1,p=nmPt(n),op=noelNightOpen(n),st=S.noelStars[n]||0;
    const cls=!op?"lock":st===3?"gold":st?"done":n===cur?"cur":"";
    h+=`<button class="node ${cls}${n===NOEL_NIGHTS.length?" nbig":""}" style="left:${(p.x/NM_W*100).toFixed(2)}%;top:${(p.y/H*100).toFixed(3)}%" data-noelnight="${n}" type="button" aria-label="${NOEL_NAMES[i]}, ${st} étoile${st>1?"s":""}${op?"":", verrouillée"}"><b>${n}</b>${NOEL_SCENES[n]&&!S.noelRead[n]&&op?`<span class="nb nscene">!</span>`:""}<span class="nst">${[0,1,2].map(k=>`<i${k<st?' class="on"':""}>★</i>`).join("")}</span>${noelDateLock(n)?`<span class="ndate">24 déc.</span>`:""}</button>`});
  const pc=noelNightOpen(cur)?nmPt(cur):noelDateLock(cur)?nmPt(cur-1):{x:200,y:H-130};
  h+=`<div class="mfox" style="left:${(pc.x/NM_W*100).toFixed(2)}%;top:${(pc.y/H*100).toFixed(3)}%">${foxSVG({...FOX.roussette,acc:styleOf("acc").id||undefined},{pose:"happy"})}</div>`;
  // ceux qui sont au chalet à ce moment de l'histoire ; Guimauve ouvre le carnet, les autres bavardent (nmChat)
  h+=nmPresent().map(id=>{const D=NM_DECOY[id];return `<button class="nmguim${D?" nmdecoy":""}" style="left:${(NM_SPOT[id]/NM_W*100).toFixed(2)}%;top:${((H-10)/H*100).toFixed(3)}%" data-nmf="${id}"${id==="guimauve"?' data-act="noelcarnet"':""} type="button" aria-label="${D?D.name:FOX[id].name}">${D?nmDecoy(id):foxSVG(FOX[id],{pose:"happy"})}</button>`}).join("");
  const w=m.querySelector(".mwrap");w.style.aspectRatio=`${NM_W}/${H}`;w.innerHTML=h;
  m.querySelector(".nm-st").textContent=`★ ${tot}`;m.querySelector(".nm-su").textContent=sucresN();m.querySelector(".nm-shop").classList.toggle("hasdot",nupCan());
  m.querySelector(".mtt span").textContent=`${Object.values(S.noelStars).filter(x=>x).length} / ${NOEL_NIGHTS.length} nuits · jusqu'au 6 janvier`;
}
function openNoelMap(){
  if(!xmasDay()){inNoel=false;openWorlds();return}
  inNoel=true;closeSheet();closeMap();closeWorlds();
  let m=$("nmap");
  if(!m){m=document.createElement("div");m.className="map nmap";m.id="nmap";
    m.innerHTML=`<div class="mtop"><button class="home" data-act="worlds" type="button" aria-label="Retour aux mondes"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M13 4l-6 6 6 6" fill="none" stroke="#5b4250" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="mtt"><b>Noël</b><span></span></div><span class="pill mst nm-st"></span><div class="coin" title="Sucres d'orge">${sucreSVG}<span class="nm-su">0</span></div><button class="snd" data-sound type="button"></button></div>
      <div class="mscroll"><div class="mwrap"></div></div>
      <div class="mbar"><button class="btn ghost" data-act="noelcarnet" type="button">Carnet de Noël</button><button class="btn ghost nm-shop" data-act="noelshop" type="button">Atelier</button><button class="btn ghost" data-act="quests" type="button">Quêtes</button></div>`;
    document.body.insertBefore(m,$("sheet"));
    m.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.noelnight){bip("tap");noelNightSheet(+b.dataset.noelnight)}else if(b.dataset.act)onAct(b.dataset.act);else if(b.dataset.nmf){bip("pop");nmChat(b.dataset.nmf)}});
    if(MUSIC.paint)MUSIC.paint()}
  m.hidden=false;document.body.style.overflow="hidden";MUSIC.want("xm5");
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
  <div class="col">${S.noelHello?`<button class="btn ghost wide" data-nsc="0" type="button">L'arrivée au chalet</button>`:""}${seen.map(n=>`<button class="btn ghost wide" data-nsc="${n}" type="button">${NOEL_SCENES[n].back?"Le retour":`Après la nuit ${n} · ${NOEL_NAMES[n-1]}`}</button>`).join("")}${seen.length?"":`<p class="sub">Réussis des nuits pour connaître la suite.</p>`}</div>
  <p class="sub" style="margin:10px 0 6px"><b>Les invités de Noël</b></p><div class="fgrid" style="grid-template-columns:repeat(3,1fr);max-width:380px;margin:0 auto 12px">${NOELF.map(f=>noelMet(f.id)?`<div class="fc hwc">${foxSVG(f,{pose:"happy"})}${f.name}</div>`:`<div class="fc hwc">${foxSVG(f,{pose:"sit",sil:true})}???</div>`).join("")}</div>
  <div class="col"><button class="btn ghost wide" data-act="noelintro" type="button">Revoir l'animation</button><button class="btn wide" data-act="noelmap" type="button">Retour à la carte</button></div>`)}
$("sheet").addEventListener("click",e=>{const b=e.target.closest("[data-nsc]");if(!b)return;const n=+b.dataset.nsc;itTalk(n?NOEL_SCENES[n].l():NOEL_HELLO(),noelCarnet)});

/* ---------- les petites conversations devant le chalet (01/12/2026, Joffray : « une micro interaction de temps en temps entre les
   différents personnages ») : ceux qui sont au chalet à ce moment de l'histoire (nmPresent), et les leurres qui remplacent les absents,
   se tiennent devant la porte ; de temps en temps, deux d'entre eux échangent une ou deux phrases (NM_CHAT) ; toucher l'un d'eux en
   lance une. Barbe-Neige parle aux leurres sans rien remarquer ; un leurre ne répond que « … ». ---------- */
function nmPresent(){const R=S.noelRead;
  if(R[25])return ["guimauve","grelot","bouleneige","paillette","ramure","barbeneige"];
  const l=["guimauve"];
  l.push(R[1]?"l-grelot":"grelot",R[3]?"l-boule":"bouleneige",R[14]?"l-paillette":"paillette",R[8]?"l-ramure":"ramure");
  if(!R[24])l.push("barbeneige");return l}
// place de chacun devant le chalet (x sur la carte), Guimauve toujours à gauche ; un leurre prend la place de celui qu'il remplace
const NM_SPOT={guimauve:40,barbeneige:360,ramure:300,grelot:100,bouleneige:150,paillette:250,"l-grelot":100,"l-boule":150,"l-ramure":300,"l-paillette":250};
const NM_CHAT=[
  [["grelot","Chef, la liste ! Elle traîne dans la neige !"],["barbeneige","Elle prend l'air, Grelot. Une liste, ça respire."]],
  [["bouleneige","Chef, je peux rouler une boule plus grosse que le chalet ?"],["barbeneige","Après la tournée ! … Ou pendant. On verra."]],
  [["paillette","Tu as encore glissé, Ramure ?"],["ramure","Un tout petit peu."]],
  [["barbeneige","Grelot, passe-moi le ruban."],["l-grelot","…"],["barbeneige","Merci, mon petit !"]],
  [["barbeneige","Boule-de-Neige, tu as encore grossi ?"],["l-boule","…"],["guimauve","C'est l'entraînement, chef."]],
  [["barbeneige","Ramure, tiens-toi droit !"],["l-ramure","…"],["guimauve","Il a mal au dos, chef."]],
  [["barbeneige","Paillette, tu ne dis plus rien ?"],["l-paillette","…"],["barbeneige","Elle boude. Comme le balai."]],
  [["barbeneige","Où sont mes lunettes ?"],["guimauve","Sur votre tête, chef."]],
  [["ramure","J'ai vraiment l'air d'un balai ?"],["paillette","Un peu."]],
  [["barbeneige","Guimauve, mes lunettes ?"],["guimauve","Sur Ramure, chef."]]];
// quand personne n'a de quoi répondre
// Guimauve dit ce qui va avec le moment de l'histoire (il ne « voit rien » que jusqu'à la nuit 20, elle attend seule après la 24)
const NM_SOLO={guimauve:()=>{const R=S.noelRead,d=xmasDay(),l=["Je garde une tasse au chaud pour chacun."];
    if(d<24)l.push(`Plus que ${25-d} nuits avant Noël !`);if(!R[20])l.push("Il n'a toujours rien vu…");
    if(R[24]&&!R[25])l.push("Bon. On est entre nous, les balais.","Le feu est allumé. Ils vont rentrer.");if(R[25])l.push("Tout le monde est rentré !");return l},
  barbeneige:["4 811… 4 812 ! … Non, 13. Zut.","Où sont mes lunettes ?","Tout est calculé !","OH OH OH !"],grelot:["Gling-gling !"],ramure:["Doucement, la glace…"],
  bouleneige:["Je fonds jamais, promis."],paillette:["Je brille, je brille !"],"l-grelot":["…"],"l-boule":["…"],"l-ramure":["…"],"l-paillette":["…"]};
let nmChatOn=false;
function nmSay(id,txt,ms){const el=document.querySelector(`#nmap [data-nmf="${id}"]`);if(!el)return;const old=el.querySelector(".nmb");if(old)old.remove();
  const b=document.createElement("span");b.className="nmb"+(NM_SPOT[id]<90?" l":NM_SPOT[id]>310?" r":"");b.textContent=typeof txt==="function"?txt():txt;el.appendChild(b);
  setTimeout(()=>b.remove(),ms)}
function nmChat(who){
  const m=$("nmap");if(!m||m.hidden||nmChatOn||!$("sheet").hidden||document.querySelector(".vn")||$("noelintro"))return;
  const P=nmPresent(),ok=NM_CHAT.filter(c=>c.every(([id])=>P.includes(id))&&(!who||c.some(([id])=>id===who)));
  let lines;
  if(ok.length)lines=ok[Math.floor(Math.random()*ok.length)];
  else{const id=who||P[Math.floor(Math.random()*P.length)],S0=NM_SOLO[id],L=(typeof S0==="function"?S0():S0)||[];if(!L.length)return;lines=[[id,L[Math.floor(Math.random()*L.length)]]]}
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

// pour tester une scène de Noël tout de suite : cafe.html?noelscene=18 (rejoue la scène, n'écrit rien)
{const n=+new URLSearchParams(location.search).get("noelscene");if(n&&NOEL_SCENES[n])setTimeout(()=>itTalk(NOEL_SCENES[n].l()),900)}
