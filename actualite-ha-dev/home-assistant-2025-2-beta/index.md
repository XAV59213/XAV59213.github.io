---
layout: ha-dev
title: 'Bêta Home Assistant 2025.2 : les sauvegardes encore peaufinées, Google Drive, OneDrive et un téléphone qui sonne'
short_title: 'Bêta 2025.2 : Google Drive, OneDrive et téléphone analogique'
description: 'La bêta de Home Assistant 2025.2 (29 janvier – 5 février 2025) en français : sauvegardes Google Drive et OneDrive, voix, treize bêtas, changements cassants.'
excerpt_fr: 'La bêta 2025.2 reprend les sauvegardes : non chiffrées au choix, planification avancée, Google Drive et OneDrive. Assist peut appeler un téléphone analogique. Treize bêtas, dont trois le jour de la sortie, ajustent surtout les noms de fichiers et OneDrive.'
image: /actualite-ha-dev/home-assistant-2025-2-beta/images/cover.png
cover_alt: 'Couverture : la bêta de Home Assistant 2025.2, février 2025'
date: 2025-01-29
section: actualite-ha-dev
cycle: 2025-2
version: '2025.2'
month: Février 2025
release_url: https://www.home-assistant.io/blog/2025/02/05/release-20252/
official_title: '2025.2: Iterating on backups'
changelog_url: https://www.home-assistant.io/changelogs/core-2025.2/
contributors_url: https://contributors.home-assistant.io/blog/
tags:
- home-assistant
- beta
- canal-dev
- '2025.2'
seo:
  title: Bêta Home Assistant 2025.2 – Google Drive, OneDrive | XAV59213
  type: NewsArticle
---
La bêta **2025.2.0b0** a été publiée le **29 janvier 2025**, et la version stable est sortie le **5 février**, après **treize bêtas** (b0 à b12), dont **trois le jour même de la sortie**. C’est le cycle de bêta le plus long de ce début d’année. Après la refonte de janvier, les notes officielles l’annoncent clairement : cette version est « une fois encore » consacrée aux **sauvegardes**, d’après les retours de la communauté.

<div class="ha-callout info" markdown="1">
**En bref**
- 🧪 **En test** : sauvegardes non chiffrées par emplacement, heure et planification avancée, sauvegarde avant mise à jour, Google Drive et OneDrive, appel d’un téléphone analogique, annonces vocales dans toute la maison.
- 🔁 **Pendant la bêta** : noms de fichiers de sauvegarde lisibles (b3, b4, b10), OneDrive change de bibliothèque (b8), fuite mémoire du coordinateur de données corrigée (b10).
- ⚠️ **À vérifier** : Ecovacs, Home Connect, IMGW-PIB, KNX, Litter-Robot, MQTT et Pentair ScreenLogic.
</div>

## 🧪 Ce qui était en test

- Des **sauvegardes non chiffrées**, au choix pour chaque emplacement, et le téléchargement d’une sauvegarde en clair.
- Le choix de **l’heure** des sauvegardes, une **planification avancée**, et le retour de la **sauvegarde avant mise à jour** de Home Assistant et des add-ons.
- Les premières intégrations qui stockent les sauvegardes sur **Google Drive** et **Microsoft OneDrive**.
- Côté voix : Home Assistant peut **appeler un téléphone analogique** pour lui dire un message, une **annonce** peut partir vers tous les assistants vocaux, et le réglage de la température d’un thermostat se fait à la voix.
- Le **Model Context Protocol** (serveur et client), un panneau de configuration **Bluetooth**, et dix nouvelles intégrations, dont Homee, igloohome et Qbus.

## 🔁 Ce qui a bougé d’une bêta à l’autre

**b1 et b2 (29 et 30 janvier).** L’appel est raccroché si personne ne décroche [#136858](https://github.com/home-assistant/core/pull/136858), et l’adresse source Bluetooth est corrigée lors de la restauration depuis D-Bus [#136862](https://github.com/home-assistant/core/pull/136862). La b2 ajoute l’action *start_conversation* aux satellites Assist [#134921](https://github.com/home-assistant/core/pull/134921), fait suivre au Supervisor l’état des tâches de sauvegarde [#136891](https://github.com/home-assistant/core/pull/136891), ignore les liens symboliques cassés lors d’une restauration [#136893](https://github.com/home-assistant/core/pull/136893) et corrige la vanne Shelly BLU TRV [#136912](https://github.com/home-assistant/core/pull/136912).

**b3 et b4 (31 janvier – 1er février).** Les **noms de fichiers des sauvegardes** deviennent plus lisibles, côté Home Assistant comme côté Supervisor [#136928](https://github.com/home-assistant/core/pull/136928) [#137020](https://github.com/home-assistant/core/pull/137020), et OneDrive suit le mouvement [#137031](https://github.com/home-assistant/core/pull/137031). Les anciennes sauvegardes de mise à jour d’add-on sont supprimées [#136977](https://github.com/home-assistant/core/pull/136977), OneDrive réessaie un envoi qui échoue [#136980](https://github.com/home-assistant/core/pull/136980), et Reolink démarre même quand le mode confidentialité est activé [#136514](https://github.com/home-assistant/core/pull/136514).

**b5 et b6 (1er et 2 février).** Une série de correctifs permet de configurer depuis le flux utilisateur des appareils Bluetooth **précédemment ignorés** (Govee, SwitchBot, BTHome, Xiaomi BLE, Oral-B…) [#137052](https://github.com/home-assistant/core/pull/137052) [#137105](https://github.com/home-assistant/core/pull/137105) [#137115](https://github.com/home-assistant/core/pull/137115). Les adaptateurs Bluetooth distants sont reliés à leur appareil parent [#137091](https://github.com/home-assistant/core/pull/137091), et le serveur MCP ne met plus l’état des entités dans son invite [#137126](https://github.com/home-assistant/core/pull/137126).

**b7 et b8 (3 et 4 février).** Les appareils SMLIGHT sont désormais joints par leur adresse IP [#137204](https://github.com/home-assistant/core/pull/137204), et la reconfiguration MQTT garde le mot de passe du broker quand il n’est pas modifié [#137169](https://github.com/home-assistant/core/pull/137169). La b8 fait passer **OneDrive à une nouvelle bibliothèque** [#137064](https://github.com/home-assistant/core/pull/137064), vérifie les erreurs de création et de restauration côté Supervisor [#137217](https://github.com/home-assistant/core/pull/137217) [#137220](https://github.com/home-assistant/core/pull/137220), affiche la progression d’une sauvegarde Supervisor [#137301](https://github.com/home-assistant/core/pull/137301) et retire l’ancienne API v2 du compteur P1 HomeWizard [#137261](https://github.com/home-assistant/core/pull/137261).

**b9 à b12 (4 et 5 février).** La progression d’une restauration Supervisor est désormais affichée [#137313](https://github.com/home-assistant/core/pull/137313). Une **fuite mémoire** au déchargement du coordinateur de données est corrigée [#137338](https://github.com/home-assistant/core/pull/137338), une sauvegarde peut partir dès qu’au moins un emplacement est disponible [#137409](https://github.com/home-assistant/core/pull/137409), et le schéma des noms de fichiers est encore ajusté [#137424](https://github.com/home-assistant/core/pull/137424). La b12 met à jour hassil et les intents d’Assist [#137440](https://github.com/home-assistant/core/pull/137440).

## ⚠️ Changements cassants annoncés

Les notes finales documentent des changements pour **Ecovacs, Home Connect, IMGW-PIB, KNX, Litter-Robot, MQTT et Pentair ScreenLogic**.

## 👩‍💻 Côté développeurs

Les notes de la version renvoient vers deux billets du blog des développeurs :
- [les modèles ServiceInfo de dhcp, ssdp, usb et zeroconf changent de place](https://contributors.home-assistant.io/blog/2025/01/15/service-info/) ;
- [nouvelles unités d’énergie par distance](https://contributors.home-assistant.io/blog/2025/01/31/energy-distance-units/).

## 🧭 Pour le canal bêta

Trois bêtas le jour de la sortie, les deux dernières pour l’interface et les intents d’Assist : ce cycle montre qu’une fonction très visible comme la sauvegarde se règle jusqu’à la dernière minute. Si vous testez la sauvegarde vers un service en ligne, vérifiez après chaque bêta qu’un fichier récent est bien arrivé.

<div class="ha-avis" markdown="1">
**💬 Mon avis**

Pour moi, le point clé de ce cycle est le choix du chiffrement par emplacement : on peut garder une copie en clair sur son NAS, tandis que les sauvegardes envoyées sur Home Assistant Cloud restent toujours chiffrées, comme le précisent les notes. Gardez quand même votre clé de chiffrement en lieu sûr.
</div>

Vous avez testé la sauvegarde vers Google Drive ou OneDrive pendant la bêta ? Dites-moi sur le forum ce que vous en pensez.

<p class="ha-signature">— XAV59213</p>
