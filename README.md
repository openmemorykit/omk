# OMK

OMK is an open source FiveM suite written in TypeScript. This repository is the umbrella: it holds the specification and points to the repositories where the code lives. It contains no code of its own.

## Repositories

| Repository | Role | Depends on |
| --- | --- | --- |
| [`omk-core`](https://github.com/openmemorykit/omk-core) | typed network events, convars, commands, players, payload shape guard, test fakes | nothing |
| [`omk-ui-sdk`](https://github.com/openmemorykit/omk-ui-sdk) | UI contract, validation, pure SDK | `omk-core` |
| [`omk_ui`](https://github.com/openmemorykit/omk_ui) | FiveM UI resource and its domains | `omk-ui-sdk` |
| [`omk_probe`](https://github.com/openmemorykit/omk_probe) | probe resource used to measure runtime behavior | nothing |

Dependency direction: `omk_ui` → `omk-ui-sdk` → `omk-core`.

## Status

- Milestone 0: probe resource, done.
- Milestone 1: UI contract, validation, pure SDK and UI domains, done. Its history stays in this repository, before the split into one repository per package and resource. Nothing is usable in game yet.
- Milestone 2: Vue page, browser preview and automatic captures, done (`omk_ui` 0.2.0). Nothing shows in game until milestone 3 (client and server scripts).
- Milestone 3: client and server scripts, done (`omk_ui` 0.3.0): the resource runs in game, verified on a development server.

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
| [`omk-ui-sdk`](https://github.com/openmemorykit/omk-ui-sdk) | contrat d'interface, validation, SDK pur | `omk-core` |
| [`omk_ui`](https://github.com/openmemorykit/omk_ui) | ressource FiveM d'interface et ses domaines | `omk-ui-sdk` |
| [`omk_probe`](https://github.com/openmemorykit/omk_probe) | ressource sonde servant à mesurer le comportement à l'exécution | rien |

Sens des dépendances : `omk_ui` → `omk-ui-sdk` → `omk-core`.

## État

- Jalon 0 : ressource sonde, fait.
- Jalon 1 : contrat d'interface, validation, SDK pur et domaines d'interface, fait. Son historique reste dans ce dépôt, avant le découpage en un dépôt par paquet et par ressource. Rien n'est encore utilisable en jeu.
- Jalon 2 : page Vue, aperçu navigateur et captures automatiques, fait (`omk_ui` 0.2.0). Rien ne s'affiche en jeu avant le jalon 3 (scripts client et serveur).
- Jalon 3 : scripts client et serveur, fait (`omk_ui` 0.3.0) : la ressource tourne en jeu, vérifiée sur un serveur de développement.

Les jalons sont décrits en section 1.4 de la spécification.

## Spécification

`docs/specs/2026-11-25-kit-nui-design.md`

## Licence

MIT, voir `LICENSE`.
