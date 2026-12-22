---
layout: ha-dev
title: 'Bêta Home Assistant 2025.10 : annuler et rétablir dans les automatisations, deux mots d’activation et un bip'
short_title: 'Bêta 2025.10 : annuler, rétablir et deux mots d’activation'
description: 'La bêta de Home Assistant 2025.10 (24 septembre – 1er octobre 2025) en français : annuler/rétablir, images avec AI Task, deux mots d’activation, huit bêtas.'
excerpt_fr: La bêta 2025.10 teste l’annulation et le rétablissement dans l’éditeur d’automatisations, la génération d’images avec AI Task, les entités suggérées et deux mots d’activation par assistant. Pendant la bêta, les anciennes versions de Spook sont bloquées, et ZHA parle d’« adaptateur ».
image: /actualite-ha-dev/home-assistant-2025-10-beta/images/cover.png
cover_alt: 'Couverture : la bêta de Home Assistant 2025.10, octobre 2025'
date: 2025-09-24
section: actualite-ha-dev
cycle: 2025-10
version: '2025.10'
month: Octobre 2025
release_url: https://www.home-assistant.io/blog/2025/10/01/release-202510/
official_title: '2025.10: Undo, redo, and draw me too'
changelog_url: https://www.home-assistant.io/changelogs/core-2025.10/
contributors_url: https://contributors.home-assistant.io/blog/
tags:
- home-assistant
- beta
- canal-dev
- '2025.10'
seo:
  title: Bêta Home Assistant 2025.10 – annuler, rétablir | XAV59213
  type: NewsArticle
---
La bêta **2025.10.0b0** a été publiée le **24 septembre 2025** au soir, et la version stable est sortie le **1er octobre**, après **huit bêtas** (b0 à b7), dont **deux le jour de la sortie**. Le cycle poursuit le chantier de l’**éditeur d’automatisations** commencé en septembre, et apporte deux nouveautés très concrètes pour la voix.

<div class="ha-callout info" markdown="1">
**En bref**
- 🧪 **En test** : panneau latéral redimensionnable, collage avec Ctrl+V, annuler et rétablir (75 étapes), bloc « répéter » simplifié, génération d’images avec AI Task, entités suggérées dans le tableau de bord Home, deux mots d’activation par assistant, bip de confirmation.
- 🔁 **Pendant la bêta** : Spook antérieur à la 4.0.0 bloqué (b1), pièce du satellite utilisée par Assist (b3), deux ajouts sur le monoxyde de carbone annulés (b5), ZHA remplace « radio » par « adaptateur » (b5, b6).
- ⚠️ **À vérifier** : ciblage par étiquettes dans les automatisations, HERE Travel Time, Home Connect, Shelly, Slide Local, SmartThings, Tibber, Zabbix, ZHA et ZhongHong.
</div>

## 🧪 Ce qui était en test

- Dans l’éditeur d’automatisations : un **panneau latéral redimensionnable**, le **collage avec Ctrl+V**, le retour du menu ⋮, et surtout **annuler et rétablir** jusqu’à 75 étapes (Ctrl+Z et Ctrl+Y).
- Un bloc **« répéter »** simplifié, qui couvrait jusque-là quatre usages dans un seul bloc.
- **AI Task génère des images**, après les données en 2025.8.
- Des **entités suggérées** dans le tableau de bord Home, choisies selon vos habitudes et l’heure de la journée.
- Côté voix : **deux mots d’activation et deux assistants** par assistant vocal, et un **bip** à la place de la phrase de confirmation quand l’action a lieu dans la pièce du satellite.
- Un dialogue d’informations revu pour les lecteurs multimédias, le zoom synchronisé dans l’historique, et onze nouvelles intégrations, dont **Portainer**, **SFTP Storage** et **Libre Hardware Monitor**.

## 🔁 Ce qui a bougé d’une bêta à l’autre

**b1 et b2 (25 septembre).** Les versions de **Spook antérieures à la 4.0.0 sont bloquées**, car elles cassaient Home Assistant [#152930](https://github.com/home-assistant/core/pull/152930). Quelques domaines de plus sont retirés des commandes courantes [#152927](https://github.com/home-assistant/core/pull/152927), ESPHome redemande l’authentification si le mot de passe est faux [#152911](https://github.com/home-assistant/core/pull/152911), et Roborock gère un utilisateur sans carte [#152752](https://github.com/home-assistant/core/pull/152752). La b2 retire des capteurs dépréciés d’Alexa Devices [#151230](https://github.com/home-assistant/core/pull/151230).

**b3 et b4 (26 septembre).** **Assist utilise la pièce de l’entité satellite** dans son pipeline [#153017](https://github.com/home-assistant/core/pull/153017), ce qui sert au nouveau bip de confirmation. ZHA ignore la découverte d’une entrée existante [#152984](https://github.com/home-assistant/core/pull/152984), ESPHome transmet sa découverte à l’add-on Z-Wave JS [#153004](https://github.com/home-assistant/core/pull/153004), et Comelit SimpleHome accepte un code PIN qui commence par 0 [#152983](https://github.com/home-assistant/core/pull/152983). La b4 ne contient qu’une mise à jour de l’image de base [#153064](https://github.com/home-assistant/core/pull/153064).

**b5 (30 septembre).** Les chargeurs Shelly EV gagnent leurs capteurs [#152722](https://github.com/home-assistant/core/pull/152722), et un capteur d’énergie consommée est ajouté aux composants Shelly *pm1* et *switch* [#153053](https://github.com/home-assistant/core/pull/153053). Deux changements sur le **monoxyde de carbone** (l’unité mg/m³ et le commentaire sur le facteur de conversion) sont **annulés** [#153196](https://github.com/home-assistant/core/pull/153196) [#153195](https://github.com/home-assistant/core/pull/153195). Workday corrige l’exclusion des jours fériés facultatifs [#153082](https://github.com/home-assistant/core/pull/153082), Konnected est marqué « ancien » [#153193](https://github.com/home-assistant/core/pull/153193), et ZHA commence à remplacer « radio » par « adaptateur » [#153206](https://github.com/home-assistant/core/pull/153206).

**b6 et b7 (1er octobre).** L’installation de micrologiciel des clés Connect est plus rapide [#153012](https://github.com/home-assistant/core/pull/153012), ZHA termine le changement de vocabulaire [#153234](https://github.com/home-assistant/core/pull/153234) et permet de choisir « aucun » contrôle de flux [#153235](https://github.com/home-assistant/core/pull/153235). WLED et ESPHome gagnent une plateforme d’analyses [#153258](https://github.com/home-assistant/core/pull/153258) [#153311](https://github.com/home-assistant/core/pull/153311), et les gabarits de configuration Bayesian sont corrigés [#153289](https://github.com/home-assistant/core/pull/153289). La b7 met à jour les intents [#153340](https://github.com/home-assistant/core/pull/153340) et évite la double découverte des appareils Shelly [#153343](https://github.com/home-assistant/core/pull/153343).

## ⚠️ Changements cassants annoncés

Les notes finales documentent un changement sur le **ciblage par étiquettes** dans les automatisations et scripts, et des changements pour **HERE Travel Time, Home Connect, Shelly, Slide Local, SmartThings, Tibber, Zabbix, ZHA et ZhongHong**.

## 👩‍💻 Côté développeurs

Les notes de la version renvoient vers deux billets du blog des développeurs :
- [l’argument *hass* des helpers de services est déprécié](https://contributors.home-assistant.io/blog/2025/09/22/deprecate-hass-argument-service-helpers/) ;
- [une API améliorée pour enregistrer les services d’entités des plateformes](https://contributors.home-assistant.io/blog/2025/09/25/entity-services-api-changes/).

## 🧭 Pour le canal bêta

Le blocage de Spook dès la b1 rappelle que les intégrations personnalisées sont les premières à casser pendant une bêta. Avant de passer sur une bêta, vérifiez les mises à jour de vos intégrations HACS.

<div class="ha-avis" markdown="1">
**💬 Mon avis**

Pour moi, annuler et rétablir dans l’éditeur d’automatisations est la petite fonction qu’on attendait depuis longtemps. Les deux mots d’activation, eux, permettent par exemple d’avoir un assistant local et un assistant avec IA sur le même appareil.
</div>

Vous avez configuré deux mots d’activation pendant la bêta ? Racontez-moi sur le forum.

<p class="ha-signature">— XAV59213</p>
