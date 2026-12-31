# outdoor — domaine événements

Fiabilisation générique des recherches d'événements outdoor — VTT, trail, gravel, randonnée pédestre — en France au minimum, sur des sources publiques distribuées, pour agents IA. La compétence se paramètre par discipline et par zone (rayon, commune, département, région, pays) ; la fiabilisation ne change pas : provenance par champ, états nommés, contradictions exposées, inconnues nommées. Résultats normalisés, sourcés, dédupliqués, inconnues explicites. Aucun inventaire, aucun calendrier maintenu : la découverte se fait à la demande, avec provenance.

État : **expérimental**. La précision de la procédure est testée sur des demandes réelles hors saison ; la couverture en saison reste à prouver par un retest au printemps 2027. Critère d'arrêt : couverture < 50 % en saison ⇒ domaine arrêté ou réduit. Couverture partielle assumée, aucune exhaustivité promise.

Registre de l'écosystème : https://agents.nicolasjouanno.com/llms.txt

## Contenu

- `llms.txt` — point d'entrée pour un agent qui ne lit qu'une URL, source unique à la racine, copié dans `www/` au build et servi sur https://outdoor.nicolasjouanno.com/llms.txt.
- `www/` — racine servie par Pages : landing, robots.txt, sitemap.
- `skills/discovery/SKILL.md` — skill `discovery`, procédure complète : critères par discipline et zone, familles de sources, normalisation, déduplication, états de vérification, pièges par discipline, restitution.
- `schemas/event.schema.json` — schéma v0.2.0 d'une réponse de découverte complète.
- `schemas/event-fixtures.schema.json` — schéma de validation des fixtures d'événements isolés, référencé au `$defs.event` du schéma principal.
- `examples/` — réponses complètes (Vannes VTT ; France trail, gravel et randonnée) et cas durs, chacun validable par son schéma dédié. Choix documentés dans `docs/schema-choix.md`.
- `docs/test-prototype-2026-12-30.md` — rapport du test du prototype.
- `LICENSE`, `LICENSE-CONTENT` — licences du domaine (voir Licence).

## Règles

Sources publiques dans leurs conditions, aucun contournement d'anti-bot, aucun login, lecture seule. « Date à confirmer » ⇒ Incertain. Concordance d'agrégateurs ≠ indépendance des sources. Sites communaux et agendas locaux en famille de premier rang. Aucune coordonnée personnelle d'organisateur republiée.

## Licence

Contenus (skill, docs, `llms.txt`) : Creative Commons Attribution 4.0 International (CC BY 4.0), voir `LICENSE-CONTENT`. Schémas et exemples JSON : MIT, voir `LICENSE`.

## À trancher

- Base canonique de publication statique : les URL raw de ce repo pour l'instant, référencées par le registre.
- Copies du skill aux points de découverte des agents.
