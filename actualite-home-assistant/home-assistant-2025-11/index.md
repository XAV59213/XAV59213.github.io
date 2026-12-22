---
layout: ha-release
title: "Home Assistant 2025.11 : un sélecteur de cibles qui montre tout, et une part de camembert énergétique"
short_title: "2025.11 : sélecteur de cibles et camembert"
description: "Home Assistant 2025.11 (5 novembre 2025) en français : nouveau sélecteur de cibles, fenêtre d’ajout de blocs repensée, noms d’entités sur les cartes, camembert énergie. Notes par XAV59213."
excerpt_fr: "Le sélecteur de cibles montre enfin combien d’entités une action touche et d’où elles viennent, l’ajout de déclencheurs passe par une grande fenêtre claire, les cartes choisissent leur façon de nommer les entités et le tableau Énergie se met au camembert."
image: /actualite-home-assistant/home-assistant-2025-11/images/cover.png
cover_alt: "Couverture : nouveautés de Home Assistant 2025.11, novembre 2025"
date: 2025-11-05
release_date: 2025-11-05
section: actualite-ha
version: "2025.11"
month: "Novembre 2025"
official_title: "2025.11: Pick, automate, and a slice of pie 🥧"
release_url: https://www.home-assistant.io/blog/2025/11/05/release-202511/
changelog_url: https://www.home-assistant.io/changelogs/core-2025.11/
tags: [home-assistant, mise-a-jour, 2025.11]
seo:
  title: "Home Assistant 2025.11 – sélecteur de cibles | XAV59213"
  type: NewsArticle
gallery:
  - src: images/target-picker.webp
    caption: "Le nouveau sélecteur de cibles : contexte complet et nombre d’entités concernées."
  - src: images/target-details.webp
    caption: "On déplie un étage, une pièce ou un appareil pour voir les entités incluses."
  - src: images/add-automation-dialog.webp
    caption: "La nouvelle fenêtre pour ajouter déclencheurs, conditions et actions."
  - src: images/add-automation-dialog-blocks.webp
    caption: "Les blocs de construction (répéter, choisir…) sont dans un second onglet."
  - src: images/card-naming.webp
    caption: "Choisir comment une carte nomme l’entité : entité, appareil, pièce, étage ou combinaison."
  - src: images/pie-chart.webp
    caption: "Le camembert de consommation par appareil dans le tableau Énergie."
  - src: images/config-dashboards.webp
    caption: "Lumières, Climat et Sécurité deviennent des tableaux de bord à part entière."
---

🍁 Home Assistant **2025.11** sort le **5 novembre 2025**. Le mois est consacré aux expériences du quotidien, et le coup de cœur de Frenck est le **nouveau sélecteur de cibles** : il montre enfin **quelles entités** une action va réellement toucher, avec leur appareil et leur pièce. L’éditeur d’automatisations poursuit sa transformation avec une **nouvelle fenêtre d’ajout**, les cartes apprennent à **nommer les entités** intelligemment et le tableau Énergie se met au **camembert**. Petit teasing en fin de notes : quelque chose d’excitant était annoncé pour le 19 novembre.

<div class="ha-callout info" markdown="1">
**En bref**
- 🎯 **Sélecteur de cibles** : contexte complet (appareil, pièce) et nombre d’entités concernées.
- ➕ Nouvelle **fenêtre d’ajout** de déclencheurs, conditions et actions, en deux volets.
- 🏷️ **Noms d’entités sur les cartes** : entité, appareil, pièce, étage ou combinaison, toujours synchronisés.
- 🥧 **Camembert** de consommation par appareil et totaux affichés sur les cartes Énergie.
- ⏳ **Progression** des mises à jour de Home Assistant et des modules.
- 💾 Home Assistant OS n’écrit plus les journaux en double : moins d’usure des cartes SD.
</div>

## ✨ Les nouveautés phares

### 🎯 Un sélecteur de cibles qui dit tout

Qui ne s’est jamais demandé « mais quel plafonnier est-ce ? » devant trois entités nommées « Plafonnier » ? Ou combien de lumières une action sur tout un étage allait vraiment allumer ? Faute de visibilité, beaucoup ciblaient des entités une par une, alors que cibler une **pièce** ou un **étage** rend les automatisations bien plus souples.

Le **nouveau sélecteur de cibles** affiche le **contexte complet** de chaque cible et le **nombre d’entités concernées**. On peut **déplier** un étage, une pièce ou un appareil pour voir exactement quelles entités sont incluses et d’où elles viennent.

{% include ha-figure.html src="images/target-details.webp" caption="Le détail des entités d’une cible." %}

**Pourquoi c’est utile ?** En ciblant une pièce ou un étage, l’automatisation **s’adapte toute seule** quand vous ajoutez ou retirez un appareil. Plus besoin de la modifier à chaque nouvelle ampoule.

### ➕ Une nouvelle façon d’ajouter des blocs

Deux versions après la barre latérale, l’éditeur d’automatisations reçoit une **nouvelle fenêtre** pour ajouter déclencheurs, conditions et actions. Plus grande, avec une disposition **en deux volets**, elle rend les descriptions plus lisibles. Les **blocs de construction** (répéter, choisir entre plusieurs chemins…) passent dans un **second onglet** : il n’y a plus qu’un seul bouton d’ajout au lieu de deux.

{% include ha-figure.html src="images/add-automation-dialog.webp" caption="La nouvelle fenêtre d’ajout, en deux volets." %}

Pour l’instant, c’est **purement visuel** ; l’équipe précise que cette fenêtre sert de fondation à ce qui arrive ensuite.

### 🏷️ Les cartes nomment les entités comme vous voulez

Après le sélecteur d’entités de mai, la même souplesse arrive sur les **tableaux de bord** : chaque carte peut afficher le nom de l’**entité**, de l’**appareil**, de la **pièce**, de l’**étage**, ou une **combinaison**. Dans une section consacrée à un appareil, on peut par exemple n’afficher que le nom de l’entité pour éviter les répétitions. Un nom personnalisé reste possible. Et surtout : si vous **renommez** une entité ou un appareil, les tableaux de bord **se mettent à jour tout seuls**.

{% include ha-figure.html src="images/card-naming.webp" caption="Le réglage du nom affiché sur une carte." %}

### 🥧 Une part de camembert énergétique

Le graphique de consommation **par appareil** du tableau Énergie gagne une présentation en **camembert**, à basculer avec l’icône en haut à droite. Et pour ne pas laisser ce coin vide sur les autres cartes, on y affiche désormais le **total de la période** (par exemple la production solaire du jour).

{% include ha-figure.html src="images/pie-chart.webp" caption="Le camembert des consommations par appareil." %}

### ⏳ La progression des mises à jour

On peut maintenant **suivre la progression** des mises à jour de Home Assistant et des modules complémentaires gérés par le Supervisor, téléchargement et décompression compris. La progression n’est pas parfaitement linéaire (elle dépend de la connexion et du processeur), mais donne une bonne idée de l’avancement.

{% include ha-figure.html src="images/supervisor-progress-report.gif" caption="La progression d’une mise à jour." %}

### 💾 Moins d’écritures disque sur Home Assistant OS

Sur **Home Assistant OS**, les journaux étaient stockés **deux fois** : par le système (efficacement, même entre les redémarrages) et dans un fichier du dossier de configuration. Double espace disque et surtout **usure inutile** du support, préoccupante sur une **carte SD** de Raspberry Pi. Le fichier n’est plus écrit : les journaux restent consultables et téléchargeables dans **Paramètres › Système › Journaux**, lus directement depuis le système. En ligne de commande : `ha core logs --help`.

### 🏠 Le dashboard Home s’organise

- Entités **suggérées** et **favoris** fusionnent en une seule section intelligente.
- Les pièces sont **regroupées par étage**.
- Les vues **Lumières**, **Climat** et **Sécurité** deviennent des **tableaux de bord dédiés** (dans **Paramètres › Tableaux de bord**), qui incluent aussi les appareils sans pièce.

## 🧩 Nouvelles intégrations

✅ Neuf nouveautés :

- **Actron Air** : climatiseurs Actron Air.
- **Sunricher DALI** et **Lunatone Gateway** : deux façons de piloter un éclairage **DALI**.
- **Fing** : analyse du réseau, détection d’appareils et présence.
- **Firefly III** : le gestionnaire de finances personnelles libre.
- **iNELS** : le système domotique iNELS (éclairage, chauffage…).
- **Meteo.lt** : la météo lituanienne.
- **Nintendo Parental Controls** : suivre et gérer le temps de jeu sur Nintendo.
- **OpenRGB** : piloter les éclairages RGB de votre matériel.

**London Underground** se configure désormais depuis l’interface. **Vultr**, **IBM Watson IoT Platform** et **Plum Lightpad** sont retirées (services arrêtés).

## 🔧 Améliorations notables

- **Shelly** : entités **climat** et **vannes**. **SwitchBot** : ouvre-portes de garage. **UniFi** : pilotage des **LED** des équipements réseau.
- **Reolink** : détection des vélos et du type de personne, véhicule ou animal. **Volvo** : position de la voiture et boutons de commande.
- **Victron Remote Monitoring** : prévision de production solaire dans le tableau Énergie. **Growatt** : pilotage des onduleurs MIN/TLX et charge depuis le réseau.
- **Telegram** : entités d’événements. **ElevenLabs** : reconnaissance vocale. **Portainer** : interrupteurs, boutons et capteurs. **OctoPrint** : température de la buse et du plateau. **Niko Home Control** : scènes. **Control4** : thermostats. **Xbox**, **Habitica**, **VegeHub**, **Yardian** : nouvelles fonctions.
- **Groupes de vannes**, recherche sur plusieurs colonnes dans les tableaux, images de n’importe quelle intégration en fond de tableau de bord.

🏆 Côté qualité : **sept intégrations passent platine** (APC UPS Daemon, IMGW-PIB, LG webOS TV, Mealie, NextDNS, ntfy, Volvo) et quatre **argent** (1-Wire, Ubiquiti airOS, LetPot, Switcher).

## ⚠️ Breaking changes à surveiller

- **Groupes** : un groupe passe en « état supposé » si au moins un de ses membres l’est.
- **Traccar Server** : passage obligatoire à un **jeton d’API**.
- **Mealie** : version **2** minimum.
- **Motion Blinds** : la position d’inclinaison est inversée pour suivre la norme (0 = fermé, 100 = ouvert).
- **LG webOS TV** : sans déclencheur d’allumage, la TV éteinte apparaît `unavailable` au lieu de `off`.
- **Application mobile** : meilleure gestion des mises à jour par zone (nom convivial de la zone affiché).
- **ONVIF** : vitesse facultative dans `GoToPreset` (plus de 0,5 par défaut). **Oral-B** : espaces remplacés par des tirets bas dans les états. **ASUSWRT** : attribut `last_time_reachable` supprimé. **Renault**, **Xbox**, **Nederlandse Spoorwegen** : entités ajustées.

## 🩹 Versions correctives

Après chaque version mensuelle, Home Assistant publie des versions correctives qui ne contiennent que des corrections de bugs et des mises à jour de bibliothèques. Voici le détail de celles de la **2025.11**, d’après la liste officielle des changements. Le nombre indiqué compte tous les changements listés, mises à jour de bibliothèques comprises.

{% include ha-patches.html key="2025-11" %}

## 💾 Conseil de mise à jour

1. Faites une **sauvegarde complète** : **Paramètres › Système › Sauvegardes**.
2. Utilisateurs de **Traccar**, **Mealie** ou **Motion Blinds** : relisez les breaking changes.
3. Si un outil externe lisait le fichier `home-assistant.log` sur Home Assistant OS, il faudra passer par la page Journaux ou la ligne de commande.

## 📋 Résumé des nouveautés

| Fonctionnalité | Ce que ça change | Pour qui ? |
| --- | --- | --- |
| Sélecteur de cibles | Voir ce qu’une action touche vraiment | Créateurs d’automatisations |
| Fenêtre d’ajout | Plus lisible, un seul bouton | Tout le monde |
| Noms sur les cartes | Synchronisés automatiquement | Créateurs de tableaux de bord |
| Camembert Énergie | Répartition par appareil | Suivi de consommation |
| Journaux non dupliqués | Moins d’usure du stockage | Utilisateurs sur carte SD |

<div class="ha-avis" markdown="1">
### 💬 Mon avis

Le sélecteur de cibles est une petite révolution discrète : il donne enfin confiance pour cibler une pièce ou un étage plutôt que des entités une par une, et c’est la meilleure façon d’avoir des automatisations qui vieillissent bien. J’apprécie aussi la fin des journaux en double, un vrai geste pour la durée de vie des cartes SD. Et le camembert du tableau Énergie rend la répartition des consommations parlante pour toute la famille.
</div>

Et vous, vous ciblez plutôt des pièces ou des entités ? Venez en parler sur [Forum Domotique](https://forumdomotique.com/) !

<p class="ha-signature">— XAV59213</p>
