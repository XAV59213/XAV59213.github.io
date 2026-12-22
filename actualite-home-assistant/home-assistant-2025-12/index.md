---
layout: ha-release
title: "Home Assistant 2025.12 : bienvenue dans Labs, les déclencheurs par usage et un tableau Énergie qui suit l’eau et la puissance"
short_title: "2025.12 : Labs, déclencheurs par usage et Énergie"
description: "Home Assistant 2025.12 (3 décembre 2025) en français : Home Assistant Labs, déclencheurs et conditions par usage, puissance instantanée et compteurs d’eau dans le tableau Énergie. Notes par XAV59213."
excerpt_fr: "Home Assistant clôt 2025 avec Labs, un espace pour tester les fonctions en avant-première (mode hiver compris), des déclencheurs qui parlent votre langue, un tableau de bord par défaut pour toute la maison et un tableau Énergie qui suit la puissance et l’eau."
image: /actualite-home-assistant/home-assistant-2025-12/images/cover.png
cover_alt: "Couverture : nouveautés de Home Assistant 2025.12, décembre 2025"
date: 2025-12-03
release_date: 2025-12-03
section: actualite-ha
version: "2025.12"
month: "Décembre 2025"
official_title: "2025.12: Triggering the holidays 🎄"
release_url: https://www.home-assistant.io/blog/2025/12/03/release-202512/
changelog_url: https://www.home-assistant.io/changelogs/core-2025.12/
tags: [home-assistant, mise-a-jour, 2025.12]
seo:
  title: "Home Assistant 2025.12 – Labs et déclencheurs | XAV59213"
  type: NewsArticle
gallery:
  - src: images/labs.webp
    caption: "Home Assistant Labs : les fonctions en avant-première, à activer une par une."
  - src: images/labs-enable-with-backup.webp
    caption: "Activer une fonction de Labs, avec une sauvegarde préalable si on le souhaite."
  - src: images/purpose-specific-triggers.webp
    caption: "Les déclencheurs par usage : « Quand une lumière s’allume » plutôt qu’un changement d’état."
  - src: images/trigger-target-picker.webp
    caption: "Choisir d’abord la cible (étage, pièce, appareil), puis le déclencheur."
  - src: images/set-dashboard-default-system.webp
    caption: "Le tableau de bord par défaut devient un réglage pour toute l’installation."
  - src: images/reorder-areas-menu.webp
    caption: "Réorganiser étages et pièces par glisser-déposer."
  - src: images/power-sources.webp
    caption: "Les capteurs de puissance instantanée dans la configuration du tableau Énergie."
  - src: images/water-sankey.webp
    caption: "La nouvelle carte de flux d’eau : où part votre eau."
  - src: images/debug-assistant.webp
    caption: "Le débogage d’Assist montre désormais le prompt système et les appels d’outils de l’IA."
---

🎄 Pour clore l’année, Home Assistant **2025.12** sort le **3 décembre 2025**, sous le titre *Triggering the holidays*. Les notes promettent « plus de contrôle et un peu de magie », et tiennent parole : arrivée de **Home Assistant Labs**, un espace pour essayer des fonctions en avant-première, aboutissement d’un projet de deux ans avec les **déclencheurs et conditions par usage**, et un **tableau Énergie** qui suit désormais la **puissance instantanée** et la **répartition de l’eau**. Il y a même un **mode hiver** qui fait tomber la neige sur vos tableaux de bord. Et l’équipe en profite pour dire un grand **merci pour cette année 2025** ❤️.

<div class="ha-callout info" markdown="1">
**En bref**
- 🧪 **Home Assistant Labs** : des fonctions testées et finalisées, à activer si on le souhaite, sans redémarrage.
- 🎯 **Déclencheurs et conditions par usage** (dans Labs) : « Quand une lumière s’allume », ciblage par pièce ou étiquette.
- 🏠 **Tableau de bord par défaut** pour toute l’installation, **ordre des pièces et étages** au choix, annuler/rétablir dans l’éditeur.
- ⚡ Tableau Énergie : **puissance en temps réel** et **compteurs d’eau secondaires** avec carte de flux.
- 🔍 Débogage de l’IA : on voit le prompt et les outils appelés.
- 🧩 12 nouvelles intégrations, dont **Backblaze B2**, **Google Weather** et **Philips Hue BLE**.
</div>

📰 **À lire aussi :** j’avais présenté cette mise à jour fin novembre 2025 dans [mon actualité sur les Labs et le tableau de bord énergie]({{ '/contenus/actualites/home-assistant-2025-12-labs-tableau-de-bord-energie/article.html' | relative_url }}). Cet article-ci reprend la version en détail, avec les versions correctives.

## ✨ Les nouveautés phares

### 🧪 Home Assistant Labs

Quand l’équipe développe une fonction, elle n’est pas toujours sûre qu’elle convienne à tout le monde. **Labs** est la réponse : un nouvel espace qui donne un aperçu des fonctions en cours. Attention, ce ne sont **pas des expériences instables** : elles sont **complètes et testées**, mais peuvent évoluer, voire disparaître, selon les retours.

- Les fonctions de Labs sont **désactivées par défaut** et n’affectent pas votre installation.
- À l’activation, on peut **créer une sauvegarde** d’abord, par prudence.
- On les désactive aussi simplement, **sans redémarrage**.

{% include ha-figure.html src="images/labs.webp" caption="La page Labs." %}

La première fonction proposée ? Le **mode hiver** ❄️, inspiré d’une publication de la communauté sur Reddit : de la **neige tombe** sur l’interface. « Complètement superflu, absolument délicieux », reconnaissent les notes.

👉 **Où le trouver :** **Paramètres › Système › Labs**.

### 🎯 Des déclencheurs et conditions « par usage »

Il y a près de deux ans, l’éditeur avait rendu les **actions** lisibles (« Lumière : allumer » au lieu de « Appeler un service »). Le même travail arrive enfin pour les **déclencheurs et conditions**. Au lieu de raisonner en états techniques, on choisit des formulations naturelles comme **« Quand une lumière s’allume »** ou **« Si le climat chauffe »**, fournies directement par les domaines (Lumière, Climat, Ventilateur…).

{% include ha-figure.html src="images/purpose-specific-triggers.webp" caption="Les déclencheurs par usage." %}

Ces déclencheurs **ciblent une pièce, un étage ou une étiquette** : déclencher quand **n’importe quelle lumière du salon** s’allume, sans les lister une par une ni créer de groupe. Et comme la cible suit l’organisation de la maison, rien à modifier quand on ajoute un appareil. Les notes donnent l’exemple de saison : vérifier si **l’une des guirlandes de Noël** est allumée grâce à une étiquette.

L’équipe a aussi constaté que beaucoup pensent d’abord à **ce qu’ils veulent automatiser** avant de choisir **comment**. Une nouvelle façon de choisir déclencheurs, conditions et actions suit cette logique : on navigue par **étage, puis pièce, puis appareil**, et l’on voit les options disponibles pour chaque cible.

**Pour l’essayer, pas à pas :**
1. Ouvrez **Paramètres › Système › Labs**.
2. Activez les **déclencheurs et conditions par usage**.
3. Créez une automatisation : les nouvelles familles apparaissent.

### 🏠 Les tableaux de bord mûrissent

- **Tableau de bord par défaut pour tous** : le choix devient un réglage **système**, appliqué à tous les utilisateurs et placé en haut de la barre latérale. Chacun peut toujours choisir le sien dans son **profil**. ⚠️ Les choix faits appareil par appareil reviennent au défaut : pour une tablette murale différente, les notes conseillent de lui donner **son propre utilisateur**.
- **Ordre des pièces et des étages** : fini l’ordre alphabétique imposé. Dans **Paramètres › Pièces, étiquettes et zones**, le menu **Réorganiser les étages et pièces** permet de tout glisser-déposer ; l’ordre s’applique aux tableaux de bord intégrés.
- **Fin de l’étiquette « expérimental »** : le tableau de bord **Home** est désormais un vrai tableau de bord intégré, présent dans la liste (toujours non visible par défaut) ; le tableau de bord **Pièces** a fusionné avec lui (ceux qui l’utilisent le gardent, mais on ne peut plus en créer). Home gagne une **barre latérale** de raccourcis et une meilleure mise en page. ⚠️ Vos **favoris** peuvent disparaître à cause de la migration : il faudra peut-être les rajouter.
- **Annuler/rétablir** dans l’éditeur de tableaux de bord, jusqu’à 75 modifications.

{% include ha-figure.html src="images/reorder-areas-menu.webp" caption="Réorganiser pièces et étages." %}

### ⚡ Puissance et eau dans le tableau Énergie

Le tableau Énergie suivait l’énergie cumulée (kWh). Il accepte maintenant des **capteurs de puissance** pour voir **ce qui se passe à l’instant** : consommation du réseau, réinjection, production solaire, avec des **graphiques de puissance** sur la journée.

Côté **eau**, on peut ajouter des **compteurs secondaires** (arrosage, adoucisseur, piscine…) pour savoir **où part l’eau**, avec une nouvelle **carte de flux d’eau** dans l’esprit du diagramme d’énergie.

{% include ha-figure.html src="images/water-sankey.webp" caption="La carte de flux d’eau." %}

Pour faire de la place, le tableau est réorganisé : si vous n’avez configuré que l’énergie, rien ne change ; avec l’eau, le gaz ou la puissance, il se découpe en **onglets**.

### 🔍 Voir ce que l’IA reçoit

Le **débogage des assistants vocaux** affiche maintenant le **prompt système** envoyé à l’IA et les **appels d’outils** qu’elle a faits. Idéal pour comprendre pourquoi elle a ignoré une entité. À trouver dans le panneau de configuration des assistants vocaux.

### 📱 Widgets Android en un geste

Avec l’application **Android 2025.11** ou plus récente, la fiche d’une entité propose **Ajouter à** : créer un **widget** sur l’écran d’accueil ou un **favori Android Auto**, sans fouiller dans les réglages de l’application.

## 🧩 Nouvelles intégrations

✅ Douze nouveautés :

- **Airobot** : thermostats de plancher chauffant Airobot, en local.
- **Anglian Water** : compteur d’eau intelligent Anglian Water.
- **Backblaze B2** : un compartiment Backblaze B2 comme emplacement de sauvegarde.
- **EnergyID** : envoyer vos données vers EnergyID pour les analyser.
- **Essent** : prix dynamiques de l’électricité et du gaz Essent (Pays-Bas).
- **Google Air Quality** et **Google Weather** : qualité de l’air et météo (24 h heure par heure, 10 jours) par Google.
- **Hanna** : qualité de l’eau de piscine (pH, chlore, ORP, température).
- **Home Assistant Labs** : le panneau Labs lui-même.
- **Philips Hue BLE** : les lumières Hue Bluetooth, **sans pont Hue**.
- **Saunum** : le boîtier de contrôle de sauna Saunum Leil.
- **Victron BLE** : les appareils Victron Energy en Bluetooth basse consommation.

Intégrations virtuelles : **Cosori** (via VeSync) et **VÁGNER POOL** (via SEKO PoolDose). **DuckDNS** se configure depuis l’interface.

👋 **Retraits :** **Dominos Pizza** et **Flick Electric** (elles ne fonctionnaient plus), ainsi qu’une série d’intégrations **incompatibles avec les méthodes d’installation encore prises en charge** : Bluetooth Tracker, CUPS, Decora, dlib Face Detect/Identify, Eddystone Temperature, GStreamer, Keyboard, LIRC, Pandora, Raspberry Pi Camera, SMS, Snips et TensorFlow.

## 🔧 Améliorations notables

- **Shelly** : configuration du **Wi-Fi par Bluetooth** des appareils Gen2+, modes des futurs Shelly Cury.
- **ESPHome** : les identifiants d’entités suivent les règles standard de Home Assistant.
- **Home Connect** : climatiseurs et micro-ondes. **SwitchBot** et **SwitchBot Cloud** : thermostat de radiateur intelligent. **Plugwise** : Anna P1 et profils de zone Adam. **Niko Home Control** : zones de chauffage.
- **Tuya** : litières automatiques et événements de sonnette. **Reolink** : mode d’exposition et réduction de bruit. **Ecovacs** : rotation des bordures et vidage automatique. **VeSync** : sécurité enfants.
- **OpenAI** : modèles GPT-5.1. **Anthropic** : entités AI Task. **Xbox** : plusieurs comptes. **Portainer** : ressources des conteneurs. **Bang & Olufsen** : télécommande Beoremote One.
- **SQL** : templates dans les requêtes. **Templates** : fonctions `clamp`, `wrap` et `remap`. Carte Activité filtrable par état, `min`/`max` pour la jauge de la carte Tuile, suppression d’une entrée directement depuis la liste, nombre d’utilisations de chaque blueprint, étiquettes visibles sur la fiche d’appareil.

🏆 Côté qualité : **Brother Printer** et **Shelly** passent **platine**, **Google Assistant SDK** **or**, **LCN** et **Telegram Bot** **argent**, **Music Assistant** et **Transmission** **bronze**.

## ⚠️ Breaking changes à surveiller

- **Fin de Core, Supervised et du 32 bits** : après six mois de dépréciation (annoncée en mai 2025 et rappelée dans la 2025.6), ces méthodes d’installation et les architectures `i386`, `armhf` et `armv7` ne reçoivent **plus aucune mise à jour**, sécurité comprise. Migrez dès que possible vers une méthode prise en charge.
- **Hive** : le panneau d’alarme disparaît (produits de sécurité abandonnés par Hive).
- **Templates** : `issues()` ne renvoie plus que les problèmes **actifs**.
- **go2rtc** : un **identifiant et un mot de passe** sont obligatoires pour l’interface de débogage.
- **UniFi Protect** : l’ancien capteur de plaques d’immatriculation, qui ne fonctionnait plus avec Protect 6, est remplacé par une entité **Vehicle Detection Event**.
- **Xbox** : navigateur de médias revu (identifiants changés) et compteurs d’abonnés corrigés.
- **Tableau de bord par défaut** et **favoris du dashboard Home** : à vérifier après la mise à jour (voir plus haut).

## 🩹 Versions correctives

Après chaque version mensuelle, Home Assistant publie des versions correctives qui ne contiennent que des corrections de bugs et des mises à jour de bibliothèques. Voici le détail de celles de la **2025.12**, d’après la liste officielle des changements. Le nombre indiqué compte tous les changements listés, mises à jour de bibliothèques comprises.

{% include ha-patches.html key="2025-12" %}

## 💾 Conseil de mise à jour

1. Faites une **sauvegarde complète** : **Paramètres › Système › Sauvegardes**.
2. Après la mise à jour, vérifiez le **tableau de bord par défaut** de chacun et les **favoris** du dashboard Home.
3. Si vous utilisiez l’une des intégrations retirées (CUPS, LIRC, SMS…), cherchez une alternative avant de mettre à jour.
4. Puis faites un tour dans **Labs** : le mode hiver est de saison !

## 📋 Résumé des nouveautés

| Fonctionnalité | Ce que ça change | Pour qui ? |
| --- | --- | --- |
| Labs | Tester des fonctions en avant-première | Curieux |
| Déclencheurs par usage | Automatiser en langage naturel | Créateurs d’automatisations |
| Tableau de bord par défaut | Un réglage pour toute la maison | Familles |
| Puissance et eau | Le temps réel et la répartition de l’eau | Suivi des consommations |
| Débogage de l’IA | Comprendre les réponses | Utilisateurs d’Assist + IA |

<div class="ha-avis" markdown="1">
### 💬 Mon avis

Une belle façon de finir l’année. Labs est une idée simple et saine : on peut goûter aux nouveautés sans risque, et revenir en arrière d’un clic. Les déclencheurs par usage sont, à mes yeux, le plus gros pas vers des automatisations compréhensibles par tout le monde, surtout combinés au ciblage par pièce. Et pour ceux qui suivent leur consommation, la puissance en temps réel et la répartition de l’eau étaient attendues depuis longtemps. Pensez juste à vérifier vos favoris et votre tableau de bord par défaut après la mise à jour.
</div>

Et vous, vous avez activé le mode hiver ? Venez en parler sur [Forum Domotique](https://forumdomotique.com/) !

<p class="ha-signature">— XAV59213</p>
