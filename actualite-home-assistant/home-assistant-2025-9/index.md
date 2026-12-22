---
layout: ha-release
title: "Home Assistant 2025.9 : un nouveau tableau de bord Home et un éditeur d’automatisations avec barre latérale"
short_title: "2025.9 : dashboard Home et éditeur repensé"
description: "Home Assistant 2025.9 (3 septembre 2025) en français : tableau de bord Home expérimental, barre latérale de l’éditeur d’automatisations, courbe de tendance dans la carte Tuile. Notes par XAV59213."
excerpt_fr: "Une version massive : l’éditeur d’automatisations gagne une barre latérale, un tableau de bord « Home » expérimental fait ses débuts avec favoris et résumés, et la carte Tuile reçoit courbe de tendance, jauge, commandes multimédias et plus encore."
image: /actualite-home-assistant/home-assistant-2025-9/images/cover.png
cover_alt: "Couverture : nouveautés de Home Assistant 2025.9, septembre 2025"
date: 2025-09-03
release_date: 2025-09-03
section: actualite-ha
version: "2025.9"
month: "Septembre 2025"
official_title: "2025.9: Features for tiles and automations for miles"
release_url: https://www.home-assistant.io/blog/2025/09/03/release-20259/
changelog_url: https://www.home-assistant.io/changelogs/core-2025.9/
tags: [home-assistant, mise-a-jour, 2025.9]
seo:
  title: "Home Assistant 2025.9 – dashboard Home et éditeur | XAV59213"
  type: NewsArticle
gallery:
  - src: images/automation-sidebar.webp
    caption: "L’éditeur d’automatisations et sa nouvelle barre latérale de réglages."
  - src: images/automation-bottom-sheet.webp
    caption: "Sur mobile, les réglages s’ouvrent dans un panneau en bas de l’écran, redimensionnable."
  - src: images/home-dashboard.webp
    caption: "Le nouveau tableau de bord Home (expérimental) : résumés, pièces et favoris."
  - src: images/home-dashboard-area.webp
    caption: "La page d’une pièce dans le tableau de bord Home."
  - src: images/tile-features-trend-graph.webp
    caption: "Une courbe de tendance sur 24 heures directement dans la carte Tuile."
  - src: images/tile-features-media-player.webp
    caption: "Commandes multimédias et volume dans la carte Tuile."
  - src: images/tile-features-bar-gauge.webp
    caption: "La jauge en barre, idéale pour surveiller les batteries."
  - src: images/analog-clock.webp
    caption: "La carte Horloge passe aussi en version analogique."
  - src: images/disk-metrics.webp
    caption: "Paramètres › Système › Stockage détaille ce qui occupe le disque."
---

🍂 C’est la rentrée, et Home Assistant **2025.9**, sortie le **3 septembre 2025**, est qualifiée d’« absolument massive » par Frenck. Le mois a été chargé : lancement du **Home Assistant Connect ZWA-2** pour le Z-Wave, et arrivée d’AirGradient et Frient dans le programme *Works with Home Assistant*. Côté logiciel, trois grands chantiers démarrent : l’**éditeur d’automatisations** gagne une **barre latérale**, un nouveau **tableau de bord Home** fait ses débuts, et la **carte Tuile** reçoit une avalanche de fonctions.

<div class="ha-callout info" markdown="1">
**En bref**
- 🤖 **Éditeur d’automatisations** : barre latérale pour les réglages, panneau en bas sur mobile, glisser-déposer sur mobile.
- 🏠 Nouveau tableau de bord **Home** (expérimental) : résumés, pièces, favoris, météo et énergie.
- 📈 Carte Tuile : **courbe de tendance**, jauge, commandes multimédias, vannes, ventilateurs, boutons, dates.
- 🕰️ **Horloge analogique** et 💽 détail de l’occupation du **disque**.
- 🗣️ Assist : reconnaissance plus tolérante (en anglais), volume et vitesse des ventilateurs à la voix.
- 🧩 4 nouvelles intégrations, dont **Sleep as Android**.
</div>

## ✨ Les nouveautés phares

### 🤖 Un éditeur d’automatisations avec barre latérale

Rendre les automatisations plus simples à créer est l’un des objectifs de la feuille de route 2025. Cette version livre la **première étape** d’une série d’améliorations prévues sur plusieurs versions.

Quand on sélectionne un élément d’une automatisation, il ne se déplie plus : ses réglages s’ouvrent dans une **barre latérale à droite**. On garde ainsi la **vue d’ensemble** de l’automatisation à gauche tout en ajustant un détail à droite. Sur **mobile**, un **panneau s’ouvre en bas** de l’écran, redimensionnable, pour modifier une action tout en relisant ses déclencheurs.

{% include ha-figure.html src="images/automation-sidebar.webp" caption="La barre latérale de l’éditeur d’automatisations." %}

S’y ajoutent de nombreux petits ajustements de mise en page : traits et bordures autour des éléments groupés, meilleure lisibilité, et le **glisser-déposer sur mobile**.

### 🏠 Le tableau de bord Home

Après un an de travail sur les tableaux de bord et l’analyse de nombreux tableaux partagés par la communauté, voici le **tableau de bord Home**, avec un objectif simple : **la bonne information au bon moment**. Il s’adapte au niveau de l’utilisateur, débutant comme confirmé.

- Des **résumés** pour les lumières, le climat, la sécurité et les médias.
- Une navigation **par pièce**, avec tous les appareils et services de chaque pièce.
- Des **favoris** : épinglez en haut n’importe quelle entité (lumière, thermostat, personne…).
- Des cartes **météo** et **énergie** pour les informations sur la maison.

{% include ha-figure.html src="images/home-dashboard.webp" caption="Le tableau de bord Home." %}

**Pour l’essayer :** il n’apparaît pas tout seul. Allez dans **Paramètres › Tableaux de bord**, ajoutez un nouveau tableau de bord et choisissez **Home**. Il est **expérimental** : peu d’options pour l’instant, et il évoluera. À terme, l’équipe espère en faire la page d’accueil par défaut.

### 📈 La carte Tuile en pleine forme

La carte Tuile reçoit une série de nouvelles **fonctions**, ces petits contrôles rapides qu’on ajoute à la carte :

- **Courbe de tendance** : l’historique de l’entité sur **24 heures**, directement dans la tuile.
- **Commandes multimédias et volume** : la tuile devient une vraie alternative à la carte lecteur multimédia.
- **Jauge en barre** pour les capteurs en pourcentage, parfaite pour un tableau des **batteries**.
- **Direction et oscillation** des ventilateurs.
- **Boutons** pour les automatisations, scripts et entités bouton, avec texte personnalisable.
- **Vannes** : ouverture, fermeture et position.
- **Date** : régler une entité date ou date/heure (y compris les entrées date/heure).

{% include ha-figure.html src="images/tile-features-trend-graph.webp" caption="La courbe de tendance dans la carte Tuile." %}

### 🕰️ Horloge analogique et stockage

La **carte Horloge** d’avril peut désormais s’afficher en **style analogique** personnalisable. Et si le disque se remplit, **Paramètres › Système › Stockage** montre maintenant **ce qui occupe l’espace**.

{% include ha-figure.html src="images/disk-metrics.webp" caption="Le détail de l’occupation du disque." %}

### 🗣️ Assist plus tolérant

L’agent par défaut (sans LLM) gère la **correspondance approximative** des phrases, ce qui lui fait reconnaître beaucoup plus de formulations ; pour l’instant **en anglais uniquement**. Nouvelles intentions intégrées pour le **volume des lecteurs multimédias** et la **vitesse des ventilateurs**.

## 🧩 Nouvelles intégrations

✅ Quatre nouveautés :

- **Aladdin Connect** : les portes de garage Genie Aladdin Connect.
- **SEKO PoolDose** : traitement de l’eau de piscine ou de spa (température, niveaux chimiques).
- **Sleep as Android** : déclencher des automatisations selon le réveil ou les cycles de sommeil de l’application.
- **ToGrill** : thermomètres de barbecue Bluetooth compatibles ToGrill.

**Bayesian** se configure depuis l’interface. **Uonet+ Vulcan** est retirée (API interdite aux logiciels non officiels).

## 🔧 Améliorations notables

- **Husqvarna Automower** : remise à zéro du temps d’usure des lames et événements d’erreur.
- **Reolink** : volume de la voix et de la sonnette, plage de silence du carillon.
- **UniFi** : activer ou désactiver individuellement les **ports des switchs**.
- **PlayStation Network** : envoyer des messages à vos amis. **OpenWeatherMap** : rafales de vent. **EZVIZ** : batterie et statut en ligne. **Teslemetry** : actions de charge et de préconditionnement. **Enphase Envoy** : IQ Meter Collar et C6 Combiner. **Russound** et **Awair** : nouvelles fonctions.
- **Templates** : identifiant d’entité par défaut en YAML, nouvelles entités template **événement** et **mise à jour**.
- Nouvelle unité **m³/min**.

🏆 Côté qualité : **Network UPS Tools** et **Uptime Kuma** passent **platine**, **Mastodon** **bronze**.

## ⚠️ Breaking changes à surveiller

- **Unités avec « μ »** : l’encodage de certaines unités (μSv/h, μS/cm…) change ; à vérifier si vous exportez vers InfluxDB par exemple.
- **Yale August** : passage obligatoire à l’authentification **OAuth** de l’API officielle ; une reconnexion sera demandée.
- **Husqvarna Automower BLE** : le **code PIN** de la tondeuse est requis.
- **KNX** : les scènes changent d’état aussi quand elles sont activées depuis le bus.
- **SIA** : le code CF (armé avec anomalies) correspond désormais à `armed_away`.
- **Alexa Devices** : liste de sons alignée sur l’application, paramètre `variant` facultatif. **SwitchBot Bluetooth** : batterie des aspirateurs en capteur dédié. **1-Wire** : attribut `raw_value` supprimé.

## 🩹 Versions correctives

Après chaque version mensuelle, Home Assistant publie des versions correctives qui ne contiennent que des corrections de bugs et des mises à jour de bibliothèques. Voici le détail de celles de la **2025.9**, d’après la liste officielle des changements. Le nombre indiqué compte tous les changements listés, mises à jour de bibliothèques comprises.

{% include ha-patches.html key="2025-9" %}

## 💾 Conseil de mise à jour

1. Faites une **sauvegarde complète** : **Paramètres › Système › Sauvegardes**.
2. Utilisateurs **Yale August** : prévoyez la reconnexion OAuth.
3. Ensuite, ouvrez une automatisation pour découvrir la barre latérale, et ajoutez le tableau de bord **Home** pour le tester.

## 📋 Résumé des nouveautés

| Fonctionnalité | Ce que ça change | Pour qui ? |
| --- | --- | --- |
| Barre latérale de l’éditeur | Vue d’ensemble + réglages côte à côte | Créateurs d’automatisations |
| Tableau de bord Home | Résumés, pièces, favoris | Toute la famille |
| Courbe de tendance | L’historique dans la tuile | Amateurs de capteurs |
| Jauge en barre | Batteries d’un coup d’œil | Tout le monde |
| Stockage détaillé | Trouver ce qui remplit le disque | Ceux qui manquent de place |

<div class="ha-avis" markdown="1">
### 💬 Mon avis

La barre latérale de l’éditeur change vraiment la façon de travailler sur une automatisation un peu longue : on ne perd plus le fil. Le tableau de bord Home pose les bases de ce qui deviendra la page d’accueil de Home Assistant, et la courbe de tendance dans la carte Tuile est le genre d’ajout qu’on adopte tout de suite. Une grosse version, mais sans piège majeur, hormis pour les utilisateurs de Yale August.
</div>

Et vous, la barre latérale de l’éditeur vous a convaincus ? Venez en parler sur [Forum Domotique](https://forumdomotique.com/) !

<p class="ha-signature">— XAV59213</p>
