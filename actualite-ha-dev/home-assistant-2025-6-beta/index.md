---
layout: ha-dev
title: 'Bêta Home Assistant 2025.6 : seize jours de bêta, des sélecteurs revus et le graphe Bluetooth'
short_title: 'Bêta 2025.6 : sélecteurs revus et graphe Bluetooth'
description: 'La bêta de Home Assistant 2025.6 (26 mai – 11 juin 2025) en français : sélecteurs, graphe Bluetooth, fin annoncée de Core, Supervised et 32 bits, dix bêtas.'
excerpt_fr: 'La bêta 2025.6 dure seize jours, une semaine de plus que d’habitude. Elle teste les nouveaux sélecteurs, le graphe des connexions Bluetooth et annonce la fin de Core, Supervised et du 32 bits. Pendant la bêta : Amazon Devices devient Alexa Devices.'
image: /actualite-ha-dev/home-assistant-2025-6-beta/images/cover.png
cover_alt: 'Couverture : la bêta de Home Assistant 2025.6, juin 2025'
date: 2025-05-26
section: actualite-ha-dev
cycle: 2025-6
version: '2025.6'
month: Juin 2025
release_url: https://www.home-assistant.io/blog/2025/06/11/release-20256/
official_title: '2025.6: Getting picky about Bluetooth'
changelog_url: https://www.home-assistant.io/changelogs/core-2025.6/
contributors_url: https://contributors.home-assistant.io/blog/
tags:
- home-assistant
- beta
- canal-dev
- '2025.6'
seo:
  title: Bêta Home Assistant 2025.6 – sélecteurs, Bluetooth | XAV59213
  type: NewsArticle
---
La bêta **2025.6.0b0** a été publiée le **26 mai 2025** au soir, et la version stable est sortie le **11 juin**, après **dix bêtas** (b0 à b9). Ce cycle a duré **seize jours** : les notes officielles expliquent que la version arrive « une semaine plus tard que d’habitude », avec une semaine de plus pour peaufiner et tester. Entre la b5 (4 juin) et la b6 (10 juin), il n’y a eu aucune bêta pendant six jours, puis la b6 a regroupé à elle seule **57 changements**.

<div class="ha-callout info" markdown="1">
**En bref**
- 🧪 **En test** : tous les sélecteurs (appareils, pièces, étiquettes…) alignés sur le nouveau sélecteur d’entités, graphe des connexions Bluetooth, tableau de bord Pièces retouché, regroupement des lecteurs multimédias, barre latérale améliorée.
- 🔁 **Pendant la bêta** : une série d’intégrations anciennes dépréciées (b2 à b5), température Freebox en mesure (b5), Amazon Devices renommé Alexa Devices (b8), helpers qui suivent les changements de leur entité source (b8, b9).
- ⚠️ **À vérifier** : Met Office, et surtout l’annonce de fin des méthodes d’installation **Core** et **Supervised** et des systèmes **32 bits**.
</div>

## 🧪 Ce qui était en test

- Le nouveau sélecteur d’entités de la 2025.5 étendu à **tous les sélecteurs** : pièces, catégories, étages, étiquettes, utilisateurs et appareils, avec les logos des fabricants.
- Un **graphe des connexions Bluetooth** qui montre les appareils reliés directement ou via un proxy, et ceux qui sont à portée.
- Le **tableau de bord Pièces** expérimental retouché, avec une section « Actions » pour les scripts, automatisations et scènes.
- Le **regroupement des lecteurs multimédias** depuis leur carte, une barre latérale améliorée, et la réinitialisation des identifiants d’entités.
- La **dépréciation des méthodes d’installation Core et Supervised** et des architectures **32 bits** (i386, armhf, armv7), avec une réparation affichée aux installations concernées. Selon les notes, elles restent prises en charge jusqu’à la 2025.12.
- Sept nouvelles intégrations, dont **Alexa Devices**, **Immich** et **Paperless-ngx**.

## 🔁 Ce qui a bougé d’une bêta à l’autre

**b1 et b2 (27 et 28 mai).** L’écran de confirmation après la découverte USB d’une clé Z-Wave disparaît [#145682](https://github.com/home-assistant/core/pull/145682), et deux capteurs Matter sont revus [#145711](https://github.com/home-assistant/core/pull/145711) [#145713](https://github.com/home-assistant/core/pull/145713). La b2 lance une vague de **dépréciations** d’intégrations anciennes : dlib, GStreamer, Pandora, LIRC et Keyboard [#145767](https://github.com/home-assistant/core/pull/145767) [#145768](https://github.com/home-assistant/core/pull/145768) [#145785](https://github.com/home-assistant/core/pull/145785) [#145797](https://github.com/home-assistant/core/pull/145797) [#145805](https://github.com/home-assistant/core/pull/145805). Immich gagne la navigation par collections [#145734](https://github.com/home-assistant/core/pull/145734), et les intents passent en 2025.5.28 [#145816](https://github.com/home-assistant/core/pull/145816).

**b3 à b5 (30 mai – 4 juin).** TensorFlow, Decora, SMS, Snips, Eddystone et hddtemp rejoignent la liste des intégrations dépréciées [#145806](https://github.com/home-assistant/core/pull/145806) [#145807](https://github.com/home-assistant/core/pull/145807) [#145847](https://github.com/home-assistant/core/pull/145847) [#145784](https://github.com/home-assistant/core/pull/145784) [#145833](https://github.com/home-assistant/core/pull/145833) [#145850](https://github.com/home-assistant/core/pull/145850). Reolink se rabat sur la commande de téléchargement pour la lecture [#145842](https://github.com/home-assistant/core/pull/145842), et la suppression d’appareils pendant une migration Z-Wave est corrigée [#145867](https://github.com/home-assistant/core/pull/145867). Pour nous : les **capteurs de température Freebox** passent en classe d’état « mesure », utile pour les statistiques [#146074](https://github.com/home-assistant/core/pull/146074).

**b6 (10 juin).** La plus grosse bêta du cycle. Reolink économise la batterie des caméras [#145452](https://github.com/home-assistant/core/pull/145452), *switch_as_x* suit correctement l’identifiant d’entité [#146386](https://github.com/home-assistant/core/pull/146386), et le helper dérivé gère les changements de son entité source [#146407](https://github.com/home-assistant/core/pull/146407). L’unité de concentration de CO d’OpenWeatherMap est corrigée [#146403](https://github.com/home-assistant/core/pull/146403), et Spotify perd sa découverte zeroconf [#146213](https://github.com/home-assistant/core/pull/146213).

**b7 à b9 (11 juin).** Le calendrier juif se met de nouveau à jour [#146465](https://github.com/home-assistant/core/pull/146465), et les intents passent en 2025.6.10 [#146491](https://github.com/home-assistant/core/pull/146491). La b8 corrige les délais *delay_on* et *delay_off* qui redémarraient à chaque nouveau déclenchement [#145050](https://github.com/home-assistant/core/pull/145050), **renomme Amazon Devices en Alexa Devices** [#146362](https://github.com/home-assistant/core/pull/146362), et fait suivre les changements d’entité source aux helpers history_stats, intégrale, seuil, tendance, statistiques et compteur de services publics [#146521](https://github.com/home-assistant/core/pull/146521) [#146522](https://github.com/home-assistant/core/pull/146522) [#146524](https://github.com/home-assistant/core/pull/146524) [#146525](https://github.com/home-assistant/core/pull/146525) [#146526](https://github.com/home-assistant/core/pull/146526) [#146523](https://github.com/home-assistant/core/pull/146523). La b9 fait de même pour les hygrostats et thermostats génériques [#146538](https://github.com/home-assistant/core/pull/146538) [#146541](https://github.com/home-assistant/core/pull/146541), et la réparation de dépréciation vérifie désormais l’architecture [#146537](https://github.com/home-assistant/core/pull/146537).

## ⚠️ Changements cassants annoncés

Les notes finales ne documentent qu’un changement cassant d’intégration, pour **Met Office**. Le vrai point d’attention est ailleurs : la **fin annoncée des installations Core et Supervised et des systèmes 32 bits**, expliquée dans un [billet dédié](https://www.home-assistant.io/blog/2025/05/22/deprecating-core-and-supervised-installation-methods-and-32-bit-systems/).

## 👩‍💻 Côté développeurs

Les notes de la version renvoient vers deux billets du blog des développeurs :
- [les traductions d’icônes acceptent des plages de valeurs](https://contributors.home-assistant.io/blog/2025/05/22/range-based-icons/) ;
- [les classes d’appareils des capteurs ont une précision d’affichage par défaut](https://contributors.home-assistant.io/blog/2025/05/26/sensor-default-display-precision/).

## 🧭 Pour le canal bêta

Une semaine sans bêta, puis une bêta de 57 changements et trois autres le jour de la sortie : ce cycle n’a pas suivi le rythme habituel. Si votre installation tourne en Supervised ou sur un Raspberry Pi en 32 bits, regardez vos réparations après la mise à jour.

<div class="ha-avis" markdown="1">
**💬 Mon avis**

Pour moi, l’annonce sur Core, Supervised et le 32 bits est l’information à retenir de ce cycle, bien plus que les nouveautés. Si vous êtes concerné, prévoyez la migration vers Home Assistant OS ou Container sans attendre la 2025.12.
</div>

Vous avez reçu la réparation sur la méthode d’installation ? Parlons-en sur le forum.

<p class="ha-signature">— XAV59213</p>
