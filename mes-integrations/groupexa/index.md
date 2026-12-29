---
title: "Groupexa : des groupes de personnes pour choisir qui voit quoi dans vos tableaux de bord Home Assistant"
short_title: "Groupexa : groupes de personnes"
description: "Groupexa, la nouvelle intégration HACS de XAV59213 : des groupes de personnes pour gérer les vues, les cartes, les sections et le menu de gauche que chacun voit dans Home Assistant."
image: /mes-integrations/groupexa/images/couverture-groupexa.jpg
cover_alt: "Couverture : Groupexa, groupes de personnes pour Home Assistant, avec des groupes reliés aux vues du tableau de bord qu’ils voient"
date: 2026-12-29
github_repo: groupexa
depot: groupexa
permalink: /mes-integrations/groupexa/
tags:
  - domotique
  - home-assistant
  - hacs
  - groupexa
  - tableau-de-bord
seo:
  title: "Groupexa : groupes de personnes pour Home Assistant (HACS)"
related:
  - /mes-integrations/nuki-accesxa/
  - /contenus/coin-bistrot/faire-ses-premiers-dashboards-mushroom-cards/article.html
---
{% assign groupexa_version = site.data.integrations | where: "repo", "groupexa" | map: "version" | first %}

<p class="ha-kicker">Mes intégrations · HACS · Home Assistant · Tableaux de bord</p>

# Groupexa : des groupes de personnes pour choisir qui voit quoi dans vos tableaux de bord Home Assistant

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/couverture-groupexa-640.webp 640w, images/affichage/couverture-groupexa-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/couverture-groupexa-1200.jpg" srcset="images/affichage/couverture-groupexa-640.jpg 640w, images/affichage/couverture-groupexa-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Couverture : Groupexa, groupes de personnes pour Home Assistant, avec des groupes reliés aux vues du tableau de bord qu’ils voient" width="1200" height="630" loading="eager" decoding="async" fetchpriority="high">
  </picture>
  <figcaption>Groupexa, une intégration Home Assistant à installer avec HACS (dépôt personnalisé). <span class="credit">Visuel : bannière du dépôt Groupexa, XAV59213. Données fictives.</span></figcaption>
</figure>

Le **29 décembre 2026**, XAV59213 a publié **Groupexa**, une nouvelle intégration personnalisée pour Home Assistant. Elle ajoute ce que Home Assistant ne propose pas nativement : des **groupes de personnes**. À partir de ces groupes, elle gère automatiquement **qui voit quoi** dans les tableaux de bord : les vues, les cartes, les sections et les entrées du menu de gauche.

La dernière version publiée est la [**0.3.0**](https://github.com/XAV59213/groupexa/releases/tag/v0.3.0), sortie le jour même. Elle fait suite aux versions 0.1.0, 0.2.0 et 0.2.1, publiées elles aussi le 29 décembre.

<div class="ha-callout info" markdown="1">
**En bref**

- **Le projet** : Groupexa (domaine `groupexa`), dépôt [XAV59213/groupexa](https://github.com/XAV59213/groupexa), licence MIT, Home Assistant 2024.6.0 ou plus récent d’après le fichier `hacs.json`.
- **Le principe** : un groupe (Famille, Jardinier, Femme de ménage, Amis…) réunit des utilisateurs Home Assistant et/ou des personnes (`person.*`). On lui associe ce que ses membres peuvent voir.
- **Ce qui se règle par groupe** : les vues des tableaux de bord, les cartes et les sections, et les entrées du menu de gauche.
- **Les règles** : un administrateur voit toujours tout, et un même nom de groupe ne peut pas être utilisé deux fois.
- **En plus** : un panneau d’administration, une matrice « Qui voit quoi », un aperçu « en tant que » un membre, des accès par horaires, une carte Lovelace et une interface en français et en anglais.
- **Installation** : avec HACS, en ajoutant le dépôt comme **dépôt personnalisé**. Groupexa ne figure pas encore dans la liste officielle de HACS.
</div>

## Sommaire

- Groupexa, en quelques mots
- Pourquoi j’ai créé Groupexa
- Des groupes de personnes
- Les vues que chaque groupe voit
- Le menu de gauche, groupe par groupe
- Les cartes et les sections
- Un administrateur voit toujours tout
- Le panneau Groupexa
- La carte Lovelace custom:groupexa-card
- Couleur, icône et photos
- L’aperçu « en tant que » un membre
- Les accès par horaires
- Le capteur de présence et les services
- Masquer n’est pas une sécurité
- Installer Groupexa avec HACS
- De la 0.1.0 à la 0.3.0
- Sources

## Groupexa, en quelques mots

Home Assistant ne connaît que deux niveaux d’utilisateurs : **administrateur** et **utilisateur**. Quand plusieurs personnes utilisent la même installation, avec des besoins différents, il n’existe pas de notion de groupe pour organiser ce que chacune voit.

Groupexa comble ce manque. On crée des groupes, on y place des membres, puis on indique les vues, les cartes, les sections ou les entrées du menu de gauche liées à chaque groupe. Quand un membre est ajouté ou retiré d’un groupe, **toutes les vues liées à ce groupe sont mises à jour d’un coup**.

<figure class="ha-figure">
  <img src="images/schema_groupes_vues.png" alt="Schéma : quatre groupes (Famille, Jardinier, Femme de ménage, Amis) reliés par Groupexa aux vues Famille, Jardin, Terrasse et Ménage" width="1280" height="660" loading="lazy" decoding="async">
  <figcaption>Des groupes aux vues : Groupexa synchronise la visibilité des vues liées. Plusieurs groupes peuvent partager une même vue, comme la vue Terrasse pour Famille et Amis. <span class="credit">Illustration du dépôt Groupexa, données fictives.</span></figcaption>
</figure>

## Pourquoi j’ai créé Groupexa

Le besoin auquel répond Groupexa se lit dans sa documentation : Home Assistant distingue seulement les administrateurs et les utilisateurs, alors qu’une maison peut être partagée par des personnes aux usages différents. Groupexa permet de raisonner par groupes, et de mettre à jour d’un seul coup tout ce qu’un groupe voit, au lieu de régler la visibilité personne par personne et vue par vue.

<div class="ha-avis" markdown="1">
### Le mot de Xavier

« Home Assistant ne gère pas les groupes. Cela augmente le rangement des utilisateurs : voiture, personne, admin, etc. »
</div>

## Des groupes de personnes

Chaque groupe correspond à une entrée de configuration, avec un **nom** et des **membres**. Les membres peuvent être des **utilisateurs Home Assistant** et/ou des **personnes** (`person.*`). Une personne est rattachée à son utilisateur grâce à son attribut `user_id`. Une personne sans utilisateur associé ne peut pas être ajoutée à la visibilité d’une vue, mais elle compte dans le capteur de présence du groupe.

La documentation donne comme exemples les groupes **Famille**, **Jardinier**, **Femme de ménage** et **Amis**.

**Pas de doublon.** Depuis la version 0.2.0, un groupe existant ne peut pas être recréé, ni servir de nouveau nom à un autre groupe. La comparaison ignore la casse, les accents et les espaces multiples : il faut d’abord supprimer le groupe existant.

**Réservé aux administrateurs.** Seuls les administrateurs peuvent créer, modifier ou supprimer un groupe, gérer ses membres et décider de ce que chaque groupe voit.

## Les vues que chaque groupe voit

Dans les options d’un groupe, on coche les **vues liées**, présentées sous la forme *tableau de bord › vue*. Seuls les tableaux de bord en mode **storage**, c’est-à-dire ceux créés dans l’interface, sont gérés. Les tableaux de bord YAML sont ignorés et signalés comme non gérables.

- Dès qu’une vue est liée à un groupe, sa visibilité devient la liste des utilisateurs membres des groupes liés.
- Une vue liée à plusieurs groupes est visible par l’**union** des membres de ces groupes.
- Quand une vue n’est plus liée à aucun groupe, ou que le groupe est supprimé, sa **visibilité d’origine** est restaurée.
- Avant chaque écriture, la configuration du tableau de bord est sauvegardée dans `<config>/groupexa_backups/`.

D’après le README, Groupexa ne modifie pas directement les fichiers internes : il passe par les mêmes mécanismes que l’éditeur de tableaux de bord de Home Assistant, et ne change que la visibilité des vues concernées.

## Le menu de gauche, groupe par groupe

Depuis la version 0.2.0, chaque groupe peut aussi gérer les **entrées du menu de gauche** visibles par ses membres non administrateurs. Cette gestion est **facultative** : par défaut, le menu n’est pas géré.

Dans le panneau, on active **Gérer le menu de gauche de ce groupe**, puis on coche les entrées visibles : coché veut dire visible, décoché veut dire masqué. Les boutons **Tout cocher** et **Tout décocher** aident à faire la sélection, que l’on valide avec **Enregistrer**. Les panneaux réservés aux administrateurs, dont Supervisor, sont grisés. Depuis la version 0.2.1, les panneaux des modules complémentaires, comme Zigbee2MQTT ou Frigate, sont bien masqués, y compris ceux qui apparaissent après le démarrage.

Si un utilisateur non administrateur appartient à plusieurs groupes qui gèrent le menu, il voit l’**union** des entrées autorisées par ces groupes. L’état d’origine de son menu est conservé et restauré dès que le menu n’est plus géré.

Quelques limites sont indiquées dans le README : le panneau par défaut (généralement Aperçu) est toujours affiché par Home Assistant, et un utilisateur peut toujours modifier sa propre barre latérale, mais ses changements seront remplacés à la prochaine synchronisation.

## Les cartes et les sections

La version 0.3.0 descend d’un niveau de plus. Sous chaque vue d’un tableau de bord storage, une arborescence **Sections → Cartes** permet de cocher les groupes autorisés à voir une section ou une carte.

Pour cela, Groupexa écrit des conditions **« Utilisateur » natives de Home Assistant** (`visibility: [{condition: user, users: [...]}]`), avec l’union des membres actifs et **tous les administrateurs**. Les conditions posées à la main, par exemple sur un état ou sur la taille d’écran, sont conservées et combinées proprement, puis restaurées telles quelles quand l’élément n’est plus géré. Si une condition « Utilisateur » avait déjà été ajoutée à la main, un badge la signale.

<figure class="ha-figure">
  <img src="images/panneau-groupexa.png" alt="Panneau Groupexa : liste des groupes, membres du groupe Famille, et vues liées avec l’arborescence des sections et des cartes" width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>Le panneau Groupexa 0.3.0 : les membres du groupe, les vues liées et, sous chaque vue, les sections et les cartes. <span class="credit">Rendu du dépôt Groupexa, données de démonstration.</span></figcaption>
</figure>

## Un administrateur voit toujours tout

C’est une règle ferme de Groupexa, introduite avec la version 0.2.0 :

- tout administrateur actif est automatiquement inclus dans la liste des personnes autorisées de **chaque vue gérée**, même s’il n’appartient pas au groupe lié ;
- aucune restriction n’est appliquée à un administrateur dans le **menu de gauche**, même s’il est membre d’un groupe ;
- les administrateurs sont toujours inclus dans les conditions des **cartes et des sections** ;
- si un utilisateur devient administrateur, ou cesse de l’être, la synchronisation suivante recalcule ses vues et son menu.

## Le panneau Groupexa

Dès qu’au moins un groupe est configuré, une entrée **Groupexa** apparaît dans le menu de gauche, **uniquement pour les administrateurs**. Le panneau suit la langue de l’utilisateur et le thème clair ou sombre de Home Assistant.

- **Groupes** : créer, renommer ou supprimer un groupe, choisir ses membres, lier les vues, régler le menu de gauche, les cartes et les sections, la couleur et l’icône.
- **Qui voit quoi** : une matrice des vues par groupe ou par utilisateur.
- **Aperçu** : voir l’interface « en tant que » un membre.
- **Sauvegardes** : la liste des sauvegardes créées avant chaque écriture, avec restauration en un clic après confirmation.
- **Barre supérieure** : le bouton **Resynchroniser** et un rappel permanent de l’avertissement de sécurité.

Les groupes créés avec la version 0.1.0 sont conservés et migrés sans perte.

## La carte Lovelace custom:groupexa-card

La version 0.3.0 ajoute une carte dédiée, `custom:groupexa-card`, utilisable par **tous les utilisateurs**. Elle fonctionne en lecture seule à partir des états des capteurs. Sa ressource est **enregistrée automatiquement** au démarrage, sans manipulation manuelle, et un **éditeur visuel** est proposé dans le sélecteur de cartes.

- **Mode carte** (par défaut) : la couleur et l’icône du groupe, le nombre de membres présents, l’état de l’horaire (actif ou inactif), et les avatars des membres, en couleur s’ils sont à la maison et grisés sinon.
- **Mode badges** : une bande compacte de badges, un par groupe.

<figure class="ha-figure">
  <img src="images/carte-groupexa.png" alt="Carte custom:groupexa-card en mode carte, en mode badges compact et en thème sombre" width="1020" height="640" loading="lazy" decoding="async">
  <figcaption>La carte Groupexa en mode carte, en mode badges compact et en thème sombre. <span class="credit">Rendu du dépôt Groupexa, données de démonstration.</span></figcaption>
</figure>

Exemple de configuration, repris du README :

```yaml
type: custom:groupexa-card
title: Présence par groupe
mode: card # ou "badges"
show_schedule: true
entities:
  - sensor.famille_membres_presents
  - sensor.jardinier_membres_presents
```

## Couleur, icône et photos

Toujours dans la 0.3.0, chaque groupe peut recevoir une **couleur**, choisie dans une palette ou librement, et une **icône MDI**. Elles se règlent dans le panneau ou dans les options du groupe, et sont reprises dans la liste des groupes, la matrice « Qui voit quoi », la carte et les attributs du capteur. Les **photos** des personnes remplacent les initiales partout dans le panneau.

## L’aperçu « en tant que » un membre

L’onglet **Aperçu** permet à un administrateur de choisir un utilisateur Home Assistant et de voir ce que Groupexa lui montre à cet instant : ses groupes actifs ou inactifs, les vues, sections et cartes visibles, et les entrées du menu de gauche. Le calcul se fait côté serveur, en lecture seule, et reste réservé aux administrateurs. Pour un administrateur, l’aperçu confirme qu’il **voit toujours tout**.

<figure class="ha-figure">
  <img src="images/apercu-groupexa.png" alt="Onglet Aperçu du panneau Groupexa : affichage en tant que Marc, membre du groupe Jardinier, avec les vues et le menu de gauche visibles ou masqués" width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>L’onglet Aperçu : ce que voit un membre du groupe Jardinier. <span class="credit">Rendu du dépôt Groupexa, données de démonstration.</span></figcaption>
</figure>

## Les accès par horaires

La version 0.3.0 permet aussi de limiter un groupe dans le temps, selon le fuseau horaire de Home Assistant :

- une **période datée**, avec une date de début et/ou de fin ;
- des **plages hebdomadaires** récurrentes, avec les jours et les heures de début et de fin, par exemple le mardi et le jeudi de 9 h à 12 h. Les plages qui passent minuit sont prises en charge.

En dehors des plages actives, le groupe devient **inactif** : ses membres perdent les vues, sections, cartes et entrées de menu propres à ce groupe. Les autres groupes actifs dont ils sont membres continuent de s’appliquer, et les administrateurs ne sont jamais restreints. Un **capteur binaire** « groupe actif » indique l’état de chaque groupe, et Groupexa resynchronise automatiquement au prochain changement de plage.

## Le capteur de présence et les services

Chaque groupe crée un appareil et un capteur **Membres présents**. Son état est le nombre de membres dont la personne est à l’état `home`, et ses attributs donnent notamment la liste des membres et celle des présents.

<figure class="ha-figure">
  <img src="images/capteur.png" alt="Illustration du capteur de membres présents du groupe Famille et de ses attributs" width="1280" height="520" loading="lazy" decoding="async">
  <figcaption>Un capteur de présence par groupe. <span class="credit">Illustration du dépôt Groupexa, données fictives.</span></figcaption>
</figure>

Trois services permettent d’agir depuis une automatisation ou un script :

| Service | Paramètres | Description |
| --- | --- | --- |
| `groupexa.sync` | aucun | Recalcule la visibilité de toutes les vues liées. |
| `groupexa.add_member` | `group`, `member` | Ajoute un membre (personne ou utilisateur) à un groupe. |
| `groupexa.remove_member` | `group`, `member` | Retire un membre d’un groupe. |

Appelés par un utilisateur, ces services vérifient qu’il est administrateur. Les appels internes, depuis une automatisation ou un script, restent autorisés.

## Masquer n’est pas une sécurité

<div class="ha-callout" markdown="1">
**Avertissement de la documentation.** Masquer une vue, une carte, une section ou une entrée du menu de gauche **n’est pas une sécurité**. Ce sont des règles d’affichage dans l’interface : un utilisateur non administrateur peut toujours lire les états des entités par l’API de Home Assistant, ou ouvrir une page directement par son adresse. Seuls les panneaux réservés aux administrateurs sont réellement protégés par Home Assistant. Groupexa ne doit pas servir à protéger des informations sensibles.
</div>

## Installer Groupexa avec HACS

Groupexa s’installe avec HACS, comme **dépôt personnalisé**. Il ne figure pas encore dans la liste officielle de HACS.

1. Ouvrez **HACS** dans Home Assistant.
2. Menu ⋮, puis **Dépôts personnalisés**.
3. Ajoutez `https://github.com/XAV59213/groupexa` avec la catégorie **Intégration**.
4. Installez **Groupexa**, puis redémarrez Home Assistant.
5. Allez dans **Paramètres → Appareils et services → Ajouter une intégration → Groupexa**, donnez un nom au groupe et choisissez ses membres.

Une installation manuelle est aussi possible : il suffit de copier le dossier `custom_components/groupexa` dans le dossier `custom_components` de votre configuration, puis de redémarrer.

<p class="repo-actions"><a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=XAV59213&amp;repository=groupexa&amp;category=integration"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" width="248" height="28" alt="Ouvrir le dépôt Groupexa dans HACS"></a></p>

## De la 0.1.0 à la 0.3.0

| Version | Publiée le | Ce qu’elle apporte |
| --- | --- | --- |
| [0.1.0](https://github.com/XAV59213/groupexa/releases/tag/v0.1.0) | 29 décembre 2026, 10 h 14 | Première version : groupes de personnes, synchronisation de la visibilité des vues, capteur de membres présents et services. |
| [0.2.0](https://github.com/XAV59213/groupexa/releases/tag/v0.2.0) | 29 décembre 2026, 10 h 41 | Panneau latéral réservé aux administrateurs, matrice « Qui voit quoi », menu de gauche par groupe, règle « un administrateur voit toujours tout », blocage des noms en double, sauvegardes et restauration. |
| [0.2.1](https://github.com/XAV59213/groupexa/releases/tag/v0.2.1) | 29 décembre 2026, 11 h 35 | En-tête du panneau adapté au mobile, section « Menu de gauche » plus claire, panneaux des modules complémentaires bien masqués. |
| [0.3.0](https://github.com/XAV59213/groupexa/releases/tag/v0.3.0) | 29 décembre 2026, 12 h 09 | Carte Lovelace, cartes et sections par groupe, couleur, icône et photos, aperçu « en tant que », accès par horaires. |

Les heures sont données en heure de Paris.

## Sources

- [Dépôt Groupexa sur GitHub](https://github.com/XAV59213/groupexa) et son [README en français](https://github.com/XAV59213/groupexa/blob/v0.3.0/README.md)
- [Journal des versions (CHANGELOG)](https://github.com/XAV59213/groupexa/blob/v0.3.0/CHANGELOG.md)
- Notes de version : [0.1.0](https://github.com/XAV59213/groupexa/releases/tag/v0.1.0), [0.2.0](https://github.com/XAV59213/groupexa/releases/tag/v0.2.0), [0.2.1](https://github.com/XAV59213/groupexa/releases/tag/v0.2.1) et [0.3.0](https://github.com/XAV59213/groupexa/releases/tag/v0.3.0)

**Crédit visuel** : couverture tirée de la bannière du dépôt Groupexa, illustrations et rendus du dossier `docs/images` du même dépôt (XAV59213), avec des données fictives ou de démonstration. Aucun visuel d’un autre site n’est repris.
