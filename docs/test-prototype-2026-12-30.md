# Test prototype vtt-discovery — étape 2

*30 décembre 2026. Skill testé : `vtt-discovery/SKILL.md`. Dix demandes réelles, janvier-février 2027, Bretagne d'abord, puis Nantes, Annecy, Bordeaux (gravel) et une demande quasi impossible. Chaque demande : première passe selon le skill, puis vérification indépendante par d'autres angles (fédérations, clubs, communes, offices de tourisme, requêtes nominatives) pour estimer manqués, doublons et faux positifs. Sources publiques uniquement, aucun login, aucun contournement.*

## Verdict

**Le critère d'arrêt n'est pas déclenché, mais le test est saisonnièrement faible.** Sur les événements que l'union des deux passes a trouvés, la première passe en avait déjà **9 sur 10 (90 %)** en comptant les candidats incertains, et **5 sur 6 (83 %)** en ne comptant que les événements solides (états Vérifié ou Annoncé). Aucun faux positif n'a été présenté comme confirmé : les pièges réels — dates déduites d'éditions passées, événement reporté conservant son ancienne date, pédestre classé VTT, titre « 2027 » pour un événement de décembre — ont tous été détectés et qualifiés.

La réserve est majeure : **7 demandes sur 10 aboutissent à un résultat vide**, cohérent avec l'hiver (les agendas régionaux ne listent que 3 événements VTT en janvier 2027 pour tout le secteur breton, 3 en février pour quatre départements). Le test prouve la **précision et l'honnêteté** du skill, pas sa **couverture en saison**. Avant de conclure définitivement sur le critère des 50 %, un second test sur des demandes de mars-avril 2027 — quand l'offre existe — est nécessaire. L'étape 3 (extraction du schéma) peut avancer : les sorties réelles suffisent à définir les champs.

## Métriques

| Demande | Critères | Résultats 1re passe | Ajouts vérification | Temps (2 passes) |
|---|---|---|---|---|
| D1 Pontivy 10/01, 50 km, 40-60 km | date exacte | 0 | 0 | ~10 min |
| D2 Rennes 16-17/01, 40 km | week-end | 0 | 0 | ~8 min |
| D3 Vannes février, 60 km | mois | 3 datés (2 Annoncé, 1 Incertain) | 0 confirmé | ~15 min |
| D4 Brest 24/01, 50 km, ≥50 km | date exacte | 0 confirmé, 1 Incertain | 0 | ~12 min |
| D5 Saint-Brieuc 07/02, 30 km | date exacte | 0 | 0 | ~15 min |
| D6 Nantes 17/01, 50 km | hors Bretagne | 0 | 0 | ~13 min |
| D7 Annecy 14/02, 50 km | hors Bretagne | 0 | 0 | ~10 min |
| D8 Bordeaux février, gravel, 60 km | discipline gravel | 1 Vérifié | 0 | ~12 min |
| D9 Ouessant 03/01, 10 km, 100-120 km | quasi impossible | 0 (vide honnête) | 0 | ~6 min |
| D10 Quimper janvier, 70 km, multi | mois | 4 (1 Vérifié, 1 Annoncé, 2 Incertain) | 1 Annoncé (Guiclan) | ~14 min |

- **Couverture estimée** (première passe / union des deux passes) : 90 % candidats, 83 % événements solides. Le seul manqué : une journée découverte de club annoncée sur un site communal, absente des agendas spécialisés.
- **Précision** : aucun événement périmé, annulé ou hors discipline présenté comme résultat valide. Un événement reporté n'est retenu que si sa nouvelle date est publiée ; son statut reste `postponed` et son ancienne date est conservée. Les candidats douteux sont sortis en état Incertain avec la raison.
- **Temps** : ~11,5 min par demande en moyenne, vérification incluse. La première passe seule est de l'ordre de 5-8 min. C'est le coût réel d'une découverte sourcée ; un cache ou un index ne se justifiera que si ce temps se répète pour les mêmes demandes.
- **Doublons** : massifs côté sources (même événement décliné sur des dizaines de pages d'agenda par département/discipline, flux DATAtourisme recopiés), mais regroupés correctement à chaque fois. Aucune fusion abusive constatée.

## Résultats par demande

### D1 — Pontivy, dimanche 10 janvier 2027, < 50 km, 40-60 km : vide
Aucun événement dans les critères. L'agenda VTT régional de janvier ne contient que trois dates pour le secteur (Plumelec pédestre le 10/01, Berné reportée, Quily le 24/01). Faux positifs neutralisés : affiche Berné 2026 circulant sur Facebook (distances et prix non transférables), « rando-resto » pédestre à Plouguenast. Nafix a renvoyé un 429 en lecture directe : déclaré non consultable, seuls les extraits indexés utilisés. Élargissement le plus proche : Berné le 7 février ou Quily le 24 janvier. Sources : nafix.fr/sorties/vtt/2027-janvier-56-29-22-35-44, sport-nature.net/agenda-vtt/bretagne/56.

### D2 — Rennes, week-end 16-17 janvier 2027, < 40 km : vide
Aucune randonnée VTT. Trois agendas convergent sur le creux hivernal ; première rando VTT du 35 ensuite fin février (hors rayon, date à confirmer). Hors critères signalés : cyclo-cross d'Iffendic le 17/01 (compétition), course à pied à Saint-Grégoire. Piège neutralisé : page HelloAsso « La Gravel Koad » sans date 2027 visible, écartée en Incertain plutôt que placée sur le week-end.

### D3 — Vannes, février 2027, < 60 km : 3 événements datés
- **La Berné VTT, 7 février, Berné** (~50 km) — Annoncé. Reportée depuis le 17 janvier ; circuits à préciser, un 50 km annoncé ; prix inconnu. nafix.fr/sortie/fiche-la-berne-vtt-94444-0.html
- **La Monterrinoise, Ploërmel, 14 ou 21 février** (~40 km) — Incertain, date contradictoire entre agendas (Nafix/Twende : 21/02, VTT 40 km, 6 € ; Sport Nature : 14/02 à confirmer). nafix.fr/sortie/fiche-la-monterrinoise-95547-1.html
- **29e Rando du Combat des Trente, 28 février, Guillac** (~45 km) — Annoncé. VTT 20/27/35/50 km ; horaire et prix inconnus. nafix.fr/sortie/fiche-29eme-rando-du-combat-des-trente-94195-1.html
- Écartés après vérification : cinq candidats Sport Nature « date à confirmer » déduits d'éditions passées (dont Ronde des Écureuils et Oyon, en réalité en mai, et Gwened'Avantur, trail en avril sans VTT) et La Nolféenne, pédestre classée près du VTT. Une lecture rapide d'un seul agenda aurait annoncé jusqu'à sept événements ; trois seulement ont une date explicite.

### D4 — Brest, dimanche 24 janvier 2027, < 50 km, parcours ≥ 50 km : vide confirmé
Seul candidat : An Dro Iroise à Saint-Renan, daté du 24/01 par Sport Nature mais explicitement « date déduite, non confirmée » — et l'édition 2026 a en réalité eu lieu le 1er mars, ce qui rend la déduction probablement fausse. Présenté en Incertain, pas en résultat. Sorties dominicales de clubs écartées (ouverture au public et discipline non établies).

### D5 — Saint-Brieuc, dimanche 7 février 2027, < 30 km : vide
L'agenda VTT de février pour quatre départements bretons ne liste que trois événements, aucun dans les Côtes-d'Armor. Dans le rayon à la date : trail et randonnée pédestre seulement. Piège neutralisé : Bress'Breizh annoncé « février, date à confirmer, VTT » par un agrégateur, en réalité course XCO le 21 février.

### D6 — Nantes, dimanche 17 janvier 2027, < 50 km : vide
Aucun VTT confirmé. Les événements réels les plus proches sont à une semaine de distance : Rando Sillon-Lac à Savenay le 24/01 (VTT 25 à 50 km), Rando du vin chaud à Vritz le 31/01 (annoncée « janvier à confirmer » par l'agrégateur, date réelle trouvée chez l'organisateur). Marches Audax classées dans des listes VTT écartées.

### D7 — Annecy, dimanche 14 février 2027, < 50 km : vide
Hiver alpin, offre quasi nulle ; premières randos du département fin avril. Alternatives proches signalées : animations VTT sur neige les samedis (pas le dimanche) — une filtrage par seule période les aurait présentées à tort. Bourse aux vélos classée « Rando VTT » par un agenda, écartée.

### D8 — Bordeaux, février 2027, gravel, < 60 km : 1 événement
**La Forest Orange, dimanche 28 février 2027, Montendre (17)** — Vérifié (fiche agenda + affiche organisateur concordantes). Gravel 90 km en trace GPX (nouveauté 2027), VTT 25 à 50 km et raid 69 km. Réserves explicites : 53 km à vol d'oiseau mais ~60,5 km par la route, prix du parcours gravel non publié. Aucun autre gravel dans le rayon ; l'agenda gravel girondin de février ne compte que cet événement. Pièges neutralisés : « Bordeaux Winter Edition 2027 » en réalité en décembre sans date, événement annulé encore listé par un agrégateur (Champagnolles, hors rayon). nafix.fr/sortie/fiche-la-forest-orange-95604-1.html

### D9 — Ouessant, dimanche 3 janvier 2027, < 10 km, 100-120 km : vide honnête
Aucun événement, et la vérification indépendante confirme. Le skill n'a rien inventé : les seuls résultats étaient des traces permanentes de 16 à 36 km, des séjours vélo et une visite d'écomusée. Élargissements proposés : rayon vers le continent, parcours plus court, ou trace permanente.

### D10 — Quimper, janvier 2027, < 70 km, multi-distances, multi-activités : 5 candidats
- **Run and Bike de Plouay, 17 janvier** — Vérifié, plusieurs distances (9,65 et 15,65 km), mais épreuve duo chronométrée, pas une randonnée libre. Prix contradictoire selon présentation (27 € / 28,70 € frais inclus). klikego.com/inscription/run--bike-de-plouay-2027
- **Journée découverte VTT des Sangliers de la Penzé, Guiclan, 24 janvier** — Annoncé, deux parcours ~15 et ~30 km. **Manqué par la première passe**, trouvé en vérification sur le site communal : les sites de communes et agendas locaux généralistes sont une famille de sources indispensable, pas un recours. guiclan.fr
- **Run and Bike de Châteaulin, 31 janvier** — Annoncé, distances en km inconnues.
- **Guilers et An Dro Iroise (Saint-Renan)** — Incertain, dates 2027 déduites et non confirmées, distances 2026 non transférables.
- Écartés : Berné reportée hors fenêtre, randonnée pédestre de Merlevenez classée VTT par un agenda, sorties route de club classées « cyclo, VTT ».

## Limites des sources, observées en pratique

1. **Sport Nature découvre des noms, pas des dates.** Ses « date à confirmer » sont des dates déduites d'éditions précédentes, parfois fausses (An Dro Iroise). Règle à durcir dans le skill : toute mention « à confirmer » impose l'état Incertain, sans exception.
2. **Nafix est la source la plus détaillée** pour les randos bretonnes, mais ses listes mélangent disciplines (pédestre dans les listes VTT) et départements voisins ; la discipline se revérifie événement par événement. Lecture directe parfois bloquée (429) : les extraits indexés suffisent, sans contournement.
3. **La concordance d'agrégateurs ne vaut pas indépendance.** Nafix, Twende, VTT Rando et Sport Nature reprennent visiblement les mêmes annonces. Sans source primaire d'organisateur, « Annoncé » est plus honnête que « Vérifié » — le skill doit le dire explicitement.
4. **Les fédérations couvrent la compétition, pas la randonnée.** FFC, UFOLEP, FSGT, FFVélo : aucun calendrier départemental de randos VTT directement lisible trouvé en dix demandes. La découverte repose sur les agendas spécialisés, les plateformes d'inscription publiques et les sites de clubs/communes.
5. **Les reports créent des doublons datés** (Berné aux 17/01 et 07/02) et les annulations restent listées chez certains agrégateurs. Le statut doit être un champ à part entière, revérifié à la source la plus récente.
6. **La fraîcheur d'indexation varie** (pages crawlées 8 à 17 jours avant consultation) : un événement annoncé récemment sur un site communal (Guiclan) échappe aux agendas. C'est le trou de couverture principal observé, avec les plateformes fermées, hors périmètre par conception.
7. **Le rayon est ambigu** : vol d'oiseau ou route ? La Forest Orange est dans le rayon à vol d'oiseau, hors rayon par la route. Le skill doit énoncer son interprétation et signaler les cas limites.

## Ce que le schéma d'événement devra contenir (étape 3)

Extrait des sorties réelles, pas spécifié à l'avance :

- **Identité** : nom publié, noms alternatifs (La Forest Orange / L'Orange Forest), organisateur (structure seule, pas de coordonnées personnelles).
- **Date** : jour, heure de départ si publiée, fuseau, et **nature de la date** — explicite, déduite d'une édition précédente, contradictoire — car c'est elle qui détermine l'état de vérification.
- **Statut** : annoncé, inscriptions ouvertes, complet, reporté (avec ancienne date), annulé. Champ obligatoire, jamais déduit.
- **Lieu** : commune, lieu de départ si publié, distance approximative au point de référence avec mode de calcul énoncé (vol d'oiseau).
- **Disciplines et parcours** : liste par discipline, distances en km, dénivelé si publié, format (randonnée libre, duo chronométré, journée découverte, trace GPX) — le format a changé l'interprétation de deux résultats sur dix.
- **Prix et inscription** : montants par discipline si publiés, canal (sur place, plateforme), clôture ; prix contradictoires exposés, pas tranchés.
- **Provenance par champ** : URL source, type de source (organisateur, agenda, commune, plateforme), date de consultation, champs étayés. L'indépendance des sources doit pouvoir se juger : deux agrégateurs qui se recopient ne font pas deux preuves.
- **État de vérification** : Vérifié / Annoncé / Incertain / Périmé-annulé, avec la raison en texte libre.
- **Inconnues explicites** : liste des champs absents, jamais comblés par défaut.
- **Contradictions** : valeurs concurrentes avec leurs sources (date de La Monterrinoise, prix de Plouay, distances 2026 de l'An Dro Iroise).
- **Couverture de la recherche** (au niveau réponse, pas événement) : familles consultées, sources non consultables, réserve d'exhaustivité.

## Suites recommandées

1. **Durcir le skill** sur trois points observés : « date à confirmer » ⇒ Incertain automatique ; concordance d'agrégateurs ≠ indépendance ; sites communaux et agendas locaux promus en famille de premier rang.
2. **Retester en saison** (demandes de mars-avril 2027, Bretagne) avant de conclure sur le critère des 50 % : le test hivernal prouve la précision, pas la couverture quand l'offre existe.
3. **Extraire le schéma** (étape 3) à partir des champs ci-dessus et des fixtures de ce test — Berné (report), Monterrinoise (contradiction), An Dro Iroise (date déduite), Forest Orange (rayon limite), Guiclan (source communale) couvrent les cas durs observés.
