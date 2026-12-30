# Schéma d'événement v0.2.0 — choix

*Schéma extrait des sorties réelles du prototype, pas spécifié avant. Réponse complète : `schemas/event.schema.json` ; fixtures d'événements isolés : `schemas/event-fixtures.schema.json` ; exemples : `examples/` ; rapport de test : `docs/test-prototype-2026-12-30.md`.*

État expérimental : la précision de la procédure est prouvée hors saison, la couverture en saison reste à prouver par un retest au printemps 2027. Critère d'arrêt : couverture < 50 % en saison ⇒ domaine arrêté ou réduit.

## Choix de schéma

- **La racine est une réponse de découverte**, pas un événement isolé : critères interprétés, couverture (familles consultées, sources non consultables, `completeness: "partial"` toujours), événements. C'est la sortie réelle du prototype ; le critère de sortie de l'étape 3 est que ces sorties valident sans retouche.
- **La nature de la date est un champ** (`explicit`, `inferred-from-previous-edition`, `to-be-confirmed`, `contradictory`) : c'est elle qui détermine l'état de vérification. Date contradictoire ⇒ `startDate: null` + `candidateDates` + contradiction exposée (La Monterrinoise).
- **Le statut est obligatoire et jamais déduit** (`unknown` explicite) ; `previousDate` porte l'ancienne date d'un report (Berné), parce que les reports créent des doublons datés chez les agrégateurs.
- **Provenance par champ** : chaque source liste les champs qu'elle étaye, son type et si elle est primaire. La concordance d'agrégateurs ne vaut pas indépendance — le schéma rend ce jugement possible au lieu de le cacher dans un score.
- **États nommés, pas de score** : `verified` / `announced` / `uncertain` / `stale-or-cancelled` (Vérifié / Annoncé / Incertain / Périmé-annulé). Date déduite, « à confirmer » ou contradictoire ⇒ `uncertain` automatique. Un report avec nouvelle date future publiée reste `announced` ou `verified` selon les sources ; `stale-or-cancelled` vise un report sans nouvelle date.
- **Contradictions exposées, jamais tranchées** : valeurs concurrentes avec l'URL de chacune (date de La Monterrinoise, prix de Plouay).
- **Inconnues nommées** : liste de champs absents ; un champ absent reste absent, une distance d'édition précédente ne se transfère pas (`distanceKm: null`, An Dro Iroise).
- **Le format est dans le schéma** (`free-ride`, `timed-duo`, `discovery-day`, `gpx-track`…) : il a changé l'interprétation de deux résultats sur dix au test.
- **Le rayon énonce son mode** (`straight-line` par défaut) et les cas limites se signalent en `distanceNote` (La Forest Orange : dans le rayon à vol d'oiseau, hors rayon par la route).
- **Organisateur = structure seule**, jamais de coordonnées personnelles.
- **Version `0.2.0`, expérimentale** : pas de gouvernance de protocole avant un deuxième implémenteur (note d'architecture). Les identifiants sont en anglais, les descriptions en français — convention des schémas du registre.

## Généralisation disciplines et zone (v0.2.0)

- **Discipline par parcours** : `vtt`, `gravel`, `trail-running`, `hiking` (randonnée pédestre), `walking`, `road`, `run-and-bike`, `other`. Un événement multi-activités porte plusieurs parcours ; un parcours pédestre au programme d'un trail se déclare `hiking`, il ne requalifie pas l'événement.
- **Zone déclarée** : `query.zone` (`radius`, `municipality`, `department`, `region`, `country`) ; la France entière est une zone valide, resserrée par la fenêtre et les disciplines. `referencePlace`/`radiusKm` restent valides pour un rayon et pour les réponses antérieures ; ils ne sont plus requis quand une zone administrative est déclarée.
- **Parcours nommés et datés** : `courses[].name`, `courses[].startDate`, `courses[].startTime` — les jours et horaires diffèrent par parcours (week-end trail, formats ultra) ; un horaire contradictoire reste `null` et s'expose dans `contradictions`.
- **Lieu situé** : `location.department`, `location.region`, `location.countryCode` en plus de la commune.
- **Dénivelé en critère** : `query.elevationGainM`, premier rang en trail et randonnée.
- Rétrocompatibilité : ajouts optionnels et énumération étendue ; seul `schemaVersion` change de valeur (`0.1.0` → `0.2.0`), les exemples antérieurs sont revalidés après bump.

## Exemples

- `examples/reponse-vannes-fevrier-2027.json` — réponse complète de la demande D3 : report (Berné), contradiction de date (La Monterrinoise), annonce simple (Guillac).
- `examples/reponse-france-trail-gravel-rando.json` — réponse France entière, printemps 2027 : gravel dans le Lot vérifié sur règlement d'organisateur, trail à Annecy annoncé sur agenda seul avec horaires par parcours sur deux jours, trail du Hautacam vérifié sur plateforme d'inscription avec contradiction interne d'horaire et parcours pédestre `hiking`.
- `examples/evenements-cas-durs.json` — collection de quatre événements isolés : date déduite probablement fausse (An Dro Iroise), rayon limite et nom alternatif (La Forest Orange), source communale seule (Guiclan), format duo chronométré et prix contradictoire (Plouay). Elle se valide contre `schemas/event-fixtures.schema.json`, qui référence `event.schema.json#/$defs/event` ; ce n'est pas une réponse complète.

La réponse Vannes se valide contre `schemas/event.schema.json`. Les fixtures se valident contre `schemas/event-fixtures.schema.json`. Les deux utilisent JSON Schema draft 2020-12 ; la règle sémantique date⇒incertain doit également être vérifiée.
