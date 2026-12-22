---
layout: ha-dev
title: 'Bêta Home Assistant 2025.9 : l’éditeur d’automatisations gagne un panneau latéral, et le tableau de bord Home arrive'
short_title: 'Bêta 2025.9 : panneau latéral et tableau de bord Home'
description: 'La bêta de Home Assistant 2025.9 (27 août – 3 septembre 2025) en français : panneau latéral des automatisations, tableau de bord Home, cartes Tuile, sept bêtas.'
excerpt_fr: La bêta 2025.9 teste le panneau latéral de l’éditeur d’automatisations, un nouveau tableau de bord Home et beaucoup de fonctions de cartes Tuile. Pendant la bêta, deux migrations du registre sont annulées puis refaites, et Météo-France apprend les « Averses de grêle ».
image: /actualite-ha-dev/home-assistant-2025-9-beta/images/cover.png
cover_alt: 'Couverture : la bêta de Home Assistant 2025.9, septembre 2025'
date: 2025-08-27
section: actualite-ha-dev
cycle: 2025-9
version: '2025.9'
month: Septembre 2025
release_url: https://www.home-assistant.io/blog/2025/09/03/release-20259/
official_title: '2025.9: Features for tiles and automations for miles'
changelog_url: https://www.home-assistant.io/changelogs/core-2025.9/
contributors_url: https://contributors.home-assistant.io/blog/
tags:
- home-assistant
- beta
- canal-dev
- '2025.9'
seo:
  title: Bêta Home Assistant 2025.9 – éditeur et tableau Home | XAV59213
  type: NewsArticle
---
La bêta **2025.9.0b0** a été publiée le **27 août 2025** au soir, et la version stable est sortie le **3 septembre**, après **sept bêtas** (b0 à b6), dont **trois le jour de la sortie**. Les notes officielles annoncent la première étape d’un objectif de la feuille de route : **rendre les automatisations plus faciles à créer**. Le cycle teste aussi un nouveau **tableau de bord Home**.

<div class="ha-callout info" markdown="1">
**En bref**
- 🧪 **En test** : panneau latéral dans l’éditeur d’automatisations, tableau de bord Home, nouvelles fonctions de cartes Tuile (courbe de tendance, lecteur multimédia, jauge, ventilateur, vannes, date), horloge analogique, analyse de l’espace disque.
- 🔁 **Pendant la bêta** : migrations des registres d’entités et d’appareils améliorées (b1), annulées puis refaites (b4), conditions Météo-France complétées (b1, b2), alias de pièces et d’étages en double gérés (b5).
- ⚠️ **À vérifier** : encodage du caractère μ dans les unités, 1-Wire, Alexa Devices, Husqvarna Automower BLE, KNX, SIA, SwitchBot Bluetooth et Yale August.
</div>

## 🧪 Ce qui était en test

- Un **panneau latéral** dans l’éditeur d’automatisations : on garde la vue d’ensemble à gauche et on règle l’élément sélectionné à droite. Sur mobile, il devient un volet en bas de l’écran.
- Un **tableau de bord Home**, qui s’adapte au niveau de l’utilisateur et pourrait devenir la page d’accueil. Il reste facultatif.
- De nouvelles **fonctions pour la carte Tuile** : courbe de tendance, commandes de lecteur multimédia, jauge en barre, sens et oscillation des ventilateurs, boutons, ouverture et position des vannes, réglage d’une date.
- Une carte **horloge analogique** et un panneau **Stockage** qui montre ce qui occupe le disque.
- Quatre nouvelles intégrations, dont **Sleep as Android** et **SEKO PoolDose**.

## 🔁 Ce qui a bougé d’une bêta à l’autre

**b1 (29 août).** Les **migrations des registres** d’entités (version 1.18) et d’appareils (version 1.11) sont améliorées [#151308](https://github.com/home-assistant/core/pull/151308) [#151315](https://github.com/home-assistant/core/pull/151315), et l’indicateur « désactivé par » des appareils supprimés est correctement restauré [#151313](https://github.com/home-assistant/core/pull/151313). Pour nous : **Météo-France** ajoute la condition manquante « **Averses de grêle** » [#151288](https://github.com/home-assistant/core/pull/151288). Z-Wave ne crée plus de capteurs de notification en double [#151304](https://github.com/home-assistant/core/pull/151304), et Reolink corrige des doublons [#151298](https://github.com/home-assistant/core/pull/151298).

**b2 (1er septembre).** Météo-France corrige une faute dans ses correspondances de conditions [#151344](https://github.com/home-assistant/core/pull/151344). Modbus ne modifie plus les registres lus [#151131](https://github.com/home-assistant/core/pull/151131), l’historique ne plante plus au démarrage [#151439](https://github.com/home-assistant/core/pull/151439), et le gestionnaire de sauvegarde filtre mieux les erreurs de suppression [#151490](https://github.com/home-assistant/core/pull/151490). Le champ *structure* de *ai_task.generate_data* devient accessible sans le mode avancé [#151481](https://github.com/home-assistant/core/pull/151481), et les intents passent en 2025.8.29 [#151397](https://github.com/home-assistant/core/pull/151397).

**b3 (2 septembre).** Un groupe de lampes Hue prend la **couleur moyenne** de ses membres [#149499](https://github.com/home-assistant/core/pull/149499), les appareils Onkyo ignorés peuvent être ajoutés depuis le flux utilisateur [#150921](https://github.com/home-assistant/core/pull/150921), et l’intégration Vulcan est retirée [#151504](https://github.com/home-assistant/core/pull/151504). PoolDose ne publie plus l’adresse MAC de l’appareil [#151536](https://github.com/home-assistant/core/pull/151536).

**b4 à b6 (3 septembre).** Les deux migrations de registres de la b1 sont **annulées** [#151561](https://github.com/home-assistant/core/pull/151561) [#151563](https://github.com/home-assistant/core/pull/151563), puis refaites, celle des appareils en version 1.10 [#151570](https://github.com/home-assistant/core/pull/151570) [#151571](https://github.com/home-assistant/core/pull/151571). Les **alias en double** entre pièces et entre étages sont gérés [#151613](https://github.com/home-assistant/core/pull/151613) [#151614](https://github.com/home-assistant/core/pull/151614), une condition de course de Modbus est corrigée [#151522](https://github.com/home-assistant/core/pull/151522), et deCONZ ne référence plus un appareil parent inexistant [#150355](https://github.com/home-assistant/core/pull/150355). L’interface reçoit quatre mises à jour en une journée.

## ⚠️ Changements cassants annoncés

Les notes finales documentent un changement général sur l’**encodage du caractère μ** dans les unités de mesure, et des changements pour **1-Wire, Alexa Devices, Husqvarna Automower BLE, KNX, SIA Alarm Systems, SwitchBot Bluetooth et Yale August**.

## 👩‍💻 Côté développeurs

Les notes de la version renvoient vers deux billets du blog des développeurs :
- [l’attribut *DeviceEntry.suggested_area* est déprécié et sera retiré](https://contributors.home-assistant.io/blog/2025/08/01/suggested-area-removed-from-deviceentry/) ;
- [l’encodage du μ dans les unités de mesure est uniformisé](https://contributors.home-assistant.io/blog/2025/08/20/micro-sign-encoding/).

## 🧭 Pour le canal bêta

Une migration des registres annulée puis refaite le jour de la sortie : c’est exactement le genre de changement invisible qui justifie une sauvegarde avant chaque bêta. Un retour en arrière après une migration de registre passe par la restauration.

<div class="ha-avis" markdown="1">
**💬 Mon avis**

Pour moi, le panneau latéral est le début d’un vrai changement dans la façon de construire une automatisation. Et pour la météo française, l’ajout des « Averses de grêle » évite un état inconnu au mauvais moment.
</div>

Comment trouvez-vous le nouvel éditeur d’automatisations ? Donnez-moi votre avis sur le forum.

<p class="ha-signature">— XAV59213</p>
