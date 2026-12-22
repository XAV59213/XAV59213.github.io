---
layout: ha-dev
title: 'Bêta Home Assistant 2025.7 : Assist pose les questions, et les sous-entrées d’intégrations testées en migration'
short_title: 'Bêta 2025.7 : Assist pose les questions'
description: 'La bêta de Home Assistant 2025.7 (25 juin – 2 juillet 2025) en français : Assist qui pose des questions, sous-entrées d’intégrations, correctifs des dix bêtas.'
excerpt_fr: La bêta 2025.7 teste un Assist qui pose lui-même des questions, une carte Pièce redessinée et les sous-entrées d’intégrations. Pendant la bêta, la migration des intégrations d’IA vers ces sous-entrées est corrigée à plusieurs reprises, et Météo-France est rectifié.
image: /actualite-ha-dev/home-assistant-2025-7-beta/images/cover.png
cover_alt: 'Couverture : la bêta de Home Assistant 2025.7, juillet 2025'
date: 2025-06-25
section: actualite-ha-dev
cycle: 2025-7
version: '2025.7'
month: Juillet 2025
release_url: https://www.home-assistant.io/blog/2025/07/02/release-20257/
official_title: '2025.7: That''s the question'
changelog_url: https://www.home-assistant.io/changelogs/core-2025.7/
contributors_url: https://contributors.home-assistant.io/blog/
tags:
- home-assistant
- beta
- canal-dev
- '2025.7'
seo:
  title: Bêta Home Assistant 2025.7 – Assist pose les questions | XAV59213
  type: NewsArticle
---
La bêta **2025.7.0b0** a été publiée le **25 juin 2025** au soir, et la version stable est sortie le **2 juillet**, après **dix bêtas** (b0 à b9), dont **deux le jour de la sortie**. Après le cycle inhabituel de juin, Home Assistant revient au rythme du premier mercredi du mois. Les notes officielles mettent en avant un **Assist qui pose les questions**, et l’arrivée des **sous-entrées d’intégrations**.

<div class="ha-callout info" markdown="1">
**En bref**
- 🧪 **En test** : action pour qu’Assist pose une question et traite la réponse, carte Pièce redessinée, vue d’ensemble du tableau de bord Pièces, sous-entrées d’intégrations, page d’intégration repensée, éditeurs de code en plein écran.
- 🔁 **Pendant la bêta** : migrations des intégrations d’IA vers les sous-entrées corrigées (b1, b2, b6), l’ancien contrôleur Z-Wave n’est plus réinitialisé lors d’une migration (b2), « Ciel clair » de Météo-France corrigé (b6).
- ⚠️ **À vérifier** : Google Calendar, Meater, Miele et Plex Media Server.
</div>

## 🧪 Ce qui était en test

- Une action qui permet à **Assist de poser une question** depuis une automatisation, puis d’agir selon la réponse. Les réponses attendues peuvent être apprises par Speech-to-Phrase, pour des conversations entièrement locales, et un blueprint « oui / non » est fourni.
- Une **carte Pièce redessinée** et une meilleure vue d’ensemble du tableau de bord Pièces.
- Les **sous-entrées d’intégrations** : une seule entrée garde vos identifiants, et chaque agent ou service devient une sous-entrée. Elles concernent d’abord Anthropic, Google Generative AI, MQTT, Ollama, OpenAI Conversation et Telegram Bot.
- Une **page d’intégration** repensée qui affiche les appareils et services de chaque entrée, des **éditeurs de code en plein écran** et une création de tableau de bord simplifiée.
- Quatre nouvelles intégrations, dont **PlayStation Network**.

## 🔁 Ce qui a bougé d’une bêta à l’autre

**b1 (26 juin).** Une bêta de 31 changements, surtout pour les intégrations d’IA migrées : titres par défaut pour les entrées Google Generative AI, Claude et Ollama migrées [#147551](https://github.com/home-assistant/core/pull/147551) [#147598](https://github.com/home-assistant/core/pull/147598) [#147599](https://github.com/home-assistant/core/pull/147599), bon modèle pour OpenAI [#147575](https://github.com/home-assistant/core/pull/147575). La lecture de la synthèse vocale et des médias locaux en DLNA est corrigée [#134903](https://github.com/home-assistant/core/pull/134903), tout comme l’envoi de commandes aux aspirateurs Matter [#147567](https://github.com/home-assistant/core/pull/147567). La migration d’un réseau Z-Wave supprime les anciennes routes [#147568](https://github.com/home-assistant/core/pull/147568).

**b2 à b4 (27 et 28 juin).** L’ancien contrôleur Z-Wave **n’est plus réinitialisé en usine pendant une migration** [#147576](https://github.com/home-assistant/core/pull/147576), et le ZBT-1 et le Yellow se configurent en Zigbee ou Thread sans accès à Internet [#147549](https://github.com/home-assistant/core/pull/147549). Les migrations de Google Generative AI, OpenAI, Anthropic et Ollama sont rendues « propres » [#147625](https://github.com/home-assistant/core/pull/147625) [#147627](https://github.com/home-assistant/core/pull/147627) [#147629](https://github.com/home-assistant/core/pull/147629) [#147630](https://github.com/home-assistant/core/pull/147630). La b3 ajoute des classes d’état aux capteurs DSMR [#147633](https://github.com/home-assistant/core/pull/147633) et retire l’intégration dweet.io [#147645](https://github.com/home-assistant/core/pull/147645). La b4 réduit le délai d’inactivité des flux HLS pour économiser la batterie des caméras [#147728](https://github.com/home-assistant/core/pull/147728).

**b5 et b6 (30 juin et 1er juillet).** Les traceurs BLE d’une personne sont mieux pris en compte hors de la zone Maison [#138475](https://github.com/home-assistant/core/pull/138475), et le comportement booléen de l’intégration REST est préservé après son passage à aiohttp [#147738](https://github.com/home-assistant/core/pull/147738). Pour nous : la condition « **Ciel clair** » de **Météo-France** est de nouveau correctement associée [#146965](https://github.com/home-assistant/core/pull/146965). La b6 corrige encore les migrations de configuration des intégrations d’IA [#147856](https://github.com/home-assistant/core/pull/147856) [#147857](https://github.com/home-assistant/core/pull/147857) [#147858](https://github.com/home-assistant/core/pull/147858) [#147859](https://github.com/home-assistant/core/pull/147859).

**b7 à b9 (1er et 2 juillet).** Le capteur de nom de station de Met Office est corrigé [#145500](https://github.com/home-assistant/core/pull/145500), Alexa Devices gère un mauvais choix de pays [#147914](https://github.com/home-assistant/core/pull/147914), et Nord Pool gère davantage d’erreurs [#147937](https://github.com/home-assistant/core/pull/147937). Ollama est découpé en entités et migre le choix du modèle vers une sous-entrée [#147769](https://github.com/home-assistant/core/pull/147769) [#147944](https://github.com/home-assistant/core/pull/147944), et Z-Wave JS remplace le mot « contrôleur » par « adaptateur » [#147955](https://github.com/home-assistant/core/pull/147955). Shelly ouvre une réparation quand le WebSocket sortant est activé sur un appareil RPC non endormi [#147901](https://github.com/home-assistant/core/pull/147901).

## ⚠️ Changements cassants annoncés

Les notes finales documentent des changements pour **Google Calendar, Meater, Miele et Plex Media Server**.

## 👩‍💻 Côté développeurs

Les notes de la 2025.7 ne renvoient vers aucun billet du blog des développeurs. Le seul billet de cette période, sur la [dépréciation des propriétés de batterie des aspirateurs](https://contributors.home-assistant.io/blog/2025/07/02/vacuum-battery-properties-deprecated/), est publié le jour de la sortie et cité dans les notes de la 2025.8.

## 🧭 Pour le canal bêta

Les migrations automatiques vers les sous-entrées ont été retouchées dans trois bêtas. Si vous utilisez un agent d’IA ou Telegram Bot, vérifiez après la mise à jour que vos entrées et vos automatisations pointent toujours vers le bon agent.

<div class="ha-avis" markdown="1">
**💬 Mon avis**

Pour moi, l’action qui permet à Assist de poser une question ouvre beaucoup d’idées d’automatisations, et le blueprint « oui / non » permet de s’y mettre sans écrire de YAML. Les sous-entrées, elles, rangent enfin les intégrations qui partagent un même compte.
</div>

Vous avez fait poser une question à Assist pendant la bêta ? Partagez votre automatisation sur le forum.

<p class="ha-signature">— XAV59213</p>
