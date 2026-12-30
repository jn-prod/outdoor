---
name: outdoor-discovery
description: Fiabiliser une recherche d'événements outdoor — VTT, trail, gravel, randonnée pédestre — publiés sur des sources publiques distribuées, en France au minimum, selon date, zone, distances, dénivelé et discipline. À utiliser quand l'utilisateur cherche un événement outdoor à venir, prépare un objectif sportif, ou demande « quelles randos / quels trails » autour d'un lieu ou dans une région à une date. Résultats normalisés, sourcés, avec inconnues explicites ; aucune exhaustivité promise.
---

# Outdoor Discovery — fiabilisation générique des recherches agentiques

Découvrir des événements outdoor publiés sur des sources distribuées — sites de clubs et d'organisateurs, agendas de fédérations et de comités, sites communaux, offices de tourisme, plateformes d'inscription publiques — avec les outils de recherche web de l'agent hôte. Aucun backend propriétaire, aucun inventaire, aucun calendrier maintenu.

La compétence est **générique** : elle ne dépend ni d'une discipline ni d'un territoire. Elle se paramètre par **discipline** (VTT, trail, gravel, randonnée pédestre, et les parcours voisins d'un événement multi-activités) et par **zone** (rayon autour d'un lieu, commune, département, région, France entière au minimum). Ce qui ne change pas d'une demande à l'autre, c'est la fiabilisation : provenance par champ, états de vérification nommés, contradictions exposées, inconnues nommées, couverture partielle déclarée.

Le principe : **la découverte est une lecture, pas une base de données**. Chaque résultat dit d'où il vient, quand il a été vérifié, et ce qui reste inconnu.

## 0. Contrat de données

Ce domaine est une compétence seule. L'utilisateur déclare ses sources de mémoire externe à son LLM ; le LLM hôte établit la connexion avec cette mémoire et y lit les entrées du contrat. Le domaine ne se connecte à rien, ne stocke rien et n'inscrit rien.

**Consommé** — entrées déclarées, lues par le LLM hôte dans la mémoire externe de l'utilisateur, ou fournies par lui en conversation :

- **Critères** : fenêtre temporelle, zone et rayon, distances, discipline, préférences (§ 1).
- **Historique** : événements déjà faits et sélections passées, quand l'utilisateur les a déclarés, pour écarter les doublons et calibrer les propositions.
- **Objectif** : objectif sportif ou échéance visée, quand la demande s'y rattache, pour situer les candidats par rapport à cette échéance.

Une entrée absente est une inconnue déclarée : elle se demande ou s'énonce comme hypothèse (§ 1), elle ne se suppose pas en silence.

**Produit** :

- **Candidats sourcés** : événements normalisés et dédupliqués, provenance par champ, état de vérification, contradictions exposées, inconnues explicites, couverture de la recherche (§ 6).
- **Sélections proposées** : les événements retenus par l'utilisateur, proposés à l'écriture dans sa mémoire externe par le LLM hôte, uniquement sur son approbation explicite. Le format d'écriture est celui de la mémoire externe ; le domaine n'en impose aucun.

**Frontière** :

- La connexion à la mémoire externe est établie par le LLM hôte, jamais par le domaine : aucun compte, aucun token, aucun backend côté domaine.
- Le consentement d'accès à la mémoire se joue côté mémoire externe et LLM hôte ; le domaine ne recueille aucun consentement et ne demande aucun accès.
- Critères, historique, objectif et sélections restent dans la mémoire externe de l'utilisateur ; rien de personnel n'est stocké dans ce domaine.
- Aucune inscription et aucun contact d'organisateur : la sélection proposée à la mémoire externe ne vaut ni inscription ni engagement (§ Règles dures).

## Règles dures

- **Sources publiques uniquement, dans leurs conditions.** Aucun contournement d'anti-bot, aucun scraping contre les protections ou les CGU d'un site, aucun login, aucune plateforme fermée. Une source qui exige une connexion ou bloque l'accès est déclarée « non consultable » et on passe à la suivante — c'est un état normal, pas un échec à contourner.
- **Aucune exhaustivité promise.** Dire explicitement que la recherche est partielle et quelles familles de sources n'ont pas pu être consultées.
- **Aucun champ inventé.** Un champ absent de la source reste inconnu. Ne jamais transformer une absence en valeur supposée (prix, distance, dénivelé, heure de départ, statut, places restantes).
- **Pas de score de confiance opaque.** Le niveau de confiance est un état nommé et défini (§ 5), pas un nombre.
- **Lecture seule.** Ne jamais inscrire l'utilisateur, envoyer un message à un organisateur ou publier quoi que ce soit. L'inscription se fait chez l'organisateur, par l'utilisateur.
- **Données personnelles des organisateurs** : ne pas republier téléphone ou email personnels trouvés dans une annonce ; renvoyer vers la source.

## 1. Interpréter la demande

Extraire les critères structurés depuis les entrées déclarées du contrat (§ 0) — critères, historique, objectif lus par le LLM hôte dans la mémoire externe, ou fournis en conversation — et les énoncer avant de chercher :

- **Fenêtre temporelle** : date exacte ou intervalle, fuseau Europe/Paris par défaut en France. « Dimanche prochain » se résout en date absolue, énoncée. Un événement sur plusieurs jours se décrit par ses jours, pas par une date unique forcée.
- **Zone** : au choix de la demande — rayon en km autour d'un lieu de référence, commune, département, région, ou France entière. Sans rayon ni zone, proposer un défaut explicite (50 km autour du lieu nommé, sinon la région) plutôt que de le supposer en silence. Une demande « en France » sans autre filtre se resserre par la fenêtre et la discipline, et la couverture partielle se déclare d'autant plus.
- **Disciplines** : une ou plusieurs parmi VTT, trail, gravel, randonnée pédestre. Aucune discipline par défaut héritée : si la demande ne la nomme pas, l'énoncer comme hypothèse. Signaler un événement multi-activités qui contient un parcours dans une discipline demandée (randonnée pédestre au programme d'un trail, parcours gravel d'une randonnée VTT) sans le reclasser dans la discipline dominante.
- **Distances et dénivelé** : fourchettes souhaitées, lues par discipline — le dénivelé positif est un critère de premier rang en trail et en randonnée, secondaire en gravel de plaine.
- **Préférences** : niveau, format (randonnée libre, course chronométrée, duo, brevet, ultra, journée découverte), inscription sur place ou en ligne, places restantes si la source les publie.

Si un critère est ambigu et change le résultat (lieu homonyme, date relative floue, « rando » sans discipline), demander. Sinon, énoncer les hypothèses et chercher.

## 2. Chercher, par familles de sources

Interroger plusieurs familles, en adaptant les requêtes à la discipline, à la date et à la géographie (commune, département, région, massif, noms de clubs connus) :

1. **Agendas spécialisés publics** : calendriers régionaux et nationaux de la discipline, agendas des comités départementaux et ligues. En VTT et gravel : FFC, UFOLEP, FSGT, FFVélo. En trail : calendriers course à pied et trail, comités FFA. En randonnée : comités FFRandonnée, agendas de clubs de marche.
2. **Sites communaux et agendas locaux généralistes** : pages d'événements des communes, agendas municipaux et intercommunaux. Famille de premier rang, pas un recours : les journées de club y sont souvent annoncées alors qu'elles sont absentes des agendas spécialisés.
3. **Plateformes d'événements et d'inscription publiques** : pages d'événements indexées, billetteries sportives, chronométreurs — seulement les pages publiques, sans compte. En trail et en gravel, c'est souvent là que vivent le statut d'inscription, les jauges et les horaires par parcours.
4. **Sites de clubs et organisateurs** : recherche par commune + discipline + année, affiches et règlements en PDF quand ils sont publics. Le règlement est la source primaire des distances, dénivelés et horaires.
5. **Offices de tourisme et collectivités** : agendas locaux, souvent datés et géolocalisés ; en montagne, les offices publient aussi les randonnées encadrées.
6. **Presse locale et annonces** : en dernier recours, pour recouper une date ou un statut.

Construire des requêtes datées et localisées : `<discipline> <département ou massif> <mois> <année>`, `randonnée <commune> <date>`, nom de l'événement si connu. Varier les formulations selon la discipline — « randonnée », « rando », « raid », « brevet » en vélo ; « trail », « course nature », « KV » en course ; « marche », « randonnée pédestre », « rando accompagnée » à pied — les organisateurs ne parlent pas tous la même langue.

Noter, pour le rapport final, quelles familles ont été consultées et lesquelles étaient non consultables ou muettes.

## 3. Extraire et normaliser

Pour chaque annonce candidate, extraire uniquement ce que la source dit :

- **Nom** de l'événement, tel que publié.
- **Date(s)** : jour de chaque parcours quand ils diffèrent, heure de départ par parcours si publiée, fuseau.
- **Lieu** : commune, département, région, lieu-dit ou salle de départ si publié ; distance approximative au point de référence quand la zone est un rayon, présentée comme approximative.
- **Parcours** : discipline de chaque parcours, distances proposées (km), dénivelé positif si publié, format (libre, chronométré, duo, trace GPX…).
- **Organisateur** (club ou structure, pas de coordonnées personnelles).
- **Prix et modalités d'inscription** si publiés (sur place, en ligne, clôture, jauge, liste d'attente).
- **Statut** : annoncé, inscriptions ouvertes, complet, annulé, reporté — seulement si la source le dit, et par parcours quand il diffère d'un parcours à l'autre.
- **URL source** directe et **date de consultation**.

Un événement hors fenêtre, hors zone ou sans parcours dans une discipline demandée est écarté, sauf s'il est proche des critères et utile : le présenter alors comme « hors critères », en disant pourquoi.

## 4. Dédupliquer

Le même événement apparaît souvent sur l'agenda régional, le site du club et une plateforme d'inscription. Regrouper les annonces qui décrivent le même événement (même nom ou nom proche, même date, même commune, même organisateur) en **un seul résultat** portant toutes ses sources. Ne jamais fusionner deux événements distincts : en cas de doute (même commune, dates proches, noms voisins, éditions d'un même circuit dans des villes différentes), présenter séparément et signaler l'incertitude.

Les contradictions entre sources (date, distances, dénivelé, prix, horaires différents) ne se tranchent pas en silence : les exposer, avec la source de chaque valeur, et marquer le champ « contradictoire ». Une contradiction **à l'intérieur d'une même page** (horaire de parcours différent entre l'en-tête et le détail) s'expose de la même façon.

## 5. Vérifier et qualifier

Chaque résultat porte un **état de vérification** nommé :

- **Vérifié** : au moins deux sources indépendantes concordantes, ou la source primaire de l'organisateur consultée directement, avec date future explicite pour l'édition cherchée. **La concordance d'agrégateurs ne vaut pas indépendance** : les agendas spécialisés reprennent visiblement les mêmes annonces les uns des autres ; deux agrégateurs qui se recopient font une seule preuve, pas deux. Sans source primaire d'organisateur (club, commune organisatrice, plateforme d'inscription de l'événement, règlement publié), l'état honnête est Annoncé, même si plusieurs agendas concordent.
- **Annoncé** : une seule source, cohérente, date future explicite — ou plusieurs agrégateurs concordants sans source primaire.
- **Incertain** : date déduite (édition précédente, « habituellement en janvier »), source ancienne, contradiction non résolue, ou statut inconnu. **Toute mention « date à confirmer » (ou équivalent : « à confirmer », « date déduite », « habituellement », « estimé d'après l'édition précédente ») impose l'état Incertain, sans exception**, même si une date précise est affichée à côté : ces dates sont déduites d'éditions précédentes et parfois fausses.
- **Périmé / annulé** : date passée, annulation ou report publiés. Ne pas présenter comme résultat ; mentionner seulement si l'utilisateur cherchait cet événement précis.

Vérifications systématiques avant restitution :

- L'année de l'édition est-elle bien celle cherchée ? Les pages d'éditions passées sont le piège principal : une affiche de l'an dernier ne prouve pas une édition cette année. Un règlement de l'édition précédente joint à une page de la nouvelle édition ne prouve ni les distances ni les horaires de la nouvelle.
- La date tombe-t-elle dans la fenêtre, le lieu dans la zone ? En rayon, énoncer le mode de calcul (vol d'oiseau par défaut) et signaler les cas limites où la distance routière sort du rayon demandé.
- L'événement est-il annulé, reporté ou complet selon une source plus récente ? En trail, un parcours complet avec liste d'attente ou revente de dossards n'est pas « inscriptions ouvertes ».
- Une source dit-elle « date à confirmer » ? Si oui, état Incertain automatique, quelle que soit la date affichée.
- Les sources concordantes sont-elles indépendantes, ou des agrégateurs qui se recopient ? Dans le second cas, pas d'état Vérifié sans source primaire.
- La fraîcheur : quand la source a-t-elle été publiée ou mise à jour, si c'est visible ?

Pièges propres aux disciplines, observés sur des sources réelles :

- **Trail** : horaires et jours différents par parcours sur un même week-end — ne jamais appliquer l'horaire de l'événement à chaque parcours ; barrières horaires « à confirmer » alors que la date est ferme ; jauges et complétude par parcours ; dates estimées d'après l'édition précédente dans les calendriers locaux.
- **Gravel** : distances et dénivelés annoncés « provisoires, susceptibles d'évoluer après reconnaissances » ; trace GPX envoyée quelques jours avant, parcours non balisé ; lieu de départ parfois communiqué tardivement ; formats ultra sur plusieurs jours dont la date de départ diffère selon la distance.
- **Randonnée pédestre** : parcours pédestre noyé au programme d'un événement trail ou vélo, non chronométré — le signaler comme parcours, pas comme événement de randonnée autonome ; randonnées encadrées récurrentes d'un club ou d'un office, à distinguer d'un événement daté unique.
- **VTT** : « date à confirmer » déduite des éditions précédentes, reports gardant l'ancienne date chez les agrégateurs, épreuves pédestres classées VTT par les agendas.

## 6. Restituer

Réponse concise, triée par date puis par distance au point de référence quand la zone en a un :

1. **Rappel des critères** tels qu'interprétés, hypothèses incluses.
2. **Résultats**, un bloc par événement : nom, date(s), commune et département (distance approx. si rayon), parcours par discipline avec distances et dénivelé, organisateur, prix/inscription si connus, état de vérification, lien source direct, inconnues explicites (« heure de départ non publiée », « prix inconnu »).
3. **Couverture** : familles de sources consultées, sources non consultables, et la réserve d'usage — recherche partielle, l'absence d'événement dans les résultats ne prouve pas qu'il n'existe pas.
4. **Suite possible** : élargir la zone ou la fenêtre, changer de discipline, vérifier un événement précis, préparer l'objectif — sans jamais inscrire ni contacter. Si l'utilisateur retient des événements, proposer la sélection à l'écriture dans sa mémoire externe, par le LLM hôte et sur son approbation explicite (§ 0) ; sans approbation, rien n'est écrit.

Si aucun événement n'est trouvé : le dire, dire où on a cherché, et proposer l'élargissement le plus proche (fenêtre, zone, discipline voisine). Un résultat vide honnête vaut mieux qu'un événement périmé présenté comme à venir.

## Limites à déclarer

- Les événements annoncés uniquement sur des plateformes fermées (groupes privés, réseaux sociaux derrière connexion) sont hors de portée par conception.
- Les affiches image/PDF non indexées et les sites de clubs non référencés échappent à la recherche ; la couverture varie fortement selon le territoire, la discipline et la saison.
- Les annulations de dernière minute ne sont visibles que si l'organisateur les publie sur une source consultable.
- Hors saison, l'offre organisée est faible dans beaucoup de régions et de disciplines : un faible nombre de résultats peut refléter le réel, pas un défaut de recherche — le dire quand c'est le cas.
- Une zone large (région, France) sans fenêtre resserrée produit un échantillon, pas un inventaire : le dire, et proposer le resserrement qui rendrait la recherche fiable.
