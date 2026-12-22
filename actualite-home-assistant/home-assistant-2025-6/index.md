---
layout: ha-release
title: "Home Assistant 2025.6 : des sélecteurs plus malins et le Bluetooth enfin visible"
short_title: "2025.6 : sélecteurs et carte du Bluetooth"
description: "Home Assistant 2025.6 (11 juin 2025) en français : sélecteurs repensés, graphe des connexions Bluetooth, fin annoncée des installations Core et Supervised. Notes par XAV59213."
excerpt_fr: "Tous les sélecteurs profitent de la recherche améliorée, le Bluetooth se visualise enfin, la barre latérale suit votre profil, et l’équipe annonce la fin des installations Core, Supervised et 32 bits."
image: /actualite-home-assistant/home-assistant-2025-6/images/cover.png
cover_alt: "Couverture : nouveautés de Home Assistant 2025.6, juin 2025"
date: 2025-06-11
release_date: 2025-06-11
section: actualite-ha
version: "2025.6"
month: "Juin 2025"
official_title: "2025.6: Getting picky about Bluetooth"
release_url: https://www.home-assistant.io/blog/2025/06/11/release-20256/
changelog_url: https://www.home-assistant.io/changelogs/core-2025.6/
tags: [home-assistant, mise-a-jour, 2025.6]
seo:
  title: "Home Assistant 2025.6 – sélecteurs et Bluetooth | XAV59213"
  type: NewsArticle
gallery:
  - src: images/new-device-picker.webp
    caption: "Le nouveau sélecteur d’appareils, avec les logos des fabricants."
  - src: images/bluetooth-connection-graph.webp
    caption: "Le graphe des connexions Bluetooth : en direct ou via un proxy."
  - src: images/areas-dashboard.webp
    caption: "Le tableau de bord Pièces gagne une section « Actions » (scripts, automatisations, scènes)."
  - src: images/sidebar-customization.webp
    caption: "Personnaliser la barre latérale par glisser-déposer ; les réglages suivent votre profil."
  - src: images/group-media-players-from-media-player-card.webp
    caption: "Grouper des lecteurs multimédias directement depuis leur carte."
  - src: images/reset-entity-id.webp
    caption: "Un bouton pour rétablir l’identifiant d’origine d’une entité."
---

☀️ Home Assistant **2025.6** sort le **11 juin 2025**, une semaine plus tard que d’habitude. Frenck explique que cette semaine supplémentaire a servi à peaufiner et tester la version en bêta. Comme en mai, c’est une version riche en **petits conforts** : après le sélecteur d’entités, ce sont **tous les autres sélecteurs** qui sont améliorés, et le **Bluetooth** devient enfin lisible grâce à un graphe des connexions. Elle contient aussi une annonce importante pour une minorité d’utilisateurs : la fin programmée des installations **Core**, **Supervised** et des systèmes **32 bits**.

<div class="ha-callout info" markdown="1">
**En bref**
- 🔎 Sélecteurs de pièces, étages, étiquettes, catégories, utilisateurs et appareils : même recherche améliorée.
- 📶 **Graphe des connexions Bluetooth**, y compris les appareils à portée pas encore connus.
- 🧭 Barre latérale personnalisée **enregistrée dans le profil** (elle vous suit partout).
- 🔊 **Grouper des lecteurs multimédias** depuis leur carte.
- ⚠️ Installations **Core** et **Supervised** et architectures **32 bits** dépréciées (fin du support avec la 2025.12).
- 🧩 6 nouvelles intégrations, dont **Alexa Devices**, **Immich** et **Paperless-ngx**.
</div>

## ✨ Les nouveautés phares

### 🔎 Tous les sélecteurs y passent

Les « sélecteurs » sont ces listes déroulantes qui servent à choisir une entité, un appareil, une pièce… partout dans Home Assistant. Après le succès du nouveau sélecteur d’entités en mai, sa recherche est affinée selon vos retours et **étendue aux sélecteurs de pièces, catégories, étages, étiquettes, utilisateurs et appareils**. Le sélecteur d’**appareils** adopte le même style, avec les **logos des fabricants**.

{% include ha-figure.html src="images/new-device-picker.webp" caption="Le sélecteur d’appareils, cohérent avec celui des entités." %}

### 📶 Le Bluetooth se dévoile

Avec des proxys Bluetooth ESPHome, on peut couvrir toute la maison… mais difficile de savoir qui passe par où. L’intégration **Bluetooth** propose maintenant une **visualisation** des connexions : chaque appareil, relié directement à Home Assistant ou via un proxy. Elle montre aussi les **appareils à portée mais pas encore connus** de Home Assistant. Dans la foulée, la visualisation du réseau **Zigbee** reçoit le même style.

{% include ha-figure.html src="images/bluetooth-connection-graph.webp" caption="Le graphe des connexions Bluetooth." %}


### 🏠 Le tableau de bord Pièces s’affine

Le tableau de bord expérimental d’avril évolue : une section **Actions** regroupe scripts, automatisations et scènes de la pièce ; la section **Autres** accueille nombres, boutons, compteurs et minuteurs ; et « Divertissement » devient **Lecteurs multimédias**.

### 🧭 Une barre latérale qui vous suit

On peut réorganiser et masquer les éléments de la barre latérale (appui long sur « Home Assistant » en haut, ou depuis le profil). Désormais, une fenêtre claire permet de **glisser-déposer** les éléments et de les masquer d’un clic sur l’œil. Surtout, la personnalisation est **enregistrée dans votre profil** : elle n’est plus perdue en passant du Wi-Fi de la maison à l’extérieur dans l’application mobile, et elle vous suit sur tous vos appareils.

### 🔊 Grouper ses enceintes depuis la carte

Grouper ou dégrouper des lecteurs multimédias n’était possible que par des actions dans des automatisations ou des scripts. La **carte lecteur multimédia** le permet maintenant directement, pour les lecteurs qui prennent en charge cette fonction.

{% include ha-figure.html src="images/group-media-players-from-media-player-card.webp" caption="Ajouter un lecteur au groupe depuis la carte." %}

### ↩️ Rétablir les identifiants d’entités

Vous avez renommé une entité et voulez revenir à son identifiant d’origine ? Une icône **Réinitialiser** apparaît dans le champ de l’identifiant. Et sur la page d’un appareil, le menu ⋮ propose **Recréer les identifiants d’entités** pour toutes ses entités d’un coup.

### ⚠️ Fin annoncée des installations Core, Supervised et 32 bits

Annonce importante, même si elle ne concerne qu’une petite partie des utilisateurs :
- les méthodes d’installation **Core** (Home Assistant dans un environnement Python) et **Supervised** (Supervisor installé sur votre propre système) sont **dépréciées** ; le projet se concentre sur **Home Assistant OS** et **Home Assistant Container** ;
- les architectures **32 bits** (**i386**, **armhf**, **armv7**) sont aussi dépréciées.

Si vous êtes concerné, une **réparation** apparaît après la mise à jour, avec des conseils de migration. Ces configurations restent prises en charge pendant **six mois, jusqu’à la 2025.12** ; elles continueront à fonctionner ensuite, mais sans mises à jour ni assistance officielle. Pas de réparation ? Vous n’êtes pas concerné.

## 🧩 Nouvelles intégrations

✅ Six nouveautés :

- **Alexa Devices** : piloter vos appareils Amazon (Echo, Fire TV, appareils compatibles Alexa).
- **Immich** : la solution auto-hébergée de sauvegarde de photos et vidéos.
- **Paperless-ngx** : suivre et gérer vos documents numérisés.
- **Probe Plus** : thermomètres de cuisson Bluetooth compatibles avec l’application PROBE PLUS.
- **Swing2Sleep Smarla** : le berceau motorisé Smarla.
- **Zimi Cloud Connect** : les produits Zimi.

Intégration virtuelle : **Kaiser Nienhaus** (via Motionblinds). **RTSPtoWebRTC** est retirée, remplacée par go2rtc.

## 🔧 Améliorations notables

- **ESPHome** : mise à jour des appareils en **veille profonde**, une bonne nouvelle pour les montages sur batterie.
- **Shelly** : les appareils multicanaux utilisent des **sous-appareils**.
- **SmartThings** : plaques de cuisson, chauffe-eau, vitesses de hotte, températures du congélateur, pompes à chaleur par zone, pression atmosphérique…
- **Miele** : aspirateurs, étapes de séchage, prévisions d’énergie et d’eau.
- **SwitchBot** : aspirateurs, serrures Lock Ultra et Lock Lite. **Sonos** : listes de lecture dans les favoris. **Anthropic** : Claude 4. **Homee** : ventilateurs et alarmes. **Teslemetry**, **Airthings**, **Squeezebox**, **Whois**, **Kostal Plenticore**, **Comelit** : nouvelles entités.
- **Sauvegardes** : réparation si des modules ou dossiers n’ont pas été sauvegardés, sauvegarde correcte lors de la mise à jour automatique d’un module, entité d’événement pour les sauvegardes automatiques.
- **Cloud** : une réparation prévient quand l’abonnement a expiré.
- **Matter** : type d’appareil pompe. **Templates** : syntaxe YAML moderne pour ventilateurs, serrures, alarmes, aspirateurs et volets, volets à déclencheur, filtre `from_hex`.
- Nouvelles unités : **énergie réactive**, **Wh/km**, **mg/m³**, **litres** pour le gaz. Nouvelle action **`recorder.get_statistics`**.

🏆 Côté qualité : **SwitchBot** atteint **or**, **Shelly** **argent**.

## ⚠️ Breaking changes à surveiller

- **Met Office** : l’ancienne API est arrêtée ; il faut une **nouvelle clé** DataHub. Les capteurs changent (prévisions horaires réelles, un seul capteur de visibilité, plus de jeux « daily » et « 3-hourly »).
- **Installations Core, Supervised et 32 bits** : dépréciées, voir plus haut.

## 🩹 Versions correctives

Après chaque version mensuelle, Home Assistant publie des versions correctives qui ne contiennent que des corrections de bugs et des mises à jour de bibliothèques. Voici le détail de celles de la **2025.6**, d’après la liste officielle des changements. Le nombre indiqué compte tous les changements listés, mises à jour de bibliothèques comprises.

{% include ha-patches.html key="2025-6" %}

## 💾 Conseil de mise à jour

1. Faites une **sauvegarde complète** : **Paramètres › Système › Sauvegardes**.
2. Après la mise à jour, regardez le **centre de réparation** : une alerte de dépréciation signifie qu’il faut prévoir une migration avant la fin de l’année.
3. Si vous utilisez **Met Office**, préparez votre nouvelle clé d’API.

## 📋 Résumé des nouveautés

| Fonctionnalité | Ce que ça change | Pour qui ? |
| --- | --- | --- |
| Sélecteurs améliorés | Recherche cohérente partout | Tout le monde |
| Graphe Bluetooth | Voir qui passe par quel proxy | Utilisateurs de capteurs BLE |
| Barre latérale dans le profil | Même menu sur tous les appareils | Utilisateurs mobiles |
| Groupes multimédias | Depuis la carte | Amateurs de multiroom |
| Dépréciations | Core, Supervised, 32 bits | Installations atypiques |

<div class="ha-avis" markdown="1">
### 💬 Mon avis

Le graphe Bluetooth est un vrai cadeau pour ceux qui ont multiplié les proxys ESPHome : on comprend enfin pourquoi un capteur décroche. La barre latérale qui suit le profil corrige un agacement de longue date. Quant à l’annonce sur Core, Supervised et le 32 bits, elle ne surprend pas : mieux vaut un projet concentré sur deux méthodes d’installation bien maintenues. Si une réparation s’affiche chez vous, ne paniquez pas, vous avez jusqu’à la fin de l’année pour migrer.
</div>

Et vous, êtes-vous concerné par la fin des installations Supervised ? Venez en parler sur [Forum Domotique](https://forumdomotique.com/) !

<p class="ha-signature">— XAV59213</p>
