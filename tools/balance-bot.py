"""Bot d'équilibrage du Café des Renards.

Joue des journées complètes en accéléré (simulation directe, sans attendre en temps réel),
avec des décisions parfaites et un temps de réaction donné, puis affiche la recette obtenue
face à l'objectif du jour. Chaque journée est jouée plusieurs fois et on affiche la moyenne.

Le bot possède les recettes gagnées sur la carte avant ce jour, plus un kit d'améliorations
qu'un joueur régulier a normalement pu s'offrir à ce moment-là (voir KIT).

Prérequis : pip install playwright  puis  python -m playwright install chromium
Usage     : python tools/balance-bot.py [jours...]   (par défaut : une sélection de 1 à 40)
            python tools/balance-bot.py --calibrer       (propose la table GOALS de cafe.html)
            python tools/balance-bot.py --economie       (pièces d'un bon joueur face aux achats du kit)
            python tools/balance-bot.py --nuits          (propose la table NIGHTS des Nuits d'Halloween)
            python tools/balance-bot.py --noel           (propose la table NOEL_NIGHTS des 24 Nuits de Noël)
            python tools/balance-bot.py --italie         (propose la table IT_DAYS des 20 journées de la Petite Italie)
            python tools/balance-bot.py --paris          (propose la table PA_DAYS des 20 journées de Paris ; --paris --economie aussi)
            python tools/balance-bot.py --kyoto          (propose la table KY_DAYS des 20 journées de Kyoto ; --kyoto --economie aussi)
            python tools/balance-bot.py --rush           (Grand rush, niveau infini : combien de temps tiennent le bot parfait, l'expert et le bon joueur)
            python tools/balance-bot.py --etoiles        (propose les tables S3 de ★★★ : tout équipé, pour les quatre mondes)

Une journée tire ses commandes avec une graine propre au jour : le même jour se rejoue à l'identique,
donc une seule partie par vitesse suffit pour le calibrage.
"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8")
PAGE = (Path(__file__).resolve().parent.parent / "cafe.html").as_uri()
RUNS = 4

# Une journée jouée par le bot : renvoie [recette, objectif, servis, clients, fâchés].
BOT = """(args) => {
  const [day, own, react, seed, world] = args;
  WORLD = world || ""; if (WORLD) { WORLDS[WORLD].sv().own = own; WORLDS[WORLD].sv().stars = {}; } else S.own = own;
  S.coins = 0; S.guest = {}; S.stars = {}; window.toast = () => {};
  closeSheet(); newDay(day); if (seed != null) G.rng = WORLD ? dayRng(day, {...WORLDS[WORLD].days[day - 1], seed}) : rng(day * 7919 + seed + 1);
  G.sumoWait = 0;  // jour de sumos : pas de petite scène pour le bot
  const cfg = G.cfg; let t = 0, next = 0, res = null;
  const origEnd = endDay;
  endDay = () => { res = [G.earned, cfg.goal, G.served, cfg.c, G.lost, G.gain]; G = null; };
  const act = () => {
    const w = G.cust.filter(c => c.state === "wait").sort((a, b) => a.pat - b.pat);
    for (const c of w) if (c.order.some(o => !o.done && G.tray.includes(itemKey(o)))) { deliver(c, null); return; }
    { const o = G.ovens.findIndex(x => x.state === "ready"); if (o >= 0) { unload(o); return; } }
    const need = []; w.forEach(c => c.order.forEach(o => { if (!o.done) need.push(itemKey(o)); }));
    const onTray = {}; G.tray.forEach(k => onTray[k] = (onTray[k] || 0) + 1);
    for (const k of need) {
      if (onTray[k]) { onTray[k]--; continue; }
      // gelato de la Petite Italie : une boule par toucher, dans l'ordre ; un cornet mal parti est jeté
      // (à Kyoto, deux comptoirs : le plateau de sushis sur G.cone, la brochette de dango sur G.cone2)
      if (k.includes("~")) {
        const [b, g] = k.split("~"), d2 = b === "dango", cur = d2 ? G.cone2 : G.cone;
        if (g.startsWith(cur)) { if (cur.length < 2 || G.tray.length < trayCap()) { d2 ? scoop2(g[cur.length]) : scoop(g[cur.length], null); return; } continue; }
        if (!need.some(n => n.startsWith(b + "~") && n.split("~")[1].startsWith(cur))) { if (d2) G.cone2 = ""; else G.cone = ""; return; }
        continue;
      }
      const [r, op] = k.split("+");
      // option : si l'article de base est déjà sur le plateau, on la pose (sinon on prépare la base)
      if (op && onTray[r]) { onTray[r]--; applyOpt(op, null); return; }
      if (REC[r].kind === "drink") {
        const sl = G.st[r];
        if (sl.some(s => s.ready) && G.tray.length < trayCap()) { tapStation(r, null); return; }
        if (sl.some(s => !s.busy && !s.ready)) { tapStation(r, null); return; }
      } else {
        if (G.vit[r] > 0 && G.tray.length < trayCap()) { fromVit(r, null); return; }
        if (ovenFor(r).state === "idle") { bake(r); return; }
      }
    }
    if (G.tray.length >= trayCap()) { G.tray.shift(); return; }
    const low = Object.keys(G.vit).filter(k => ovenFor(k).state === "idle").sort((a, b) => G.vit[a] - G.vit[b])[0];
    if (low && G.vit[low] < 2) bake(low);
  };
  while (G && G.run && t < 600) { update(.05); t += .05; if (G && G.run && t >= next) { act(); next = t + react; } }
  endDay = origEnd; G = null;
  return res;
}"""

# Recettes de la carte (gagnées en réussissant ce jour-là) et achats en boutique à partir de quel jour.
RECIPES = {"the": 2, "cookie": 5, "choco": 7, "smoothie": 11, "gateau": 16, "lait": 4, "chantilly": 13}
# Équipement prévu pour chaque jour (achat, niveau, jour) : lu dans cafe.html (const KIT), voir plus bas.
KIT = []


def own_for(day):
    own = {k: 1 for k, d in RECIPES.items() if d < day}
    for k, n, d in KIT:
        if d <= day:
            own[k] = max(own.get(k, 0), n)
    return own


# Petite Italie : recettes du quartier (IT_DAY dans data.js) et équipement prévu (IT_KIT, lu dans italie.js)
IT_RECIPES = {"the": 2, "cookie": 4, "choco": 6, "smoothie": 9, "chantilly": 11, "gateau": 13}
IT_KIT = []


def own_it(day):
    own = {k: 1 for k, d in IT_RECIPES.items() if 0 < d < day}
    for k, n, d in IT_KIT:
        if d <= day:
            own[k] = max(own.get(k, 0), n)
    return own


# 01/12/2026 (Joffray : « la nuit 1 est beaucoup trop simple », « j'ai toutes les améliorations direct ») : départ au jour 5 ;
# depuis le 02/12/2026, l'équipement de l'atelier de Noël prévu à chaque nuit (NOEL_KIT, noelnuits.js)
NOEL_BASES = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 22, 24, 26, 28, 30, 32, 34, 37, 40]
CALIB = "--calibrer" in sys.argv
STARS = "--etoiles" in sys.argv
ECO = "--economie" in sys.argv
NUITS = "--nuits" in sys.argv
NOEL = "--noel" in sys.argv
PARIS = "--paris" in sys.argv
KYOTO = "--kyoto" in sys.argv
ITALIE = "--italie" in sys.argv or PARIS or KYOTO
WN = "kyoto" if KYOTO else "paris" if PARIS else "italie"   # le quartier calibré (--italie ou --paris : même règle, mêmes recettes et même kit)
PERFECT = 0.25   # réaction du bot « parfait » : ★★★ demande environ 94 % de son score
STAR3 = 1.8
GOOD, PASS = 0.8, 1.08   # le bon joueur doit toujours réussir (★), avec un peu de marge
SEEDS_TRIED = 16
days = list(range(1, 41)) if STARS or CALIB or ECO or NUITS or NOEL or ITALIE else [int(a) for a in sys.argv[1:] if a.isdigit()] or [1, 2, 3, 4, 6, 8, 10, 11, 13, 15, 17, 20, 21, 25, 30, 31, 35, 40]
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(PAGE)
    page.wait_for_timeout(500)
    KIT = [tuple(x) for x in page.evaluate("() => KIT")]
    IT_KIT = [tuple(x) for x in page.evaluate(f"() => WORLDS.{WN}.kit")]
    # les recettes du quartier (Kyoto a sa propre table, WORLDS.kyoto.recDays)
    IT_RECIPES = page.evaluate(f"() => WORLDS.{WN}.recDays || IT_DAY")
    if "--rush" in sys.argv:
        # Grand rush (infini.js) : tout équipé, menu complet ; on joue jusqu'au 3e client fâché (20 min au plus)
        rb = BOT.replace("closeSheet(); newDay(day); if (seed != null) G.rng = WORLD ? dayRng(day, {...WORLDS[WORLD].days[day - 1], seed}) : rng(day * 7919 + seed + 1);",
                         "WORLDS[WORLD].sv().stars[WORLDS[WORLD].days.length] = 1; closeSheet(); newRush();")
        rb = rb.replace("while (G && G.run && t < 600)", "while (G && G.run && !G.rushEnd && t < 1200)")
        rb = rb.replace("endDay = origEnd; G = null;", "const out = [Math.round(t), G ? G.earned : 0]; endDay = origEnd; G = null;").replace("return res;", "return out;")
        full = {u["id"]: u["n"] for u in page.evaluate("() => ALLUP.map(u => ({id: u.id, n: u.lv.length}))")}
        for wn in ["italie", "paris", "kyoto"]:
            rec = page.evaluate(f"() => WORLDS.{wn}.recDays || IT_DAY")
            own = {**{r: 1 for r in rec}, **full}
            for name, react in [("parfait", PERFECT), ("expert", .45), ("bon", GOOD)]:
                t, sc = page.evaluate(rb, [1, own, react, None, wn])
                print(f"{wn:<7} {name:<8} tient {t // 60}:{t % 60:02d}, score {sc} ({sc / max(t, 1):.2f} par seconde)", flush=True)
        browser.close(); sys.exit()
    if STARS:
        # ★★★ tout équipé (11/11/2026, Joffray : la copine faisait ★★★ au jour 6 de Kyoto sans rien acheter ; « le but c'est de
        # galérer aux premiers niveaux et revenir après ») : ★★★ demande 94 % du score du bot parfait avec TOUTES les améliorations
        # au niveau maximal, sur la graine du jour. Sans améliorations, même un jeu parfait n'y arrive pas.
        full = {u["id"]: u["n"] for u in page.evaluate("() => ALLUP.map(u => ({id: u.id, n: u.lv.length}))")}
        for wn, name in [("", "S3"), ("italie", "IT_S3"), ("paris", "PA_S3"), ("kyoto", "KY_S3")]:
            if wn:
                rec = page.evaluate(f"() => WORLDS.{wn}.recDays || IT_DAY")
                tab = page.evaluate(f"() => WORLDS.{wn}.days.map(x => [x.seed, x.goal])")
            else:
                rec = RECIPES
                tab = page.evaluate("() => SEED.map((k, i) => [k, GOALS[i]])")
            out = []
            for d, (k, goal) in enumerate(tab, 1):
                own = {**{r: 1 for r, x in rec.items() if 0 < x < d}, **full}
                perf = page.evaluate(BOT, [d, own, PERFECT, k, wn])[0]
                s3 = max(1.7, round(.94 * perf / goal, 2))
                out.append(s3)
                print(f"{wn or 'café'} jour {d:>2} : objectif {goal}, parfait tout équipé {perf} -> ★★★ x{s3}", file=sys.stderr, flush=True)
            print(f"const {name}=[" + ",".join(map(str, out)) + "];", flush=True)
        browser.close(); sys.exit()
    if ITALIE and ECO:
        # Petite Italie, --italie --economie : comme --economie, sur les 20 journées du quartier, avec l'équipement à racheter
        # (prix ×WPRICE du quartier arrondis à la dizaine, comme upPrice dans data.js) et le coffre au rythme du jour de référence
        cost = page.evaluate(f"() => Object.fromEntries(ALLUP.map(u => [u.id, u.lv.map((l, i) => Math.round(l.c * WPRICE.{WN} * (i ? LV2 : 1) / 10) * 10)]))")
        bases = page.evaluate(f"() => WORLDS.{WN}.days.map(x => x.base)")
        coins, low, total = 1500, 1500, 0   # ce qui reste en moyenne du premier café (--economie : environ 1 850 au jour 40)
        s3 = page.evaluate(f"() => WORLDS.{WN}.s3")
        for d in range(1, len(bases) + 1):
            e, g, *_, gain = page.evaluate(BOT, [d, own_it(d), GOOD, None, WN])
            c3 = s3[d - 1]; st = 3 if e >= g * c3 else 2 if e >= g * (1 + (c3 - 1) / 2) else 1 if e >= g else 0
            chest = 0   # plus de coffre depuis le 20/11/2026
            buy = [(k, n) for k, n, kd in IT_KIT if kd == d]
            spent = sum(cost[k][n - 1] for k, n in buy)
            total += spent
            coins += gain + chest + 22 + 30 - spent
            low = min(low, coins)
            print(f"jour {d:>2} : {'★' * st:<3} bénéfice {gain:>4}, coffre {chest:>3}, achats {spent:>5} -> solde {coins:>6}" + (" " + ", ".join(f"{k}{n}" for k, n in buy) if buy else ""))
        print(f"kit {total} pièces, solde le plus bas {low}, final {coins}")
        browser.close(); sys.exit()
    if ITALIE:
        # Petite Italie : même règle que --calibrer, sur les 20 journées du quartier (rythme d'un jour de référence,
        # recettes et équipement du quartier)
        bases = page.evaluate(f"() => WORLDS.{WN}.days.map(x => x.base)")
        hards = page.evaluate(f"() => WORLDS.{WN}.days.map(x => x.hard || 0)")
        tws = page.evaluate(f"() => WORLDS.{WN}.days.map(x => x.tw || '')")
        ids = list(range(1, len(bases) + 1))
        runs = [[(page.evaluate(BOT, [d, own_it(d), PERFECT, k, WN])[0], k) for k in range(SEEDS_TRIED)] for d in ids]
        med = [sorted(x for x, _ in r)[len(r) // 2] for r in runs]
        smooth = [sum(med[max(0, i - 2):i + 3]) / len(med[max(0, i - 2):i + 3]) for i in range(len(med))]
        for i in range(1, len(smooth)):
            smooth[i] = max(smooth[i], smooth[i - 1])
        out = []
        for d, r, t in zip(ids, runs, smooth):
            good = {k: page.evaluate(BOT, [d, own_it(d), GOOD, k, WN])[0] for _, k in r}
            goal = lambda x: round(min(x[0] / STAR3, good[x[1]] / PASS))
            e, k = min(r, key=lambda x: abs(goal(x) - t / STAR3) + .25 * abs(x[0] - t) / STAR3)
            hd, tw = hards[d - 1], tws[d - 1]
            out.append(f"{{base:{bases[d - 1]}," + (f"hard:{hd}," if hd else "") + (f'tw:"{tw}",' if tw else "") + f"seed:{k},goal:{goal((e, k))}}}")
            print(f"jour {d:>2} (rythme du jour {bases[d - 1]}) : médiane {med[d - 1]}, visé {t:.0f}, graine {k} -> parfait {e}, bon {good[k]}, objectif {goal((e, k))}", file=sys.stderr, flush=True)
        print(f"const {'KY' if KYOTO else 'PA' if PARIS else 'IT'}_DAYS=[" + ",".join(out) + "];")
        browser.close(); sys.exit()
    if CALIB:
        # Pour chaque jour, on joue plusieurs graines en « parfait ». On lisse la médiane des scores en une courbe
        # qui ne redescend jamais, puis on garde la graine la plus proche de cette courbe : les journées ne sont
        # ni chanceuses ni malchanceuses, et les objectifs montent régulièrement.
        runs = [[(page.evaluate(BOT, [d, own_for(d), PERFECT, k])[0], k) for k in range(SEEDS_TRIED)] for d in days]
        med = [sorted(x for x, _ in r)[len(r) // 2] for r in runs]
        smooth = [sum(med[max(0, i - 2):i + 3]) / len(med[max(0, i - 2):i + 3]) for i in range(len(med))]
        for i in range(1, len(smooth)):
            smooth[i] = max(smooth[i], smooth[i - 1])
        seeds, goals = [], []
        for d, r, t in zip(days, runs, smooth):
            # le bon joueur est joué sur chaque graine : on évite celles où il plafonne l'objectif (creux dans la courbe),
            # ce qui arrive quand un VIP pressé tombe mal pour lui
            good = {k: page.evaluate(BOT, [d, own_for(d), GOOD, k])[0] for _, k in r}
            goal = lambda x: round(min(x[0] / STAR3, good[x[1]] / PASS))
            # (pas de cliquet « l'objectif ne redescend pas » : avec la file d'attente, il choisissait des journées
            # chanceuses et les objectifs s'emballaient ; la courbe lissée suffit à les faire monter)
            # on vise l'objectif final (plafonné par le bon joueur) le plus proche de la courbe lissée : pas de creux
            e, k = min(r, key=lambda x: abs(goal(x) - t / STAR3) + .25 * abs(x[0] - t) / STAR3)
            g = good[k]
            seeds.append(k); goals.append(goal((e, k)))
            print(f"jour {d:>2} : médiane {med[d - 1]}, visé {t:.0f}, graine {k} -> parfait {e}, bon {g}, objectif {goals[-1]}", file=sys.stderr)
        print("const SEED=[" + ",".join(map(str, seeds)) + "];")
        print("const GOALS=[" + ",".join(map(str, goals)) + "];")
        browser.close(); sys.exit()
    if NOEL:
        NOEL_KIT = [tuple(x) for x in page.evaluate("() => NOEL_KIT")]
        NOEL_UP = page.evaluate("() => NOEL_UP")
        su = cost = 0
        # Nuits de Noël : 24 nuits sur le rythme de jours de référence de plus en plus loin (graines 60 à 79), même règle que --nuits
        out = []
        for n, base in enumerate(NOEL_BASES, 1):
            noel_own = {k: 1 for k, d in RECIPES.items() if d < base}  # les recettes, et l'équipement de l'atelier prévu à cette nuit (NOEL_KIT)
            for kk, lvl, nd in NOEL_KIT:
                if nd <= n:
                    noel_own[kk] = max(noel_own.get(kk, 0), lvl)
            ref = page.evaluate(BOT, [base, noel_own, PERFECT, None])[0]
            best = None
            for k in range(60, 80):
                e = page.evaluate(BOT, [base, noel_own, PERFECT, k])[0]
                g = page.evaluate(BOT, [base, noel_own, GOOD, k])[0]
                score = abs(e - ref) + 4 * max(0, e / STAR3 - g / PASS)
                if best is None or score < best[0]:
                    best = (score, k, e, g)
            _, k, e, g = best
            goal = round(min(e / STAR3, g / PASS))
            out.append(f"{{base:{base},seed:{k},goal:{goal}}}")
            # sucres d'orge du bon joueur au premier passage (2 par étoile, +5 à ★★★) face au prix des achats prévus (NOEL_UP),
            # et le bon joueur sans aucun achat : il doit galérer (02/12/2026, Joffray : « il faut qu'il y ait de la difficulté »)
            st = 3 if g >= goal * 1.7 else 2 if g >= goal * 1.35 else 1 if g >= goal else 0
            su += 2 * st + (5 if st == 3 else 0)
            cost += sum(NOEL_UP[kk][lvl - 1] for kk, lvl, nd in NOEL_KIT if nd == n)
            bare = {kk: 1 for kk, d in RECIPES.items() if d < base}
            g0 = page.evaluate(BOT, [base, bare, GOOD, k])[0]
            print(f"nuit {n} (jour {base}) : référence {ref}, graine {k} -> parfait {e}, bon {g} ({'★' * st}), bon sans achat {g0} ({g0 / goal:.2f}), objectif {goal} ; sucres gagnés {su}, kit {cost}", file=sys.stderr, flush=True)
        print("const NOEL_NIGHTS=[" + ",".join(out) + "];")
        browser.close(); sys.exit()
    if NUITS:
        # Nuits d'Halloween : le rythme d'un jour de référence, avec d'autres commandes (graines 20 à 59).
        # On garde la graine dont le score parfait est le plus proche de celui du jour de référence,
        # et l'objectif suit la même règle que --calibrer.
        out = []
        for n, base in enumerate([4, 9, 14, 19, 24], 1):
            ref = page.evaluate(BOT, [base, own_for(base), PERFECT, None])[0]
            best = None
            for k in range(20, 60):
                e = page.evaluate(BOT, [base, own_for(base), PERFECT, k])[0]
                g = page.evaluate(BOT, [base, own_for(base), GOOD, k])[0]
                score = abs(e - ref) + 4 * max(0, e / STAR3 - g / PASS)
                if best is None or score < best[0]:
                    best = (score, k, e, g)
            _, k, e, g = best
            goal = round(min(e / STAR3, g / PASS))
            out.append(f"{{base:{base},seed:{k},goal:{goal}}}")
            print(f"nuit {n} (jour {base}) : référence {ref}, graine {k} -> parfait {e}, bon {g}, objectif {goal}", file=sys.stderr)
        print("const NIGHTS=[" + ",".join(out) + "];")
        browser.close(); sys.exit()
    if ECO:
        # Bon joueur, premier passage de chaque jour : pièces gagnées (bénéfice + coffre + ~1 quête par jour + bonus
        # quotidien), moins les achats du kit le jour prévu. Un solde négatif = le kit n'est pas abordable à temps.
        cost = page.evaluate("() => Object.fromEntries(ALLUP.map(u => [u.id, u.lv.map((l, i) => Math.round(l.c * WPRICE[''] * (i ? LV2 : 1) / 10) * 10)]))")
        coins, prev, low = 0, 0, 0
        for d in days:
            e, g, *_, gain = page.evaluate(BOT, [d, own_for(d), GOOD, None])
            st = 3 if e >= g * 1.7 else 2 if e >= g * 1.35 else 1 if e >= g else 0
            chest = 0   # plus de coffre depuis le 20/11/2026
            buy = [(k, n) for k, n, kd in KIT if kd == d]
            spent = sum(cost[k][n - 1] for k, n in buy)
            coins += gain + chest + 22 + 30 - spent
            print(f"jour {d:>2} : {'★' * st:<3} bénéfice {gain:>4}, coffre {chest:>3}, achats {spent:>5} -> solde {coins:>6}" + (" " + ", ".join(f"{k}{n}" for k, n in buy) if buy else ""))
        browser.close(); sys.exit()
    if "--debut" in sys.argv:
        # ★★★ du début (17/11/2026, premiers testeurs frustrés : jeu parfait et pas ★★★) : aux jours 1 à 10 du premier café,
        # ★★★ = 94 % du score du bot parfait avec les achats prévus ce jour-là (KIT), pas tout équipé (S3_DEBUT dans data.js)
        out = []
        for d in range(1, 11):
            rs = [page.evaluate(BOT, [d, own_for(d), PERFECT]) for _ in range(RUNS)]
            e = sorted(r[0] for r in rs)[len(rs) // 2]
            g = rs[0][1]
            out.append(round(min(2.6, 0.94 * e / g), 2))
            print(f"jour {d:>2} : parfait avec le kit du jour {e:>4}, objectif {g:>4}, ★★★ à {out[-1]} × l'objectif")
        print("const S3_DEBUT=[" + ",".join(str(x) for x in out) + "];")
        browser.close(); sys.exit()
    print(f"{'jour':>4} {'réaction':>8} {'recette':>8} {'objectif':>8} {'ratio':>6} {'étoiles':>7}  servis  fâchés")
    for day in days:
        for react in (0.45, 0.8):
            rs = [page.evaluate(BOT, [day, own_for(day), react]) for _ in range(RUNS)]
            e = sum(r[0] for r in rs) / RUNS
            g, total = rs[0][1], rs[0][3]
            served = sum(r[2] for r in rs) / RUNS
            lost = sum(r[4] for r in rs) / RUNS
            stars = 3 if e >= g * 1.7 else 2 if e >= g * 1.35 else 1 if e >= g else 0
            print(f"{day:>4} {react:>7}s {e:>8.0f} {g:>8} {e/g:>6.2f} {'★'*stars:>7}  {served:>4.1f}/{total:<3} {lost:.1f}")
    page.evaluate("() => localStorage.clear()")
    if errors:
        print("Erreurs JS :", errors)
    browser.close()
