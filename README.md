# OMK

OMK is an open source FiveM suite written in TypeScript. This repository is the umbrella: it holds the specification and points to the repositories where the code lives. It contains no code of its own.

## Repositories

| Repository | Role | Depends on |
| --- | --- | --- |
| [`omk-core`](https://github.com/openmemorykit/omk-core) | typed network events, convars, commands, players, payload shape guard, test fakes | nothing |
| [`omk-ui-sdk`](https://github.com/openmemorykit/omk-ui-sdk) | UI contract, validation, SDK for TypeScript resources | `omk-core` |
| [`omk_ui`](https://github.com/openmemorykit/omk_ui) | FiveM UI resource and its domains, Lua SDK | `omk-ui-sdk` |
| [`omk-examples`](https://github.com/openmemorykit/omk-examples) | guide "create a menu from scratch" and the same example menu in Lua and in TypeScript | `omk_ui`, `omk-ui-sdk` |
| [`omk_access`](https://github.com/openmemorykit/omk_access) | server access: whitelist and connection queue with priorities, managed in game with `omk_ui`; optional ESX bridge and MySQL storage | `omk-core`, `omk-ui-sdk` |
| [`omk_probe`](https://github.com/openmemorykit/omk_probe) | probe resource used to measure runtime behavior | nothing |

Dependency direction: `omk_ui` → `omk-ui-sdk` → `omk-core`.

## Status

- Milestone 0: probe resource, done.
- Milestone 1: UI contract, validation, pure SDK and UI domains, done. Its history stays in this repository, before the split into one repository per package and resource. Nothing is usable in game yet.
- Milestone 2: Vue page, browser preview and automatic captures, done (`omk_ui` 0.2.0). Nothing shows in game until milestone 3 (client and server scripts).
- Milestone 3: client and server scripts, done (`omk_ui` 0.3.0): the resource runs in game, verified on a development server.
- Milestone 4: TypeScript and Lua SDKs, guide and examples, done (`omk_ui` 0.4.0, `omk-ui-sdk` 0.3.1, `omk-examples` 0.1.0): another resource builds a menu without HTML, verified in game.
- Milestone 5: server access, done (`omk_access` 0.1.0, `omk_ui` 0.4.1, `omk-ui-sdk` 0.3.2, `omk-core` 0.3.0, `omk-examples` 0.1.1): whitelist and connection queue with priorities, managed in game, verified on a development server.
- Milestone 6: bridges and walking, done (`omk_access` 0.2.0, `omk_ui` 0.5.0, `omk-ui-sdk` 0.4.0, `omk-core` 0.4.0, `omk-examples` 0.1.2): walking with a panel open on a gamepad, ESX bridge (admin rights and queue levels by group), MySQL storage and a connection card for the queue, verified on a development server.

Milestones are described in section 1.4 of the specification.

## Specification

`docs/specs/2026-11-25-kit-nui-design.md`

## License

MIT, see `LICENSE`.

---

# OMK (français)

OMK est une suite FiveM open source écrite en TypeScript. Ce dépôt est le dépôt-chapeau : il contient la spécification et renvoie vers les dépôts où vit le code. Il ne contient aucun code.

## Dépôts

| Dépôt | Rôle | Dépend de |
| --- | --- | --- |
| [`omk-core`](https://github.com/openmemorykit/omk-core) | évènements réseau typés, convars, commandes, joueurs, garde de forme des données, faux de test | rien |
| [`omk-ui-sdk`](https://github.com/openmemorykit/omk-ui-sdk) | contrat d'interface, validation, SDK pour les ressources TypeScript | `omk-core` |
| [`omk_ui`](https://github.com/openmemorykit/omk_ui) | ressource FiveM d'interface et ses domaines, SDK Lua | `omk-ui-sdk` |
| [`omk-examples`](https://github.com/openmemorykit/omk-examples) | guide « créer un menu de zéro » et le même menu d'exemple en Lua et en TypeScript | `omk_ui`, `omk-ui-sdk` |
| [`omk_access`](https://github.com/openmemorykit/omk_access) | accès au serveur : liste blanche et file d'attente avec priorités, gérées en jeu avec `omk_ui` ; pont ESX et stockage MySQL facultatifs | `omk-core`, `omk-ui-sdk` |
| [`omk_probe`](https://github.com/openmemorykit/omk_probe) | ressource sonde servant à mesurer le comportement à l'exécution | rien |

Sens des dépendances : `omk_ui` → `omk-ui-sdk` → `omk-core`.

## État

- Jalon 0 : ressource sonde, fait.
- Jalon 1 : contrat d'interface, validation, SDK pur et domaines d'interface, fait. Son historique reste dans ce dépôt, avant le découpage en un dépôt par paquet et par ressource. Rien n'est encore utilisable en jeu.
- Jalon 2 : page Vue, aperçu navigateur et captures automatiques, fait (`omk_ui` 0.2.0). Rien ne s'affiche en jeu avant le jalon 3 (scripts client et serveur).
- Jalon 3 : scripts client et serveur, fait (`omk_ui` 0.3.0) : la ressource tourne en jeu, vérifiée sur un serveur de développement.
- Jalon 4 : SDK TypeScript et Lua, guide et exemples, fait (`omk_ui` 0.4.0, `omk-ui-sdk` 0.3.1, `omk-examples` 0.1.0) : une autre ressource construit un menu sans HTML, vérifié en jeu.
- Jalon 5 : accès au serveur, fait (`omk_access` 0.1.0, `omk_ui` 0.4.1, `omk-ui-sdk` 0.3.2, `omk-core` 0.3.0, `omk-examples` 0.1.1) : liste blanche et file d'attente avec priorités, gérées en jeu, vérifiées sur un serveur de développement.
- Jalon 6 : ponts et marche, fait (`omk_access` 0.2.0, `omk_ui` 0.5.0, `omk-ui-sdk` 0.4.0, `omk-core` 0.4.0, `omk-examples` 0.1.2) : marche panneau ouvert à la manette, pont ESX (droits d'administration et niveaux de file par groupe), stockage MySQL et carte de connexion de la file, vérifiés sur un serveur de développement.

Les jalons sont décrits en section 1.4 de la spécification.

## Spécification

`docs/specs/2026-11-25-kit-nui-design.md`

## Licence

MIT, voir `LICENSE`.
