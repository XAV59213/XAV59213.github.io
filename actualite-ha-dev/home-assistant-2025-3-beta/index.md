---
layout: ha-dev
title: 'Bêta Home Assistant 2025.3 : en-têtes de vues et cartes Tuile en test, SmartThings repris de fond en comble'
short_title: 'Bêta 2025.3 : en-têtes de vues et cartes Tuile'
description: 'La bêta de Home Assistant 2025.3 (26 février – 5 mars 2025) en français : en-têtes de vues, cartes Tuile, SmartThings, correctifs des neuf bêtas et changements cassants.'
excerpt_fr: 'La bêta 2025.3 revient aux tableaux de bord : en-têtes de vues, cartes Tuile plus claires, réponses d’Assist en streaming. Pendant la bêta, la nouvelle intégration SmartThings enchaîne les correctifs, et une fonction Roborock est retirée le dernier jour.'
image: /actualite-ha-dev/home-assistant-2025-3-beta/images/cover.png
cover_alt: 'Couverture : la bêta de Home Assistant 2025.3, mars 2025'
date: 2025-02-26
section: actualite-ha-dev
cycle: 2025-3
version: '2025.3'
month: Mars 2025
release_url: https://www.home-assistant.io/blog/2025/03/05/release-20253/
official_title: '2025.3: View those headers!'
changelog_url: https://www.home-assistant.io/changelogs/core-2025.3/
contributors_url: https://contributors.home-assistant.io/blog/
tags:
- home-assistant
- beta
- canal-dev
- '2025.3'
seo:
  title: Bêta Home Assistant 2025.3 – en-têtes et cartes Tuile | XAV59213
  type: NewsArticle
---
La bêta **2025.3.0b0** a été publiée le **26 février 2025**, et la version stable est sortie le **5 mars**, après **neuf bêtas** (b0 à b8), dont **trois le jour de la sortie**. Après deux versions consacrées aux sauvegardes, les notes officielles annoncent une version « surtout centrée sur les tableaux de bord ». En coulisse, c’est aussi le cycle où l’intégration **SmartThings**, entièrement reprise, a reçu le plus de correctifs.

<div class="ha-callout info" markdown="1">
**En bref**
- 🧪 **En test** : en-têtes de vues dans les tableaux de bord, cartes Tuile retravaillées (interactions, position des fonctions, interrupteur, compteur), réponses d’Assist en streaming, regroupement des éléments sur les cartes.
- 🔁 **Pendant la bêta** : repli de l’agent de conversation corrigé (b1), série de correctifs SmartThings (b2 à b4), Matter perd la mention « BETA » (b6), scènes Roborock retirées (b8).
- ⚠️ **À vérifier** : automatisations et scripts (portée des variables), GPSD, Home Connect, MQTT, Proximity, SmartThings, Synology DSM et TechnoVE.
</div>

## 🧪 Ce qui était en test

- Des **en-têtes de vues** : un titre et un texte d’accueil en Markdown (modèles compris), avec de la place pour les badges à côté.
- La **carte Tuile** : interactions plus claires, fonctions placées à côté ou sous le nom, nouvelles fonctions comme l’**interrupteur** et les **actions de compteur**.
- Des **réponses en streaming** dans le chat d’Assist, pour voir le texte arriver au fil de l’eau avec un modèle de langage.
- Des légendes de graphiques retravaillées et le **regroupement des éléments suivis** sur les cartes géographiques.
- Une intégration **SmartThings** reprise de fond en comble, et douze nouvelles intégrations, dont WebDAV, Azure Storage et IOmeter.

## 🔁 Ce qui a bougé d’une bêta à l’autre

**b1 (27 février).** Le **repli de l’agent de conversation** (quand l’agent par défaut passe la main à un modèle de langage) est corrigé [#139421](https://github.com/home-assistant/core/pull/139421). Home Connect ne bute plus sur la lecture des options [#139392](https://github.com/home-assistant/core/pull/139392), SmartThings gagne ses diagnostics [#139423](https://github.com/home-assistant/core/pull/139423), et les intents passent en 2025.2.26 [#139387](https://github.com/home-assistant/core/pull/139387).

**b2 (28 février).** L’intent climat est déplacé dans l’intégration *homeassistant* [#139371](https://github.com/home-assistant/core/pull/139371), et la sauvegarde du recorder échoue proprement si Home Assistant n’est pas démarré [#139491](https://github.com/home-assistant/core/pull/139491). SmartThings reçoit plusieurs retouches (précision d’affichage, sources média) [#139470](https://github.com/home-assistant/core/pull/139470) [#139468](https://github.com/home-assistant/core/pull/139468), et la bibliothèque Tuya devient compatible avec le client MQTT plus récent [#139518](https://github.com/home-assistant/core/pull/139518).

**b3 (2 mars).** C’est la plus grosse bêta du cycle, avec 39 changements. SmartThings supprime ses appareils orphelins au démarrage [#139541](https://github.com/home-assistant/core/pull/139541), vérifie ses autorisations [#139569](https://github.com/home-assistant/core/pull/139569), et passe l’énergie en total [#139474](https://github.com/home-assistant/core/pull/139474). Ailleurs, le capteur dérivé gère une source constante [#139230](https://github.com/home-assistant/core/pull/139230), les alertes respectent de nouveau *can_acknowledge* [#139483](https://github.com/home-assistant/core/pull/139483), le pont Hue est ajouté en premier au registre des appareils [#139438](https://github.com/home-assistant/core/pull/139438), et un changement d’interrogation de HomeKit Controller est annulé [#139550](https://github.com/home-assistant/core/pull/139550).

**b4 et b5 (4 mars).** Les identifiants des passerelles IKEA Trådfri sont corrigés quand il y en a plusieurs [#136060](https://github.com/home-assistant/core/pull/136060). Le service *get_events* du calendrier refuse un intervalle nul [#139378](https://github.com/home-assistant/core/pull/139378), et SmartThings abandonne la configuration si *default_config* n’est pas activé [#139700](https://github.com/home-assistant/core/pull/139700). La b5 corrige la disponibilité de Home Connect [#139760](https://github.com/home-assistant/core/pull/139760).

**b6, b7 et b8 (5 mars).** **Matter n’est plus marqué « BETA »** dans son titre [#139816](https://github.com/home-assistant/core/pull/139816). La b7 met seulement l’interface à jour [#139829](https://github.com/home-assistant/core/pull/139829). Dans la b8, moins de deux heures avant la stable, l’**ajout des scènes Roborock est annulé** [#139840](https://github.com/home-assistant/core/pull/139840), et les intents passent en 2025.3.5 [#139851](https://github.com/home-assistant/core/pull/139851).

## ⚠️ Changements cassants annoncés

Les notes finales documentent des changements pour les **automatisations et scripts** (la variable `wait` et les variables de réponse se propagent désormais aux niveaux supérieurs), **GPSD, Home Connect, MQTT, Proximity** (distance mesurée jusqu’au bord de la zone), **SmartThings, Synology DSM et TechnoVE**.

## 👩‍💻 Côté développeurs

Les notes de la version renvoient vers plusieurs billets du blog des développeurs, dont cinq nouveaux pendant ce cycle :
- [prise en charge des sous-entrées de configuration](https://contributors.home-assistant.io/blog/2025/02/16/config-subentries/) ;
- [les agents de sauvegarde](https://contributors.home-assistant.io/blog/2025/02/17/backup-agents/), puis [les changements de l’API BackupAgent](https://contributors.home-assistant.io/blog/2025/03/04/backup-agent-api-changes/) ;
- [transitions d’état des entrées de configuration modifiées](https://contributors.home-assistant.io/blog/2025/02/19/new-config-entry-states/) ;
- [nouvelles vérifications de l’identifiant unique dans les flux de configuration](https://contributors.home-assistant.io/blog/2025/03/01/config-flow-unique-id/).

## 🧭 Pour le canal bêta

Le retrait des scènes Roborock dans la toute dernière bêta montre qu’une fonction peut disparaître juste avant la sortie. Si vous utilisez SmartThings, ce cycle demandait de vérifier vos entités après chaque bêta : l’intégration changeait presque tous les jours.

<div class="ha-avis" markdown="1">
**💬 Mon avis**

Pour moi, le changement à ne pas rater est celui des variables dans les scripts et automatisations : il peut modifier le comportement d’un script existant sans message d’erreur. Relisez ceux qui utilisent `wait` ou une variable de réponse.
</div>

Vous avez testé les en-têtes de vues pendant la bêta ? Montrez-moi vos tableaux de bord sur le forum.

<p class="ha-signature">— XAV59213</p>
