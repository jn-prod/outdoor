# Schéma d'événement v0.1.0 — choix

*Étape 3 de l'architecture v1, 30 décembre 2026. Schéma extrait des sorties réelles du prototype (`../VTT-DISCOVERY-TEST.md`), pas spécifié avant. Fichier : `event.schema.json` ; exemples réels validés : `examples/`.*

## Décision de publication

**Un repo par domaine** (précision de Nicolas, 30 décembre 2026) : orchestrator ne porte que le registre/index et les contrats transverses ; le skill et le schéma vtt-discovery vivent dans le repo du domaine événements, et le manifeste ne fait que les référencer. Rien du domaine n'est copié dans orchestrator.

Le domaine vivra dans le repo **`jn-prod/www-vtt-bzh`** actuel (archivé), que Nicolas renommera lui-même pour profiter de l'historique. Ni renommage, ni désarchivage, ni aucune modification de ce repo par un agent. Le contenu prêt à y entrer est préparé dans `repo/` : README, `llms.txt` de domaine, skill durci (`skills/vtt-discovery/SKILL.md`), schéma (`schemas/event.schema.json`), exemples réels (`examples/`), rapport de test et cette note (`docs/`). Licence à trancher avant publication (question 6 de la note d'architecture) ; base canonique et `$id` du schéma à aligner sur l'URL définitive après renommage.

En attendant le renommage/désarchivage par Nicolas, le domaine reste **« en préparation »** dans le manifeste — aucun lien cassé, aucun contenu copié — et le référencement dans le registre attend l'URL définitive du repo renommé. La PR orchestrator de l'étape 3 se limite au contrat transverse : le manifeste et le validateur apprennent l'état intermédiaire **`experimental`** (entrypoints, ressources et skills référencés sous la base canonique du repo du domaine, licence possiblement non tranchée), prêt à recevoir le domaine dès son URL définitive connue.

Justification de l'état expérimental, quand il s'appliquera : il dit honnêtement ce que le test a prouvé — précision et honnêteté du skill — et ce qu'il n'a pas prouvé : la couverture en saison. Passer directement « vivant » sur-promettrait. Conditions attachées : couverture partielle assumée, aucune exhaustivité, retest de saison avant tout passage à « vivant », critère d'arrêt inchangé (couverture < 50 % en saison ⇒ domaine arrêté ou réduit).

## Choix de schéma

- **La racine est une réponse de découverte**, pas un événement isolé : critères interprétés, couverture (familles consultées, sources non consultables, `completeness: "partial"` toujours), événements. C'est la sortie réelle du prototype ; le critère de sortie de l'étape 3 est que ces sorties valident sans retouche.
- **La nature de la date est un champ** (`explicit`, `inferred-from-previous-edition`, `to-be-confirmed`, `contradictory`) : c'est elle qui détermine l'état de vérification. Date contradictoire ⇒ `startDate: null` + `candidateDates` + contradiction exposée (La Monterrinoise).
- **Le statut est obligatoire et jamais déduit** (`unknown` explicite) ; `previousDate` porte l'ancienne date d'un report (Berné), parce que les reports créent des doublons datés chez les agrégateurs.
- **Provenance par champ** : chaque source liste les champs qu'elle étaye, son type et si elle est primaire. La concordance d'agrégateurs ne vaut pas indépendance — le schéma rend ce jugement possible au lieu de le cacher dans un score.
- **États nommés, pas de score** : `verified` / `announced` / `uncertain` / `stale-or-cancelled` (Vérifié / Annoncé / Incertain / Périmé-annulé). Règle sémantique hors schéma, dans le skill : date déduite, « à confirmer » ou contradictoire ⇒ `uncertain` automatique.
- **Contradictions exposées, jamais tranchées** : valeurs concurrentes avec l'URL de chacune (date de La Monterrinoise, prix de Plouay).
- **Inconnues nommées** : liste de champs absents ; un champ absent reste absent, une distance d'édition précédente ne se transfère pas (`distanceKm: null`, An Dro Iroise).
- **Le format est dans le schéma** (`free-ride`, `timed-duo`, `discovery-day`, `gpx-track`…) : il a changé l'interprétation de deux résultats sur dix au test.
- **Le rayon énonce son mode** (`straight-line` par défaut) et les cas limites se signalent en `distanceNote` (La Forest Orange : dans le rayon à vol d'oiseau, hors rayon par la route).
- **Organisateur = structure seule**, jamais de coordonnées personnelles.
- **Version `0.1.0`, expérimentale** : pas de gouvernance de protocole avant un deuxième implémenteur (note d'architecture). Les identifiants sont en anglais, les descriptions en français — convention des schémas du registre ; la licence du schéma et du skill reste à trancher par Nicolas (question 6 de la note), donc aucune licence n'est déclarée dans le manifeste pour ce domaine.

## Exemples

- `examples/reponse-vannes-fevrier-2027.json` — réponse complète de la demande D3 : report (Berné), contradiction de date (La Monterrinoise), annonce simple (Guillac).
- `examples/evenements-cas-durs.json` — date déduite probablement fausse (An Dro Iroise), rayon limite et nom alternatif (La Forest Orange), source communale seule (Guiclan), format duo chronométré et prix contradictoire (Plouay).

Validés contre le schéma le 30 décembre 2026 (JSON Schema draft 2020-12), règle sémantique date⇒incertain vérifiée sur les sept événements.
