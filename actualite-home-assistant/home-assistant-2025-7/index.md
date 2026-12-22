---
layout: ha-release
title: "Home Assistant 2025.7 : Assist pose les questions, et la carte Pièce fait peau neuve"
short_title: "2025.7 : Assist pose les questions"
description: "Home Assistant 2025.7 (2 juillet 2025) en français : action « Ask Question » pour Assist, carte Pièce repensée, sous-entrées d’intégrations, éditeurs plein écran. Notes par XAV59213."
excerpt_fr: "Assist peut désormais poser une question et agir selon votre réponse, en local. La carte Pièce est redessinée, les intégrations gagnent des sous-entrées (enfin des appareils MQTT depuis l’interface) et les éditeurs de code passent en plein écran."
image: /actualite-home-assistant/home-assistant-2025-7/images/cover.png
cover_alt: "Couverture : nouveautés de Home Assistant 2025.7, juillet 2025"
date: 2025-07-02
release_date: 2025-07-02
section: actualite-ha
version: "2025.7"
month: "Juillet 2025"
official_title: "2025.7: That's the question"
release_url: https://www.home-assistant.io/blog/2025/07/02/release-20257/
changelog_url: https://www.home-assistant.io/changelogs/core-2025.7/
tags: [home-assistant, mise-a-jour, 2025.7]
seo:
  title: "Home Assistant 2025.7 – Assist pose les questions | XAV59213"
  type: NewsArticle
gallery:
  - src: images/ask_question.webp
    caption: "La nouvelle action « Ask Question » : Assist pose une question et traite la réponse."
  - src: images/area-card.webp
    caption: "La carte Pièce redessinée, compacte ou détaillée avec caméra et commandes."
  - src: images/areas-dashboard.webp
    caption: "La vue d’ensemble du tableau de bord Pièces s’appuie sur la nouvelle carte."
  - src: images/add-mqtt-device-using-sub-entry.webp
    caption: "Ajouter un appareil MQTT depuis l’interface grâce aux sous-entrées."
  - src: images/new-integrations-page.webp
    caption: "La page d’une intégration montre désormais ses appareils, services et sous-entrées."
  - src: images/improved-add-dashboard-dialog.webp
    caption: "La fenêtre d’ajout de tableau de bord, redessinée."
---

🌡️ En pleine vague de chaleur sur l’Europe, Home Assistant **2025.7** sort le **2 juillet 2025**. Frenck se dit particulièrement enthousiaste : avec l’action **Ask Question**, Assist ne se contente plus de répondre, il peut **prendre l’initiative de poser une question** et agir selon votre réponse. La version apporte aussi une **carte Pièce** entièrement redessinée, les **sous-entrées d’intégrations** et des **éditeurs de code en plein écran**.

<div class="ha-callout info" markdown="1">
**En bref**
- 🗣️ Action **Ask Question** : Assist pose une question et votre automatisation traite la réponse, en local.
- 🏠 **Carte Pièce** redessinée façon carte Tuile, et nouvelle vue d’ensemble du tableau de bord Pièces.
- 🧩 **Sous-entrées** d’intégrations : une seule connexion, plusieurs usages (et des appareils MQTT créés depuis l’interface).
- 🗂️ Page d’intégration revue : appareils et services visibles directement.
- 🖥️ Éditeurs de code et de templates en **plein écran**.
- 🧩 4 nouvelles intégrations, dont **PlayStation Network**.
</div>

## ✨ Les nouveautés phares

### 🗣️ Assist pose les questions

Jusqu’ici, Assist était surtout « transactionnel » : on parle, il répond ou agit, et c’est terminé. La nouvelle action **`assist_satellite.ask_question`** permet de construire de **vraies conversations** depuis une automatisation : poser une question, récupérer la réponse, et poursuivre.

{% include ha-figure.html src="images/ask_question.webp" caption="L’action Ask Question dans l’éditeur d’automatisations." %}

Le gros atout : on peut **définir les réponses attendues**, sur lesquelles le moteur local **Speech-to-Phrase** s’entraîne. Des conversations personnalisées **entièrement locales**, donc. Pour démarrer, un **blueprint** officiel couvre le cas le plus courant, la question fermée **oui/non**, avec une cinquantaine de façons de dire oui ou non (en anglais, « *Make it so* » ou « *Let’s not* » sont compris). Les notes donnent aussi un exemple YAML où Assist demande quel genre de musique écouter, puis lance une playlist ou un artiste selon la réponse.

**Idée d’usage :** « La porte du garage est ouverte depuis 30 minutes, je la ferme ? », et selon le « oui » ou le « non », l’automatisation agit.

### 🏠 La carte Pièce repensée

La **carte Pièce**, introduite il y a quelques années, s’intégrait mal à la vue en sections. Elle est entièrement **redessinée dans l’esprit de la carte Tuile** :
- version **compacte** (icône et nom de la pièce) ou **détaillée** (flux caméra, boutons pour les lumières ou les ventilateurs) ;
- commandes **au choix et réorganisables**, et prise en charge des **volets**.

⚠️ Si vous utilisez déjà des cartes Pièce, il faudra **reconfigurer leurs commandes**.

{% include ha-figure.html src="images/area-card.webp" caption="La carte Pièce, en version compacte et détaillée." %}

Le tableau de bord expérimental **Pièces** en profite : sa **vue d’ensemble** utilise cette carte pour piloter les principaux appareils de chaque pièce d’un geste, et sert de point de navigation vers les pages détaillées.

### 🧩 Les sous-entrées d’intégrations

Pourquoi fallait-il saisir sa clé d’API pour chaque agent IA, alors qu’ils utilisent la même ? Pourquoi s’authentifier pour chaque calendrier d’un même compte ? Pourquoi ne pouvait-on pas ajouter d’appareil MQTT depuis l’interface ? Les **sous-entrées** répondent à tout cela : l’intégration principale garde les **identifiants**, et chaque sous-entrée définit un usage (un calendrier, un agent IA avec son propre prompt, un appareil MQTT…).

Intégrations concernées dans cette version : **Anthropic**, **Google Generative AI**, **MQTT**, **Ollama**, **OpenAI Conversation** et **Telegram Bot**.

{% include ha-figure.html src="images/add-mqtt-device-using-sub-entry.webp" caption="Un appareil MQTT ajouté depuis l’interface, via une sous-entrée." %}

La **page d’une intégration** est aussi revue : elle montre les sous-entrées, mais aussi **les appareils et services** fournis par chaque configuration. On voit enfin d’un coup d’œil quel appareil dépend de quoi.

### 🖥️ Éditeurs en plein écran

Tous les éditeurs de code (automatisations, scripts, templates, YAML…) gagnent un bouton **agrandir** en haut à droite pour passer en **plein écran**. Un confort énorme pour les longues configurations, surtout sur tablette ou smartphone.

### ➕ Créer un tableau de bord, plus simplement

La fenêtre d’**ajout de tableau de bord** est redessinée, plus claire, dans le style des autres fenêtres récemment revues.

## 🧩 Nouvelles intégrations

✅ Quatre nouveautés :

- **Altruist** : le capteur de qualité d’air Altruist, en local (température, humidité, PM2,5/PM10, CO₂, bruit…).
- **PlayStation Network** : le jeu en cours et ses informations sur votre tableau de bord.
- **Tilt Pi** : le densimètre Tilt Pi pour suivre température et densité pendant le brassage.
- **VegeHub** : capteurs et relais d’arrosage Vegetronix VegeHub pour le jardin.

**Telegram Bot** se configure désormais depuis l’interface. **JuiceNet** est retirée (API arrêtée).

## 🔧 Améliorations notables

- **ESPHome** : prise en charge des **sous-appareils** (passerelles RF, Modbus…), avec ESPHome 2025.7.
- **Music Assistant** : bouton pour ajouter le morceau en cours aux favoris.
- **HomeWizard** : pilotage de la charge et de la décharge des batteries. **Adax** : capteurs d’énergie du chauffage. **Enphase Envoy** : tension et courant continus des panneaux.
- **Reolink** : luminosité infrarouge, sensibilité aux pleurs de bébé, masques de confidentialité, projecteurs PoE et Wi-Fi.
- **SmartThings** : glaçons et filtre à eau des réfrigérateurs Samsung. **Matter** : alarmes de lave-vaisselle et stockage par batterie. **SwitchBot** : humidificateurs à évaporation.
- **Google Generative AI** : Gemini 2.5 Flash par défaut et **synthèse vocale** (30 voix, 24 langues). **Ollama** : option de « réflexion ».
- Entités de mise à jour pour **Paperless-ngx**, **Immich** et **LaMetric**.
- Les **personnalisations** (noms, réglages) sont restaurées quand on rajoute un appareil ou une entité supprimé. Captures de caméras plus légères via **go2rtc**. Icônes selon la **direction du vent**. Intention vocale pour **cocher la liste de courses**.

🏆 Côté qualité : **Bosch Alarm** et **Home Connect** passent **platine**, **ista EcoTrend** **or**, **KNX** **argent**, **Samsung TV** et **Telegram Bot** **bronze**.

## ⚠️ Breaking changes à surveiller

- **Carte Pièce** : commandes à reconfigurer (voir plus haut).
- **Google Calendar** : l’ancienne action `add_event` est supprimée au profit de `create_event`.
- **Meater** : états de cuisson en minuscules (`Not Started` → `not_started`…).
- **Miele** : nouvelles valeurs d’état des plaques de cuisson, à reporter dans les automatisations.
- **Plex** : l’action `plex.scan_for_clients` est remplacée par un bouton « Scan Clients ».

## 🩹 Versions correctives

Après chaque version mensuelle, Home Assistant publie des versions correctives qui ne contiennent que des corrections de bugs et des mises à jour de bibliothèques. Voici le détail de celles de la **2025.7**, d’après la liste officielle des changements. Le nombre indiqué compte tous les changements listés, mises à jour de bibliothèques comprises.

{% include ha-patches.html key="2025-7" %}

## 💾 Conseil de mise à jour

1. Faites une **sauvegarde complète** : **Paramètres › Système › Sauvegardes**.
2. Repérez vos **cartes Pièce** : elles devront être reconfigurées.
3. Envie d’essayer Ask Question ? Commencez par le **blueprint oui/non** officiel.

## 📋 Résumé des nouveautés

| Fonctionnalité | Ce que ça change | Pour qui ? |
| --- | --- | --- |
| Ask Question | Assist prend l’initiative | Utilisateurs d’Assist |
| Carte Pièce | Moderne, compatible sections | Créateurs de tableaux de bord |
| Sous-entrées | Une connexion, plusieurs usages | Utilisateurs MQTT, IA, Telegram |
| Page d’intégration | Appareils et services visibles | Tout le monde |
| Éditeurs plein écran | Plus de place pour le YAML | Utilisateurs avancés |

<div class="ha-avis" markdown="1">
### 💬 Mon avis

Ask Question change la nature d’Assist : un assistant qui pose une question au bon moment et comprend la réponse en local, c’est exactement ce qui manquait pour des automatisations vraiment naturelles. Et je ne peux que saluer l’arrivée des appareils MQTT créés depuis l’interface : c’était une demande de longue date. Seul petit bémol, la carte Pièce à reconfigurer, mais le résultat en vaut la peine.
</div>

Et vous, quelle question aimeriez-vous qu’Assist vous pose ? Venez en parler sur [Forum Domotique](https://forumdomotique.com/) !

<p class="ha-signature">— XAV59213</p>
