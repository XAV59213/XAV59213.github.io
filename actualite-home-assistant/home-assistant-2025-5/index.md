---
layout: ha-release
title: "Home Assistant 2025.5 : deux millions de foyers, Z-Wave Long Range et un sélecteur d’entités repensé"
short_title: "2025.5 : Z-Wave Long Range et sélecteur d’entités"
description: "Home Assistant 2025.5 (7 mai 2025) en français : 2 millions d’installations, Z-Wave Long Range, rétention par emplacement, copier-coller YAML. Notes par XAV59213."
excerpt_fr: "Home Assistant fête ses 2 millions d’installations actives avec une version pleine de confort : rétention des sauvegardes par emplacement, sélecteur d’entités qui montre l’appareil et la pièce, Z-Wave Long Range et collage de YAML dans l’éditeur."
image: /actualite-home-assistant/home-assistant-2025-5/images/cover.png
cover_alt: "Couverture : nouveautés de Home Assistant 2025.5, mai 2025"
date: 2025-05-07
release_date: 2025-05-07
section: actualite-ha
version: "2025.5"
month: "Mai 2025"
official_title: "2025.5: Two Million Strong and Getting Better"
release_url: https://www.home-assistant.io/blog/2025/05/07/release-20255/
changelog_url: https://www.home-assistant.io/changelogs/core-2025.5/
tags: [home-assistant, mise-a-jour, 2025.5]
seo:
  title: "Home Assistant 2025.5 – Z-Wave Long Range | XAV59213"
  type: NewsArticle
gallery:
  - src: images/improved-entity-picker.webp
    caption: "Le sélecteur d’entités affiche désormais l’appareil et la pièce de chaque entité."
  - src: images/zwave-long-range.webp
    caption: "Z-Wave Long Range : on choisit entre le maillage classique et la liaison longue portée."
  - src: images/backups-retention-per-location.webp
    caption: "Une rétention différente pour chaque emplacement de sauvegarde."
  - src: images/backup-before-upgrade-home-assistant-operating-system.webp
    caption: "Une sauvegarde peut être faite avant la mise à jour du système d’exploitation."
  - src: images/new-voice-variants-for-home-assistant-cloud.webp
    caption: "Nouvelles variantes de voix (joyeuse, triste, chuchotée…) pour les abonnés Cloud."
  - src: images/template-automation-improvement.webp
    caption: "Un template dans une action ne fait plus basculer tout le bloc en YAML."
  - src: images/discovery-browsers.webp
    caption: "Les outils pour voir ce que Home Assistant découvre sur le réseau (DHCP, mDNS, SSDP)."
  - src: images/dashboards-header-badges-behavior.webp
    caption: "Les badges d’en-tête peuvent passer à la ligne ou défiler."
---

🎉 Home Assistant **2025.5**, sortie le **7 mai 2025**, arrive avec une belle nouvelle : lors de l’événement *State of the Open Home*, le projet a célébré **2 000 000 d’installations actives** dans le monde. Pour fêter ça, plus de cinquante rencontres étaient organisées pour le **Home Assistant Community Day** du 24 mai. Frenck annonce une version « remplie à ras bord » d’améliorations du quotidien, et il n’exagère pas.

<div class="ha-callout info" markdown="1">
**En bref**
- 💾 Sauvegardes : **rétention par emplacement**, sauvegarde avant mise à jour de l’OS, préférence par défaut.
- 🔎 **Sélecteur d’entités** repensé : appareil et pièce visibles, recherche plus intelligente.
- 📶 **Z-Wave Long Range** et Smart Start amélioré dans les applications mobiles.
- 📋 **Coller du YAML** directement dans l’éditeur d’automatisations.
- 🗣️ Des dizaines de nouvelles voix (dont 22 en français de France) pour les abonnés Cloud.
- 🧩 5 nouvelles intégrations, dont **Miele** et **ntfy**.
</div>

## ✨ Les nouveautés phares

### 💾 Les sauvegardes, troisième round

Après janvier et février, l’équipe peaufine encore :

- **Rétention par emplacement** : garder 3 sauvegardes sur Google Drive mais 25 sur le NAS, c’est maintenant possible.
- **Sauvegarde avant la mise à jour de Home Assistant OS** : la fenêtre de mise à jour du système propose de créer une sauvegarde (selon vos réglages automatiques) et de l’envoyer vers tous vos emplacements avant de commencer.
- **Préférence par défaut** : certains veulent toujours sauvegarder avant une mise à jour, d’autres comptent sur leurs sauvegardes planifiées. Un nouveau réglage fixe la position par défaut de l’interrupteur, séparément pour les modules complémentaires.
- **Redémarrage différé** : si une sauvegarde est en cours, Home Assistant attend qu’elle se termine avant de redémarrer.

{% include ha-figure.html src="images/backups-retention-per-location.webp" caption="La rétention se règle emplacement par emplacement." %}

### 🔎 Un sélecteur d’entités qui donne du contexte

Quand on choisit une entité dans une carte, une automatisation ou un script, la liste déroulante affiche maintenant le **nom de l’appareil et de la pièce**. Fini les « Plafonnier » en triple sans savoir lequel est lequel, et fini l’obligation de mettre la pièce dans le nom de chaque entité. La **recherche** a aussi été entièrement revue : elle tient compte de ce contexte.

{% include ha-figure.html src="images/improved-entity-picker.webp" caption="Appareil et pièce affichés dans le sélecteur d’entités." %}

💡 **Astuce :** l’identifiant d’entité (`light.salon`…) n’apparaît plus dans ce sélecteur. Si vous y tenez, cliquez sur votre photo de profil en bas à gauche et activez **Afficher les identifiants d’entités dans le sélecteur** dans les paramètres utilisateur.

### 📶 Z-Wave Long Range et Smart Start

Nabu Casa préparant une antenne Z-Wave, l’équipe soigne l’expérience Z-Wave :
- le **scan du QR code Smart Start** fonctionne nativement dans les **applications mobiles** ; l’appareil apparaît immédiatement dans Home Assistant, même éteint, et rejoint le réseau dès qu’il est alimenté ;
- **Z-Wave Long Range** est pris en charge : après le scan d’un appareil compatible, on choisit entre le **réseau maillé** (recommandé pour la plupart des appareils) et une **liaison directe longue portée**, idéale pour un capteur d’ouverture sur un portail ou une boîte aux lettres au bout de l’allée.

{% include ha-figure.html src="images/zwave-long-range.webp" caption="Ajouter un appareil en maillage ou en Long Range." %}

### 📋 Coller du YAML dans l’éditeur

Vous avez trouvé une automatisation sur le forum ou dans la documentation, mais en YAML ? **Collez-la directement dans l’éditeur visuel** : elle est convertie automatiquement, qu’il s’agisse d’une automatisation complète ou d’un seul déclencheur, condition ou action.

Et pour les utilisateurs de templates : une action contenant un template ne fait plus basculer **tout le bloc** en YAML. Seul le champ concerné passe en éditeur de code, le reste reste éditable dans l’interface.

{% include ha-figure.html src="images/template-automation-improvement.webp" caption="Seule la luminosité, réglée par template, passe en éditeur de code." %}

### 🗣️ De nouvelles voix pour les abonnés Cloud

Les abonnés **Home Assistant Cloud** (aujourd’hui Home Assistant Link) gagnent des **variantes et styles de voix** : amicale, en colère, triste, chuchotée… pour adapter le ton des annonces. Le choix s’élargit beaucoup : en **français de France**, on passe de **14 à 22 voix**, et de 3 à 4 en français du Canada.

### 🧭 Voir ce que Home Assistant découvre

Pourquoi tel appareil n’est-il pas détecté ? De nouveaux outils, dans **Paramètres › Système › Réseau** (en bas de page), montrent ce que Home Assistant voit via **DHCP**, **mDNS/Zeroconf** et **UPnP/SSDP**. C’est technique, mais précieux pour diagnostiquer.

### 🏷️ Badges qui défilent

Les badges de l’en-tête d’une vue peuvent maintenant **passer à la ligne** (comportement par défaut) ou **défiler horizontalement**, plus pratique sur mobile quand on en a beaucoup.

## 🧩 Nouvelles intégrations

✅ Cinq nouveautés :

- **AWS S3** : un compartiment Amazon S3 comme emplacement de sauvegarde.
- **Imeon Inverter** : les onduleurs Imeon, batterie et solaire dans le tableau Énergie.
- **Miele** : suivi et pilotage de l’électroménager Miele (lave-linge, sèche-linge, lave-vaisselle…).
- **ntfy** : envoyer des notifications via le service ntfy.sh.
- **Rehlko** : les groupes électrogènes Kohler (ex-Kohler Energy Management).

Nouvelles intégrations virtuelles via **Home Connect** : Balay, Constructa, Gaggenau, Neff, Pitsos, Profilo, **Siemens** et Thermador ; mais aussi **Google Gemini**, **Maytag** (Whirlpool) et **National Grid US** (Opower). **STIEBEL ELTRON** se configure depuis l’interface ; **Oncue by Kohler** est retirée (application arrêtée).

## 🔧 Améliorations notables

- **OpenAI** : l’action de génération de contenu accepte les **PDF** (pour résumer un rapport, par exemple).
- Nouvel **outil LLM** pour lire les listes de tâches à la voix ou dans le chat.
- **HomeKit Bridge** : purificateurs d’air. **YouTube** : suivre sa propre chaîne. **HEOS** : gestion de la file d’attente.
- **Mill** : statistiques de consommation du chauffage. **Xiaomi BLE** : balance S400. **SwitchBot** : Roller Shade et Hub Mini Matter. **Synology DSM** : disques USB externes. **La Marzocco** : nouveaux capteurs.
- Touche **`?`** pour afficher tous les raccourcis clavier, nommer un appareil dès son ajout, chauffe-eau **Matter 1.4**, action `media_player.search_media`, fonction de template `device_name`, entités template à déclencheur pour lumières et interrupteurs.
- Détection des installations **Container** qui ne sont pas en mode réseau hôte (une réparation est créée), et correction d’un vieux bug de listes déroulantes sur iOS.

🏆 Côté qualité : **Ohme**, **Vodafone Station**, **ESPHome** et **Enphase Envoy** passent **platine** ; **IMGW-PIB** et **SMLIGHT** **argent** ; **Whirlpool** et **UptimeRobot** **bronze**.

## ⚠️ Breaking changes à surveiller

- **Thèmes** : les anciens composants Polymer et leurs variables CSS `paper-*` disparaissent au profit de nouveaux jetons `--ha-font-*`. Vérifiez vos **thèmes personnalisés**.
- **AVM FRITZ!SmartHome** : les « unités » d’un appareil sont fusionnées en un seul appareil ; contrôlez vos automatisations. Les attributs du climat migrent vers des entités dédiées.
- **Thermostat générique** : le chauffage ne s’allume plus quand la température est **égale** à la limite de la plage, seulement en dehors.
- **Overkiz** : pour les sèche-serviettes Atlantic, le mode `auto` correspond enfin au mode `auto` (le mode `prog` passe par les préréglages).
- **Notifications persistantes** : plus de notification à la découverte d’un appareil ; utilisez l’événement `config_entry_discovered`.
- **Google Maps Travel Time** : nouvelle API, rafraîchissement toutes les **10 minutes**.
- **La Marzocco** : seul le firmware v5 de la passerelle (sans communication locale) est pris en charge.
- **Network UPS Tools (NUT)** : états multiples séparés par des virgules, intervalle fixe de 60 s. **Opower** : reconfigurer le tableau Énergie pour la réinjection. **17TRACK** et **Total Connect** : anciens attributs supprimés. **HomeKit Bridge** : le nom défini dans Home Assistant prime pour certains accessoires enfants.

## 🩹 Versions correctives

Après chaque version mensuelle, Home Assistant publie des versions correctives qui ne contiennent que des corrections de bugs et des mises à jour de bibliothèques. Voici le détail de celles de la **2025.5**, d’après la liste officielle des changements. Le nombre indiqué compte tous les changements listés, mises à jour de bibliothèques comprises.

{% include ha-patches.html key="2025-5" %}

## 💾 Conseil de mise à jour

1. Faites une **sauvegarde complète** : **Paramètres › Système › Sauvegardes**.
2. Si vous utilisez un **thème personnalisé**, vérifiez-le après la mise à jour (variables `paper-*` supprimées).
3. Utilisateurs de **Fritz!** et de **sèche-serviettes Atlantic (Overkiz)** : relisez vos automatisations.

## 📋 Résumé des nouveautés

| Fonctionnalité | Ce que ça change | Pour qui ? |
| --- | --- | --- |
| Rétention par emplacement | Plus de copies là où il y a de la place | Plusieurs emplacements |
| Sélecteur d’entités | Appareil et pièce visibles | Tout le monde |
| Z-Wave Long Range | Liaison directe à longue distance | Utilisateurs Z-Wave |
| Coller du YAML | Exemples du forum importés en un geste | Créateurs d’automatisations |
| Outils de découverte | Voir ce que HA détecte | Ceux qui dépannent |

<div class="ha-avis" markdown="1">
### 💬 Mon avis

Deux millions de foyers, ça se fête, et cette version le fait avec beaucoup de petits conforts. Le sélecteur d’entités qui affiche la pièce est un vrai soulagement quand on a plusieurs lampes au même nom. Et pouvoir coller une automatisation trouvée sur le forum directement dans l’éditeur, c’est exactement ce qui facilite l’entraide. Attention seulement aux thèmes personnalisés et aux sèche-serviettes Atlantic, qui demandent un coup d’œil après la mise à jour.
</div>

Et vous, vous avez testé le collage de YAML ? Venez en parler sur [Forum Domotique](https://forumdomotique.com/) !

<p class="ha-signature">— XAV59213</p>
