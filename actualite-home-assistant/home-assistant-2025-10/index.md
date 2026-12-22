---
layout: ha-release
title: "Home Assistant 2025.10 : annuler, rétablir, et l’IA qui dessine"
short_title: "2025.10 : annuler/rétablir et images par IA"
description: "Home Assistant 2025.10 (1er octobre 2025) en français : annuler/rétablir dans l’éditeur, deux mots d’activation par assistant vocal, entités suggérées, images générées par IA. Notes par XAV59213."
excerpt_fr: "L’éditeur d’automatisations gagne l’annulation et le rétablissement, le collage et une barre latérale redimensionnable ; les assistants vocaux acceptent deux mots d’activation, le dashboard Home suggère les bons contrôles et AI Task génère des images."
image: /actualite-home-assistant/home-assistant-2025-10/images/cover.png
cover_alt: "Couverture : nouveautés de Home Assistant 2025.10, octobre 2025"
date: 2025-10-01
release_date: 2025-10-01
section: actualite-ha
version: "2025.10"
month: "Octobre 2025"
official_title: "2025.10: Undo, redo, and draw me too"
release_url: https://www.home-assistant.io/blog/2025/10/01/release-202510/
changelog_url: https://www.home-assistant.io/changelogs/core-2025.10/
tags: [home-assistant, mise-a-jour, 2025.10]
seo:
  title: "Home Assistant 2025.10 – annuler, rétablir, dessiner | XAV59213"
  type: NewsArticle
gallery:
  - src: images/automation-editor-resizable-sidebar.webp
    caption: "La barre latérale de l’éditeur d’automatisations se redimensionne."
  - src: images/automation-editor-split-repeat.webp
    caption: "Le bloc « Répéter » est scindé en quatre blocs plus clairs."
  - src: images/automation-editor-overflow-menu.webp
    caption: "Le menu ⋮ revient dans la partie principale de l’éditeur."
  - src: images/home-dashboard-prediction-entities.webp
    caption: "Le dashboard Home suggère les entités que vous utilisez le plus à cette heure-ci."
  - src: images/voice-2-wake-words.webp
    caption: "Deux mots d’activation et deux assistants pour un même appareil vocal."
  - src: images/more-info-media-player.webp
    caption: "La fiche des lecteurs multimédias, redessinée."
  - src: images/template-yaml-editor-toolbar.webp
    caption: "Une barre d’outils (annuler, rétablir, copier) pour les éditeurs YAML et de templates."
---

🎃 « *Boo!* » Home Assistant vient de fêter son anniversaire, et la saison d’Halloween s’ouvre avec **2025.10**, sortie le **1er octobre 2025**. Cette version reprend plusieurs nouveautés récentes pour les améliorer grâce à vos retours, à commencer par l’**éditeur d’automatisations**, qui gagne l’**annulation et le rétablissement**. Côté voix, chaque assistant accepte désormais **deux mots d’activation**, de quoi ravir les foyers bilingues, et AI Task apprend à **générer des images**.

<div class="ha-callout info" markdown="1">
**En bref**
- ↩️ Éditeur d’automatisations : **annuler/rétablir** (75 étapes), **Ctrl+V**, barre latérale redimensionnable, retour du menu ⋮.
- 🔁 Le bloc « Répéter » scindé en **quatre blocs** plus clairs.
- 🎨 **AI Task** génère des **images**.
- 🔮 Le dashboard Home **suggère les entités** utiles selon l’heure.
- 🗣️ **Deux mots d’activation** par assistant vocal, et un simple **bip** de confirmation dans la même pièce.
- 🧩 11 nouvelles intégrations, dont **SFTP Storage** et **Portainer**.
</div>

## ✨ Les nouveautés phares

### ↩️ L’éditeur d’automatisations, en mieux

La barre latérale introduite en septembre a reçu beaucoup de retours. Les plus fréquents sont traités :

- **Annuler / rétablir** : jusqu’ici, pour revenir sur une erreur non enregistrée, il fallait fermer l’automatisation et tout recommencer. On peut maintenant **annuler jusqu’à 75 étapes** (et les rétablir), avec les raccourcis **Ctrl+Z** et **Ctrl+Y**.
- **Coller avec Ctrl+V** : après avoir copié un bloc, sélectionnez un autre bloc et faites Ctrl+V pour le coller juste en dessous.
- **Barre latérale redimensionnable** : pratique pour une action complexe avec des champs YAML.
- **Retour du menu ⋮** dans la partie principale de l’éditeur, pour tester une condition ou lancer une action plus facilement.

{% include ha-figure.html src="images/automation-editor-resizable-sidebar.webp" caption="La barre latérale, élargie pour une action complexe." %}

### 🔁 « Répéter », en quatre blocs

Le bloc **Répéter** couvrait quatre usages différents, ce qui le rendait confus. Il est désormais scindé en quatre blocs, chacun avec une description simple :
- **Répéter plusieurs fois** : un nombre fixe de fois ;
- **Répéter jusqu’à** : la condition est vérifiée **après** chaque passage ;
- **Répéter tant que** : la condition est vérifiée **avant** chaque passage ;
- **Répéter pour chaque** : pour chaque élément d’une liste.

Rassurez-vous : c’est purement visuel, le **format YAML ne change pas** et vos automatisations existantes ne sont pas touchées.

### 🎨 AI Task dessine

Introduit en août pour générer des données, **AI Task** sait maintenant **générer des images** avec la nouvelle action `ai_task.generate_image`. L’exemple des notes officielles : quand on sonne à la porte, une automatisation décrit la scène, compte les personnes et les animaux, puis envoie sur le téléphone une **version manga** de la capture de la sonnette. Ludique, et révélateur des possibilités.

### 🔮 Un dashboard qui devine ce dont vous avez besoin

Le dashboard **Home** de septembre gagne des **sections d’entités suggérées** : un algorithme simple repère les entités avec lesquelles vous interagissez le plus et les propose **selon l’heure de la journée**, avec seulement les contrôles pertinents. Une nouvelle intégration interne, **Usage Prediction**, s’en charge.

{% include ha-figure.html src="images/home-dashboard-prediction-entities.webp" caption="Les entités suggérées dans le dashboard Home." %}

**Dans votre propre tableau de bord en sections :** ajoutez une section, ouvrez son YAML et remplacez-le par :

```yaml
strategy:
  type: common-controls
title: Common controls
```

### 🗣️ Deux mots d’activation, et un bip

Les assistants vocaux ESPHome (même le petit Atom Echo) géraient secrètement plusieurs mots d’activation : c’est désormais ouvert à tous. Chaque assistant peut avoir **deux mots d’activation et deux assistants**. Les notes donnent l’exemple d’un foyer bilingue : « *Okay Nabu* » pour le **français**, « *Hey Jarvis* » pour l’anglais. On peut aussi séparer un assistant **local** d’un assistant **dans le cloud**.

{% include ha-figure.html src="images/voice-2-wake-words.webp" caption="Deux mots d’activation, deux assistants." %}

Autre finesse : si toutes les actions d’une commande vocale ont lieu **dans la même pièce** que l’assistant, il répond par un **bip** au lieu d’une phrase complète. Moins bavard, et un rappel que la commande n’a touché que la pièce. (Ne fonctionne pas avec les assistants à base d’IA.)

### 🧰 Et aussi

- La fiche des **lecteurs multimédias** est redessinée.
- Dans l’**historique**, zoomer sur un graphique **zoome tous les autres** en même temps.
- Les éditeurs **YAML et templates** gagnent une **barre d’outils** (annuler, rétablir, copier) qui ne masque plus le contenu.
- Le **Journal** devient **Activité** dans l’interface.

## 🧩 Nouvelles intégrations

✅ Onze nouveautés :

- **Compit** : régulateurs de climatisation, ventilation et chauffage.
- **Cync** : les appareils GE Lighting Cync (ex-C by GE).
- **Droplet** : suivi de la consommation d’eau en temps réel.
- **ekey bionyx** : contrôle d’accès biométrique (événements par doigt scanné).
- **IRM KMI** : la météo de l’Institut royal météorologique de Belgique.
- **Libre Hardware Monitor** : températures, ventilateurs et charge de votre PC.
- **Portainer** : état de vos conteneurs Docker.
- **Smart Meter B Route** : compteurs intelligents japonais.
- **SFTP Storage** : sauvegardes vers un serveur **SFTP/SSH**.
- **Usage Prediction** : l’intégration interne des suggestions du dashboard Home.
- **Victron Remote Monitoring** : statistiques et prévisions solaires du portail VRM de Victron Energy.

**Nederlandse Spoorwegen** et **Satel Integra** se configurent désormais depuis l’interface.

## 🔧 Améliorations notables

- **Philips Hue** : capteurs MotionAware du nouveau Hue Bridge Pro.
- **Shelly** : nombreuses nouveautés (capteur de luminosité de la Plug US Gen4, zones de présence, boutons virtuels, câble débranché du Flood Gen4…).
- **Tuya** : beaucoup de nouvelles catégories (onduleurs solaires, thermomètres de cuisson, litières, bureaux électriques, qualité de l’eau…).
- **Tibber** : prix au **quart d’heure** (en vigueur au 1er octobre). **ntfy** : notifications enrichies et événements. **Workday** : calendrier visible.
- **Tasmota** : caméras. **LG ThinQ** : consommation d’énergie. **AccuWeather** : prévisions horaires. **Litter-Robot**, **Reolink**, **SwitchBot**, **SmartThings**, **Lutron Caseta**, **Ecowitt**… : nouvelles fonctions.
- **Matter** : capteurs de température extérieure des thermostats et plus. Intentions vocales pour les **tondeuses**. Aiguille des secondes fluide pour l’**horloge analogique**. **Carte thermostat** compatible chauffe-eau.
- **Modules complémentaires** : configuration des options complexes améliorée et **interrupteurs** pour les démarrer/arrêter. Version de l’application mobile visible dans « À propos ». `webhook_id` en template. Unités **MCF**, **m/min** et **inH₂O**.

🏆 Côté qualité : **Android TV Remote**, **Miele** et **Sleep as Android** passent **platine** ; **Samsung Smart TV** et **Whirlpool** **argent** ; **NextDNS**, **Opower** et **Sonos** **bronze**.

## ⚠️ Breaking changes à surveiller

- **Étiquettes dans les automatisations** : les entités de **configuration et de diagnostic** portant une étiquette sont désormais concernées par les actions qui ciblent cette étiquette. Vérifiez qu’elles ne seront pas éteintes par erreur.
- **Tibber** : prix au quart d’heure ; `tibber.get_prices` renvoie des données de 15 minutes, l’attribut `price_level` disparaît.
- **HERE Travel Time** : mise à jour toutes les **30 minutes** (nouvelle offre gratuite).
- **Shelly** : anciens attributs supprimés (Gas, Air…). **Slide Local** : l’inversion de position s’applique aussi à l’état ouvert/fermé.
- **SmartThings** : `windFree` devient `wind_free`. **Home Connect** : réveil en entité nombre. **ZHA** : anciens attributs de volets supprimés. **ZhongHong** : modes de ventilation en minuscules. **Zabbix** : fin du support officiel de la 5.0.

## 🩹 Versions correctives

Après chaque version mensuelle, Home Assistant publie des versions correctives qui ne contiennent que des corrections de bugs et des mises à jour de bibliothèques. Voici le détail de celles de la **2025.10**, d’après la liste officielle des changements. Le nombre indiqué compte tous les changements listés, mises à jour de bibliothèques comprises.

{% include ha-patches.html key="2025-10" %}

## 💾 Conseil de mise à jour

1. Faites une **sauvegarde complète** : **Paramètres › Système › Sauvegardes**.
2. Si vous ciblez des **étiquettes** dans vos automatisations, vérifiez les entités de configuration et de diagnostic qui les portent.
3. Abonnés **Tibber** : adaptez les automatisations qui lisent `price_level`.

## 📋 Résumé des nouveautés

| Fonctionnalité | Ce que ça change | Pour qui ? |
| --- | --- | --- |
| Annuler / rétablir | Plus peur de se tromper | Créateurs d’automatisations |
| Blocs Répéter | Quatre blocs explicites | Débutants |
| Images par IA | Générer une image depuis une automatisation | Curieux de l’IA |
| Entités suggérées | Les bons contrôles au bon moment | Toute la famille |
| Deux mots d’activation | Deux langues ou deux assistants | Foyers bilingues |

<div class="ha-avis" markdown="1">
### 💬 Mon avis

L’annulation dans l’éditeur d’automatisations, c’est typiquement la fonction qu’on se demande comment on a pu s’en passer. Le découpage du bloc Répéter va aussi aider ceux qui débutent. Et les deux mots d’activation, avec l’exemple « Okay Nabu » en français, sont une vraie bonne nouvelle pour les foyers qui jonglent entre deux langues. Seul point de vigilance : le ciblage par étiquette, à vérifier avant de mettre à jour.
</div>

Et vous, vous avez déjà abusé du Ctrl+Z dans l’éditeur ? Venez en parler sur [Forum Domotique](https://forumdomotique.com/) !

<p class="ha-signature">— XAV59213</p>
