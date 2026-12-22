---
layout: ha-release
title: "Home Assistant 2025.1 : les sauvegardes automatiques et chiffrées arrivent enfin"
short_title: "2025.1 : sauvegardes automatiques et chiffrées"
description: "Home Assistant 2025.1 (3 janvier 2025) en français : nouveau système de sauvegarde automatique et chiffré, améliorations « What the Heck?! ». Notes par XAV59213."
excerpt_fr: "Une rentrée 2025 placée sous le signe de la sauvegarde : planification automatique, chiffrement par défaut, rétention et assistant de configuration, plus une pluie de petites améliorations demandées par la communauté."
image: /actualite-home-assistant/home-assistant-2025-1/images/cover.png
cover_alt: "Couverture : nouveautés de Home Assistant 2025.1, janvier 2025"
date: 2025-01-03
release_date: 2025-01-03
section: actualite-ha
version: "2025.1"
month: "Janvier 2025"
official_title: "2025.1: Backing Up into 2025!"
release_url: https://www.home-assistant.io/blog/2025/01/03/release-20251/
changelog_url: https://www.home-assistant.io/changelogs/core-2025.1/
tags: [home-assistant, mise-a-jour, 2025.1]
seo:
  title: "Home Assistant 2025.1 – sauvegardes automatiques | XAV59213"
  type: NewsArticle
gallery:
  - src: images/backups-status.webp
    caption: "La nouvelle page Sauvegardes indique la date de la dernière sauvegarde et celle de la prochaine."
  - src: images/backups-wizard.webp
    caption: "Un assistant guide la première configuration : clé de chiffrement, fréquence et rétention."
  - src: images/backups-encryption.webp
    caption: "Toutes les sauvegardes sont désormais chiffrées (AES-128) avec une clé à conserver précieusement."
  - src: images/backups-home-assistant-cloud.webp
    caption: "Les abonnés Home Assistant Cloud peuvent stocker leur dernière sauvegarde chiffrée hors site (5 Go inclus)."
  - src: images/backups-retention.webp
    caption: "La rétention : on choisit combien de sauvegardes conserver, le ménage se fait tout seul."
  - src: images/wth-category-labels-new-automation.webp
    caption: "Catégorie, étiquettes et pièce se renseignent dès la création d’une automatisation."
  - src: images/wth-quickbar-devices.webp
    caption: "La touche « d » ouvre une barre de recherche rapide des appareils."
  - src: images/dashboards-background-settings.webp
    caption: "De nouveaux réglages pour l’image de fond des tableaux de bord."
  - src: images/tile-card-feature-volume-slider.webp
    caption: "La carte Tuile gagne un curseur de volume pour les lecteurs multimédias."
---

🥂 **Bonne année 2025 !** Home Assistant démarre l’année avec la version **2025.1**, sortie le **3 janvier 2025**, un vendredi. Et Franck Nijhof (Frenck) ne fait pas les choses à moitié : il la décrit comme une version « massive ». Au programme, une **refonte complète du système de sauvegarde**, de l’interface jusqu’au moteur, et une belle série d’améliorations issues du **mois « What the Heck?! »** de décembre, où la communauté a listé tout ce qui l’agaçait au quotidien.

<div class="ha-callout info" markdown="1">
**En bref**
- 💾 Sauvegardes **automatiques et planifiées**, avec rétention et assistant de configuration.
- 🔒 Chiffrement **AES-128 par défaut** et kit d’urgence pour la clé.
- ☁️ Stockage hors site chiffré pour les abonnés Home Assistant Cloud (5 Go inclus).
- ♻️ Restauration possible **quelle que soit la méthode d’installation**, y compris Docker.
- 🛠️ Raccourcis clavier, zoom dans les graphiques, catégories dès la création d’une automatisation.
- 🧩 8 nouvelles intégrations, dont Cookidoo (Thermomix), Ohme et Peblar (bornes de recharge).
</div>

## ✨ Les nouveautés phares

### 💾 Des sauvegardes enfin automatiques

Soyons honnêtes : la sauvegarde est la tâche la plus importante… et la plus souvent oubliée. Jusqu’ici, Home Assistant faisait de bonnes sauvegardes, mais suivre les bonnes pratiques (régularité, chiffrement, copie hors site) demandait des modules complémentaires, des automatisations ou des blueprints. **C’est terminé.**

Home Assistant crée maintenant des **sauvegardes automatiques selon un planning**. La nouvelle page **Paramètres › Système › Sauvegardes** affiche la date de la dernière sauvegarde et celle de la prochaine. Elles ont lieu à **4 h 45 du matin** : la maison dort, et la maintenance interne de la base de données est terminée, ce qui donne une sauvegarde plus compacte. En cas d’échec, une **réparation** apparaît dans le centre de réparation pour vous prévenir.

{% include ha-figure.html src="images/backups-status.webp" caption="La page Sauvegardes : dernière sauvegarde, prochaine sauvegarde, tout est visible d’un coup d’œil." %}

Besoin d’une sauvegarde **tout de suite**, avant une grosse soirée de bricolage ? Un bouton lance une sauvegarde automatique hors planning, avec les mêmes réglages. Les **sauvegardes manuelles** existent toujours pour choisir précisément leur contenu.

Et pas d’inquiétude si vous utilisez déjà une solution maison : tout reste **rétrocompatible**.

### 🔒 Chiffrées par défaut

Avec l’arrivée de la sauvegarde hors site, la sécurité devient essentielle : une sauvegarde contient les identifiants de vos appareils et tout l’historique de la maison. Toutes les sauvegardes sont donc désormais **chiffrées en AES-128 par défaut**. L’ancien mot de passe facultatif est remplacé par une **clé de chiffrement obligatoire**, générée à la première configuration.

{% include ha-figure.html src="images/backups-encryption.webp" caption="La clé de chiffrement se télécharge dans un « kit d’urgence », à la configuration ou plus tard." %}

👉 **Le geste important :** téléchargez le **kit d’urgence** qui contient la clé et rangez-le en lieu sûr (gestionnaire de mots de passe, clé USB hors de la maison…). Sans elle, impossible de restaurer.

### ☁️ Une copie hors site pour les abonnés Cloud

Les abonnés **Home Assistant Cloud** de Nabu Casa (le service porte aujourd’hui le nom de Home Assistant Link) peuvent stocker automatiquement leur **dernière sauvegarde chiffrée** dans leur compte : **5 Go inclus sans supplément**. Elle se télécharge depuis Home Assistant ou depuis la page du compte Nabu Casa, ce qui est précieux si le matériel lâche complètement.

Le système est aussi **extensible** : les intégrations pourront proposer leurs propres emplacements de stockage (NAS, Google Drive, Backblaze B2…). Au moment de la 2025.1, aucune ne le fait encore, mais les notes officielles en annoncent pour les versions suivantes.

### ♻️ La restauration pour tout le monde

Jusqu’ici, seules les installations **Home Assistant OS** savaient restaurer une sauvegarde. Désormais, **toutes les méthodes d’installation** le peuvent, même un conteneur Docker. Toutes les nouveautés de sauvegarde sont d’ailleurs disponibles quelle que soit l’installation.

### 🗑️ Rétention et assistant de démarrage

Fini le disque plein de vieilles sauvegardes : on choisit **combien en conserver**, et Home Assistant fait le ménage après chaque sauvegarde. Les sauvegardes manuelles, elles, ne sont jamais supprimées automatiquement.

La première fois que vous ouvrez la page après la mise à jour, un **assistant** vous guide pas à pas :
1. Il génère votre **clé de chiffrement** (à télécharger).
2. Vous choisissez la **fréquence** des sauvegardes.
3. Vous réglez la **rétention**.
4. Il lance immédiatement la **première sauvegarde**.

{% include ha-figure.html src="images/backups-wizard.webp" caption="L’assistant de première configuration des sauvegardes." %}

L’équipe en profite pour rappeler la stratégie **3-2-1** : trois copies, sur deux supports différents, dont une hors site. Une bonne résolution pour 2025 !

### 🤔 Le mois « What the Heck?! » porte ses fruits

En décembre, la communauté a partagé ses moments « mais pourquoi ?! ». Plusieurs sont déjà corrigés :

- **Catégories et étiquettes à la création** : en créant (ou renommant) une automatisation ou un script, on renseigne directement la description, la catégorie, les étiquettes et la pièce.
- **Recherche rapide d’appareils** : la touche **`d`** ouvre une barre de navigation vers n’importe quel appareil (en plus de `c` pour les commandes et `e` pour les entités).
- **Zoom et déplacement dans les graphiques** : maintenez **Ctrl** (ou **Cmd** sur macOS) et utilisez la molette pour zoomer, puis cliquez-glissez pour vous déplacer. Les graphiques d’historique gagnent aussi de petites animations.
- **Exposition à Assist** : on peut désormais choisir si les **nouvelles entités** sont exposées par défaut à l’assistant vocal.
- **Touche `a`** pour appeler Assist de n’importe où.
- **Confirmation avant de quitter** l’éditeur d’automatisations avec des changements non enregistrés.
- **Ordre des appareils** du tableau Énergie modifiable, **recherche dans les étiquettes** des filtres, et phrase complète disponible dans les **déclencheurs par phrase**.

{% include ha-figure.html src="images/wth-category-labels-new-automation.webp" caption="Organiser une automatisation dès sa création." %}

### 🎨 Fond de tableau de bord et volume sur la carte Tuile

L’image de fond des tableaux de bord gagne de nombreux réglages : **mosaïque**, **transparence**, taille, alignement, défilement avec la page ou fond fixe. Et la **carte Tuile** accueille un **curseur de volume** pour piloter un lecteur multimédia sans ouvrir sa fiche.

{% include ha-figure.html src="images/tile-card-feature-volume-slider.webp" caption="Le curseur de volume directement dans la carte Tuile." %}

## 🧩 Nouvelles intégrations

✅ Huit nouveautés dans cette version :

- **Cookidoo** : vos listes de courses de la plateforme de recettes officielle du Thermomix.
- **EHEIM Digital** : les équipements d’aquarium EHEIM Digital.
- **Ituran** : les informations d’un véhicule équipé Ituran.
- **Ohme** : les capteurs de la borne de recharge Ohme.
- **Peblar** : pilotage et suivi des sessions de recharge des bornes Peblar.
- **Powerfox** : les boîtiers Poweropti (électricité, eau, gaz, chaleur).
- **Slide Local** : les moteurs de rideaux Slide, en local.
- **Watergate** : la vanne Watergate Sonic Local.

**Niko Home Control** se configure désormais depuis l’interface. Sont retirées : **DTE Energy Bridge** (ne fonctionnait plus), **Simulated** et **Stookalert** (remplacée par Stookwijzer).

## 🔧 Améliorations notables

- **TP-Link Smart Home** : prise en charge des **caméras**.
- **UniFi Protect** : support de l’**AI Port**.
- **Music Assistant** : actions avec valeurs de retour.
- **Cambridge Audio** : navigation dans les médias.
- **Palazzetti** : réglage de la puissance de combustion des poêles à granulés.
- **SwitchBot (Bluetooth)** : détecteur de fuite d’eau et relais SwitchBot.
- **Starlink** : capteurs de puissance, d’énergie et de consommation de données.
- Nouvelles unités **mWh** et **mW**, recherche **Ctrl+F** dans les tableaux de données, champ de recherche focalisé dans « Ajouter une carte », images importées visibles dans le navigateur de médias, carte Journal filtrable par pièce, étage ou étiquette.

## ⚠️ Breaking changes à surveiller

- **1-Wire** et **RFXtrx** : les compteurs n’ont plus d’unité (« count » n’en est pas une).
- **Denon HEOS** : grouper un lecteur avec un membre invalide déclenche maintenant une erreur au lieu de l’ignorer.
- **devolo Home Control** : l’option d’URL mydevolo (réservée au développement) disparaît.
- **HomeWizard Energy** : le capteur de débit d’eau passe de `l/min` à `L/min` ; vérifiez automatisations et templates.
- **LIFX** : `color_temp` et `kelvin` ne sont plus acceptés, utilisez `color_temp_kelvin`.
- **Tesla Fleet** : les identifiants OAuth intégrés sont retirés, Tesla ne prenant plus en charge les applications open source.
- **UniFi Network** : les états des capteurs « Device State » passent en minuscules (`Connected` → `connected`…).
- **Zabbix** : version 5.0 minimum.

## 🩹 Versions correctives

Après chaque version mensuelle, Home Assistant publie des versions correctives qui ne contiennent que des corrections de bugs et des mises à jour de bibliothèques. Voici le détail de celles de la **2025.1**, d’après la liste officielle des changements. Le nombre indiqué compte tous les changements listés, mises à jour de bibliothèques comprises.

{% include ha-patches.html key="2025-1" %}

## 💾 Conseil de mise à jour

1. Faites une **sauvegarde complète** avant de mettre à jour : c’est le moment ou jamais !
2. Vérifiez la liste des breaking changes ci-dessus.
3. Après la mise à jour, ouvrez **Paramètres › Système › Sauvegardes**, suivez l’assistant et **téléchargez le kit d’urgence**.

## 📋 Résumé des nouveautés

| Fonctionnalité | Ce que ça change | Pour qui ? |
| --- | --- | --- |
| Sauvegardes automatiques | Planning, rétention, alerte en cas d’échec | Tout le monde |
| Chiffrement par défaut | Clé AES-128 + kit d’urgence | Tout le monde |
| Sauvegarde Cloud | 5 Go chiffrés hors site | Abonnés Nabu Casa |
| Restauration universelle | Aussi sur Docker | Installations hors HA OS |
| Raccourcis `a` et `d` | Assist et appareils en un clic | Utilisateurs au clavier |

<div class="ha-avis" markdown="1">
### 💬 Mon avis

C’est le genre de version qui ne fait pas rêver sur le papier, mais qui peut sauver une installation entière. Une sauvegarde planifiée, chiffrée et nettoyée toute seule, c’est exactement ce qu’il manquait pour qu’on arrête de bricoler des solutions maison. Mon conseil : prenez cinq minutes pour l’assistant, et surtout rangez le kit d’urgence ailleurs que sur le Raspberry Pi… sinon, le jour où il lâche, la clé part avec lui.
</div>

Et vous, vous êtes passés aux sauvegardes automatiques ? Venez en parler sur [Forum Domotique](https://forumdomotique.com/) !

<p class="ha-signature">— XAV59213</p>
