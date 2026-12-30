# outdoor — domaine événements

Découverte d'événements outdoor (randonnées VTT en premier, gravel si demandé) sur des sources publiques distribuées, pour agents IA. Résultats normalisés, sourcés, dédupliqués, inconnues explicites. Aucun inventaire, aucun calendrier maintenu : la découverte se fait à la demande, avec provenance.

État : **expérimental**. La précision de la procédure est testée sur des demandes réelles hors saison ; la couverture en saison reste à prouver par un retest au printemps 2027. Critère d'arrêt : couverture < 50 % en saison ⇒ domaine arrêté ou réduit. Couverture partielle assumée, aucune exhaustivité promise.

Registre de l'écosystème : https://agents.nicolasjouanno.com/llms.txt

## Contenu

- `llms.txt` — point d'entrée pour un agent qui ne lit qu'une URL.
- `skills/vtt-discovery/SKILL.md` — procédure complète : critères, familles de sources, normalisation, déduplication, états de vérification, restitution.
- `schemas/event.schema.json` — schéma v0.1.0 d'une réponse de découverte complète.
- `schemas/event-fixtures.schema.json` — schéma de validation des fixtures d'événements isolés, référencé au `$defs.event` du schéma principal.
- `examples/` — réponse complète et cas durs, chacun validable par son schéma dédié. Choix documentés dans `docs/schema-choix.md`.
- `docs/test-prototype-2026-12-30.md` — rapport du test du prototype.

## Règles

Sources publiques dans leurs conditions, aucun contournement d'anti-bot, aucun login, lecture seule. « Date à confirmer » ⇒ Incertain. Concordance d'agrégateurs ≠ indépendance des sources. Sites communaux et agendas locaux en famille de premier rang. Aucune coordonnée personnelle d'organisateur republiée.

## À trancher

- Licence du skill et du schéma.
- Base canonique de publication statique : les URL raw de ce repo pour l'instant, référencées par le registre.
- Copies du skill aux points de découverte des agents.
