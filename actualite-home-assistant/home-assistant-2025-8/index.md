---
layout: ha-release
title: "Home Assistant 2025.8 : l’été de l’IA, avec AI Task et les suggestions intelligentes"
short_title: "2025.8 : AI Task et suggestions par IA"
description: "Home Assistant 2025.8 (6 août 2025) en français : AI Task, bouton « Suggérer avec l’IA », OpenRouter, flux d’énergie, contrôle des membres d’un groupe. Notes par XAV59213."
excerpt_fr: "AI Task confie des tâches à l’IA (compter les poules sur une image de caméra !), un bouton propose nom et étiquettes de vos automatisations, le tableau Énergie gagne un diagramme de flux et les groupes se pilotent membre par membre."
image: /actualite-home-assistant/home-assistant-2025-8/images/cover.png
cover_alt: "Couverture : nouveautés de Home Assistant 2025.8, août 2025"
date: 2025-08-06
release_date: 2025-08-06
section: actualite-ha
version: "2025.8"
month: "Août 2025"
official_title: "2025.8: The summer of AI ☀️"
release_url: https://www.home-assistant.io/blog/2025/08/06/release-20258/
changelog_url: https://www.home-assistant.io/changelogs/core-2025.8/
tags: [home-assistant, mise-a-jour, 2025.8]
seo:
  title: "Home Assistant 2025.8 – AI Task et suggestions IA | XAV59213"
  type: NewsArticle
gallery:
  - src: images/group-control-more-info.webp
    caption: "Piloter chaque lumière ou volet d’un groupe depuis la fiche du groupe."
  - src: images/energy-dashboard-energy-flow.webp
    caption: "Le nouveau diagramme de flux d’énergie : d’où vient l’énergie et où elle va."
  - src: images/time-trigger-weekday.webp
    caption: "Le déclencheur horaire accepte désormais des jours de la semaine."
  - src: images/ai-suggestions.webp
    caption: "Choisir l’entité AI Task par défaut dans Paramètres › Système › Général."
  - src: images/suggest-with-ai.webp
    caption: "Le bouton « Suggérer avec l’IA », visible seulement si on l’active."
  - src: images/save-automation.webp
    caption: "À l’enregistrement d’une automatisation, l’IA propose nom, description, catégorie et étiquettes."
---

🏖️ En plein été, Home Assistant **2025.8** sort le **6 août 2025** sous le titre *The summer of AI*. L’équipe y pose une fondation importante pour l’intelligence artificielle : **AI Task**, qui permet de confier une tâche à une IA et de récupérer un résultat structuré, réutilisable dans une automatisation. Point essentiel souligné par les notes : **rien de tout cela n’apparaît si vous ne configurez pas d’intégration d’IA**. Ceux qui n’en veulent pas chez eux ne verront aucune différence. Le coup de cœur de Frenck est d’ailleurs ailleurs : on peut désormais **piloter chaque membre d’un groupe** depuis sa fiche.

<div class="ha-callout info" markdown="1">
**En bref**
- 🤖 **AI Task** : générer des données avec l’IA, à partir de texte, de fichiers ou d’images de caméra.
- ✨ Bouton **« Suggérer avec l’IA »** pour nommer et ranger automatisations et scripts (désactivé par défaut).
- 🗣️ Synthèse vocale **en flux** pour les voix du Cloud : la réponse commence plus vite.
- 💡 **Membres d’un groupe** pilotables un par un.
- 📅 **Jours de la semaine** dans le déclencheur horaire.
- ⚡ **Flux d’énergie** dans le tableau Énergie.
</div>

## ✨ Les nouveautés phares

### 🤖 AI Task : confier une tâche à l’IA

**AI Task** est une nouvelle intégration. Après avoir ajouté une sous-entrée « AI Task » dans l’intégration d’IA de votre choix (OpenAI, Google, Ollama…), une entité apparaît. La nouvelle action **`ai_task.generate_data`** permet alors de demander quelque chose à l’IA, en lui joignant **des fichiers ou une image de caméra**, et d’obtenir la réponse **en texte ou dans une structure de données** que vous définissez. Elle s’utilise dans les automatisations, les scripts et les entités template.

L’exemple des notes officielles est savoureux : une entité template qui, toutes les cinq minutes, envoie l’image de la caméra du poulailler et demande **combien d’oiseaux s’y trouvent**, puis stocke ce nombre dans un capteur. Un **blueprint** officiel permet aussi d’analyser les images d’une caméra.

**Pour l’essayer, pas à pas :**
1. Configurez une intégration d’IA (en local avec Ollama, ou dans le cloud).
2. Ajoutez-lui une sous-entrée **AI Task**.
3. Dans **Paramètres › Système › Général**, choisissez cette entité comme **entité AI Task par défaut** (pratique pour les blueprints).
4. Utilisez l’action `ai_task.generate_data` dans une automatisation, ou importez le blueprint d’analyse de caméra.

### ✨ « Suggérer avec l’IA »

Une fois une entité AI Task par défaut définie, et **uniquement si vous l’activez** dans les réglages « Suggestions IA », un bouton **Suggérer avec l’IA** apparaît. Dans cette version, il se trouve dans la fenêtre d’**enregistrement des automatisations et des scripts** : il propose un nom, une description, une catégorie et des étiquettes, en tenant compte de celles que vous utilisez déjà.

{% include ha-figure.html src="images/save-automation.webp" caption="L’IA propose nom, description, catégorie et étiquettes." %}

⚠️ **Confidentialité :** les notes le précisent, cette fonction envoie **tout le contenu de l’automatisation**, ainsi que les noms de vos autres automatisations et étiquettes, au LLM. Un bon usage pour un **LLM local**.

### 🗣️ Des réponses vocales plus rapides

Les réponses longues d’un LLM (résumé de la maison, recherche sur le Web…) faisaient attendre, car la voix ne démarrait qu’une fois la réponse entièrement générée. La synthèse vocale peut désormais **commencer avant la fin** de la génération. Déjà disponible pour **Piper** (local) le mois précédent, c’est maintenant le cas pour les **voix de Home Assistant Cloud** (aujourd’hui Home Assistant Link). Gain notable avec une IA locale lente ou de longues annonces.

### 💡 Piloter un membre du groupe

Dans la fiche d’un **groupe de lumières ou de volets**, on voit désormais **chaque membre** et on peut le piloter individuellement, sans quitter la fenêtre. Petit changement, grand confort. Et l’ordre des membres d’un groupe se modifie désormais.

{% include ha-figure.html src="images/group-control-more-info.webp" caption="Les membres d’un groupe de lumières, pilotables un par un." %}

### 📅 Les jours de la semaine dans le déclencheur horaire

Le **déclencheur horaire** accepte maintenant une liste de **jours de la semaine**. Fini la condition supplémentaire pour « tous les jours ouvrés à 7 h » : tout se règle dans le déclencheur.

### ⚡ Le flux d’énergie

Inspiré de la carte personnalisée *Sankey Chart*, un nouveau **diagramme de flux** dans le tableau **Énergie** montre précisément **d’où vient l’énergie et où elle va**.

{% include ha-figure.html src="images/energy-dashboard-energy-flow.webp" caption="Le diagramme de flux du tableau Énergie." %}

### 🏠 Et aussi

- **Tableau de bord Pièces** : on peut afficher la **première caméra** d’une pièce, ou son image ou son icône, dans l’éditeur.
- **Interface plus accessible** : couleur principale et boutons revus pour respecter le niveau **WCAG AA** (contraste, lisibilité), avec des styles de boutons distincts selon leur importance.

## 🧩 Nouvelles intégrations

✅ Quatre nouveautés :

- **OpenRouter** : plus de 400 modèles de langage via une interface unique.
- **Ubiquiti UISP airOS** : les liaisons sans fil point à point airOS, en local.
- **Uptime Kuma** : la disponibilité de vos services et sites.
- **Volvo** : batterie, position et informations de votre véhicule Volvo.

Intégrations virtuelles : **Bauknecht** (via Whirlpool) et **Z-Box Hub** (via Fibaro). **Datadog** se configure depuis l’interface.

## 🔧 Améliorations notables

- **PlayStation Network** : statut en ligne (le vôtre et celui des amis), jeu en cours, abonnement PS Plus, notifications et PS Vita.
- **Reolink** : signal Wi-Fi des caméras, durées de pré- et post-enregistrement.
- **AI Task** et **OpenAI** acceptent caméras et fichiers en pièce jointe.
- **WiZ** et **SwitchBot Cloud** : ventilateurs. **Velux** : détection de pluie des fenêtres équipées. **SmartThings** : aspirateurs. **Matter** : micro-ondes et contrôle de température.
- **KNX** : nouveau moniteur de groupe avec filtres et recherche. **Pi-hole** : API v6. **Immich** : envoi de fichiers. **Nord Pool**, **Amber Electric**, **OSO Energy**, **Awair**, **YoLink**, **GIOS**, **IMGW-PIB**, **Russound** : nouvelles fonctions.
- Nouvelle classe **humidité absolue**, téléchargement des analyses d’appareils dans les diagnostics, aperçu dans les options de **History Stats**.
- **Templates** : volets, ventilateurs, lumières, serrures et aspirateurs créables depuis l’interface, modèles de disponibilité dans l’interface, état « ouverture » pour les serrures.

🏆 Côté qualité : **AirGradient**, **inexogy**, **EHEIM Digital**, **Pegel Online** et **Tankerkönig** passent **platine** ; **Alexa Devices**, **Homee** et **Mealie** **argent** ; **Onkyo** et **Ring** **bronze**.

## ⚠️ Breaking changes à surveiller

- **Lecteurs multimédias** : ADB, Apple TV, Cambridge Audio, LOOKin, Mediaroom, Roku, Snapcast et PS4 passent à l’état `off` au lieu de `standby`.
- **Aspirateurs** : la propriété batterie disparaît au profit d’un **capteur de batterie** (Ecovacs, Matter, Miele, Roborock, Tuya).
- **Templates** : `None` dans un capteur binaire donne désormais `unknown` et non plus `off`.
- **UniFi Protect** : version **6.0.0 minimum** (nouvelle API publique, clé d’API créée automatiquement si possible).
- **Z-Wave** : zwave-js-server **3.2.1** minimum (module Z-Wave JS 0.20.0, Z-Wave JS UI 4.8.0).
- **Reolink** : le signal Wi-Fi passe d’un nombre de barres (0 à 4) à une valeur en **dBm**.
- **Whirlpool** : l’état de la porte devient un capteur binaire. **Husqvarna Automower** : nom de la tondeuse en préfixe des événements du calendrier.

## 🩹 Versions correctives

Après chaque version mensuelle, Home Assistant publie des versions correctives qui ne contiennent que des corrections de bugs et des mises à jour de bibliothèques. Voici le détail de celles de la **2025.8**, d’après la liste officielle des changements. Le nombre indiqué compte tous les changements listés, mises à jour de bibliothèques comprises.

{% include ha-patches.html key="2025-8" %}

## 💾 Conseil de mise à jour

1. Faites une **sauvegarde complète** : **Paramètres › Système › Sauvegardes**.
2. Utilisateurs **Z-Wave** : mettez à jour le module Z-Wave JS (ou Z-Wave JS UI) **avant** Home Assistant.
3. Vérifiez vos automatisations qui utilisent l’état `standby` d’un lecteur ou la batterie d’un aspirateur.

## 📋 Résumé des nouveautés

| Fonctionnalité | Ce que ça change | Pour qui ? |
| --- | --- | --- |
| AI Task | L’IA produit des données utilisables | Curieux de l’IA |
| Suggérer avec l’IA | Nom et étiquettes proposés | Ceux qui ont beaucoup d’automatisations |
| Membres d’un groupe | Pilotage individuel | Tout le monde |
| Jours dans le déclencheur horaire | Automatisations plus simples | Créateurs d’automatisations |
| Flux d’énergie | Voir circuler l’énergie | Propriétaires de panneaux solaires |

<div class="ha-avis" markdown="1">
### 💬 Mon avis

J’apprécie la manière dont l’IA arrive : optionnelle, invisible si on ne la configure pas, et transparente sur ce qui est envoyé au LLM. AI Task ouvre des usages très concrets autour des caméras. Mais ce que j’utiliserai le plus, ce sont les petites choses : les jours de la semaine dans le déclencheur horaire et le contrôle des membres d’un groupe. Attention en revanche aux utilisateurs Z-Wave : la mise à jour du module est obligatoire.
</div>

Et vous, vous laissez entrer l’IA dans votre maison ? Venez en parler sur [Forum Domotique](https://forumdomotique.com/) !

<p class="ha-signature">— XAV59213</p>
