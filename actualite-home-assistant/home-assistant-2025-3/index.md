---
layout: ha-release
title: "Home Assistant 2025.3 : des en-têtes pour vos tableaux de bord et une carte Tuile plus claire"
short_title: "2025.3 : en-têtes de vues et carte Tuile"
description: "Home Assistant 2025.3 (5 mars 2025) en français : en-têtes de vues, carte Tuile améliorée, SmartThings réécrit, réponses d’Assist en direct. Notes par XAV59213."
excerpt_fr: "Les tableaux de bord gagnent un en-tête avec texte et badges, la carte Tuile devient plus lisible et plus compacte, SmartThings renaît en connexion simplifiée et les LLM d’Assist répondent en direct."
image: /actualite-home-assistant/home-assistant-2025-3/images/cover.png
cover_alt: "Couverture : nouveautés de Home Assistant 2025.3, mars 2025"
date: 2025-03-05
release_date: 2025-03-05
section: actualite-ha
version: "2025.3"
month: "Mars 2025"
official_title: "2025.3: View those headers!"
release_url: https://www.home-assistant.io/blog/2025/03/05/release-20253/
changelog_url: https://www.home-assistant.io/changelogs/core-2025.3/
tags: [home-assistant, mise-a-jour, 2025.3]
seo:
  title: "Home Assistant 2025.3 – en-têtes et carte Tuile | XAV59213"
  type: NewsArticle
gallery:
  - src: images/dashboard-view-header.webp
    caption: "Le nouvel en-tête de vue : un titre, un texte d’accueil (Markdown ou template) et des badges."
  - src: images/tile-card-inline-features.webp
    caption: "Les fonctions de la carte Tuile peuvent se placer à droite de l’icône sur les cartes larges."
  - src: images/tile-card-clear-interactions.webp
    caption: "Un cercle autour de l’icône signale qu’un appui déclenche directement une action."
  - src: images/tile-card-switch-toggle.webp
    caption: "Nouvelle fonction : un interrupteur à bascule directement dans la carte Tuile."
  - src: images/tile-card-counter-actions.webp
    caption: "Nouvelle fonction : augmenter, diminuer ou remettre à zéro un compteur."
  - src: images/card-editor-improvements.webp
    caption: "L’éditeur de la carte Tuile, plus clair."
---

🌱 Le printemps approche et Home Assistant **2025.3**, sortie le **5 mars 2025**, s’occupe surtout de ce que l’on voit tous les jours : les **tableaux de bord**. Les vues gagnent un **en-tête** personnalisable, la **carte Tuile** reçoit une série de finitions bienvenues, les graphiques retrouvent des légendes lisibles et la carte gère enfin les marqueurs qui se chevauchent. Côté intégrations, l’événement du mois est le **retour de SmartThings**, entièrement réécrit.

<div class="ha-callout info" markdown="1">
**En bref**
- 🏷️ **En-têtes de vues** : titre, texte d’accueil (Markdown, templates) et badges.
- 🧱 **Carte Tuile** : interactions plus claires, fonctions en ligne, interrupteur et compteur.
- 💬 **Assist** : les réponses des LLM s’affichent en direct dans le chat.
- 📱 **SmartThings** réécrit : connexion avec un simple compte Samsung.
- 📈 Légendes des graphiques revues et regroupement des marqueurs sur la carte.
- 🧩 6 nouvelles intégrations, dont **WebDAV** et **Azure Storage** pour les sauvegardes.
</div>

## ✨ Les nouveautés phares

### 🏷️ Un en-tête pour chaque vue

Chaque vue d’un tableau de bord peut maintenant afficher un **en-tête** : un titre et un texte d’accueil écrits en **Markdown**, avec la possibilité d’utiliser des **templates** (« Bonsoir, il fait 19 °C dans le salon »…). Il offre aussi beaucoup de place pour les **badges**.

{% include ha-figure.html src="images/dashboard-view-header.webp" caption="Un en-tête de vue avec texte d’accueil et badges." %}

Comme souvent, tout est réglable : l’en-tête est **responsive** par défaut, mais peut être aligné à gauche ou centré, et les badges se placent **sous** le texte (par défaut) ou **au-dessus**. Un menu visuel aide à choisir.

### 🧱 La carte Tuile, peaufinée

La carte Tuile est l’une des plus polyvalentes de Home Assistant, et elle reçoit beaucoup d’attention :

- **Des interactions plus claires.** Appuyer sur l’icône allume-t-il la lumière ou ouvre-t-il la fiche ? Désormais, un **cercle de fond** autour de l’icône indique qu’un appui déclenche directement une action. Sans cercle, il ouvre les informations.
- **Des fonctions « en ligne ».** Sur une carte large, la première fonction (un curseur de luminosité par exemple) peut se placer **à droite de l’icône** au lieu d’en dessous. Attention : seule la première fonction peut être en ligne, les autres ne s’affichent alors pas.
- **Deux nouvelles fonctions** : un **interrupteur à bascule** pour les entités switch, et des boutons pour **augmenter, diminuer ou remettre à zéro un compteur**.
- **De petites animations** au survol et à l’appui, et la **navigation au clavier** (Tab et Maj+Tab).
- **Un éditeur plus clair**, qui montre mieux l’effet de chaque option.

{% include ha-figure.html src="images/tile-card-inline-features.webp" caption="Une fonction placée en ligne, à droite de l’icône." %}

👉 **Comment en profiter :** modifiez une carte Tuile, ajoutez une fonction (luminosité, position de volet…) et choisissez sa position **en ligne** ; agrandissez la carte en largeur pour lui laisser de la place.

### 💬 Assist répond en direct

Si un LLM (ChatGPT par exemple) sert d’agent conversationnel à Assist, ses réponses s’affichent maintenant **au fil de l’écriture** dans le chat texte, au lieu d’apparaître d’un bloc à la fin. Bonus : les commandes sont exécutées dès qu’elles arrivent, sans attendre la fin du message. Les autres nouveautés vocales du moment sont détaillées dans le billet officiel *Speech-to-Phrase brings voice home* (chapitre 9 de la voix).

### 📱 SmartThings renaît

En décembre, SmartThings avait coupé l’ancienne méthode d’authentification. Grâce à une collaboration étroite avec SmartThings, l’intégration est **entièrement réécrite** : plus de routage, de port à ouvrir ni de compte développeur, **on se connecte simplement avec son compte Samsung**. Les mises à jour en temps réel fonctionnent **sans exposer votre instance à Internet**. Les notes saluent aussi la communauté, qui a envoyé des données de test pour peaufiner l’intégration.

### 📈 Graphiques et carte

Après le changement de moteur de graphiques en février, beaucoup trouvaient les **légendes** moins bonnes. Elles s’affichent désormais sous le graphique, avec un bouton « … » s’il y en a trop, et une option permet de les garder entièrement visibles. On peut aussi **zoomer par double-clic**, ou sélectionner une plage en maintenant **Ctrl/Cmd**.

Sur la **carte Map**, les entités proches sont désormais **regroupées** ; en zoomant, les marqueurs s’écartent en « araignée » avec un trait vers leur position. Un interrupteur désactive temporairement le regroupement.

## 🧩 Nouvelles intégrations

✅ Six nouveautés :

- **Azure Storage** et **WebDAV** : deux nouveaux emplacements pour vos sauvegardes (WebDAV ouvre la porte à de nombreux services et NAS).
- **IOmeter** : lecture locale des données des boîtiers IOmeter.
- **PG LAB Electronics** : les appareils PG LAB Electronics.
- **SensorPush Cloud** : les capteurs SensorPush via leur service en ligne.
- **SNOO** : l’état du berceau connecté SNOO.

Intégrations virtuelles ajoutées : **Burbank Water and Power** (via Opower), **LINAK** (via Idasen Desk), et **Heicko**, **Linx**, **Smart Rollos**, **Ublockout** (via Motionblinds).

## 🔧 Améliorations notables

- **Home Connect** : gros travail de fond sur l’intégration des électroménagers Bosch/Siemens.
- **ESPHome** : nouvelle option pour recopier les journaux de l’appareil dans ceux de Home Assistant, pratique pour déboguer.
- **OpenAI** : modèles de raisonnement `o1`, `o1-preview`, `o1-mini` et `o3-mini`.
- **Shelly** : capteurs d’inondation de 4e génération et entités d’événements de scripts.
- **SwitchBot** : la télécommande SwitchBot Remote. **UniFi** : règles par zone de la version 9. **Govee** : effets lumineux.
- Moins de rafraîchissements forcés du navigateur après une mise à jour, **redirection vers la page de l’appareil** après l’ajout d’une intégration, fenêtre de pièce plus compacte, marge supérieure optionnelle pour les vues en sections.
- Nouvelles classes de capteurs : **direction du vent** et **consommation par distance** (kWh/100 km, kWh/100 mi, mi/kWh).

## ⚠️ Breaking changes à surveiller

- **Automatisations et scripts** : les variables `wait` et celles d’un `response_variable` défini dans un bloc imbriqué remontent désormais vers les blocs parents, y compris depuis `parallel`. Vérifiez les scripts qui comptaient sur l’ancien comportement.
- **Home Connect** : certains programmes non documentés disparaissent, les clés non documentées ne sont plus acceptées dans les actions, et une seule configuration est autorisée.
- **MQTT** : fin de l’ancien `color_mode` des lumières JSON (déprécié depuis 2024.4).
- **Proximity** : la distance est mesurée jusqu’au **bord** de la zone (rayon compris) et non plus jusqu’au centre ; ajustez vos seuils.
- **SmartThings** : capteurs d’énergie et de puissance retirés des appareils à interrupteur qui n’en avaient pas réellement, et de nombreux états renommés.
- **GPSD** : anciens attributs supprimés. **Synology DSM** : intervalle de scrutation fixé à 15 minutes. **TechnoVE** : `high_charge_period` devient `high_tariff_period`.

## 🩹 Versions correctives

Après chaque version mensuelle, Home Assistant publie des versions correctives qui ne contiennent que des corrections de bugs et des mises à jour de bibliothèques. Voici le détail de celles de la **2025.3**, d’après la liste officielle des changements. Le nombre indiqué compte tous les changements listés, mises à jour de bibliothèques comprises.

{% include ha-patches.html key="2025-3" %}

## 💾 Conseil de mise à jour

1. Faites une **sauvegarde complète** : **Paramètres › Système › Sauvegardes**.
2. Utilisateurs de **SmartThings** : prévoyez de reconfigurer l’intégration et de vérifier vos automatisations (états renommés).
3. Si vous utilisez **Proximity**, relisez vos seuils de distance.

## 📋 Résumé des nouveautés

| Fonctionnalité | Ce que ça change | Pour qui ? |
| --- | --- | --- |
| En-têtes de vues | Titre, texte et badges en haut | Créateurs de tableaux de bord |
| Carte Tuile | Plus lisible, plus compacte | Tout le monde |
| Réponses en direct | Les LLM écrivent au fil de l’eau | Utilisateurs d’Assist + IA |
| SmartThings | Connexion par compte Samsung | Foyers Samsung |
| WebDAV / Azure | Nouveaux emplacements de sauvegarde | Ceux qui ont un NAS ou un cloud |

<div class="ha-avis" markdown="1">
### 💬 Mon avis

Une version très « tableau de bord », et c’est tant mieux : le petit cercle autour de l’icône de la carte Tuile répond à une question que tout le monde s’est posée un jour. L’en-tête de vue avec template est une jolie porte d’entrée pour personnaliser l’accueil de la maison. Et le retour de SmartThings sans bricolage réseau va soulager beaucoup de monde.
</div>

Et vous, vous avez déjà ajouté un en-tête à votre tableau de bord ? Venez en parler sur [Forum Domotique](https://forumdomotique.com/) !

<p class="ha-signature">— XAV59213</p>
