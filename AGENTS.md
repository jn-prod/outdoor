# AGENTS.md — domaine événements outdoor

Repo du domaine événements de l'écosystème agentique de Nicolas Jouanno, référencé par le registre https://agents.nicolasjouanno.com/llms.txt. Compétence générique de fiabilisation des recherches d'événements outdoor (VTT, trail, gravel, randonnée pédestre), France au minimum, paramétrée par discipline et zone. État : expérimental, couverture en saison à prouver (retest printemps 2027, critère d'arrêt < 50 %).

## Présent uniquement

L'arbre contient le présent du domaine : `llms.txt` (source unique, copié dans `www/` au build), `skills/discovery/SKILL.md`, `schemas/event.schema.json`, `examples/`, `www/` (racine servie par Pages sur outdoor.nicolasjouanno.com : landing, robots.txt, sitemap), `docs/`, `LICENSE`, `LICENSE-CONTENT`. Pas de code d'application, pas d'inventaire d'événements, pas de récit d'historique dans les fichiers : l'historique git conserve le passé.

## Conventions

- Les chemins `llms.txt`, `skills/discovery/SKILL.md`, `schemas/event.schema.json` et `examples/*.json` sont référencés par le registre orchestrator : ne pas les déplacer sans aligner le registre.
- Toute évolution du schéma incrémente sa version et revalide les exemples contre le schéma (JSON Schema draft 2020-12), règle sémantique date ⇒ incertain comprise.
- Provenance par champ, contradictions exposées, inconnues nommées : aucun champ inventé, aucune distance d'édition précédente transférée.
- Sources publiques dans leurs conditions : aucun contournement d'anti-bot, aucun login, lecture seule, aucune coordonnée personnelle d'organisateur.
- Aucun secret, aucune donnée personnelle dans ce repo. Les préférences de l'utilisateur restent chez lui.
- Licences déclarées : contenus (skill, docs, `llms.txt`) sous CC BY 4.0 (`LICENSE-CONTENT`), schémas et exemples JSON sous MIT (`LICENSE`).
