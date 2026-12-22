---
layout: ha-dev
title: 'Bêta Home Assistant 2025.11 : un sélecteur de cibles qui montre tout, et la migration ZHA rodée jusqu’au bout'
short_title: 'Bêta 2025.11 : sélecteur de cibles et migration ZHA'
description: 'La bêta de Home Assistant 2025.11 (29 octobre – 5 novembre 2025) en français : sélecteur de cibles, noms sur les cartes, camembert Énergie, correctifs des sept bêtas.'
excerpt_fr: La bêta 2025.11 teste un nouveau sélecteur de cibles, une boîte d’ajout de déclencheurs plus lisible, le choix des noms affichés sur les cartes et un camembert dans le tableau Énergie. Pendant la bêta, la migration des adaptateurs ZHA est sécurisée, et le retrait de Neato est annulé.
image: /actualite-ha-dev/home-assistant-2025-11-beta/images/cover.png
cover_alt: 'Couverture : la bêta de Home Assistant 2025.11, novembre 2025'
date: 2025-10-29
section: actualite-ha-dev
cycle: 2025-11
version: '2025.11'
month: Novembre 2025
release_url: https://www.home-assistant.io/blog/2025/11/05/release-202511/
official_title: '2025.11: Pick, automate, and a slice of pie 🥧'
changelog_url: https://www.home-assistant.io/changelogs/core-2025.11/
contributors_url: https://contributors.home-assistant.io/blog/
tags:
- home-assistant
- beta
- canal-dev
- '2025.11'
seo:
  title: Bêta Home Assistant 2025.11 – sélecteur de cibles | XAV59213
  type: NewsArticle
---
La bêta **2025.11.0b0** a été publiée le **29 octobre 2025**, et la version stable est sortie le **5 novembre**, après **sept bêtas** (b0 à b6), dont **deux le jour de la sortie**. C’est l’un des cycles les plus calmes de l’année, avec une cinquantaine de changements entre les bêtas. Les notes officielles poursuivent l’objectif de **rendre les automatisations plus faciles à créer**.

<div class="ha-callout info" markdown="1">
**En bref**
- 🧪 **En test** : nouveau sélecteur de cibles, nouvelle boîte d’ajout des déclencheurs, conditions et actions, choix du nom affiché sur les cartes, camembert dans le tableau Énergie, progression des mises à jour, journaux plus efficaces sur Home Assistant OS.
- 🔁 **Pendant la bêta** : ancien service de notification Telegram déprécié (b1), retrait de Neato annulé (b2), migration des adaptateurs ZHA plus sûre (b4, b5), alerte sur *http.server_host* en Supervised (b6).
- ⚠️ **À vérifier** : état « supposé » des groupes, Asuswrt, LG webOS TV, Mealie, Motion Blinds, Mobile App, Nederlandse Spoorwegen, ONVIF, Oral-B, Renault, Traccar Server et Xbox.
</div>

## 🧪 Ce qui était en test

- Un **sélecteur de cibles** qui montre l’appareil et la pièce de chaque entité, et combien d’entités sont réellement visées quand on cible un étage ou une pièce.
- Une nouvelle **boîte d’ajout des déclencheurs, conditions et actions**, plus grande, en deux volets, avec des descriptions plus lisibles.
- Le choix du **nom affiché sur les cartes** : entité, appareil, pièce, étage, ou une combinaison.
- Un **camembert** pour le graphique d’énergie des appareils, et le total de la période affiché dans les cartes Énergie.
- La **progression des mises à jour** de Home Assistant et des add-ons, des **journaux qui ne sont plus écrits deux fois** sur le disque avec Home Assistant OS, et un tableau de bord Home encore plus intelligent.
- Neuf nouvelles intégrations, dont **Fing**, **Firefly III**, **OpenRGB** et **Nintendo Parental Controls**.

## 🔁 Ce qui a bougé d’une bêta à l’autre

**b1 (30 octobre).** L’**ancien service de notification de Telegram est déprécié** [#150720](https://github.com/home-assistant/core/pull/150720), le capteur restauré de Miele reprend sa valeur native plutôt qu’un texte [#152750](https://github.com/home-assistant/core/pull/152750), et le flux de configuration de Firefly III est corrigé [#155503](https://github.com/home-assistant/core/pull/155503).

**b2 et b3 (3 novembre).** Le **retrait de l’intégration Neato est annulé** [#155685](https://github.com/home-assistant/core/pull/155685). KNX lit de nouveau les températures minimale et maximale de ses thermostats configurés dans l’interface [#155682](https://github.com/home-assistant/core/pull/155682), les zones d’arrosage Shelly sont mieux identifiées sur les appareils endormis [#155514](https://github.com/home-assistant/core/pull/155514), et VeSync corrige le niveau de brumisation [#155697](https://github.com/home-assistant/core/pull/155697). La b3 corrige la reconnaissance de la langue pour la voix [#155738](https://github.com/home-assistant/core/pull/155738) et désactive la réparation sur les add-ons dépréciés [#155739](https://github.com/home-assistant/core/pull/155739).

**b4 (4 novembre).** Côté Zigbee, les chemins de port série en double sont corrigés et l’intégration USB liste toujours des chemins uniques [#155019](https://github.com/home-assistant/core/pull/155019). La **migration ZHA** gagne des étapes pour réessayer quand l’adaptateur est débranché [#155537](https://github.com/home-assistant/core/pull/155537), et la découverte d’une migration Thread vers Zigbee du ZBT-2 est réparée [#155735](https://github.com/home-assistant/core/pull/155735). Le panneau « sûreté » est renommé « sécurité » [#155795](https://github.com/home-assistant/core/pull/155795).

**b5 et b6 (5 novembre).** La migration ZHA affiche sa **progression** [#155764](https://github.com/home-assistant/core/pull/155764), Plugwise restaure l’état de ses thermostats [#155126](https://github.com/home-assistant/core/pull/155126), et le capteur d’énergie LG ThinQ passe en total croissant [#155816](https://github.com/home-assistant/core/pull/155816). La b6 crée une alerte contre l’usage de *http.server_host* sur les installations Supervised [#155837](https://github.com/home-assistant/core/pull/155837), permet au matériel de régler la puissance d’émission de ZHA [#155855](https://github.com/home-assistant/core/pull/155855), et renomme DALI Center en Sunricher DALI [#155865](https://github.com/home-assistant/core/pull/155865).

## ⚠️ Changements cassants annoncés

Les notes finales documentent un changement sur l’**état « supposé » des groupes** (un groupe passe en état supposé si au moins un membre l’est), et des changements pour **Asuswrt, LG webOS TV, Mealie, Motion Blinds, Mobile App, Nederlandse Spoorwegen, ONVIF, Oral-B, Renault, Traccar Server et Xbox**.

## 👩‍💻 Côté développeurs

Les notes de la version renvoient vers cinq billets du blog des développeurs :
- [le coordinateur de mise à jour peut être redéclenché](https://contributors.home-assistant.io/blog/2025/10/05/coordinator-retrigger/) ;
- [le filtre d’appareils est retiré du sélecteur de cibles](https://contributors.home-assistant.io/blog/2025/10/14/device-filter-removed-from-target-selector/) ;
- [changements de l’API des statistiques du recorder](https://contributors.home-assistant.io/blog/2025/10/16/recorder-statistics-api-changes/) ;
- [les traductions des services retirées de *get_services* et de */api/services*](https://contributors.home-assistant.io/blog/2025/10/24/service-web-api-changes/) ;
- [dépréciation de *TemperatureConverter.convert_interval*](https://contributors.home-assistant.io/blog/2025/11/04/convert-interval-deprecation/).

## 🧭 Pour le canal bêta

Le retrait de Neato annulé dans la b2 montre qu’un retrait annoncé peut encore être rattrapé pendant la bêta. Et si vous changez d’adaptateur Zigbee, les correctifs de migration de ce cycle valent la peine d’attendre la version stable.

<div class="ha-avis" markdown="1">
**💬 Mon avis**

Pour moi, le nouveau sélecteur de cibles évite enfin de se tromper entre trois entités qui s’appellent toutes « Plafonnier ». Et le choix du nom sur les cartes permet des tableaux de bord bien plus propres, sans renommer ses entités.
</div>

Comment trouvez-vous le nouveau sélecteur de cibles ? Dites-le-moi sur le forum.

<p class="ha-signature">— XAV59213</p>
