# Continuité vtt.bzh → outdoor — domaine événements

Ce repo, anciennement `www-vtt-bzh`, a été renommé `outdoor` et désarchivé par Nicolas Jouanno le 30 décembre 2026. Il devient le repo du domaine événements outdoor de son écosystème agentique (nutrition sans gluten, entraînement, événements outdoor), référencé par le registre [agents.nicolasjouanno.com](https://agents.nicolasjouanno.com/llms.txt). L'historique est conservé tel quel : il porte la connaissance des sources et des organisateurs accumulée par le calendrier vtt.bzh.

La nouvelle couche du domaine — découverte d'événements pour agents IA — s'ajoute à côté de l'existant, sans le modifier : le monorepo historique (site Jekyll `www/`, packages, Supabase) n'est ni effacé ni refactoré par cette arrivée. Ce qui en adviendra (site, soumission d'événements, edge functions) reste à décider séparément.

Découverte d'événements outdoor (randonnées VTT en premier, gravel si demandé) sur des sources publiques distribuées, pour agents IA. Résultats normalisés, sourcés, dédupliqués, inconnues explicites. **Aucun inventaire, aucun calendrier maintenu** : la découverte est une lecture, pas une base de données. C'est le déplacement par rapport à vtt.bzh : on ne maintient plus l'agenda, l'agent découvre à la demande, avec provenance.

## État : expérimental

Précision de la procédure testée sur 10 demandes réelles hors saison (30 décembre 2026, voir `docs/test-prototype-2026-12-30.md`) : aucun faux positif présenté comme confirmé, couverture 9/10 candidats. Couverture en saison à prouver par un retest au printemps 2027 ; critère d'arrêt : couverture < 50 % en saison ⇒ domaine arrêté ou réduit. Couverture partielle assumée, aucune exhaustivité promise.

## Contenu

- `llms.txt` — point d'entrée pour un agent qui ne lit qu'une URL.
- `skills/vtt-discovery/SKILL.md` — la procédure complète : critères, familles de sources, normalisation, déduplication, états de vérification, restitution. Règles dures : sources publiques dans leurs conditions, aucun contournement d'anti-bot, aucun login, lecture seule, « date à confirmer » ⇒ Incertain, concordance d'agrégateurs ≠ indépendance, sites communaux en famille de premier rang.
- `schemas/event.schema.json` — schéma v0.1.0 d'une réponse de découverte (critères, couverture toujours partielle, provenance par champ, nature de la date, statut jamais déduit, contradictions exposées, inconnues nommées). Choix documentés dans `docs/schema-choix.md`.
- `examples/` — exemples réels validés contre le schéma (réponse complète, cas durs).

## À trancher avant publication

- Licence du skill et du schéma (modèle gluten : CC BY données, MIT code ?). Le repo historique est sous MIT (`package.json`).
- Base canonique de publication statique : pour l'instant les URL raw du repo (`raw.githubusercontent.com/jn-prod/outdoor/main/…`), que le registre référence ; GitHub Pages ou sous-domaine seulement si le domaine devient une référence citée, avec alignement du `$id` du schéma et des URL du `llms.txt`.
- Copies du skill aux points de découverte des agents (`.agents/skills/`, `.claude/skills/`), générées et testées à l'identique, modèle gluten.
