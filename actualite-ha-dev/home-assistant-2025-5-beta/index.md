---
layout: ha-dev
title: 'Bêta Home Assistant 2025.5 : rétention par emplacement, Z-Wave Long Range et un nouveau sélecteur d’entités'
short_title: 'Bêta 2025.5 : Z-Wave Long Range et sélecteur d’entités'
description: 'La bêta de Home Assistant 2025.5 (30 avril – 7 mai 2025) en français : sauvegardes, Z-Wave Long Range, sélecteur d’entités, onze bêtas, changements cassants.'
excerpt_fr: La bêta 2025.5 teste la rétention des sauvegardes par emplacement, Z-Wave Long Range, le nouveau sélecteur d’entités et le collage de YAML dans l’éditeur. Pendant la bêta, la migration de contrôleur Z-Wave et AWS S3 sont corrigés plusieurs fois.
image: /actualite-ha-dev/home-assistant-2025-5-beta/images/cover.png
cover_alt: 'Couverture : la bêta de Home Assistant 2025.5, mai 2025'
date: 2025-04-30
section: actualite-ha-dev
cycle: 2025-5
version: '2025.5'
month: Mai 2025
release_url: https://www.home-assistant.io/blog/2025/05/07/release-20255/
official_title: '2025.5: Two Million Strong and Getting Better'
changelog_url: https://www.home-assistant.io/changelogs/core-2025.5/
contributors_url: https://contributors.home-assistant.io/blog/
tags:
- home-assistant
- beta
- canal-dev
- '2025.5'
seo:
  title: Bêta Home Assistant 2025.5 – Z-Wave Long Range | XAV59213
  type: NewsArticle
---
La bêta **2025.5.0b0** a été publiée le **30 avril 2025** au soir, et la version stable est sortie le **7 mai**, après **onze bêtas** (b0 à b10), dont **trois le jour de la sortie**. Les notes officielles parlent d’une version « remplie à ras bord » d’améliorations du quotidien. Elle sort peu après l’annonce des **deux millions d’installations actives** de Home Assistant.

<div class="ha-callout info" markdown="1">
**En bref**
- 🧪 **En test** : rétention des sauvegardes par emplacement, sauvegarde avant mise à jour du système d’exploitation, nouvelles variantes de voix Cloud, sélecteur d’entités repensé, Z-Wave Long Range, collage de YAML dans l’éditeur d’automatisations, suivi des découvertes.
- 🔁 **Pendant la bêta** : chiffrement conservé quand on ne change que la rétention (b1), AWS S3 renommé et ses sommes de contrôle rétablies (b6), migration de contrôleur Z-Wave corrigée (b5 à b9).
- ⚠️ **À vérifier** : thèmes et typographie, 17TRACK, AVM FRITZ!SmartHome, Generic Thermostat, HomeKit Bridge, Google Maps Travel Time, La Marzocco, NUT, Opower, Overkiz, notifications persistantes et Total Connect.
</div>

## 🧪 Ce qui était en test

- Une **politique de rétention propre à chaque emplacement** de sauvegarde, une sauvegarde avant la mise à jour de **Home Assistant OS**, et un redémarrage qui attend la fin d’une sauvegarde en cours.
- De nombreuses **variantes de voix** de synthèse pour les abonnés Home Assistant Cloud (devenu depuis Home Assistant Link), pour des annonces joyeuses ou tristes.
- Un **sélecteur d’entités** repensé, partout dans l’interface.
- La prise en charge de **Z-Wave Long Range** et un Smart Start amélioré.
- Le **collage de YAML** directement dans l’éditeur visuel des automatisations et scripts, des badges qui passent à la ligne ou défilent, et un outil pour voir **ce que Home Assistant découvre** sur le réseau.
- Seize nouvelles intégrations ou marques, dont **AWS S3**, **Miele**, **ntfy** et **Google Gemini**.

## 🔁 Ce qui a bougé d’une bêta à l’autre

**b1 (1er mai).** Le **chiffrement reste activé par défaut** quand on ne modifie que la rétention d’un emplacement [#143997](https://github.com/home-assistant/core/pull/143997). Les anciens fournisseurs de synthèse vocale sont masqués quand une entité existe [#143992](https://github.com/home-assistant/core/pull/143992), et la toute nouvelle intégration Miele reçoit ses premiers correctifs [#144025](https://github.com/home-assistant/core/pull/144025) [#144052](https://github.com/home-assistant/core/pull/144052).

**b2 et b3 (3 et 4 mai).** Le calcul de luminosité avec *brightness_step_pct* est corrigé [#143786](https://github.com/home-assistant/core/pull/143786), et AWS S3 désactive ses sommes de contrôle [#144092](https://github.com/home-assistant/core/pull/144092). La b3 corrige la détection d’un appareil verrouillé dans AVM FRITZ!SmartHome [#141697](https://github.com/home-assistant/core/pull/141697) et l’intent *TurnOn* sur les boutons [#144205](https://github.com/home-assistant/core/pull/144205), et ajoute une vérification que les identifiants d’entités ESPHome sont conservés à la mise à jour [#144116](https://github.com/home-assistant/core/pull/144116).

**b4 et b5 (5 et 6 mai).** L’ingress transmet de nouveau les requêtes HEAD [#144231](https://github.com/home-assistant/core/pull/144231), et les calendriers Office 365 deviennent compatibles avec la norme RFC 5545 [#144230](https://github.com/home-assistant/core/pull/144230). Rehlko ne retarde plus le démarrage [#144202](https://github.com/home-assistant/core/pull/144202). La b5 améliore la stabilité du pipeline VoIP [#137620](https://github.com/home-assistant/core/pull/137620) et corrige les formulaires de configuration Z-Wave [#144279](https://github.com/home-assistant/core/pull/144279).

**b6 et b7 (6 mai).** La désactivation des sommes de contrôle S3 est **annulée** [#144318](https://github.com/home-assistant/core/pull/144318), l’intégration est renommée **AWS S3** [#144324](https://github.com/home-assistant/core/pull/144324) et vérifie son point d’accès [#144334](https://github.com/home-assistant/core/pull/144334). Côté Z-Wave, la découverte USB utilise le chemin *serial by id* [#144314](https://github.com/home-assistant/core/pull/144314), l’entrée est rechargée après une restauration de mémoire du contrôleur [#144338](https://github.com/home-assistant/core/pull/144338), puis déchargée avant de débrancher l’ancien contrôleur [#144343](https://github.com/home-assistant/core/pull/144343).

**b8 à b10 (7 mai).** Les options des sous-entrées MQTT sont mieux validées [#144355](https://github.com/home-assistant/core/pull/144355). La **réinitialisation complète d’un contrôleur Z-Wave** est corrigée [#144389](https://github.com/home-assistant/core/pull/144389), SmartThings passe son énergie en total [#144395](https://github.com/home-assistant/core/pull/144395), et des traductions de classes d’appareils manquantes sont ajoutées au helper *template* [#144392](https://github.com/home-assistant/core/pull/144392) [#144399](https://github.com/home-assistant/core/pull/144399).

## ⚠️ Changements cassants annoncés

Les notes finales documentent des changements pour les **thèmes et la typographie**, **17TRACK, AVM FRITZ!SmartHome, Generic Thermostat, HomeKit Bridge, Google Maps Travel Time, La Marzocco, Network UPS Tools (NUT), Opower, Overkiz, les notifications persistantes et Total Connect**. Pour nous, **Overkiz** est concerné : sur les sèche-serviettes électriques Atlantic, le mode « auto » de Home Assistant correspond désormais au mode « auto » d’Overkiz, et le mode « prog » se choisit par un préréglage [#143243](https://github.com/home-assistant/core/pull/143243).

## 👩‍💻 Côté développeurs

Les notes de la version renvoient vers deux billets du blog des développeurs :
- [la recherche dans les lecteurs multimédias](https://contributors.home-assistant.io/blog/2025/04/17/search-media-play/) ;
- [le type de l’attribut de précision de position des traceurs change](https://contributors.home-assistant.io/blog/2025/04/24/device-tracker-accuracy/).

## 🧭 Pour le canal bêta

La migration de contrôleur Z-Wave a été corrigée dans quatre bêtas différentes. Si vous changez de clé Z-Wave, faites-le plutôt sur une version stable, avec une sauvegarde récente du réseau.

<div class="ha-avis" markdown="1">
**💬 Mon avis**

Pour moi, la rétention par emplacement est le détail qui change tout : garder peu de copies sur la carte SD et davantage sur un NAS ou en ligne. Le collage de YAML dans l’éditeur fait aussi gagner beaucoup de temps quand on reprend un exemple du forum.
</div>

Vous avez testé Z-Wave Long Range pendant la bêta ? Partagez votre retour sur le forum.

<p class="ha-signature">— XAV59213</p>
