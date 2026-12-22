---
layout: ha-dev
title: 'Bêta Home Assistant 2025.1 : la refonte des sauvegardes rodée en dix bêtas, pendant les fêtes'
short_title: 'Bêta 2025.1 : la refonte des sauvegardes'
description: 'La bêta de Home Assistant 2025.1 (23 décembre 2024 – 3 janvier 2025) en français : nouvelles sauvegardes automatiques, correctifs des dix bêtas, changements cassants.'
excerpt_fr: 'La bêta 2025.1 met à l’épreuve la refonte complète des sauvegardes : automatiques, chiffrées par défaut, avec rétention. Pendant les fêtes, dix bêtas corrigent surtout la sauvegarde et la restauration, jusqu’au lendemain du jour de l’An.'
image: /actualite-ha-dev/home-assistant-2025-1-beta/images/cover.png
cover_alt: 'Couverture : la bêta de Home Assistant 2025.1, janvier 2025'
date: 2024-12-23
section: actualite-ha-dev
cycle: 2025-1
version: '2025.1'
month: Janvier 2025
release_url: https://www.home-assistant.io/blog/2025/01/03/release-20251/
official_title: '2025.1: Backing Up into 2025!'
changelog_url: https://www.home-assistant.io/changelogs/core-2025.1/
contributors_url: https://contributors.home-assistant.io/blog/
tags:
- home-assistant
- beta
- canal-dev
- '2025.1'
seo:
  title: Bêta Home Assistant 2025.1 – sauvegardes automatiques | XAV59213
  type: NewsArticle
---
La bêta **2025.1.0b0** a été publiée le **23 décembre 2024** en fin d’après-midi, en pleine période des fêtes. La version stable est sortie le **3 janvier 2025**, un vendredi, après **dix bêtas** (b0 à b9), dont **deux le dernier jour**. Le cycle tourne autour d’un seul gros chantier : la **refonte complète du système de sauvegarde**, « de l’interface jusqu’au moteur », selon les notes officielles.

<div class="ha-callout info" markdown="1">
**En bref**
- 🧪 **En test** : sauvegardes automatiques planifiées, chiffrées par défaut, avec politique de rétention, stockage dans Home Assistant Cloud et emplacements fournis par les intégrations, plus les améliorations du « Month of What the Heck?! ».
- 🔁 **Pendant la bêta** : migration des horodatages de la base corrigée (b3), une base de données « venue du futur » n’est plus démarrée (b7), rétention activée correctement au démarrage (b8).
- ⚠️ **À vérifier** : 1-Wire, Denon HEOS, devolo Home Control, RFXtrx, HomeWizard Energy, LIFX, Tesla Fleet, UniFi Network et Zabbix.
</div>

## 🧪 Ce qui était en test

- Des **sauvegardes automatiques** planifiées, avec la possibilité d’en lancer une hors calendrier.
- Le **chiffrement par défaut** des sauvegardes, et la **restauration** proposée à toutes les méthodes d’installation.
- Une **politique de rétention** pour supprimer les anciennes sauvegardes, et un assistant de première configuration.
- Le stockage des sauvegardes dans **Home Assistant Cloud** (devenu depuis Home Assistant Link), et des **emplacements de sauvegarde que les intégrations peuvent ajouter**.
- Les retouches du **« Month of What the Heck?! »** de décembre : catégories et étiquettes dès la création d’une automatisation, accès rapide à un appareil, zoom et déplacement dans les graphiques, exposition par défaut des nouvelles entités à Assist.
- Huit nouvelles intégrations, dont **Cookidoo**, **Ohme**, **Peblar** et **Watergate**.

## 🔁 Ce qui a bougé d’une bêta à l’autre

**b1 et b2 (24 décembre).** Un bogue de *history_stats* est corrigé quand la fenêtre et l’état suivi changent en même temps [#133770](https://github.com/home-assistant/core/pull/133770). Les plateformes de sauvegarde du cloud et du recorder n’attendent plus l’exécuteur d’import [#133907](https://github.com/home-assistant/core/pull/133907). WLED associe le RGB+CCT au RGB [#133900](https://github.com/home-assistant/core/pull/133900), et Teslemetry interroge moins souvent les véhicules [#133924](https://github.com/home-assistant/core/pull/133924). Dans la b2, le rechargement de Modbus est réparé [#133820](https://github.com/home-assistant/core/pull/133820), et Hive ne plante plus quand un appareil se déconnecte [#133848](https://github.com/home-assistant/core/pull/133848).

**b3 (29 décembre).** Le recorder s’assure que **tous les états ont bien été migrés** vers les horodatages [#134007](https://github.com/home-assistant/core/pull/134007). Nord Pool gère une réponse vide [#134033](https://github.com/home-assistant/core/pull/134033), et plusieurs intégrations deviennent « récupérables » après une erreur, comme Google Tasks, ElevenLabs, PEGELONLINE et Feedreader [#134092](https://github.com/home-assistant/core/pull/134092) [#134094](https://github.com/home-assistant/core/pull/134094) [#134199](https://github.com/home-assistant/core/pull/134199) [#134202](https://github.com/home-assistant/core/pull/134202).

**b4 et b5 (30 et 31 décembre).** Les déclencheurs et conditions des capteurs monétaires deviennent cohérents [#131184](https://github.com/home-assistant/core/pull/131184), le doublon d’entités disque de Systemmonitor disparaît [#134139](https://github.com/home-assistant/core/pull/134139), et l’arrondi du volume Onkyo est corrigé [#134157](https://github.com/home-assistant/core/pull/134157). Dans la b5, le gestionnaire de sauvegarde passe à l’état « terminé » à la fin d’une restauration [#134283](https://github.com/home-assistant/core/pull/134283), et la durée de parole détectée par la voix revient à 0,3 seconde [#134360](https://github.com/home-assistant/core/pull/134360).

**b6 (2 janvier).** C’est la bêta des sauvegardes : erreurs gérées de façon plus cohérente [#133522](https://github.com/home-assistant/core/pull/133522), gestion d’erreur du Supervisor améliorée [#134346](https://github.com/home-assistant/core/pull/134346), paramètres de création et de restauration mieux contrôlés [#134434](https://github.com/home-assistant/core/pull/134434). Les intents (phrases comprises par Assist) passent en 2025.1.1 [#134424](https://github.com/home-assistant/core/pull/134424).

**b7, b8 et b9 (2 et 3 janvier).** Home Assistant **refuse de démarrer le recorder si la base de données vient d’une version future** [#134467](https://github.com/home-assistant/core/pull/134467), un garde-fou utile pour qui revient en arrière après une bêta. Le dossier de sauvegarde est créé s’il n’existe pas [#134506](https://github.com/home-assistant/core/pull/134506), la rétention est activée correctement au démarrage [#134523](https://github.com/home-assistant/core/pull/134523), et une restauration ne signale plus « terminé » trop tôt [#134546](https://github.com/home-assistant/core/pull/134546). Reolink gagne enfin un proxy pour la lecture des enregistrements [#133916](https://github.com/home-assistant/core/pull/133916).

## ⚠️ Changements cassants annoncés

Les notes finales documentent des changements pour **1-Wire, Denon HEOS, devolo Home Control, RFXtrx, HomeWizard Energy, LIFX, Tesla Fleet, UniFi Network et Zabbix**. Exemples : les compteurs 1-Wire et RFXtrx perdent leur unité (« count » n’en est pas une), LIFX n’accepte plus que `color_temp_kelvin`, et Zabbix exige au moins la version 5.0. Les intégrations DTE Energy Bridge, Simulated et Stookalert sont retirées.

## 👩‍💻 Côté développeurs

Les notes de la version renvoient vers six billets du blog des développeurs :
- [balayage horizontal indépendant pour les entités climat](https://contributors.home-assistant.io/blog/2024/12/03/climate-horizontal-swing/) ;
- [nouvelle propriété d’état des aspirateurs](https://contributors.home-assistant.io/blog/2024/12/08/new-vacuum-state-property/) ;
- [WaterHeaterEntityDescription renommée](https://contributors.home-assistant.io/blog/2024/12/13/water-heater-entity-description/) ;
- [le kelvin devient l’unité préférée de température de couleur](https://contributors.home-assistant.io/blog/2024/12/14/kelvin-preferred-color-temperature-unit/) ;
- [passage à Pydantic v2](https://contributors.home-assistant.io/blog/2024/12/21/moving-to-pydantic-v2/) ;
- [nouvelle classe d’appareil « surface »](https://contributors.home-assistant.io/blog/2024/12/26/area-squared-units/).

## 🧭 Pour le canal bêta

La refonte des sauvegardes a été corrigée jusqu’à la b9, publiée quelques heures avant la stable. Et le garde-fou de la b7 rappelle une règle simple : revenir d’une bêta à une version plus ancienne se fait en **restaurant une sauvegarde**, pas en gardant une base de données plus récente que le code.

<div class="ha-avis" markdown="1">
**💬 Mon avis**

Pour moi, ce cycle est l’un des plus importants de l’année : les sauvegardes, c’est ce qui sauve une installation le jour où tout casse. Je vous conseille de vérifier votre planification et votre clé de chiffrement juste après la mise à jour, et de bien noter cette clé.
</div>

Vous avez testé les nouvelles sauvegardes pendant la bêta ? Racontez-moi sur le forum comment ça s’est passé.

<p class="ha-signature">— XAV59213</p>
