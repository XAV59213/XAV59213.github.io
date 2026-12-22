---
layout: ha-dev
title: 'Bêta Home Assistant 2025.12 : Labs ouvre ses portes, les déclencheurs par usage en aperçu et la fin du 32 bits'
short_title: 'Bêta 2025.12 : Labs et déclencheurs par usage'
description: 'La bêta de Home Assistant 2025.12 (26 novembre – 3 décembre 2025) en français : Labs, déclencheurs par usage, puissance et eau dans le tableau Énergie, dix bêtas.'
excerpt_fr: 'La bêta 2025.12 inaugure Home Assistant Labs et met en aperçu les déclencheurs et conditions par usage. Le tableau Énergie gagne la puissance en temps réel et les sous-compteurs d’eau. C’est aussi la fin de Core, Supervised et du 32 bits. Pour nous : un nouvel état Météo-France.'
image: /actualite-ha-dev/home-assistant-2025-12-beta/images/cover.png
cover_alt: 'Couverture : la bêta de Home Assistant 2025.12, décembre 2025'
date: 2025-11-26
section: actualite-ha-dev
cycle: 2025-12
version: '2025.12'
month: Décembre 2025
release_url: https://www.home-assistant.io/blog/2025/12/03/release-202512/
official_title: '2025.12: Triggering the holidays 🎄'
changelog_url: https://www.home-assistant.io/changelogs/core-2025.12/
contributors_url: https://contributors.home-assistant.io/blog/
tags:
- home-assistant
- beta
- canal-dev
- '2025.12'
seo:
  title: Bêta Home Assistant 2025.12 – Labs, déclencheurs | XAV59213
  type: NewsArticle
---
La bêta **2025.12.0b0** a été publiée le **26 novembre 2025**, et la version stable est sortie le **3 décembre**, après **dix bêtas** (b0 à b9), dont **trois le jour de la sortie**. La dernière version de l’année ouvre un nouvel espace, **Home Assistant Labs**, pour tester des fonctions abouties mais encore susceptibles de changer. Elle marque aussi la **fin de la prise en charge** des installations Core et Supervised et des systèmes 32 bits, annoncée six mois plus tôt.

<div class="ha-callout info" markdown="1">
**En bref**
- 🧪 **En test** : Home Assistant Labs, déclencheurs et conditions par usage (en aperçu dans Labs), tableau de bord par défaut pour tout le système, réorganisation des pièces et étages, annuler et rétablir dans l’éditeur de tableaux de bord, puissance et eau dans le tableau Énergie.
- 🔁 **Pendant la bêta** : déclencheurs de climatisation ajoutés (b1), déclencheurs de volets retirés (b3), nouvel état Météo-France « Brouillard dense givrant » (b4), formation de réseau ZHA corrigée (b6), déclencheur d’occupation revu (b5, b7).
- ⚠️ **À vérifier** : la fin de Core, Supervised et du 32 bits, Hive, les modèles (templates), go2rtc, UniFi Protect et Xbox.
</div>

## 🧪 Ce qui était en test

- **Home Assistant Labs**, un espace pour activer des fonctions **testées et fonctionnelles**, mais qui peuvent encore changer, voire disparaître, selon les retours.
- Les **déclencheurs et conditions par usage**, en aperçu dans Labs : « quand une lumière s’allume » plutôt qu’un changement d’état technique, sur le modèle des actions lisibles arrivées en 2024.
- Un **tableau de bord par défaut** réglé pour tout le système (avec un choix personnel possible dans le profil), la **réorganisation des pièces et des étages**, et **annuler / rétablir** dans l’éditeur de tableaux de bord. Le tableau de bord Pièces expérimental se fond dans **Home**.
- Dans le tableau **Énergie** : la **puissance en temps réel**, les **sous-compteurs d’eau** et une carte Sankey pour l’eau, et une nouvelle mise en page.
- Une interface de débogage pour voir **ce qui est envoyé à l’IA** pendant une conversation, l’ajout d’entités aux widgets Android, et quatorze nouvelles intégrations, dont **Google Weather**, **Google Air Quality**, **Philips Hue BLE** et **Backblaze B2**.

## 🔁 Ce qui a bougé d’une bêta à l’autre

**b1 et b2 (27 novembre).** Les déclencheurs par usage gagnent « **a commencé à refroidir** » et « **a commencé à déshumidifier** » pour les climatiseurs [#156945](https://github.com/home-assistant/core/pull/156945). Les valeurs électriques brutes de Tuya sont mieux lues [#157039](https://github.com/home-assistant/core/pull/157039), et l’agent de conversation par défaut garde les appels d’outils dans son historique [#157377](https://github.com/home-assistant/core/pull/157377). La b2 recharge les modèles quand l’aperçu Labs des nouveaux déclencheurs est activé [#157368](https://github.com/home-assistant/core/pull/157368), et corrige des adresses MAC mélangées entre appareils WLED [#155491](https://github.com/home-assistant/core/pull/155491).

**b3 (1er décembre).** Une bêta de 43 changements. Les **déclencheurs de volets sont retirés** de l’aperçu [#157621](https://github.com/home-assistant/core/pull/157621), et la configuration utilisateur est de nouveau chargée au redémarrage [#157616](https://github.com/home-assistant/core/pull/157616). Les nouvelles installations reçoivent des icônes de pièces par défaut [#157619](https://github.com/home-assistant/core/pull/157619), une entité MQTT peut de nouveau être renommée [#157540](https://github.com/home-assistant/core/pull/157540), et UniFi Protect n’affiche plus d’avertissements RTSP quand ils sont désactivés [#157516](https://github.com/home-assistant/core/pull/157516).

**b4 et b5 (2 décembre).** Pour nous : **Météo-France** ajoute l’état « **Brouillard dense givrant** » [#157627](https://github.com/home-assistant/core/pull/157627). Une longue série de correctifs précise le type d’intégration de dizaines d’intégrations, dont ZHA, Matter et Nuki Bridge [#157656](https://github.com/home-assistant/core/pull/157656) [#157657](https://github.com/home-assistant/core/pull/157657) [#157683](https://github.com/home-assistant/core/pull/157683). L’aperçu est renommé « déclencheurs et conditions par usage » [#157717](https://github.com/home-assistant/core/pull/157717), et le socket go2rtc est créé dans un dossier temporaire [#157742](https://github.com/home-assistant/core/pull/157742). La b5 ajoute des déclencheurs pour les capteurs d’occupation [#157631](https://github.com/home-assistant/core/pull/157631) et met à jour les intents [#157758](https://github.com/home-assistant/core/pull/157758).

**b6 à b9 (2 et 3 décembre).** La **formation de réseau ZHA** est corrigée [#157769](https://github.com/home-assistant/core/pull/157769), et les appareils orphelins sont de nouveau supprimés au démarrage d’une intégration [#155900](https://github.com/home-assistant/core/pull/155900). Le déclencheur d’occupation vérifie l’occupation plutôt que la présence [#157791](https://github.com/home-assistant/core/pull/157791), la réparation « disque presque plein » renvoie vers la page Stockage [#157786](https://github.com/home-assistant/core/pull/157786), et des liens « en savoir plus » et de retour d’expérience sont ajoutés à l’aperçu des déclencheurs par usage [#157830](https://github.com/home-assistant/core/pull/157830).

## ⚠️ Changements cassants annoncés

Le changement principal : après six mois de dépréciation, **Core, Supervised et les architectures 32 bits** (i386, armhf, armv7) ne sont plus prises en charge et ne reçoivent plus de mises à jour, y compris de sécurité. Les notes finales documentent aussi des changements pour **Hive, les modèles (templates), go2rtc, UniFi Protect et Xbox**.

## 👩‍💻 Côté développeurs

Les notes de la version renvoient vers huit billets du blog des développeurs :
- [gestion d’erreur OAuth2 sans connexion à Internet](https://contributors.home-assistant.io/blog/2025/11/05/config-entry-oauth2-error-handling/) ;
- [le champ *capability_attributes* retiré de CalculatedState](https://contributors.home-assistant.io/blog/2025/11/10/calculated-state-capability-attributes-removed/) ;
- [le coordinateur de données gère *Retry After*](https://contributors.home-assistant.io/blog/2025/11/17/retry-after-update-failed/) ;
- [présentation de Labs pour les développeurs](https://contributors.home-assistant.io/blog/2025/11/20/labs-preview-features/) ;
- [les boutons d’identification d’appareil passent en catégorie diagnostic](https://contributors.home-assistant.io/blog/2025/11/21/identify-buttons-diagnostic-category/) ;
- [un rappel d’état pour les abonnements MQTT](https://contributors.home-assistant.io/blog/2025/11/23/mqtt-subscribe-wait/) ;
- [la sérialisation des données Store dans un thread devient facultative](https://contributors.home-assistant.io/blog/2025/11/25/storage-helper-opt-in-serialize-in-executor/) ;
- [des espaces réservés dans les traductions des actions](https://contributors.home-assistant.io/blog/2025/11/27/service-translation-placeholders/).

## 🧭 Pour le canal bêta

Avec Labs, une partie des tests se fait désormais aussi sur la version stable, en activant un aperçu. Les déclencheurs par usage ont été retouchés dans presque toutes les bêtas, et les déclencheurs de volets ont été retirés en cours de route : c’est exactement ce que Labs prévoit.

<div class="ha-avis" markdown="1">
**💬 Mon avis**

Pour moi, les déclencheurs par usage sont le début d’un éditeur d’automatisations bien plus simple pour les débutants. Et si votre Home Assistant tourne encore sur une installation Supervised ou en 32 bits, cette version est le moment de migrer.
</div>

Vous avez activé l’aperçu des déclencheurs par usage ? Dites-moi sur le forum ce que vous en pensez.

<p class="ha-signature">— XAV59213</p>
