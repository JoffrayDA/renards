# Café Frimousse — contexte du projet

Deux jeux kawaii avec des renards, publiés sur GitHub Pages (`https://joffrayda.github.io/renards/`), installables sur téléphone (PWA, app Play Store en préparation). Le propriétaire, **Joffray**, joue lui-même et donne des retours. Il écrit en français et veut des **réponses concises**.

Nom : **Café Frimousse** (anciennement « Renards », puis « Kitsune Café », renommé pour éviter un conflit avec la marque Maison Kitsuné). Les clés internes, le projet Firebase `kitsune-cafe` et la clé `kitsune-bourse` gardent l'ancien nom : ne pas les renommer.

## Stack

- HTML, CSS et JavaScript purs. **Aucune dépendance, aucun build.** Seules les polices viennent de Google Fonts (Mochiy Pop One pour les titres, Zen Maru Gothic pour le texte).
- Scripts classiques (pas de modules) qui partagent la portée globale et se chargent dans l'ordre des balises `<script>`. Une fonction appelée au chargement doit être définie dans un fichier précédent (ou le même).
- Dessins en SVG générés en JS. Musique et bruitages en synthèse Web Audio (`js/music.js`), aucun fichier audio.
- Sauvegardes en `localStorage`. Firebase (Firestore par l'API REST, connexion anonyme, sans SDK) pour les notifications, la sauvegarde en ligne et le classement.
- Outils en Python (`tools/*.py`) et Node (`tools/push-send.mjs`, envoyé par GitHub Actions).

## Structure

- `index.html` : accueil et coquille de l'app (écran de démarrage, le toucher entre et autorise le son). Les jeux s'ouvrent dans un cadre (`#game`, `openGame`/`closeGame`, `location.replace`) pour que la musique continue. Aussi : Mes chiffres (`showStats`), calendrier de l'Avent, sauvegarde en ligne, silhouette du prochain renard de la Clairière.
- `cafe.html` : **le Café**, jeu de gestion, le jeu principal. Style dans `css/cafe.css`, code dans `js/cafe/` (ordre : foxes, data, state, draw, game, render, end, menus, map, main, puis les mondes et événements).
- `clairiere.html` : **la Clairière**, le refuge de Roussette (le joueur), le moment calme. Style dans `css/clairiere.css`, code dans `js/clairiere/`, chargé après `js/cafe/foxes.js` et `js/foxart.js`.
- Fichiers partagés dans `js/` : `foxart.js` (dessin des renards `foxArt`), `bourse.js` (monnaie commune, cadeaux `deliverGifts`), `music.js`, `avent.js`, `moi.js` (look du joueur), `skins.js`, `tonrenard.js` (+ `css/tonrenard.css`), `tenues.js`, `push.js`, `cloud.js`.
- `manifest.webmanifest`, `sw.js`, `icons/`, `img/` : PWA.
- `tools/` : bots (`balance-bot.py`, `glands-sim.py`, `check-comments.py`), envoi des notifications, et des planches HTML pour essayer des dessins ou musiques (voir `docs/partage.md`).
- `docs/` : fiches détaillées (index plus bas).
- Hors dépôt : `../renards-android` (app TWA, clés de signature), `../JoffrayDA.github.io` (`assetlinks.json`).

## Règles importantes

- **Sauvegardes** : `cafe-renards-v1` (Café, `S`, version dans `S.ver`), `clairiere-renards-v2` (Clairière, `R` ; ne jamais toucher `clairiere-renards-v1`), `kitsune-bourse` (pièces partagées, clochettes, look, skins, calendrier), `renards-stats`. Si tu changes leur forme, **écris une migration**, ne casse jamais une partie existante. Une donnée retirée se rembourse une fois.
- **Service worker** : réseau d'abord, cache hors ligne. **À chaque modification publiée, incrémente `CACHE` dans `sw.js`** (`renards-vN` → `renards-vN+1`). Tout nouveau fichier JS ou CSS va dans la liste `FILES` de `sw.js`.
- **Ne jamais changer** l'identifiant du manifeste (`/renards/app`), l'adresse du jeu (les sauvegardes sont liées à l'origine), ni l'identifiant Android `io.github.joffrayda.cafefrimousse`.
- **Commentaires** : jamais de commentaire `//` en fin de ligne inséré par `sed` ou script, il avale le code qui suit. Le mettre sur sa propre ligne.
- **Noms globaux** : tout est global, vérifier avant de nommer. Déjà pris : `drag`, `bells` (dessin de la carte). Classes CSS globales à nom unique (`.flash` et `.tw` ont déjà cassé des jeux).
- **Performance** : pas de filtre SVG `#wobble` sous une animation (coupé sur iOS par `LITE`, et sur les clients au téléphone). Dans un jeu, ne jamais refaire un `innerHTML` à chaque image, déplacer avec `transform`.
- **Touchers** : au Café, les touchers en jeu agissent à l'appui (`pointerdown`). Le son ne démarre qu'après un vrai toucher.
- **Équilibrage du Café** : chaque journée est la même à chaque essai (graine `SEED` par jour). Après tout changement de prix, patience, pourboire, recettes ou rythme : relancer le bot et recopier les tables (voir `docs/cafe-equilibrage.md`).
- **Textes** : écrire `${ME()}` plutôt que « Roussette » quand on s'adresse au joueur, et rester neutre en genre. Peu de texte dans l'interface.
- **Contenu original** : pas d'emoji dans l'interface, aucun personnage ni élément repris d'un jeu existant. Musiques originales ou du domaine public.
- **Nouveau contenu** : nouveau quartier = un fichier qui remplit `WORLDS[id]` + une entrée dans `MONDES` + une ligne dans le carnet (`groups`, `WHERE`). Nouveau morceau de service = un cousin dans `OLD` de `music.js`. Nouvelle histoire de la Clairière = ses actions de scène (`actGo`, `actGive`…). Nouvelle nouveauté de la Clairière = une entrée de `PP_TIPS`.
- Découper les gros fichiers en modules (`js/`, `css/`) est bienvenu si ça aide.

## Direction artistique

- Kawaii et « dessiné à la main » : contours épais `#5b4250` (variable `INK`), aplats pastel, filtre SVG `#wobble`. Très mignon, soigné, avec de l'ambiance (lumière, météo, détails) : une version trop simple a été jugée « pour enfant de 2 ans ».
- Renards chibi façon Neko Atsume : corps en brioche, yeux en points brillants, museau crème, bouche « ω », joues roses. Un seul fichier : `foxArt(fox, {pose, sil, expr, portrait, …})` dans `js/foxart.js`. Poses : `sit`, `happy`, `sleep`, `lie`, `eat`, `groom`, `up`, `walk`, `belly`, `play` ; expressions `open`, `joy`, `sad`, `surprise`, `shy`, `angry`, `ko`.
- Les 30 renards de `FOXES` (couleurs `c`, accessoire `acc`, rareté `rar` : commun, discret, rare, legend) sont communs aux deux jeux. Les renards des quartiers, des événements et les inconnus sont dans `FOX` mais pas dans `FOXES`.
- Clairière en vue de dessus (demande explicite de Joffray). Les pièces du Café portent une pattoune (`coinSVG`). Silhouettes noires qui gardent la forme de l'accessoire.
- Pour un choix de dessin, Joffray aime comparer plusieurs versions sur une planche `tools/*.html` (A, B, C) avant d'appliquer.

## Les deux jeux en bref

- **Café** : carte de 40 journées en 4 saisons, puis trois quartiers de 30 journées (Petite Italie, Paris, Kyoto) et un Grand rush infini par quartier. Une journée : des clients commandent, on prépare (boissons, four, comptoirs à composer), on pose sur le plateau et on sert ; objectif noté de 1 à 3 étoiles. Boutique à niveaux, quêtes, compagnon, événements (Halloween, Noël). Clés : `cfgOf`, `newDay`, `spawn`, `update`, `complete`, `endDay`, `openMap`, `daySheet`. `S.day` = plus haute journée atteinte, `G.day` = journée en cours, `WORLD` / `WD()` = monde affiché. Détails : `docs/cafe.md`, `docs/quartiers.md`.
- **Clairière** : scène vivante en heure réelle (jour, nuit, pluie), renards qui vivent par petits sauts (`life.js`), une histoire à la fois avec des petits jeux d'action (`story.js`, `games.js`), gamelle qui attire des sauvages, glands, objets, déco, maison, terrain de jeu. Dessiner jusqu'à `H` (hauteur variable), pas 480. Détails : `docs/clairiere.md`, `docs/clairiere-v2.md`.

## Commandes

```sh
python tools/check-comments.py              # obligatoire avant de livrer
python tools/balance-bot.py                 # vérifie les cibles d'étoiles du Café
python tools/balance-bot.py --calibrer      # recalcule SEED et GOALS (à recopier dans le code)
python tools/balance-bot.py --economie      # pièces d'un bon joueur face au kit d'achats
python tools/balance-bot.py --etoiles       # seuils ★★★ (S3, IT_S3, PA_S3, KY_S3)
python tools/balance-bot.py --debut         # ★★★ des jours 1 à 10 (S3_DEBUT)
python tools/balance-bot.py --italie|--paris|--kyoto [--economie]
python tools/balance-bot.py --nuits|--noel|--rush
python tools/glands-sim.py                  # économie des glands de la Clairière
```

Serveur local : n'importe quel serveur statique à la racine (ex. `python -m http.server`).

Paramètres d'URL de test : Café `?halloween=1|0`, `?noel=12`, `?italie=1`, `?paris=1`, `?kyoto=1`, `?intro=1`, `?defile=1`, `?skins=tout`, `?lite=1` ; Clairière `?jeu=<clé de GAMES>`, `?voir=maison`, `?vite=1`, `?noel=12` (32 à 37 = 1er au 6 janvier, 0 = coupé), `?record=vite`, `?rejouer=balafre` ; accueil `?avent=12|0`.

## Vérifier avant de livrer

0. `python tools/check-comments.py` : aucun commentaire `//` ne doit avaler le code qui suit.
1. Ouvrir la page dans Chromium (Playwright) en largeur bureau (760 px) et téléphone (390 px, et 360 px pour l'écran de service) : aucune erreur dans la console, rien qui défile pendant le service. Tester aussi les chemins rares (gamelle pleine, simulation page fermée).
2. Pour le Café, relancer `python tools/balance-bot.py` après tout changement d'équilibrage.
3. Incrémenter `CACHE` dans `sw.js`, puis commit et push.

Si un script plante, `clairiere.html` affiche l'erreur en bas de l'écran (« Oups, un bug ») : demander une capture à Joffray.

## Façon de travailler avec Joffray

- Corriger et **tester avant de lui montrer**, plutôt qu'enchaîner des versions non vérifiées.
- Il veut un jeu addictif mais pas pénible : objectifs clairs, échec possible, choix qui comptent, progression visible, retour rapide. Rien qui ressemble à une corvée.
- Il veut que le jeu rapporte de l'argent : cosmétiques, clochettes, Play Store (penser RGPD et public mineur). Pas de pub contre des étoiles.
- Avant de proposer une idée, vérifier `docs/refuse.md`.

## Index des docs

- `docs/cafe.md` : Café en détail (carte, saisons, véranda, boucle d'une journée, compagnon, boutique, quêtes, écran de fin, leçon, intro, interface).
- `docs/cafe-equilibrage.md` : économie du Café, prix par monde, seuils d'étoiles, graines, cibles du bot.
- `docs/quartiers.md` : Petite Italie, Paris, Kyoto (registre `WORLDS`, recettes, histoires, sumos, journées spéciales, Grand rush, cartes, vitres).
- `docs/evenements.md` : Halloween, calendrier de l'Avent, Nuits et monde de Noël, Concours de la vallée.
- `docs/clairiere.md` : Clairière en détail (histoires, sauvages et inconnus, gamelle, glands, photo, objets, déco, maison, terrain, potager, Noël).
- `docs/clairiere-v2.md` : fiche de conception de la Clairière v2.
- `docs/partage.md` : bourse et clochettes, skins, Ton renard, tenues, musique et bruitages, notifications, sauvegarde en ligne, Firebase, Play Store, planches `tools/`, pièges techniques.
- `docs/economie.md` : fiche économie validée par Joffray (bourse, prix, calendrier de l'Avent, skins).
- `docs/classement.md` et `docs/firestore.rules` : règles Firestore à coller dans la console Firebase.
- `docs/refuse.md` : propositions refusées par Joffray.
