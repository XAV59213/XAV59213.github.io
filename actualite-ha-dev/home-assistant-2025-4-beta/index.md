---
layout: ha-dev
title: 'Bêta Home Assistant 2025.4 : le tableau de bord Pièces et un assistant qui parle le premier, en seize bêtas'
short_title: 'Bêta 2025.4 : tableau de bord Pièces et conversations lancées'
description: 'La bêta de Home Assistant 2025.4 (26 mars – 2 avril 2025) en français : tableau de bord Pièces, carte Horloge, conversations lancées par l’assistant, seize bêtas.'
excerpt_fr: 'La bêta 2025.4 teste un tableau de bord Pièces expérimental, une carte Horloge et un assistant vocal qui peut lancer la conversation. Record de l’année : seize bêtas, avec des réglages sur les annonces, le ZBT-1 et SmartThings jusqu’au jour de la sortie.'
image: /actualite-ha-dev/home-assistant-2025-4-beta/images/cover.png
cover_alt: 'Couverture : la bêta de Home Assistant 2025.4, avril 2025'
date: 2025-03-26
section: actualite-ha-dev
cycle: 2025-4
version: '2025.4'
month: Avril 2025
release_url: https://www.home-assistant.io/blog/2025/04/02/release-20254/
official_title: 2025.4 Time to continue the dashboards!
changelog_url: https://www.home-assistant.io/changelogs/core-2025.4/
contributors_url: https://contributors.home-assistant.io/blog/
tags:
- home-assistant
- beta
- canal-dev
- '2025.4'
seo:
  title: Bêta Home Assistant 2025.4 – tableau Pièces, Assist | XAV59213
  type: NewsArticle
---
La bêta **2025.4.0b0** a été publiée le **26 mars 2025**, et la version stable est sortie le **2 avril**, après **seize bêtas** (b0 à b15) : c’est le cycle le plus long de l’année. Cinq d’entre elles sont sorties dès le **27 mars**, le lendemain de l’ouverture. Les notes officielles mettent en avant un **tableau de bord Pièces expérimental**, « qui pourrait devenir le tableau de bord par défaut », et la possibilité pour l’assistant vocal de **lancer lui-même une conversation**.

<div class="ha-callout info" markdown="1">
**En bref**
- 🧪 **En test** : tableau de bord Pièces (expérimental), carte Horloge, assistant vocal amélioré, conversation continue avec les modèles de langage, conversations lancées par l’assistant, nouvelles fonctions de modèles.
- 🔁 **Pendant la bêta** : son de pré-annonce par défaut (b2) puis option pour le couper (b11), changement de démarrage annulé (b4), ZBT-1 et Yellow mieux gérés (b8 à b15), retrait de Sunweg (b10).
- ⚠️ **À vérifier** : portée des variables dans les automatisations et scripts, Jewish Calendar, notifications persistantes et Reolink.
</div>

## 🧪 Ce qui était en test

- Un **tableau de bord Pièces** (*Areas*), expérimental, généré automatiquement à partir des pièces déclarées dans la maison.
- Une nouvelle **carte Horloge**, la première nouvelle carte depuis longtemps selon les notes.
- Un **assistant de configuration vocale** amélioré, la **conversation continue** avec les modèles de langage, et surtout des **conversations lancées par Home Assistant** : l’assistant pose une question et attend la réponse.
- La **première configuration** (onboarding) d’une nouvelle installation à partir d’une sauvegarde Home Assistant Cloud (devenu depuis Home Assistant Link).
- Une série de **nouvelles fonctions de modèles** (templates) et une hiérarchie d’appareils pour la gestion de l’énergie.

## 🔁 Ce qui a bougé d’une bêta à l’autre

**b1 à b5 (27 mars).** Cinq bêtas en une journée. La b1 corrige le sélecteur de QoS des options MQTT [#141528](https://github.com/home-assistant/core/pull/141528) et l’alarme Comelit [#141370](https://github.com/home-assistant/core/pull/141370). La b2 ajoute un **son de pré-annonce par défaut** aux satellites Assist [#141522](https://github.com/home-assistant/core/pull/141522) et accepte le préfixe *webcal* dans le calendrier distant [#141541](https://github.com/home-assistant/core/pull/141541). La b3 gère l’abonnement Cloud expiré lors de l’envoi d’une sauvegarde [#141564](https://github.com/home-assistant/core/pull/141564). La b4 **annule un changement de l’ordre de démarrage** (« Promote after dependencies in bootstrap ») [#141584](https://github.com/home-assistant/core/pull/141584), et la b5 ajoute la marque Bosch [#141561](https://github.com/home-assistant/core/pull/141561).

**b6 à b9 (28 et 29 mars).** Les scripts en mode *queued* renvoient de nouveau leur réponse [#141460](https://github.com/home-assistant/core/pull/141460), et la dépréciation des capteurs d’état de machine SmartThings est annulée [#141573](https://github.com/home-assistant/core/pull/141573). Les boutons multi-appuis Matter retrouvent la bonne valeur par défaut [#141630](https://github.com/home-assistant/core/pull/141630), et les entités événement ESPHome ne restent plus indisponibles [#141650](https://github.com/home-assistant/core/pull/141650). La b8 rend le ZBT-1 et le Yellow visibles dans le registre des appareils [#141623](https://github.com/home-assistant/core/pull/141623), et les intents préfèrent désormais le texte le plus littéral [#141663](https://github.com/home-assistant/core/pull/141663).

**b10 à b12 (31 mars).** L’intégration **Sunweg est retirée** [#124230](https://github.com/home-assistant/core/pull/124230), AVM FRITZ!SmartHome gagne un préréglage *boost* [#141802](https://github.com/home-assistant/core/pull/141802), et un import bloquant de httpx est corrigé [#141771](https://github.com/home-assistant/core/pull/141771). La b11 ajoute une option pour **activer ou non la pré-annonce** dans les actions *announce* et *start_conversation* [#141930](https://github.com/home-assistant/core/pull/141930), et annule un nettoyage des références de cartes dans les tableaux de bord [#141928](https://github.com/home-assistant/core/pull/141928).

**b13 à b15 (1er et 2 avril).** Nord Pool n’affiche plus « inconnu » quand le prix vaut exactement 0 [#140647](https://github.com/home-assistant/core/pull/140647), le quota OneDrive est bien converti [#140337](https://github.com/home-assistant/core/pull/140337), et l’intégration ZBT-1 se recharge quand la clé USB change d’état [#141287](https://github.com/home-assistant/core/pull/141287). La b15 corrige les modèles météo au nouveau format [#136677](https://github.com/home-assistant/core/pull/136677), ajoute la marque Eve [#142067](https://github.com/home-assistant/core/pull/142067), et Hue **déprécie l’effet « None » au lieu de le casser** [#142073](https://github.com/home-assistant/core/pull/142073).

## ⚠️ Changements cassants annoncés

Les notes finales documentent des changements pour la **portée des variables** dans les automatisations et scripts (l’action `variables` peut désormais modifier une variable des niveaux supérieurs), **Jewish Calendar**, les **notifications persistantes** et **Reolink** (mot de passe limité à 31 caractères).

## 👩‍💻 Côté développeurs

Les notes de la version renvoient vers trois billets du blog des développeurs :
- [l’action *toggle* des lecteurs multimédias change](https://contributors.home-assistant.io/blog/2025/03/14/media-player-toggle-adjusted/) ;
- [changements de ConfigSubentryFlow](https://contributors.home-assistant.io/blog/2025/03/24/config-subentry-flow-changes/) ;
- [la dataclass UnitSystem devient figée](https://contributors.home-assistant.io/blog/2025/03/25/frozen-unit-system/).

## 🧭 Pour le canal bêta

Seize bêtas en une semaine : le rythme était très soutenu, avec parfois plusieurs mises à jour par jour. La pré-annonce montre bien comment une fonction se règle pendant la bêta : ajoutée par défaut dans la b2, elle devient optionnelle dans la b11 après les retours des testeurs.

<div class="ha-avis" markdown="1">
**💬 Mon avis**

Pour moi, les conversations lancées par l’assistant sont la vraie nouveauté de ce cycle : une automatisation peut enfin poser une question et agir selon la réponse. Le nouveau comportement de l’action `variables` mérite aussi une relecture de vos scripts.
</div>

Vous avez essayé le tableau de bord Pièces pendant la bêta ? Dites-moi sur le forum s’il vous convient.

<p class="ha-signature">— XAV59213</p>
