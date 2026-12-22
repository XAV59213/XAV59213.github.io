---
layout: ha-dev
title: 'Bêta Home Assistant 2025.8 : l’été de l’IA en test, AI Task et la batterie des aspirateurs en transition'
short_title: 'Bêta 2025.8 : AI Task et synthèse vocale en streaming'
description: 'La bêta de Home Assistant 2025.8 (30 juillet – 6 août 2025) en français : AI Task, synthèse vocale en streaming, suggestions par IA, six bêtas.'
excerpt_fr: 'La bêta 2025.8 teste AI Task, la synthèse vocale en streaming pour le Cloud et les boutons « Suggérer avec l’IA ». Six bêtas seulement, mais denses : les coordinateurs reçoivent leur entrée de configuration, et la batterie des aspirateurs commence sa dépréciation.'
image: /actualite-ha-dev/home-assistant-2025-8-beta/images/cover.png
cover_alt: 'Couverture : la bêta de Home Assistant 2025.8, août 2025'
date: 2025-07-30
section: actualite-ha-dev
cycle: 2025-8
version: '2025.8'
month: Août 2025
release_url: https://www.home-assistant.io/blog/2025/08/06/release-20258/
official_title: '2025.8: The summer of AI ☀️'
changelog_url: https://www.home-assistant.io/changelogs/core-2025.8/
contributors_url: https://contributors.home-assistant.io/blog/
tags:
- home-assistant
- beta
- canal-dev
- '2025.8'
seo:
  title: Bêta Home Assistant 2025.8 – AI Task, voix en streaming | XAV59213
  type: NewsArticle
---
La bêta **2025.8.0b0** a été publiée le **30 juillet 2025**, et la version stable est sortie le **6 août**, après **six bêtas** (b0 à b5), dont **deux le jour de la sortie**. C’est un cycle court en nombre de bêtas, mais dense : la b3 regroupe à elle seule **37 changements**. Les notes officielles l’intitulent « l’été de l’IA » : l’intelligence artificielle y est le sujet principal, toujours en option.

<div class="ha-callout info" markdown="1">
**En bref**
- 🧪 **En test** : intégration AI Task pour générer des données avec une IA, synthèse vocale en streaming pour Home Assistant Cloud, boutons « Suggérer avec l’IA », améliorations du tableau de bord Pièces, jours de la semaine dans le déclencheur horaire.
- 🔁 **Pendant la bêta** : *suggested_area* des appareils déprécié (b2), entrée de configuration passée à de nombreux coordinateurs, dont Météo-France (b3), batterie des aspirateurs dépréciée pour MQTT, Matter et Tuya (b4), entrées d’IA désactivées réactivées après migration (b4, b5).
- ⚠️ **À vérifier** : une longue liste de 19 intégrations, dont Matter, Tuya, Z-Wave, Roborock, Reolink, UniFi Protect et les modèles (templates).
</div>

## 🧪 Ce qui était en test

- **AI Task**, une nouvelle intégration pour **générer des données avec une IA** : on lui joint un fichier ou une caméra, et elle répond en texte ou en données structurées. Une entité AI Task par défaut se choisit dans **Paramètres › Système › Général**.
- La **synthèse vocale en streaming** pour Home Assistant Cloud (devenu depuis Home Assistant Link) : l’audio commence avant la fin de la réponse, utile avec une IA locale lente ou une longue annonce.
- Des boutons **« Suggérer avec l’IA »**, à activer, qui proposent un nom, une description, une catégorie et des étiquettes à l’enregistrement d’une automatisation ou d’un script.
- Des améliorations du **tableau de bord Pièces**, le pilotage des **membres d’un groupe**, les **jours de la semaine** dans le déclencheur horaire et le **flux d’énergie** dans le tableau Énergie.
- Six nouvelles intégrations, dont **OpenRouter**, **Uptime Kuma**, **Volvo** et **UISP airOS**.

## 🔁 Ce qui a bougé d’une bêta à l’autre

**b1 (31 juillet).** La nouvelle intégration Miele reçoit plusieurs correctifs (plaque à induction, lave-vaisselle) [#149706](https://github.com/home-assistant/core/pull/149706) [#149702](https://github.com/home-assistant/core/pull/149702) [#149710](https://github.com/home-assistant/core/pull/149710), les champs de l’intégration *template* sont tous traduits [#149692](https://github.com/home-assistant/core/pull/149692), et ESPHome ne sonde plus inutilement les appareils découverts par DHCP [#149713](https://github.com/home-assistant/core/pull/149713). Les intents passent en 2025.7.30 [#149678](https://github.com/home-assistant/core/pull/149678).

**b2 (4 août).** Après quatre jours sans bêta, la b2 **déprécie *DeviceEntry.suggested_area*** [#149730](https://github.com/home-assistant/core/pull/149730) et limite la pièce suggérée aux nouveaux appareils [#149758](https://github.com/home-assistant/core/pull/149758). Les modes de couleur des lampes Tuya sont corrigés [#149793](https://github.com/home-assistant/core/pull/149793), et Z-Wave gère mieux l’événement « pilote prêt » [#149879](https://github.com/home-assistant/core/pull/149879) et l’état de l’entrée de configuration [#149841](https://github.com/home-assistant/core/pull/149841). La classe d’appareil « humidité absolue » est traduite dans *template*, *random* et MQTT [#149814](https://github.com/home-assistant/core/pull/149814) [#149815](https://github.com/home-assistant/core/pull/149815) [#149818](https://github.com/home-assistant/core/pull/149818).

**b3 (5 août).** La plus grosse bêta du cycle : une série de correctifs passe explicitement l’entrée de configuration aux coordinateurs de nombreuses intégrations, pour supprimer un avertissement de dépréciation. **Météo-France** en fait partie [#149945](https://github.com/home-assistant/core/pull/149945), avec Hue, Broadlink, UniFi, AsusWRT et Fronius [#149941](https://github.com/home-assistant/core/pull/149941) [#149949](https://github.com/home-assistant/core/pull/149949) [#149952](https://github.com/home-assistant/core/pull/149952) [#149953](https://github.com/home-assistant/core/pull/149953) [#149954](https://github.com/home-assistant/core/pull/149954). Les volets en mode optimiste sont corrigés [#149962](https://github.com/home-assistant/core/pull/149962), tout comme les vitesses de ventilateur Tuya [#149971](https://github.com/home-assistant/core/pull/149971), et une réparation signale la dépréciation de *battery_level* pour les aspirateurs *template* [#149987](https://github.com/home-assistant/core/pull/149987).

**b4 et b5 (6 août).** La **batterie des aspirateurs** quitte l’entité : dépréciée pour MQTT [#149877](https://github.com/home-assistant/core/pull/149877), retirée des attributs de Matter et de Tuya [#150061](https://github.com/home-assistant/core/pull/150061) [#150086](https://github.com/home-assistant/core/pull/150086). Les entrées Anthropic, OpenAI puis Ollama désactivées par la migration vers les sous-entrées sont **réactivées** [#150098](https://github.com/home-assistant/core/pull/150098) [#150099](https://github.com/home-assistant/core/pull/150099) [#150105](https://github.com/home-assistant/core/pull/150105). Reolink vérifie ses micrologiciels toutes les 24 heures au lieu de 12 [#150095](https://github.com/home-assistant/core/pull/150095), et les fonctions sans argument utilisées avec *as_function* sont corrigées [#150062](https://github.com/home-assistant/core/pull/150062).

## ⚠️ Changements cassants annoncés

Les notes finales documentent des changements pour **19 intégrations** : ADB, Apple TV, Cambridge Audio, Ecovacs, Husqvarna Automower, LOOKin, **Matter**, Mediaroom, Miele, **Reolink**, **Roborock**, Roku, Snapcast, PlayStation 4, les **modèles (templates)**, **Tuya**, **UniFi Protect**, Whirlpool et **Z-Wave**.

## 👩‍💻 Côté développeurs

Les notes de la version renvoient vers cinq billets du blog des développeurs :
- [les propriétés de batterie des aspirateurs sont dépréciées](https://contributors.home-assistant.io/blog/2025/07/02/vacuum-battery-properties-deprecated/) ;
- [limite de fichiers ouverts dans les add-ons depuis Home Assistant OS 16](https://contributors.home-assistant.io/blog/2025/07/14/home-assistant-os-16-open-file-limit/) ;
- [l’état STANDBY des lecteurs multimédias est déprécié](https://contributors.home-assistant.io/blog/2025/07/16/media-player-standby-state-deprecated/) ;
- [nouvelles règles pour les helpers liés à l’appareil d’une autre intégration](https://contributors.home-assistant.io/blog/2025/07/18/updated-pattern-for-helpers-linking-to-devices/) ;
- [l’attribut *result* retiré de FlowResult](https://contributors.home-assistant.io/blog/2025/07/31/result-removed-from-flowresult/).

## 🧭 Pour le canal bêta

Avec 19 intégrations touchées par des changements cassants, ce cycle demandait de lire la liste avant la mise à jour. Si vous avez un aspirateur robot, préparez-vous : son niveau de batterie passe progressivement de l’attribut de l’aspirateur à un capteur séparé.

<div class="ha-avis" markdown="1">
**💬 Mon avis**

Pour moi, AI Task est l’ajout le plus intéressant de l’année côté IA, car il sert dans des automatisations concrètes, comme analyser l’image d’une caméra. Mais tout reste facultatif : sans IA configurée, rien ne change dans votre installation.
</div>

Vous avez essayé AI Task pendant la bêta ? Montrez-moi vos idées sur le forum.

<p class="ha-signature">— XAV59213</p>
