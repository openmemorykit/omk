# Kit d'interface NUI : spécification de conception

Date : 25/11/2026. Statut : **validée par le mainteneur le 25/11**, sur la page de choix « Spec du kit NUI » : les 8 sections « ok » sans commentaire, les 13 questions tranchées (option A partout, section 10), aucune des 28 décisions de la section 9 contestée. Les commentaires de Q8 et de Q10 sont intégrés (1.3, 1.4, 5.2, 6.3, 6.5, 6.8, 8.1, 8.4, 8.5). La forme de la sonde et les questions S6 et S9 sont précisées par le plan du jalon 0 (8.7) ; ces ajouts et les décisions du jalon 0 sont acceptés le 25/11 (section 10). Le tutoiement des demandes en jeu est décidé le 26/11 (section 10, « Page de suite du jalon 0 »). Les versions de travail antérieures (v2 et v3) ne sont pas publiées. Le jalon 3 (script client et script serveur de `omk_ui`, adaptateurs testés par faux globaux) est codé et la ressource a passé sa première session en jeu le 28/11 (8.8, « Résultats de la session du 28/11 ») : ses écarts avec cette spec sont reportés dans les sections touchées et résumés en section 10 (« Plan du jalon 3 : reports ») ; le jalon 0 a son plan (document de travail, non publié). La sonde a tourné en jeu le 26/11 : ses résultats sont reportés dans les sections touchées et résumés en 8.7 (« Résultats du jalon 0 »). Les quatre points qu'elle laissait à trancher l'ont été le 26/11 (section 10, « Fin du jalon 0 ») ; la session complémentaire de la sonde (26/11) a conclu la mesure du coût de `safeParse` dans le V8 du jeu (4.4, D24) et rendu un verdict partiel sur l'essai de 249 avec `keepInput` à `false` (5.2) : la touche N arrive au jeu en modalité clavier, pas en modalité manette (le 249 n'est passé que lorsque le clavier était la dernière entrée et venait de N), et la transmission de la voix n'a pas pu être jugée. Ce point reste un écart ouvert, à vérifier avec le chat vocal actif (8.7). La page Vue du jalon 2 (26/11) a tranché des écarts avec cette spec : ils sont reportés dans les sections touchées et résumés en section 10 (« Plan du jalon 2 : reports »). Le jalon 4 (adaptateur FiveM du SDK TS, SDK Lua, dépôt d'exemples et guide « créer un menu de zéro ») est codé et essayé en jeu le 29/11 (8.8, « Résultats de la session du 29/11 ») : ses écarts avec cette spec sont reportés dans les sections touchées et résumés en section 10 (« Plan du jalon 4 : reports »). Le jalon 5 (`omk_access` : liste blanche et file d'attente à la connexion, vérifications en jeu restantes de 8.8, restes du jalon 4) est codé et essayé en jeu les 29 et 30/11 (8.8, « Résultats de la session du 30/11 ») : ses écarts avec cette spec sont reportés dans les sections touchées et résumés en section 10 (« Plan du jalon 5 : reports »). Le jalon 6 (marche à pied avec un panneau ouvert, pont ESX, stockage MySQL et carte de connexion d'`omk_access`, dette du jalon 5, cause de l'erreur « message origin ») est codé et essayé en jeu le 03/12 (8.8, « Résultats de la session du 03/12 ») : ses écarts avec cette spec sont reportés dans les sections touchées et résumés en section 10 (« Plan du jalon 6 : reports »).
Nom choisi le 25/11 : OMK (Open Memory Kit), soit `omk` partout (ressource `omk_ui`, paquets `@openmemorykit/core` et `@openmemorykit/ui`).

Sources des décisions déjà prises (non rediscutées ici) :
- documents de travail du mainteneur, non publiés : pages de décision, analyse et relecture des natives, brief et maquettes des pistes 1 (liste latérale, la base) et 2 (radial), relecture croisée de la version 1 et contre-vérification de la version 2.

Leçons reprises de l'existant :
- un premier projet existant du mainteneur, non publié : store à réducteur hors des composants, gestes traduits en intentions, validateurs partagés page/serveur (`src/ui/checks.js`, `src/shared/validation/primitives.js`) qui renvoient des listes `{ path, message }`, adaptateurs testés par faux globaux, journal lisible par une commande de trace en jeu ;
- un deuxième projet existant, non publié : TS strict, un `tsconfig` par côté, `lib` et `target` en ES2020 pour ce qui tourne en jeu, esbuild, Vitest, pont NUI derrière une interface avec une version FiveM et une version d'aperçu, `config.lua` lu par un export Lua ;
- un troisième projet existant, non publié : aperçu navigateur par états (`?state=`) ;
- mémoire des constats en jeu (les deux premiers projets) : tout ce qui touche au client réel se vérifie en jeu, et la ressource doit répondre seule aux questions de débogage.

Conventions de lecture :
- **Choix** signale une décision de bas niveau prise dans cette spec. Chacune renvoie à sa ligne dans la section 9 (« → D12 ») ; aucune n'a été contestée le 25/11. Une décision de produit, de visuel ou de convention renvoie à la section 10 (« → Q3 »), où figure ce que le mainteneur a retenu le 25/11, avec son commentaire.
- **→ S4** renvoie à une question de la ressource sonde du jalon 0 (8.7). Les réponses relevées en jeu le 26/11 sont reportées à chaque renvoi ; un point resté ouvert après la session complémentaire le dit et renvoie à 8.7, « Résultats du jalon 0 ».
- Ce document emploie une forme neutre (actions à l'infinitif) et ne s'adresse à personne. Les demandes posées en jeu pendant la sonde et les vérifications tutoient aussi (décision du 26/11, section 10, à la place du vouvoiement d'une convention antérieure) ; elles s'écrivent au moment de les poser, dans un message à part. Ici, les actions demandées sont à l'infinitif.

---

## 1. Objectif et périmètre

### 1.1 Objectif

Une ressource FiveM unique, `omk_ui`, possède la seule page NUI de la suite. Les autres ressources décrivent leurs écrans en données typées (menus, formulaires, notifications, confirmations, invites) et reçoivent les réponses du joueur par un appel d'export. Tout se pilote au clavier, à la souris et à la manette, avec une seule touche d'entrée (F1, ou appui long sur Back/View).

Le premier consommateur est la **whitelist**. La v1 est finie quand la whitelist peut, sans écrire une ligne de HTML :
- ouvrir son panneau depuis le radial ;
- lister les joueurs autorisés (badge d'état, valeur à droite), par pages au-delà d'une taille qu'elle choisit (4.8) ;
- en ajouter un par un identifiant saisi au clavier virtuel, validé côté page puis côté serveur ;
- en retirer un après confirmation ;
- activer ou couper la whitelist par un interrupteur ;
- notifier le résultat.

**Fait au jalon 5 (01/12).** La v1 du kit est finie avec `omk_access`, première ressource consommatrice complète du kit (dépôt public `omk_access`, version 0.1.0, 2.1). Elle fait tout ce qui précède et y ajoute une file d'attente à la connexion avec des priorités : quand le serveur est plein, un joueur admis attend sur l'écran de connexion, avec sa position, son niveau et le temps écoulé, mis à jour toutes les 5 s. Le niveau de priorité est choisi par l'administrateur (convar `omk_access_priorities`) et posé joueur par joueur, en jeu par un élément « cycle » sur la fiche du joueur ou par la console. La liste blanche et la file sont coupées par défaut, s'activent chacune par leur interrupteur (ou la console) et agissent à la connexion, avant tout personnage d'un cadre de jeu. Un seul droit d'administration, `omk_access.admin`, est revérifié par le serveur à chaque requête (3.8). Les fiches sont dans le KVP du serveur, derrière un port `AccessRepository` (un adaptateur MySQL s'y est ajouté au jalon 6, avec le pont ESX). La ressource est écrite en TS avec la structure en couches complète des deux côtés (domaine, application, infrastructure, 2.6) : elle est l'exemple de référence d'une ressource de taille réelle (4.7). Le point 20 de 8.8 est passé avec elle, côté consommateur (8.8, « Résultats de la session du 30/11 »).

**Fait au jalon 6 (03/12).** `omk_access` passe en 0.2.0 : un pont ESX, un stockage MySQL des fiches par `oxmysql` (le KVP reste le défaut) et une carte de connexion dessinée pour la file (3.8). La marche à pied avec un panneau ouvert, à la manette seule, est ajoutée à `omk_ui` 0.5.0 (5.2). Le jalon solde aussi la dette du jalon 5 (une seule `printable`, 2.3) et la cause de l'erreur « message origin » (3.8). Essai en jeu : 8.8, « Résultats de la session du 03/12 ».

### 1.2 Périmètre v1

| Élément | Ce que la v1 couvre |
|---|---|
| Radial | Sélection par angle du stick ou de la souris, aiguille, secteurs à la croix, sous-anneau de 2 niveaux au maximum, centre qui décrit l'entrée visée (nom, phrase, chemin). Entrées fournies par les ressources, 2 par ressource au plus, triées par ressource (→ Q9). |
| Panneau liste | Colonne latérale dense, une ligne = une action, 10 lignes visibles, compteur « 3/12 », ligne active pleine couleur d'accent, lignes désactivées atteignables avec leur raison. Jusqu'à 1 000 éléments ; au-delà, pagination par la ressource (4.8). |
| Sous-panneaux | Empilés sur la colonne (clavier virtuel, confirmation), jamais au centre de l'écran. |
| Sélecteur ‹ › | Gauche/droite change la valeur, Valider avance d'un cran. |
| Interrupteur | Valider bascule, gauche/droite posent la valeur. |
| Champ texte et clavier virtuel | Une ligne. Clavier virtuel en trois couches (lettres, accents et chiffres, symboles), limite de caractères tenue, saisie physique directe au clavier, formats fermés vérifiés dans la page (4.2). |
| Notifications | 4 tons (info, succès, avertissement, erreur), pile de 4 visibles et file de 20, clé de dédoublonnage, affichées sans focus. |
| Modale de confirmation | Sous-panneau à deux choix, variante « danger ». Utilisable seule ou attachée à une action. |
| Invite « Maintenir [E] » | Appui simple ou maintien avec anneau de progression, sans focus NUI, position fixe. |
| Formulaire avec validation | Panneau de type formulaire : règles déclaratives vérifiées dans la page, puis réponse asynchrone de la ressource (erreurs par champ, message global). |
| Légende des touches | Toujours visible en bas du panneau actif, glyphes clavier et manette (Xbox ou PlayStation). |
| Jeu de glyphes | Xbox ou PlayStation, choisi par le joueur par une commande, gardé en KVP. C'est le seul réglage du joueur (→ Q10). |
| Langues | Français et anglais, fichiers de traduction complétables par les serveurs. |
| Personnalisation serveur | Accent, côté des panneaux, échelle (→ Q5), police parmi une liste de 2 familles (→ Q12), logo. |
| Outillage | Journal activable, commandes console, état lisible depuis le serveur, comptes rendus des clients, aperçu navigateur, captures. |

### 1.3 Hors v1

Retirés de la version 1 de cette spec après relecture, un par ligne pour la suite :
- zone de texte multiligne (`TextItem.multiline`, touche « nouvelle ligne », `<textarea>`) : « Zone de texte » n'est pas dans les 10 composants décidés (→ D6) ;
- saisie numérique (`InputMode.Numeric`, pavé numérique, règle `NumberRange`) : « Nombre et pavé » n'est pas dans les 10 composants décidés (→ D7) ;
- rôle `scroll` du stick droit : aucun usage en v1 ;
- panneau de préférences du joueur, son entrée radiale, la taille du texte et les animations réduites réglées par le joueur (`prefers-reduced-motion` reste respecté) (→ Q10) ;
- expressions régulières fournies par les ressources (`PatternRule`) : remplacées par des formats fermés (→ D26) ;
- mode strict (`omk_ui_strict`), adaptateur `upgradeV1ToV2`, commande `omk_ui stick`, scénario `all-states`, réglage `radial.order` : rien ne les demande en v1 ;
- publication npm de `@openmemorykit/ui` et de `@openmemorykit/core` : une ressource consommatrice (la whitelist, les exemples du jalon 4) prend le SDK par une dépendance git étiquetée (`github:openmemorykit/omk-ui-sdk#v0.3.x`), jamais par un espace de travail (→ D19, 2.2).

Hors v1 depuis le départ :
- composants : case à cocher, boutons radio, nombre avec stepper, curseur, couleur, liste déroulante, onglets dans un panneau, long texte défilant, barre de progression, info-bulle ;
- recherche dans une liste ;
- vues sur mesure enregistrées dans la page commune (modèle C), par exemple l'éditeur d'itinéraire d'un projet existant. Le format déclaratif v1 ne doit pas l'empêcher plus tard ; rien n'est préparé pour ;
- invite ancrée sur une entité ou une position du monde (→ D12) ;
- se déplacer pendant qu'un panneau est ouvert : hors v1 ; ajouté au jalon 6, à la manette seule (5.2, → Q8, option D) ; au clavier et à la souris, le panneau reste immobile ;
- sons, thème clair, langue choisie par le joueur (→ D18), HUD permanent (jauges, statut) ;
- API serveur au-delà de `notify` (pas de menu ouvert directement par le serveur).

### 1.4 Jalons de construction

0. **Ressource sonde** jetable (8.7) : elle établit les faits FiveM dont dépend le domaine (focus et `keepInput`, manette avec le focus, menu pause, caméra au relâchement de Back, portée de `IsNuiFocused`, niveau ES et coût de validation dans le V8 client, appels entre ressources, rechargement de la page, gestionnaire Lua qui cède la main). Ses réponses sont reportées dans cette spec avant la première ligne du kit (→ D30) : fait le 26/11 (8.7, « Résultats du jalon 0 »). Les quatre points à trancher l'ont été le 26/11 (section 10) ; la session complémentaire du 26/11 a conclu la mesure de `safeParse` ; l'essai de la voix reste un écart ouvert (8.7).
1. Dépôt, outillage, `@openmemorykit/ui` (schémas, normalisation, SDK pur), `@openmemorykit/core` et domaines, en TDD.
2. Page Vue dans l'aperçu navigateur, avec les scénarios de la whitelist et les captures.
3. Client et serveur de `omk_ui` (entrées, focus, registre, journal, commandes), adaptateurs testés par faux globaux. Fait côté code le 27/11 et vérifié en jeu le 28/11 sur le serveur de dev, avec les démos de 7.3 (8.8, « Résultats de la session du 28/11 ») : 22 points validés, la voix non jugée ; les écarts restants sont renvoyés au jalon 5 (section 10, « Plan du jalon 3 : reports »).
4. Adaptateur FiveM du SDK TS (`omk-ui-sdk` 0.3.x), SDK Lua (`omk_ui/lib/client.lua`), restes du jalon 3, guide « créer un menu de zéro » et deux ressources d'exemple, l'une en Lua et l'autre en TS, qui font le même menu (`omk-examples`, 2.1). **Fait** : SDK TS et Lua, guide et exemples, codés le 28 et le 29/11 et vérifiés en jeu le 29/11 sur le serveur de dev, avec les deux exemples (8.8, « Résultats de la session du 29/11 ») : les points 20 et 21 de 8.8 sont passés côté consommateur. Versions du jalon : `omk_ui` 0.4.0, `omk-ui-sdk` 0.3.1, `omk-examples` 0.1.0. Les écarts de la session sont reportés dans 3.8, 4.5, 4.6 et 8.8 (section 10, « Plan du jalon 4 : reports »).
5. Vérifications en jeu (8.8), puis branchement de la whitelist, devenue `omk_access` (liste blanche et file d'attente). La part de 8.8 qui n'exige ni ressource consommatrice ni second joueur est faite au jalon 3 ; le reste (consommateur, résolutions, `resmon`, minuteurs d'expiration, journal d'un second client) est fait au jalon 5 : `omk_access` 0.1.0, `omk_ui` 0.4.1, `omk-examples` 0.1.1, `omk-ui-sdk` 0.3.2 et `omk-core` 0.3.0, codés et essayés en jeu les 29 et 30/11 (8.8, « Résultats de la session du 30/11 »). Seule la voix (point 16) n'est pas jugée : un second client lancé sur le même PC ne la fait pas entendre, elle est reportée à une session à plusieurs joueurs, après le jalon 6. **Statut : fait (01/12).** Les écarts sont reportés dans les sections touchées (section 10, « Plan du jalon 5 : reports »).
6. Dette du jalon 5, marche à pied avec un panneau ouvert et ponts d'`omk_access` (plan du 01/12, document de travail non publié) : une seule `printable` stricte et le limiteur dans `omk-core`, repli `CancelEvent` de la barrière, Minor et Nit du jalon 5, cause puis correctif de l'erreur « message origin » (3.8) ; marche à pied panneau ouvert à la manette seule (Q8, option D : croix pour naviguer, blocage sélectif, légende adaptée ; active par défaut, convar `omk_ui_walk`, 5.2) ; dans `omk_access` : pont ESX (droits d'administration et niveau de la file par groupe ESX, port neutre prêt pour QBCore et Qbox), adaptateur MySQL des fiches par `oxmysql` (KVP par défaut, commande de copie) et carte de connexion de la file (`deferrals.presentCard`, texte en repli) (3.8). Versions : `omk-core` 0.4.0, `omk-ui-sdk` 0.4.0, `omk_ui` 0.5.0, `omk_access` 0.2.0, `omk-examples` 0.1.2. Codé du 01 au 03/12 et essayé en jeu le 03/12 (8.8, « Résultats de la session du 03/12 »), sauf le repli `CancelEvent`, qui n'est pas vérifiable en jeu (3.8). Restent après, au jalon 7 : voix à plusieurs (point 16), niveaux par rôles Discord, migration des ressources existantes, QBCore et Qbox essayés en jeu. **Statut : fait (03/12).** Les écarts sont reportés dans les sections touchées (section 10, « Plan du jalon 6 : reports »).

Précision du 26/11 (plan du jalon 1) : les domaines purs du client, du serveur et de la page (`client/domain`, `server/domain`, `page/domain`, avec `protocol` et `shared`) font partie du jalon 1 ; le jalon 3 ne fait plus que les adaptateurs et le câblage (application, infrastructure, `main.ts`).

Précision du 26/11 (plan du jalon 2) : le découpage en un dépôt par paquet et par ressource précède la page ; la page n'est pas essayée en jeu au jalon 2, faute de script client pour lui envoyer un `Boot` : son premier passage en jeu est au jalon 3.

Précision du 28/11 (plan du jalon 4) : le jalon 4 solde aussi les restes du jalon 3 classés « jalon 4 » (code, protocole, adaptateurs, outillage, page), dont `omk_ui:ready` émis au premier `Boot` seulement (4.5). Sa session en jeu (29/11) passe les points 20 et 21 de 8.8 côté consommateur avec les deux exemples ; la whitelist du jalon 5 n'a donc plus à les passer.

Précision du 28/11 (plan du jalon 3) : la session en jeu a lieu au jalon 3, avec les démos de 7.3 rejouées par le vrai script client, sans ressource consommatrice. Les points de 8.8 qui demandent une ressource consommatrice ou un second joueur restent au jalon 5.

Fait au jalon 6 : la marche à pied avec un panneau ouvert (Q8, option D : A plus la marche, la croix seule pour naviguer, blocage sélectif des contrôles, légende adaptée), à la manette seule (5.2).

---

## 2. Organisation du dépôt

### 2.1 Arborescence

Sept dépôts publics sur GitHub (organisation `openmemorykit`), licence MIT, un par paquet et par ressource, sauf `omk-examples` (découpage du 26/11, section 10) : `omk` (dépôt-chapeau : README, `LICENSE`, `docs/specs` et `docs/plans`), `omk-core` (`@openmemorykit/core`), `omk-ui-sdk` (`@openmemorykit/ui`), `omk_ui` (la ressource), `omk_access` (jalon 5 : liste blanche et file d'attente, première ressource consommatrice complète, en couches), `omk_probe` (sonde du jalon 0, archivable : 8.8 est passé au jalon 5, sauf l'essai de voix, qui se refait avec `omk_ui` lui-même, 5.2) et `omk-examples` (jalon 4 : le guide « créer un menu de zéro » et deux ressources d'exemple, `omk_example_lua` et `omk_example_ts`). `omk-examples` est une **exception assumée** à la règle « un dépôt par ressource » (→ Q1, option A du plan du jalon 4) : ce sont des exemples à lire et à copier, pas des ressources à installer en production ; le guide et le code restent côte à côte, avec une seule CI. Les exemples sont déployés sur le serveur de dev par un dépôt privé de déploiement, distinct de celui d'`omk_ui`, pour qu'un changement d'exemple ne redéploie pas le kit. Les dépendances entre dépôts sont des dépendances git étiquetées (`github:openmemorykit/omk-core#v0.1.0`), jamais des paquets npm (D19). L'historique de chaque dossier est conservé dans son nouveau dépôt.

```
omk/                         dépôt-chapeau : README, LICENSE, docs/{specs,plans}
omk-core/                    @openmemorykit/core (2.3)
└─ src/{shared,client,server,testing}
omk-ui-sdk/                  @openmemorykit/ui, dépend de omk-core
├─ fixtures/                 vocabularies.json et sdk-scenarios/*.json, lus par les tests des deux SDK (4.6)
└─ src/
   ├─ contract/              vocabulaires et schémas (4.2), kit-link.ts (constantes du lien avec le kit, 4.5)
   ├─ validation/            normalisation, traduction des erreurs (4.4)
   └─ sdk/
      ├─ index.ts            entrée « ./sdk » : réexporte core et fivem
      ├─ core/               SDK pur : gestionnaires, promesses, réenregistrement (4.6)
      └─ fivem/              adaptateur KitGateway : exports, natives, createUiClient (4.6)
omk_probe/                   ressource sonde du jalon 0 (8.7), archivable après 8.8
omk_access/                  liste blanche et file d'attente (jalon 5), dépend de omk-ui-sdk et de omk-core
├─ locales/                  en.json et fr.json, importés par esbuild dans les deux scripts
├─ src/{shared,client,server}   couches domain, application, infrastructure et main.ts, des deux côtés (2.6)
└─ omk_access/               dossier livré ; dist/ non versionné
omk-examples/                guide et exemples (jalon 4)
├─ docs/                     create-a-menu.md et creer-un-menu.md
├─ omk_example_lua/          menu « Notes » en Lua, par OmkUi
├─ omk_example_ts/           le même menu en TS, par createUiClient ; dist/ non versionné
└─ src/omk_example_ts/       client, server, shared
omk_ui/                      la ressource : dépôt de travail et dossier livré
├─ package.json              scripts (2.5), dépendances git étiquetées vers omk-core et omk-ui-sdk
├─ package-lock.json
├─ tsconfig.base.json        et tsconfig.{pure,page,test,test.page}.json (2.6)
├─ eslint.config.js          règles de couches et de compatibilité (2.6, 8.4)
├─ vite.config.ts, vitest.config.ts
├─ .browserslistrc           chrome 103 (8.4)
├─ index.html                point d'entrée de la page
├─ LICENSE                   MIT
├─ THIRD_PARTY.md            polices (OFL), icônes Lucide (ISC), valibot (MIT)
├─ src/
│  ├─ shared/config/         schéma et validation de config.lua, appelés des deux côtés
│  ├─ client/{domain,application,infrastructure}
│  ├─ server/{domain,application,infrastructure}
│  ├─ page/{domain,application,infrastructure,components,theme,i18n}
│  │  └─ application/views/  vues calculées pour les composants (3.3)
│  ├─ protocol/              messages entre script client et page (3.7)
│  └─ env.d.ts               déclaration des fichiers `*.vue`
├─ test/                     miroir de src/ et de preview/
├─ preview/                  aperçu navigateur : scenarios/, runtime/, input/, shell/ (8.6)
├─ tools/                    fonts, sizes, css-guard, version, zip, release, typecheck, capture (.mjs avec leur .d.mts), eslint-rules/
├─ .public/                  polices copiées par tools/fonts.mjs ; non versionné
├─ .preview-dist/            build d'aperçu ; non versionné
└─ omk_ui/                   dossier livré tel quel aux serveurs (2.4)
```

Le dossier livré porte le nom de la ressource, comme pour toute ressource FiveM : un serveur copie `omk_ui/` dans `resources/` et rien d'autre. Le dossier `omk_ui/` du dépôt `omk_ui` n'est pas la ressource complète tant que `web/` n'est pas construit (2.4).

### 2.2 Gestionnaire de paquets

Décidé le 25/11 (→ Q7, option A) : espaces de travail npm, comme dans les projets existants du mainteneur, avec `package-lock.json` versionné et `npm ci` en CI. Le risque des dépendances fantômes (un paquet qui importe ce qu'il n'a pas déclaré marche quand même chez npm) reste faible tant que rien n'est publié (D19). **Repris le 26/11** (jalon 2, section 10) : un dépôt par paquet et par ressource remplace les espaces de travail. Chaque dépôt a son `package-lock.json` versionné et son `npm ci` en CI ; les dépôts se consomment par dépendance git étiquetée (`github:openmemorykit/omk-core#v0.1.0`), sans publication sur npm : D19 tient. Monter une étiquette est un commit à part dans le dépôt qui consomme. Au jalon 4, une ressource consommatrice (les exemples, puis `omk_access` au jalon 5, qui monte `#v0.3.1` en `#v0.3.2`) dépend de `@openmemorykit/ui` par `github:openmemorykit/omk-ui-sdk#v0.3.x` (la dernière étiquette publiée), jamais par un espace de travail ; son verrou garde l'adresse en `git+https`, jamais `git+ssh`.

Rien n'est installé sur la machine : tout passe par `docker run --rm --user $(id -u):$(id -g) -e HOME=/tmp -v <dépôt>:/w -w /w node:22 …` (Node n'est pas installé sur l'hôte, et `docker compose` est inutilisable). L'installation et tout ce qui lance Node, Vite ou Rollup se font dans `node:22` (Debian), pas dans `node:22-alpine` : les dépendances `@openmemorykit/*` sont des dépendances git, que npm ne sait installer qu'avec git, absent d'alpine ; l'image Debian avec `--user` évite aussi un `node_modules` appartenant à root. Les `node_modules` sont donc glibc ; le conteneur Playwright ne fait que servir et capturer (8.5). `node:22-alpine` ne sert qu'à lire la version d'un paquet (`npm view`).

### 2.3 Paquets communs

**`@openmemorykit/core`** : services du runtime partagés par plusieurs ressources. Liste décidée : évènements, pont NUI, KVP, state bags, commandes, convars, ticks, joueurs et identifiants (comparés par égalité stricte du type, `type + ':'`), faux de test qui sérialisent comme msgpack. Règle d'entrée : une brique n'y entre qu'à son 2e usage réel.

Le contenu de `core` en v1 et la place du pont NUI sont décidés le 25/11 (→ Q2, option A) : le critère « le kit **et** la whitelist s'en servent », appliqué à la lettre.

| Module | Contenu | Usages en v1 |
|---|---|---|
| `shared/events` | carte d'évènements typée, vocabulaire explicite (`emitLocal`, `emitToServer`, `emitToClient`, `onLocal`, `onFromServer`, `onFromClient`) | kit, whitelist |
| `client/commands`, `server/commands` | commande à deux états avec liaison de touche (`RegisterKeyMapping`, retrait des suggestions `/+nom` et `/-nom`) ; commande serveur à sous-commandes avec ACE | kit (radial, interaction, `omk_ui`), whitelist (commande d'administration) |
| `shared/convars` | lecture typée avec valeur par défaut et validation | kit (`omk_ui_locale`, `version`), `omk_access` (langue, niveaux de priorité, phrases libres, places de la file ; l'activation, elle, est stockée et non lue d'une convar) |
| `client/ticks` | tick démarré et arrêté à la demande, exception journalisée sans arrêter la boucle | kit (`FrameLoop`) ; `omk_access` n'en a pas l'usage (voir ci-dessous) |
| `server/players` | joueurs connectés et identifiants (`type + ':'`) | kit (cibles de `trace`, `notify`), whitelist (par définition) |
| `testing/` | bus d'évènements client/serveur, faux d'exports, KVP en mémoire, horloge manuelle, sérialisation fidèle (tableau ci-dessous) | tous les tests |

Attendent leur 2e usage :
- **state bags** : le kit ne s'en sert plus (le journal passe par un évènement serveur, 7.2) ;
- **pont NUI** : sous le modèle A, `omk_ui` est seule à avoir une page. Il reste dans la ressource (`src/protocol`, `client/infrastructure/nui`, `page/infrastructure/host` de `omk_ui`), ce qui est un écart avec la décision 2.

**Entré dans `core` au jalon 5** (`omk-core` 0.3.0, J5-D3 et J5-D15) : `omk_access` fournit le deuxième usage réel de quatre briques.
- **KVP** : `shared/kvp` (interface `KvpStore` pure), `server/kvp` et `client/kvp` (natives). `omk_access` y garde ses fiches de joueur derrière un port `AccessRepository` : le domaine ne voit pas le KVP. L'adaptateur du kit (jeu de glyphes) reste dans `client/infrastructure` de `omk_ui` ;
- **`printable`** : neutralise un texte venu d'un joueur ou d'une ressource avant de l'imprimer (codes de couleur `^0` à `^9`, contrôles et caractères de format retirés, longueur bornée) ;
- **`rate-limit`** : seau à jetons et limiteur « une ligne par opération et par minute », repris du kit, qui les importe de `core` (le dossier `shared/rate-limit` de `omk_ui` disparaît) ;
- **journal des rejets** (`shared/rejection-log`) : `onRejected`, le rappel qui signale un évènement typé refusé, était silencieux par défaut (J4-D1). Le transport client de `core` écrit maintenant par défaut une ligne par nom d'évènement et par minute (nom, raison, source, chemins refusés, le tout passé par `printable`) ; une ressource garde la liberté de fournir son propre rappel. Le baril `core/shared` atteint chaque module (J4-D1).

**Jalon 6 : une seule `printable`, le pont reste dans `omk_access`** (`omk-core` 0.4.0, J6-D8, J6-D10).
- **`printable`** : la sortie devient plus stricte. Une demi-paire de substitution orpheline est retirée **avant** la neutralisation des codes `^0` à `^9` (sinon `^`, une moitié orpheline et un chiffre se recollent en `^1` dans une ligne de console) et **après** la coupe à la longueur voulue (une coupe au milieu d'une paire ne laisse pas de moitié). Une sortie différente se signale par la mineure en 0.x : 0.4.0, pas 0.3.1. Il n'y a plus qu'une `printable` dans les cinq dépôts : la copie `printableText` d'`omk_access` (0.1.0 avait le trou ci-dessus) et celles du SDK disparaissent.
- **limiteur « une ligne par opération »** : `createOperationLimiter` et `ONE_LINE_PER_OPERATION_INTERVAL_MS`, déjà dans `core` depuis le jalon 5, sont maintenant importés de `@openmemorykit/core/shared` par le SDK, qui perd ses copies.
- **n'entrent pas dans `core`** : le pont des frameworks (`FrameworkBridge`, adaptateur ESX) et le port `SqlClient` avec son adaptateur `oxmysql`. Ils n'ont qu'un usage réel, `omk_access` : règle du 2e usage. Le pont passera dans `core` quand la migration des ressources existantes s'en servira (jalon 7).

**Activation et rythme d'`omk_access`** (J5-D4). L'état « activée ou coupée » de la liste blanche et de la file est **stocké** (KVP) avec les réglages, jamais lu d'une convar : un redémarrage garde l'état, et l'interrupteur en jeu et la console écrivent au même endroit. La liste blanche n'a **aucun tick** : elle décide à l'évènement de connexion. La file n'a qu'un **minuteur de 5 s** côté serveur (`setInterval` derrière un port `Ticker`), qui met à jour l'écran de connexion des joueurs en attente (`deferrals.update`, ou la carte de `deferrals.presentCard` depuis le jalon 6, 3.8) et fait entrer le premier quand une place se libère. Le tick par image de `client/ticks` n'a donc qu'un usage, celui du kit.

Règles du faux de sérialisation de `core/testing`, documentées dans le paquet et testées une par une. `@msgpack/msgpack` n'est qu'un détail d'implémentation du faux.

| Valeur envoyée | Ce que reçoit l'autre côté |
|---|---|
| fonction | référence de fonction appelable ; le faux l'enregistre pour qu'un test vérifie que le kit ne l'appelle ni ne la garde |
| `undefined`, `null` | `nil` en Lua ; en JS, `null`, traité comme absent (4.4) |
| `Map` | objet simple |
| instance de classe | objet simple, sans prototype ni méthode |
| objet vide `{}` | table vide, qui revient en JS sous la forme `[]` ou `{}` selon l'encodeur |
| table Lua à trous | objet à clés numériques, pas une liste |
| entier ou flottant | `number` |

### 2.4 La ressource `omk_ui`

Dossier livré :

```
omk_ui/
├─ fxmanifest.lua
├─ config.lua                 réglages serveur (6.5)
├─ client/config_export.lua   expose Config au script JS client (leçon d'un projet existant)
├─ server/config_export.lua   expose Config au script JS serveur
├─ lib/client.lua             SDK Lua pour les consommateurs (4.6)
├─ locales/{fr,en}.json
├─ locales/overrides/         surcharges du serveur, conservées aux mises à jour (6.6)
├─ branding/                  logo du serveur
├─ dist/{client.js,server.js} produits par esbuild, non versionnés
└─ web/                       produit par Vite, non versionné (index.html, assets/, fonts/ avec les licences OFL)
```

Manifeste, dans l'ordre :
- `fx_version 'cerulean'`, `game 'gta5'`, `lua54 'yes'` ; pas de `node_version` (→ Q13) ;
- `shared_script 'config.lua'` ;
- `client_scripts { 'client/config_export.lua', 'dist/client.js' }` ;
- `server_scripts { 'server/config_export.lua', 'dist/server.js' }` ;
- `ui_page 'web/index.html'` ;
- `files { 'web/index.html', 'web/assets/*', 'web/fonts/*', 'locales/*.json', 'locales/overrides/*.json', 'branding/*', 'lib/client.lua' }`. `lib/client.lua` est la dernière ligne : le SDK Lua (4.6) est livré avec la ressource et chargé par les ressources consommatrices par `@omk_ui/lib/client.lua`. Il entre avec le jalon 4 : le manifeste publié en 0.3.0 ne le liste pas, celui de 0.4.0 le liste. Inclure `@omk_ui/lib/client.lua` dans le manifeste d'une ressource ne crée pas de dépendance : elle déclare `dependency 'omk_ui'` à part (4.5).

Rappel (relecture décision 2) : chaque fichier de `files` est téléchargé par chaque joueur, mis en cache, puis lu localement. Toute police ou image ajoutée pèse sur tous les joueurs du serveur.

`web/` n'est pas versionné : il est produit par `build`, et la ressource se livre par l'archive `omk_ui-<version>.zip` (dossier `omk_ui/` plus `LICENSE` et `THIRD_PARTY.md`, 2.5). Un serveur qui clone le dépôt doit lancer le build ; le README le dit. Les licences OFL des polices sont livrées dans `web/fonts/`.

`dist/` n'est pas versionné non plus (report du jalon 3) : `build` produit `dist/client.js` et `dist/server.js` (2.5), l'archive les livre et `omk_ui/dist/` est ignoré par git. Un serveur qui clone le dépôt lance le build. `release` refuse une archive sans `dist/client.js`, sans `dist/server.js`, sans `config.lua`, sans l'un des deux `config_export.lua` ou sans `lib/client.lua` (`REQUIRED`), et le livre (`DELIVERED`). `DELIVERED` est recoupé avec chaque directive du manifeste qui nomme un fichier (2.5).

Au démarrage, le script client et le script serveur vérifient `GetCurrentResourceName() === 'omk_ui'`. Sinon, ils journalisent un refus clair et n'enregistrent rien : sous un autre nom de dossier, tous les contrôles d'appelant (`GetInvokingResource() === 'omk_ui'`) échoueraient en silence (3.8).

### 2.5 Builds

| Cible | Outil | Réglages |
|---|---|---|
| Script client (jalon 3) | esbuild | entrée `src/client/main.ts`, `format: 'iife'`, `platform: 'neutral'`, `target: 'es2020'`, sortie `omk_ui/dist/client.js` ; valibot y est inclus (2,6 Ko gzip mesurés, 4.4) |
| Script serveur (jalon 3) | esbuild | entrée `src/server/main.ts`, `format: 'iife'`, `platform: 'node'`, `target: 'es2020'`, sortie `omk_ui/dist/server.js`. Le plan retenait `cjs` ; le premier déploiement l'a démenti (8.8, « Résultats de la session du 28/11 ») : un bundle `cjs` déclare ses noms minifiés au niveau global, ils entrent en collision avec ceux des natives JS de FiveM et la ressource ne démarre pas (`Identifier '_s' has already been declared`). Le serveur est construit en `iife` comme le client |
| Page | Vite 8 + `@vitejs/plugin-vue` | `build.target: 'chrome103'`, `base: './'` (la page est servie en `https://cfx-nui-omk_ui/web/index.html`), `outDir: 'omk_ui/web'`, `assetsDir: 'assets'`, noms hachés (le manifeste prend `web/assets/*`), `build.cssTarget` non posé (il suit `target`), `emptyOutDir: true`, `publicDir: '.public'`. Vite 8 : `build.rolldownOptions`, pas `rollupOptions` |
| Vue et arbre secoué | `define`, `treeshake` | `define` : `__VUE_OPTIONS_API__`, `__VUE_PROD_DEVTOOLS__` et `__VUE_PROD_HYDRATION_MISMATCH_DETAILS__` à `false`. `build.rolldownOptions.treeshake.moduleSideEffects` à `false` pour `@openmemorykit/*` et `src/shared/**` : les paquets du contrat construisent des schémas valibot au niveau du module sans déclarer `sideEffects: false`, et valibot doit rester hors du build livré (la page ne valide pas). `sideEffects: false` est posé dans `omk-core` et `omk-ui-sdk` depuis leur étiquette `v0.2.0` (jalon 3) |
| Polices | `tools/fonts.mjs` | copie les `woff2` latins des 2 `@fontsource/*` retenus, avec leurs licences OFL, dans `.public/fonts/` (le `publicDir` de Vite) ; lancé avant `build`, `build:preview` et `dev:preview` ; le build les met dans `web/fonts/` |
| Aperçu | Vite, mode `preview` | `outDir: '.preview-dist'`, constante `__OMK_PREVIEW__` à `true` (à `false` sinon) : le code d'aperçu n'entre jamais dans `omk_ui/web` ; `npm run build:preview` et `npm run dev:preview` |
| Version | `tools/version.mjs` | `--write` copie la version de `package.json` dans `fxmanifest.lua` ; sans option, l'outil vérifie qu'elles sont égales (dans `check`). La version entre dans les deux scripts, pour `omk_ui version`, par `define` : `__OMK_VERSION__`, lue dans `package.json` au build par `tools/scripts.mjs` et jamais écrite ailleurs ; seuls les `main.ts` la lisent et la passent à la couche application |
| Livraison | `tools/release.mjs`, `tools/zip.mjs` | archive `release/omk_ui-<version>.zip` du dossier livré (`fxmanifest.lua`, `config.lua`, les deux `config_export.lua`, `dist/`, `web/`, `locales/`, `branding/`, `lib/`), avec `LICENSE` et `THIRD_PARTY.md`, après `check` ; la liste des entrées est fermée et une archive sans les scripts de `dist/` ou sans `lib/client.lua` est refusée ; `DELIVERED` est recoupé avec **chaque directive du manifeste qui nomme un fichier** (`shared_script`, `client_scripts`, `server_scripts`, `ui_page`, `files`) : un fichier nommé et absent de l'archive fait échouer `release` ; écrivain zip sans dépendance (deflate et crc32 de Node 22), que le test relit avec `unzip` |

esbuild ne transforme que la syntaxe : il ne remplace aucune API absente. C'est `lib` (2.6) qui protège des API trop récentes.

**Build des scripts (jalon 3).** `tools/scripts.mjs` construit les deux scripts avec `bundle` et `minify`. Tout avertissement d'esbuild fait échouer le build (notamment `commonjs-variable-in-esm`). `define` pose `__OMK_VERSION__` et `__OMK_PREVIEW__` (à `false`), déclarés pour `tsc` dans `src/build-globals.d.ts`. Les adaptateurs atteignent `exports` par `globalThis` typé, jamais par l'identifiant nu, qu'esbuild peut réécrire. Une garde de build (`tools/bundle-guard.mjs`) lit le vrai `dist/` : elle refuse `TextEncoder` et `TextDecoder` dans les deux scripts (2.6). **Plafond de taille (jalon 5).** `tools/sizes.mjs`, dans `check`, plafonne aussi les deux scripts : `dist/client.js` à 141 Ko et `dist/server.js` à 76 Ko, soit la mesure de la pose (117,1 et 63,0 Ko) augmentée de 20 % et arrondie au Ko ; un script absent ou plus gros que son plafond fait échouer le `check`. Relevé du 30/11 (`omk_ui`, branche du jalon, avant la 0.4.1 ; après les correctifs de la vague D) : JS de la page 167,0 / 170 Ko (gzip 58,9 / 60 Ko, marge de 3 Ko), `dist/client.js` 119,9 / 141 Ko, `dist/server.js` 64,0 / 76 Ko. Un plafond qui gêne se révise à la main, avec sa raison, au point 24 de 8.8. **Jalon 6.** Plafonds inchangés. Relevé du 03/12 (`omk_ui` 0.5.0, branche du jalon) : JS de la page 166,5 / 170 Ko (gzip 58,7 / 60 Ko), `dist/client.js` 126,0 / 141 Ko, `dist/server.js` 64,5 / 76 Ko ; la marche vit surtout côté client, la page ne gagne qu'un champ et la légende.

Scripts de `omk_ui` : `lint`, `typecheck`, `test`, `build` (la page, puis `build:scripts`), `build:scripts` (`dist/`), `build:preview`, `dev:preview`, `sizes`, `css-guard`, `release`, `export-build <destination>` (copie le dossier livré ; refuse un lien symbolique, compare des chemins `realpath`, écrit dans un dossier temporaire puis renomme), `check` (= lint + typecheck + test + build + `tools/sizes.mjs` pour les budgets de 6.8 et le plafond des deux scripts + `tools/css-guard.mjs` pour 8.4 + `tools/version.mjs`). Les captures (8.5) se lancent à part, par `docker run`, hors `check` et hors CI. Les tests du SDK Lua se lancent aussi à part, par `tools/test-lua.sh` (8.2).

`omk_ui/web/`, `omk_ui/dist/`, `.public/`, `.preview-dist/`, `test/captures/` et `release/` sont ignorés par git.

**Build d'une ressource TS consommatrice (jalon 4, `omk-examples`).** Entrées `src/<ressource>/client/main.ts` et `src/<ressource>/server/main.ts`, toutes deux en `format: 'iife'` et `target: 'es2020'` ; client en `platform: 'neutral'`, serveur en `platform: 'node'` (jamais `cjs` : même collision de noms minifiés que pour le kit) ; tout avertissement d'esbuild fait échouer le build ; `exports` atteint par `globalThis` typé ; `dist/` non versionné, livré par l'archive et par `export-build`. Le manifeste déclare `dependency 'omk_ui'` (4.5), sauf pour une ressource dont la partie serveur doit survivre au kit, comme `omk_access` (jalon 5, qui reprend ce build et la garde de build, sans `locales/` dans l'archive : les textes sont importés par esbuild). `@openmemorykit/ui` est une dépendance git étiquetée (2.2) ; ses sous-chemins `./contract`, `./validation`, `./sdk/core` et `./sdk` sont servis en sources TS, et le paquet n'a pas de champ `files` (le paquet git livre déjà `src/` et `fixtures/`).

### 2.6 `tsconfig` par côté et par couche

`tsconfig.base.json` : `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride`, `noFallthroughCasesInSwitch`, `isolatedModules`, `verbatimModuleSyntax`, `moduleResolution: 'Bundler'`, `lib: ['ES2020']`, `types: []`.

**Choix** (→ D27) : `lib` suit le moteur qui exécute le code.
- **Page** : CEF Chromium 103, qui couvre ES2022 et rien d'ES2023. `lib: ['ES2022', 'DOM']`.
- **Script client** : le V8 du jeu, pas CEF. Le manuel JavaScript de FiveM annonce une bibliothèque standard ES2017, sans API de navigateur ni de Node ; un projet existant du mainteneur tourne en jeu en ES2020. `lib: ['ES2020']`. Relevé par la sonde (S9, build 3258) : `[].at`, `Object.hasOwn`, `[].findLast`, `Intl.PluralRules` et `setImmediate` présents ; `structuredClone`, `performance.now` et `queueMicrotask` absents (API de navigateur ou de Node, pas d'ES). Le V8 du client va au-delà d'ES2020 : `lib` reste ES2020, par prudence, et le code client n'utilise ni `structuredClone`, ni `performance.now`, ni `queueMicrotask`. **`TextEncoder` et `TextDecoder` sont aussi absents** (relevé en jeu le 29/11 : `TextEncoder is not defined`, par l'action `maxBytes` de valibot dans un schéma de compte rendu de la page, ce qui perdait toute erreur de page) : une longueur en octets UTF-8 se compte par points de code (`utf8ByteLength`, dans `src/shared`), les actions valibot qui comptent des octets (`bytes`, `minBytes`, `maxBytes`, `notBytes` et leurs variantes) sont interdites : ESLint interdit ces actions (et celles qui comptent des graphèmes ou des mots, par `Intl.Segmenter`) dans le code compilé dans le client ; la garde de build (2.5) refuse les deux noms dans `dist/`.
- **Script serveur** : Node 16 par défaut, Node 22 avec `node_version '22'` (→ Q13). `lib: ['ES2020']` dans les deux cas : Node 16 l'exécute, et le code partagé passe d'un côté à l'autre sans surprise.
- **Code pur et paquets** : ES2020, puisque `protocol`, `contract` et `sdk/core` sont compilés dans le client.

| Fichier | Inclut | Types | Lib |
|---|---|---|---|
| `tsconfig.pure.json` | `client/domain`, `client/application`, `server/domain`, `server/application`, `page/domain`, `page/application`, `page/i18n` (avec `resolveJsonModule` pour les types de `fr.json`), `protocol`, `shared`, `preview/scenarios`, `preview/runtime` ; les scénarios sont compilés dans le client au jalon 3 (7.3) | aucun (`@citizenfx` exclu) | ES2020 sans DOM |
| `tsconfig.client.json`, `tsconfig.server.json` | `client` ou `server`, avec `protocol` et `shared` ; côté client aussi `preview/scenarios` et `preview/runtime` (les démos de 7.3) ; `src/build-globals.d.ts` des deux côtés | `@citizenfx/client` ou `/server` | ES2020 |
| `tsconfig.page.json` | `src/**/*.vue`, `src/page/**`, `src/protocol/**`, `src/shared/**`, `preview/**`, `src/env.d.ts` ; vérifié par `vue-tsc` | `vite/client` | ES2022 + DOM |
| `tsconfig.test.json` | tests du code pur ; exclut `test/{client,server}/{infrastructure,composition}/**`, `test/page/{components,infrastructure,composition}/**` et `test/preview/shell/**` (tsc) | aucun | ES2022 + DOM |
| `tsconfig.test.page.json` | tests de composants, d'infrastructure, de composition et de la coque de l'aperçu (`vue-tsc`) | aucun | ES2022 + DOM |
| `tsconfig.test.client.json`, `tsconfig.test.server.json` | tests d'infrastructure et de composition d'un côté, `test/{client,server}/{infrastructure,composition}` (8.2) | `@citizenfx` de ce côté | ES2020 |

`src/env.d.ts` déclare les modules `*.vue`. Les programmes du SDK sont dans `omk-ui-sdk`, ceux de `core` dans `omk-core`, chacun avec ses propres `tsconfig`. Dans `omk-ui-sdk` (jalon 4) :
- `tsconfig.pure.json` : `src/contract`, `src/validation`, `src/sdk/core`, `types: []` ;
- `tsconfig.sdk.json` : `src/sdk/fivem/**` **et** `src/sdk/index.ts`, types `@citizenfx/client`, `lib: ['ES2020']` ;
- `tsconfig.test.sdk.json` : `test/sdk/fivem/**` (test de paquet compris) ; il étend `tsconfig.sdk.json`, et `tsconfig.test.json` l'exclut ;
- `tools/typecheck.mjs` lance les trois programmes ; `sdk/core` n'importe jamais `sdk/fivem` ni `@citizenfx` (règle ESLint, et `tsc` sur le programme pur refuse toute native globale) ; pas de `structuredClone`, de `performance.now` ni de `queueMicrotask` dans `src/sdk/**`.

`tools/typecheck.mjs` lance `tsc` sur chaque programme sauf la page et ses tests, et `vue-tsc` sur `tsconfig.page.json` et `tsconfig.test.page.json`. Les deux paquets `@citizenfx` déclarent les mêmes globales : jamais dans le même programme.

Depuis le jalon 3, `tools/typecheck.mjs` lance huit programmes (`pure`, `test`, `client`, `server`, `test.client`, `test.server`, `page`, `test.page`). C'est `tsc` sur le programme pur, où `application` n'a aucun type `@citizenfx`, qui refuse un appel de native dans la couche application : ESLint ne le voit pas. Dans le code compilé dans le client (`client`, `protocol`, `shared`, `preview/scenarios`, `preview/runtime`), ESLint refuse `structuredClone`, `queueMicrotask` et `performance.now` ; `Date.now` est refusé dans `domain` et `application` des deux côtés, l'horloge étant `GetGameTimer` par le port `Clock` ; `Object.hasOwn` n'étant pas dans `lib` ES2020, ce code lit `hasOwnKey` de `@openmemorykit/core/shared`.

Un import vers `infrastructure` depuis le domaine serait suivi par `tsc` et compilerait si le fichier n'utilise aucune native. Les règles ESLint `no-restricted-imports` (natives d'ESLint, sans greffon) ferment ce trou :
- `*/domain/**` n'importe que `domain`, `@openmemorykit/ui/contract` et `@openmemorykit/core/shared` ;
- `*/application/**` n'importe pas `infrastructure` ni `components` ;
- `page/components/**` n'importe pas `infrastructure` et n'importe de `vue` ni `reactive`, `ref`, `shallowReactive` (`inject`, `computed` et `shallowRef` restent permis) : les composants lisent une vue calculée et émettent des commandes (3.3) ;
- `page/application/**` n'importe ni `infrastructure`, ni `components`, ni `vue` ;
- `preview/scenarios` et `preview/runtime` sont purs (contrat, validation, protocole, `client/domain`, `page/domain`, rien du DOM) ; seul `preview/runtime` peut aussi importer les ports de `page/application` ;
- seul `preview/**` importe `client/domain` ; seul `preview/main.ts` câble les sources d'entrée de `preview/input/` ;
- `sdk/core/**` n'importe pas `sdk/fivem` ;
- seuls `*/infrastructure/**`, `sdk/fivem/**` et les points d'entrée (`main.ts`) importent `@citizenfx` ou touchent aux globales du runtime.

Règles de code du mainteneur en **erreur**, étendues aux `.vue` par `eslint-plugin-vue` et `vue-eslint-parser` (2.7) : `no-magic-numbers` (avec `0`, `1`, `-1` permis), `max-lines: 250`, `max-lines-per-function: 40`, `id-denylist` (`ctx`, `m`, `e`, `msg`, `fn`, `cb`, `idx`), pas de commentaire (sauf le *pourquoi*), `prefer-const`, `no-param-reassign` avec `props: true`, `vue/no-v-html`. Dans les `<template>` s'ajoutent `vue/no-v-text-v-html-on-component`, `vue/no-restricted-syntax` avec le même sélecteur de comparaison de chaînes, `vue/no-restricted-static-attribute` et `vue/no-restricted-v-bind` sur `popover` (8.4), `vue/require-v-for-key` (la clé est l'identifiant d'élément) et l'absence de commentaire HTML ; `vue/component-api-style` à `script-setup`, `vue/max-lines-per-block` à 120 lignes pour `<script>` et pour `<template>`, `max-lines` à 250 par fichier `.vue`.

### 2.7 Versions figées

Versions exactes, sans `^` :

| Paquet | Version | Source |
|---|---|---|
| vue | 3.5.46 | mesurée le 25/11 (décision 2) |
| vite | 8.3.8 | idem |
| valibot | 1.4.2 | mesurée le 25/11 (4.4), à revérifier au jour de la tâche 1 |
| typescript | 6.0.3 | projet existant du mainteneur |
| vitest et @vitest/coverage-v8 | 5.1.1 | projet existant du mainteneur |
| esbuild | 0.28.2 | projet existant du mainteneur ; mesures de 4.4 refaites avec elle |
| eslint / typescript-eslint | 10.15.0 / 8.73.0 | projet existant du mainteneur |
| @eslint/js | 10.0.1 | dépendance de développement approuvée le 25/11, pour `js.configs.recommended` (section 10, jalon 0) |
| @citizenfx/client et /server | 2.0.38781-1 | relecture des natives |
| @vitejs/plugin-vue, vue-tsc, eslint-plugin-vue, eslint-plugin-compat, vue-eslint-parser, @vue/test-utils, happy-dom, @msgpack/msgpack, @fontsource/* | dernière version au jour de la tâche 1 du jalon concerné, puis figée | liste approuvée le 25/11 (→ Q1, option A) |

`vue-eslint-parser` est une dépendance entre pairs d'`eslint-plugin-vue`, déclarée en dépendance de développement parce que `eslint.config.js` l'importe. Les icônes de Lucide sont des chemins copiés (version de `lucide-static` notée), sans paquet ; Playwright est monté dans le conteneur de capture, sans paquet (8.5). Si un `peerDependencies` refuse une version figée (Vite 8.3.8, ESLint 10.15.0), le travail s'arrête et l'écart est signalé, sans contournement.

Une mise à jour de version est un commit à part, jamais mêlée à une fonctionnalité : elle ne touche que `package.json` et le fichier de verrou.

### 2.8 Versions minimales de FiveM

- **Build du jeu :** aucun minimum propre au kit. Il n'utilise aucun contenu de DLC. Le kit ne pose pas de `sv_enforceGameBuild` ; il journalise au démarrage le build en cours (`GetGameBuildNumber` côté client, dans le compte rendu de configuration).
- **CEF :** Chromium 103 (`cfx-m103`, toujours en 2026). Si FiveM monte de version, rien ne casse : la cible reste 103.
- **Artifact serveur** (→ Q13, option A) : le minimum écrit dans le README est l'artifact sur lequel la sonde et les vérifications de 8.8 ont tourné (le « recommended » du jour). **Artifact minimal : 38435**, testé : la sonde du jalon 0 y a tourné le 26/11 (ligne `config` du journal de démarrage du serveur, lue au déploiement de la sonde : `FXServer-master v1.0.0.38435 linux` ; build du jeu 3258, relevé par S9). Les vérifications de 8.8 le confirment ou le relèvent. Le serveur lit la convar `version` au démarrage, extrait le numéro de build et journalise un avertissement en dessous ; la ressource reste démarrée. Le kit n'impose pas `node_version '22'` : Node 22 n'existe qu'à partir de l'artifact 12913 (ticket citizenfx/fivem #3188), et un ticket ouvert (#4415) signale des à-coups du thread serveur avec des ressources Node sur Windows à partir de 38220.
- **Client :** le kit n'utilise ni la syntaxe `~!` de touche secondaire ni `PAD_DIGITALBUTTON` (décision 3-A du 26/11). Relevé (S8) : la touche secondaire `~!` ne s'est pas déclenchée (une liaison déjà enregistrée chez le joueur par un déploiement précédent a pu masquer la valeur par défaut, non vérifié), et `PAD_DIGITALBUTTONANY` part sur d'autres boutons que celui nommé. Le kit lit donc directement le contrôle 0 (View, 5.1) et le contrôle 51 (croix droite, 5.8).

### 2.9 Docker

Pas de `docker-compose.yml` : `docker compose` est inutilisable sur la machine de développement. Chaque commande est un `docker run --rm --user $(id -u):$(id -g) -e HOME=/tmp`, dans le dépôt monté sur `/w` :
- `check` (et `npm ci`, `lint`, `typecheck`, `test`, `build`) : `node:22`, `sh -c 'npx -y npm@11.21.3 ci && npm run check'` ;
- aperçu : `node:22` avec `-p 127.0.0.1:5173:5173`, `npx vite --mode preview --host 0.0.0.0 --port 5173` (8.6) ;
- captures : `mcr.microsoft.com/playwright:v1.56.1-noble` avec `<chemin de playwright-core 1.56.1>` monté en lecture seule sur `/pw` et `--shm-size=1g` (8.5).

---

## 3. Architecture de `omk_ui`

### 3.1 Vue d'ensemble

```
ressource consommatrice                 omk_ui
┌──────────────────────┐   exports     ┌──────────────── script client (JS) ────────────────┐
│ SDK (TS ou Lua)      │ ────────────▶ │ infrastructure : exports, key mapping, natives,     │
│  gestionnaires       │               │   boucle de frame, NUI, KVP, appels de réponse      │
│  locaux              │ ◀──────────── │ application : cas d'usage, ports                    │
└──────────────────────┘ appel de son  │ domaine : geste d'ouverture, lecture manette,       │
  export « omk_ui_reply »          │   focus, garde au relâchement, caméra, registre     │
                                       │   des propriétaires (fait foi), quotas, invites     │
                                       └───────┬──────────────────────────────▲─────────────┘
                                   SendNuiMessage (ToPage)    fetch POST + jeton (FromPage)
                                       ┌───────▼──────────────────────────────┴─────────────┐
                                       │ page Vue (CEF, Chromium 103)                        │
                                       │ infrastructure : hôte FiveM ou aperçu, clavier,     │
                                       │   souris, Gamepad API (aperçu seulement)            │
                                       │ application : store, effets, ports                  │
                                       │ domaine : navigation, intentions, radial, clavier   │
                                       │   virtuel, formulaires, légende, échelle, thème     │
                                       │ composants : rendu seul                             │
                                       └─────────────────────────────────────────────────────┘
script serveur : domaine (règles des comptes rendus) ; journal, commandes console,
                 comptes rendus clients, notify serveur, vérif d'artifact, résumé de config
```

Répartition des responsabilités (→ D3) :
- **Le script client fait foi pour la propriété.** Son registre dit qui possède quels panneaux, entrées radiales, invites et confirmations. Il est mis à jour de façon synchrone par ses propres commandes, et par les messages `Event` de la page pour ce que le joueur a fermé (3.7). Tous les contrôles de propriété, d'occupation et de quota se font à l'export, sans aller-retour.
- **La page fait foi pour la navigation** : mode, focus, sous-panneaux, valeurs saisies. Elle est la seule à interpréter les intentions, et elle revérifie un `pushPanel` à l'arrivée (3.7).
- **Le script client possède le jeu** : entrées du jeu, focus NUI, propriétaire lu par `GetInvokingResource`, livraison des réponses, invites maintenues, jeu de glyphes en KVP.
- **Le serveur possède l'observabilité** : journal (il décide qui l'a actif), commandes, état lisible, et le `notify` venu d'une ressource serveur.

### 3.2 Script client

**Domaine** (TS pur, sans `@citizenfx`, sans horloge ni hasard internes) :

| Module | Rôle |
|---|---|
| `open-gesture` | Machine à états du geste d'ouverture : `Idle → Pressed(start, modality) → Held`. Clavier : ouverture à l'appui. Manette : ouverture au seuil de maintien (300 ms par défaut), appui court sous le seuil → `CycleCamera`. Rend une décision (`Open`, `CycleCamera`, `Ignore`) et dit si le contrôle 0 doit être bloqué cette frame. N'écoute `+`/`-` qu'en mode `Idle`, et revient à `Idle` à chaque changement de mode, sans attendre le `-` (→ S1). |
| `pad-snapshot` | Compare deux relevés de contrôles et produit des évènements `press`/`release` par intention, plus le vecteur du stick filtré (zone morte, seuil de changement, stick gauche utilisé comme croix avec hystérésis 0,6 / 0,4 quand le radial est fermé). Amorcé avec l'état courant à chaque ouverture : une touche déjà enfoncée ne produit pas de `press`. |
| `focus-policy` | `(mode, modalité, pause) → { focus, cursor, keepInput, blocage }` (5.2). Ne mémorise pas de valeur `keepInput` d'avant : le réglage est propre à chaque ressource (S6), et le kit remet le sien à `false` au retour en `Idle`. |
| `release-guard` | Après une fermeture à l'appui, deux cas (5.2) (→ D34). Manette (Start, B, View) : garde bloqués 199, 200, 322, 202 et 177, plus le contrôle 0 si la fermeture vient de View, jusqu'au relâchement du contrôle qui a fermé, vu par le jeu, 2 s au plus. Échap au clavier (appui pris par la page, que le jeu ne voit pas) : le focus reste à la page jusqu'à la fin de l'appui vue par la page (`EscapeReleased`), `blur` ou le plafond de 2 s, le premier des trois. |
| `camera-cycle` | Cycle des vues par contexte, passé en paramètre. Valeur relevée (S5) : `0 → 1 → 2 → 4 → 0` (saute `CINEMATIC = 3`) à pied, en voiture, à moto, en avion et en vue capot ; c'est aussi la valeur par défaut d'un contexte non relevé (bateau, hélicoptère). Modes interdits en paramètre. Rend la vue suivante pour un appui court (5.1). |
| `owner-registry` | Entrées radiales, panneaux, invites et confirmations par ressource propriétaire ; espaces de noms `propriétaire/id` ; limites et quotas (4.2) ; ordre du radial trié par nom de ressource puis par identifiant d'entrée ; réconciliation avec la pile de la page (3.7) ; tout ce qui appartient à une ressource arrêtée. Immuable. Fait foi pour la propriété. |
| `call-limits` | Débit par ressource : appels par famille d'export et octets de JSON par seconde, sur `shared/rate-limit` de `core` (2.3, 4.2). |
| `hold-prompt` | Invite : `Shown → Holding(start) → Completed | Cancelled`, durée bornée. |
| `open-blockers` | Raisons de refuser une ouverture (vocabulaire `OpenBlocker`, 4.2) : menu pause, focus NUI pris par une autre ressource, écran en fondu, véhicule conduit par le joueur au-delà du seuil, aucune entrée radiale, délai après fermeture, interface réservée à la ressource choisie (`Waiting`). Rend la première raison. |
| `trace-buffer` | Anneau des 100 dernières lignes du journal, dédoublonnées (une ligne par changement). |

**Application** : cas d'usage et ports.

| Cas d'usage | Déclencheur | Effet |
|---|---|---|
| `HandleContractCall` | un export | mesure la taille, normalise et valide (4.4), applique débit et quotas, vérifie propriété, occupation et blocages dans le registre, enregistre, transmet à la page ; rend un `CallResult` |
| `HandleRadialGesture` | en mode `Idle` seulement : `+`/`-` de la commande (clavier), ou enfoncement et relâchement du contrôle 0 relevés par le tick de repos en modalité manette (5.1) | applique `open-gesture` et `camera-cycle`, ouvre ou refait le changement de vue, journalise les refus |
| `PumpInputs` | chaque frame tant que le mode n'est pas `Idle`, pendant le maintien du geste, pendant la garde au relâchement et l'attente de la fin d'Échap, ou tant qu'une invite est affichée | applique le blocage de `focus-policy` et de `release-guard` ; en modalité manette, relève la manette et envoie intentions et vecteur ; invite affichée, relève en modalité manette le contrôle 51 (croix droite) pour `TrackPrompts` (5.8) |
| `ApplyPageEvent` | `FromPage.Event` | applique l'instantané de pile au registre, puis appelle l'export de réponse de chaque propriétaire, dans l'ordre, sur une copie figée de la liste (3.7) |
| `ApplyFocus` | `FromPage.ModeChanged`, `FromPage.Paused`, `FromPage.EscapeReleased`, `FromPage.TextEntry`, plafond de `release-guard`, changement de modalité | applique `focus-policy` ; pendant la pause, ne touche ni au focus ni à `keepInput` |
| `WatchPage` | `FromPage.Ack`, horloge | page muette si des intentions restent sans accusé de réception 5 s (5.2) |
| `TrackPrompts` | `+`/`-` de la touche d'interaction (clavier), ou contrôle 51 relevé par `PumpInputs` en modalité manette (5.8) | fait avancer `hold-prompt`, prévient la page (début, annulation, fin), répond au propriétaire |
| `CleanupOwner` | `onResourceStop` d'une autre ressource, venu du moteur seulement (`GetInvokingResource()` vide, 4.5) | retire tout ce qu'elle possède, prévient la page (`DropOwner`) |
| `BootPage` | chaque `FromPage.Ready`, 1 par seconde au plus | tire un jeton neuf et invalide l'ancien, envoie `Boot` (jeton, configuration, traductions, jeu de glyphes, entrées radiales, état reconstruit depuis le registre), puis les notifications en file |
| `ChangeGlyphSet` | commande joueur `omk_glyphs` | écrit le KVP, prévient la page |
| `Snapshot` | demande du serveur | assemble l'état client et celui de la page, le renvoie |

Ports (`src/client/application/ports.ts`, un port par ligne) : `NuiPort` (envoyer à la page, `sendBoot` qui joint le jeton, focus, `keepInput` posé et lu), `ControlsPort` (relever la manette, modalité, appui vu par le jeu et appui lu sur un contrôle bloqué, bloquer et réactiver un contrôle, retenir le menu pause, libellés de la touche liée et du push-to-talk), `CameraPort` (contexte, lire et poser la vue), `GameStatePort` (menu pause, fondu, focus NUI global, vitesse du véhicule conduit, build, résolution), `OwnerReplyPort` (appeler l'export de réponse d'un propriétaire ; `false` vaut `ReplyUndelivered`), `LoopPort` en deux instances (`pump`, la boucle de `PumpInputs`, et `idle`, le tick de repos), `GlyphStore` (KVP), `ConfigSource`, `LocaleSource`, `ConvarSource` (de `@openmemorykit/core/shared`, relue à chaque usage : `omk_ui_locale` et `omk_ui_ptt`, posées par `setr`, donc répliquées aux clients), `ConsolePort` (la console F8, toujours visible, 7.1), `ServerChannel` (envoyer un compte rendu au serveur), `LocalEvents` (`omk_ui:ready`, 4.5), `Clock` (`GetGameTimer`, monotone) et `RandomSource` (`Math.random`).

Le `TracePort` d'une version antérieure de cette spec n'existe plus : le journal n'est pas un port. Une ligne de journal passe par `traceLine` ; elle va dans l'anneau des 100 dernières lignes, qui vit dans l'état `trace` de la session (`TraceState`, `active` et `buffer`), et part au serveur par `ServerChannel` seulement si le journal est actif. `traceLimited` dédoublonne par clé et par intervalle (`ForgedCall` : une ligne par minute). Ce qui doit rester visible journal coupé (7.1) s'écrit sur `ConsolePort`.

L'état du client est un seul objet immuable, `ClientSession` (registre, barrière d'ouverture, mode, pause, modalité, geste, garde au relâchement, relevé de la manette, lien avec la page, invite, saisie texte, journal), lu et remplacé par chaque cas d'usage à travers un `SessionStore`.

**Infrastructure** : un adaptateur par port, seul endroit qui touche aux natives.
- `exports.ts` : enregistrement des exports.
- `key-mapping.ts` : `RegisterKeyMapping`, commandes `+`/`-`, retrait des suggestions de chat `/+…` et `/-…` (comme ox_lib).
- `frame-loop.ts` : `setTick` démarré et arrêté à la demande, `clearTick` à l'arrêt ; tick de repos du contrôle 0 (5.1).
- `nui.ts` : `SendNuiMessage`, `RegisterNuiCallback` (le client appelle `cb` tout de suite, jeton vérifié), `SetNuiFocus`, `SetNuiFocusKeepInput`, `IsNuiFocusKeepingInput`, file des notifications avant `Ready`. Vérifié en jeu le 28/11 : la page rejoint le client par `RegisterNuiCallback`, le repli par `RegisterNuiCallbackType` n'a pas servi.
- `controls.ts` (dont le libellé de la touche liée au push-to-talk, 249, envoyé à la page dans `Boot`, 5.2), `camera.ts`, `kvp.ts`.
- `config.ts` : appel de l'export Lua `getConfig`, puis validation par `shared/config`.
- `locales.ts` : `LoadResourceFile`.
- `replies.ts` : `exports[owner]['omk_ui_reply'](reply)` dans un `try`, échec journalisé (`ReplyUndelivered`) ; l'appel rend la main tout de suite, puisque le SDK ne fait que mettre en file (4.6).

Composition : `client/main.ts` vérifie d'abord `GetCurrentResourceName()` (2.4), puis construit les adaptateurs, les injecte dans les cas d'usage, branche les évènements. Aucune autre partie du code n'appelle de constructeur d'adaptateur. Les callbacks NUI sont enregistrés juste après cette vérification, avant toute construction d'adaptateur : la page envoie `ready` dès son chargement et n'a que 5 essais en 10 s (3.3). Les messages de la page arrivés avant la fin de la composition sont gardés (16 au plus), puis rejoués quand les points d'entrée sont connectés.

**Boucle de frame.** **Choix :** `FrameLoop` tourne seulement dans les cas listés pour `PumpInputs`. Au repos (`Idle`, sans invite), seul tourne un tick léger, si `input.padHoldGesture` est vrai : il lit le contrôle 0 (View) pour le geste manette, et rien d'autre (décision 3-A du 26/11, 5.1). Son coût entre dans le budget du repos (6.8, ≤ 0,02 ms), vérifié au point 24 de 8.8.

### 3.3 Page Vue

**Domaine** (TS pur, sans DOM ni Vue) :

| Module | Rôle |
|---|---|
| `navigation` | Modes (`Idle`, `Radial`, `Waiting`, `Panels`), pile de cadres, sous-panneaux, mémoire du focus par panneau (par identifiant d'élément, pas par index, pour survivre à `updatePanel`), numéro de la dernière commande de pile appliquée. Profondeur maximale : 8. |
| `intent-engine` | Une fonction de transition par mode et par sous-panneau (State) : `(état, évènement) → { état, effets }`. |
| `repeat-policy` | Répétition des directions : délai 320 ms puis toutes les 90 ms, calculée depuis les phases `press`/`release` et une horloge injectée. |
| `hold-detector` | `back` maintenu 600 ms → `CloseAll`. |
| `radial-geometry` | Secteur visé par un vecteur (zone morte 0,38), angles des enfants, passage au sous-anneau, position de l'aiguille. |
| `list-focus` | Déplacement en sautant les sections, bouclage, fenêtre visible (10 lignes), fenêtre de rendu pour les longues listes. |
| `virtual-keyboard` | Dispositions par langue (AZERTY en français, QWERTY en anglais), trois couches (lettres, accents et chiffres, symboles), déplacement sur la grille par unités, saisie bornée par `maxLength` en unités UTF-16. |
| `text-format` | Formats fermés (`TextFormat`, 4.2) : expressions du kit, linéaires, message traduit de chacun, mise en minuscules de `Hex` et `PlayerIdentifier` après validation. |
| `form` | Valeurs, règles, erreurs par champ, statut (`Editing`, `Pending`, `Rejected`), numéro de soumission, délai de réponse (10 s). |
| `legend` | `(contexte) → entrées de légende` : actions disponibles pour l'élément focalisé, avec leurs glyphes. |
| `scale` | `computeScale(largeur, hauteur, échelleServeur)` avec plancher et plafond (6.5). |
| `accent` | Dérive les teintes de l'accent (texte sur accent, accent atténué, accent pour du texte) par calcul de contraste WCAG, sans `color-mix()`. |
| `toasts` | File de notifications : 4 visibles, 20 en attente, durées par ton, dédoublonnage par clé. |

**Application** :
- `UiStore` : `dispatch(command)`, `state()`, `subscribe(listener)`. Il applique le domaine et exécute les effets par des ports. Le store est hors des composants, comme dans un projet existant.
- Effets : `SendToHost`, `Schedule`, `CancelSchedule`, `Announce`, `FocusTextInput`, `MeasurePaint`.
- Ports (`application/ports.ts`) : `HostBridge` (messages du script client, envoi des callbacks), `Scheduler`, `FrameRequester` (une demande en attente au plus), `Clock`, `Announcer` (région `aria-live`), `Translator`, `PaintProbe` (`performance.now()` après la peinture), `TextFocus` et `Viewport` (`read`, `listen`, `ViewportSize` : largeur et hauteur de la fenêtre). `createUiStore(ports, initial?)` les reçoit réunis.
- Vues : `application/views/*` calcule, depuis l'état, la vue de chaque composant (colonne, lignes, radial, clavier, confirmation, bouton du formulaire, notifications, invite, légende, thème). Un composant lit une vue et émet des commandes ; aucune règle de navigation, de focus, de validation ni de répétition ne vit dans un `.vue`.
- Commandes ajoutées par la page : `TextInputFocused { itemId }`, `ClickKey { row, unit }` et `StepItem { itemId, step }` (1 ou -1). `WindowFocused` émet `TextEntry(true)` puis `FocusTextInput` quand un champ texte est actif ; des doublons de `true` sont acceptés (3.7).
- Accusé de réception : quand des intentions sont arrivées, le store envoie au plus un `Ack` par frame, avec le numéro de la dernière intention reçue.

**Infrastructure** :
- `host/fivem-host.ts` : écoute `message`, poste chaque callback vers `https://<GetParentResourceName()>/<type du FromPage>` avec le corps JSON `{ ...message, sessionToken }` (enveloppe du jeton, 3.7), ignore les rejets de `fetch` pendant un redémarrage et les journalise. Si le `POST` de `ready` est rejeté ou renvoie un statut non OK, il renvoie `ready` jusqu'à 5 fois (`READY_MAX_RETRIES`), toutes les 2 s (`READY_RETRY_DELAY_MS`), tant que le jeton manque et qu'un écouteur est enregistré : le client du jalon 3 doit donc enregistrer ses callbacks NUI dans les 10 s qui suivent le chargement de la page. Il ne vérifie que la forme et le vocabulaire des messages, pas leur origine (3.8) ;
- `host/preview-host.ts` : branche la page sur `preview/runtime`, qui rejoue les scénarios, et affiche les réponses dans la coque de l'aperçu (8.6) ;
- `input/keyboard-source.ts`, `input/pointer-source.ts` : produisent des évènements d'intention ; la touche liée au push-to-talk (reçue dans `Boot`) ne produit rien et ne fait pas basculer la modalité ; après une fermeture par Échap, le `keyup` d'Échap envoie `EscapeReleased` (5.2) ;
- `preview/input/gamepad-api-source.ts` : Gamepad API, fondée sur `pad-snapshot` (`client/domain`), **activée seulement dans l'aperçu** (en jeu, c'est le script client qui lit la manette, sinon chaque appui compterait double) ; hors de `src/page`, elle ne peut pas entrer dans le build livré ;
- `text-focus.ts` : redonne le focus à l'`<input>` du clavier virtuel, avec un nouvel essai borné après le rendu (`TEXT_FOCUS_MAX_ATTEMPTS`) et un `FrameRequester` dédié ;
- `vue-store.ts` : expose le store à Vue par un `shallowRef` remplacé à chaque transition.

**Composants** (`components/`) : rendu seul, ils lisent une vue et émettent des commandes. `use-ui.ts` expose le contexte injecté (`UI_CONTEXT`, `useUi()` : état en `ShallowRef`, `dispatch`, `translate`, `viewport`). Liste en 6.4.

**Thème et i18n** : `theme/tokens.css` (variables CSS), `theme/font-face.ts`, `i18n/translator.ts`, `i18n/messages.ts` (types des clés, dérivés de `locales/fr.json`).

Composition : `src/page/main.ts` câble `FivemHost` seul : en production, aucun repli d'aperçu (`__OMK_PREVIEW__` à `false`, le code d'aperçu n'est pas dans le build livré). L'aperçu a son propre point d'entrée, `preview/main.ts`, qui câble `PreviewHost`, `preview/runtime` et les sources d'entrée de `preview/input/`.

### 3.4 Script serveur

Les trois couches, comme les deux autres côtés.

**Domaine** (pur) :
- `report-rules` : vocabulaire des comptes rendus, schéma de chaque charge, taille maximale (2 Ko, 8 Ko pour `Snapshot`, 7.5) ;
- limiteur de débit par joueur, sur `shared/rate-limit` de `core` (2.3) ;
- `artifact-rule` : numéro de build extrait de la convar `version`, comparé au minimum.

**Application** :
- `TraceSessions` : qui a le journal actif (tous, ou par joueur). C'est la seule source de vérité pour accepter un compte rendu ;
- `ReportIntake` : applique `report-rules` et le limiteur ;
- `SnapshotRequests` : demande, attente (3 s), mise en forme ;
- `ServerNotify` : relaie `notify(target, notification)` après validation ;
- `ConfigSummary` : résumé de la config validée par `shared/config` ;
- `ArtifactCheck`.

**Ports** (`src/server/application/ports.ts`) : `ServerConsole` (écrire une ligne), `ClientChannel` (envoyer une commande à un joueur, `-1` pour tous), `PlayerPort` (le joueur existe, liste des joueurs), `Clock` (`GetGameTimer`), `ConvarSource`, `ConfigSource`, `LocaleSource`.

**Infrastructure** : `RegisterCommand`, évènements réseau (ci-dessous), sortie console (`print` avec préfixe), permissions ACE, export `notify`, évènement `playerDropped`, minuteur d'expiration d'une demande d'instantané (3 s, 7.4), export Lua `getConfig` de `server/config_export.lua`.

**Évènements réseau** (quatre depuis le jalon 3 ; `src/shared/net/net-events.ts`) :

| Évènement | Sens | Charge |
|---|---|---|
| `omk_ui:trace` | serveur → client | `{ kind: 'trace', active }` : active ou coupe les comptes rendus du client (7.2) |
| `omk_ui:notify` | serveur → client | `{ kind: 'notify', notification }` : notification relayée par l'export `notify` ou par `omk_ui notify` |
| `omk_ui:command` | serveur → client | une des commandes de la console de 7.3 qui ne sont ni un changement de journal ni une notification : `snapshot { requestId }`, `demo { demo }`, `intent { intent, count }` (`count` de 1 à 50), `close`, `ask { askId, text }` |
| `omk_ui:report` | client → serveur | enveloppe de compte rendu (7.5), enregistrée avec `v.unknown()` : `ReportIntake` admet par joueur d'abord, puis lit la charge |

Le plan du jalon 3 a ajouté `omk_ui:command` : le fondre dans `omk_ui:trace` aurait mêlé le journal et les commandes de console. Chaque charge serveur → client est validée par un schéma strict et refusée si elle porte une clé réservée (`__proto__` et semblables) ; un déclenchement local de ces trois évènements est ignoré par le transport client de `@openmemorykit/core` (3.8).

### 3.5 Côté Lua

Le kit ne contient presque pas de Lua :
- `config.lua` : table `Config`, chargée des deux côtés ;
- `client/config_export.lua` et `server/config_export.lua` : exposent `Config` par l'export `getConfig` au script JS de leur côté (même solution que dans un projet existant). La validation, clé par clé, est dans `shared/config`, appelée par les deux scripts JS : le client et le serveur voient la même config effective ;
- `lib/client.lua` : SDK pour les ressources Lua, chargé par `client_script '@omk_ui/lib/client.lua'` (4.6).

### 3.6 Patterns retenus

| Pattern | Où | Pourquoi |
|---|---|---|
| State | `intent-engine` (un gestionnaire par mode et par sous-panneau), `open-gesture`, `hold-prompt`, `form`, `release-guard` | Le sens d'une intention dépend entièrement du contexte (`back` ferme le radial, dépile, annule une saisie ou demande confirmation). Un gestionnaire par état évite le `switch` géant de la maquette et se teste état par état. |
| Command | descripteurs d'éléments → commandes de la page (`SelectItem`, `ChangeValue`, `SubmitForm`, `AnswerConfirm`), commandes de pile numérotées, réponses aux propriétaires | Une action déclarée en données devient une commande sérialisable : rejouable par la console (`omk_ui intent`), journalisable, testable, et rejouable sur un instantané de pile (3.7). |
| Observer | `UiStore.subscribe`, `onResourceStop` | Les composants et le script client réagissent aux changements sans que le domaine les connaisse. |
| Ports et adaptateurs | les trois côtés et le SDK | Décidé (architecture B). Chaque port a un faux pour les tests et un adaptateur FiveM. |
| Strategy | jeux de glyphes (clavier, Xbox, PlayStation), dispositions du clavier virtuel par langue, sources d'entrée | On ajoute une variante sans toucher au moteur. |
| Façade | SDK TS (cœur pur + adaptateur) et SDK Lua | Les fonctions de rappel restent dans la ressource consommatrice ; seules des données traversent les ressources (4.6). |
| Registre | `owner-registry` | Une seule réponse à « à qui appartient ceci ? », et un nettoyage complet à l'arrêt d'une ressource. |
| Cœur fonctionnel, coque impérative | domaine pur qui rend des effets, application qui les exécute | TDD sans faux d'horloge ni de DOM dans le domaine. |

Écartés : Builder pour décrire les menus (un littéral d'objet typé suffit et se lit mieux en Lua), Memento pour l'annulation (aucun besoin v1), bus d'évènements global dans la page (le store suffit).

### 3.7 Protocole entre script client et page

Dans `src/protocol/` de `omk_ui`, partagé par le client et la page, compilé dans les deux (donc en ES2020).

```ts
export const ToPage = {
  Boot: 'boot',
  Intent: 'intent',
  Stick: 'stick',
  Modality: 'modality',
  OpenRadial: 'openRadial',
  RadialEntries: 'radialEntries',
  OpenPanel: 'openPanel',
  PushPanel: 'pushPanel',
  UpdatePanel: 'updatePanel',
  ClosePanel: 'closePanel',
  ResolveForm: 'resolveForm',
  ShowConfirm: 'showConfirm',
  Notify: 'notify',
  ShowPrompt: 'showPrompt',
  PromptProgress: 'promptProgress',
  HidePrompt: 'hidePrompt',
  DropOwner: 'dropOwner',
  CloseAll: 'closeAll',
  GlyphSet: 'glyphSet',
  SnapshotRequest: 'snapshotRequest',
} as const

export const FromPage = {
  Ready: 'ready',
  Event: 'event',
  Ack: 'ack',
  ModeChanged: 'modeChanged',
  Paused: 'paused',
  EscapeReleased: 'escapeReleased',
  TextEntry: 'textEntry',
  Snapshot: 'snapshot',
  PageError: 'pageError',
  Trace: 'trace',
} as const
```

Charge du message atomique `Event` :

```ts
export interface StackEntry {
  readonly panelId: string
  readonly owner: string
}

export interface StackSnapshot {
  readonly appliedCommandSeq: number
  readonly entries: readonly StackEntry[]
}

export interface OwnedReply {
  readonly owner: string
  readonly reply: Reply
}

export interface PageEvent {
  readonly stack: StackSnapshot | null
  readonly replies: readonly OwnedReply[]
}
```

Règles de la pile (→ D3) :
1. Chaque commande de pile du client (`OpenPanel`, `PushPanel`, `ClosePanel`, `DropOwner`, `CloseAll`, `ShowConfirm` sans panneau ouvert) porte un `commandSeq` croissant.
2. La page applique ces commandes dans l'ordre. Un `PushPanel` dont le parent n'est plus au sommet (le joueur est revenu en arrière entre-temps) est refusé par la page, qui répond `PanelClosed` avec la raison `Discarded` au propriétaire.
3. Tout changement de pile part dans **un seul** `Event`, avec la pile complète, le dernier `commandSeq` appliqué et les réponses qui l'accompagnent. Une sélection radiale donne par exemple un `Event` avec une pile vide, un `PanelClosed(RadialSelection)` par panneau retiré, puis `RadialSelected`.
4. Le client recalcule la pile du registre : instantané de la page, puis ses propres commandes dont le numéro dépasse `appliedCommandSeq`, rejouées. Il appelle ensuite l'export de réponse de chaque propriétaire, dans l'ordre, sur une copie figée de la liste. Chaque appel ne fait que mettre la réponse en file chez le propriétaire et rend la main : aucun gestionnaire ne tourne pendant que le kit parcourt la liste (4.6).
5. Les contrôles de propriété se font sur le registre, sans attendre la page. Si un `closePanel` vise un panneau que le joueur vient de fermer (son `Event` est en route), l'export rend `Done` et la page ignore l'identifiant inconnu ; le propriétaire reçoit le `PanelClosed(Back)` de l'`Event`.
6. Après une sélection radiale, l'interface est **réservée** à la ressource choisie tant que la page est en `Waiting` : un `openPanel` ou un `confirm` d'une autre ressource est refusé (`OpenBlocked`, `Reserved`). Le `onClose` d'un panneau retiré par la sélection ne peut donc pas reprendre l'écran, quel que soit l'ordre d'exécution des gestionnaires. La réservation tombe à l'`openPanel` de la ressource choisie ou à la fin du délai d'1 s (4.5).

Autres règles :
- **Avant `Ready`**, seules les notifications sont mises en file (20 au plus, les plus anciennes tombent avec une ligne de journal). Panneaux, confirmations, invites et entrées radiales sont dans le registre : `Boot` les reconstruit. Un `openPanel` acquitté `Done` avant `Ready` n'est donc jamais perdu.
- **Jeton de session.** `Ready` est le seul callback sans jeton, puisqu'il le demande. **Chaque** `Ready` est accepté, 1 par seconde au plus : le client tire un jeton neuf, invalide l'ancien et renvoie `Boot`, reconstruit depuis le registre comme au démarrage. Une page rechargée (plantage de CEF, erreur fatale) reprend donc seule, et un `Ready` forgé ne coûte qu'un `Boot` de plus. Chaque `Ready` après le premier est journalisé. Tout autre callback joint le jeton ; sans le bon jeton, il est ignoré, avec une ligne de journal par minute au plus (S10 : le `fetch` d'une autre page vers un callback de la sonde arrive, statut 200 ; après un rechargement, un nouveau `Ready` arrive en 17 ms). `RandomSource` est `Math.random` : le script client n'a pas d'API crypto, et le jeton ne sort jamais de la page du kit (`SendNuiMessage` ne vise qu'elle), ce qui suffit au modèle de 3.8.
  **Enveloppe du jeton** (contrat avec le client, report du 26/11) : le client enregistre ses callbacks NUI avant le chargement de la page ; `Ready` part sans jeton ; le message `boot` reçu porte en plus un champ propre `sessionToken` (chaîne de 1 à 128 caractères), lu et retiré par l'hôte de la page avant le store ; les 9 autres callbacks partent en `POST https://<GetParentResourceName()>/<type du FromPage>`, avec le corps JSON `{ ...message, sessionToken }`.
- **`Boot` d'une page déjà prête.** Un `Boot` envoyé à une page déjà prête (`Ready` répété, `Ready` forgé) porte `commandSeq + 1` ; le premier `Boot` porte le `commandSeq` du registre. Sans cela, le `PanelClosed` d'un `Event` parti avant le `Boot` arriverait en plus du `ClosedByOwner` que le client a déjà livré, et le propriétaire recevrait deux réponses pour une ouverture : avec `+ 1`, cet `Event` est antérieur au `Boot` et il est ignoré.
- **`CloseAll`** (report du jalon 3 ; commande de pile numérotée, sans charge, envoyée par `omk_ui close <id>`, 7.3). La page ferme tout, y compris le radial, et revient en `Idle`, comme un maintien de `back` de 600 ms. Le client retire en plus les propriétaires de démo (`omk_ui_demo_*`), pour que F1 retombe sur `NoRadialEntry`. Le maintien de `back` simulé par le client aurait dépendu d'un minuteur de 600 ms et de l'état de la page.
- **Callbacks.** Le script client appelle `cb` tout de suite, avec une charge vide, pour chaque callback : sinon le `fetch` de la page reste en attente. Une erreur de traitement côté client est journalisée, jamais renvoyée à la page.
- **Intentions numérotées.** Chaque `Intent` porte un `seq` ; la page répond par `Ack { lastIntentSeq }` au plus une fois par frame. `WatchPage` mesure le délai sur cet accusé (5.2).
- **Pause.** La page envoie `Paused { paused }` à `blur` et à `focus` de sa fenêtre (5.7).
- **Fin d'Échap** (→ D34). `ModeChanged` porte un champ facultatif `escapeHeld?: true`. Quand une fermeture vers `Idle` vient d'Échap encore enfoncé (`back` à la racine, ou `CloseAll` par Échap maintenu), la page le met ; dans tous les autres cas il est absent, ce qui vaut faux, et le client rend le focus aussitôt. `EscapeReleased` n'a pas de charge (le jeton seul, comme tout callback) : la page l'envoie au `keyup` d'Échap, une seule fois, et le client rend alors le focus (5.2). Un `EscapeReleased` reçu alors que le client n'attend pas la fin d'Échap (focus déjà rendu par `blur` ou par le plafond, ou message tardif) est ignoré, avec une ligne de journal.
- **Saisie texte** (5.2, « Voix »). La page envoie `TextEntry { active: boolean }` : `true` au `focus` d'un champ texte, `false` à son `blur`, à la fermeture du sous-panneau clavier et à la pause. Le client ne s'en sert que pour rebloquer 249 pendant la saisie, et seulement si 249 est réactivé (essai de la session complémentaire) ; au retour en `Idle`, il le remet à faux. `TextEntry(true)` part aussi à la commande de page `TextInputFocused` et au retour du focus de la fenêtre (`WindowFocused`), avant `FocusTextInput` : des doublons de `true` sont acceptés.
- Chaque message porte `type` et une charge typée par une union discriminée (`ToPageMessage`, `FromPageMessage`).
- Les identifiants qui traversent vers la page sont déjà préfixés par le propriétaire (`whitelist/list`) ; la page ne voit jamais un identifiant ambigu.

### 3.8 Modèle de menace

Le kit **n'est pas une frontière de sécurité.** Tout script client, y compris un script injecté par un tricheur, peut appeler les exports, déclencher des évènements locaux et simuler un joueur. Toute action à effet (ajouter un joueur à la whitelist) est donc revérifiée par le serveur de la ressource consommatrice : identité par `source`, droits par ACE. `omk_access` (jalon 5) le reprend : toute requête réseau du client est revalidée par un schéma, refusée si la source n'est pas un joueur, refusée si `IsPlayerAceAllowed(source, 'omk_access.admin')` est faux **à chaque requête**, limitée en débit par joueur et journalisée (qui a ajouté ou retiré quoi). Tout texte venu d'un joueur passe par `printable` (2.3).

Ce que le kit garantit, entre ressources qui ne trichent pas :

| Risque | Mesure |
|---|---|
| Une ressource lit les réponses d'une autre **par erreur** (elle écoute un nom d'évènement trop large) | les réponses sont livrées par un appel à l'export `omk_ui_reply` du propriétaire, pas par un évènement diffusé à toutes les ressources (→ D25). Ce n'est pas une barrière garantie contre une ressource hostile : `exports[res][name]` se résout par l'évènement local `__cfx_export_<res>_<name>`, qu'une autre ressource peut écouter pour fournir sa propre fonction. Relevé (S12) : une ressource qui écoute après le propriétaire ne détourne ni un appel déjà résolu ni un appel jamais résolu ; le cas d'une ressource qui écoute avant le propriétaire n'est pas testé. Une ressource hostile installée reste hors modèle, comme un script injecté. |
| Une ressource forge une réponse | l'export de réponse du SDK ignore tout appel dont `GetInvokingResource()` n'est pas `omk_ui`, et le journalise ; idem pour l'évènement `omk_ui:ready` (S12 : dans un export enregistré à l'exécution, `GetInvokingResource()` vaut la ressource appelante) |
| Une ressource forge un `onResourceStop` (faire croire à l'arrêt du kit, ou à celui d'une autre ressource, pour rendre le focus ou retirer ses biens) | le kit et les deux SDK ne croient un `onResourceStop` que si `GetInvokingResource()` est vide, c'est-à-dire s'il vient du moteur ; un `TriggerEvent('onResourceStop', <nom>)` lancé par une autre ressource est ignoré et écrit comme appel forgé, une ligne par minute et par évènement. Le contrôle par `GetResourceState` est faux : FiveM n'affecte jamais l'état `stopping`, `GetResourceState` rend encore `started` pendant un vrai arrêt (relevé en jeu le 29/11 ; sans ce contrôle, un faux arrêt rendait le focus au jeu) |
| Le kit tourne sous un autre nom (dossier renommé) | vérification de `GetCurrentResourceName()` au démarrage et refus clair (2.4) : sinon tous les contrôles d'appelant échouent en silence |
| Une ressource forge un `notify`, un `trace` ou une commande de console | la garde est côté client, dans le transport de `@openmemorykit/core` (v0.2.0) : tout déclenchement local (`GetInvokingResource()` non vide) d'un évènement serveur → client est ignoré et signalé comme rejet de source, distinct du rejet de forme ; `omk_ui` l'écrit en `ForgedCall`, une ligne par minute et par évènement, puis revalide la charge par un schéma strict (S11 : depuis le serveur, invocateur `null` et `source` 65535 ; en local, nom de la ressource et `source` vide). L'export `notify` du serveur ne refuse jamais selon l'appelant : il journalise la ressource appelante |
| Une autre page NUI poste vers les callbacks du kit | jeton de session ; un `Ready` forgé ne coûte qu'un `Boot`, 1 par seconde au plus (3.7) (S10 : un tel `fetch` arrive bien) |
| Une autre fenêtre de la même page poste un message à la page | l'hôte de la page ne vérifie que la forme et le vocabulaire du message, pas son origine : un `postMessage` venu d'une fenêtre de la même page pourrait injecter des commandes. Accepté au jalon 2 : les autres pages NUI n'ont pas de référence vers la nôtre. Revu au jalon 3 : aucun filtre, mais l'origine de chaque message reçu est journalisée : une trace de genre `messageOrigin` (`origin` bornée à 200, `source` parmi `self`, `parent`, `top`, `none`, `other`, `lost` = entrées perdues avant elle), 8 couples distincts au plus par chargement de page, 4 gardés avant le `Boot`. La page compte aussi les messages reçus par couple (origine, genre de source), et `omk_ui debug <id>` les écrit (« messages reçus par la page : `nui://game` (parent) : N acceptés / 0 refusés »). Jalon 5 (29 et 30/11) : aucun filtre posé ; les relevés (après un `restart omk_ui`, puis à la séance du 30/11) ne montrent qu'un seul couple, `(nui://game, parent)` (15, puis 4, puis 7 acceptés, 0 refusé) ; règle : pas de filtre deviné. **Jalon 6 : c'est une trace, pas une erreur.** Jusqu'à la préversion de 0.5.0, cette ligne partait comme une `PageError` à pile vide. Le serveur l'imprimait « Erreur de la page : message=message origin: nui://game, source parent », à chaque connexion et à chaque redémarrage du kit (journal actif seulement, jamais en F8). Relevé du 03/12 (`first boot, rank 1`, 4 acceptés, 0 refusé) : le couple `(nui://game, parent)` est le canal normal de `SendNUIMessage`. La page racine de FiveM, `nui://game/ui/root.html`, relaie chaque message à l'iframe de la ressource par `postMessage`. Le premier message de ce couple est le `Boot`. La ligne est donc le journal du kit, pas une erreur ni un message étranger (cause H1 de l'enquête du jalon 6 ; les hypothèses d'un message de FiveM hors vocabulaire et d'une autre fenêtre ne sont pas retenues : aucun message refusé, et une autre ressource aurait une autre origine). Depuis la tâche 14, elle part en `FromPage.Trace` de genre `messageOrigin`. Le serveur l'imprime sous « Origine d'un message reçu par la page », après `printable`. Toujours aucun filtre : tout message de bonne forme est remis, compté et journalisé, quelle que soit son origine ; seul un message de mauvaise forme est refusé. Une connexion peut charger la page plusieurs fois (iframes recréées) ; cela se lit par `pageReloaded`, pas par le nombre de lignes. Session du 03/12 : reconnexion, une ligne sous `messageOrigin` (`origin=nui://game, source=parent, lost=0`), aucune « Erreur de la page », F8 propre. |
| Une ressource occupe l'écran ou noie le joueur | occupation, réservation pendant `Waiting`, délai après fermeture, quotas, débit en appels et en octets par ressource (4.5, 4.2) |
| Déni de service par expression régulière (ReDoS) | aucune expression fournie par une ressource : formats fermés, expressions du kit linéaires et testées sur 10 000 caractères (→ D26) |
| Fonction passée en donnée (référence qui fuit, appel inattendu) | toute valeur de type fonction est refusée, où qu'elle soit (4.4) |
| Descripteur énorme | taille sérialisée bornée à 256 Ko, 1 000 éléments (4.2) |
| Injection dans la page | `vue/no-v-html` en erreur, texte rendu par interpolation, logo par `<img>` seulement (un SVG n'y exécute pas de script), icônes depuis un vocabulaire fermé de chemins |
| Un client se met lui-même en journal actif pour noyer la console | le serveur n'accepte un compte rendu que si `TraceSessions` (sa mémoire) dit le journal actif pour ce joueur ; taille et débit bornés |

**`omk_access` au jalon 6 (barrière, base de données, pont ESX, carte de connexion).** Les mesures du jalon 5 restent : revalidation à chaque requête, aucun chemin d'erreur qui laisse entrer (J5-D5), tout texte par `printable`. Le jalon 6 y ajoute :

- **Repli quand `defer` lève.** Aux deux endroits où cela peut arriver (`onPlayerConnecting` et le refus d'une connexion non ouverte), la barrière pose le motif de refus (`setKickReason`) puis appelle `CancelEvent()`, dans le même tour, sans `done` ni `setImmediate`. Si `setKickReason` lève aussi, `CancelEvent()` part quand même et une ligne est écrite. Le bypass ne change rien à ce chemin : une barrière qui échoue avant `defer` refuse, même avec `omk_access.bypass`. Le repli est écrit et couvert par des tests ; il n'est **pas vérifiable en jeu**, car rien ne fait lever `defer` à volonté : on ne sait pas si FiveM honore `CancelEvent()` après un `defer` raté. C'est dit au README, sans plus.
- **Requêtes SQL.** Toute requête est préparée (`?` et tableau de paramètres), jamais formée par concaténation ; les noms de tables et de colonnes sont des constantes. Une ligne lue en base passe par un schéma comme une valeur du KVP, parce que la base se modifie à la main. Tant que le stockage MySQL n'est pas chargé (`oxmysql` est attendu 30 s au plus), la barrière refuse (`unavailable`, sauf `omk_access.bypass`) : aucun chemin d'erreur ne laisse entrer. Chaque écriture est d'abord posée, de façon synchrone, dans un journal du KVP (clés `pending:`), puis part vers la base dans l'ordre, une à la fois ; elle n'est retirée du journal qu'au succès confirmé, se réessaie après une erreur (1 s à 60 s) et se rejoue au démarrage : un redémarrage pendant une panne de la base ne perd rien. Un délai dépassé n'est pas un échec : rien n'est renvoyé, la file attend l'appel d'origine. La commande `omk_access storage copy` ne se lance que depuis la console (une `source` différente de 0 est refusée), en `kvp`, avec les tables vides et sans clé `pending:` ; elle gèle les écritures du KVP, valide chaque fiche contre les bornes des colonnes avant toute écriture, copie en une seule transaction et n'efface jamais le KVP. Démarrer en `mysql` avec des tables vides alors que le KVP a des données refuse les connexions (sauf bypass) et écrit la procédure : une liste blanche n'est jamais coupée par un simple changement de stockage. Vérifié en jeu le 03/12 : ce refus, la copie, et la relecture des fiches depuis la base après un redémarrage (8.8).
- **Pont ESX.** `omk_access_framework` vaut `none` par défaut et ne s'allume jamais seule. Avec `esx`, un groupe ESX de `omk_access_admin_groups` (défaut `admin owner`) donne le droit `omk_access.admin` pour les requêtes en jeu, **jamais** `omk_access.bypass` (J6-D10) ; le groupe se relit à chaque requête (export ESX `RunStaticPlayerMethod`, sans cache), et toute erreur donne « pas administrateur ». La commande de console reste en ACE seule (J6-D15). Le niveau de priorité d'un groupe (`omk_access_group_levels`, paires `groupe:niveau`) se lit dans la table ESX `users` par une requête préparée, une par forme d'identifiant (`omk_access_esx_identifier` : `license` ou `char` pour le multipersonnage, `IN` et jamais `LIKE`), avec un délai de 2 s ; elle ne part que si la file est active et la convar non vide. Avec plusieurs personnages, le groupe le plus fort gagne. Une erreur, un délai ou une ligne absente donnent « aucun niveau » : la connexion n'est jamais refusée pour cela. Sans le pont, `add_ace group.<nom> omk_access.admin allow` suffit pour les droits en jeu, ESX posant le principal `group.<nom>` une fois le personnage choisi.
- **Statut d'administrateur redemandé (D1).** Le client demande son statut une seule fois, au démarrage de son script, avant que le multipersonnage d'ESX ait créé le joueur et son principal : un administrateur par groupe n'avait donc jamais l'entrée « Accès ». Le serveur fait maintenant redemander le statut au client après la composition (ce qui couvre aussi un `restart omk_access`) et sur `esx:playerLoaded` et `esx:setGroup`, dans les deux modes, une fois par seconde au plus et par joueur ; le client ajoute ou retire son entrée. Le serveur reste l'autorité : le signal ne donne aucun droit, il fait seulement redemander le statut. Un écran déjà ouvert après une rétrogradation reste affiché, mais le serveur en refuse les actions.
- **Carte de connexion.** La file montre au joueur en attente une Adaptive Card par `deferrals.presentCard`, version `1.0` (la plus basse ; la documentation de FiveM n'en donne aucune). Forme choisie le 01/12, direction B « Grand rang » : titre, rang en grand (« 3e »), « sur 12 », une ligne de niveau seulement s'il y en a un, une barre de dix cases `▰ ▱`, le temps d'attente, la phrase libre de l'administrateur et, seulement si un lien est réglé, un bouton `Action.OpenUrl`. Chaque texte passe par `printable`, puis par l'échappement des caractères que le rendu lit comme du Markdown (`\`, `[`, `]`, `(`, `)`, `*`, `_`, accent grave) ; la carte est construite en objets puis `JSON.stringify`, jamais par un gabarit de chaîne ; le lien n'est accepté qu'en `https://` (200 caractères au plus). `omk_access_queue_card off` rend le texte seul du jalon 5 ; si `presentCard` lève, ce joueur lit le texte et une ligne est écrite. Vérifié en jeu le 03/12 : `▰ ▱` affichés, version `1.0` rendue, échappement invisible (le texte s'affiche sans barre oblique inverse et sans Markdown interprété), un lien écrit entre `<` et `>` reste du texte, sans autoliaison, le bouton ouvre le lien, `off` rend le texte.

---

## 4. Contrat déclaratif

### 4.1 Principes

- **Données seulement.** Aucune fonction ne traverse les ressources : les références de fonctions entre ressources fuient, et cassent quand une ressource redémarre. Une valeur de type fonction, n'importe où dans la charge (même dans un champ inconnu), est refusée (`FunctionNotAllowed`). Les fonctions vivent dans le SDK de la ressource consommatrice (4.6).
- **Propriétaire fourni par le runtime.** Le kit prend le propriétaire dans `GetInvokingResource()`, jamais dans la charge.
- **Une seule définition.** Chaque forme est définie une fois, par son schéma valibot dans `contract/` ; le type TS en est inféré (4.4) (→ D24).
- **Versionné.** Chaque descripteur de premier niveau porte `version`. La v1 vaut `ContractVersion.V1`.
- **Borné.** Longueurs, nombres et taille sérialisée contrôlés à l'entrée (4.2) : un descripteur trop gros est refusé, pas tronqué en silence.
- **Absent = `null`.** `null` et `undefined` valent « absent », dans les deux sens (4.4).
- **Texte brut.** Tout texte est rendu par interpolation Vue (échappée). Pas de HTML, pas de codes couleur GTA (`~r~`) : ils s'affichent tels quels.
- **Texte déjà traduit.** Les libellés viennent traduits par la ressource consommatrice. Le kit ne traduit que ses propres textes (légende, clavier, messages des formats et des règles par défaut, journal).

### 4.2 Types

Dans `@openmemorykit/ui/contract`. Les vocabulaires sont des objets `as const`, référencés par les schémas. Pour chaque forme, le code ne contient que le schéma valibot (`PanelSchema`, `ItemSchema`…) et `type Panel = InferOutput<typeof PanelSchema>`. **Les blocs d'interfaces de cette section montrent la forme inférée, écrite en TS pour la lecture : ils ne sont pas dans le code.** Aucun test ne redit ces formes : ce serait une deuxième définition. Les tests de validation (8.1) vérifient ce que chaque schéma accepte et refuse.

Vocabulaires :

```ts
type ValueOf<Vocabulary> = Vocabulary[keyof Vocabulary]

export const ContractVersion = { V1: 1 } as const
export type ContractVersion = ValueOf<typeof ContractVersion>

export const NotificationTone = { Info: 'info', Success: 'success', Warning: 'warning', Error: 'error' } as const
export type NotificationTone = ValueOf<typeof NotificationTone>

export const BadgeTone = { ...NotificationTone, Neutral: 'neutral' } as const
export type BadgeTone = ValueOf<typeof BadgeTone>

export const ItemKind = {
  Action: 'action',
  Link: 'link',
  Info: 'info',
  Cycle: 'cycle',
  Toggle: 'toggle',
  Text: 'text',
  Section: 'section',
} as const
export type ItemKind = ValueOf<typeof ItemKind>

export const ActionVariant = { Primary: 'primary', Secondary: 'secondary', Danger: 'danger' } as const
export type ActionVariant = ValueOf<typeof ActionVariant>

export const PanelKind = { Menu: 'menu', Form: 'form' } as const
export type PanelKind = ValueOf<typeof PanelKind>

export const RuleKind = { Required: 'required', MinLength: 'minLength', Format: 'format' } as const
export type RuleKind = ValueOf<typeof RuleKind>

export const TextFormat = { Digits: 'digits', Hex: 'hex', Slug: 'slug', PlayerIdentifier: 'playerIdentifier' } as const
export type TextFormat = ValueOf<typeof TextFormat>

export const PromptMode = { Press: 'press', Hold: 'hold' } as const
export type PromptMode = ValueOf<typeof PromptMode>

export const IconName = {
  Plus: 'plus',
  Trash: 'trash',
  User: 'user',
  Users: 'users',
  Check: 'check',
  Close: 'close',
  Shield: 'shield',
  List: 'list',
  Settings: 'settings',
  Info: 'info',
  Warning: 'warning',
  Power: 'power',
} as const
export type IconName = ValueOf<typeof IconName>
```

Les 12 icônes couvrent le kit et la whitelist (→ D15). Une icône s'ajoute au premier usage.

Les deux tons sont séparés : une notification a 4 tons, un badge en a 5. Le badge neutre utilise `--ink-2` sur le fond du panneau (6.5).

Formats fermés (→ D26) :

| Format | Expression du kit | Exemple |
|---|---|---|
| `Digits` | `^[0-9]+$` | `0612` |
| `Hex` | `^[0-9a-fA-F]+$` | `1a2b3c` |
| `Slug` | `^[a-z0-9][a-z0-9_-]*$` | `ma-zone_2` |
| `PlayerIdentifier` | `^[a-z0-9]{2,16}:[0-9A-Za-z._-]{1,64}$` | `license:1a2b…`, `discord:1234…` |

Chaque expression est linéaire (aucun quantificateur imbriqué). Un test vérifie chacune sur une entrée de 10 000 caractères refusée en moins d'une milliseconde. Le kit fournit le message traduit de chaque format ; la règle peut le remplacer.

Après validation, `Hex` et `PlayerIdentifier` sont mis en minuscules, et c'est la valeur normalisée qui part vers la ressource. `license:ABC…` et `license:abc…` désignent donc le même joueur, et une valeur reprise en identifiant d'élément passe le motif d'identifiant, qui n'accepte que des minuscules.

Éléments (forme inférée) :

```ts
export interface Badge {
  readonly tone: BadgeTone
  readonly label: string
}

export interface Disabled {
  readonly reason: string
}

export interface ConfirmContent {
  readonly title: string
  readonly text: string
  readonly confirmLabel: string
  readonly cancelLabel?: string
  readonly danger?: boolean
}

interface ItemCommon {
  readonly id: string
  readonly label: string
  readonly description?: string
  readonly icon?: IconName
  readonly disabled?: Disabled
}

export interface ActionItem extends ItemCommon {
  readonly kind: typeof ItemKind.Action
  readonly variant?: ActionVariant
  readonly confirm?: ConfirmContent
  readonly busy?: boolean
}

export interface LinkItem extends ItemCommon {
  readonly kind: typeof ItemKind.Link
  readonly value?: string
  readonly badge?: Badge
}

export interface InfoItem extends ItemCommon {
  readonly kind: typeof ItemKind.Info
  readonly value: string
  readonly badge?: Badge
}

export interface CycleOption {
  readonly id: string
  readonly label: string
}

export interface CycleItem extends ItemCommon {
  readonly kind: typeof ItemKind.Cycle
  readonly options: readonly CycleOption[]
  readonly value: string
}

export interface ToggleItem extends ItemCommon {
  readonly kind: typeof ItemKind.Toggle
  readonly value: boolean
}

export interface TextItem extends ItemCommon {
  readonly kind: typeof ItemKind.Text
  readonly value: string
  readonly maxLength: number
  readonly placeholder?: string
  readonly rules?: readonly Rule[]
}

export interface SectionItem {
  readonly kind: typeof ItemKind.Section
  readonly id: string
  readonly label: string
}

export type Item = ActionItem | LinkItem | InfoItem | CycleItem | ToggleItem | TextItem | SectionItem
```

Sens de chaque type d'élément :
- `Action` : Valider envoie `ItemSelected`. Avec `confirm`, le kit ouvre d'abord la confirmation et n'envoie `ItemSelected` que si le joueur confirme. C'est le cas « retirer un joueur ».
- `Link` : Valider envoie `ItemSelected`. La ressource répond par `pushPanel` (sous-niveau) ; en attendant, la ligne affiche un indicateur de chargement pendant 1 s au plus. Un `pushPanel` arrivé après cette seconde s'applique quand même si son parent est encore au sommet ; sinon, `PanelClosed(Discarded)`.
- `Info` : focalisable si `description` existe (la description s'affiche sous la liste), sinon sautée par le focus.
- `Cycle` et `Toggle` : la valeur change tout de suite à l'écran (optimiste) et `ValueChanged` part. La ressource corrige par `updatePanel` si elle refuse.
- `Text` : Valider ouvre le sous-panneau clavier. En menu, la validation du clavier envoie `ValueChanged` ; en formulaire, la valeur reste dans le formulaire jusqu'à l'envoi. La ligne tronque l'affichage de la valeur à sa largeur ; la valeur elle-même va jusqu'à `maxLength`.

Règles de validation (forme inférée) :

```ts
export interface RequiredRule {
  readonly kind: typeof RuleKind.Required
  readonly message?: string
}

export interface MinLengthRule {
  readonly kind: typeof RuleKind.MinLength
  readonly min: number
  readonly message?: string
}

export interface FormatRule {
  readonly kind: typeof RuleKind.Format
  readonly format: TextFormat
  readonly message?: string
}

export type Rule = RequiredRule | MinLengthRule | FormatRule
```

La longueur maximale vient de `TextItem.maxLength`, pas d'une règle : le clavier la tient pendant la frappe.

Panneaux (forme inférée) :

```ts
interface PanelCommon {
  readonly version: ContractVersion
  readonly id: string
  readonly title: string
  readonly subtitle?: string
  readonly items: readonly Item[]
  readonly emptyText?: string
}

export interface MenuPanel extends PanelCommon {
  readonly kind: typeof PanelKind.Menu
}

export interface FormPanel extends PanelCommon {
  readonly kind: typeof PanelKind.Form
  readonly submitLabel: string
}

export type Panel = MenuPanel | FormPanel

export const FormOutcome = { Accepted: 'accepted', Rejected: 'rejected' } as const
export type FormOutcome = ValueOf<typeof FormOutcome>

export type FormResult =
  | { readonly outcome: typeof FormOutcome.Accepted; readonly keepOpen?: boolean }
  | { readonly outcome: typeof FormOutcome.Rejected; readonly fieldErrors?: Readonly<Record<string, string>>; readonly message?: string }
```

Un formulaire ajoute en bas une ligne d'envoi (libellé `submitLabel`, variante primaire). Seuls `Cycle`, `Toggle` et `Text` y sont des champs. `Action` et `Link` restent permis (par exemple « Lire le règlement »).

Autres surfaces (forme inférée) :

```ts
export interface Notification {
  readonly version: ContractVersion
  readonly tone: NotificationTone
  readonly title: string
  readonly text?: string
  readonly durationMs?: number
  readonly key?: string
}

export interface ConfirmRequest extends ConfirmContent {
  readonly version: ContractVersion
  readonly id: string
}

export interface Prompt {
  readonly version: ContractVersion
  readonly id: string
  readonly label: string
  readonly mode: PromptMode
  readonly holdMs?: number
}

export interface RadialLeaf {
  readonly id: string
  readonly label: string
  readonly description: string
  readonly icon: IconName
}

export interface RadialEntry extends RadialLeaf {
  readonly version: ContractVersion
  readonly children?: readonly RadialLeaf[]
}
```

`RadialEntry.children` est une liste de `RadialLeaf`, qui n'a pas de `children` : un 3e niveau est impossible par le type, et refusé par le schéma pour Lua.

Résultats des appels :

```ts
export const CallStatus = { Done: 'done', Refused: 'refused' } as const
export type CallStatus = ValueOf<typeof CallStatus>

export const ContractErrorCode = {
  UnsupportedVersion: 'unsupportedVersion',
  WrongType: 'wrongType',
  Missing: 'missing',
  TooLong: 'tooLong',
  TooMany: 'tooMany',
  TooLarge: 'tooLarge',
  OutOfRange: 'outOfRange',
  UnknownValue: 'unknownValue',
  BadIdentifier: 'badIdentifier',
  DuplicateId: 'duplicateId',
  SparseList: 'sparseList',
  FunctionNotAllowed: 'functionNotAllowed',
  NotOwner: 'notOwner',
  Occupied: 'occupied',
  UnknownPanel: 'unknownPanel',
  AlreadyOpen: 'alreadyOpen',
  StackFull: 'stackFull',
  RadialFull: 'radialFull',
  QuotaExceeded: 'quotaExceeded',
  RateLimited: 'rateLimited',
  OpenBlocked: 'openBlocked',
} as const
export type ContractErrorCode = ValueOf<typeof ContractErrorCode>

export const OpenBlocker = {
  PauseMenu: 'pauseMenu',
  OtherNuiFocus: 'otherNuiFocus',
  ScreenFaded: 'screenFaded',
  VehicleMoving: 'vehicleMoving',
  NoRadialEntry: 'noRadialEntry',
  Cooldown: 'cooldown',
  Reserved: 'reserved',
} as const
export type OpenBlocker = ValueOf<typeof OpenBlocker>

export interface ContractError {
  readonly path: string
  readonly code: ContractErrorCode
  readonly detail?: string
}

export type CallResult =
  | { readonly status: typeof CallStatus.Done }
  | { readonly status: typeof CallStatus.Refused; readonly errors: readonly ContractError[] }
```

`OpenBlocked` porte la raison (`OpenBlocker`) dans `detail`. Le même vocabulaire sert aux refus d'ouverture du radial dans le journal.

Réponses envoyées aux propriétaires :

```ts
export const ReplyKind = {
  ItemSelected: 'itemSelected',
  ValueChanged: 'valueChanged',
  FormSubmitted: 'formSubmitted',
  ConfirmAnswered: 'confirmAnswered',
  PanelClosed: 'panelClosed',
  RadialSelected: 'radialSelected',
  PromptCompleted: 'promptCompleted',
} as const
export type ReplyKind = ValueOf<typeof ReplyKind>

export const CloseReason = {
  Back: 'back',
  CloseAll: 'closeAll',
  ClosedByOwner: 'closedByOwner',
  RadialSelection: 'radialSelection',
  Discarded: 'discarded',
  KitStopped: 'kitStopped',
} as const
export type CloseReason = ValueOf<typeof CloseReason>

export type FieldValue = string | boolean

export type Reply =
  | { readonly kind: typeof ReplyKind.ItemSelected; readonly panelId: string; readonly itemId: string }
  | { readonly kind: typeof ReplyKind.ValueChanged; readonly panelId: string; readonly itemId: string; readonly value: FieldValue }
  | { readonly kind: typeof ReplyKind.FormSubmitted; readonly panelId: string; readonly submissionId: number; readonly values: Readonly<Record<string, FieldValue>> }
  | { readonly kind: typeof ReplyKind.ConfirmAnswered; readonly confirmId: string; readonly confirmed: boolean }
  | { readonly kind: typeof ReplyKind.PanelClosed; readonly panelId: string; readonly reason: CloseReason }
  | { readonly kind: typeof ReplyKind.RadialSelected; readonly entryId: string; readonly childId?: string }
  | { readonly kind: typeof ReplyKind.PromptCompleted; readonly promptId: string }
```

Sens des raisons de fermeture :
- `Back`, `CloseAll` : le joueur ;
- `ClosedByOwner` : `closePanel` du propriétaire, ou panneau du propriétaire remplacé par son propre `openPanel` (report du 26/11, plan du jalon 1) ;
- `RadialSelection` : la pile est vidée par une sélection dans le radial (4.5) ;
- `Discarded` : un `pushPanel` arrivé quand son parent n'était plus au sommet (3.7), ou un panneau que la page refuse parce que la pile est pleine ;
- `KitStopped` : **produite par le SDK lui-même**, à l'arrêt de `omk_ui` (`onResourceStop` venu du moteur, 4.5), puisqu'un kit qui s'arrête ne peut plus rien livrer (4.6).

Le délai d'un formulaire n'est pas une fermeture : le formulaire revient en `Editing` (6.3).

Les identifiants rendus aux propriétaires sont les leurs, sans préfixe.

Limites (constantes nommées dans `contract/limits.ts`). Toutes les longueurs sont en **unités UTF-16**, comme `<input maxlength>` et `String.length`. En Lua, `#` compte des octets (« é » vaut 2) : le README indique `utf8.len` aux consommateurs Lua.

| Quoi | Limite |
|---|---|
| Identifiant | motif `^[a-z0-9][a-z0-9_.:-]{0,63}$` |
| Titre, libellé | 64 |
| Description, texte de notification, texte de confirmation | 240 |
| Valeur affichée (`Link.value`, `Info.value`) | 48 |
| Éléments par panneau | 1 000 (rendu par fenêtre, 6.8) |
| Taille sérialisée d'un appel | 256 Ko, mesurée sur le JSON avant `SendNuiMessage` (un panneau de 1 000 lignes `Link` fait 73,8 Ko, mesuré le 25/11) |
| Options d'un sélecteur | 50 |
| Règles par champ | 3 |
| `maxLength` d'un champ | 1 à 500 |
| Profondeur de pile | 8 (`StackFull` au-delà) |
| Secteurs du radial / enfants d'un secteur | 8 / 6 ; **2 entrées par ressource** (`QuotaExceeded`) ; ordre trié par nom de ressource puis par identifiant d'entrée, stable d'un redémarrage à l'autre ; `RadialFull` nomme les ressources déjà présentes (→ Q9) |
| Notifications | 4 visibles, file de 20 ; **5 par seconde par ressource** (`RateLimited`) |
| Invites | **4 en attente par ressource** (`QuotaExceeded`), une seule visible |
| Confirmations | **1 en cours par ressource** (`QuotaExceeded`) |
| Autres exports | **30 appels par seconde par ressource, rafale de 60** (`RateLimited`) |
| Volume vers la page | **1 Mo de JSON par seconde par ressource** (`RateLimited`) : sans cette borne, 30 `updatePanel` de 256 Ko par seconde feraient 7,7 Mo/s vers CEF |
| Durée d'une notification | 2 000 à 15 000 ms (défaut par ton, 6.4) |
| Maintien d'une invite | 500 à 5 000 ms (1 200 par défaut) |

### 4.3 Versionnage

- `@openmemorykit/ui` suit semver. Un champ facultatif ajouté = version mineure, `version` du descripteur inchangée. Un changement incompatible = version majeure et `ContractVersion.V2`.
- La v1 accepte seulement `ContractVersion.V1`. Une version inconnue est refusée (`UnsupportedVersion`), avec la liste des versions acceptées dans `detail`. L'adaptateur d'une version à l'autre s'écrira avec la V2.
- Export `version()` : `{ kit: '1.0.0', contract: [1] }`, pour qu'une ressource vérifie avant d'appeler.
- **Choix** (→ D8) : un champ inconnu est ignoré et signalé une fois par ressource et par chemin dans le journal (lecteur tolérant). Aucun mode strict en v1. Une fonction, elle, est refusée même dans un champ inconnu.

### 4.4 Validation à l'exécution

Où :
- **à l'entrée des exports**, dans le script client (`HandleContractCall`), avant tout enregistrement : c'est la frontière entre ressources ;
- **dans le script serveur** pour `notify` venu d'une ressource serveur, puis à nouveau chez le client (un évènement réseau reçu n'est jamais cru) ;
- **dans le SDK TS, toujours** (→ D31) : l'erreur arrive au plus près de l'appel, et le coût est faible (mesure ci-dessous). Il n'y a donc pas de « mode développement » à détecter ;
- **dans l'aperçu**, sur chaque scénario ;
- **pour `config.lua`**, dans `shared/config`, des deux côtés.

La page ne revalide pas : elle ne reçoit que des messages de son propre script client, déjà validés.

Étapes, dans l'ordre :
1. **Taille** : le JSON de la charge dépasse 256 Ko → `TooLarge`.
2. **Normalisation** (maison, environ 40 lignes, dans `validation/`) : parcourt toute la valeur ; une fonction → `FunctionNotAllowed` avec son chemin ; `null` et `undefined` → clé retirée ; objet à clés entières `1..n` contiguës → liste ; clés entières avec trous → `SparseList` avec le chemin ; table vide (`[]` ou `{}`) → liste vide là où une liste est attendue, objet vide là où un objet est attendu.
3. **Schéma** : `safeParse` de valibot ; l'unicité des identifiants d'une liste est un `check` du schéma.
4. **Traduction** (maison, environ 40 lignes) : chaque « issue » de valibot (chemin, type) devient une `ContractError` (chemin pointé, code du vocabulaire fermé, détail). Les messages ne sont traduits qu'à l'affichage.

Les réponses vers une ressource passent par la même normalisation, à l'envers, dans le SDK : un champ absent reste absent, jamais `null` (4.6).

**Choix du validateur** (→ D24 ; dépendance approuvée le 25/11, → Q1) : **valibot** (MIT), contre un validateur maison sans inférence.

Mesures du 25/11, sur un schéma `Panel` complet (7 types d'élément en union discriminée sur `kind`, `exactOptional`, `pipe` avec longueurs, `check` d'unicité des identifiants), avec valibot 1.4.2, esbuild 0.28.2 (la version figée en 2.7 ; IIFE, minifié, cible ES2020), TypeScript 6.0.3 et Node 22 dans Docker :

| Critère | valibot | Maison sans inférence |
|---|---|---|
| Poids dans `dist/client.js` | **7 480 octets minifiés, 2 583 gzip**, schéma compris | non écrit ; estimé à 150 lignes environ, du même ordre de grandeur |
| Inférence | `InferOutput` donne l'union discriminée ; avec `exactOptionalPropertyTypes`, `exactOptional` refuse un `undefined` explicite, et un `kind` inconnu est refusé à la compilation (vérifié par `tsc`, deux `@ts-expect-error` justes) | aucune : les interfaces de 4.2 sont écrites à part et le validateur est typé `Schema<Panel>`. Le compilateur vérifie le type de sortie, pas que chaque champ est contrôlé |
| Temps pour un panneau de 1 000 lignes `Link` (73,8 Ko de JSON) | **0,73 à 0,79 ms** en moyenne sur 200 passes, en trois séries (V8 de Node 22) ; **0,248 ms** en moyenne, p95 0,266 ms, dans le V8 du script client (sonde, `Date.now`, 1 920 passes, schéma simplifié ; S9) ; contrat complet extrapolé à environ 0,7 ms en jeu (4.4, ci-dessous) | non mesuré |
| API postérieures à ES2020 dans le bundle | **aucune** (recherche de `.at(`, `Object.hasOwn`, `structuredClone`, `replaceAll`, `findLast`, `??=`, `WeakRef` : seul `hasOwnProperty` sort) | ce qu'on écrit |
| Code maison restant | normalisation (40 lignes) et traduction des issues (40 lignes) | 150 lignes de primitives, plus la même normalisation |
| Définitions par forme | une (le schéma) | deux (interface et validateur), à garder alignées |
| Maintenance | dépendance d'exécution, version figée, mise à jour en commit à part | tout est à la charge du mainteneur |

Pourquoi valibot : la règle « une seule définition par forme » (règles de code du mainteneur) ne tient qu'avec l'inférence. Les 2,6 Ko gzip vont dans le script client, pas dans la page (qui ne valide pas). Le validateur maison **avec** inférence de la version 1 de cette spec (300 lignes de types conditionnels) est écarté : c'est la partie la plus dure à écrire et à maintenir. La dépendance est approuvée (Q1). **Coût réel de `validateContract`** (jalon 1, S9, 26/11) : `validateContract`, qui ajoute la garde de forme, la borne de 256 Ko et la gestion des exceptions de lecture, coûte environ **2 fois `safeParse` seul** : 1,8 ms pour 1 000 `Link` sous Node. L'extrapolation de 0,7 ms en jeu ci-dessous ne vaut donc que pour `safeParse` ; D24 était optimiste sur le chemin complet, dont la marge sous le seuil de 2 ms est bien plus faible que celle annoncée. Le repli ci-dessous reste décidé par une mesure du chemin complet dans le V8 du jeu.

Le repli, le validateur maison sans inférence, ne reste écrit que pour le cas où `safeParse` serait trop coûteux dans le V8 du jeu (S9, mesure en attente de la session complémentaire, 8.7) : les interfaces de 4.2 deviendraient la source, et un test de type par forme vérifierait la sortie du validateur.

Une première mesure avait été faite avec esbuild 0.28.1 ; refaite le 25/11 avec la version figée, elle donne les mêmes octets et les mêmes temps à 8 % près. La sonde devait mesurer `safeParse` dans le V8 du script client (S9) : son banc a rendu 0 ms pour 200 passes, parce que `GetGameTimer` ne change pas pendant un calcul synchrone. Le coût en jeu n'était donc pas établi. Décision 4-A du 26/11 : le banc mesure avec `Date.now`, qui avance pendant le calcul, et S9 est rejouée dans la session complémentaire. **Résultat : conclu** (8.7). Horloge `Date.now` (résolution 1 ms), 30 lots de 64 passes, soit 1 920 passes : **0,248 ms** en moyenne par validation du panneau simplifié de 1 000 lignes, p95 0,266 ms (p95 des moyennes par lot), pour un seuil de 2 ms : environ 8 fois moins pour ce schéma simplifié (lignes action, toggle et select), pas pour le contrat complet de 4.2. Contrat complet, par extrapolation (relecture finale du 26/11) : le même panneau simplifié coûte 0,27 ms sous Node 22, donc le V8 du jeu va à peu près à la vitesse de Node ; le schéma complet (0,73 à 0,79 ms sous Node, tableau ci-dessus) coûterait environ 0,7 ms en jeu, soit une marge d'environ 2,5 sous le seuil, pas 8. D24 n'est pas rouvert. Le script de mesure n'est pas gardé. Le script de mesure n'est pas gardé.

Pièges propres à Lua, couverts par des tests dans les deux sens (Lua → JS et JS → Lua, avec le faux de `core/testing`) :
- une table Lua avec des trous (`nil` au milieu) arrive comme une table à clés entières, pas comme une liste → `SparseList`, avec le chemin ;
- une table vide peut arriver comme liste vide ou comme objet vide selon l'encodeur : la normalisation accepte les deux, d'après le schéma ;
- `nil` disparaît : un champ absent et un champ `nil` sont identiques ; côté JS, `null` aussi ;
- un nombre Lua entier ou flottant arrive comme `number` : les entiers sont vérifiés par `Number.isInteger` ;
- une fonction Lua passée dans une table arrive comme référence appelable : refusée ;
- les longueurs comptent en unités UTF-16 côté kit, en octets avec `#` côté Lua (4.2).

### 4.5 API publique

**Exports client** de `omk_ui`. Chacun rend un `CallResult`, sauf indication.

| Export | Paramètres | Réponses envoyées plus tard |
|---|---|---|
| `version()` | | rend `{ kit, contract }` |
| `isOpen()` | | rend `boolean` |
| `addRadialEntry(entry)` | `RadialEntry` | `RadialSelected` |
| `removeRadialEntry(entryId)` | `string` | |
| `openPanel(panel)` | `Panel` | `ItemSelected`, `ValueChanged`, `FormSubmitted`, `PanelClosed` |
| `pushPanel(panel, parentId)` | `Panel`, `string` | idem |
| `updatePanel(panel)` | `Panel` (même `id`) | |
| `closePanel(panelId)` | `string` | `PanelClosed` (`ClosedByOwner`) |
| `resolveForm(panelId, submissionId, result)` | `string`, `number`, `FormResult` | |
| `confirm(request)` | `ConfirmRequest` | `ConfirmAnswered` |
| `notify(notification)` | `Notification` | |
| `showPrompt(prompt)` | `Prompt` | `PromptCompleted` |
| `hidePrompt(promptId)` | `string` | |

Règles de cohabitation :
- **Occupation** (→ Q3) : `openPanel` **et `confirm`** sont refusés (`Occupied`) si la pile contient un panneau d'une autre ressource **ou si une confirmation d'une autre ressource attend sa réponse** (sans cela, une confirmation resterait orpheline). La ressource peut se rabattre sur `notify`. Une sélection dans le radial vide la pile avant d'envoyer `RadialSelected` (`PanelClosed(RadialSelection)` aux propriétaires) : la ressource choisie trouve l'interface libre.
- **Délai après fermeture** (→ D33) : après une fermeture par le joueur (`back` à la racine ou `CloseAll`), `openPanel` et `confirm` sont refusés pendant 2 s (`OpenBlocked`, `Cooldown`). Le délai tombe dès que le joueur rouvre le radial : une sélection du joueur n'est jamais bloquée.
- **Blocages** : `openPanel` et `confirm` sont aussi refusés (`OpenBlocked`) quand une raison d'`OpenBlocker` s'applique : menu pause, écran en fondu, focus d'une autre ressource, joueur au volant d'un véhicule au-delà de `input.vehicleSpeedLimit` (→ Q8), interface réservée (`Reserved`, ci-dessous).
- **Propriété.** `pushPanel` exige que le sommet de la pile soit `parentId` et appartienne à l'appelant (`NotOwner` sinon), et qu'aucun panneau de la pile n'ait déjà cet `id` (`AlreadyOpen`). `updatePanel`, `closePanel`, `resolveForm`, `removeRadialEntry` et `hidePrompt` n'agissent que sur ce qui appartient à l'appelant (`NotOwner`).
- **Quotas et débit** : 4.2.
- **Mise à jour.** `updatePanel` remplace le descripteur, garde le focus sur le même identifiant d'élément (ou le plus proche si l'élément a disparu) et garde les saisies en cours d'un formulaire pour les champs encore présents.
- **Réponse tardive d'un formulaire.** `resolveForm` pour la dernière soumission s'applique, même après le délai de 10 s, tant que le formulaire est ouvert. Pour une soumission plus ancienne, il est ignoré et journalisé.
- **Après une sélection radiale**, la page passe en mode `Waiting` : focus gardé, curseur caché, rien d'affiché, pendant 1 s au plus. L'interface est **réservée** à la ressource choisie : `openPanel` et `confirm` d'une autre ressource sont refusés (`OpenBlocked`, `Reserved`), y compris depuis le `onClose` d'un panneau que la sélection vient de retirer. L'`openPanel` de la ressource choisie met fin à `Waiting` ; sans lui, le focus est rendu au jeu avec une ligne de journal (→ D32).
- **Confirmation détruite.** Chaque calque de confirmation détruit (fermeture de la pile, remplacement par un `openPanel` accepté de la même ressource, refus de l'affichage) donne un `ConfirmAnswered(false)`, une seule fois par confirmation : sans lui, l'`Occupied` ci-dessus ne finirait jamais pour les autres ressources. Une réponse tardive pour une confirmation déjà retirée est ignorée.
- **Fermeture hors du sommet.** `closePanel` d'un panneau qui n'est pas au sommet ferme aussi les panneaux au-dessus ; chaque panneau coupé reçoit son `PanelClosed(ClosedByOwner)`, dans le même `Event`.
- **Arrêt d'une ressource.** Tout ce qu'elle possède disparaît (entrées radiales, panneaux, confirmations, invites). Si la pile devient vide, le focus est rendu au jeu. Un `onResourceStop` n'est cru **que s'il vient du moteur** : `GetInvokingResource()` est vide. Un `TriggerEvent('onResourceStop', <nom>)` lancé par une autre ressource est ignoré et écrit comme appel forgé (3.8). Le kit n'utilise pas `GetResourceState` pour cela : FiveM n'affecte jamais l'état `stopping`, et `GetResourceState` rend encore `started` pendant un vrai arrêt. Même règle pour l'arrêt du kit lui-même et pour les deux SDK (4.6).
- **Redémarrage du kit.** Le kit émet l'évènement local `omk_ui:ready` **une seule fois par démarrage, au premier `Boot`** envoyé à la page (→ J4-D13) ; un rechargement de la page ne l'émet plus : les panneaux perdus reçoivent déjà leur `PanelClosed`, et les ressources gardent leurs gestionnaires. Le SDK s'y abonne pour réenregistrer les entrées radiales (il ne ferme rien : seul l'arrêt réel du kit ferme tout, 4.6). Une ressource déclare `dependency 'omk_ui'` dans son manifeste, pour que FiveM démarre le kit avant elle, **sauf une ressource dont la partie serveur doit survivre au kit** : `omk_access` (jalon 5) ne la déclare pas, parce que FiveM l'arrêterait avec le kit et ne la relancerait pas, et que le serveur resterait ouvert (plus de barrière de connexion) jusqu'à un `ensure` manuel. Sa barrière de connexion est côté serveur et ne dépend pas du kit ; l'administration en jeu reprend à `omk_ui:ready` (`onClose(kitStopped)`, entrée radiale réenregistrée par le SDK), et la ressource marche par la console si le kit est absent. **Conséquence relevée en jeu le 29/11** : FiveM arrête une ressource qui déclare cette dépendance **avant** le kit à chaque `stop`, `restart` et `ensure omk_ui`, et ne la relance pas. Elle ne voit donc jamais `onClose(kitStopped)` ni `omk_ui:ready` : ses entrées radiales reviennent avec son propre redémarrage (`ensure` de la ressource). Seule une ressource qui charge `@omk_ui/lib/client.lua` **sans** déclarer la dépendance (l'inclusion ne la crée pas) reste vivante : elle voit l'arrêt réel, reçoit `onClose(kitStopped)` puis retrouve ses entrées radiales à `ready`. Vérifié en jeu avec `omk_access` (séance 1 du 30/11, point 4 de 8.8) : `restart omk_ui` liste ouverte ferme la liste, l'entrée « Accès » revient au F1, la liste blanche reste active.

**Réponses** (→ D25) : chaque propriétaire reçoit ses réponses par **son propre export** `omk_ui_reply(reply)`, enregistré à l'exécution par le SDK (ou à la main, 4.7). Le kit l'appelle dans un `try` ; un échec (export absent, ressource arrêtée, erreur dans l'export) est journalisé (`ReplyUndelivered`). L'export ne fait que mettre la réponse en file et rend la main tout de suite ; le gestionnaire tourne plus tard, hors de l'appel (4.6). Aucune autre ressource ne reçoit ces réponses par erreur, mais une ressource hostile pourrait tenter de les détourner (3.8). L'export vérifie `GetInvokingResource() === 'omk_ui'` : aucune autre ressource ne les forge (S12 : un export enregistré à l'exécution est appelable et y voit la ressource appelante).

**Export serveur** : `notify(target, notification)`, `target` = source d'un joueur ou `-1` pour tous. Rend un `CallResult`. Il passe par l'évènement réseau `omk_ui:notify` ; le transport client ignore un déclenchement local, puis la charge est revalidée (3.8). L'export rend `Done`, ou `Refused` pour une cible inconnue ou une notification invalide ; il journalise la ressource appelante et ne la refuse jamais.

**Évènement** : `omk_ui:ready` (local, client, sans charge, émis au premier `Boot` seulement) ; le SDK ignore un `ready` dont `GetInvokingResource()` n'est pas `omk_ui`.

**Constantes du lien entre le kit et les ressources** (jalon 4) : `KIT_RESOURCE` (`'omk_ui'`), `REPLY_EXPORT` (`'omk_ui_reply'`) et `KIT_READY_EVENT` (`'omk_ui:ready'`), définies une seule fois dans `omk-ui-sdk` (`src/contract/kit-link.ts`, exportées par `@openmemorykit/ui/contract`) et importées par l'adaptateur `sdk/fivem` et par le kit.

Les commandes passent seulement par les exports du kit (réponse synchrone, propriétaire fiable), les réponses seulement par l'export du propriétaire. Une seule façon de faire chaque chose.

### 4.6 Comment une ressource reçoit les réponses

Trois niveaux, du plus brut au plus confortable :
1. **Brut** : appeler les exports et enregistrer soi-même l'export `omk_ui_reply`, avec le contrôle de `GetInvokingResource()`. Utile pour une ressource qui ne veut aucun fichier du kit.
2. **SDK TS** (`@openmemorykit/ui/sdk`), inclus dans le bundle de la ressource.
3. **SDK Lua** (`@omk_ui/lib/client.lua`) : la même façade, dans une table globale au nom du sigle, `OmkUi`, pour éviter une collision avec une table `UI` d'une autre bibliothèque. Un seul fichier, `lib/client.lua`, livré avec la ressource (2.4) et chargé par une ligne du manifeste consommateur ; `OmkUi` est la seule globale qu'il crée.

Une ressource n'utilise **qu'un seul SDK** : charger le SDK Lua et le SDK TS dans la même ressource enregistre `omk_ui_reply` deux fois, et le dernier gagne.

Le SDK TS est coupé en deux (→ P0-3 de la relecture) :

| Partie | Rôle | `tsconfig` |
|---|---|---|
| `sdk/core` | pur : file des réponses vidée hors de l'appel (par `defer`), table `panelId → gestionnaires`, distribution des réponses, promesses de `confirm` et des formulaires, appel de `resolveForm` avec le bon `submissionId`, réenregistrement des entrées radiales à `ready`, règlement de tout ce qui attend à l'arrêt du kit (distinct de `ready`, → J4-D13), normalisation des réponses. Il ne parle au kit que par le port `KitGateway`. Testé avec un faux de ce port. | `tsconfig.pure.json` |
| `sdk/fivem` | adaptateur de `KitGateway` (`createFivemGateway`) et `createUiClient` : `exports['omk_ui'][…]`, `defer` par `setImmediate`, enregistrement de l'export `omk_ui_reply` avec contrôle de l'appelant, `omk_ui:ready` avec contrôle de l'appelant, `onResourceStop('omk_ui')` venu du moteur. Détail ci-dessous. | `tsconfig.sdk.json` (`@citizenfx/client`) |

Signatures :

```ts
export const KitExport = {
  OpenPanel: 'openPanel',
  PushPanel: 'pushPanel',
  UpdatePanel: 'updatePanel',
  ClosePanel: 'closePanel',
  ResolveForm: 'resolveForm',
  Confirm: 'confirm',
  Notify: 'notify',
  AddRadialEntry: 'addRadialEntry',
  RemoveRadialEntry: 'removeRadialEntry',
  ShowPrompt: 'showPrompt',
  HidePrompt: 'hidePrompt',
} as const
export type KitExport = ValueOf<typeof KitExport>

export interface KitGateway {
  call(name: KitExport, args: readonly unknown[]): unknown
  onReply(listener: (reply: unknown) => void): void
  onKitReady(listener: () => void): void
  onKitStopped(listener: () => void): void
  defer(task: () => void): void
  warn(warning: SdkWarning): void
}

export const SdkWarningKind = {
  InvalidReply: 'invalidReply',
  UnknownTarget: 'unknownTarget',
  SubmitFailed: 'submitFailed',
  CallRefused: 'callRefused',
  InvalidCallResult: 'invalidCallResult',
} as const
export interface SdkWarning { readonly kind: ValueOf<typeof SdkWarningKind>; readonly detail: string }

export interface PanelHandlers {
  readonly onSelect?: (itemId: string) => void
  readonly onChange?: (itemId: string, value: FieldValue) => void
  readonly onClose?: (reason: CloseReason) => void
}

export interface FormHandlers {
  readonly onSubmit: (values: Readonly<Record<string, FieldValue>>) => Promise<FormResult>
  readonly onClose?: (reason: CloseReason) => void
}

export interface UiClient {
  version(): { readonly kit: string; readonly contract: readonly number[] } | null
  openMenu(panel: MenuPanel, handlers: PanelHandlers): CallResult
  pushMenu(panel: MenuPanel, parentId: string, handlers: PanelHandlers): CallResult
  openForm(panel: FormPanel, handlers: FormHandlers): CallResult
  updatePanel(panel: Panel): CallResult
  closePanel(panelId: string): CallResult
  confirm(request: ConfirmRequest): Promise<boolean>
  notify(notification: Notification): CallResult
  addRadialEntry(entry: RadialEntry, onSelect: (childId: string | undefined) => void): CallResult
  removeRadialEntry(entryId: string): CallResult
  showPrompt(prompt: Prompt, onComplete: () => void): CallResult
  hidePrompt(promptId: string): CallResult
}

export function createUiClientCore(gateway: KitGateway): UiClient
export function createFivemGateway(): KitGateway
export function createUiClient(): UiClient
```

`createUiClient` compose les deux : c'est le seul appel qu'une ressource TS écrit. Il est **mémorisé** sur `globalThis[Symbol.for('omk_ui.sdk')]` (→ J4-D3) : deux scripts d'une même ressource partagent un contexte V8, et un second appel rend le même client au lieu d'enregistrer un second `omk_ui_reply` qui écraserait le premier en silence. `version()` (→ J4-D14) rend la réponse de l'export `version` du kit, `{ kit, contract }`, ou `null` si l'appel lève : les deux SDK ont la même façade. Sous-chemins publiés par `exports` du paquet : `./contract`, `./validation`, `./sdk` (`createUiClient`, `createFivemGateway` et tout ce que `./sdk/core` exporte), `./sdk/core` ; le paquet n'a pas de champ `files`, il est servi en sources TS par la dépendance git (2.5).

Invariants du kit, dont dépend le SDK (jalon 1) :
- **Un `PanelClosed` par ouverture `Done`**, ni zéro ni deux : le SDK apparie les fermetures aux ouvertures d'un même `panelId` dans l'ordre. Cela vaut pour `closePanel`, `back`, `CloseAll`, la sélection radiale (`PanelClosed(RadialSelection)` par panneau retiré), la fermeture en cascade, le remplacement par `openPanel` (`ClosedByOwner`) et un `pushPanel` refusé (`Discarded`). Seul l'arrêt d'une ressource n'en émet pas : son propriétaire est parti.
- **Aucune réponse pour une instance après son `PanelClosed`**, même au sein d'un même `Event` ; la réponse est liée à son instance dès sa réception.
- Le SDK garde au plus **8 instances** ouvertes par `panelId` ; au-delà, la plus ancienne est évincée comme `ClosedByOwner` et ses réponses suivantes donnent `UnknownTarget`.
- **Réponses et résultats d'appel** passent par `validateContract` : la borne de 256 Ko du contrat s'y applique aussi, et les champs inconnus sont retirés, non refusés (un kit plus récent peut enrichir une réponse). Budget de test : 400 ms pour 10 000 réponses invalides (31 ms mesurés après chauffe, règle des 10 fois).

Règles du SDK :
- **Aucun gestionnaire ne tourne dans l'appel de l'export.** L'export `omk_ui_reply` met la réponse en file et rend la main ; la file se vide par `defer` (tâche différée `setImmediate` en JS, présent dans le V8 du client alors que `queueMicrotask` n'y existe pas, S9 ; thread neuf `CreateThread` en Lua), une réponse après l'autre, dans l'ordre. `confirm` marche donc dans n'importe quel gestionnaire ; un gestionnaire qui rappelle le kit le fait après la fin d'`ApplyPageEvent` ; un gestionnaire lent ne bloque pas la frame du kit.
- `openForm` appelle `onSubmit`, attend la promesse puis appelle `resolveForm` avec le `submissionId` reçu. Une promesse rejetée devient un `Rejected` sans message ni erreurs, que la page affiche avec son message générique traduit, et un avertissement `SubmitFailed`.
- Le cœur pur n'écrit rien lui-même : il signale par `KitGateway.warn` (réponse invalide ou pour une cible inconnue, soumission en échec, `confirm` refusé, résultat d'appel illisible) ; l'adaptateur `sdk/fivem` journalise. Un `confirm` refusé par le kit rend `false`. Un appel dont l'export lève ou rend un résultat illisible rend `Refused` (report du 26/11, plan du jalon 1).
- `removeRadialEntry` retire aussi l'entrée de la liste réenregistrée à `ready`.
- **L'arrêt du kit et `ready` sont distincts** (→ J4-D13). À l'arrêt réel du kit seulement : les `confirm` en attente se règlent à `false`, chaque `onClose` reçoit `KitStopped`, la table des gestionnaires est vidée. À `ready` : les entrées radiales sont réenregistrées, rien d'autre (une entrée déjà présente est simplement remplacée par le kit, sans refus ; tout autre refus donne l'avertissement `callRefused`) ; un rechargement de la page n'émet pas `ready` (4.5), et le SDK ne ferme rien de lui-même. L'arrêt est retenu seulement si `GetInvokingResource()` est vide (4.5, 3.8). Une ressource qui déclare `dependency 'omk_ui'` est arrêtée avant le kit et ne voit pas cet arrêt (4.5).
- **`onComplete` d'une invite** tourne à chaque fin de maintien tant que l'invite est affichée : le kit la garde affichée et renvoie `PromptCompleted` à chaque nouveau maintien. `hidePrompt`, le remplacement par une invite de même `id` et l'arrêt du kit font oublier le gestionnaire (SDK 0.3.1 ; avant, la première fin l'oubliait et la seconde ne donnait que `unknownTarget`).

**Adaptateur FiveM réel** (`createFivemGateway`, jalon 4) :
- `call` : `exports['omk_ui'][nom](...arguments)` ; une exception est rendue telle quelle au cœur, qui la change en `Refused` ; un export du kit absent donne un `CallResult` `Refused` au niveau de `createUiClient` ;
- `onReply` : enregistre `omk_ui_reply` à l'exécution ; ignore tout appel dont `GetInvokingResource()` n'est pas `omk_ui`, met la réponse en file et rend `undefined` tout de suite ; le gestionnaire tourne après `setImmediate` ;
- `onKitReady` : évènement `omk_ui:ready`, ignoré si `GetInvokingResource()` n'est pas `omk_ui` ;
- `onKitStopped` : `onResourceStop`, retenu si le nom est `omk_ui` **et** `GetInvokingResource()` est vide ;
- `warn` : ligne `[omk_ui sdk] <genre>: <détail>` en anglais (les avertissements s'adressent aux développeurs), détail neutralisé (codes de couleur `^0` à `^9`, caractères de contrôle, caractères de format `\p{Cf}`) ;
- appel forgé (réponse, `ready` ou arrêt) : ignoré, une ligne `forgedCall` par minute et par évènement, horloge `GetGameTimer`, nom de l'appelant neutralisé (3.8).
- Les réponses sont normalisées avant d'atteindre un gestionnaire : `childId` absent vaut `undefined`, jamais `null`.

**SDK Lua** (jalon 4, `omk_ui/lib/client.lua`) : même façade que `UiClient` (`OmkUi.openMenu`, `pushMenu`, `openForm`, `updatePanel`, `closePanel`, `confirm`, `notify`, `addRadialEntry`, `removeRadialEntry`, `showPrompt`, `hidePrompt`, `version`), les vocabulaires du contrat en tables (`OmkUi.PanelKind`, `CloseReason`, `FormOutcome`, `SdkWarningKind`…, égales à `fixtures/vocabularies.json`), et les mêmes règles que `sdk/core`, avec ces différences :
- **Threads.** `omk_ui_reply` met la réponse en file et rend la main. Chaque réponse acceptée reçoit son propre `CreateThread`, créé dans l'ordre de réception : un gestionnaire qui attend (`confirm`, `onSubmit` qui attend le serveur) ne retient pas les réponses suivantes. La promesse d'un `confirm` est réglée dans un `CreateThread` neuf, jamais dans l'appel de l'export. L'ordre des `CreateThread` d'une même frame est FIFO (relevé en jeu le 29/11, huit cas, client et serveur) ; `coroutine.isyieldable()` est vrai dans un gestionnaire d'évènement et dans un export, donc `confirm` marche dans tout gestionnaire.
- **`confirm` hors thread** : erreur `OmkUi.confirm must run inside a thread (CreateThread)` (`coroutine.isyieldable()` faux).
- **Pas de validation des appels** (→ J4-D2) : le kit valide déjà à l'export (4.4) ; un `Refused` est imprimé avec son chemin et son code, en ligne de journal et non en avertissement. Écrire un validateur Lua complet serait une seconde définition du contrat. Une fonction dans la charge est transmise telle quelle au kit, qui la refuse (`FunctionNotAllowed`), et n'est jamais appelée par le SDK.
- **Contrôle des réponses** par une liste fermée par genre (`ReplyKind`) : champs attendus présents et du bon type, `submissionId` entier, `reason` dans `CloseReason`, `value` chaîne, nombre ou booléen ; sinon avertissement `invalidReply` et rien d'appelé.
- **`onSubmit` synchrone** (→ J4-D12) : `onSubmit(values)` rend directement le `FormResult`, et non une promesse ; il tourne dans son propre thread et peut attendre le serveur (promesse et `Citizen.Await`). Un `outcome` hors `FormOutcome`, une valeur illisible ou un `onSubmit` qui lève donnent `resolveForm` avec `Rejected` et l'avertissement `submitFailed`, comme en TS.
- **Avertissements** aux mêmes moments qu'en TS (`invalidReply`, `unknownTarget`, `submitFailed`, `callRefused`, `invalidCallResult`), préfixe `[omk_ui sdk]`, en anglais.
- **Appels forgés** (`omk_ui_reply`, `omk_ui:ready`, `onResourceStop`) : mêmes règles que l'adaptateur TS (appelant vérifié, une ligne `forgedCall` par minute et par évènement). Relevé en jeu le 29/11 : l'appelant d'un export Lua enregistré à l'exécution est lisible (S12 portait sur un export JS).
- Les longueurs de texte se comptent par `utf8.len`, jamais par `#` (4.2) ; aucune globale hors `OmkUi`.

**Scénarios partagés** (→ J4-D4) : `omk-ui-sdk/fixtures/sdk-scenarios/<nom>.json` décrit, par des étapes (`call`, `reply`, `flush`, `kitStopped`, `kitReady`, `forgedReply`, attentes `expectResult`, `expectHandlers`, `expectKitCalls`, `expectWarnings`), ce que fait un SDK face à un faux kit. Les tests de `sdk/core` (TS) et ceux du SDK Lua (busted, 8.2) rejouent les mêmes fichiers, pour que les deux SDK ne divergent pas sans alarme ; `flush` est le seul moment où tournent les tâches différées. Les scénarios ne contiennent que des appels valides (le SDK TS valide en local, le SDK Lua non) et des réponses invalides refusées par les deux. `fixtures/vocabularies.json` (vocabulaires du contrat que le SDK Lua reprend, plus `SdkWarningKind`) est écrit par `npm run fixtures:write` et comparé par un test.

### 4.7 Exemples d'appel

Whitelist en TS, liste et retrait avec confirmation :

```ts
const ui = createUiClient()

ui.openMenu(
  {
    version: ContractVersion.V1,
    kind: PanelKind.Menu,
    id: WhitelistPanel.List,
    title: translate(Message.WhitelistTitle),
    subtitle: translate(Message.PageCounter, { page, pageCount }),
    items: [
      { kind: ItemKind.Toggle, id: WhitelistItem.Enabled, label: translate(Message.WhitelistEnabled), value: settings.enabled },
      { kind: ItemKind.Action, id: WhitelistItem.Add, label: translate(Message.AddPlayer), icon: IconName.Plus, variant: ActionVariant.Primary },
      ...pageOfPlayers.map(toPlayerLink),
      ...pagingLinks(page, pageCount),
    ],
  },
  { onSelect: handleListSelection, onChange: handleToggle },
)
```

Formulaire d'ajout :

```ts
ui.openForm(
  {
    version: ContractVersion.V1,
    kind: PanelKind.Form,
    id: WhitelistPanel.Add,
    title: translate(Message.AddPlayer),
    submitLabel: translate(Message.Add),
    items: [
      {
        kind: ItemKind.Text,
        id: WhitelistField.Identifier,
        label: translate(Message.Identifier),
        value: '',
        maxLength: IDENTIFIER_MAX_LENGTH,
        rules: [{ kind: RuleKind.Required }, { kind: RuleKind.Format, format: TextFormat.PlayerIdentifier }],
      },
    ],
  },
  { onSubmit: (values) => requestAddition(values) },
)
```

`requestAddition` envoie au serveur de la whitelist, qui revérifie tout (3.8), et rend `Accepted`, ou `Rejected` avec `fieldErrors` (« Cet identifiant est déjà autorisé »).

Même chose en Lua, avec le SDK :

```lua
OmkUi.openMenu({
  version = OmkUi.ContractVersion.V1,
  kind = OmkUi.PanelKind.Menu,
  id = Panel.List,
  title = T('whitelist.title'),
  items = items,
}, {
  onSelect = onListSelection,
  onChange = onToggle,
})

local confirmed = OmkUi.confirm({
  version = OmkUi.ContractVersion.V1,
  id = 'remove-' .. player.id,
  title = T('whitelist.remove.title'),
  text = T('whitelist.remove.text', { name = player.name }),
  confirmLabel = T('whitelist.remove.confirm'),
  danger = true,
})
```

`OmkUi.confirm` est bloquant dans un thread Lua (`Citizen.Await` sur la promesse du SDK). Les gestionnaires du SDK Lua tournent tous dans un thread neuf (4.6) : `confirm` marche donc dans `onListSelection`. Hors thread (code de premier niveau d'un script), il rend une erreur claire.

En brut, sans SDK :

```lua
local result = exports['omk_ui']:notify({ version = 1, tone = 'success', title = 'Joueur ajouté' })

exports('omk_ui_reply', function(reply)
  if GetInvokingResource() ~= 'omk_ui' then return end
  CreateThread(function() handleReply(reply) end)
end)
```

L'export brut ne bloque pas non plus : il rend la main tout de suite et traite la réponse dans un thread neuf. Relevé (S14) : un export Lua qui fait `Citizen.Wait` ou `Citizen.Await`, appelé depuis JS, rend aussitôt une promesse à l'appelant, réglée plus tard avec la valeur de retour, et la suite du gestionnaire tourne ; un export qui lance `CreateThread` et rend la main rend sa valeur tout de suite. Le kit ne serait donc pas bloqué, mais le gestionnaire finirait après l'appel, hors de l'ordre de la file : la règle de 4.6 reste.

**Guide et exemples** (jalon 4). Les extraits de cette section sont des esquisses. La référence d'usage est le guide « créer un menu de zéro » (`omk-examples`, `docs/create-a-menu.md` et `docs/creer-un-menu.md`, du dossier vide au menu qui marche, Lua et TS côte à côte) et les deux ressources d'exemple `omk_example_lua` et `omk_example_ts`, qui font le même menu « Notes » (entrée radiale, liste paginée par `updatePanel`, formulaire revérifié par le serveur, sous-menu, confirmation, notification, invite « Maintenir [E] ») avec les mêmes noms d'écran et d'identifiant. Un test de garde du dépôt exige que chaque bloc `lua` ou `ts` du guide soit un extrait exact d'un fichier d'exemple et que chaque fonction du SDK figure dans sa table de référence. Les exemples sont à plat (un fichier par écran, sans les couches du kit). L'architecture complète est montrée par `omk_access` (jalon 5), exemple de référence d'une ressource de taille réelle : domaine pur sans `@citizenfx`, application avec ses ports, infrastructure (KVP, SDK du kit, évènements réseau, horloge), un fichier par cas d'usage et par écran, des deux côtés ; son README donne l'ordre de lecture du code.

### 4.8 Listes longues : pagination par la ressource

La recherche est hors v1. Une ressource qui liste plus de joueurs qu'elle n'en veut à l'écran (la whitelist : pages de 50) suit ce motif :
- la dernière ligne est un `Link` « Page suivante », avec la valeur « 2/7 » ; la première, si besoin, un `Link` « Page précédente » ;
- à `ItemSelected` sur l'une d'elles, la ressource appelle `updatePanel` avec la page voulue ; le focus se pose sur la ligne de même identifiant, donc sur le lien de pagination, ce qui permet d'enchaîner les pages : le lien reste en attente (`LinkPending`, 1 s) tant que la ressource n'a pas répondu, et un `updatePanel` du panneau qui porte le lien en attente efface cette attente, pour que le `confirm` suivant sur « Page suivante » ne soit pas perdu ;
- le sous-titre porte le compteur (« Page 2 sur 7 · 342 joueurs »).

Rien dans le kit n'est propre à la pagination : c'est un usage de `Link` et d'`updatePanel`. Jusqu'à 1 000 éléments, une ressource peut aussi tout envoyer d'un bloc.

---

## 5. Entrées

### 5.1 Touche unique

Au clavier, une commande à deux états, `+omk_ui_radial` / `-omk_ui_radial`, déclarée par `RegisterKeyMapping('+omk_ui_radial', libellé, 'keyboard', 'F1')` : réassignable par le joueur dans les réglages de touches de GTA.

À la manette, le geste passe par le contrôle 0 (View, `INPUT_NEXT_CAMERA`), lu directement (décision 3-A du 26/11) :
- en `Idle`, un tick léger lit `IsControlJustPressed(0, 0)` à chaque frame, et ne retient l'appui que si la modalité est manette (`IsUsingKeyboard(2)` faux) : au clavier, le contrôle 0 est V, qui ne doit rien ouvrir. La lecture de `d0:0` est relevée à la manette Xbox seulement (S8). Avec `input.padHoldGesture = false`, ce tick ne tourne pas. Pendant la pause du kit (une autre ressource a le focus, 5.7), il tourne aussi et l'appui y vaut le `+`. Si l'ouverture est refusée à l'enfoncement (raison de `open-blockers` : menu pause du jeu, focus pris par une autre ressource, écran en fondu, véhicule), l'appui est journalisé (`openRefused` avec sa raison `OpenBlocker`), le contrôle 0 n'est pas bloqué et la vue change comme sans le kit ;
- la liaison secondaire `~!+omk_ui_radial` sur `PAD_DIGITALBUTTON` `SELECT_INDEX` est retirée. Relevé (S8) : elle ne s'est pas déclenchée (une liaison déjà enregistrée chez le joueur par un déploiement précédent a pu masquer la valeur par défaut, non vérifié), et `PAD_DIGITALBUTTONANY` `SELECT_INDEX` ne part pas sur View, mais sur la croix droite et sur RB.

Le libellé vient de la traduction (`keybind.radial`). La touche par défaut ne s'applique qu'aux joueurs qui n'ont encore jamais eu cette commande : changer le défaut plus tard ne déplace pas la touche des joueurs existants (écrit dans le README). En 0.3.0 la touche par défaut n'est pas réglable par la config : `F1` est une constante du script client (`DEFAULT_RADIAL_KEY`) et `config.lua` n'a aucune clé pour elle ; le joueur la réassigne dans les réglages de touches de FiveM. Les suggestions de chat `/+omk_ui_radial` et `/-omk_ui_radial` sont retirées au démarrage, comme le fait ox_lib.

**Une seule source par mode** (→ D5) :
- en mode `Idle`, seuls comptent les commandes `+`/`-` (clavier) et le contrôle 0 lu par le tick de repos (manette) ;
- hors `Idle`, les commandes `+`/`-` sont **ignorées** (une ligne de journal par session). L'intention `radial` vient alors de la page en modalité clavier-souris (elle a le focus clavier et reconnaît la touche liée), ou du contrôle 0 relevé par `pad-snapshot` en modalité manette (5.3).

Au `+`, ou à l'enfoncement du contrôle 0 relevé par le tick de repos, en mode `Idle` :
- la modalité est lue tout de suite (`IsUsingKeyboard(2)`) ;
- **clavier** : le radial s'ouvre à l'appui ;
- **manette** : `FrameLoop` démarre et bloque `DisableControlAction(0, 0, true)` (INPUT_NEXT_CAMERA) à chaque frame ; le radial s'ouvre quand le maintien atteint le seuil (300 ms par défaut, réglable de 200 à 800 ms). Le relâchement du contrôle 0, lu bloqué (`IsDisabledControlPressed(0, 0)` faux), tient lieu de `-`.

**Écart du jalon 3 (la commande `+` est la source clavier).** La commande `+omk_ui_radial` est toujours traitée comme un geste en modalité clavier-souris : elle ouvre à l'appui, quelle que soit la modalité lue. Aucune liaison manette n'étant enregistrée (les liaisons `~!` sont retirées), seul un `rbind` du joueur la déclenche à la manette, et le radial s'ouvre alors à l'appui, sans maintien. Le maintien de 300 ms et le contrôle 0 sont propres au tick de repos : la ligne « manette : `FrameLoop` démarre » ci-dessus décrit ce tick, pas la commande. La modalité lue à l'appui (`IsUsingKeyboard(2)`) sert à l'état de la session, au message `Modality` et au focus, pas au geste.

**Écart A (session du 28/11), soldé au jalon 5.** `IsUsingKeyboard(2)` peut rester vrai une frame après la dernière touche du clavier : V au clavier est aussi le contrôle 0, et aucune native ne sépare View de V. Un appui sur View à la manette juste après une conduite au clavier était lu en modalité clavier : le tick de repos l'ignorait (pas de radial sur l'appui long) et le jeu changeait la vue. Règle posée : un appui lu en modalité clavier n'est plus écarté tout de suite, il est **confirmé à l'image suivante** si la manette est alors lue et si View est toujours tenu ; il devient alors l'appui de la manette. Limite : un appui plus court qu'une image, ou une modalité qui reste clavier plus d'une image, reste ignoré. Vérifié en jeu (séance 1 du 30/11) : Back maintenu à la manette juste après la conduite au clavier ouvre la roue, 3 essais sur 3, la vue ne bouge pas.

Caméra, à la manette (S5, relevé à pied, en voiture, à moto, en avion et en vue capot) :
- le jeu change de vue **au relâchement** d'un appui court sur View (à la frame qui suit), jamais à l'enfoncement ; un appui long ne change rien (aucun changement à partir de 288 ms dans le relevé, changement jusqu'à 161 ms). Bloquer le contrôle 0 de l'appui au relâchement suffit à pied et en voiture : avec ce blocage, aucun changement de vue n'est relevé (dans le relevé, le blocage partait du `+` de la commande ; le tick de repos le pose dès la frame de l'enfoncement, avant le relâchement où le jeu change de vue). À moto, en avion et en vue capot, seul le jeu sans blocage est relevé ; la vue y change aussi au relâchement, et le blocage y est attendu suffisant, sans mesure ;
- **appui long** : rien à rétablir, aucun mode de vue n'a bougé. Pourtant, à la question « un éclair de l'autre vue a-t-il été vu ? », la réponse a été « oui » à pied et en voiture, sur ces appuis longs bloqués. Quelque chose de visible s'est produit malgré le blocage, et sa cause reste inconnue : la sonde ne lit que les modes de vue, pas l'image rendue. À regarder au point 4 de 8.8. **Jalon 5 :** un appui long ouvrant le radial écrit une ligne `longPressView` (contexte, vue avant, vue après) ; sur 5 appuis longs à pied (séance 1 du 30/11), aucun éclair n'a été revu et la vue est restée la même. La cause, jamais trouvée, n'est pas corrigée ;
- **appui court** (relâchement avant le seuil) : le blocage a empêché le changement ; le kit pose la vue suivante donnée par `camera-cycle` (`0 → 1 → 2 → 4 → 0` dans tous les contextes relevés, sans `CINEMATIC = 3` ; sans les modes de `input.cameraSkippedModes`, par exemple la première personne interdite par le serveur), puis relit la vue obtenue et journalise `cameraReplayed` (avant, attendue, obtenue). Le seuil du jeu (entre 161 et 288 ms) est plus court que celui du kit (300 ms par défaut) : un appui entre les deux change la vue avec le kit, alors que le jeu seul ne l'aurait pas changée ;
- `open-gesture` revient à `Idle` à chaque changement de mode : le `-` peut ne jamais arriver une fois le focus NUI pris.
- **fermeture par View** : quand le radial se ferme par un appui sur View, la garde au relâchement bloque aussi le contrôle 0 jusqu'au relâchement (2 s au plus, 5.2). Sinon, comme le jeu change de vue au relâchement (S5), la vue changerait à la fermeture.

Le contrôle 244 (INPUT_INTERACTION_MENU, M / Back) n'est jamais lu ni bloqué : si un serveur a déjà un menu sur l'appui long de Back, il change `input.padHoldGesture` en `false` et ses joueurs manette passent par une autre touche liée à la main (`rbind`). Le geste manette ne se réassigne pas dans les raccourcis de FiveM, puisque le contrôle 0 est lu directement : la config serveur est le recours.

Libellé de la touche liée (S7, relevé le 26/11) :
- lu par `GetControlInstructionalButton(0, GetHashKey('+omk_ui_radial') | 0x80000000, true)` (en JS, `GetHashKey` : `joaat` n'existe qu'en Lua). La forme signée et la forme non signée (`>>> 0`) rendent la même chose : pas de `>>> 0` ;
- le résultat a un préfixe de deux caractères : `t_` suivi du texte pour une lettre (`t_G`, `t_E`, `t_N` relevés), `b_` suivi d'un code pour les trois touches relevées sans texte, F1 comprise (une touche non relevée peut rendre l'une ou l'autre forme). Codes relevés :

| Forme | Touche |
|---|---|
| `b_170` | F1 (touche par défaut du radial) |
| `b_194` | Flèche haut |
| `b_102` | clic molette |

- une forme `t_` s'affiche telle quelle ; une forme `b_` s'affiche par cette table, avec un libellé de repli (« touche liée ») pour un code absent. La page reconnaît en modalité clavier-souris une touche `t_` et une touche `b_` de la table. Pour un code absent de la table, le radial se ferme par `back`, et le journal le dit ;
- relu à chaque ouverture, pas seulement au démarrage : la forme suit une réassignation faite en cours de session (relevé) ;
- seule la liaison clavier se lit ainsi. View (contrôle 0) n'est pas une liaison : c'est une constante dans la légende et dans `debug`.

### 5.2 Focus NUI

| Mode de la page | Modalité | `SetNuiFocus(focus, cursor)` | `SetNuiFocusKeepInput` | Contrôles du jeu, à chaque frame |
|---|---|---|---|---|
| `Idle` (notifications, invites) | toutes | `false, false` | `false` : le réglage du kit, propre à la ressource (S6) | libres ; seuls sont lus le contrôle 0 en modalité manette (tick de repos, 5.1) et, invite affichée, la touche d'interaction (5.8) |
| `Radial`, `Waiting`, `Panels` | clavier-souris | `true, true` (`false` en `Waiting`) | **`false`** | `DisableAllControlActions(0)` ; 199, 200 et 322 bloqués aussi sur l'instance 2 ; 249 : essai partiel de la session complémentaire, écart ouvert (« Voix ») |
| `Radial`, `Waiting`, `Panels` | manette | `true, false` | **`false`** | idem, plus lecture des contrôles bloqués (5.3) |
| `Panels` seul, à pied (jalon 6, convar `omk_ui_walk` à `on`, « Marche avec un panneau ouvert ») | manette | `true, false` | **`false`** | **pas** de `DisableAllControlActions` : blocage sélectif des contrôles de chaque bouton lu par la page, sur l'instance 0 ; 199, 200 et 322 bloqués aussi sur l'instance 2 ; sticks libres |
| pause (une autre ressource a pris le focus) | toutes | rendu au jeu | **non touché** : il appartient à la ressource qui a le focus | aucun blocage |
| attente de la fin d'Échap (après une fermeture par Échap, 2 s au plus) | clavier-souris | `true, false` | `false` | comme en `Panels` ; la page ne prend que la fin de l'appui d'Échap |
| garde au relâchement (après une fermeture par Start, B ou View, 2 s au plus) | manette | `false, false` | même règle qu'en `Idle` | 199, 200, 322, 202 et 177, plus 0 si la fermeture vient de View, bloqués jusqu'au relâchement, vu par le jeu, du contrôle qui a fermé |

**Choix** (→ D5, révisée le 26/11, décision 1-A) : `keepInput` à `false` **dans toutes les modalités**, sans parade.
- La manette devait atteindre le script client pendant que la page a le focus : c'était la seule raison d'être de `keepInput`. Relevé (S2) : avec `keepInput` à `false`, les 12 contrôles de 5.3 arrivent quand même au script (`d0` et `d2`), axes compris.
- Avec `keepInput` à `true`, le clavier atteint le jeu **et les commandes liées de toutes les ressources se déclenchent**, même avec `DisableAllControlActions` (F2 ouvrirait un téléphone pendant la saisie). Or la page lit le clavier elle-même (5.4). Relevé (S1) : avec `keepInput` à `true`, F1 et la touche liée par `omk_probe_b` déclenchent leurs commandes et le script reçoit les arêtes de mouvement (`d0`) ; à `false`, la page reçoit tout et aucune commande ne part.
- La parade prévue le 25/11 pour la modalité manette (passer `keepInput` à `false` dès un évènement clavier reçu par la page) est retirée : sans `keepInput`, la première touche du clavier n'atteint plus le jeu. Elle marchait (S1 : la 1re touche déclenchait sa commande, la parade l'empêchait dès la 2e), mais elle faisait deux chemins à coder et à tester.
- Effet sur la voix en modalité manette : « Voix », ci-dessous (essai partiel, écart ouvert).

Le réglage `keepInput` est propre à chaque ressource, et sa lecture combine celui de toutes (S6 : le `false` posé par une autre ressource ne change pas ce que lit la sonde, qui garde son `true` ; cette autre ressource lit `1` juste après avoir posé `false`). Le kit ne mémorise donc pas de valeur d'avant : son propre réglage reste à `false` (il le repose au retour en `Idle`), sans effet sur celui d'une autre ressource. Un téléphone qui prend le focus pose son propre `keepInput` (souvent `true`, pour marcher en téléphonant), que le kit ne peut pas écraser. En pause, le kit ne touche pas à `keepInput` (5.7).

**Menu pause** (S3, relevé) : avec le focus et `DisableAllControlActions(0)` seul, ni Échap (`keepInput` à `false` comme à `true`) ni Start n'ouvrent la pause, et le jeu ne reçoit aucune arête de 199, 200 ou 322 (instances 0 et 2). `DisableAllControlActions(0)` suffit. Le kit garde en secours le blocage explicite de 199 (P / Start), 200 (Échap) et 322 sur les instances 0 et 2, et `SetPauseMenuActive(false)` à chaque frame. Start reste le `submit` du clavier virtuel (→ D35).

**Voix** (décision 1-A du 26/11 ; essai de la session complémentaire : verdict partiel, écart ouvert) :
- relevé (S13), avec le focus : `keepInput` à `true` (modalité manette), la touche N atteint le jeu et la voix passe ; `keepInput` à `false` (modalité clavier-souris), la voix ne passe pas et la commande liée de voix (Alt gauche, à la place de pma-voice) ne se déclenche pas. Le jeu voit pourtant l'appui (`d0:249`) avec `keepInput` à `false` ;
- essai de la session complémentaire : focus pris, `keepInput` à `false`, push-to-talk du jeu (`INPUT_PUSH_TO_TALK`, 249) réactivé après le blocage (`EnableControlAction(0, 249, true)`). **Résultat (26/11, verdict partiel) :** le jeu reçoit `n0:249` en `s13b.keyboard` (2 passages sur 2 ; il était absent en `s13.keyboard`, sans réactivation). En `s13b.pad`, le 249 n'est passé que lorsque le clavier était la dernière entrée et venait de N (second passage : `usingKeyboard` revenu à 1 avant l'appui). Au premier passage, la modalité est restée manette (`usingKeyboard` à `false`) et N, reçu par la page, n'a produit aucune arête : rien n'est arrivé au jeu. Aucune arête 249 n'est venue d'un bouton de la manette. Alt gauche ne fuit pas vers la commande liée. Les liaisons manette `ANY` partent encore sous le focus. La transmission de la voix elle-même n'est pas jugeable : `talking` restait faux partout, même sans focus (chat vocal ou micro inactif sur cette connexion). **Écart ouvert** : l'essai n'est pas refait ; à vérifier avec le chat vocal actif (commande `omk_probe run s13,s13b <id>`, environ 1 min 20), en séparant « N au clavier alors que la modalité est restée manette » et « bouton de voix de la manette ». Les deux cas restent donc ouverts :
  - **la voix du jeu passe** : 249 est réactivé dans toutes les modalités, sauf pendant la saisie dans un champ texte : la page envoie `TextEntry { active }` au `focus` et au `blur` d'un champ (3.7), et le client bloque de nouveau 249 tant que `active` est vrai. Sans cela, taper la lettre de la touche de voix (N par défaut) dans un champ transmettrait la voix pendant la frappe : `keyboard-source` ignore cette touche comme intention (3.3), ce qui ne protège pas la saisie native du navigateur. La limite de Q6 ne vise plus que les voix par commande liée (pma-voice et semblables), qui ne partent pas sans `keepInput`, et la saisie texte garde la voix coupée. Repli, si `TextEntry` n'arrive pas à temps (la lettre part avant que 249 soit rebloqué, vu au point 16 de 8.8) : 249 réactivé en modalité manette seulement (pas de champ texte physique, clavier virtuel), et la limite de Q6 reste entière au clavier. Ce repli n'a encore aucun relevé favorable : en S13b, le 249 n'a pas atteint le jeu en modalité manette ;
  - **la voix ne passe pas** : 249 n'est pas réactivé. La limite de Q6 s'étend à la modalité manette : aucune voix, ni du jeu ni par commande liée, tant que le kit a le focus. Le README le dit, et le point 16 de 8.8 change ;
- un joueur en modalité manette qui parle avec une touche du clavier fait basculer la modalité (relevé, S13 : `IsUsingKeyboard(2)` passe à vrai à l'appui de N) : le curseur apparaîtrait et la lecture de la manette s'arrêterait (5.3), au milieu de la phrase. Le client lit la touche liée à 249 (`GetControlInstructionalButton(0, 249, true)`, `t_N` relevé) et l'envoie à la page dans `Boot` ; la page l'ignore : ni intention, ni bascule de modalité. Côté client, la bascule est ignorée tant que 249 est tenu (5.6).

**Décision du jalon 3 : la convar `omk_ui_ptt`** (Q3 du plan, 27/11). L'essai de 249 se fait avec `omk_ui` lui-même. `omk_ui_ptt` vaut `blocked` (par défaut) ou `reenabled` ; elle se pose par `setr` dans la console (donc répliquée aux clients, sans redémarrage) et le client la relit à chaque application du focus. `blocked` : 249 reste bloqué comme le reste des contrôles pendant que le kit a le focus, et la limite de Q6 vaut dans toutes les modalités. `reenabled` : 249 est réactivé en `Radial`, `Waiting` et `Panels`, sauf pendant la saisie dans un champ texte (`TextEntry`, 3.7). **Verdict : la voix n'a pas été jugée à la session du 28/11**, faute d'un second joueur pour l'entendre ; l'écart reste ouvert (8.7) et le verdict passe au jalon 5. Le kit sort en 0.3.0 avec `blocked` et la limite gardée, écrite au README. La convar est un outil de développement.

**Véhicule** (→ Q8) : l'ouverture est refusée quand le joueur **conduit** (`GetPedInVehicleSeat(véhicule, -1)` est son personnage) au-delà de `input.vehicleSpeedLimit` (10 km/h par défaut) (`OpenBlocker.VehicleMoving`). `GetEntitySpeed` rend des m/s : la conversion passe par une constante nommée (`METERS_PER_SECOND_TO_KMH`, 3,6). Un passager n'est pas bloqué, puisqu'il ne conduit pas. En v1, le joueur ne se déplace pas avec un panneau ouvert. La suite décidée (Q8, option D, « après les tests ») est faite au jalon 6 : « Marche avec un panneau ouvert », ci-dessous. Les modules `focus-policy` et `pad-snapshot` sont restés des fonctions pures, ce qui a permis d'y ajouter ce mode sans toucher au reste.

**Marche avec un panneau ouvert** (jalon 6, → Q8, option D). Un panneau ouvert n'immobilise plus le personnage, à la manette seulement.
- **Manette seule.** Au clavier, marcher demanderait `keepInput` à `true`, et alors les touches liées de toutes les ressources partent (S1, ci-dessus) : au clavier et à la souris, le panneau reste immobile, comme en v1. Fait FiveM relevé le 02/12 : avec `SetNuiFocus(true, false)`, `keepInput` à `false` et sans `DisableAllControlActions`, le personnage avance au stick gauche et le stick droit tourne la caméra.
- **Réglage.** Convar `omk_ui_walk`, posée par `setr` et lue au client : `on` par défaut, `off` pour revenir au comportement du jalon 5 ; toute autre valeur compte comme `on`, avec une ligne en console (comme `omk_ui_ptt`). Ni le contrat déclaratif ni l'API publique ne changent (J6-D7) : le kit décide quels contrôles passent.
- **Conditions.** La marche ne vaut qu'en mode `Panels` (ni `Radial` ni `Waiting`, J6-D14), quand la convar est à `on`, la modalité est la manette, la saisie de texte est fermée, le jeu n'est pas en pause et `onFoot` est vrai. `onFoot`, lu par l'infrastructure, veut dire : ni dans un véhicule, ni dans l'eau, ni en chute ou en parachute, ni au sol (ragdoll), ni mort. Alors la décision de focus rend `disableAllControlActions` à faux et une liste de contrôles à bloquer ; hors de ces conditions, la décision de 5.2 est inchangée.
- **Blocage par bouton physique.** Pour chaque bouton que la page lit (A, B, X, Y, la croix, LB, RB, LT, RT, L3, R3, View, Start), la table `WALK_BLOCKED_CONTROLS` (`client/domain/walk-controls.ts`) donne **tous** ses contrôles de jeu à pied, d'après la liste de contrôles de la documentation de FiveM : A porte le sprint, B le rechargement et le corps à corps léger, X le saut, Y l'entrée en véhicule, la croix droite `INPUT_CONTEXT` (51), LB le ramassage `INPUT_PICKUP` (38, le contrôle des marqueurs d'ESX essayés en jeu), et ainsi de suite, avec les contrôles d'arme, de corps à corps et de téléphone qui partagent le bouton. Le blocage porte sur l'instance 0 ; 199, 200 et 322 restent bloqués sur les instances 0 et 2 comme avant. Les deux sticks passent. Un test vérifie la table bouton par bouton. La table compte 142 contrôles de jeu distincts sur 16 boutons ; la marche en bloque 144 sur l'instance 0 (la table plus 200 et 322, 199 y étant déjà) et 3 sur l'instance 2 (199, 200, 322).
- **Navigation.** En mode marche, la croix seule navigue ; le stick gauche ne navigue plus. Au passage marche et non-marche avec le stick tenu (saisie qui s'ouvre, entrée en véhicule, changement de modalité), l'état du stick est réamorcé : un stick déjà tenu ne produit aucune direction.
- **Légende.** Le message de mode de la page (protocole interne entre le client et la page, pas le contrat public) porte `walking` ; la légende montre « Marcher » et la croix à la place du stick. Après un rechargement de la page en marchant, le client renvoie la modalité et l'indicateur.
- **Voix.** La règle de « Voix » ci-dessus ne change pas : `omk_ui_ptt` s'applique aussi en marchant, et la limite de Q6 reste. La voix à plusieurs n'est pas jugée (reportée après le jalon 6).
- **Séance du 03/12** (8.8) : la marche est vérifiée à la manette, les douze boutons de 8.8 (2c) essayés un par un sans effet en jeu, la croix essayée pour la navigation (2b), LB (contrôle 38) devant un marqueur d'interaction d'ESX sans effet (la croix droite n'a pas été essayée devant un marqueur), le parachute équipé au sol sans effet sur la marche, `resmon` client 0,16 ms panneau ouvert en marchant (au-dessus de la cible de 0,15 ms du panneau ouvert, 6.8 ; 0,06 ms panneau ouvert sans marche à la séance du 30/11, autre version du kit ; écart non tranché : la marche bloque la table à chaque image).

**Garde au relâchement** (→ D34, réécrite le 26/11, décision 2-A). Une fermeture se fait **à l'appui** ; la touche, encore tenue, arriverait au jeu débloquée, et son relâchement pourrait ouvrir le menu pause (Échap, Start) ou changer la vue (View). Deux mécanismes, selon qui voit l'appui :
- **Échap au clavier** (`back` à la racine, ou `CloseAll` par Échap maintenu) : la page prend l'appui, le jeu ne le voit pas. La page ferme la colonne à l'appui, mais le client garde le focus NUI (curseur caché, `keepInput` à `false`, blocage de `Panels`) jusqu'à la fin de l'appui vue par la page : `EscapeReleased`, envoyé au `keyup` d'Échap (3.7). Secours : `blur` de la page (`Paused`) ou plafond de 2 s ; le premier des trois rend le focus. Attendu, non testé : le jeu ne voit jamais Échap. Un Échap tenu au-delà du plafond retombe dans le cas relevé par S4 (ci-dessous). Vérification au point 9 de 8.8 ;
- **manette** (Start, B, View) : le client lit ces contrôles et le jeu voit l'appui. `release-guard` garde 199, 200, 322, 202 et 177 bloqués, plus le contrôle 0 si la fermeture vient de View, jusqu'au relâchement du contrôle qui a fermé, vu par le jeu, avec un plafond de secours de 2 s (300 ms le 25/11). Start maintenu et View n'ont pas été mesurés : vérification aux points 4, 8 et 9 de 8.8.

Relevé (S4), à l'origine de cette règle : avec Start, la pause s'ouvre au relâchement sans garde, pas avec la garde ; B n'ouvre jamais la pause, mais son relâchement atteint le jeu sans garde ou après le plafond de 300 ms. Au clavier, la page prend l'appui d'Échap : le jeu ne le voit pas, et une garde « jusqu'au relâchement » lue côté jeu s'arrête à la frame de la fermeture ; un Échap tenu, focus déjà rendu, est alors arrivé au jeu 491 ms après la fermeture (arêtes de 200, 322, 202 et 177), puis la pause s'est ouverte au relâchement. Vu une seule fois ; cause probable : la répétition du clavier, non vérifiée (la page, qui n'avait plus le focus, ne voyait pas la suite de l'appui). Un Échap bref n'a pas ouvert la pause (deux étapes, durée de l'appui non lue).

Le curseur suit la modalité : à chaque changement de modalité, `ApplyFocus` rappelle `SetNuiFocus(true, curseur)` et `SetNuiFocusKeepInput`. Toucher la souris fait apparaître le curseur, reprendre la manette le cache.

Garde-fous :
- le `setTick` du blocage est enveloppé : une exception est journalisée et la boucle continue, sinon le joueur resterait bloqué sans interface ;
- à l'arrêt du kit (`onResourceStop` de soi-même, venu du moteur : un déclenchement local forgé est ignoré, 4.5) : `SetNuiFocus(false, false)` et `SetNuiFocusKeepInput(false)` explicitement ;
- **page muette** : si des intentions envoyées restent sans `Ack` pendant 5 s hors `Idle`, le client rend le focus et journalise `PageUnresponsive`. L'accusé de réception part pour toute intention reçue, même sans effet (`left` sur une ligne `Action`) : il n'y a pas de faux positif ;
- pendant la pause, `ApplyFocus` ne touche ni au focus ni à `keepInput`.

### 5.3 Lecture de la manette

Hors `Idle`, et seulement si la modalité est manette (`IsUsingKeyboard(2)` faux), `PumpInputs` relève à chaque frame les contrôles de la manette, par leur nom (indices pris dans docs.fivem.net/docs/game-references/controls, figés dans un vocabulaire testé) (S2 : les 12 contrôles relevés en `d0` et `d2` à la manette Xbox, axes 195 et 196 de -1 à 1 ; la page ne voit pas la manette par l'API Gamepad) :

| Bouton (Xbox / PS) | Contrôle | Intention |
|---|---|---|
| Croix haut/bas/gauche/droite | `INPUT_FRONTEND_UP/DOWN/LEFT/RIGHT` (188, 187, 189, 190) | `up`, `down`, `left`, `right` |
| A / Croix | `INPUT_FRONTEND_ACCEPT` (201) | `confirm` |
| B / Rond | `INPUT_FRONTEND_CANCEL` (202) | `back` |
| LB / L1, RB / R1 | `INPUT_FRONTEND_LB`, `INPUT_FRONTEND_RB` (205, 206) | `tabPrev`, `tabNext` |
| X / Carré | `INPUT_FRONTEND_X` (203) | `erase` (clavier virtuel) |
| Y / Triangle | `INPUT_FRONTEND_Y` (204) | `space` (clavier virtuel) |
| Menu / Options | `INPUT_FRONTEND_PAUSE` (199) | `submit` (clavier virtuel) ; Start n'ouvre pas la pause pendant le blocage (S3, 5.2) |
| Back / View | `INPUT_NEXT_CAMERA` (0, lu bloqué) | `radial` : seule source de `radial` hors `Idle` en modalité manette ; en `Idle`, lu par le tick de repos (5.1) |
| Stick gauche | `INPUT_FRONTEND_AXIS_X/Y` (195, 196) | vecteur de visée (radial ouvert) ou directions (panneaux) |

Le stick droit n'est pas lu en v1.

Ces contrôles servent aussi au clavier (Retour arrière et Échap sont sur `INPUT_FRONTEND_CANCEL`, Q et E sur LB et RB). C'est la raison de la condition « modalité manette » : au clavier, la page lit les touches elle-même, et Retour arrière n'est jamais lié à `back`.

`pad-snapshot` :
- compare le relevé à celui de la frame précédente et n'émet que des transitions (`press` à l'enfoncement, `release` au relâchement) ;
- est **amorcé avec l'état courant** à chaque sortie d'`Idle` : Back, encore tenu quand le radial s'ouvre au seuil, ne produit pas de `press` de `radial`, et le radial ne se referme pas aussitôt ;
- envoie le vecteur au plus une fois par frame, seulement si une composante bouge de plus de 0,02, et un vecteur nul une fois au retour dans la zone morte.

**Choix** (→ D2) : le vocabulaire d'intentions décidé (`up`, `down`, `left`, `right`, `confirm`, `back`, `tabNext`, `tabPrev`, `radial`, plus le vecteur) gagne `erase`, `space` et `submit`. La maquette de base les utilise pour le clavier virtuel, et la page ne reçoit pas les boutons de la manette autrement.

### 5.4 Clavier et souris dans la page

Clavier, par `event.code` (position physique : même geste en AZERTY et en QWERTY) pour la navigation, par `event.key` pour le texte :

| Touche | Intention | Note |
|---|---|---|
| Flèches | directions | toujours |
| `KeyW`, `KeyA`, `KeyS`, `KeyD` (Z Q S D en AZERTY) | directions | sauf dans un champ texte |
| `KeyQ`, `KeyE` (A et E en AZERTY) | `tabPrev`, `tabNext` | sauf dans un champ texte |
| Entrée, Espace | `confirm` | Espace tape une espace dans un champ texte |
| Échap | `back` ; maintenu 600 ms : tout fermer | |
| Tab / Maj+Tab | `tabNext` / `tabPrev` | jamais le focus natif du navigateur |
| touche liée au radial, forme `t_` (5.1) | `radial` | |
| Retour arrière | **aucune intention** | efface dans un champ texte, rien ailleurs |

La maquette de la piste 1 lie encore Retour arrière à `back` : ce point ne doit pas être repris.

Champ texte : le sous-panneau clavier contient un vrai `<input>` focalisé, avec `maxlength` (unités UTF-16, comme les limites du contrat). La frappe physique passe par lui, ce qui gère les touches mortes (^ puis e = ê) et la composition. La grille virtuelle insère dans la même valeur par le domaine. Entrée valide.

Souris :
- survol d'une ligne : focus (modalité clavier-souris) ;
- clic : `confirm` ;
- clic droit : `back` ;
- molette : `up`/`down`, un cran par 40 px cumulés ;
- radial : l'angle et la distance du pointeur au centre donnent le vecteur de visée ; sous le rayon du trou central et au-delà de l'anneau extérieur du sous-anneau (borne fixe `RADIAL_SUBRING_OUTER`, 424 unités, à tous les niveaux), rien n'est visé. Le composant radial émet lui-même `confirm` au clic, et pas l'adaptateur de pointeur : le clic dans le trou central ou hors de l'anneau ne confirme rien. La visée persistante reste au domaine (stick), si bien qu'un clic sans mouvement préalable du pointeur confirme encore la dernière visée. Entre 318 et 424, sur une feuille, un clic confirme le secteur visé, voisin de la feuille : la bande est réglable aux captures du jalon 2 ;
- ‹ et › d'un sélecteur cliquables, interrupteur cliquable.

### 5.5 Évènements d'intention, répétition, maintien

```ts
export const Intent = {
  Up: 'up',
  Down: 'down',
  Left: 'left',
  Right: 'right',
  Confirm: 'confirm',
  Back: 'back',
  TabNext: 'tabNext',
  TabPrev: 'tabPrev',
  Radial: 'radial',
  Erase: 'erase',
  Space: 'space',
  Submit: 'submit',
} as const
export type Intent = ValueOf<typeof Intent>

export const IntentPhase = { Press: 'press', Release: 'release' } as const
export type IntentPhase = ValueOf<typeof IntentPhase>

export const InputSource = { Keyboard: 'keyboard', Pointer: 'pointer', Pad: 'pad', Console: 'console' } as const
export type InputSource = ValueOf<typeof InputSource>

export interface IntentEvent {
  readonly intent: Intent
  readonly phase: IntentPhase
  readonly source: InputSource
}

export interface StickEvent {
  readonly x: number
  readonly y: number
}
```

Le message `ToPage.Intent` porte en plus son numéro `seq` (3.7).

**Choix :** toutes les sources envoient des phases `press`/`release`, et la répétition se calcule à un seul endroit, dans le domaine de la page (`repeat-policy`). La source clavier ignore `event.repeat` du système. Une seule politique, testée avec une horloge manuelle, et le même ressenti au clavier et à la manette. Réglages : délai 320 ms, puis une répétition toutes les 90 ms, seulement pour les directions.

Une `release` perdue ferait répéter sans fin. Garde-fous :
- toute intention maintenue est relâchée quand le mode change, quand la page perd le focus (`blur`) et quand le client envoie `Modality` ;
- au-delà de 10 s de maintien continu, la répétition s'arrête et une ligne de journal part.

Le maintien de `back` 600 ms déclenche `CloseAll` depuis n'importe quel niveau. Le premier `back` (à l'appui) a déjà agi ; `CloseAll` ferme le reste. Une source console (`omk_ui intent`) envoie `press` puis `release` aussitôt.

### 5.6 Modalité

```ts
export const Modality = { KeyboardMouse: 'keyboardMouse', Gamepad: 'gamepad' } as const
export type Modality = ValueOf<typeof Modality>
```

- Le script client la lit à chaque frame où la boucle tourne (`IsUsingKeyboard(2)`) et envoie `Modality` seulement au changement. Il applique aussitôt `focus-policy` (curseur ; `keepInput` reste à `false`, 5.2).
- Il ignore la bascule vers clavier-souris tant que 249 est tenu (`IsDisabledControlPressed(0, 249)`) : en modalité manette, parler avec la touche de voix du clavier fait passer `IsUsingKeyboard(2)` à vrai (S13).
- La page passe d'elle-même en clavier-souris dès un évènement clavier ou souris du DOM, sans attendre le client.
- Effets : curseur affiché ou caché (5.2), lecture de la manette (5.3), survol actif seulement en clavier-souris, légende qui met en avant les glyphes de la modalité active (clavier et jeu de glyphes manette restent affichés, comme sur la maquette).

### 5.7 Conflits avec d'autres ressources

| Situation | Comportement |
|---|---|
| Une autre ressource a déjà le focus NUI à l'ouverture (`IsNuiFocused()` vrai alors que le kit ne l'a pas) | ouverture refusée, `OtherNuiFocus` dans le journal. Portée de `IsNuiFocused` (S6) : `omk_probe_b` lit 1 juste après avoir rendu son focus, pendant que la sonde garde le sien. C'est « global » si le réglage s'applique dans la frame même, ce que la sonde ne vérifie pas. Si la portée était propre à la ressource, cette ligne ne se déclencherait jamais, et la pause par `blur` couvrirait le cas. |
| Une autre ressource prend le focus pendant que le kit est ouvert | la page reçoit `blur` (S6 : `blur` quand l'autre ressource prend le focus, `focus` quand elle le rend) et envoie `Paused { paused: true }`, relâche les intentions maintenues et garde son état (rien n'est fermé). Le client rend le focus au jeu, arrête de bloquer, ne touche pas à `keepInput` et ne reprend pas le focus. Le geste `+` (ou le contrôle 0 lu par le tick de repos, 5.1) est de nouveau écouté pendant la pause et rouvre la pile là où elle était. |
| Menu pause ou carte ouverts | ouverture refusée (`PauseMenu`) |
| Écran en fondu (chargement, mort) | ouverture refusée (`ScreenFaded`) |
| Joueur au volant au-delà de `input.vehicleSpeedLimit` | ouverture refusée (`VehicleMoving`) ; un passager n'est pas bloqué |
| F1 déjà utilisé par une autre ressource | les deux commandes se déclenchent : le joueur réassigne l'une des deux. En 0.3.0 le serveur ne peut pas changer la touche par défaut (5.1). Le README le dit. |
| Un serveur a un menu sur l'appui long de Back | `input.padHoldGesture = false` |
| Une autre ressource a une liaison manette (`PAD_DIGITALBUTTONANY`) | elle se déclenche malgré le focus et le blocage, même avec `keepInput` à `false` (S2). Le README le dit, comme pour F1. |
| Chat ou console F8 ouverts | la page n'a pas le focus clavier ; les intentions du client continuent à la manette seulement |

### 5.8 Invite « Maintenir [E] »

L'invite vit en mode `Idle`, sans focus NUI : le joueur doit pouvoir bouger.
- Au clavier, une commande à deux états `+omk_ui_interact` / `-omk_ui_interact`, touche E. Suggestions de chat retirées comme en 5.1.
- À la manette, la croix droite, celle d'`INPUT_CONTEXT` (51, E / croix droite), convention de GTA pour les actions de contexte (→ Q11), est lue directement (décision 3-A du 26/11) : tant qu'une invite est affichée, `PumpInputs` tourne déjà et relève le contrôle 51, seulement en modalité manette (au clavier, 51 est aussi E, que la commande couvre). La lecture de `d0:51` est relevée à la manette Xbox seulement (S8). La liaison secondaire `~!` sur `PAD_DIGITALBUTTON` `LRIGHT_INDEX` est retirée : relevé (S8), elle ne s'est pas déclenchée (même réserve qu'en 5.1 sur une liaison déjà enregistrée), et `PAD_DIGITALBUTTONANY` `LRIGHT_INDEX` part aussi sur LB et RB.
- Le script client fait avancer `hold-prompt` avec son horloge. Il envoie à la page seulement `PromptProgress { promptId, state, holdMs }` au début, à l'annulation et à la fin. La page anime l'anneau par une transition CSS de `holdMs` : aucun message par frame.
- Relâcher avant la fin annule : l'anneau recule de la fraction tenue jusqu'au vide en 80 ms. La page mesure cette fraction avec sa propre horloge, entre `holding` et `cancelled` ; le protocole ne change pas. Arriver au bout envoie `PromptCompleted` au propriétaire, puis l'anneau passe au ton succès 300 ms.
- Une seule invite visible à la fois : la dernière montrée gagne, les autres attendent dans une pile (4 par ressource au plus).
- Après une fin de maintien, l'invite reste affichée et chaque nouveau maintien renvoie un `PromptCompleted` au propriétaire : le gestionnaire `onComplete` des SDK tourne donc à chaque fin, tant que l'invite est affichée ; `hidePrompt`, le remplacement par une invite de même `id` et l'arrêt du kit font oublier le gestionnaire (4.6).
- La touche liée au clavier est lue comme en 5.1 pour la légende ; la croix droite y est une constante.

Position : bas de l'écran, côté opposé à la colonne (→ D12).

---

## 6. Page Vue

### 6.1 Store

État de la page, immuable :

```ts
export const UiMode = { Idle: 'idle', Radial: 'radial', Waiting: 'waiting', Panels: 'panels' } as const
export type UiMode = ValueOf<typeof UiMode>

export const GlyphSet = { Xbox: 'xbox', PlayStation: 'playStation' } as const
export type GlyphSet = ValueOf<typeof GlyphSet>

export interface UiState {
  readonly mode: UiMode
  readonly paused: boolean
  readonly modality: Modality
  readonly stack: readonly Frame[]
  readonly appliedCommandSeq: number
  readonly radial: RadialState
  readonly toasts: ToastQueue
  readonly prompt: PromptView | null
  readonly held: HeldIntents
  readonly lastIntentSeq: number
  readonly glyphSet: GlyphSet
  readonly settings: ServerSettings
  readonly binding: BindingLabels
}

export interface UiStore {
  dispatch(command: UiCommand): void
  state(): UiState
  subscribe(listener: (state: UiState) => void): () => void
}
```

`UiCommand` réunit les messages du client (`ToPage`), les évènements d'intention et les commandes des composants (clic sur une ligne, saisie physique). Chaque commande passe par `transition(state, command, now) → { state, effects }` (domaine), puis le store exécute les effets.

Côté Vue, `vue-store.ts` met l'état dans un `shallowRef` remplacé à chaque transition. Aucun `reactive()` profond : les descripteurs de panneaux sont gros et ne changent que d'un bloc.

### 6.2 Pile de navigation

```ts
export interface Frame {
  readonly panel: OwnedPanel
  readonly focusItemId: string | null
  readonly layers: readonly Layer[]
  readonly form: FormState | null
  readonly pendingItemId: string | null
}

export const LayerKind = { Keyboard: 'keyboard', Confirm: 'confirm' } as const
export type LayerKind = ValueOf<typeof LayerKind>
```

- `openPanel` remplace la pile, `pushPanel` empile, `back` dépile ; à la racine, `back` ferme la colonne et rend la main au jeu (garde au relâchement, 5.2).
- `pushPanel` est revérifié à l'arrivée : parent au sommet et identifiant absent de la pile, sinon `PanelClosed(Discarded)` au propriétaire (3.7).
- Les sous-panneaux (`Layer`) s'empilent sur le cadre du sommet. Ils masquent les lignes du cadre (piste 1 : la colonne garde son bandeau, le reste est recouvert). Une confirmation sans panneau ouvert crée un cadre vide qui ne porte que la confirmation.
- Le focus est mémorisé par identifiant d'élément, cadre par cadre : un retour retrouve la ligne quittée.
- `CloseAll` vide tout. **Choix** (→ D9) : pas de confirmation, même avec un formulaire modifié : c'est l'issue de secours, elle doit marcher à chaque fois.
- Abandon d'une saisie : `back` dans le clavier virtuel ferme sans confirmer si le texte est inchangé, et ouvre une confirmation « Abandonner le texte » sinon (piste 1).
- Animations : glissement de 10 px à l'empilement et au dépilement, 90 ms ; aucune animation sur le déplacement du focus.

Chaque changement de pile part vers le client dans un seul `Event`, avec les réponses qui l'accompagnent (3.7).

### 6.3 Moteur d'intentions

Routage, dans l'ordre :
1. page en pause : rien n'est pris (le client a rendu le focus, 5.7) ;
2. `back` maintenu 600 ms : `CloseAll` ;
3. mode `Waiting` : seul `back` est pris (retour à `Idle`, focus rendu) ;
4. mode `Radial` : gestionnaire du radial ;
5. sous-panneau au sommet : gestionnaire de ce sous-panneau (`Keyboard`, `Confirm`) ;
6. mode `Panels` : gestionnaire de la liste, qui délègue à l'élément focalisé pour `left`, `right` et `confirm` ;
7. mode `Idle` : la page n'a pas le focus ; l'ouverture vient du client. Seule exception, l'attente de la fin d'Échap après une fermeture par Échap (5.2) : la page garde le focus, ne prend aucune intention et n'envoie que `EscapeReleased` au `keyup` d'Échap.

Gestionnaire du radial (piste 2, adapté) :
- vecteur : secteur visé par l'angle ; près d'un secteur qui a des enfants, passage au sous-anneau ;
- gauche/droite : secteur voisin (ou enfant voisin au niveau 2) ;
- haut : entre dans le sous-anneau ; bas : en sort ;
- `confirm` : entre dans le sous-anneau, ou, sur une feuille, vide la pile, envoie l'`Event` (pile vide, `PanelClosed(RadialSelection)` par panneau retiré, `RadialSelected`) et passe en `Waiting` (4.5) ;
- `back` : remonte d'un niveau, puis ferme ; `radial` : ferme.

Le radial garde sa dernière position et rouvre là où le joueur l'a quitté. Il s'affiche au centre de l'écran, panneaux assombris. La piste 1 les assombrissait par une opacité de 0,25, qui laisse voir le jeu à travers la colonne : contraire à la règle visuelle de 6.5 (Q10). La colonne garde donc son fond et son opacité d'élément à 1, et reçoit par-dessus son contenu un voile de la couleur du fond (`--dim-veil`, 6.5) qui l'éteint : rien du jeu ne passe à travers. Écart avec la maquette de la piste 1, à valider sur les captures (8.5).

Gestionnaire de la liste : haut/bas avec bouclage et saut des sections, les lignes désactivées restent atteignables (la description dit pourquoi). Comportement par type d'élément : voir 4.2.

Gestionnaire du clavier virtuel :
- directions : déplacement sur la grille par unités (une touche large couvre plusieurs unités ; on garde la colonne en changeant de rangée) ;
- `confirm` : appuie sur la touche ;
- `tabPrev`/`tabNext` : couche précédente/suivante ;
- `erase`, `space`, `submit` : effacer, espace, valider ;
- `back` : quitter (voir 6.2).

Gestionnaire de la confirmation : haut/bas alternent entre les deux choix. Le choix par défaut est « Annuler » pour une confirmation `danger`, « Confirmer » sinon. `confirm` répond, `back` répond « non ».

Formulaire :
- une règle se vérifie quand le joueur quitte le champ (fermeture du clavier) et à l'envoi ;
- à l'envoi refusé par la page, les erreurs s'affichent sous chaque champ (ligne d'erreur de la piste 1), le focus va au premier champ en erreur, et la ligne d'envoi dit « 2 champs à corriger » (pas de notification, qui disparaîtrait) ;
- à l'envoi accepté par la page, le formulaire passe `Pending` avec un nouveau `submissionId`, la ligne d'envoi affiche un indicateur et `FormSubmitted` part ;
- `resolveForm` `Accepted` ferme le cadre (sauf `keepOpen`) ; `Rejected` affiche les erreurs par champ et le message sur la ligne d'envoi ;
- sans réponse en 10 s, le formulaire revient en `Editing` avec le message « Pas de réponse, réessaie », et une ligne de journal. Une réponse tardive pour la dernière soumission s'applique encore (4.5).

### 6.4 Composants v1 et leurs états

| Composant | États à rendre et à tester |
|---|---|
| `RadialMenu` | fermé, ouvert niveau 1, niveau 2 (parent marqué, autres secteurs atténués), secteur visé, feuille visée (couleur d'action), aiguille, centre (icône, nom, description, chemin), légende au-dessus |
| `PanelColumn` | bandeau (logo ou monogramme, titre, sous-titre), fil des niveaux, lignes, pied « 3/12 » avec flèches de défilement, description de la ligne focalisée, légende ; atténuée (radial ouvert), recouverte (sous-panneau) ; côté gauche ou droit |
| `ItemRow` | normal, focalisé, désactivé, désactivé et focalisé (contour au lieu du plein), en attente (indicateur), variante primaire, variante danger (focus rouge), avec badge (5 tons), avec valeur, avec erreur |
| `CycleValue` | flèches discrètes hors focus, pleines au focus ; première et dernière option (bouclage) |
| `ToggleSwitch` | marche, arrêt, focalisé dans les deux cas |
| `TextValue` | vide (texte d'exemple en italique), rempli (tronqué avec points de suspension), focalisé |
| `SectionHeader` | normal |
| `VirtualKeyboard` | couches lettres / accents et chiffres / symboles, majuscule active, touche focalisée, compteur « 12 / 40 » qui passe en avertissement à la limite, aperçu avec curseur ; Majuscule, Effacer et le changement de couche sont des icônes (Lucide) |
| `ConfirmLayer` | normal, danger, choix focalisé ; rendu dans le calque de la colonne quand un panneau existe, hors de la colonne seulement quand la confirmation est seule, pour rester visible |
| `FormSubmitRow` | prêt, « N champs à corriger », en attente, refusé avec message (à défaut de message, le texte traduit `ui.form.rejected`) |
| `KeyLegend` | entrées selon le contexte, glyphes clavier + Xbox, clavier + PlayStation, modalité active mise en avant |
| `Glyph` | touche clavier (libellé lu en jeu, repli si `b_`), boutons de façade Xbox (A B X Y) et PlayStation (formes dessinées en SVG), gâchettes, croix, sticks, View/Create, Menu/Options. Dessinés en CSS/SVG, aucune image de marque. |
| `ToastStack` | 4 tons, entrée animée (90 ms), sortie sans animation (`TransitionGroup` retiré pour le budget de JS), pile pleine, file en attente |
| `HoldPrompt` | appui simple, maintien en cours (anneau), annulé (anneau qui recule de la fraction tenue jusqu'au vide, 80 ms), terminé |

**Radial pendant une confirmation seule.** Si le radial s'ouvre pendant qu'une confirmation est seule (sans panneau), seul le radial est dessiné. La confirmation ne se montre pas tant que le radial est ouvert et revient à sa fermeture. Ni l'ouverture ni la fermeture du radial n'envoient de réponse : la confirmation reste en attente. Elle ne reçoit son `ConfirmAnswered(false)` qu'à sa destruction (règle « Confirmation détruite » des réponses).

Durée des notifications par ton (→ D23) : 5 s pour info et succès, 8 s pour avertissement et erreur, réglable de 2 à 15 s par notification.

Tailles reprises de la piste 1, en base 1080p : ligne 44 px, texte de ligne 21 px, texte secondaire 18 px, **plus petit texte 18 px** (légende, compteurs, badges ; 16 px sur la maquette) (→ Q5) ; colonne 480 px à 72 px du bord ; radial de la piste 2 (trou 132, anneau 140 à 318, sous-anneau 330 à 424), mais avec les durées de la piste 1 : la piste 2 utilisait des ressorts de 200 à 240 ms et un plancher de texte à 15 px, ramenés ici à moins de 120 ms et 18 px.

### 6.5 Thème, configuration et échelle

**Règle visuelle** (→ Q10, commentaire du mainteneur du 25/11 : « Éviter la transparence ou alors très léger, mais pas d'effet glass »). Elle vaut pour toutes les surfaces du kit : colonne, sous-panneaux, anneau et centre du radial, notifications, invite, légende.
- **Panneaux opaques**, ou transparence très légère au plus : l'alpha du fond de chaque surface est `--panel-alpha`, qui vaut **1** ; aucune surface ne descend sous **0,9** (plancher du BRIEF, devenu un maximum de transparence). L'opacité d'élément (`opacity`) d'une surface au repos vaut 1 : seules les animations d'entrée et de sortie (≤ 120 ms) passent en dessous.
- **Aucun effet verre** : ni flou (`backdrop-filter`, `filter: blur()`), ni reflet (dégradé clair en surimpression, ombre intérieure claire, bordure claire translucide), ni dégradé vitreux (aucun `linear-gradient`, `radial-gradient` ou `conic-gradient` sur une surface ; l'anneau et les secteurs du radial se dessinent à plat). Le radial reprend la géométrie et la mécanique de la piste 2 (angle, aiguille, sous-anneau), pas son rendu « verre ».
- **Atténuer sans transparence** : une surface en arrière-plan (colonne derrière le radial) est éteinte par un voile de la couleur du fond, `--dim-veil`, posé sur son contenu ; jamais par `opacity` (6.3).
- Les ombres portées extérieures restent permises : elles détachent la surface du jeu sans le montrer à travers.

Variables CSS sur `:root`, en deux niveaux :
- **primitives** : `--accent`, `--ink`, `--ink-2`, `--ink-3`, `--panel-rgb` (valeur finale de `PANEL_BACKGROUND` : `#0C0B13`), `--panel-alpha` (**1**, jamais sous 0,9, règle visuelle ci-dessus), `--dim-veil` (couleur du fond à 0,75 d'alpha, posée sur le contenu d'une surface éteinte), `--info`, `--success`, `--warning`, `--error`, `--font-ui`, `--font-head`, `--fast` (90 ms), `--ease`. Aucun token de flou, de reflet ni de dégradé ;
- **dérivées**, calculées par `accent` dans le domaine et posées par le store : `--accent-ink` (noir ou blanc selon le contraste), `--accent-dim` (mélange de l'accent vers le fond du panneau : `round(accent + (fond - accent) × 0,75)` par canal, soit 25 % d'accent et 75 % de fond), `--accent-text` (accent éclairci jusqu'à 4,5:1 sur le fond du panneau), `--focus-bg`, `--focus-ink`.

**Choix :** les dérivées sont calculées en JS, puisque `color-mix()` n'existe pas dans Chromium 103.

Config serveur (`config.lua`, validée au démarrage des deux côtés par `shared/config`, valeur par défaut et avertissement si invalide) :

| Clé | Valeurs | Défaut |
|---|---|---|
| `theme.accent` | couleur `#RRGGBB` ; refusée si le contraste du focus avec le fond est sous 3:1 | `#8F7BFF` |
| `theme.side` | `left`, `right` | `left` |
| `theme.scale` | 0,9 à 1,1 (→ Q5) | 1 |
| `theme.font` | `sofiaSansSemiCondensed`, `archivoNarrow` (→ Q12) | `sofiaSansSemiCondensed` |
| `theme.logo` | chemin dans `branding/` (png ou webp, 256 × 256 au plus), ou absent (monogramme de `theme.monogram`) | absent |
| `theme.monogram` | 1 ou 2 caractères | `O` |
| `input.padHoldMs` | 200 à 800 | 300 |
| `input.padHoldGesture` | `true`, `false` | `true` |
| `input.vehicleSpeedLimit` | 0 à 200 km/h, joueur au volant seulement (0 : refus dès que son véhicule bouge) (→ Q8) | 10 |
| `input.cameraSkippedModes` | liste parmi 0, 1, 2, 4 | vide |
| `trace.onStart` | `true`, `false` | `false` |

Le logo est rendu par `<img>`, où un SVG n'exécute aucun script ; la v1 n'accepte que png et webp pour ne pas avoir à le garantir ailleurs. La page charge le logo depuis `../branding/<fichier>` : le dossier `branding/` est celui du dossier livré, exposé par `fxmanifest.lua` (2.4). Le schéma de `theme.logo` n'accepte qu'un nom de fichier nu, sans sous-dossier.

**Échelle** (→ Q5). La règle « échelle jamais sous 0,8 » s'applique au **produit final**, et le plus petit texte fait au moins 16 px en 1080p :

```
brute    = (hauteur / 1080) × theme.scale
plafond  = min(0,9 × hauteur / 848, 0,4 × largeur / 480)
échelle  = max(0,8, min(brute, plafond))
```

- 848 px est le diamètre extérieur du sous-anneau (2 × 424) : le radial ne dépasse pas 90 % de la hauteur. 480 px est la largeur de la colonne : elle ne dépasse pas 40 % de la largeur.
- Le plancher l'emporte sur le plafond quand celui-ci passe sous 0,8 : sous 754 px de haut (plafond du radial) ou sous 960 px de large (plafond de la colonne). En 1280 × 720, le plafond vaut 0,764 et l'échelle de la page 0,800 : la colonne, les panneaux et la racine (12,8 px) suivent cette échelle. La roue seule ne garde pas le plancher (puce suivante).
- **Roue réduite** (décision du mainteneur, 30/11, jalon 5). Au plancher de 0,8, la roue mesurait 678 px en 720p, 94 % de la hauteur : son sous-anneau montait à 21 px du haut et recouvrait la légende des touches (placée en haut, son bas est à 56 px), relevé en jeu à la séance 1. Le plancher de 0,8 ne vaut donc plus pour la **roue seule**, en faible hauteur : son échelle est bornée sous la légende, `échelle_roue = min(échelle, max(0,1 × échelle ; (hauteur / 2 − 5,375 × 16 × échelle) / 424))`, où 5,375 rem sont le bas de la légende (1 rem de marge haute et 3,375 rem de hauteur) plus 1 rem d'écart. En 1280 × 720, la roue est à 0,800 × 0,8585 = **0,687** : 848 × 0,687 = 582 px, **81 % de la hauteur** (et non 94 %), son haut à 69 px, sous le bas de la légende (56 px). Les libellés du sous-anneau sont compensés (taille en unités de la `viewBox` divisée par la réduction) pour rester à **15,2 px** effectifs en 720p, donc au-dessus de 14,4 px ; le texte du centre garde la taille de la page. La légende de la roue tient sur une seule ligne, pleine largeur. La réduction passe par les **tailles** de la roue (trois jetons `--radial-fitted-*`, chacun multiplié par `--radial-fit`), **jamais par `zoom` CSS ni par `transform`** : sous un `zoom`, le CEF 103 du jeu décale la visée (relevé à la relecture avec le zoom d'avant Chromium 128 : 121 px de décalage) alors que `getBoundingClientRect` reste juste avec des tailles réelles. Vérifié en jeu à la séance 2 du 30/11 : roue sous la légende, visée à la souris juste sur la roue et sur le sous-anneau. Les captures et un contrôle de visée le vérifient (8.5).
- Le joueur ne règle pas la taille (1.3).
- La racine porte `font-size` = 16 px × l'échelle de `computeScale` ; tout le reste est en `rem`, les tailles étant relevées sur la base 1080p (le plus petit texte, 18 px, vaut 1,125 rem). Elle est recalculée au redimensionnement.

Calcul des cas de test (`scale` en 8.1, captures en 8.5) :

| Fenêtre | `theme.scale` | brute | plafond | échelle | plus petit texte (18 px) | ligne (44 px) |
|---|---|---|---|---|---|---|
| 1280 × 720 | 0,9 | 0,600 | 0,764 | **0,800** (plancher) | 14,4 px | 35,2 px |
| 1280 × 720 | 1 | 0,667 | 0,764 | **0,800** (plancher) | 14,4 px | 35,2 px |
| 1920 × 1080 | 0,9 | 0,900 | 1,146 | 0,900 | **16,2 px** | 39,6 px |
| 1920 × 1080 | 1 | 1,000 | 1,146 | 1,000 | 18 px | 44 px |
| 1920 × 1080 | 1,1 | 1,100 | 1,146 | 1,100 | 19,8 px | 48,4 px |
| 1440 × 1080 (4:3) | 1,1 | 1,100 | 1,146 | 1,100 | 19,8 px | 48,4 px |
| 2560 × 1440 | 1 | 1,333 | 1,528 | 1,333 | 24 px | 58,7 px |
| 3840 × 2160 | 1,1 | 2,200 | 2,292 | 2,200 | 39,6 px | 96,8 px |

Le cas le plus défavorable en 1080p (`theme.scale` 0,9) donne 18 × 0,9 = 16,2 px : la règle des 16 px tient. En 720p, le plancher de 0,8 donne 14,4 px, ce que la règle « jamais sous 0,8 » accepte. `theme.scale` est borné à 1,1 parce qu'au-delà, en 1080p, le plafond du radial (1,146) l'annulerait sans le dire. Échelle de la roue seule (même formule) dans ces cas : 0,687 en 1280 × 720 (page à 0,800), **1,05** en 1920 × 1080 et en 1440 × 1080 avec `theme.scale` 1,1 (page à 1,1), **2,10** en 3840 × 2160 avec 1,1 (page à 2,2) ; partout ailleurs, la roue prend l'échelle de la page.

Polices (→ Q12) : 2 familles au départ, Sofia Sans Semi Condensed (piste 1, défaut, titres en graisse forte) et Archivo Narrow (déjà utilisée dans un projet existant). Fichiers `woff2` latins locaux dans `web/fonts/` (copiés par `tools/fonts.mjs`, licences OFL comprises), jamais Google Fonts à l'exécution (hors ligne, vie privée, pas de requête externe depuis le jeu). Seule la police choisie est déclarée dans le CSS généré au démarrage ; l'autre reste téléchargée avec la ressource, d'où une liste courte.

Couleurs d'état fixes (piste 1) : info `#5CB8FF`, succès `#3DDC97`, avertissement `#FFC23D`, erreur `#FF6464` ; le badge neutre utilise `--ink-2`. Un état n'est jamais porté par la couleur seule : badge et notification ont toujours un libellé.

**Jeu de glyphes** (→ Q10) : Xbox par défaut. Le joueur le change par la commande client `/omk_glyphs xbox|playstation` (avec suggestion de chat), gardé en KVP client. La page le reçoit dans `Boot` puis par `GlyphSet`. C'est le seul réglage indétectable : le jeu ne dit pas quelle manette est branchée.

### 6.6 Langues

- **Choix** (→ D16) : un traducteur maison : `translate(key, params)`, interpolation `{nom}`, pluriels par `Intl.PluralRules` (présent dans Chromium 103). Pas de `vue-i18n` (environ 40 Ko pour un besoin de quelques centaines de lignes).
- `locales/fr.json` fait foi : le type `MessageKey` en est dérivé (`resolveJsonModule`). Un test vérifie que `en.json` a les mêmes clés et les mêmes paramètres.
- Langue choisie par la convar `setr omk_ui_locale fr` (répliquée aux clients) (→ D18). Repli sur `en`, puis sur la clé elle-même ; une clé manquante est journalisée une fois. Le repli vaut aussi pour la langue demandée dans `Boot` : si elle n'existe pas, la page charge `en` (le client du jalon 3 l'envoie).
- Clés fixées par la page, qui les expose traduites par ses vues : `ui.announce.panelOpened`, `ui.announce.itemFocused`, `ui.announce.formErrors`, `ui.abandonText.{title,text,confirm,cancel}`, `ui.prompt.hold`, `ui.form.rejected`, `ui.keyboard.shift` et `ui.keyboard.counter`.
- Ajout d'une langue : déposer `locales/de.json`. Surcharge de quelques textes : `locales/overrides/fr.json`, fusionné par-dessus, à conserver lors des mises à jour (le README le dit).
- Le client charge les fichiers par `LoadResourceFile`, les valide (clés connues, paramètres cohérents) et les envoie à la page dans `Boot`.
- Disposition du clavier virtuel par langue : AZERTY avec les couches d'accents en français, QWERTY en anglais avec la même couche d'accents (→ D17).
- Couches du clavier français : lettres (`a z e r t y u i o p` / `q s d f g h j k l m` / maj `w x c v b n ' -` effacer), accents et chiffres (`1` à `0` / `é è ê ë à â ç ù û ü` / maj `î ï ô œ æ « » "`), symboles (`@ # & / * + = % € $` / `( ) [ ] _ ; : ? ! ~` / …), rangée du bas (couche, `,`, espace, `.`, valider).
- Le journal et les messages console sont aussi traduits (clés `log.*`), en français par défaut.

### 6.7 Accessibilité

Les lecteurs d'écran sont rares en jeu, mais la page reste correcte :
- `lang` de la racine selon la langue ;
- focus « virtuel » : le focus DOM reste sur la liste, la ligne active est désignée par `aria-activedescendant` ; rôles `listbox` / `option`, `dialog` pour les sous-panneaux, `menu` / `menuitem` pour le radial ;
- une région `role="status"` (polie) annonce le panneau ouvert et la ligne focalisée ; les erreurs de formulaire passent par `role="alert"` ;
- contrastes AA mesurés sur la scène de jour la plus claire (piste 1 : texte principal au-dessus de 12:1, secondaire au-dessus de 6:1, accent en texte au-dessus de 4,5:1) et vérifiés par un test (8.1) ;
- focus toujours visible : ligne pleine couleur ; ligne désactivée focalisée = contour de 3 px ;
- mouvement réduit : `prefers-reduced-motion` coupe toutes les animations (sauf l'indicateur de chargement et l'anneau de maintien, qui portent une information) ;
- cibles de souris : une ligne, 44 px × échelle, soit 44 px en 1080p à l'échelle 1 et 35,2 px au plancher de 0,8 (tableau 6.5).

### 6.8 Performance dans CEF

Budgets, vérifiés en CI pour les tailles et en jeu pour le reste :

| Mesure | Budget | Comment on mesure |
|---|---|---|
| JS de la page (minifié / gzip) | ≤ 170 Ko / ≤ 60 Ko (Vue seul : 66 / 25,5 Ko mesurés) | `check`, sur le build |
| CSS | ≤ 30 Ko minifié | `check` |
| Polices livrées | 2 familles, ≤ 150 Ko en tout | `check` |
| `resmon`, kit au repos (tick du contrôle 0 compris, 5.1) | ≤ 0,02 ms (revu de 0,01 le 30/11 : une seule native par image au repos, 8.8 point 24) | en jeu ; sur le client Legacy, `resmon` exige `+set moo 31337` au lancement |
| `resmon`, panneau ouvert | ≤ 0,15 ms | idem |
| `resmon`, radial ouvert (stick à chaque frame) | ≤ 0,20 ms | idem |
| Ouverture d'un panneau (message reçu → peint) | ≤ 16,7 ms (une frame à 60 i/s) | dans la page : `performance.now()` à la réception, puis après le `requestAnimationFrame` suivant la mise à jour ; la durée part au journal (`PanelPainted`) |

Le plafond de JS brut passe de 160 à 170 Ko (report du 26/11) et le gzip reste à 60 Ko : le gzip mesure le chargement, et la marge de 66 octets sous 160 Ko bloquait la passe visuelle.

Les budgets de taille sont vérifiés par `check` (`tools/sizes.mjs`) sur `omk_ui/web` : somme de `assets/*.js` (gzip niveau 9), CSS minifié, polices en woff2 latins, licences OFL comprises, 1 Ko = 1000 octets. S'y ajoutent deux refus : aucun fichier ne contient `data-omk-preview` (le code d'aperçu est resté hors du build livré) et aucun fichier de `assets/` ne contient `~standard` (valibot absent du build livré, 2.5).

Règles :
- règle visuelle de 6.5 (Q10) : aucun `backdrop-filter` ni `filter: blur()`, aucun dégradé sur une surface, fonds à `--panel-alpha` (1, jamais sous 0,9) ;
- animations sur `opacity` et `transform` seulement, toutes sous 120 ms ;
- page au repos : rien de visible → racine en `display: none`, aucun minuteur ni `requestAnimationFrame` actif ;
- colonne rétractée à la taille de son calque (clavier, confirmation), non à une hauteur fixe (choix du mainteneur au contrôle visuel 2) ; `contain: layout paint` sur la colonne et le radial, `contain: layout` seul sur la pile de notifications (ombres non coupées) ;
- longues listes (jusqu'à 1 000 éléments) : seules les lignes de la fenêtre visible, plus 10 de part et d'autre, sont dans le DOM ;
- `v-for` par identifiant d'élément ; descripteurs en `shallowRef` ;
- vecteur du stick : au plus un message par frame, seulement au changement (5.3) ;
- anneau de maintien animé en CSS, sans message par frame (5.8).

---

## 7. Erreurs et débogage

Le but, selon la convention d'autonomie de débogage du mainteneur : la console du serveur répond seule aux questions de débogage. Le mainteneur n'intervient que pour ce qui demande des yeux ou un vrai client.

### 7.1 Classes d'erreurs

| Erreur | Effet pour le joueur | Effet pour le développeur |
|---|---|---|
| Contrat refusé (ressource consommatrice) | rien ne s'ouvre | l'export rend `Refused` et la liste d'erreurs ; ligne de journal avec ressource, chemin et code ; toujours visible dans la console client (F8), même journal coupé |
| Champ inconnu | aucun | une ligne par ressource et par chemin |
| Quota ou débit dépassé | rien ne s'ouvre, ou notification perdue | `QuotaExceeded` ou `RateLimited` à l'appelant ; une ligne par ressource et par seconde au plus |
| Réponse non livrée (export absent, ressource arrêtée, erreur du gestionnaire) | aucun | ligne `ReplyUndelivered` avec la ressource et le type de réponse |
| Appel forgé (réponse ou `ready` d'une autre ressource, `notify` local, callback sans jeton) | aucun | ignoré ; ligne `ForgedCall` avec la ressource appelante, une par minute au plus |
| Formulaire sans réponse en 10 s | message sur la ligne d'envoi | ligne `FormTimeout` avec la ressource |
| Erreur dans la page (Vue `errorHandler`, `window.onerror`, rejet non géré) | l'interface reste utilisable si possible, sinon fermeture et focus rendu | callback `PageError` (message, pile tronquée à 1 Ko pour que le compte rendu tienne dans 2 Ko, 7.5), console F8, journal |
| Page muette (5.2) | focus rendu | ligne `PageUnresponsive` |
| Config invalide | valeur par défaut | avertissement au démarrage, clé par clé, des deux côtés |
| Kit sous un autre nom (`GetCurrentResourceName()` différent de `omk_ui`) | rien ne s'enregistre | refus clair au démarrage, des deux côtés (2.4) |
| Traduction manquante | clé, puis anglais | une ligne par clé |
| Ouverture refusée | rien ne s'ouvre | raison du vocabulaire `OpenBlocker` |
| `Ready` répété (page rechargée ou `Ready` forgé) | aucun, la page reprend | une ligne par `Ready` après le premier ; au-delà d'1 par seconde, ignoré |
| `fetch` vers le client rejeté (redémarrage) | aucun | ligne dans la page, ignorée |

### 7.2 Journal activable

- Coupé par défaut : aucun changement de comportement, aucun trafic client.
- Activé par `omk_ui trace on [id|all]` (console serveur, ou en jeu avec l'ACE `omk_ui.admin`), ou au démarrage par `trace.onStart = true`. `trace.onStart` et `trace on all` couvrent aussi les joueurs qui arrivent ensuite (jalon 5). En 0.3.0, l'activation partait avant le chargement du script client et n'atteignait aucun client qui arrivait après. Le client annonce maintenant sa disponibilité par l'évènement réseau `omk_ui:clientReady` (sans charge, émis une fois à la création du kit client) ; le serveur l'accepte d'une source joueur seulement, au plus une fois par joueur jusqu'à son départ, et dans le débit du limiteur des comptes rendus. Si `TraceSessions` dit alors le journal actif pour ce joueur, le serveur lui renvoie l'activation et écrit une ligne (« Journal activé à l'arrivée du client »). Le serveur ne relit pas `trace.onStart` à l'arrivée : au démarrage, `onStart` vrai active tous les joueurs d'un coup, et « tous tracés » couvre `onStart` et `trace on all`. Conséquences voulues : après `trace off all`, un joueur qui arrive n'est plus tracé ; `trace off <id>` n'est pas défait par le client ; un `trace on <id>` posé avant le chargement du script client est enfin transmis. Vérifié en jeu avec le second client (séance 2 du 30/11, `trace on all` posé avant son arrivée).
- Le serveur garde dans `TraceSessions` qui a le journal actif, et prévient le client par l'évènement réseau `omk_ui:trace`. Le client commence alors à envoyer ses comptes rendus et vide d'abord son anneau des 100 dernières lignes : on voit donc aussi ce qui s'est passé juste avant l'activation. Le serveur n'accepte un compte rendu que si `TraceSessions` le permet ; aucun state bag n'intervient.
- Les erreurs de la page survenues journal coupé restent dans l'anneau et dans la console F8, puis partent au serveur à l'activation (→ D22).
- Un redémarrage coupe le journal : il se réactive dans la même étape que la vérification du redémarrage (convention d'autonomie de débogage).
- Une ligne par changement (dédoublonnage), positions arrondies au mètre, en français par la traduction, préfixe `[omk_ui]`, horodatage et identifiant du joueur.
- Les écouteurs du journal sont enveloppés : une erreur du journal n'interrompt jamais une frame.

Contenu :
- **résumé de config** au démarrage (serveur, lu par `server/config_export.lua` et validé par `shared/config`) et à chaque `omk_ui config` : version du kit et du contrat, artifact, langue, tokens, touches par défaut, seuils ;
- **compte rendu client à l'activation** : non émis en 0.3.0 (`ConfigApplied` est dans le vocabulaire de 7.5, rien ne l'envoie). L'activation vide seulement l'anneau des 100 dernières lignes, dans la limite de la rafale du limiteur (40) ; build du jeu, résolution, échelle, modalité, jeu de glyphes et config effective côté client se lisent par `omk_ui debug <id>` (7.4), et les touches liées par `bindingRead`, émis à chaque ouverture ;
- **transitions** : mode (`Idle → Radial → Waiting → Panels`), pause, pile (push, pop, replace, refus `Discarded`, avec panneau et propriétaire), sous-panneaux, focus NUI, curseur et `keepInput`, modalité, enregistrements et retraits d'entrées radiales, invites (montrée, maintien, annulée, finie) ;
- **raisons d'attente** : ouverture refusée et pourquoi, `pushPanel` refusé, lien en attente de `pushPanel` au-delà de 1 s, `Waiting` sans `openPanel` au-delà de 1 s, formulaire en attente, garde au relâchement active, attente de la fin d'Échap, écrites au changement de raison, pas à chaque frame ;
- **comptes rendus de ce que les natives ont fait** : `SetNuiFocus` et `SetNuiFocusKeepInput` appliqués, contrôle 0 bloqué depuis la frame N, vue rejouée (avant, attendue, obtenue), libellé de touche lu, durée de peinture d'un panneau.

### 7.3 Commandes console

Une commande serveur `omk_ui`, utilisable depuis la console sans restriction et en jeu avec l'ACE `omk_ui.admin` :

| Commande | Effet |
|---|---|
| `omk_ui version` | versions du kit, du contrat, de l'artifact, minimum exigé |
| `omk_ui config` | résumé de la config effective |
| `omk_ui trace on\|off [id\|all]` | journal |
| `omk_ui debug <id>` | état complet du client et de la page de ce joueur (7.4) |
| `omk_ui owners <id>` | entrées radiales, panneaux, invites et confirmations par ressource, avec quotas consommés |
| `omk_ui demo <id> <scénario>` | ouvre un scénario de démonstration chez le joueur : `radial`, `list`, `long-list`, `form`, `confirm`, `keyboard`, `toasts`, `prompt` |
| `omk_ui intent <id> <intention> [n]` | injecte une intention, `n` fois, de 1 à 50 (1 par défaut ; source `console`) |
| `omk_ui notify <id\|all> <ton> [--duree=<s>] <texte>` | notification de test ; `--duree` (jalon 5) fixe sa durée, un entier de 2 à 15 secondes (bornes du contrat), lu seulement juste après le ton : une consigne de session se lit en jouant. Une valeur hors plage ou mal écrite donne l'usage, qui dit la plage ; un titre trop long est refusé avec la longueur reçue et la longueur permise |
| `omk_ui close <id>` | `CloseAll` chez le joueur : ferme aussi le radial et retire les entrées de démo (3.7) |
| `omk_ui ask <id> <question>` | pose une confirmation au joueur (propriétaire de démo `omk_ui_demo_ask`) ; la réponse (`confirmed`, `declined` ou `refused` avec sa raison) part au journal, qui doit donc être actif pour ce joueur. Sert aux questions témoins d'une session en jeu |

Les scénarios de démonstration sont les mêmes données que ceux de l'aperçu navigateur (8.6) : un seul jeu de données, dans `preview/scenarios/`, compilé dans le client. Le client les rejoue par son vrai chemin d'export, avec des propriétaires virtuels `omk_ui_demo_*` (quotas et refus gardés), en ignorant les étapes `client` ; les réponses des propriétaires de démo ne sont livrées à personne : elles vont au journal (`ReportKind.DemoReply`, 7.5), et la sélection d'une entrée radiale de démo ouvre le panneau du scénario rattaché. `demo <id> radial` enregistre les entrées de démo : sans elles, F1 est refusé (`NoRadialEntry`). Les démos `keyboard` et `form` répondent aux envois (jalon 5) : l'envoi d'un formulaire de démo appelle `resolveForm` par le chemin normal avec un résultat « accepté », et reste écrit au journal (`DemoReply`) ; sans cela, le formulaire restait en attente (`Formulaire sans réponse`) jusqu'à sa fermeture. Les scénarios `form-pending` de l'aperçu (8.6) restent, eux, sans réponse. Un refus d'ACE de la commande s'écrit aussi dans la console du serveur, avec le numéro du joueur.

### 7.4 État lisible depuis le serveur

`omk_ui debug <id>` demande un instantané au client, qui le complète avec celui de la page (`SnapshotRequest` → `Snapshot`), réponse sous 3 s ou « pas de réponse » (un minuteur de la composition, armé à chaque demande). L'instantané porte aussi les propriétaires et les quotas consommés, que lit `omk_ui owners <id>`. Sortie :

```
[omk_ui] joueur 2 · kit 1.0.0 · contrat 1 · fr · 1920×1080 · échelle 1,00
mode panels · pause non · modalité manette · focus NUI oui · curseur non · keepInput non
pile (2, commande 14 appliquée) : whitelist/list [focus enabled] → whitelist/add [focus identifier] · sous-panneau keyboard (abc, 12/64)
formulaire whitelist/add : editing · soumission 3 · erreurs 0
radial : 2 entrées (garage/main, whitelist/main) · dernière position 0
invite : aucune · notifications : 1 visible, 0 en attente
touches liées : radial b_170 (F1) + View · interaction t_E + croix droite · glyphes xbox
intentions maintenues : aucune · dernière intention down/pad #212 il y a 1,2 s · accusé #212
```

### 7.5 Comptes rendus clients

```ts
export const ReportKind = {
  ConfigApplied: 'configApplied',
  ModeChanged: 'modeChanged',
  PagePaused: 'pagePaused',
  PageReloaded: 'pageReloaded',
  StackChanged: 'stackChanged',
  FocusApplied: 'focusApplied',
  ModalityChanged: 'modalityChanged',
  BindingRead: 'bindingRead',
  CameraReplayed: 'cameraReplayed',
  LongPressView: 'longPressView',
  ReleaseGuard: 'releaseGuard',
  TextEntry: 'textEntry',
  OpenRefused: 'openRefused',
  ContractRefused: 'contractRefused',
  UnknownField: 'unknownField',
  CallLimited: 'callLimited',
  ForgedCall: 'forgedCall',
  ReplyUndelivered: 'replyUndelivered',
  FormTimeout: 'formTimeout',
  PromptChanged: 'promptChanged',
  PanelPainted: 'panelPainted',
  PageError: 'pageError',
  PageUnresponsive: 'pageUnresponsive',
  Snapshot: 'snapshot',
  ConfirmAsked: 'confirmAsked',
  DemoReply: 'demoReply',
  Intent: 'intent',
  MessageOrigin: 'messageOrigin',
} as const
export type ReportKind = ValueOf<typeof ReportKind>
```

`ConfirmAsked` et `DemoReply` sont les genres du jalon 3, et ne servent qu'à `omk_ui` : `ConfirmAsked { askId, outcome, reason? }` (réponse de `omk_ui ask`, `outcome` parmi `confirmed`, `declined`, `refused`, `reason` pour un refus) et `DemoReply { owner, reply }` (réponse détournée d'un propriétaire de démo, 7.3). Le vocabulaire comptait alors 25 genres. Le jalon 5 en ajoute deux : `LongPressView { context, before, actual }` (la vue avant et après un appui long sur View, 5.1) et `Intent { intent, source, seq }` (une intention envoyée à la page, ci-dessous). Le jalon 6 en ajoute un : `MessageOrigin { origin, source, lost }` (l'origine et le genre de source d'un message reçu par la page, au premier message de chaque couple, 8 couples au plus par chargement de page ; tracé par la page comme `FormTimeout` et `PanelPainted`, 3.8). Il compte **28 genres**.

Genres du vocabulaire que 0.3.0 n'émet pas, ou n'émet pas là où 7.1 et 7.2 les attendent : `ConfigApplied` n'est envoyé nulle part ; une commande `+` ou `-` ignorée hors `Idle` (5.1), une étape de frame qui lève, une file de notifications pleine, un évènement, des réponses, un message, une erreur ou un compte rendu de la page illisibles, un évènement serveur illisible s'écrivent seulement sur la console F8, une ligne par minute au plus (une par seconde pour la file pleine), sans `ReportKind`. Les intentions de la manette et de la console passent par le journal (genre `Intent`, jalon 5) : une ligne par appui, le relâchement gardant son numéro d'envoi sans ligne. Celles du clavier sont lues par la page et n'y passent pas ; seul `omk_ui debug <id>` montre la dernière, quelle que soit sa source.

Un refus d'ouverture identique et répété (`OpenRefused`, même raison et même propriétaire) n'est plus tu (jalon 5) : le premier est tracé, les identiques de la minute sont comptés, et la fin de la série (un autre refus, ou un refus identique après la minute) écrit une ligne `OpenRefused` avec `repeats` (le nombre de refus comptés) ; le journal du serveur l'affiche `repeats=N`. Limite : une série finale, qu'aucun refus ne suit, n'est jamais écrite.

Côté serveur (`ReportIntake`, règles dans `server/domain`) :
- accepté seulement si `TraceSessions` dit le journal actif pour ce joueur, sauf `Snapshot` qui répond à une demande en cours ;
- `kind` dans le vocabulaire, garde de forme puis charge validée par schéma, 2 Ko au plus ; `Snapshot` 8 Ko au plus, parce qu'il répond à une demande explicite et décrit toute la page (7.4) ; la pile d'un `PageError` est tronquée à 1 Ko par la page (report du 26/11, plan du jalon 1) ;
- débit limité par joueur : 20 par seconde, rafale de 40 ; au-delà, une ligne « comptes rendus ignorés : N » par seconde.

---

## 8. Tests

### 8.1 TDD Vitest sur le domaine et l'application

Chaque module de domaine et chaque cas d'usage s'écrit test d'abord (rouge, puis vert). Environnement `node`, horloge manuelle, aucun faux de DOM. Seuil en CI : 95 % des lignes et des branches sur `domain`, `application`, `sdk/core` et `validation`, et (report du 26/11) sur `protocol`, `shared`, `page/i18n` et `preview/runtime`. Les composants, l'infrastructure et la coque de l'aperçu sont testés, hors seuil.

Suites prévues :
- **contrat et validation** : chaque code d'erreur avec son chemin ; fonction refusée n'importe où, même dans un champ inconnu ; `null` traité comme absent ; listes Lua à trous ; tables vides sous les deux formes ; 3e niveau radial refusé ; identifiants en double ; longueurs en unités UTF-16 (« é », emoji) ; 256 Ko ; 1 000 éléments ; champ inconnu signalé une fois ; inférence : un `kind` inconnu et un `undefined` explicite refusés à la compilation (`@ts-expect-error`) ;
- **formats** : chaque `TextFormat` accepte et refuse ses exemples ; `Hex` et `PlayerIdentifier` rendus en minuscules ; chaque expression refuse une entrée de 10 000 caractères en moins d'une milliseconde ;
- **open-gesture** : clavier immédiat ; manette sous le seuil → `CycleCamera` ; au seuil → `Open` ; contrôle 0 bloqué de l'appui au relâchement ; `padHoldGesture = false` ; `+`/`-` ignorés hors `Idle` ; retour à `Idle` à un changement de mode sans `-` ;
- **pad-snapshot** : transitions seulement ; zone morte ; seuil de changement du vecteur ; hystérésis du stick utilisé comme croix ; aucune intention en modalité clavier ; amorçage : Back tenu à l'ouverture ne produit pas de `press` ;
- **focus-policy** : table de 5.2, ligne par ligne ; le `keepInput` du kit remis à `false` au retour en `Idle`, sans valeur d'avant mémorisée (S6), jamais touché en pause ; si 249 est réactivé, rebloqué tant que `TextEntry` est actif, et `TextEntry` remis à faux au retour en `Idle` ;
- **release-guard** : manette, blocage jusqu'au relâchement du contrôle qui a fermé, arrêt au plafond de 2 s, contrôle 0 ajouté quand View a fermé ; Échap au clavier, focus gardé jusqu'à `EscapeReleased`, `blur` ou le plafond, le premier des trois ;
- **camera-cycle** : ordre `0 → 1 → 2 → 4 → 0` dans les contextes relevés (S5) et par défaut ailleurs, cycle passé en paramètre, saut de 3, modes interdits ;
- **owner-registry** : espaces de noms ; limites et quotas ; ordre du radial identique quel que soit l'ordre d'enregistrement ; nettoyage complet à l'arrêt ; réconciliation (instantané + rejeu des commandes au-delà d'`appliedCommandSeq`) ; `closePanel` sur un panneau fermé par le joueur ;
- **rate-limit** (`shared/rate-limit` de `core`, 2.3) : rafale, recharge, budget en octets, horloge manuelle ;
- **open-blockers** : chaque raison, ordre de priorité ; délai de 2 s levé par l'ouverture du radial ; conducteur bloqué et passager libre, conversion des m/s en km/h ; réservation pendant `Waiting` ;
- **hold-prompt** : maintien complet, relâché trop tôt, deux invites, quota ;
- **navigation et intent-engine** : un fichier par gestionnaire d'état ; mémoire du focus par identifiant après `updatePanel` ; profondeur maximale ; `CloseAll` ; `pushPanel` revérifié (`Discarded`) ; `Event` unique pour pile et réponses (sélection radiale) ; pendant `Waiting`, `openPanel` d'une autre ressource refusé (`Reserved`), y compris depuis le `onClose` d'un panneau retiré, et `openPanel` de la ressource choisie accepté ; `Waiting` et son délai ; abandon d'une saisie modifiée ; `Ack` au plus une fois par frame ;
- **repeat-policy et hold-detector** : délai, cadence, arrêt à la `release`, arrêt de sécurité à 10 s, `back` maintenu 600 ms ;
- **radial-geometry** : angles des secteurs pour 3 à 8 entrées, passage au sous-anneau, zone morte, pointeur dans le trou central ;
- **virtual-keyboard** : chaque disposition contient tous les caractères exigés (é è ê ë à â ù û ü î ï ô œ ç ' - _ @ ? ! :) ; limite tenue en unités UTF-16 ; déplacement sur les touches larges ;
- **form** : règles, erreurs, `Pending`, `Accepted`, `Rejected`, délai de réponse, réponse tardive pour la dernière soumission et pour une plus ancienne ;
- **legend** : entrées par contexte ;
- **modalité** : la touche liée au push-to-talk ne produit ni intention ni bascule de modalité ;
- **scale** : les 8 lignes du tableau de 6.5 ;
- **accent** : texte sur accent, contraste du focus, refus sous 3:1, contrastes AA des tokens sur la scène de jour, `--panel-alpha` entre 0,9 et 1 (1 posé), aucun token de flou, de reflet ni de dégradé dans `theme/tokens.css` (règle visuelle, 6.5) ;
- **toasts** : 4 visibles, file de 20, dédoublonnage, durées par ton ;
- **sdk/core** (faux de `KitGateway`) : aucun gestionnaire n'est appelé pendant l'appel de `onReply`, la file se vide par `defer`, dans l'ordre ; distribution des réponses ; promesses réglées à l'arrêt du kit seulement ; à `ready`, seules les entrées radiales sont réenregistrées et rien n'est fermé ; `onClose(KitStopped)` ; `resolveForm` avec le bon `submissionId` ; réponses normalisées (`undefined`, jamais `null`) ;
- **config** : chaque clé de 6.5, valeur invalide → défaut et avertissement ;
- **i18n** : mêmes clés et mêmes paramètres en `fr` et `en`, pluriels ;
- **protocole et sérialisation** : chaque message `ToPage`/`FromPage` passe un aller-retour JSON sans perte (`SendNuiMessage` et `fetch` transportent du JSON), champs facultatifs et `null` compris ; chaque `Reply` et chaque compte rendu, qui passent par les exports ou `emitNet`, passent un aller-retour par le faux msgpack de `core/testing` sans perte, dans chaque sens, règle par règle (tableau de 2.3) (report du 26/11, plan du jalon 1).

### 8.2 Adaptateurs

Testés par faux globaux, comme dans un projet existant : le test installe des natives factices sur `globalThis` et vérifie les appels et leur ordre. Par exemple :
- `SetNuiFocus` puis `SetNuiFocusKeepInput`, et `SetNuiFocusKeepInput(false)` au retour en `Idle` ;
- `clearTick` à l'arrêt ;
- notifications en file vidées au `Ready`, état reconstruit dans `Boot` ; un second `Ready` donne un jeton neuf et invalide l'ancien ; au-delà d'1 par seconde, ignoré ;
- `GetCurrentResourceName()` différent de `omk_ui` : refus au démarrage, rien d'enregistré ;
- `GetPedInVehicleSeat` et `GetEntitySpeed` pour le blocage en véhicule ;
- libellé de la touche liée à 249 lu et envoyé dans `Boot` ;
- `cb` appelé tout de suite pour chaque callback ; callback sans jeton ignoré ;
- réponse livrée par `exports[owner]['omk_ui_reply']`, échec journalisé ;
- `GetInvokingResource` pris comme propriétaire ; `notify` déclenché localement ignoré ;
- `GetHashKey('+…') | 0x80000000` pour le libellé, préfixes `t_` et `b_` ;
- suggestions `/+…` et `/-…` retirées ; aucune liaison `~!` enregistrée ;
- tick de repos : contrôle 0 retenu seulement en modalité manette (V au clavier n'ouvre rien), tick absent avec `input.padHoldGesture = false` ; contrôle 51 relevé seulement invite affichée et en modalité manette ;
- `sdk/fivem` : export de réponse, `ready` et `onResourceStop` refusés quand l'appelant n'est pas `omk_ui` (100 appels forgés en une minute = une ligne) ; arrêt réel (appelant vide) : `onClose(kitStopped)` ; `ready` sans arrêt : panneaux gardés, entrées radiales réenregistrées ; second `createUiClient()` : même objet, un seul export `omk_ui_reply` ; `version()` rend la réponse du kit, `null` si l'export lève ; `^1`, saut de ligne et contrôle bidirectionnel neutralisés dans `warn`. Les tests de paquet vérifient que `@openmemorykit/ui/sdk` se résout et que `npm pack` liste `src/` et `fixtures/`. `createExportsFake` de core ne pose pas l'appelant pendant l'appel : les tests remplacent `GetInvokingResource` avant chaque appel.

**Tests du SDK Lua** (jalon 4, → Q3, option A du plan du jalon 4). **busted** (outil de test standard en Lua), lancé dans Docker par le script figé `tools/test-lua.sh`, sur l'hôte et après `npm run check` (qui a fait `npm ci`, donc `node_modules/@openmemorykit/ui/fixtures/` est présent) : image construite à partir de `alpine:3.22` (`lua5.4`, `luarocks`, `busted`, `dkjson`, versions figées), jamais poussée. Ces tests sortent de `npm run check` (pas de Docker dans le conteneur de `check`) ; la CI les lance dans un job `lua` à part (`luac5.4 -p`, puis busted). Un faux de FiveM (`exports`, `GetInvokingResource`, `GetGameTimer`, `CreateThread` à ordonnanceur FIFO manuel, `promise`, `Citizen.Await`, `AddEventHandler`, `TriggerEvent`) remplace le moteur ; les scénarios partagés (4.6) sont rejoués sur `OmkUi` et les vocabulaires comparés à `vocabularies.json`. Cas propres au Lua : aucune globale créée hors `OmkUi` (comparaison de `_G` avant et après chargement), `omk_ui_reply` rend avant tout gestionnaire, un `confirm` qui attend ne retient pas la réponse suivante, `confirm` hors coroutine lève l'erreur au message exact, `onSubmit` qui lève ou rend une valeur illisible donne `Rejected`, `Refused` du kit imprimé avec chemin et code. Les exemples (`omk-examples`) se testent de la même façon, avec un faux `OmkUi`, et une fois avec une copie figée du vrai `lib/client.lua`.

### 8.3 Composants Vue

Vitest a deux projets : `node` (tout, sauf ci-dessous) et `dom` (happy-dom et le greffon Vue) pour `test/page/{components,infrastructure,composition}/**` et `test/preview/shell/**`. `@vue/test-utils` avec happy-dom (→ D21). Chaque composant est monté avec un store factice dans chacun des états du tableau 6.4, et le test vérifie :
- les classes d'état ;
- les attributs ARIA ;
- les textes traduits ;
- les commandes émises au clic.

Pas d'instantanés HTML (trop fragiles) : des assertions ciblées.

### 8.4 Garde-fous Chromium 103

Une recherche de texte dans le JS construit est fragile (`.with(` apparaît dans du code minifié, `&` dans les URL et les chaînes). Le garde-fou est donc en trois parties :
- **API JS** : `eslint-plugin-compat` avec `browserslist` à `chrome 103` (fichier `.browserslistrc`), sur les sources de la page et des paquets qu'elle importe (dépendance approuvée le 25/11, → Q1). Le runtime de Vue n'est pas concerné, puisque l'analyse porte sur les sources. Le drapeau `v` des expressions régulières (112), que ce greffon ne voit pas, est interdit par une règle `no-restricted-syntax` sur les littéraux d'expression.
- **CSS** : le CSS construit est analysé déclaration par déclaration (le contenu des `url(...)` et des chaînes est retiré avant). Échec sur : `:has(`, `color-mix(`, `@container`, `backdrop-filter`, `blur(` (règle visuelle de 6.5, en plus de la compatibilité), sélecteurs imbriqués natifs, unités `dvh`/`svh`/`lvh`, `text-wrap: balance`, propriétés `translate`, `rotate` et `scale` employées seules (104 ; utiles au radial, donc à surveiller), fonctions `sin(`, `cos(`, `tan(`, `asin(`, `acos(`, `atan(`, `atan2(` (111), `linear(` (113), `oklch(` et `oklab(` (111), `@starting-style` (117), `:modal` (105).
- **HTML** : l'attribut `popover` (114) dans les gabarits.

Pour mémoire, les API JS absentes de Chromium 103 que le greffon doit attraper : `toSorted`, `toReversed`, `toSpliced`, `with` (110), `Object.groupBy`, `Map.groupBy` (117), `Promise.withResolvers` (119), les méthodes de `Set` (`union`, `intersection`…, 122). Un test vérifie aussi que `build.target` vaut `chrome103`.

### 8.5 Captures Playwright dans Docker

`tools/capture.mjs` capture chaque scénario de la page construite en mode aperçu. Les captures se lancent à la main, hors CI (le conteneur Playwright pèse 3,7 Go et `playwright-core` est monté depuis un dossier local, pas installé) :

```
docker run --rm --user $(id -u):$(id -g) -e HOME=/tmp \
  -v "$PWD":/w -w /w node:22 npm run build:preview

docker run --rm --user $(id -u):$(id -g) -e HOME=/tmp --shm-size=1g \
  -v `<chemin de playwright-core 1.56.1>`:/pw:ro \
  -v "$PWD":/w -w /w mcr.microsoft.com/playwright:v1.56.1-noble \
  node tools/capture.mjs
```

Le build d'aperçu et l'installation se font dans `node:22` (2.2). Le conteneur Playwright sert `.preview-dist/` par un serveur `node:http` écrit dans le script, ouvre chaque scénario par le contrat d'URL de 8.6 avec `capture=1`, attend que `document.documentElement.dataset.captureReady` vaille `'true'` (scénario fini, peinture faite), puis capture.

Dans le script : `require('/pw')`, `chromium.launch()`.

Matrice :
- **scénarios** : radial niveau 1, radial niveau 2, liste whitelist, liste longue paginée, ligne désactivée focalisée, formulaire avec erreurs, formulaire en attente, clavier virtuel dans chaque couche, confirmation danger, notifications empilées (4 tons), invite en maintien, légende Xbox et PlayStation (`glyphs=xbox` et `glyphs=playStation`) ;
- **variantes** : 1920×1080 pour tout ; 1280×720 et 2560×1440 pour la liste, le radial et le clavier ; scène de jour et de nuit ; panneaux à gauche et à droite ; accent par défaut et un accent clair (contrôle de `--accent-ink`) ; `theme.scale` 0,9 et 1,1 en 1080p ;
- **sortie** : `test/captures/<scénario>-<résolution>-<variante>.png`, non versionnées, pour relecture.

Contrôles automatiques pendant la capture :
- aucun texte visible sous 16 px en 1080p, ni sous 14,4 px en 720p (tableau 6.5) ;
- aucun débordement horizontal ;
- le radial tient dans la fenêtre en 1280 × 720 (81 % de la hauteur, roue réduite, 6.5) ;
- la roue ne recouvre pas la légende (`legend-clear-of-radial` : les boîtes de la légende et de la roue ne se recouvrent pas), sur toute la matrice, dont la roue du sous-anneau et la légende PlayStation en 1280 × 720 ;
- visée à la souris en 1280 × 720 (`tools/capture-aim.mjs`, lancé à part après `build:preview`, comme les captures) : Chromium lancé avec le zoom d'avant Chromium 128 (`--disable-blink-features=StandardizedBrowserZoom`, qui reproduit le CEF 103), positions de souris calculées sans `getBoundingClientRect`, chaque secteur de la roue doit être visé au bon endroit et le centre garder la visée ;
- règle visuelle de 6.5 (Q10), sur chaque surface marquée `data-surface` (colonne, sous-panneaux, anneau et centre du radial, notifications, invite, légende), une fois les animations finies :
  - alpha calculé du fond ≥ 0,9, et produit des `opacity` de la surface et de ses ancêtres égal à 1 ;
  - `backdrop-filter` à `none`, `filter` sans `blur` ;
  - `background-image` à `none` (aucun dégradé) ;
  - colonne derrière le radial : opacité 1 et voile `--dim-veil` présent ;
- contraste des textes principaux sur la scène de jour ;
- durées d'animation ≤ 120 ms (`getComputedStyle`) ;
- aucune erreur dans la console de la page.

Le Chromium de Playwright est bien plus récent que 103 : les captures jugent le visuel, pas la compatibilité. Celle-ci repose sur 8.4 et sur le jeu.

### 8.6 Aperçu navigateur sans le jeu

- Lancement : `docker run --rm --user $(id -u):$(id -g) -e HOME=/tmp -p 127.0.0.1:5173:5173 -v "$PWD":/w -w /w node:22 npx vite --mode preview --host 0.0.0.0 --port 5173` (2.9), puis `http://127.0.0.1:5173/?scenario=whitelist-list`.
- Contrat d'URL : `?scenario=<id>&res=<L>x<H>&scene=day|night&glyphs=xbox|playStation&side=left|right&accent=%23RRGGBB&scale=0.9..1.1&lang=fr|en&capture=1`. Avec `capture=1`, la barre et le journal sont masqués, la scène prend la taille de la fenêtre et `document.documentElement.dataset.captureReady` passe à `'true'` quand le scénario est fini et la peinture faite (8.5).
- Identifiants de scénario : `radial`, `radial-children`, `whitelist-list`, `whitelist` (parcours interactif), `long-list`, `disabled-focused`, `form-errors`, `form-pending`, `keyboard-letters`, `keyboard-accents`, `keyboard-symbols`, `confirm-danger`, `toasts`, `prompt-hold`. Les démos de 7.3 s'y rattachent (`list` → `whitelist-list`, `form` → `form-errors`, `keyboard` → `keyboard-letters`, `prompt` → `prompt-hold`).
- `PreviewHost` remplace l'hôte FiveM. Il s'appuie sur un client factice (`preview/runtime`) fondé sur le vrai `owner-registry` de `client/domain` : l'aperçu suit donc le registre réel, au prix d'un couplage (seul `preview/**` importe `client/domain`). Il rejoue un scénario (suite de messages `ToPage`) et affiche les messages `FromPage` (`Event`, `Ack`…) dans un panneau hors de la scène.
- Sources d'entrée : clavier, souris, Gamepad API (seulement ici, dans `preview/input/`), et `window.ui.dispatch(intent)` / `window.ui.stick(x, y)` pour piloter depuis la console.
- Une barre hors de la scène, atteignable au clavier, choisit le scénario, la résolution simulée, la scène de jour ou de nuit, le jeu de glyphes, le côté, l'accent, l'échelle du serveur et la langue.
- Scène de fond en SVG (rue de nuit, rue de jour), aucune image externe.
- Les scénarios de `preview/scenarios/` sont validés par le schéma du contrat au chargement : un scénario faux échoue dans l'aperçu, comme le ferait une ressource.

### 8.7 Jalon 0 : ressource sonde

`open-gesture`, `focus-policy`, `pad-snapshot`, `release-guard`, `camera-cycle` et le canal des réponses reposent sur des faits FiveM non établis. Les découvrir au jalon 5 ferait refaire du domaine écrit en TDD aux jalons 1 à 3. La sonde les établit d'abord (→ D30).

Forme :
- trois ressources jetables, construites par un seul dépôt, `omk_probe` : `omk_probe` (script client, script serveur et page, en TS), `omk_probe_b` (quelques lignes de JS, de Lua et une page, pour les questions entre ressources) et `omk_probe_c` (quelques lignes de Lua : la ressource tierce qui tente de détourner un export, S12) ;
- une commande par question (`omk_probe s1`, `omk_probe s2`…), tapée en jeu ou lancée depuis la console du serveur sur un joueur, et `omk_probe all` pour celles qui ne demandent aucune action ;
- plan d'exécution : document de travail, non publié ;
- chaque résultat est une ligne de compte rendu (convention d'autonomie de débogage) : affichée en F8 et envoyée à la console du serveur, que je lis ;
- journal actif d'office : la sonde ne vit que le temps des mesures ;
- elle a tourné sur l'artifact 38435 (2.8), le 26/11.

Questions :

| # | Question | Méthode | Ce que la réponse fige |
|---|---|---|---|
| S1 | Avec le focus NUI, que fait le clavier selon `keepInput` ? Atteint-il le jeu ? Les commandes liées (de la sonde et de `omk_probe_b`) se déclenchent-elles ? | focus pris avec `keepInput` `true` puis `false`, `DisableAllControlActions` actif ; F1 et une touche liée par `omk_probe_b` dans un champ de la page | `keepInput` par modalité (5.2) ; parade de la première touche clavier |
| S2 | La manette atteint-elle le script avec le focus NUI, avec et sans `keepInput` ? | relevé de `IsDisabledControlJustPressed` sur les contrôles de 5.3, dans les deux réglages | 5.2 et 5.3 ; si oui sans `keepInput`, `false` partout |
| S3 | Le menu pause lit-il l'instance 0, l'instance 2, ou aucune des deux ? | Échap et Start avec blocage sur l'instance 0, puis 0 et 2, puis avec `SetPauseMenuActive(false)` ; `IsPauseMenuActive` journalisé | blocage de 5.2 ; `submit` sur Start ou RT (→ D35) |
| S4 | Le relâchement d'Échap, de B ou de Start après une fermeture ouvre-t-il la pause ? | fermeture à l'appui, focus rendu, `IsPauseMenuActive` journalisé pendant 500 ms, avec et sans garde | `release-guard` et sa durée |
| S5 | Quand le jeu change-t-il de vue sur Back : à l'enfoncement ou au relâchement ? Le blocage par la commande `+` arrive-t-il à temps ? Quel est le cycle réel des vues par contexte ? `SetFollowPedCamViewMode` après un changement du jeu montre-t-il un éclair de l'autre vue ? | `GetFollowPedCamViewMode` et `GetFollowVehicleCamViewMode` journalisés à chaque frame autour d'un appui court et d'un appui long, à pied, en voiture, à moto, en avion et en vue capot | rétablissement, rejeu de l'appui court, cycle véhicule de `camera-cycle`, garde du contrôle 0 (5.1) |
| S6 | `IsNuiFocused()` est-il global ou propre à la ressource qui appelle ? Même question pour `IsNuiFocusKeepingInput()`. La page qui perd le focus reçoit-elle `blur`, puis `focus` au retour ? | `omk_probe_b` prend le focus ; la sonde lit `IsNuiFocused()` et `IsNuiFocusKeepingInput()`, sa page journalise `blur` et `focus` | ligne `OtherNuiFocus` de 5.7 ; restitution de `keepInput` (5.2) ; détection de la pause par `blur` (5.7) |
| S7 | Que rend `GetControlInstructionalButton` pour F1, une lettre, une flèche, un bouton de souris ? | liaison réassignée à chacune, résultat brut journalisé | table des préfixes `t_` et `b_` (5.1) |
| S8 | `~!+…` sur `PAD_DIGITALBUTTON` `SELECT_INDEX` et `LRIGHT_INDEX` se déclenche-t-il ? | appuis sur Back et la croix droite | 5.1, 5.8 ; repli `PAD_DIGITALBUTTONANY` |
| S9 | Quel niveau ES offre le V8 du script client, et combien y coûte la validation ? | `typeof` de `[].at`, `Object.hasOwn`, `structuredClone`, `[].findLast`, `Intl.PluralRules`, `performance.now`, et de `setImmediate` et `queueMicrotask` (le `defer` du SDK, 4.6) ; durée de `safeParse` de valibot sur un panneau de 1 000 lignes | `lib` du client (2.6) ; coût de D24 en jeu ; `defer` du SDK |
| S10 | La page de `omk_probe_b` peut-elle poster vers les callbacks de `omk_probe` ? Après un rechargement de la page de la sonde, son nouveau `Ready` arrive-t-il ? | `fetch('https://omk_probe/…')` depuis l'autre page ; `location.reload()` dans la page de la sonde | jeton de session et reprise après rechargement (3.7) |
| S11 | Dans le gestionnaire d'un évènement réseau, que vaut `GetInvokingResource()` pour un envoi du serveur, et pour un `TriggerEvent` local d'une autre ressource ? | les deux déclenchements, valeur journalisée | garde de `notify` (3.8) |
| S12 | Un export enregistré à l'exécution par un script client JS est-il appelable par une autre ressource, et que vaut `GetInvokingResource()` dedans ? Une autre ressource peut-elle le détourner en écoutant `__cfx_export_<ressource>_<nom>` ? | `omk_probe_b` enregistre un export, la sonde l'appelle ; puis une troisième écoute l'évènement `__cfx_export_…` et fournit sa propre fonction | canal des réponses et sa limite (4.5, 3.8) |
| S13 | Le push-to-talk passe-t-il avec le focus NUI, selon `keepInput`, avec la voix du jeu (249 réactivé) et avec pma-voice ? En modalité manette, parler avec une touche du clavier fait-il basculer la modalité ? Que rend `GetControlInstructionalButton(0, 249, true)` ? | parler pendant un focus pris, dans les deux réglages et les deux modalités | voix (5.2) ; Q6 |
| S14 | Un export Lua dont le gestionnaire fait `Citizen.Wait` ou `Citizen.Await`, appelé depuis JS : que reçoit l'appelant, et la suite du gestionnaire s'exécute-t-elle ? | la partie Lua de `omk_probe_b` enregistre un tel export, la sonde l'appelle | file du SDK Lua (4.6) ; confirme que rien ne doit céder la main dans l'export |

Actions à la charge du mainteneur : brancher une manette ; appuyer sur Back, court puis long, à pied, en voiture, à moto, en avion ; appuyer sur la croix droite ; F1 et la touche de `omk_probe_b` dans un champ ; Échap à la racine, relâché lentement ; Start ; réassigner la touche de la sonde ; parler avec le push-to-talk. Tout le reste se lit dans la console.

Sortie : les réponses sont reportées dans cette spec, aux endroits marqués « sonde », avant la tâche 1. Une réponse qui contredit la spec la modifie, et la modification passe par le mainteneur.

#### Résultats du jalon 0 (26/11/2026)

Session en jeu du 26/11, manette Xbox. Relevés bruts, réponses des témoins et verdicts (une section par question, avec la ligne du journal) : `results/` du dépôt `omk_probe`, `verdicts.md`.

**Artifact et build relevés :** `FXServer-master v1.0.0.38435 linux` (ligne `config` de la sonde) et build du jeu 3258 (S9). C'est l'artifact minimal de 2.8.

| # | Verdict | Sections touchées |
|---|---|---|
| S1 | Avec `keepInput` à `false`, la page reçoit tout et aucune commande liée ne part ; à `true`, F1 et la touche de `omk_probe_b` déclenchent leurs commandes. En modalité manette, la 1re touche du clavier déclenche sa commande ; la parade l'empêche dès la 2e. | 5.2 |
| S2 | La manette atteint le script avec **et sans** `keepInput` (12 contrôles en `d0` et `d2`, axes) ; la page ne voit pas l'API Gamepad ; les liaisons `PAD_DIGITALBUTTONANY` partent malgré le focus. Effet prévu (`keepInput` à `false` partout) retenu le 26/11 (point 1). | 5.2, 5.3, 5.7, D5 |
| S3 | La pause ne s'ouvre pas, ni par Échap ni par Start, dès `DisableAllControlActions(0)` seul ; instance 2 et `SetPauseMenuActive(false)` gardés en secours ; Start reste `submit`. | 5.2, 5.3, 8.8 point 12 |
| S4 | Start ouvre la pause au relâchement sans garde, pas avec garde ; B jamais ; Échap bref non plus. Échap tenu : le jeu n'a pas vu l'appui (pris par la page), la garde s'arrête aussitôt ; arêtes 491 ms après la fermeture, puis pause au relâchement, vu une seule fois (répétition du clavier probable, non vérifiée). Règle réécrite le 26/11 (point 2). | 5.2, 3.2 (`release-guard`), D34 |
| S5 | La vue change au relâchement d'un appui court, jamais à l'enfoncement, jamais sur un appui long ; bloquer 0 suffit à pied et en voiture (seuls contextes où le blocage est joué) ; rétablissement et `cameraRestored` retirés ; cycle `0, 1, 2, 4` à pied, en voiture, à moto, en avion et en vue capot ; la vue capot n'ajoute pas de mode. Éclair vu par les témoins sur des appuis longs bloqués, cause inconnue. | 5.1, 3.2 (`camera-cycle`, `open-gesture`), 8.8 point 4 |
| S6 | `IsNuiFocused` probablement global (une seule lecture, de `omk_probe_b` dans la frame de son propre appel) ; `SetNuiFocusKeepInput` est propre à chaque ressource et sa lecture combine toutes les ressources ; `blur` et `focus` arrivent. La restitution de `keepInput` est simplifiée. | 5.2, 5.7, 3.2 (`focus-policy`) |
| S7 | Lettres en `t_` ; F1 `b_170`, Flèche haut `b_194`, clic molette `b_102` ; signé = non signé ; la forme suit une réassignation en cours de session. | 5.1, 8.8 point 3 |
| S8 | `~!` sur `PAD_DIGITALBUTTON` ne s'est jamais déclenché (liaison déjà enregistrée chez le joueur possible, non vérifié) ; `PAD_DIGITALBUTTONANY` part, mais pas sur le bouton nommé (`SELECT_INDEX` : croix droite et RB, rien sur View). Liaisons `~!` retirées, contrôles 0 et 51 lus directement (point 3). | 2.8, 5.1, 5.8, 8.8 point 24 |
| S9 | Au-delà d'ES2020 présent (`at`, `hasOwn`, `findLast`, `PluralRules`), `setImmediate` présent ; `structuredClone`, `performance.now`, `queueMicrotask` absents (et `TextEncoder`, `TextDecoder`, relevé en jeu le 29/11, 2.6) ; `lib` reste ES2020. Coût de `safeParse` sur le panneau simplifié : 0,248 ms en moyenne, p95 0,266 ms (p95 des moyennes par lot ; `Date.now`, 1 920 passes, seuil 2 ms), mesuré dans la session complémentaire (point 4) ; contrat complet extrapolé à environ 0,7 ms (marge d'environ 2,5). | 2.6, 4.4, 4.6 |
| S10 | Le `fetch` d'une autre page arrive (200) ; un `Ready` arrive après rechargement (17 ms). Jeton et reprise confirmés. | 3.7, 3.8 |
| S11 | Invocateur `omk_probe_b` depuis la voisine, `null` (et `source` 65535) depuis le serveur : garde de `notify` confirmée. | 3.8 |
| S12 | Un export enregistré à l'exécution est appelable et voit l'appelant ; aucun détournement observé (tierce à l'écoute après le propriétaire). Phrase de 3.8 adoucie. | 3.8, 4.5 |
| S13 | Voix et commande liée passent sans focus ; au clavier avec le focus, ni voix ni commande (Q6 confirmée) ; en modalité manette, voix transmise et `IsUsingKeyboard(2)` bascule sur N, d'où la règle de 5.6. Le jeu voit `d0:249` même avec `keepInput` à `false` ; l'essai de 249 réactivé avec `keepInput` à `false` (session complémentaire) donne `n0:249` en modalité clavier, sans fuite d'Alt gauche ; en modalité manette, rien (le 249 n'est passé que lorsque le clavier était redevenu la dernière entrée, sur N ; aucune arête 249 venue d'un bouton de la manette) ; la voix n'est pas jugeable (`talking` faux partout, même sans focus) : écart ouvert (point 1). | 5.2, 5.6, Q6, 8.8 point 16 |
| S14 | Un export Lua qui cède rend aussitôt une promesse à l'appelant JS, réglée avec la valeur ; la suite tourne. Règle de 4.6 confirmée. | 4.6, 4.7 |

**Sauté, partiel ou rejoué :**
- phase D sautée : pas de manette PlayStation. Les indices de 5.3 et le cycle de caméra ne sont relevés qu'à la manette Xbox ;
- vue capot jouée, pas sautée ;
- voix : `talking` n'a pas bougé au premier passage de S13 ; rejouée une fois comme prévu, la voix a bougé ;
- S3 et S4 rejouées (étapes en `timeout` sans appui reçu ; d'après la session, joueur absent ou pas prêt) ; `s4.esc.none` n'a jamais reçu d'Échap, mais `s4.esc.untilRelease` en tient lieu (garde arrêtée à la frame de la fermeture) ; Start maintenu n'est pas mesuré (pas d'étape) ;
- S5 : les témoins ont répondu « oui » à l'éclair, à pied et en voiture, sur des appuis longs bloqués où aucun mode de vue ne change et où rien n'est rétabli. La cause reste inconnue (la sonde ne lit que les modes de vue, pas l'image). À regarder au point 4 de 8.8 ; si un éclair s'y voit et gêne, ce sera une question pour le mainteneur ;
- la commande `omk_probe vehicle` n'a pas servi : les véhicules ont été posés à la main.

**Tranché le 26/11** (page « Fin du jalon 0 », section 10 ; voie A pour les quatre points). Les voies écartées sont gardées dans un document de travail, non publié.
1. **`keepInput` (D5 ; S2, avec S1, S6, S13).** `keepInput` à `false` dans toutes les modalités, parade retirée (5.2). Essai de 249 réactivé avec `keepInput` à `false` dans la session complémentaire : **verdict partiel** (la touche N arrive au jeu en modalité clavier, pas en modalité manette ; la voix n'est pas jugeable : écart ouvert). Si la voix du jeu passe, 249 est réactivé dans toutes les modalités, sauf pendant la saisie texte (`TextEntry`), et la limite de Q6 ne touche plus que les voix par commande liée (pma-voice) ; sinon, Q6 s'étend à la modalité manette et le point 16 de 8.8 change.
2. **Garde au relâchement (D34 ; S4).** Échap au clavier : la page ferme à l'appui, le client ne rend le focus qu'à la fin de l'appui vue par la page (`EscapeReleased`), avec `blur` et un plafond de secours de 2 s. Start, B et View à la manette : garde jusqu'au relâchement vu par le jeu, plafond relevé de 300 ms à 2 s (3.2, 3.7, 5.2, D34). Attendu, non testé : vérifié aux points 8 et 9 de 8.8, sans session avant le jalon 1.
3. **Liaisons manette de View et de la croix droite (S8 ; Q11).** Contrôle 0 lu dans un tick léger en `Idle`, contrôle 51 dans le tick qui tourne déjà quand une invite est affichée, liaisons `~!` retirées (2.8, 3.2, 5.1, 5.8). Lectures relevées à la manette Xbox seulement ; coût au repos vérifié au point 24 de 8.8 (cible ≤ 0,01 ms, revue à ≤ 0,02 ms au jalon 5) ; plus de réassignation manette par les raccourcis de FiveM.
4. **Coût de `safeParse` (D24 ; S9).** Banc corrigé (`Date.now`, qui avance pendant le calcul) et S9 rejouée dans la session complémentaire : **conclu**, 0,248 ms en moyenne sur le panneau simplifié (p95 des moyennes par lot : 0,266 ms) pour un seuil de 2 ms ; contrat complet extrapolé à environ 0,7 ms en jeu, marge d'environ 2,5 ; D24 n'est pas rouvert (4.4, D24).

**Écart ouvert après la session complémentaire du 26/11** (les sondes restent sur le serveur de dev jusqu'à la vérification) :
- essai de 249 avec `keepInput` à `false` (point 1) : la touche N arrive au jeu en modalité clavier, pas en modalité manette (premier passage de `s13b.pad` : rien), la voix n'est pas jugeable (`talking` faux partout, même sans focus). À rejouer avec le chat vocal actif (`omk_probe run s13,s13b <id>`, environ 1 min 20), en séparant « N au clavier en modalité manette » et « bouton de voix de la manette », puis à reporter en 5.2 (« Voix »), dans Q6 et au point 16 de 8.8 ;
- la mesure de `safeParse` (point 4) est conclue et reportée en 4.4 et dans D24 : plus rien en attente.

**Décisions confirmées :** D35 (Start reste `submit`, S3), D27 (`lib` ES2020 du client, S9), D37 (reprise après rechargement, S10), Q13 (artifact minimal 38435), D24 (coût de `safeParse` mesuré, point 4), Q11 (la croix droite reste la touche d'interaction ; seule sa lecture change, point 3).

**Décisions révisées le 26/11 :** D5 (`keepInput` à `false` partout, point 1 ; restitution simplifiée, S6), D34 (garde réécrite, point 2).

**En attente :** Q6 (selon l'essai de 249 avec le chat vocal actif, point 1). Jalon 3 (28/11) : la voix n'a pas été jugée à la session en jeu, faute d'un second joueur pour l'entendre ; l'essai se refera avec `omk_ui` lui-même (convar `omk_ui_ptt`, 5.2), au jalon 5. Jalon 5 (30/11) : toujours non jugée, un second client sur le même PC (même compte, un seul micro) ne la fait pas entendre ; reportée par le mainteneur à une session à plusieurs joueurs, au jalon 6 (point 16 de 8.8) ; toujours non jugée au jalon 6, elle est reportée après le jalon 6.

**Décision précisée :** D25 (« un export peut se détourner », non observé, S12, comme en 3.8 ; la décision ne change pas).

### 8.8 Vérifications en jeu

À faire après la mise en place du journal (`omk_ui trace on <id>`). Pendant chaque point, je lis la console du serveur. Chaque point a son résultat attendu. Les points 2, 4, 5, 8, 9, 15, 19 et 24 suivent les décisions du 26/11 (8.7) ; le point 16 attend la suite de l'essai de 249 (écart ouvert, 8.7 ; non jugé aux sessions du 28/11, du 30/11 et du 03/12, reporté après le jalon 6, voir ci-dessous).

| # | Action | Attendu | Ce que je lis dans la console |
|---|---|---|---|
| 1 | `ensure omk_ui` | démarrage propre | résumés de config serveur et client, vérif d'artifact |
| 2 | Appuyer sur F1 | radial ouvert, curseur visible, la souris vise | `modeChanged radial`, `focusApplied` focus oui, curseur oui, `keepInput` non |
| 3 | Réassigner la touche du radial à F2 dans les réglages de FiveM, puis F2, sans redémarrer | le radial s'ouvre ; la légende affiche F2 | `bindingRead` avec la forme `b_` de F2 (F1 rend `b_170`, S7) |
| 4 | Manette : maintenir Back | radial ouvert après 300 ms et qui reste ouvert ; la vue n'a pas changé ; noter si un éclair apparaît (S5 : deux « oui » des témoins, cause inconnue) | contrôle 0 lu par le tick de repos, bloqué depuis l'appui jusqu'au relâchement (le jeu change de vue au relâchement, S5), `modeChanged radial`, `keepInput` non |
| 5 | Manette : appui court sur Back, plusieurs fois, à pied et en véhicule | la vue change une fois par appui, jamais en cinématique | `cameraReplayed` avec la vue avant, attendue et obtenue |
| 6 | Stick gauche dans le radial, puis A | l'aiguille suit, le sous-anneau s'ouvre, la feuille ouvre son panneau | vecteurs, `stackChanged` (`radialSelection`), `radialSelected`, `modeChanged waiting` puis `panels` |
| 7 | Panneau ouvert, croix et stick | une ligne par appui, répétition régulière, aucun emballement | intentions `pad` press/release appariées, accusés de réception |
| 8 | Maintenir B | tout se ferme depuis n'importe quel niveau | `closeAll`, focus rendu, `releaseGuard` jusqu'au relâchement de B (2 s au plus) |
| 9 | Clavier : Échap à la racine, relâché lentement (environ 1 s) ; puis manette : Start à la racine, maintenu | aucun menu pause ; la colonne se ferme à l'appui d'Échap, le jeu reprend la main au relâchement | Échap : focus gardé jusqu'à `escapeReleased`, aucune arête de 200 vue par le jeu ; Start : `releaseGuard` jusqu'au relâchement ; aucune ligne de pause (`IsPauseMenuActive` faux) |
| 10 | Clavier : une flèche | une seule ligne de déplacement (pas de double intention) | une intention `keyboard` |
| 11 | Clavier, dans un champ : une touche liée par une autre ressource | rien ne se passe hors de la page | aucune ligne de la commande de l'autre ressource |
| 12 | Clavier virtuel à la manette : accents, X, Y, LB/RB, Start, limite | caractères justes, limite tenue | aucune |
| 13 | Saisie physique : ^ puis e, et Retour arrière | « ê » ; Retour arrière efface sans fermer | aucune intention `back` |
| 14 | Taper Z Q S D dans un champ | le personnage ne bouge pas | aucune |
| 15 | Toucher la souris, puis la manette | curseur affiché, puis caché | `modalityChanged`, `focusApplied` curseur oui puis non, `keepInput` non dans les deux cas |
| 16 | Panneau ouvert, parler avec le push-to-talk : à la manette, puis en modalité manette avec la touche de voix du clavier, puis au clavier ; enfin, au clavier, taper la lettre de la touche de voix dans un champ texte | selon l'essai de 249 (8.7, écart ouvert : voix non jugée) : si la voix du jeu passe avec `keepInput` à `false`, voix transmise dans les trois premiers cas ; sinon, aucune voix dans les trois premiers cas (Q6 étendue). Dans le 2e cas, jamais de bascule de modalité. Dans le 4e cas, aucune voix dans les deux issues de l'essai, et la lettre s'écrit dans le champ | `focusApplied` (`keepInput` non) ; aucun `modalityChanged` dans le 2e cas ; dans le 4e, `textEntry` actif avant la première lettre |
| 17 | Au volant au-delà de 10 km/h, F1 ; puis en passager | au volant, rien ne s'ouvre ; en passager, le radial s'ouvre | `openRefused vehicleMoving`, puis `modeChanged radial` |
| 18 | `omk_ui notify <id> success Test` sans rien d'ouvert | notification visible, jeu jouable | aucune |
| 19 | `omk_ui demo <id> prompt`, maintenir E puis relâcher tôt ; puis la même chose à la manette, croix droite | l'anneau se remplit en 1,2 s ; relâché tôt, il se vide | `promptChanged` holding → cancelled → completed |
| 20 | Redémarrer `omk_ui` (`restart` ou `ensure`) panneau ouvert | focus rendu, jeu jouable. Ressource consommatrice **sans** `dependency 'omk_ui'` : `onClose(kitStopped)`, entrées radiales revenues à `ready`. Ressource qui **déclare** la dépendance : arrêtée par FiveM avant le kit et non relancée (4.5), donc rien à lire de son côté ; ses entrées reviennent avec son redémarrage | `ready` (au premier `Boot` seulement), réenregistrements ; côté consommateur sans dépendance, `onClose(kitStopped)` |
| 21 | Arrêter la ressource consommatrice panneau ouvert | panneau retiré, focus rendu | `dropOwner` |
| 22 | Ouvrir une autre interface NUI (téléphone) pendant que le kit est ouvert, marcher avec, puis la fermer et appuyer sur F1 | kit en pause, rien de bloqué, le téléphone reste utilisable en marchant ; F1 rouvre la pile là où elle était | `pagePaused` oui puis non, `keepInput` non touché pendant la pause, `focusApplied` |
| 23 | Lisibilité en 1280×720, 1920×1080, 2560×1440, de jour | textes lisibles, rien ne déborde | échelle calculée, conforme au tableau 6.5 |
| 24 | `resmon` client au repos (tick du contrôle 0 compris), panneau ouvert, radial ouvert (client Legacy lancé avec `+set moo 31337`) ; temps du thread serveur pendant ces trois états | ≤ 0,02 / 0,15 / 0,20 ms (le repos était à 0,01 avant la session du 30/11, revu à 0,02 : une seule native par image au repos) ; aucun à-coup du thread serveur dû au kit | aucune |
| 25 | F1 avec le menu pause ouvert | rien ne s'ouvre | `openRefused pauseMenu` |
| 26 | `omk_ui demo <id> long-list` (1 000 lignes) | défilement fluide | `panelPainted` ≤ 16,7 ms |

Toute action au clavier ou à la manette demande la main du mainteneur ; la console tranche le résultat, sauf pour les points 5 (une seule vue visible), 16 (voix entendue), 22 (rien de bloqué à l'écran) et 23 (lisibilité), qui demandent ses yeux ou ses oreilles. Les points 1, 18, 20, 21 et 26 se pilotent entièrement par les commandes `demo`, `notify`, `intent` et `debug`.

#### Résultats de la session du 28/11

Première session en jeu de la page et de `omk_ui` : serveur de dev, artifact 38435, un joueur, 1600×900, manette Xbox, environ 1 h 15. Elle se pilote par la console, avec les démos de 7.3 (aucune ressource consommatrice) : `demo <id> radial` ouvre la session, `notify` donne les consignes, `ask` pose les questions témoins, les téléports et les véhicules passent par la console du serveur. **22 points validés**, et **aucune erreur d'`omk_ui` en console** sur toute la session (ni exception de script, ni échec de démarrage, ni évènement serveur illisible, ni `ForgedCall`).

| Point | Résultat |
|---|---|
| 1 : démarrage, `version`, `config` | validé : résumés de config, artifact 38435 atteint, aucun avertissement |
| la page rejoint le client | validé : `RegisterNuiCallback` marche en jeu, le repli par `RegisterNuiCallbackType` n'a pas servi (3.2) |
| 2, 3, 15 : F1, réassignation sur F2 sans redémarrer, souris puis manette | validés : radial ouvert avec curseur, légende et touche suivent la réassignation, curseur caché à la manette |
| 4, 5 : maintien et appui court sur Back à la manette, à pied et au volant | validés : le radial s'ouvre au maintien, la vue change une fois par appui court ; un éclair a été vu à l'appui long (cause inconnue, cosmétique), et l'écart A (5.1) |
| 6 (en partie) : entrée radiale de démo, panneau rattaché | validé : la sélection ouvre le panneau du scénario ; pas celui d'une vraie ressource (jalon 5) |
| 8, 9 : maintien de B, Échap à la racine, Start à la racine, Échap sur un formulaire | validés : tout se ferme, garde jusqu'au relâchement (B, Start) ou fin d'Échap, aucun menu pause |
| 10 à 14 : flèche, clavier virtuel à la manette, saisie physique, Z Q S D dans un champ, touche d'une autre ressource dans un champ | validés (témoin) ; les intentions ne sont pas dans le journal, seul `debug` montre la dernière (7.5) |
| 17 : au volant au-delà de 10 km/h, puis passager | validé : refus `vehicleMoving`, puis ouverture en passager |
| 18, 19, 25, 26 : `notify`, invite maintenue au clavier et à la manette, F1 avec le menu pause, liste de 1 000 lignes | validés : panneau peint en 5 ms (seuil 16,7 ms) ; un relâché tôt de l'invite n'a pas été relevé |
| 20 (côté kit), 22 (en partie) : redémarrage panneau ouvert ; autre interface NUI qui prend le focus | validés : focus rendu et jeu jouable après `restart omk_ui` ; avec la touche d'une ressource d'inventaire, le kit se met en pause puis reprend |
| `ask`, `owners`, `trace`, langue, ACE, départ de joueur | validés : réponse lue au bouton, quotas par propriétaire en moins de 3 s, `setr omk_ui_locale` suivie, joueur sans `omk_ui.admin` refusé, départ sans erreur |
| 16 : voix | **non jugée**, faute d'un second joueur ; verdict reporté au jalon 5, limite gardée (5.2) |

**Corrigé pendant la session.** Le premier déploiement a échoué : `dist/server.js` en `cjs` déclarait des noms minifiés globaux qui entrent en collision avec les natives JS de FiveM (`Identifier '_s' has already been declared`) ; le retour arrière automatique de la CI a joué. Le serveur est construit en `iife` comme le client (2.5), le déploiement suivant a démarré proprement.

**Écarts reportés au jalon 5** (soldés au jalon 5, 8.8, « Résultats de la session du 30/11 »).
- Écart A : Back à la manette juste après une conduite au clavier est ignoré (`IsUsingKeyboard` en retard d'une frame, 5.1).
- Écart B : les notifications de 5 s sont trop courtes pour lire des consignes en jouant.
- Éclair de l'autre vue à l'appui long de Back (point 4), cause inconnue, cosmétique.
- Points non passés : 23 (lisibilité en 1280×720, 1920×1080 et 2560×1440 ; seul 1600×900 a été vu, lisible), 24 (`resmon`, avec le plafond de taille des scripts, 2.5), minuteurs d'expiration (page gelée) et `intent <id>` sur un panneau, `trace.onStart` et `trace on all` avec un second joueur qui arrive, points 20 et 21 côté consommateur (avec la whitelist), voix (16).
- Minor relevés : un refus de notification pour un titre trop long n'écrit ni la limite ni la longueur reçue ; un refus d'ACE n'apparaît pas dans la console du serveur ; un refus d'ouverture identique et répété n'est écrit qu'une fois (`cooldown`) ; la démo de formulaire ne répond jamais aux envois (7.3).

#### Résultats de la session du 29/11

Deuxième session en jeu, avec les deux exemples du jalon 4 (`omk_example_lua`, `omk_example_ts`, SDK Lua `lib/client.lua`) sur le serveur de dev, un joueur. Les exemples sont déployés par un dépôt privé de déploiement, `omk_ui` en préversion ; un outil de session hors dépôt, posé avec l'accord du mainteneur, est retiré à la fin. Le journal du kit (`omk_ui trace on <id>`) est actif dès l'arrivée du joueur.

| Point | Résultat |
|---|---|
| déploiement | validé : `omk_ui` démarré avant les exemples, aucune `SCRIPT ERROR`, aucune ligne `[omk_ui sdk]` au démarrage |
| 1 : une réponse arrive au SDK Lua (l'appelant d'un export Lua enregistré à l'exécution est lisible) | validé |
| 2, 3 : menu Lua et menu TS (liste, ajout refusé puis accepté, retour à la liste, sous-menu, suppression confirmée dans `onSelect`, pagination à 11 notes, interrupteur d'invite, invite complétée menu fermé) | validés ; le second maintien de l'invite restait sans effet (écart corrigé, 4.6) |
| `CreateThread` d'une même frame, `coroutine.isyieldable()`, `source` d'un évènement réseau serveur | validés : ordre FIFO dans les 8 cas (client et serveur, depuis un thread et depuis un gestionnaire d'évènement) ; `isyieldable` vrai dans un gestionnaire d'évènement et dans un export ; `source` entier en Lua |
| réponse, `omk_ui:ready` et `onResourceStop` forgés par une autre ressource | validé pour les SDK : ignorés, une ligne `forgedCall` ; **écart E1** pour le kit (ci-dessous) |
| 20 : redémarrer `omk_ui` panneau ouvert, côté consommateur | **écart E3** : une ressource qui déclare `dependency 'omk_ui'` est arrêtée avant le kit et non relancée (`restart` comme `ensure`) ; passé avec une ressource qui charge `@omk_ui/lib/client.lua` sans la dépendance : `onClose(kitStopped)`, entrée radiale revenue à `ready` (4.5) |
| 21 : arrêter la ressource consommatrice panneau ouvert | validé : panneau retiré (`dropOwner`), focus rendu |
| sortie de `omk_ui owners <id>` | relevée pour le guide : une ligne par ressource (entrées radiales, panneaux, invites, confirmations avec leurs quotas) |

**Écarts, corrigés dans le jalon.**
- E1 : le kit croyait un `onResourceStop` forgé (focus rendu ; par le même chemin, un faux arrêt d'une autre ressource lui aurait fait retirer ses biens). Un premier correctif par `GetResourceState` fut démenti à la relecture : FiveM n'affecte jamais l'état `stopping`, `GetResourceState` rend `started` pendant un vrai arrêt, et le chemin `KitStopped` des deux SDK, gardé par le même contrôle, ne tournait jamais. Règle retenue : `GetInvokingResource()` vide, pour le kit et les deux SDK (3.8, 4.5, 4.6). Vérifié en jeu après correctif : faux arrêts ignorés (une ligne d'appel forgé), arrêt réel vu par le SDK Lua.
- E2 : toute erreur de la page était perdue : `TextEncoder is not defined` dans le JS client de FiveM (action `maxBytes` de valibot). Règle de 2.6 : `utf8ByteLength` par points de code, actions valibot par octets interdites, garde de build et ESLint ; l'erreur de page est depuis transmise.
- E3 : le chemin de redémarrage des SDK (`onClose(kitStopped)` puis réenregistrement à `ready`) n'est jamais pris par une ressource qui suit le guide (`dependency 'omk_ui'`) ; guide, README et 4.5 corrigés. Le règlement de `confirm` à `false` à l'arrêt du kit n'est pas joignable en jeu (la ressource s'arrête avant le kit) : il reste couvert par les tests Lua.

**Écart reporté au jalon 5.** E4 : un déploiement d'`omk_ui` par rechargement arrête les exemples (dépendance) et ne les relance pas ; la CI du dépôt de déploiement devra relancer les ressources qui en dépendent. Contournement par la console. Serveur de dev seulement, aucun effet sur les livrables publics. Soldé au jalon 5 (voir ci-dessous).

#### Résultats de la session du 30/11 (jalon 5)

Troisième session en jeu, la première avec une vraie ressource consommatrice d'administration : `omk_access` 0.1.0 (`main`), `omk_ui` en préparation de la 0.4.1 (branche du jalon), les deux exemples, serveur de dev, client lancé avec `+set moo 31337`. **Deux séances.** La première (29/11 au soir et 30/11, un client) couvre la liste blanche et les points de 8.8 ; la seconde (30/11) a un second client, lancé par le mainteneur sur le même PC (`-cl2`), et couvre le journal d'arrivée, le refus réel et la file. Les commandes de console passent par la console du serveur de dev, avec l'accord du mainteneur à chaque étape ; les droits de session (`omk_access.admin`, `omk_access.bypass`) sont posés par `add_ace` en console (non persistant) et retirés à la fin ; les consignes passent par le chat ; les identifiants réels ne sont écrits nulle part (masqués). **Tout est validé, sauf la voix** ; deux écarts ont été corrigés entre les séances, un a été documenté.

| Point | Résultat |
|---|---|
| stockage : KVP du serveur | validé : les 40 fiches ajoutées ont survécu à deux redémarrages du conteneur du serveur de dev (le KVP est dans un dossier monté depuis l'hôte) |
| 1 : F1 → « Accès » → « Liste blanche » : interrupteur coupé, 55 fiches de test, pages de 50 et de 5, badge « En ligne » | validé |
| 2 : ajout au clavier virtuel (format faux refusé par la page, doublon refusé par le serveur, puis accepté), notification, retrait confirmé, interrupteur sur une liste vide | validé : la page refuse le format, le serveur le doublon (« Already in the whitelist. »), la liste vide refuse l'activation en jeu (la console, elle, l'accepte, J5-D17) |
| 3 : `whitelist on`, reconnexion refusée, ajout par la console, reconnexion admise ; droit `omk_access.bypass` | validé : le texte de refus donne l'identifiant et la phrase libre (`omk_access_contact`) ; **la source temporaire de `playerConnecting` passe les ACE** (le bypass fait entrer), ce que le plan tenait pour un risque |
| 4 (20, côté consommateur) : `restart omk_ui` liste ouverte | validé : liste fermée, entrée « Accès » revenue au F1, liste rouverte, liste blanche toujours active (ressource sans `dependency 'omk_ui'`, 4.5) |
| E4 : `restart omk_ui` à la main | les exemples, qui déclarent la dépendance, ne repartent pas (attendu, 4.5) ; la relance est dans le job de déploiement du dépôt privé du kit, qui lit le journal et lance `ensure` pour les ressources arrêtées |
| 5 (23) : lisibilité en 1280×720, 1920×1080, 2560×1440 | 1080 et 1440 validés ; 720 : **écart E1**, la roue recouvrait la légende (corrigé, ci-dessous) ; revérifié à la séance 2, validé |
| 6 (24) : `resmon` au repos, panneau, roue | repos 0,03 ms, **écart E2** (cible 0,01) ; panneau 0,06 et roue 0,06 ms ; aucun à-coup du thread serveur. Corrigé : 0,02 ms à la séance 2, cible revue à 0,02 (8.8, point 24) |
| minuteurs d'expiration (page gelée), `intent <id> down 2` sur la liste | validés : minuteur du client à la page gelée ; l'intention descend la sélection de deux lignes (m1 : le texte du minuteur dit « pas encore prête » même page gelée, petit défaut de texte) |
| invite relâchée tôt (point 19) | validé : annulée au clavier et à la manette, complétée au maintien complet |
| écart A (5.1) | validé, 3 essais sur 3 |
| éclair de l'appui long (point 4) | non revu sur 5 appuis longs à pied, la vue reste la même (5.1) |
| compteurs d'origine après `restart omk_ui` (3.8) | relevé : un seul couple `(nui://game, parent)`, 7 acceptés, 0 refusé |
| 9 : second client, mêmes identifiants que le premier (même compte) | validé : `trace on all` couvre son arrivée (« Journal activé à l'arrivée du client », 7.2) ; après retrait de sa fiche, refus réel, ajout en jeu depuis « Tentatives refusées » (formulaire prérempli), reconnexion admise |
| 10 : file d'attente (1 place) | validé : le second client attend plus de 2 min, texte mis à jour toutes les 5 s (position « 1er sur 1 », priorité, temps d'attente) ; vue d'administration en lecture seule ; niveau `vip` donné par le cycle de sa fiche, vu au message suivant ; le premier client sort, le second entre en 5 s au plus ; le premier revient dans les 3 min et repasse en tête (`returning`, J5-D20) |
| D23 (J5-D23) : le joueur en attente annule | validé : retiré de la file au tick suivant ; `GetPlayerEndpoint` sur la source temporaire suffit |
| t10a M6 : retour après une annulation | non reproduit : pas de second retour en tête |
| 10 : « Retirer la fiche » en jeu | validé : une seule requête `removeRecord` |
| 10 : `restart omk_access` avec un joueur en attente (J5-D22) | **écart E3** : le joueur est renvoyé, mais FiveM affiche « Connexion échouée » au lieu du texte envoyé |
| 16 : voix | **non jugée** : le second client a les mêmes identifiants et le même micro ; reportée à une session à plusieurs joueurs, au jalon 6 |

**Corrigés entre les séances (30/11).**
- E1 : en 720p, la roue recouvrait la légende. Décision du mainteneur : « roue réduite » (6.5, 8.5). Un premier correctif par `zoom` CSS fut refusé à la relecture (la visée décalait dans le CEF 103) ; la réduction passe par les tailles de la roue. Revérifié en jeu : roue sous la légende, visée juste.
- E2 : au repos, une seule native par image au lieu de trois ; `resmon` à 0,02 ms.
- Outillage : le pty de 0 colonne par 0 ligne que prend `docker attach` sans terminal figeait la console de FXServer après quelques commandes (deux redémarrages du conteneur) ; les scripts de déploiement posent `stty cols 200 rows 50` avant l'attache.

**Écarts documentés, non corrigés.**
- E3 (J5-D22) : au `restart omk_access`, FiveM affiche au joueur en attente un échec générique (« Connexion échouée ») au lieu du texte que la ressource envoie. Décision du mainteneur : report documenté, aucun code ; le texte reste envoyé, et le README d'`omk_access` le dit.
- À chaque refus d'`omk_access`, d'autres ressources du serveur de dev (sa propre liste blanche, le cadre de jeu ESX) lisent le joueur après son refus et écrivent une erreur : hors OMK.
- L'erreur « message origin » de la page arrive à chaque connexion du client (3.8) : reportée au jalon 6.

#### Résultats de la session du 03/12 (jalon 6)

Quatrième session en jeu : préversion 2 sur le serveur de dev (`omk_ui` 0.5.0, `omk_access` 0.2.0, `omk-examples` 0.1.2), un seul joueur, un second client lancé sur le même PC pour la file (4b, 5) ; la console du serveur est lue en lecture seule, et toute commande de console, tout redémarrage et toute écriture en base attendent l'accord du mainteneur. Les identifiants de joueur et les noms propres au serveur ne sont écrits nulle part ; seuls les noms standards d'ESX (`admin`, `user`, table `users`) apparaissent. **Tout est validé, sauf le repli `CancelEvent` (non vérifiable) et la voix (non jugée, un seul joueur)** ; deux écarts sont apparus au pont ESX (D1, D2) et ont été corrigés en cours de séance.

| Point | Résultat |
|---|---|
| 1 : connexion, déconnexion, reconnexion ; F8 | validé : aucune « Erreur de la page » ; une ligne sous `messageOrigin` (`origin=nui://game, source=parent, lost=0`), F8 propre (3.8) |
| 2a : manette, panneau ouvert, stick gauche et stick droit | validé : le personnage marche, la caméra tourne, la légende dit « Marcher » (stable à la manette seule : la légende suit le dernier appareil touché, attendu) |
| 2b : croix dans le panneau | validé : le panneau navigue, légende « croix » |
| 2c : A, B, X, Y, LB, RB, LT, RT, L3, R3, View, Start, un par un | validé : effet dans le panneau seulement, aucun en jeu (X efface, Y espace, LB et RB changent d'onglet, View ouvre la roue, Start valide, A confirme, B retourne ; LT, RT, L3 et R3 sans intention) |
| 2d : LB (contrôle 38) devant un marqueur d'interaction d'ESX (magasin de vêtements) | validé : aucune interaction avec le panneau ouvert (sans panneau, LB ouvre le menu du marqueur, attendu) ; la croix droite n'a pas été essayée devant un marqueur |
| 2e : clavier, panneau ouvert | validé : le personnage reste immobile, comme au jalon 5 |
| 2f : passager d'un véhicule ; saisie de texte ouverte | validé : pas de marche, pas de « Marcher » ; en saisie, la marche revient à la fermeture |
| 2g : `setr omk_ui_walk off`, puis `on` | validé : immobile sans « Marcher », puis la marche revient |
| 2h : `setr omk_ui_ptt reenabled`, voix en marchant ; `resmon` client | `resmon` 0,16 ms en marchant, panneau ouvert ; la voix passe, **non jugée** (un seul joueur : personne ne l'entend) |
| 2i : parachute équipé, au sol, panneau ouvert | validé : la marche fonctionne |
| 3a : `omk_access_storage mysql` avant la copie, redémarrage | validé : connexions refusées (« Storage unavailable »), ligne qui donne la procédure de copie (C1) |
| 3b : retour en `kvp`, `omk_access storage copy`, `mysql`, redémarrage | validé : tables créées, fiche copiée (« Copy done: 1 records and the settings »), relue depuis la base |
| 3c : ajout d'une fiche en jeu, `restart omk_access`, liste | validé (après D1) : 2 fiches relues depuis la base, 0 écriture en attente |
| 4a : `omk_access_framework esx`, groupe ESX `admin`, sans ACE `omk_access.admin` | **écart D1**, puis validé après correctif : l'entrée « Accès » manquait (statut demandé une seule fois, avant la création du joueur par ESX) ; après correctif, elle apparaît sans reconnexion, disparaît à `setgroup user` et revient à `admin` |
| 4b : niveau par groupe, file forcée (une place), second client | validé : la carte montre le niveau du groupe, lu en SQL (forme d'identifiant `char`) |
| 5a : carte en attente | validé : forme B, version `1.0`, `▰ ▱` lisibles |
| 5b : phrase libre avec `_`, `*`, `[x](https://…)` et `<https://…>` ; bouton | validé : texte brut sans barre oblique inverse, Markdown non interprété, aucune autoliaison sur `<…>`, le bouton ouvre le lien |
| 5c : `omk_access_queue_card off` | validé : texte du jalon 5 |
| 6 : `CancelEvent` après un `defer` raté | **non vérifiable en jeu**, dit seulement (3.8) ; la barrière est couverte par les tests |
| 7 : remise en état | convars, droits et traces remis comme avant ; les deux tables MySQL sont laissées dans la base de dev, au choix du mainteneur |

**Écarts de la séance, corrigés (03/12).**
- D1 : un administrateur par groupe ESX n'avait pas l'entrée « Accès », parce que le client demandait son statut une seule fois, avant la création du joueur par ESX. Correctif : le serveur fait redemander le statut après la composition et sur `esx:playerLoaded` et `esx:setGroup` (3.8). Revérifié en jeu.
- D2 : après `restart omk_access`, la composition devenue asynchrone (stockage MySQL) n'écoutait pas encore quand le client demandait son statut : « Accès » absent jusqu'à la reconnexion. Même correctif ; revérifié en jeu (l'entrée revient seule). La ligne `admin status unavailable: timeout` reste en F8 après un redémarrage, attendue.

**Écarts documentés, non corrigés.**
- Repli `CancelEvent` : non provocable en jeu (3.8).
- Après une rétrogradation d'un groupe, un écran « Accès » déjà ouvert reste affiché ; le serveur en refuse les actions.
- `resmon` client de la marche à 0,16 ms, cible du panneau ouvert à 0,15 ms (6.8) : non tranché.
- Voix à plusieurs : non jugée, reportée après le jalon 6.

---

## 9. Décisions prises dans la spec

Chaque ligne se contestait seule ; aucune ne l'a été le 25/11. « ex-Q » renvoie au numéro de la question dans la version 1 de cette spec. Les numéros D1, D4, D10, D11, D13, D14, D20, D28 et D36 manquent : ce sont des choix de produit, de visuel ou de convention qui revenaient au mainteneur : ils sont devenus des questions, tranchées le 25/11 (section 10) (D1 → Q7, D4 → Q8, D10 → Q9, D11 → Q10, D13 → Q11, D14 → Q12, D20 → Q13, D28 → Q5, D36 → Q2). La partie `node_version` de D27 est aussi passée en Q13.

### 9.1 Anciennes questions tranchées

- **D2 (ex-Q5) Vocabulaire d'intentions.** Tranché : les 9 intentions décidées plus `erase`, `space` et `submit`, et un seul vecteur sans rôle, parce que la page ne reçoit la manette que par le client et que le clavier virtuel de la piste 1 a besoin de ces trois boutons.
- **D3 (ex-Q6) Qui fait foi.** Tranché : le client fait foi pour la propriété, la page pour la navigation, avec un message `Event` unique pour la pile et les réponses et une réconciliation par `commandSeq` (3.7), parce que les contrôles de propriété doivent être synchrones à l'export et que deux messages séparés laissaient une course entre la pile et la réponse.
- **D5 (ex-Q8) Stratégie de focus.** Tranché le 25/11, révisé le 26/11 (décision 1-A, après S1, S2 et S6) : `keepInput` à `false` dans toutes les modalités, sans parade, `+`/`-` ignorés hors `Idle`, une seule source de `radial` par mode et par modalité ; aucune valeur d'avant mémorisée, `keepInput` jamais touché pendant la pause, parce que la manette atteint le script sans `keepInput` (S2), qu'avec `keepInput` au clavier les commandes liées de toutes les ressources se déclenchent (S1), et que le réglage est propre à chaque ressource (S6). Choix du 25/11, remplacé : `true` en modalité manette, parade de la première touche, valeur d'avant rendue si personne ne l'avait changée. L'effet sur la voix reste ouvert : l'essai de 249 est partiel (5.2).
- **D6 (ex-Q9) Champ multiligne.** Tranché : pas de multiligne en v1, parce que « Zone de texte » n'est pas dans les 10 composants décidés et que la whitelist n'en a pas besoin.
- **D7 (ex-Q10) Saisie des nombres.** Tranché : ni pavé numérique ni `NumberRange` en v1 ; un identifiant fait de chiffres passe par le format `Digits`, parce que « Nombre et pavé » n'est pas dans les 10 composants décidés.
- **D8 (ex-Q11) Champs inconnus.** Tranché : ignorés et signalés une fois par ressource et par chemin, sans mode strict, mais une fonction est toujours refusée, parce qu'une ressource écrite pour une version mineure plus récente doit marcher, et qu'un mode strict sans demande réelle est du code en trop.
- **D9 (ex-Q12) « Tout fermer » avec un formulaire modifié.** Tranché : fermeture immédiate, sans confirmation ni brouillon, parce que c'est l'issue de secours et qu'elle doit marcher à chaque fois.
- **D12 (ex-Q15) Position de l'invite.** Tranché : fixe, en bas, côté opposé à la colonne, parce que l'invite ancrée est hors v1 et demanderait un message par frame.
- **D15 (ex-Q17) Icônes.** Tranché : les 12 icônes de Lucide utilisées par le kit et la whitelist, copiées en chemins SVG dans `IconName`, mention ISC dans `THIRD_PARTY.md`, parce que la licence est compatible MIT et que 40 icônes inutilisées pèsent pour rien.
- **D16 (ex-Q18) Traductions.** Tranché : traducteur maison avec clés typées depuis `fr.json`, parce qu'il tient en quelques dizaines de lignes contre environ 40 Ko pour `vue-i18n`.
- **D17 (ex-Q19) Clavier virtuel en anglais.** Tranché : QWERTY avec la même couche d'accents, parce qu'un joueur anglophone attend QWERTY.
- **D18 (ex-Q20) Choix de la langue.** Tranché : par le serveur seulement (convar répliquée), parce que c'est hors v1 depuis le départ et qu'un serveur RP joue dans une langue.
- **D19 (ex-Q21) Publication npm.** Tranché : aucune publication en v1, parce que 1.3 la mettait déjà hors v1. La raison « la whitelist est dans le même dépôt » est tombée le 26/11 (un dépôt par paquet et par ressource, 2.1) ; D19 tient pour une autre : une ressource consommatrice (la whitelist, les exemples du jalon 4) prend `@openmemorykit/ui` par une dépendance git étiquetée (`github:openmemorykit/omk-ui-sdk#v0.3.x`), sans espace de travail ni publication npm (2.2).
- **D21 (ex-Q23) Environnement DOM des tests.** Tranché : happy-dom, parce que ni happy-dom ni jsdom ne testent la mise en page ou le focus natif, et que happy-dom est plus rapide.
- **D22 (ex-Q24) Erreurs de la page journal coupé.** Tranché : gardées dans l'anneau et en F8, envoyées à l'activation du journal, parce que la convention d'autonomie de débogage veut zéro trafic quand le journal est coupé.
- **D23 (ex-Q25) Durée des notifications.** Tranché : 5 s pour info et succès, 8 s pour avertissement et erreur, réglable de 2 à 15 s, parce qu'une erreur se lit plus lentement qu'une confirmation.

### 9.2 Décisions issues des relectures

- **D24 Une seule définition du contrat.** Tranché : schémas valibot, types inférés, interfaces de 4.2 retirées du code, parce que les mesures de 4.4 le permettent (2,6 Ko gzip avec l'esbuild figé, inférence vérifiée par `tsc`, 0,73 à 0,79 ms pour 1 000 lignes sous Node 22, aucune API après ES2020). Dépendance approuvée (Q1) ; mesuré dans le V8 du jeu : la première mesure de la sonde n'avait rien donné (S9, horloge figée) ; refaite dans la session complémentaire (décision 4-A du 26/11) avec `Date.now` : **0,248 ms** en moyenne par validation du panneau simplifié (p95 0,266 ms, 1 920 passes), sous le seuil de 2 ms ; pour le contrat complet, l'extrapolation donne environ 0,7 ms en jeu (marge d'environ 2,5). D24 tient ; le repli (maison sans inférence) n'est pas nécessaire.
- **D25 Canal des réponses.** Tranché : appel de l'export `omk_ui_reply` du propriétaire, avec contrôle de l'appelant ; l'export met en file et le gestionnaire tourne plus tard (`setImmediate` en JS, `CreateThread` en Lua), parce qu'un évènement est diffusé à toutes les ressources, et qu'un gestionnaire exécuté dans l'appel du kit empêche `confirm` en Lua et bloque la frame. Limite écrite : un export peut se détourner par `__cfx_export_…` (non observé, S12), une ressource hostile reste hors modèle (3.8).
- **D26 Formats fermés.** Tranché : `TextFormat` (`Digits`, `Hex`, `Slug`, `PlayerIdentifier`), `Hex` et `PlayerIdentifier` mis en minuscules, au lieu d'expressions fournies, parce qu'une expression fournie ouvre un déni de service par ReDoS et que la whitelist n'a besoin que d'un identifiant de joueur.
- **D27 `lib` par moteur.** Tranché : ES2022 + DOM pour la page, ES2020 pour le client, le serveur, le code pur et les paquets, parce que le V8 du client n'est pas CEF, que Node 16 comme Node 22 exécutent ES2020, et qu'esbuild ne remplace pas les API. Le choix du runtime serveur est en Q13.
- **D29 Taille des panneaux et débit.** Tranché : 256 Ko sérialisés, 1 000 éléments, 1 Mo de JSON par seconde et par ressource, avec le motif de pagination de 4.8, parce que le coût réel est la taille des messages vers CEF et que 200 éléments bloquaient la whitelist d'un serveur actif.
- **D30 Jalon 0.** Tranché : une ressource sonde de 14 questions avant le domaine, parce que cinq modules du domaine et le canal des réponses reposent sur des faits FiveM non établis.
- **D31 Validation dans le SDK.** Tranché : toujours, sans mode développement, parce que le coût mesuré est faible et qu'aucun mécanisme fiable ne dit au SDK qu'il est en développement.
- **D32 Mode `Waiting` et réservation.** Tranché : focus gardé 1 s au plus après une sélection radiale, curseur caché, interface réservée à la ressource choisie, parce que rendre puis reprendre le focus fait clignoter le curseur, et que sans réservation le `onClose` d'un panneau retiré pouvait reprendre l'écran avant la ressource choisie.
- **D33 Délai après fermeture.** Tranché : 2 s pendant lesquelles `openPanel` et `confirm` sont refusés après `back` à la racine ou `CloseAll`, levées dès que le joueur rouvre le radial, parce qu'une ressource ne doit pas rouvrir ce que le joueur vient de fermer, sans jamais bloquer une sélection du joueur.
- **D34 Garde au relâchement.** Tranché le 25/11, réécrit le 26/11 (décision 2-A, après S4) : Échap au clavier, que la page prend et que le jeu ne voit pas, garde le focus NUI jusqu'à la fin de l'appui vue par la page (`EscapeReleased`), `blur` ou un plafond de 2 s ; Start, B et View à la manette bloquent 199, 200, 322, 202 et 177, plus 0 si View a fermé, jusqu'au relâchement, vu par le jeu, de la touche qui a fermé, 2 s au plus, parce que le relâchement d'Échap ou de Start peut ouvrir le menu pause et celui de View changer la vue, et qu'une garde lue côté jeu s'arrête aussitôt pour Échap (S4). Choix du 25/11, remplacé : une seule garde de 300 ms au plus pour toutes les touches.
- **D35 Bouton `submit` du clavier virtuel.** Tranché : Start, avec repli sur RT si la sonde (S3) montre que Start ouvre encore la pause, parce que la maquette utilise Start et que le blocage de la pause n'est pas prouvé.
- **D37 Reprise de la page.** Tranché : chaque `Ready` accepté, 1 par seconde au plus, avec un jeton neuf (`Math.random`) et un `Boot` reconstruit depuis le registre, parce que « seul le premier `Ready` » rendait le kit muet après un rechargement de la page, et qu'un `Ready` forgé ne coûte alors qu'un `Boot`.

Total : **28 décisions** (16 anciennes questions et 12 décisions issues des relectures).

---

## 10. Décisions du mainteneur (25/11)

Tranchées le 25/11 sur la page de choix « Spec du kit NUI » : option A pour les 13 questions. Le contexte, les options écartées et leurs conséquences sont gardés dans la version de travail v3 (section 10), non publiée. Les renvois « → Qn » du texte pointent ici.

| Question | Option retenue | Commentaire du mainteneur et suite donnée |
|---|---|---|
| Q1. Dépendances à approuver | A : toute la liste approuvée (`vue`, `valibot`, `vite`, `@vitejs/plugin-vue`, `vue-tsc`, `typescript`, `esbuild`, `eslint`, `typescript-eslint`, `eslint-plugin-vue`, `eslint-plugin-compat`, `vitest`, `@vue/test-utils`, `happy-dom`, `@msgpack/msgpack`, `@fontsource/*` des polices retenues) | aucun |
| Q2. Contenu de `@openmemorykit/core` en v1 | A : critère du 2e usage à la lettre ; KVP, state bags, limiteur de débit et pont NUI restent dans le kit | aucun |
| Q3. Une ressource veut l'écran alors qu'une autre l'a | A : refus (`Occupied`), la ressource se rabat sur une notification | aucun |
| Q4. CI et déploiement | A : GitHub Actions sur le dépôt public, déploiement par un miroir GitLab, dans un plan à part | aucun |
| Q5. Échelle et plus petit texte | A : plus petit texte à 18 px, `theme.scale` de 0,9 à 1,1 | aucun |
| Q6. Voix au clavier pendant un panneau | A : limite acceptée en v1, écrite dans le README | aucun. Portée revue le 26/11 (décision 1-A, `keepInput` à `false` partout) : selon l'essai de 249 de la session complémentaire, **verdict partiel (écart ouvert : voix non jugée)**, la limite ne vise plus que les voix par commande liée, et la saisie texte garde la voix coupée, ou s'étend à la modalité manette (5.2). Jalon 3 (28/11) : voix non jugée à la session, faute de second joueur ; verdict reporté au jalon 5, limite gardée (convar `omk_ui_ptt`, 5.2) |
| Q7. Gestionnaire de paquets | A : espaces de travail npm, `package-lock.json` versionné (remplacés le 26/11 par un dépôt par paquet, 2.2) | aucun |
| Q8. Véhicule et déplacement panneau ouvert | A pour la v1 : refus au volant au-delà de 10 km/h, passagers libres | « On part sur D après les tests. » D = A plus la marche à pied panneau ouvert. C'est la suite prévue, après la sonde (jalon 0) et la v1 : rien n'est préparé en v1 (1.3, 1.4, 5.2) |
| Q9. Entrées du radial | A : 2 entrées par ressource, ordre trié par nom de ressource | aucun |
| Q10. Préférences du joueur | A : jeu de glyphes seul, par `/omk_glyphs`, gardé en KVP | « Éviter la transparence ou alors très léger, mais pas d'effet glass. » Règle visuelle générale, au-delà des préférences : panneaux opaques ou transparence très légère au plus, aucun effet verre (flou, reflets, dégradés vitreux). Reportée dans les tokens (6.5), l'atténuation de la colonne (6.3), les règles de performance (6.8), les tests (8.1), le garde-fou CSS (8.4) et les contrôles des captures (8.5) |
| Q11. Touche d'interaction à la manette | A : croix droite (`INPUT_CONTEXT`) | aucun |
| Q12. Polices livrées | A : Sofia Sans Semi Condensed (défaut) et Archivo Narrow | aucun |
| Q13. Runtime Node et artifact minimal | A : pas de `node_version`, minimum indicatif (l'artifact de la sonde et de 8.8), avertissement sans refus | aucun |

### Jalon 0 : décisions du 25/11

Tranchées sur la page de décision du jalon 0 (réponses lues le 26/11), sans commentaire général.

| Question | Option retenue | Effet |
|---|---|---|
| Serveur et artifact de la sonde | monter d'abord le serveur de dev au recommended du 25/11, 38435, puis sonder dessus | 2.8 : artifact minimal visé 38435, jusqu'au relevé de la sonde ; 8.7 ; la montée précède la sonde, qui ne redémarre pas le serveur |
| Manette PlayStation | aucune, manette Xbox seule | la phase qui rejouait les étapes manette à la PlayStation est sautée, et les résultats l'écrivent ; les indices de 5.3 et le cycle de caméra de 5.1 ne sont relevés qu'à la manette Xbox |
| Voix native | active | S13 relève la voix (`NetworkIsPlayerTalking`) et la touche 249 |
| `@eslint/js` 10.0.1 | approuvé, en dépendance de développement | ajouté à 2.7 ; il ne sert qu'au lint, rien ne change dans ce qui est livré |
| Seuil de S9 | 2 ms par passe pour `safeParse` sur un panneau de 1 000 lignes, en moyenne sur 200 passes | au-dessus, D24 est rouverte (repli de 4.4) |
| Vérification Lua de la sonde | `luac5.4 -p` dans l'image `node:22-alpine` de 2.9, après `apk add lua5.4` | aucune image de plus |
| Identité des commits du dépôt public | pseudo public et adresse noreply de GitHub, fixés dans la configuration locale du dépôt | aucun prénom ni adresse personnelle dans l'historique |

Les choix par défaut du plan du jalon 0 s'appliquent sans changement : installation par npm 11.21.3 lancé par `npx` dans l'image de 2.9, dépôt local sans remote, copie neutre de cette spec, nom `omk_probe`, Alt gauche à la place de pma-voice, vue capot sautable, commandes par la console du serveur, valibot gardé en 1.4.2.

Les quatre ajouts venus du plan du jalon 0 sont **acceptés** et restent dans cette spec : la forme de la sonde (8.7), S6 élargie à `IsNuiFocusKeepingInput()` et aux évènements `blur` et `focus` de la page, S9 élargie à `setImmediate` et `queueMicrotask` (le `defer` du SDK, 4.6), et le repli du validateur limité au cas d'un `safeParse` trop coûteux en jeu (4.4).


### Page de suite du jalon 0 (26/11)

| Question | Option retenue | Effet |
|---|---|---|
| Langue des demandes en jeu et des vérifications | tutoiement, à la place du vouvoiement d'une convention antérieure | conventions de lecture (début du document) ; consignes et messages de la sonde (8.7) |

### Fin du jalon 0 (26/11)

Tranchées sur la page « Fin du jalon 0 » : voie A pour les quatre points de 8.7. Les voies écartées sont gardées dans un document de travail, non publié.

| Question | Option retenue | Effet |
|---|---|---|
| 1. Politique de `keepInput` | A : `false` partout, parade retirée, essai de 249 avec `keepInput` à `false` dans une session complémentaire | 3.2, 3.7 (`TextEntry`, ajouté après relecture), 5.2, 5.6, 7.4, 7.5, 8.1, 8.8 (points 4, 15, 16), D5 ; Q6 et le point 16 de 8.8 selon l'essai : **verdict partiel**, écart ouvert (voix non jugée) |
| 2. Garde au relâchement | A : pour Échap, focus rendu à la fin de l'appui vue par la page, avec un plafond de secours et `blur` ; pour la manette (Start, B, View), garde jusqu'au relâchement, plafond relevé à 2 s | 3.2 (`release-guard`), 3.3, 3.7 (`EscapeReleased`), 5.2, 6.3, 8.1, 8.8 (points 8, 9), D34 |
| 3. Liaisons manette de View et de la croix droite | A : contrôle 0 lu dans un tick léger en `Idle`, contrôle 51 dans le tick de l'invite, liaisons `~!` retirées | 2.3, 2.8, 3.2, 5.1, 5.2, 5.3, 5.7, 5.8, 8.2, 8.8 (points 4, 19, 24) |
| 4. Coût de `safeParse` dans le V8 du jeu | A : banc corrigé (`Date.now`), S9 rejouée dans la session complémentaire | 4.4, D24 : **conclu**, 0,248 ms en moyenne (p95 0,266 ms) pour un seuil de 2 ms |

### Plan du jalon 1 : reports dans la spec (26/11)

Le plan du jalon 1 (document de travail, non publié), relu deux fois, a tranché des écarts que la spec reprend ici pour rester l'autorité. La version d'avant n'est pas publiée. Réponses du mainteneur : `@vitest/coverage-v8` 5.1.1 accepté (seuil de 95 % en CI) ; domaines purs au jalon 1 ; pseudo public permis dans l'auteur des commits et dans `LICENSE` seulement.

| Report | Décision du plan | Section |
|---|---|---|
| Périmètre : domaines purs des trois côtés au jalon 1, le jalon 3 ne fait plus que les adaptateurs et le câblage | P1 | 1.4 |
| Le domaine importe aussi `protocol` et `shared/*` du kit | P6 | 2.6 |
| Garde de forme itérative avant la taille ; normalisation réduite aux fonctions et à `null` ; conversion des tables Lua par `listOf` et `recordOf` | P10, P13, P31 | 4.4 |
| `value: ''` sur l'élément `Text` du formulaire d'ajout | P32 | 4.7 |
| `ClosedByOwner` pour un panneau remplacé par `openPanel` ; `Discarded` pour un panneau refusé par une pile pleine | P35 | 4.2 |
| `UiClient.removeRadialEntry`, `KitGateway.warn` et `SdkWarning` ; promesse rejetée → `Rejected` sans message, `confirm` refusé → `false` | P16 | 4.6 |
| 8 Ko pour `Snapshot`, pile de `PageError` tronquée à 1 Ko | P34 | 3.4, 7.1, 7.5 |
| Aller-retour JSON pour `ToPage`/`FromPage`, faux msgpack pour ce qui passe par les exports et `emitNet` | P17 | 8.1 |

### Plan du jalon 2 : reports (26/11)

Le plan de la page (jalon 2), relu, et le registre de son exécution ont tranché des écarts que la spec reprend ici pour rester l'autorité. La version d'avant est gardée dans `2026-11-25-kit-nui-design-avant-jalon2.md`. Réponses du mainteneur, 26/11 : un dépôt par paquet et par ressource ; deux contrôles visuels seulement (la planche de fin de vague A, puis les captures finales), sur une page de choix avec les maquettes à côté ; monogramme par défaut « O » (OMK) à la place de « N » ; fin de jalon en 0.2.0 (archive `omk_ui-0.2.0.zip`, étiquette `v0.2.0`, release GitHub) ; pas d'essai en jeu de la page seule, faute de `Boot` sans script client.

| Report | Décision | Section |
|---|---|---|
| Un dépôt par paquet et par ressource ; dépendances git étiquetées ; `docker run` au lieu de `docker compose` ; installation et build dans `node:22` | découpage du 26/11 | 1.4, 2.1, 2.2, 2.3, 2.9, 8.7 |
| `web/` non versionné, livré par l'archive avec `LICENSE` et `THIRD_PARTY.md` ; polices copiées par `tools/fonts.mjs` ; build d'aperçu séparé ; écrivain zip sans dépendance ; licences OFL dans `web/fonts/` ; réglages `define` et `moduleSideEffects` ; `sideEffects: false` aux paquets au jalon 3 | plan de la page | 2.4, 2.5, 6.8 |
| `tsconfig.page.json`, `tsconfig.test.page.json`, `src/env.d.ts` ; `page/application`, `page/i18n`, `preview/scenarios` et `preview/runtime` dans le programme pur ; `tsconfig.test.json` exclut les tests de `.vue` | plan de la page | 2.6 |
| Règles de code étendues aux `.vue` ; `vue-eslint-parser` en dépendance de développement ; `preview/runtime` autorisé à importer les ports de `page/application` | plan de la page, ruling du 26/11 | 2.6, 2.7 |
| Vues dans `page/application/views`, `use-ui.ts` dans `components`, ports `FrameRequester`, `TextFocus` et `Viewport` ; commandes `TextInputFocused`, `ClickKey`, `StepItem` ; `WindowFocused` émet `TextEntry(true)` puis `FocusTextInput` ; enveloppe `sessionToken` et nom des callbacks ; composition sans repli d'aperçu en production ; source Gamepad de l'aperçu dans `preview/input/` ; nouvel essai borné du focus du champ texte | plan de la page | 3.3, 3.7 |
| L'hôte de la page ne vérifie pas l'origine des messages | décision prise seule (coût : injection depuis une fenêtre de la même page) | 3.8 |
| Un `updatePanel` du panneau qui porte « Page suivante » en attente efface l'attente | ruling du 26/11 (défaut du domaine contre 4.8) | 4.8 |
| Radial : le clic dans le trou central ou hors de l'anneau ne confirme rien, borne fixe de 424 unités, le composant émet `confirm` | rulings du 26/11 (relecture de la vague D) | 5.4 |
| `ConfirmLayer` rendu hors de la colonne seulement quand elle est seule, dans le calque de la colonne sinon ; refus nu du formulaire traduit par `ui.form.rejected` ; clés fixées par la page ; repli de langue sur `en` | rulings du 26/11 | 6.4, 6.6 |
| Valeur finale de `PANEL_BACKGROUND` (`#0C0B13`) ; monogramme par défaut « O » ; racine à 16 px × l'échelle | décisions du 26/11 | 6.5 |
| Budgets de taille vérifiés par `check`, aucun `data-omk-preview` ni `~standard` dans le build livré | plan de la page | 6.8 |
| Seuil de couverture étendu à `protocol`, `shared`, `page/i18n` et `preview/runtime` ; deux projets Vitest | plan de la page | 8.1, 8.3 |
| Captures par `docker run`, hors CI, serveur statique dans le conteneur Playwright, attente de `captureReady`, variante `glyphs=playStation` ; aperçu par `docker run`, contrat d'URL, mode `capture=1`, client factice fondé sur le vrai registre | plan de la page | 2.9, 8.5, 8.6 |
| Pas d'essai en jeu de la page seule au jalon 2 ; premier passage au jalon 3 | réponse du mainteneur, 26/11 | 1.4 |
| `PANEL_BACKGROUND` vaut `#0C0B13` (valeur du code), non `#14141A` | relecture de la vague E (I4) | 6.5 |
| `accentDim` : 25 % d'accent, 75 % de fond (`round(accent + (fond - accent) × 0,75)`), non 50 % | relecture de la vague E (Minor, tâche 24) | 6.5 |
| La page renvoie `ready` jusqu'à 5 fois, toutes les 2 s, si le `POST` est rejeté ou si le statut n'est pas OK ; le client doit enregistrer ses callbacks dans les 10 s | relecture de la vague E (Minor, tâche 24) | 3.3 |
| Plafond de JS brut à 170 Ko minifié (gzip inchangé à 60 Ko) : le gzip mesure le chargement, la marge de 66 octets bloquait la passe visuelle | relecture de la vague E | 6.8 |
| `ToastStack` : sortie non animée (`TransitionGroup` retiré pour le budget de JS), entrée toujours animée | tâche 25 de la page, relecture finale (M3) | 6.4 |
| Anneau annulé de `HoldPrompt` : il se vide d'un coup, recul animé renvoyé au jalon 3 (fait, voir « Plan du jalon 3 : reports ») | tâche 25 de la page, relecture finale (M3) | 5.8, 6.4 |
| Colonne rétractée à la taille du calque (clavier, confirmation) au lieu d'une hauteur fixe ; `contain: layout` seul sur la pile de notifications | choix du mainteneur au contrôle visuel 2 | 6.8 |
| `ConfirmLayer` rendue dans le calque de la colonne quand un panneau existe, hors colonne seulement quand elle est seule | tâche 25 de la page, relecture finale (M3) | 6.4 |
| Clavier virtuel : Majuscule, Effacer et changement de couche en icônes (Lucide) | choix du mainteneur au contrôle visuel 2 | 6.4 |
| Logo chargé depuis `../branding/<fichier>` (nom de fichier nu, dossier livré `branding/`, exposé par `fxmanifest.lua`) | relecture finale | 6.5 |
| Radial ouvert pendant une confirmation seule : seul le radial est dessiné, la confirmation revient à sa fermeture sans réponse, `ConfirmAnswered(false)` seulement à sa destruction | relecture finale | 6.4 |

Décisions prises seul pendant le plan, avec leur coût si elles sont fausses :

| Décision | Coût si elle est fausse |
|---|---|
| Captures hors CI : Playwright monté depuis un dossier local, image de 3,7 Go ; le contrôleur les lance à chaque vague à partir de la vague E | une régression visuelle passe la CI entre deux passages ; ajouter `playwright-core` en dépendance de développement et un job, environ une tâche |
| `omk_ui/web/` non versionné, livré par l'archive | un serveur qui clone le dépôt doit lancer le build (le README le dit) ; revenir en arrière demande de commiter `web/` à chaque version |
| Code d'aperçu exclu du build livré (`__OMK_PREVIEW__`, `.preview-dist`) | aucun repli d'aperçu dans FiveM, ce qui n'est jamais utile |
| Client factice fondé sur le vrai `owner-registry` | couplage : si l'API du registre change au jalon 3, l'aperçu suit |
| `WindowFocused` émet `TextEntry(true)` lui-même, trois commandes de plus | si CEF ne rend pas le focus à l'`<input>`, seul `FocusTextInput` manque au retour (point 16 de 8.8) |
| Enveloppe `sessionToken` dans `boot`, callbacks nommés par le type du `FromPage` | le client du jalon 3 doit suivre ce contrat ; sinon, deux fonctions à changer dans `fivem-host.ts` |
| Icônes : chemins copiés de `lucide-static`, sans paquet | recopier à la main si les icônes changent |
| Écrivain zip maison (deflate et crc32 de Node 22) | une archive mal formée ; c'est pourquoi le test la relit avec `unzip` |
| Coque de l'aperçu en anglais, non traduite | aucun pour le joueur : c'est un outil de développement |

Coût du clic hors anneau (5.4) : si la bande de 318 à 424 gêne aux captures, la borne se règle ; elle ne touche ni le domaine ni le contrat.

### Plan du jalon 3 : reports (28/11)

Le plan du jalon 3 (document de travail), relu, le registre de son exécution et la première session en jeu (28/11) ont tranché des écarts que la spec reprend ici pour rester l'autorité. Réponses du mainteneur, 27/11 : déploiement sur le serveur de dev par la CI d'un dépôt privé dédié ; session en jeu large, avec les démos de 7.3 et sans ressource consommatrice (les points qui en demandent une restent au jalon 5) ; voix essayée avec `omk_ui` lui-même par une convar de développement ; créneau de session choisi par le mainteneur.

| Report | Décision | Section |
|---|---|---|
| `dist/` non versionné, livré par l'archive ; l'archive exige `dist/`, `config.lua` et les deux `config_export.lua` ; `lib/client.lua` absent du manifeste jusqu'au jalon 4 | plan, tâche 1 | 2.4, 2.5 |
| Script serveur construit en `iife`, non en `cjs` (collision de noms minifiés avec les natives JS de FiveM) | session du 28/11 | 2.5, 8.8 |
| Version par `define` (`__OMK_VERSION__`), tout avertissement d'esbuild fait échouer le build, aucun plafond de taille avant le jalon 5, `export-build` | plan, tâche 1 | 2.5 |
| Huit programmes TS (`client`, `server`, `test.client`, `test.server` en plus), `application` dans le programme pur, `Date.now`, `performance.now`, `structuredClone` et `queueMicrotask` refusés par ESLint | plan, tâche 1 | 2.6 |
| Ports réels du client et du serveur ; `LoopPort` en deux instances, `ConvarSource`, `LocalEvents` ; `ClientSession` derrière un `SessionStore` | plan, tâche 4 | 3.2, 3.4 |
| `TracePort` remplacé par `ConsolePort`, `ServerChannel` et l'état `trace` de la session | plan, tâche 4 | 3.2 |
| Évènement réseau `omk_ui:command` (`snapshot`, `demo`, `intent`, `close`, `ask`) et sa table | plan (D9) | 3.4, 7.3 |
| `ToPage.CloseAll` ; il ferme aussi le radial et retire les entrées de démo | plan (D11), relecture de la vague B | 3.7, 7.3 |
| `Boot` d'une page déjà prête à `commandSeq + 1` | relecture de la vague B | 3.7 |
| Garde du `notify` local dans le transport client de core ; l'export `notify` journalise l'appelant sans le refuser | plan, tâche 2 | 3.8, 4.5 |
| Origine des messages de la page : journalisée sans filtre | plan (D6) | 3.8 |
| `ReportKind.ConfirmAsked` et `ReportKind.DemoReply` ; cas sans `ReportKind` (console F8 seulement) ; `ConfigApplied` non émis | plan (D5, D3), relectures des vagues B et D | 7.5 |
| Sous-commande `ask` ; borne de `intent [n]` de 1 à 50 ; démos rejouées par des propriétaires virtuels `omk_ui_demo_*` | plan (D3, D5, D10) | 7.3 |
| Compte rendu client à l'activation non émis ; `trace.onStart` sans effet sur les clients ; un joueur qui arrive après `trace on all` n'est pas couvert | relectures des vagues B et D | 7.2 |
| La commande `+` est la source clavier ; la contradiction de 5.1 sur la manette est levée par l'option a | ruling de la vague B | 5.1 |
| Touche par défaut du radial non réglable par la config | ruling de la vague D | 5.1, 5.7 |
| Recul animé de l'anneau de `HoldPrompt`, mesuré par la page | tâche 5 | 5.8, 6.4 |
| Convar `omk_ui_ptt` (`blocked` par défaut) ; voix non jugée à la session, verdict au jalon 5, limite de Q6 gardée | réponse du mainteneur (Q3), session du 28/11 | 5.2, Q6, 8.7, 8.8 |
| Résultats de la session du 28/11 : 22 points validés, aucune erreur d'`omk_ui` en console | session du 28/11 | 8.8 |
| Statut du jalon 3 | fin de la vague E | 1.4 |

Décisions prises seul pendant le plan, avec leur coût si elles sont fausses (aucune n'a été contestée) :

| Décision | Coût si elle est fausse |
|---|---|
| `ClientSession` : un seul état immuable partagé par les cas d'usage, derrière un `SessionStore` | un état central grossit ; le découper plus tard touche tous les cas d'usage |
| Les démos de 7.3 sont rejouées par le vrai client avec des propriétaires virtuels `omk_ui_demo_*`, réponses détournées vers le journal | les points 20 et 21 de 8.8 (consommateur) restent au jalon 5 et le point 6 n'est que partiel ; un nom réservé de plus |
| Sous-commande `ask` et `ReportKind.ConfirmAsked`, pour les questions témoins d'une session | une commande de développement et un genre de compte rendu de plus dans la ressource livrée |
| Origine des messages de la page journalisée, non filtrée | une fenêtre de la même page pourrait injecter des commandes (hors modèle de 3.8) |
| Pas de plafond de taille pour `dist/client.js` et `dist/server.js` avant le jalon 5 | un script client lourd passe sans alarme jusqu'au jalon 5 |
| Un quatrième évènement réseau, `omk_ui:command` | un nom d'évènement de plus que la spec de départ |
| `intent [n]` borné de 1 à 50 | une rafale de plus de 50 intentions demande plusieurs commandes |
| `omk_ui close` par `ToPage.CloseAll` plutôt que par un maintien de `back` simulé | un message de protocole de plus |

Reportés au jalon 5 : lisibilité en trois résolutions (8.8, point 23), `resmon` et plafond de taille des scripts (point 24), minuteurs d'expiration et `intent <id>` sur un panneau, `trace.onStart` et `trace on all` avec un second joueur, points 20 et 21 côté consommateur, voix (point 16, 5.2), écarts A (5.1) et B (notifications de 5 s), éclair à l'appui long de Back.

### Plan du jalon 4 : reports (29/11)

Le plan du jalon 4 (document de travail), relu, le registre de son exécution et la session en jeu du 29/11 ont tranché des écarts que la spec reprend ici pour rester l'autorité. Réponses du mainteneur, 28/11 : Q1 à Q4, option A partout, sans commentaire, et aucune des décisions J4-D1 à J4-D14 contestée (les décisions du plan sont notées J4-Dn pour ne pas se confondre avec D1 à D37 de la section 9). Q1 : l'adaptateur TS dans `omk-ui-sdk`, le SDK Lua dans `omk_ui`, un dépôt `omk-examples` pour le guide et les deux exemples ; Q2 : session en jeu courte avec les exemples ; Q3 : tests Lua par busted dans Docker, hors `check` ; Q4 : tous les restes du jalon 3 classés « jalon 4 » soldés.

| Report | Décision | Section |
|---|---|---|
| Statut du point 4 du jalon 4 (SDK TS et Lua, guide, deux exemples), restes du jalon 3 soldés | fin de la vague E | 1.4 |
| Dépendance par étiquette git `github:openmemorykit/omk-ui-sdk#v0.3.x`, plus d'« espace de travail » | plan (J4-D11) | 1.3, 2.2, D19 |
| Dépôt public `omk-examples` (guide et deux ressources), exception à la règle « un dépôt par ressource » : exemples à lire et à copier, pas à installer en production | réponse du mainteneur (Q1-A) | 2.1 |
| Manifeste d'`omk_ui` avec `lib/client.lua` en dernière ligne de `files` ; `release` l'exige (`REQUIRED`) et le livre (`DELIVERED`) | plan, tâche 6 | 2.4, 2.5 |
| Archive avec `lib/` ; `DELIVERED` recoupé avec chaque directive du manifeste qui nomme un fichier ; `export-build` refuse un lien symbolique, compare des `realpath`, écrit puis renomme | plan, tâche 4 | 2.5 |
| Build d'une ressource TS consommatrice (`iife`, client `neutral`, serveur `node`, avertissements fatals) | plan, tâche 7 | 2.5 |
| Programmes TS d'`omk-ui-sdk` : `tsconfig.pure.json`, `tsconfig.sdk.json`, `tsconfig.test.sdk.json` | plan, tâche 1 | 2.6 |
| `TextEncoder` et `TextDecoder` absents du JS client ; `utf8ByteLength` par points de code ; actions valibot par octets interdites ; garde de build et ESLint | session du 29/11 (E2) | 2.6, 2.5, 8.7 |
| `onResourceStop` cru seulement si `GetInvokingResource()` est vide (kit et SDK), à la place de `GetResourceState` ; un faux arrêt est ignoré | session du 29/11 (E1), relecture du correctif | 3.8, 4.5, 4.6, 5.2, 8.8 |
| `omk_ui:ready` émis au premier `Boot` seulement ; dans les SDK, l'arrêt réel seul ferme tout, `ready` ne fait que réenregistrer les entrées radiales | plan (J4-D13) | 4.5, 4.6 |
| Une ressource qui déclare `dependency 'omk_ui'` est arrêtée avant le kit et non relancée ; seule une ressource sans la dépendance voit `onClose(kitStopped)` puis retrouve ses entrées à `ready` | session du 29/11 (E3) | 4.5, 8.8 |
| Constantes du lien avec le kit : `KIT_RESOURCE`, `REPLY_EXPORT`, `KIT_READY_EVENT` (`contract/kit-link.ts`) | plan, tâche 1 | 4.5 |
| Adaptateur FiveM réel (`createFivemGateway`), `createUiClient` mémorisé sur `globalThis`, `version()` dans `UiClient`, avertissements neutralisés, appels forgés limités à une ligne par minute | plan (J4-D3, J4-D14), tâche 1 | 4.6 |
| SDK Lua en un seul fichier : un `CreateThread` par réponse, contrôle des réponses sans validation des appels, `onSubmit` synchrone | plan (J4-D2, J4-D10, J4-D12), tâche 6 | 4.6 |
| Scénarios partagés (JSON) rejoués par les tests TS et Lua, et `vocabularies.json` | plan (J4-D4), tâche 2 | 4.6 |
| `onComplete` d'une invite tourne à chaque fin de maintien tant que l'invite est affichée (`omk-ui-sdk` 0.3.1) | relecture de la vague C, vague E | 4.6, 5.8 |
| Renvoi au guide « créer un menu de zéro » et aux deux exemples | plan, tâches 7, 9 et 10 | 4.7 |
| Tests du SDK Lua : busted dans Docker (`tools/test-lua.sh`), hors `npm run check`, job CI à part | réponse du mainteneur (Q3-A) | 8.2 |
| Points 20 et 21 de 8.8 côté consommateur : 21 passé, 20 passé avec une ressource sans la dépendance ; résultats de la session du 29/11 | session du 29/11 | 8.8, 1.4 |

Décisions prises seul pendant le plan, avec leur coût si elles sont fausses (aucune n'a été contestée) :

| Décision | Coût si elle est fausse |
|---|---|
| J4-D1 : `omk-core` n'est pas touché ; ses deux restes (baril de `core/shared`, `onRejected` silencieux par défaut) vont au jalon 5 | deux petits défauts restent un jalon de plus |
| J4-D2 : le SDK Lua ne valide pas les appels (le kit valide à l'export) ; il contrôle seulement les réponses et le `FormResult` | l'erreur d'appel arrive un appel plus tard qu'en TS, avec le même message |
| J4-D3 : `createUiClient()` rend le même client à un second appel de la même ressource ; un seul SDK par ressource | un second client indépendant n'est pas possible |
| J4-D4 : les deux SDK partagent des scénarios JSON rangés dans `omk-ui-sdk` | un format de fixture de plus à tenir |
| J4-D5 : les exemples sont à plat, sans couches domaine et application | un lecteur pourrait copier une structure plate pour une grosse ressource ; le guide le dit |
| J4-D6 : guide en anglais et en français ; textes des exemples en anglais seulement | deux fichiers à tenir alignés |
| J4-D7 : `omk-ui-sdk` 0.3.0 publiée à mi-jalon, avant les exemples | un défaut de l'adaptateur demande une version de plus (0.3.1) |
| J4-D8 : avertissements des SDK en anglais, préfixe `[omk_ui sdk]` | un administrateur francophone lit de l'anglais en F8 |
| J4-D9 : les exemples arrivent sur le serveur de dev par un dépôt privé de déploiement distinct de celui d'`omk_ui` | un dépôt privé de plus |
| J4-D10 : SDK Lua en un seul fichier `lib/client.lua` | un fichier d'environ 400 lignes |
| J4-D11 : pas de publication npm, dépendance par étiquette git | le guide doit écrire la ligne d'installation |
| J4-D12 : en Lua, `onSubmit` rend directement le `FormResult` | une petite différence entre les deux SDK, écrite dans le guide |
| J4-D13 : `omk_ui:ready` au premier `Boot` seulement ; l'arrêt réel seul ferme tout dans les SDK | un petit changement du kit et de la spec |
| J4-D14 : `UiClient` gagne `version()` | une méthode de plus dans l'interface publique |

Reportés au jalon 5 : la whitelist (ressource consommatrice, données, identifiants, texte refusé à la connexion), voix (point 16, 5.2), lisibilité en trois résolutions (point 23), `resmon` et plafond de taille des scripts (point 24), minuteurs d'expiration, `trace.onStart` et `trace on all` avec un second joueur, écarts A (5.1) et B (notifications de 5 s), éclair à l'appui long de Back, filtre de l'origine des messages de la page (3.8), les deux restes de core (J4-D1), relance par la CI de déploiement des ressources arrêtées par la dépendance (E4, 8.8), Minor et Nit des relectures du jalon 4 (registre).

### Plan du jalon 5 : reports (01/12)

Le plan du jalon 5 (document de travail), relu (puis relu de nouveau après l'ajout de la file d'attente), le registre de son exécution et les deux séances en jeu des 29 et 30/11 ont tranché des écarts que la spec reprend ici pour rester l'autorité. Réponses du mainteneur, 29/11 : Q1 à Q5, option A (Q1 : fiches dans le KVP du serveur derrière un port `AccessRepository`, avec une base de données possible plus tard ; Q2 : licence par défaut, autres identifiants par convar ; Q3 : ressource autonome, droits par ACE ; Q4 : texte de refus traduit qui donne l'identifiant ; Q5 : tous les restes du jalon 4 soldés) ; Q6, option B (un second client lancé par le mainteneur sur le même PC, `-cl2`, à la place d'un second joueur) ; et, en commentaire général, une file d'attente avec priorités par joueur et un message mis à jour, ajoutée au jalon (Q7 à Q11, option A partout : même ressource, renommée `omk_access` ; dans ce jalon ; niveaux nommés par convar ; niveau d'abord puis ordre d'arrivée ; texte traduit mis à jour toutes les 5 s). Aucune des décisions J5-D1 à J5-D26 n'a été contestée (les décisions du plan sont notées J5-Dn pour ne pas se confondre avec D1 à D37 de la section 9).

| Report | Décision | Section |
|---|---|---|
| v1 du kit finie avec `omk_access` (liste blanche et file d'attente) ; point 20 de 8.8 passé avec elle (côté consommateur) | plan, session du 30/11 | 1.1 |
| Statut du point 5 du jalon 5 : « fait » ; voix reportée | plan, fin de jalon | 1.4 |
| Dépôt public `omk_access` (nom de la ressource) ; `omk_probe` archivable après 8.8 | réponse du mainteneur (Q7-A), J5-D1 | 2.1 |
| `core` 0.3.0 : KVP, `printable`, `rate-limit`, journal des rejets et baril de `core/shared` ; `onRejected` écrit par défaut côté client, une ligne par nom et par minute | J5-D3, J5-D15, J4-D1 | 2.3 |
| Activation stockée et non lue d'une convar ; aucun tick pour la liste blanche ; un minuteur de 5 s pour la file seule | J5-D4 | 2.3 |
| Plafond de taille des scripts posé (141 et 76 Ko) ; relevé du 30/11 : JS de la page 167,0 / 170 Ko (gzip 58,9 / 60), `dist/client.js` 119,9 / 141, `dist/server.js` 64,0 / 76 | plan, tâche 6 ; relevé | 2.5 |
| Filtre d'origine de la page : tâche arrêtée, aucun filtre (un seul couple `(nui://game, parent)`) ; l'erreur « message origin » à chaque connexion reste, reportée au jalon 6 ; compteurs d'origine en place | décision du mainteneur (29/11), règle « pas de filtre deviné » (J5-D11) | 3.8 |
| Pas de `dependency 'omk_ui'` pour une ressource dont la partie serveur doit survivre au kit (la barrière d'`omk_access`) | J5-D4, session du 30/11 | 4.5, 8.8 |
| `omk_access` comme exemple de référence d'une ressource en couches | J5-D14 | 4.7 |
| Écart A : un appui lu au clavier est confirmé à l'image suivante si la manette est lue et View tenu ; éclair de l'appui long : ligne `longPressView`, jamais revu | plan, tâche 7a, session du 30/11 | 5.1 |
| Roue réduite : plancher de 0,8 levé pour la roue seule en faible hauteur (0,687 et 81 % de la hauteur en 720p, sous-anneau à 15,2 px) ; contrôle `legend-clear-of-radial` ; aucun `zoom` CSS | décision du mainteneur (30/11) | 6.5, 8.5 |
| `trace.onStart` et `trace on all` couvrent les joueurs qui arrivent, par l'évènement « client prêt » `omk_ui:clientReady` | plan, tâches 6 et 7b | 7.2 |
| `omk_ui notify --duree=<s>` ; démos `form` et `keyboard` qui répondent aux envois | J5-D12, plan, tâche 7b | 7.3 |
| Intentions de la manette et de la console dans la trace ; 27 genres de compte rendu ; `repeats` (le journal du serveur affiche `repeats=N`) sur les refus d'ouverture répétés | plan, tâche 7b | 7.5 |
| `resmon` au repos revu à ≤ 0,02 ms (mesuré 0,03 avant correctif, 0,02 après : une seule native par image au repos) ; panneau ouvert 0,06 ms, roue ouverte 0,06 ms | session du 30/11 | 8.8 |
| Au `restart omk_access`, FiveM affiche au joueur en attente un échec générique (« Connexion échouée ») au lieu du texte envoyé (J5-D22) : report documenté | décision du mainteneur (30/11) | 8.8 |
| Voix (point 16) : reportée à une session à plusieurs joueurs (jalon 6) | décision du mainteneur (30/11) | 5.2, 8.7, 8.8 |
| Résultats des deux séances, une ligne par point, sans identifiant réel | session du 30/11 | 8.8 |

Décisions prises seul pendant le plan, avec leur coût si elles sont fausses (aucune n'a été contestée) :

| Décision | Coût si elle est fausse |
|---|---|
| J5-D1 : dépôt public `omk_access` (nom de la ressource) ; déploiement de dev par un dépôt privé de déploiement à part | un dépôt privé de plus |
| J5-D2 : pas de publication à mi-jalon ; `omk-core` 0.3.0 et `omk-ui-sdk` 0.3.2 étiquetées en local, montées par redirection git, poussées en premier à la fin | une étiquette locale à déplacer si la relecture finale change `core` ou le SDK |
| J5-D3 : le KVP entre dans `core` (deuxième usage réel) ; l'adaptateur client du kit reste où il est | une brique de plus dans `core` |
| J5-D4 : la liste blanche et la file démarrent coupées, leur état est stocké ; pas de `dependency 'omk_ui'` | un administrateur doit penser à les activer (le README le dit en premier) |
| J5-D5 : stockage illisible, erreur de décision ou composition en échec : refus de la connexion, sauf le droit `omk_access.bypass` | si le stockage casse, seuls les joueurs avec bypass entrent |
| J5-D6 : un seul droit, `omk_access.admin`, vérifié à chaque requête et pour la commande ; l'entrée radiale n'est ajoutée que pour un administrateur (confort, pas sécurité) | un administrateur sans l'ACE passe par la console |
| J5-D7 : liste des 20 dernières tentatives refusées (30 min, en mémoire, jamais stockée) pour ajouter un joueur sans taper sa licence | un identifiant refusé reste 30 min en mémoire du serveur |
| J5-D8 : pages de 50 et plafond de 1 000 fiches (liste blanche et niveaux) | au-delà, une version suivante (la recherche est hors v1) |
| J5-D9 : textes d'`omk_access` en français et en anglais (`omk_access_locale`), contrairement aux exemples | deux fichiers de textes à aligner |
| J5-D10 : E4 réglé par la lecture du journal : le job de déploiement relance par `ensure` les ressources arrêtées par le rechargement du kit | une ligne manquée laisse une ressource arrêtée ; le job échoue alors |
| J5-D11 : filtre d'origine en deux temps, compter puis filtrer d'après le relevé ; jamais de filtre deviné | le relevé n'a rien séparé : aucun filtre au jalon 5 |
| J5-D12 : `omk_ui notify` gagne `--duree=<s>` | une option de commande de plus |
| J5-D13 : `omk_ui` 0.4.1, sans changement d'export ni d'API Lua | aucun |
| J5-D14 : le client d'`omk_access` est aussi en couches (constructeurs de panneaux purs, écrans en application, SDK et réseau en infrastructure) | plus de fichiers que l'exemple « Notes » ; c'est le but |
| J5-D15 : `core` gagne `printable`, `rate-limit` et un journal des rejets par défaut côté client | une ligne de console de plus quand un client envoie n'importe quoi |
| J5-D16 : aucun identifiant réel dans un dépôt ou un test ; masqué dans les registres ; les droits de session passent par la console, non persistants | rien |
| J5-D17 : activer une liste vide en jeu est refusé (la console le peut) ; chaque entrée montre un badge « En ligne » | un administrateur ajoute quelqu'un avant d'activer |
| J5-D18 : la file n'agit que si le serveur est plein ; places = `sv_maxclients`, ou `omk_access_queue_slots` si elle est plus petite | des places réservées par niveau attendent une version suivante |
| J5-D19 : un joueur admis mais pas encore chargé garde sa place 3 min au plus | un chargement plus long libère la place à un autre |
| J5-D20 : un joueur qui perd la connexion et revient dans les 3 min (`omk_access_reconnect_grace`, 0 à 900 s) repasse en tête ; vérifié en jeu | un joueur parti exprès repasse aussi en tête s'il revient vite ; la convar à 0 coupe le retour |
| J5-D21 : `omk_access.bypass` ne saute pas la file ; le staff passe par le niveau le plus haut | un membre du staff sans niveau attend comme les autres |
| J5-D22 : la file vit en mémoire ; à l'arrêt de la ressource, les joueurs en attente sont renvoyés avec un texte qui leur dit de se reconnecter. En jeu, FiveM affiche un échec générique à la place du texte : report documenté | un redémarrage d'`omk_access` vide la file ; le joueur ne lit pas le texte |
| J5-D23 : un joueur qui quitte l'écran d'attente est retiré à la mise à jour suivante (5 s au plus) ; `GetPlayerEndpoint` sur la source temporaire le détecte (vérifié en jeu) | aucun : le repli prévu n'a pas servi |
| J5-D24 : un joueur peut avoir un niveau sans être dans la liste blanche (une fiche par joueur : « autorisé » et « niveau ») | les fiches à niveau seul comptent dans le plafond de 1 000 |
| J5-D25 : la file compte 200 joueurs au plus ; au-delà, refus « file pleine » | un serveur qui attire plus de 200 joueurs en attente en refuse une partie |
| J5-D26 : l'administrateur voit la file en lecture seule ; on change l'ordre en changeant le niveau d'un joueur | aucun déplacement à la main |

Reportés au jalon 6 : pont des frameworks (ESX, QBCore, Qbox) et adaptateur MySQL des fiches (port `AccessRepository`) ; carte de connexion dessinée pour la file (`deferrals.presentCard`) ; niveaux donnés par les rôles Discord ; marche avec un panneau ouvert (Q8, option D) ; migration des ressources existantes ; erreur « message origin » à chaque connexion (3.8) ; voix à plusieurs joueurs (point 16, 5.2) ; Minor et Nit des relectures du jalon 5 qui ne sont pas soldés au correctif final (registre).

### Plan du jalon 6 : reports (03/12)

Le plan du jalon 6 (document de travail), relu une fois par le modèle le plus capable le 01/12 (1 Critical et 11 Important corrigés avant la première tâche), le registre de son exécution (cinq vagues) et la séance en jeu du 03/12 ont tranché des écarts que la spec reprend ici pour rester l'autorité. Réponses du mainteneur, 01/12, sur la page de choix du jalon 6 : Q1 à Q4, option A (Q1 : une seule `printable` stricte et le limiteur dans `core`, dans ce jalon ; Q2 : repli `CancelEvent` si `defer` lève ; Q3 : tous les Minor et Nit du jalon 5 soldés ; Q4 : enquête puis correctif de l'erreur « message origin ») ; Q5, option B (voix à plusieurs plus tard) ; Q6 à Q9, option A (Q6 : marge de la page regagnée d'abord, puis la marche ; Q7 : pont ESX seul, essayé en jeu, port neutre prêt pour QBCore et Qbox ; Q8 : MySQL par convar, KVP par défaut, commande de copie ; Q9 : carte de connexion dessinée, maquettes d'abord, texte en repli, contre la recommandation) ; Q10 et Q11, option B (niveaux par rôles Discord plus tard, migration des ressources existantes après le pont, dans un jalon à elle). Quatre questions posées en direct, toutes sur la réponse recommandée : marche à la manette seule, active par défaut ; pont ESX pour les droits d'administration et le niveau de priorité par groupe (pas le nom du personnage) ; pont dans `omk_access`, jusqu'au 2e usage. Direction de la carte choisie en direct le 01/12 : B, « Grand rang ». Aucune des décisions J6-D1 à J6-D7 n'a été contestée (les décisions du plan sont notées J6-Dn pour ne pas se confondre avec D1 à D37 de la section 9 ni avec J5-Dn).

| Report | Décision | Section |
|---|---|---|
| Jalon 6 fait (statut du point 6) ; voix du point 5 « reportée après le jalon 6 » | plan, fin de jalon | 1.4 |
| La marche panneau ouvert n'est plus « hors v1 » ; elle est faite à la manette seule | réponse du mainteneur (Q6-A, marche à la manette seule) | 1.3, 1.4 |
| `core` 0.4.0 : une seule `printable` stricte (demi-paires retirées avant la neutralisation et après la coupe) ; limiteur importé de `core` par le SDK ; le pont et `SqlClient` restent dans `omk_access` (2e usage) | J6-D8, réponse du mainteneur (Q1-A) | 2.3 |
| Marche avec un panneau ouvert : manette seule, convar `omk_ui_walk` à `on`, mode `Panels` seul, conditions de `onFoot`, `WALK_BLOCKED_CONTROLS` par bouton sur l'instance 0, croix seule pour naviguer, stick réamorcé, légende ; vérifiée en jeu le 03/12, `resmon` 0,16 ms | J6-D7, J6-D14, réponses du mainteneur (Q6-A, 01/12 en direct) | 5.2, 8.8 |
| Erreur « message origin » : cause relevée (H1), la ligne est le journal du kit mal classé en `PageError` ; elle devient une trace `messageOrigin`, toujours sans filtre | J6-D5, enquête et relevé du 03/12, correctif de la tâche 14 | 3.8, 7.5 |
| Repli `CancelEvent` quand `defer` lève : écrit et testé, non vérifiable en jeu | réponse du mainteneur (Q2-A) | 3.8, 8.8 |
| SQL : requêtes préparées, lignes validées, journal `pending:`, file ordonnée, gel et copie, refus tant que le stockage n'est pas chargé ; vérifié en jeu (C1, copie, relecture après redémarrage) | J6-D9, J6-D11, réponse du mainteneur (Q8-A) | 3.8, 8.8 |
| Pont ESX : droits `omk_access.admin` seulement, relus à chaque requête, jamais `omk_access.bypass` ; niveaux par groupe ; statut d'administrateur redemandé par le serveur (D1) ; voie ACE `group.<nom>` sans pont | J6-D10, J6-D12, J6-D15, ruling D1 de la vague D, réponses du mainteneur (Q7-A, 01/12 en direct) | 3.8, 8.8 |
| Carte de connexion : `deferrals.presentCard`, Adaptive Cards `1.0`, direction B, textes par `printable`, échappement Markdown, lien `https://` seul ; vérifiée en jeu, `<…>` sans autoliaison | J6-D13, réponse du mainteneur (Q9-A, direction B) | 3.8, 8.8 |
| Genre de compte rendu `MessageOrigin` : 28 genres | tâche 14 | 7.5 |
| Plafonds de taille inchangés ; relevé du jalon : JS de la page 166,5 / 170 Ko (gzip 58,7 / 60), `dist/client.js` 126,0 / 141, `dist/server.js` 64,5 / 76 | plan, tâches 3, 8 et 14 | 2.5 |
| Résultats de la séance du 03/12, une ligne par essai, sans identifiant réel | session du 03/12 | 8.8 |
| Voix (point 16) : toujours non jugée, reportée après le jalon 6 | décision du mainteneur (Q5-B) | 1.4, 5.2, 8.7, 8.8 |
| 4.8 (pagination) : non touché ; la carte de connexion et `WaitingDeferral` (`show` remplace `update`) sont internes à `omk_access` | relecture du jalon | 4.8 |

Décisions prises seul pendant le plan, avec leur raison (aucune n'a été contestée à ce jour) :

| Décision | Pourquoi |
|---|---|
| J6-D1 à J6-D7 : aucune étiquette publiée ne bouge ; pas de publication à mi-jalon (montée par redirection git) ; tâches indépendantes en parallèle ; sécurité écrite par le modèle le plus capable et relue tâche par tâche ; erreur d'origine : cause d'abord, aucun filtre deviné ; pont et MySQL optionnels (`omk_access` marche seul) ; la marche ne change ni le contrat ni l'API | décisions de la page de choix, non contestées |
| J6-D8 : `omk-core` passe en 0.4.0, pas 0.3.1 | en 0.x, un changement de sortie (`printable`) se signale par la mineure |
| J6-D9 : MySQL, écriture en mémoire d'abord, journal `pending:` dans le KVP, file ordonnée vers la base ; une écriture en échec reste en tête et se réessaie, sans refuser les connexions | garde le port `AccessRepository` synchrone ; toute écriture est durable même si la base tombe puis que le serveur redémarre |
| J6-D10 : un groupe ESX donne `omk_access.admin`, jamais `omk_access.bypass` | le bypass laisse entrer sans liste blanche : il reste dans la configuration du serveur, à la main de l'administrateur |
| J6-D11 : la copie du KVP vers MySQL demande un redémarrage d'`omk_access`, sans recharge à chaud | une recharge à chaud doublerait le chemin de chargement pour un geste fait une fois |
| J6-D12 : `omk_access_framework` vaut `none` par défaut, sans détection d'ESX | les droits d'administration ne changent jamais sans un réglage écrit |
| J6-D13 : la carte est active par défaut (`omk_access_queue_card on`), texte en repli | c'est la demande de Q9 ; le repli couvre un client qui ne l'affiche pas |
| J6-D14 : la marche ne vaut qu'en mode `Panels` | le radial lit le stick gauche ; l'attente est un écran sans navigation |
| J6-D15 : la commande de console reste en ACE seule ; le groupe ESX ne donne que les requêtes en jeu | `registerAdminCommand` de `core` ne connaît que les ACE ; écart assumé à la règle « un seul droit » du jalon 5, écrit au README |
| Ruling D1 (vague D) : le serveur fait redemander le statut d'administrateur au client (après la composition, sur `esx:playerLoaded` et `esx:setGroup`, dans les deux modes) | corrige D1 et D2 sans scrutation, et rend vraie la voie ACE sans pont |
| Niveau de groupe d'un joueur qui attend : gardé tant que le joueur est dans la file, puis 15 min après sa sortie (choix du mainteneur, 02/12) | un joueur en attente garde le niveau de son groupe |
| Défaut de `omk_access_admin_groups` : `admin owner` (choix du mainteneur, 01/12) | `superadmin` n'existe pas en ESX 1.15 |

Reportés au jalon 7 : voix à plusieurs joueurs (point 16, 5.2) ; niveaux donnés par les rôles Discord ; migration des ressources existantes (zones, PNJ, patrouilles) ; cible de `resmon` pour la marche (0,16 ms mesuré, 0,15 ms visé pour le panneau ouvert ; relever la cible ou réduire le coût) ; QBCore et Qbox essayés en jeu (le port neutre `FrameworkBridge` est prêt, seul ESX est essayé) ; pont déplacé dans `core` à son 2e usage ; marche au clavier si une solution sans `keepInput` apparaît ; Minor et Nit des relectures du jalon 6 que la relecture finale classe « jalon 7 », entre autres : un test garde-fou qui interdit de déclarer réseau `playerDropped` ou un évènement d'ESX côté serveur, une procédure pour vider le journal `pending:` avant de vider les tables à la main, l'outillage d'`omk_ui` en anglais, l'envoi différé du signal de statut dans la fenêtre d'1 s, des tests de bord de `printable` (`core` 0.4.1) et la garde d'import du SDK.

---

## 11. Suivi des relectures

Ce suivi garde l'état des corrections avant la sonde. Depuis, les relevés du 26/11 (8.7) et les décisions du 26/11 (section 10) ont remplacé : la caméra mémorisée et rétablie (P1-14, retirée après S5), la restitution de `keepInput` (P0-1, CV-P1-4, remplacée après S6 puis par D5 révisée), la garde de 300 ms (P1-15, D34 réécrite), 249 réactivé en manette seulement (P1-17, CV-P2-6, essai de 249 partiel : écart ouvert) et la touche secondaire `~!` (P2-22, P2-25, retirée).

### 11.1 Première relecture : où chaque P0 et P1 est corrigé

| Point | Correction | Sections |
|---|---|---|
| P0-1 `keepInput` | `true` seulement en manette, `+`/`-` ignorés hors `Idle`, valeur précédente rendue | 3.2, 5.1, 5.2, D5 |
| P0-2 plancher d'échelle | appliqué au produit, plafond, calcul et cas de test écrits, plus petit texte 18 px | 6.4, 6.5, 6.7, 8.1, 8.5, Q5 |
| P0-3 SDK | `sdk/core` pur dans `tsconfig.pure`, `sdk/fivem` avec `tsconfig.sdk.json`, port `KitGateway` | 2.1, 2.6, 4.6 |
| P1-1 pile et réponse | `Event` unique, `commandSeq`, réconciliation, `pushPanel` revérifié, client fait foi | 3.1, 3.7, 6.2, D3 |
| P1-2 occupation et quotas | `confirm` suit l'occupation, délai de 2 s, quotas et débit par ressource, véhicule | 3.7, 4.2, 4.5, 5.2, D32, D33, Q3, Q8 |
| P1-3 sécurité | modèle de menace, réponses par export du propriétaire, contrôle de l'appelant, `notify` local ignoré, jeton de session, `TraceSessions` seule source | 2.4, 3.7, 3.8, 4.5, 7.2, D25, D37 |
| P1-4 ReDoS | plus d'expression fournie, formats fermés linéaires et testés | 4.2, 8.1, D26 |
| P1-5 fonctions | refusées partout, même dans un champ inconnu ; le faux reproduit les références | 2.3, 4.1, 4.4 |
| P1-6 `null` | absent dans les deux sens, SDK qui normalise, tests dans chaque sens | 4.1, 4.4, 4.6, 8.1 |
| P1-7 faux msgpack | règles écrites et testées une par une | 2.3, 8.1 |
| P1-8 `lib` | par moteur, runtime serveur en question, niveau ES du V8 client relevé par la sonde | 2.4, 2.6, S9, D27, Q13 |
| P1-9 deux définitions | schémas valibot seuls, types inférés, choix chiffré | 4.2, 4.4, D24, Q1 |
| P1-10 200 éléments | 1 000 éléments, 256 Ko, motif de pagination | 4.2, 4.8, D29 |
| P1-11 `core` | commandes, convars, ticks, joueurs ajoutés ; state bags retirés ; pont NUI en question | 2.3, Q2 |
| P1-12 config serveur | `server/config_export.lua`, validation partagée, résumé serveur | 2.4, 3.4, 3.5, 7.2 |
| P1-13 pièges du geste | amorçage de `pad-snapshot`, une source de `radial`, retour à `Idle` au changement de mode, tests | 3.2, 5.1, 5.3, 8.1 |
| P1-14 caméra | vue mémorisée et rétablie à l'ouverture, `camera-cycle` sans cinématique, relecture | 3.2, 5.1, 8.1, S5 |
| P1-15 touche tenue | `release-guard` | 3.2, 5.2, 8.8 (point 9), D34 |
| P1-16 menu pause | blocage explicite sur les instances 0 et 2, `SetPauseMenuActive(false)`, repli RT | 5.2, 5.3, S3, D35 |
| P1-17 voix et conduite | 249 réactivé, refus en véhicule, cas pma-voice | 5.2, S13, Q6, Q8 |
| P1-18 page muette | `Ack` numéroté | 3.7, 5.2 |
| P1-19 opacité | 0,9 au minimum, vérifiée en test et en capture | 6.5, 6.8, 8.1, 8.5 |
| P1-20 périmètre | multiligne, numérique, `scroll`, panneau de préférences et npm retirés, une ligne chacun | 1.2, 1.3, D6, D7, D19, Q10 |
| P1-21 jalon 0 | ressource sonde, 14 questions en v3 | 1.4, 8.7, D30 |

### 11.2 Première relecture : P2

Corrigés : P2-1 (`GetHashKey`, préfixes, relecture à chaque ouverture, 5.1), P2-3 (`cb` appelé par le client, 3.7), P2-4 (`NotificationTone` et `BadgeTone`, 4.2), P2-5 (48 pour `Link` et `Info`, 4.2), P2-6 (`CloseReason` revu, `KitStopped` produit par le SDK, 4.2), P2-7 (`OpenBlocker` et codes ajoutés, 4.2), P2-8 (règles écrites, 4.2 et 4.5), P2-9 (unités UTF-16, `utf8.len`, 4.2), P2-10 (sans objet : `PatternRule` retirée), P2-12 (`https://cfx-nui-…`, 2.5), P2-13 (`server/domain`, 3.4), P2-14 (table `OmkUi`, 4.6), P2-15 (promesses réglées, 4.6), P2-16 (suggestions retirées, 5.1), P2-17 (HTML, 2.6 et 3.8), P2-18 (retraits YAGNI, 1.3, D15, Q12), P2-19 (seules les notifications en file, 3.7), P2-20 (budgets mesurables, 6.8), P2-21 (tu ou vous, conventions en tête), P2-22 (`LRIGHT_INDEX`, 5.8), P2-23 (SDK qui valide toujours, D31), P2-24 (ex-Q16 coupée, ex-Q20 à Q22 fusionnées, section 9), P2-25 (`PAD_DIGITALBUTTONANY` noté, 5.1).

Laissés en partie, avec la raison :
- **P2-2 portée de `IsNuiFocused`** : la question ne se tranche pas sur le papier. Elle part dans la sonde (S6), et la ligne `OtherNuiFocus` de 5.7 reste conditionnelle jusque-là. La partie « pause sans message » est corrigée (`FromPage.Paused`, `ApplyFocus`).
- **P2-11 garde-fous Chromium 103** : le JS passe à `eslint-plugin-compat` (sous réserve de Q1), mais le CSS reste une analyse maison du CSS construit, déclaration par déclaration. Un linter CSS de compatibilité ajouterait une dépendance de plus pour une liste courte et stable ; la liste de la relecture y est reprise en entier.

### 11.3 Contre-vérification de la v2

| Point | Correction | Sections |
|---|---|---|
| CV-P1-1 gestionnaires dans l'appel de l'export | l'export met en file, `defer` (`setImmediate`, `CreateThread`), copie figée des réponses, test `sdk/core`, S14 | 3.2, 3.7, 4.5, 4.6, 4.7, 8.1, D25 |
| CV-P1-2 écran pris pendant une sélection radiale | interface réservée à la ressource choisie pendant `Waiting` (`Reserved`) | 3.7 règle 6, 4.2, 4.5, 8.1, D32 |
| CV-P1-3 premier `Ready` seul | chaque `Ready` accepté, 1 par seconde, jeton neuf, `Boot` reconstruit, `Math.random` justifié, S10 étendu | 3.2, 3.7, 3.8, 7.1, 8.2, D37 |
| CV-P1-4 `keepInput` en pause | non touché en pause, rendu seulement s'il n'a pas changé, relu à la reprise | 3.2, 5.2, 5.7, 8.1, 8.8 (point 22), D5 |
| P1-2, corrigé en partie en v2 | fermeture par `RadialSelection` couverte par la réservation | comme CV-P1-2 |
| P1-3, corrigé en partie en v2 | `Ready` (CV-P1-3) ; limite de l'export écrite (CV-P2-10) ; `GetCurrentResourceName()` vérifié | 2.4, 3.8 |
| P1-11, corrigé en partie en v2 | limiteur de débit et KVP sortis de `core` jusqu'à leur 2e usage ; contenu de `core` en question | 2.3, Q2 |
| P1-17, corrigé en partie en v2 | 249 réactivé en manette seulement, touche de voix exclue de la bascule de modalité, conducteur seul bloqué | 5.2, 5.7, S13, Q6, Q8 |

P2 : CV-P2-1 (phrase du plancher corrigée, radial à 94 % en 720p, contrôle en capture, 6.5 et 8.5), CV-P2-2 (minuscules pour `Hex` et `PlayerIdentifier`, 4.2), CV-P2-3 (radial trié, `RadialFull` qui nomme les présents, 4.2), CV-P2-4 (1 Mo/s par ressource, 4.2), CV-P2-5 (conducteur seul, constante de conversion, 5.2 ; les passagers en Q8), CV-P2-6 (249 retiré de la ligne clavier, touche de voix exclue, 5.2, S13, point 16), CV-P2-7 (contrôle 0 dans la garde, éclair toléré, cycle véhicule relevé par S5 et passé en paramètre, 5.1), CV-P2-8 (`node_version` en question, Q13), CV-P2-9 (mesure refaite avec esbuild 0.28.2, `safeParse` ajouté à S9, 4.4), CV-P2-10 (3.8 reformulé, S12 étendu, `GetCurrentResourceName()` vérifié), CV-P2-11 (limiteur et KVP sortis de `core`, 2.3), CV-P2-12 (S9, S10, S12 étendus, S14 ajouté, 8.7).

Aucun P2 de la contre-vérification n'est laissé. Deux sont tranchés en partie par le mainteneur plutôt que dans la spec : CV-P2-8 (Q13) et le cas des passagers de CV-P2-5 (Q8). Le cycle des vues en véhicule (CV-P2-7) est relevé par la sonde le 26/11 (S5) ; `camera-cycle` le garde en paramètre.

Section 9 ramenée aux décisions techniques : D1, D4, D10, D11, D13, D14, D20 et la partie `node_version` de D27 deviennent Q7 à Q13 ; D28 rejoint Q5, D36 rejoint Q2.
