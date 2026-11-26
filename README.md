# OMK

OMK is an open source FiveM suite written in TypeScript.

## Status

Milestone 1: UI contract, validation, pure SDK and UI domains, on top of typed events, convars, commands and players. Nothing is usable in game yet.

## Layout

- `packages/core`: typed network events, convars, commands, players, payload shape guard and test fakes
- `packages/ui`: UI contract, validation, pure SDK
- `resources/ui`: UI resource and domains
- `probe/`: probe resource used to measure runtime behavior
- `tools/`: build and typecheck scripts
- `docs/`: specifications

## Commands

Node and npm are not required on the host. Run everything in Docker:

```sh
docker run --rm -v "$PWD":/app -w /app -e HOME=/tmp node:22-alpine sh -c 'npx -y npm@11.21.3 ci && npm run check'
```

Or step by step inside the container: `npx -y npm@11.21.3 ci`, then `npm run check`.

## License

MIT, see `LICENSE`. Third-party notices: `THIRD_PARTY.md`.

---

# OMK (français)

OMK est une suite FiveM open source écrite en TypeScript.

## État

Jalon 1 : contrat d'interface, validation, SDK pur et domaines d'interface, sur des évènements typés, convars, commandes et joueurs. Rien n'est encore utilisable en jeu.

## Arborescence

- `packages/core` : évènements réseau typés, convars, commandes, joueurs, garde de forme des données et faux de test
- `packages/ui` : contrat d'interface, validation, SDK pur
- `resources/ui` : ressource d'interface et domaines
- `probe/` : ressource sonde servant à mesurer le comportement à l'exécution
- `tools/` : scripts de construction et de vérification des types
- `docs/` : spécifications

## Commandes

Node et npm ne sont pas nécessaires sur la machine hôte. Tout se lance dans Docker :

```sh
docker run --rm -v "$PWD":/app -w /app -e HOME=/tmp node:22-alpine sh -c 'npx -y npm@11.21.3 ci && npm run check'
```

Ou pas à pas dans le conteneur : `npx -y npm@11.21.3 ci`, puis `npm run check`.

## Licence

MIT, voir `LICENSE`. Mentions des logiciels tiers : `THIRD_PARTY.md`.
