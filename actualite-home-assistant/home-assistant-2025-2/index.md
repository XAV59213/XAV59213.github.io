---
layout: ha-release
title: "Home Assistant 2025.2 : des sauvegardes plus souples et un Assist qui peut vous appeler"
short_title: "2025.2 : sauvegardes plus souples, Assist plus malin"
description: "Home Assistant 2025.2 (5 février 2025) en français : sauvegardes sur Google Drive et OneDrive, horaires personnalisés, Assist et MCP. Notes par XAV59213."
excerpt_fr: "La sauvegarde s’assouplit (heure au choix, chiffrement par emplacement, Google Drive et OneDrive), Assist apprend à régler le thermostat et à diffuser des messages, et le protocole MCP fait son entrée."
image: /actualite-home-assistant/home-assistant-2025-2/images/cover.png
cover_alt: "Couverture : nouveautés de Home Assistant 2025.2, février 2025"
date: 2025-02-05
release_date: 2025-02-05
section: actualite-ha
version: "2025.2"
month: "Février 2025"
official_title: "2025.2: Iterating on backups"
release_url: https://www.home-assistant.io/blog/2025/02/05/release-20252/
changelog_url: https://www.home-assistant.io/changelogs/core-2025.2/
tags: [home-assistant, mise-a-jour, 2025.2]
seo:
  title: "Home Assistant 2025.2 – sauvegardes et Assist | XAV59213"
  type: NewsArticle
gallery:
  - src: images/backups-new-locations.webp
    caption: "Nouveaux emplacements de sauvegarde : Google Drive, Microsoft OneDrive et Synology DSM."
  - src: images/backups-customize-backups-change.webp
    caption: "L’heure des sauvegardes automatiques et les jours de la semaine se choisissent désormais."
  - src: images/backups-turn-off-encryption.webp
    caption: "Le chiffrement peut être désactivé emplacement par emplacement (sauf sur le Cloud)."
  - src: images/backups-action.webp
    caption: "L’action backup.create_automatic permet de lancer une sauvegarde depuis une automatisation."
  - src: images/backups-before-update-core.webp
    caption: "Le choix « sauvegarder avant la mise à jour » revient, avec la date de la dernière sauvegarde."
  - src: images/conversation-history-after.webp
    caption: "L’agent local d’Assist et son LLM de secours partagent maintenant le même historique."
  - src: images/bluetooth-panel.webp
    caption: "Le nouveau panneau Bluetooth et son moniteur d’annonces."
---

👋 Un mois après la grande refonte des sauvegardes, Home Assistant **2025.2** sort le **5 février 2025** avec un titre qui dit tout : *Iterating on backups*. L’équipe a reçu énormément de retours sur le nouveau système et a traité les demandes les plus fréquentes. Mais la version ne s’arrête pas là : **Assist** progresse nettement, le **protocole MCP** arrive pour les assistants à base d’IA, et le **Bluetooth** gagne enfin son panneau de configuration.

<div class="ha-callout info" markdown="1">
**En bref**
- 💾 Sauvegardes : heure et jours au choix, chiffrement désactivable par emplacement, noms de fichiers lisibles.
- ☁️ Nouveaux emplacements : **Google Drive**, **Microsoft OneDrive** et **Synology DSM**.
- 🔁 Retour de l’option « sauvegarder avant la mise à jour ».
- 🗣️ Assist : régler le thermostat à la voix, diffuser un message, appeler un téléphone analogique.
- 🤖 Arrivée du **Model Context Protocol** (MCP), client et serveur.
- 📶 Un panneau de configuration **Bluetooth** avec moniteur d’annonces.
</div>

## ✨ Les nouveautés phares

### 💾 Des sauvegardes qui s’adaptent à vous

**Chiffrement à la carte.** Beaucoup d’utilisateurs se servent de leurs sauvegardes pour récupérer un seul fichier, et le chiffrement compliquait les choses. La recommandation reste de chiffrer, mais on peut désormais **désactiver le chiffrement emplacement par emplacement**, par exemple pour un NAS local. Exception : les sauvegardes stockées chez Nabu Casa (Home Assistant Cloud, aujourd’hui appelé Home Assistant Link) restent **toujours chiffrées**. Et une sauvegarde **téléchargée depuis l’interface** l’est désormais toujours en clair, déchiffrée à la volée, pour s’ouvrir avec n’importe quel outil d’archive.

**L’heure qui vous arrange.** Les sauvegardes automatiques tournaient à 4 h 45, ce qui ne convenait pas à ceux qui éteignent leur NAS la nuit. On choisit maintenant **l’heure**, et pour une sauvegarde hebdomadaire, **les jours de la semaine**.

{% include ha-figure.html src="images/backups-customize-backups-change.webp" caption="Heure et jours des sauvegardes automatiques personnalisables." %}

**Un planning sur mesure.** Pour aller plus loin, la nouvelle action **`backup.create_automatic`** lance une sauvegarde avec vos réglages depuis une automatisation. Les notes officielles donnent un bel exemple : déclencher sur un calendrier, réveiller le NAS, attendre qu’il soit en ligne, puis sauvegarder.

**Le retour de « sauvegarder avant la mise à jour ».** Supprimée en 2025.1, l’option revient en plus intelligent sur Home Assistant OS :
- pour **Home Assistant**, l’interrupteur est désactivé par défaut et affiche la date de la dernière sauvegarde ; activé, il crée une sauvegarde complète **synchronisée vers tous vos emplacements** avant la mise à jour ;
- pour les **modules complémentaires**, seule la sauvegarde du module et de ses données est faite, et **une seule est conservée par module** pour ne pas encombrer le disque.

{% include ha-figure.html src="images/backups-before-update-core.webp" caption="Avant une mise à jour, on voit la dernière sauvegarde et on décide." %}

**Des noms de fichiers lisibles.** Fini le nom en forme d’empreinte illisible : le fichier comporte la **date et l’heure** de la sauvegarde.

**De nouveaux emplacements.** Les intégrations **Google Drive** et **OneDrive** arrivent, et **Synology DSM** sait aussi accueillir les sauvegardes. La promesse « extensible » de janvier devient concrète.

### 🗣️ Assist gagne en compétences

- **Appeler un téléphone analogique** : avec l’action `assist_satellite.announce`, Home Assistant peut faire sonner un téléphone analogique transformé en assistant vocal et lire un message quand on décroche. Avec un LLM, la nouvelle action **`assist_satellite.start_conversation`** va plus loin : Home Assistant lance lui-même la conversation (« la porte du garage est ouverte depuis 30 minutes, je la ferme ? »).
- **Diffusion** : dites « *Broadcast it is time for dinner* » pour diffuser un message sur tous les autres assistants vocaux de la maison (la prise en charge dépend de la langue).
- **Régler le thermostat à la voix** : « règle la température à 19 degrés » cible intelligemment la pièce où vous êtes (ou l’étage si vous n’avez qu’un thermostat central).
- **Calendriers pour les LLM** : les agents à base de LLM lisent les événements du jour et de la semaine, à condition d’exposer vos calendriers.
- **Historique partagé** : l’agent local rapide et son LLM de secours (introduit en 2024.12) partagent désormais le même historique ; une demande de suivi comme « éteins-la » est enfin comprise.

{% include ha-figure.html src="images/conversation-history-after.webp" caption="Avec l’historique partagé, la question de suivi est bien comprise." %}

### 🤖 Le Model Context Protocol (MCP)

Home Assistant devient à la fois **serveur MCP** et **client MCP**. Le MCP est un protocole ouvert qui standardise la manière de fournir du contexte aux modèles d’IA, une sorte de « port USB-C pour les applications d’IA ». Côté serveur, Home Assistant peut fournir du contexte à une application cliente (les notes citent Claude Desktop avec une liste de tâches Google Tasks) ; côté client, il peut utiliser des serveurs MCP pour donner de nouveaux outils à un agent conversationnel.

### 📶 Un vrai panneau Bluetooth

L’intégration **Bluetooth** a maintenant son panneau : **Paramètres › Appareils et services › Bluetooth › Configurer**. On y voit les options, la répartition des **emplacements de connexion** et surtout un **moniteur d’annonces** qui montre les données brutes de chaque appareil et par quel proxy Bluetooth il passe. Précieux pour diagnostiquer un capteur capricieux.

{% include ha-figure.html src="images/bluetooth-panel.webp" caption="Le moniteur d’annonces Bluetooth." %}

### 📈 Des graphiques préparés pour la suite

Tous les graphiques de l’interface changent de bibliothèque de rendu. Visuellement, tout reste très proche, et c’était voulu : ce changement prépare de futures évolutions.

## 🧩 Nouvelles intégrations

✅ Neuf nouveautés :

- **Google Drive** et **OneDrive** : stocker vos sauvegardes dans le nuage de Google ou de Microsoft.
- **Homee** : la box domotique Homee.
- **igloohome** : niveau de batterie des serrures igloohome.
- **LetPot** : suivi et pilotage des potagers d’intérieur LetPot.
- **Overseerr** : les demandes de médias Overseerr.
- **Model Context Protocol Server** et **Model Context Protocol** : les deux faces du MCP.
- **Qbus** : le système Qbus Control.

S’y ajoute l’intégration virtuelle **Decorquip Dream** (gérée par Motionblinds). **NMBS** et **Filter** se configurent désormais depuis l’interface.

## 🔧 Améliorations notables

- **Matter** : la prise en charge des appareils approche la couverture complète de Matter 1.4, selon les notes.
- **Shelly** : prise en charge de la vanne thermostatique **Shelly BLU TRV**.
- **HomeWizard Energy** : la **batterie Plug-In** HomeWizard.
- **VeSync** : les **humidificateurs**.
- **TP-Link Smart Home** : les **aspirateurs**.
- **Reolink** : capteur de **pleurs de bébé**.
- **Bang & Olufsen** : réagir aux appuis sur les boutons physiques.
- **Thermostat générique** : régler une température qui correspond à un préréglage active ce préréglage.
- Les **déclencheurs horaires** acceptent un décalage avec les entrées date/heure.

## ⚠️ Breaking changes à surveiller

- **Ecovacs** : les attributs de durée de vie des brosses et du filtre disparaissent au profit de capteurs dédiés.
- **Home Connect** : certains appareils peuvent perdre leur entité d’alimentation.
- **IMGW-PIB** : les entités d’alerte et d’avertissement de crue sont supprimées (données plus fournies par l’API).
- **KNX** : l’option « State Updater » fonctionne enfin comme prévu ; vérifiez vos réglages.
- **Litter-Robot** : les attributs supplémentaires de l’aspirateur sont retirés (déjà migrés en capteurs).
- **MQTT** : les réglages du broker passent par une **reconfiguration** ; « Configurer » ouvre désormais une page d’outils de publication et d’abonnement.
- **Pentair ScreenLogic** : les états passent en minuscules (`Dosing` → `dosing`…).

## 🩹 Versions correctives

Après chaque version mensuelle, Home Assistant publie des versions correctives qui ne contiennent que des corrections de bugs et des mises à jour de bibliothèques. Voici le détail de celles de la **2025.2**, d’après la liste officielle des changements. Le nombre indiqué compte tous les changements listés, mises à jour de bibliothèques comprises.

{% include ha-patches.html key="2025-2" %}

## 💾 Conseil de mise à jour

1. Faites une **sauvegarde complète** : **Paramètres › Système › Sauvegardes**.
2. Si vous utilisez **MQTT** ou **KNX**, relisez les breaking changes ci-dessus.
3. Profitez-en pour ajouter un **deuxième emplacement** de sauvegarde (NAS, Google Drive ou OneDrive).

## 📋 Résumé des nouveautés

| Fonctionnalité | Ce que ça change | Pour qui ? |
| --- | --- | --- |
| Horaire des sauvegardes | Heure et jours au choix | Ceux qui éteignent leur NAS la nuit |
| Google Drive / OneDrive | Copie hors site gratuite | Tout le monde |
| Sauvegarde avant mise à jour | Retour de l’option, en mieux | Utilisateurs de HA OS |
| Thermostat à la voix | Cible la pièce automatiquement | Utilisateurs d’Assist |
| MCP | Home Assistant parle aux outils d’IA | Curieux de l’IA |
| Panneau Bluetooth | Diagnostic des appareils et proxys | Amateurs de capteurs BLE |

<div class="ha-avis" markdown="1">
### 💬 Mon avis

J’aime beaucoup la façon dont l’équipe a écouté les retours : en un mois, les principaux reproches faits au nouveau système de sauvegarde sont traités. Google Drive et OneDrive rendent la stratégie 3-2-1 accessible à tout le monde, sans matériel en plus. Côté voix, régler le chauffage de la pièce où l’on se trouve, c’est exactement le genre de commande qui rend Assist utile au quotidien.
</div>

Et vous, où stockez-vous vos sauvegardes ? Venez en parler sur [Forum Domotique](https://forumdomotique.com/) !

<p class="ha-signature">— XAV59213</p>
