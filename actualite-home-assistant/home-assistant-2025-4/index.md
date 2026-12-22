---
layout: ha-release
title: "Home Assistant 2025.4 : un tableau de bord par pièce généré automatiquement"
short_title: "2025.4 : le tableau de bord Pièces"
description: "Home Assistant 2025.4 (2 avril 2025) en français : tableau de bord Pièces expérimental, carte Horloge, conversations vocales relancées par Home Assistant. Notes par XAV59213."
excerpt_fr: "Un tableau de bord « Pièces » qui se construit tout seul, une carte Horloge pour les tablettes murales, des conversations vocales qu’Assist peut lancer lui-même et une hiérarchie d’appareils dans le tableau Énergie."
image: /actualite-home-assistant/home-assistant-2025-4/images/cover.png
cover_alt: "Couverture : nouveautés de Home Assistant 2025.4, avril 2025"
date: 2025-04-02
release_date: 2025-04-02
section: actualite-ha
version: "2025.4"
month: "Avril 2025"
official_title: "2025.4 Time to continue the dashboards!"
release_url: https://www.home-assistant.io/blog/2025/04/02/release-20254/
changelog_url: https://www.home-assistant.io/changelogs/core-2025.4/
tags: [home-assistant, mise-a-jour, 2025.4]
seo:
  title: "Home Assistant 2025.4 – tableau de bord Pièces | XAV59213"
  type: NewsArticle
gallery:
  - src: images/areas-dashboard-overview.webp
    caption: "Le tableau de bord Pièces (expérimental) : une section par pièce, générée automatiquement."
  - src: images/areas-dashboard-detail.webp
    caption: "Chaque pièce a sa page, avec les entités regroupées par type et des badges de confort."
  - src: images/areas-experimental-dialog.webp
    caption: "On l’ajoute depuis Paramètres › Tableaux de bord › Ajouter un tableau de bord."
  - src: images/card-clock.webp
    caption: "La nouvelle carte Horloge, idéale sur une tablette murale."
  - src: images/voice-wizard.webp
    caption: "L’assistant de configuration vocale aide à choisir selon la langue et le matériel."
  - src: images/restore-from-cloud.webp
    caption: "Restaurer une sauvegarde Cloud dès la première mise en route."
  - src: images/energy-management-device-hierarchy.webp
    caption: "Hiérarchie d’appareils dans le tableau Énergie : plus de double comptage."
---

🌸 Avec **2025.4**, sortie le **2 avril 2025**, Home Assistant poursuit son grand chantier des tableaux de bord. L’objectif affiché par l’équipe : améliorer le « *Home Approval Factor* », autrement dit faire en sorte que la maison connectée soit agréable pour **tous ceux qui y vivent**, pas seulement pour celui qui la configure. La star du mois est un **tableau de bord par pièces généré automatiquement**. La voix progresse aussi, avec des **conversations que Home Assistant peut lancer lui-même**.

<div class="ha-callout info" markdown="1">
**En bref**
- 🏠 Nouveau tableau de bord **Pièces** (expérimental), construit à partir de vos pièces.
- 🕒 Nouvelle **carte Horloge**.
- 🗣️ Conversations continues avec les LLM et conversations lancées par Home Assistant sur les assistants ESPHome.
- ☁️ Restauration d’une sauvegarde Cloud **dès la mise en route** d’une nouvelle installation.
- ⚡ **Hiérarchie d’appareils** dans le tableau Énergie.
- 🧮 Une dizaine de nouvelles fonctions de templates.
</div>

## ✨ Les nouveautés phares

### 🏠 Un tableau de bord « Pièces » qui se construit tout seul

Jusqu’ici, le tableau de bord par défaut n’était qu’une liste d’entités groupées par pièce ou par type d’appareil. Pratique pour débuter, vite limité ensuite. Beaucoup d’utilisateurs veulent simplement **quelque chose qui marche pour la famille** sans tout construire à la main.

Le nouveau tableau de bord **Pièces** (expérimental) se génère à partir des **pièces** que vous avez définies, avec la vue en sections et des cartes Tuile :
- chaque pièce a **sa propre page**, où lumières, volets, caméras… sont **regroupés par type** ;
- en haut de chaque page, des **badges de température et d’humidité** indiquent le confort (réglables dans les paramètres de la pièce) ;
- une page **Vue d’ensemble** rassemble toutes les pièces, une section par pièce ;
- on peut **réorganiser, afficher ou masquer** entités et pièces.

{% include ha-figure.html src="images/areas-dashboard-detail.webp" caption="La page d’une pièce dans le tableau de bord Pièces." %}

**Pour l’essayer, pas à pas :**
1. Rangez vos appareils dans des **pièces** si ce n’est pas fait : c’est la clé de ce tableau de bord.
2. Allez dans **Paramètres › Tableaux de bord**.
3. Cliquez sur **Ajouter un tableau de bord**, puis choisissez **Pièces (expérimental)**.

L’équipe prévient : c’est **expérimental**, donc susceptible de changer. C’est un avant-goût du futur tableau de bord par défaut, qui devra s’adapter aux différentes façons d’organiser une maison (par pièce, par usage, par appareil…).

### 🕒 Une carte Horloge

Il n’y avait pas eu de nouvelle carte depuis un moment : voici la **carte Horloge**. Elle affiche « simplement » l’heure, mais se règle en taille, en fuseau horaire, avec ou sans secondes, au format 12 h ou 24 h. Parfaite pour une **tablette murale**.

{% include ha-figure.html src="images/card-clock.webp" caption="La carte Horloge." %}

### 🗣️ La voix devient plus naturelle

- **Un assistant de configuration amélioré** pour les appareils vocaux comme le Home Assistant Voice Preview Edition : il aide à choisir selon votre langue, les fonctions souhaitées et les capacités de l’appareil, maintenant que les options locales comme Speech-to-Phrase se multiplient.
- **Conversation continue avec les LLM** : si le LLM répond par une question, Home Assistant garde le micro ouvert ; plus besoin de redire « *Ok Nabu* » pour répondre.
- **Home Assistant prend la parole** : après les téléphones analogiques en février, les assistants vocaux **ESPHome** (dont le Voice Preview Edition) peuvent **démarrer une conversation** depuis une automatisation. Exemple des notes : « J’ai remarqué que la porte du garage est restée ouverte, voulez-vous que je la ferme ? », et l’on répond simplement oui ou non. Pour l’instant, cela fonctionne avec les intégrations LLM. Un petit **son de pré-annonce** évite de faire sursauter tout le monde, et peut être personnalisé.

### ☁️ Restaurer une sauvegarde Cloud dès le démarrage

Les abonnés **Home Assistant Cloud** de Nabu Casa (aujourd’hui Home Assistant Link) peuvent **restaurer leur sauvegarde Cloud directement pendant la mise en route** d’une nouvelle installation. Idéal après une panne matérielle ou pour migrer vers un Home Assistant Green : on retrouve réglages, automatisations et intégrations en quelques minutes.

### ⚡ Une hiérarchie d’appareils dans le tableau Énergie

Très demandée : on peut désormais déclarer des relations **parent-enfant** entre appareils dans la configuration Énergie. Un disjoncteur qui mesure tout un circuit et un appareil branché sur ce circuit n’étaient pas distingués, d’où un **double comptage**. Désormais, Home Assistant comprend la relation et affiche correctement la consommation de chacun. Dans l’exemple officiel, le chauffe-eau est déclaré « enfant » de la pompe à chaleur.

{% include ha-figure.html src="images/energy-management-device-hierarchy.webp" caption="Le chauffe-eau, enfant de la pompe à chaleur : chaque consommation est comptée une seule fois." %}

### 🧮 Des templates plus puissants

Pour les utilisateurs avancés, de nouvelles fonctions de templates arrivent : `combine`, `difference`, `flatten`, `floor_entities` (entités d’un étage), `intersect`, `md5`/`sha1`/`sha256`/`sha512`, `shuffle`, `symmetric_difference`, `typeof` et `union`. Les templates de lumières et d’interrupteurs passent aussi au format YAML moderne.

## 🧩 Nouvelles intégrations

✅ Trois nouveautés :

- **Bosch Alarm** : pilotage et suivi des centrales d’alarme intrusion Bosch.
- **Remote calendar** : ajouter un calendrier distant par son URL.
- **Pterodactyl** : le panneau de gestion de serveurs de jeux Pterodactyl.

Intégrations virtuelles gérées par Shelly : **FrankEver**, **LinkedGo** et **Ogemray**.

## 🔧 Améliorations notables

- **OpenAI** : action de génération de contenu et **recherche sur le Web** ; **Google AI** sait aussi chercher sur le Web.
- **SmartThings** : mises à jour de firmware, entités d’événements, capteurs PM0,1, cycles de rinçage, téléviseurs et lecteurs multimédias.
- **Roborock** : commandes du séchage et boutons pour lancer des routines.
- **Reolink** : capteurs IA intelligents et capteur jour/nuit. **HEOS** : navigation dans les médias (TuneIn…). **OneDrive** : action d’envoi de fichiers. **Habitica** : nombreuses actions.
- La puce Zigbee/Thread du **Home Assistant Yellow** et la **ZBT-1** se mettent à jour depuis Home Assistant.
- **Capteurs de sauvegarde** (date de la dernière sauvegarde…), plus de contexte (appareil, pièce) dans la fiche d’une entité, **appui long et double appui** réglables depuis l’interface.
- **HomeKit** : allumer/éteindre les TV ; **Google Assistant et HomeKit** : prise en charge des tondeuses.
- Variables d’automatisations et de scripts **simplifiées** : accessibles partout dans le script.

🏆 Côté qualité : **Azure Storage**, **Fronius**, **IronOS** et **inComfort** atteignent le niveau **platine** ; **Roborock** et **Vodafone Station** passent **argent**.

## ⚠️ Breaking changes à surveiller

- **Variables d’automatisations et de scripts** : l’action `variables` peut maintenant modifier une variable des blocs parents, et crée la variable au niveau du script si elle n’existait pas. Vérifiez les scripts complexes.
- **Notifications persistantes** : plus de notification `config_entry_reconfigure` en cas d’échec d’authentification ; les automatisations qui s’en servaient ne se déclencheront plus.
- **Reolink** : mot de passe limité à **31 caractères** ; une réauthentification est demandée s’il est plus long.
- **Jewish Calendar** : noms de fêtes ajustés et attribut `type_id` supprimé.

## 🩹 Versions correctives

Après chaque version mensuelle, Home Assistant publie des versions correctives qui ne contiennent que des corrections de bugs et des mises à jour de bibliothèques. Voici le détail de celles de la **2025.4**, d’après la liste officielle des changements. Le nombre indiqué compte tous les changements listés, mises à jour de bibliothèques comprises.

{% include ha-patches.html key="2025-4" %}

## 💾 Conseil de mise à jour

1. Faites une **sauvegarde complète** : **Paramètres › Système › Sauvegardes**.
2. Si vous avez une caméra **Reolink** avec un long mot de passe, préparez-en un de 31 caractères maximum.
3. Après la mise à jour, essayez le tableau de bord **Pièces** : il ne remplace rien, il s’ajoute.

## 📋 Résumé des nouveautés

| Fonctionnalité | Ce que ça change | Pour qui ? |
| --- | --- | --- |
| Tableau de bord Pièces | Généré automatiquement, par pièce | Toute la famille |
| Carte Horloge | L’heure, réglable | Tablettes murales |
| Conversations lancées par HA | Assist pose la question | Utilisateurs d’Assist + LLM |
| Restauration Cloud au démarrage | Migration ou panne réglée vite | Abonnés Nabu Casa |
| Hiérarchie Énergie | Fin du double comptage | Suivi de consommation |

<div class="ha-avis" markdown="1">
### 💬 Mon avis

Le tableau de bord Pièces est, à mes yeux, le vrai tournant de cette version : il récompense ceux qui ont rangé leurs appareils dans les bonnes pièces, et il donne enfin un tableau de bord présentable sans passer une soirée dessus. La hiérarchie d’appareils dans le tableau Énergie corrige aussi un défaut que beaucoup contournaient tant bien que mal. Une version à adopter sans crainte, en surveillant juste le mot de passe Reolink.
</div>

Et vous, vous avez essayé le tableau de bord Pièces ? Venez en parler sur [Forum Domotique](https://forumdomotique.com/) !

<p class="ha-signature">— XAV59213</p>
