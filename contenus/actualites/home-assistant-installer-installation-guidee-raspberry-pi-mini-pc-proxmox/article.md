---
title: "Home Assistant Installer : un seul outil officiel pour installer Home Assistant sur Raspberry Pi, mini-PC ou Proxmox"
short_title: "Home Assistant Installer 1.0"
description: "Home Assistant lance son installateur officiel (v1.0.0) sur Windows, macOS et Linux. Raspberry Pi, mini-PC par clé USB, Proxmox ou Mac Apple Silicon : ce qu’il change, ses étapes et ses limites."
excerpt_fr: "Le 21 décembre 2026, Home Assistant a publié son installateur officiel en version 1.0.0. Gratuit et open source sur Windows, macOS et Linux, il installe Home Assistant OS sur Raspberry Pi, mini-PC, Proxmox ou Mac Apple Silicon sans passer par plusieurs outils ni chercher son adresse IP."
image: /contenus/actualites/home-assistant-installer-installation-guidee-raspberry-pi-mini-pc-proxmox/images/couverture-home-assistant-installer-og.jpg
cover_alt: "Illustration : à gauche, le titre Home Assistant Installer, la mention 21 décembre 2026 v1.0 et les pastilles Windows, macOS, Linux, Gratuit et Open source ; à droite, une maison avec une flèche d’installation reliée à quatre cibles matérielles : Raspberry Pi, Mini-PC par USB, Proxmox VM et Mac UTM"
date: 2026-12-22
canonical_url: "https://forumdomotique.com/forums/topic/4312-home-assistant-installer-un-seul-outil-officiel-pour-installer-home-assistant-sur-raspberry-pi-mini-pc-ou-proxmox/"
section: actualites
tags:
  - home-assistant
  - installation
  - home-assistant-os
  - raspberry-pi
  - mini-pc
  - proxmox
seo:
  title: "Home Assistant Installer 1.0 : l’installateur officiel | XAV59213"
  type: NewsArticle
related:
  - /contenus/guides/commencer-avec-home-assistant/article.html
  - /actualite-home-assistant/home-assistant-2026-12/
---

<p class="ha-kicker">Actualité · Home Assistant · Installation</p>

# Home Assistant Installer : un seul outil officiel pour installer Home Assistant sur Raspberry Pi, mini-PC ou Proxmox

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/couverture-installer-640.webp 640w, images/affichage/couverture-installer-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/couverture-installer-1200.jpg" srcset="images/affichage/couverture-installer-640.jpg 640w, images/affichage/couverture-installer-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Illustration : à gauche, le titre Home Assistant Installer, la mention 21 décembre 2026 v1.0 et les pastilles Windows, macOS, Linux, Gratuit et Open source ; à droite, une maison avec une flèche d’installation reliée à quatre cibles matérielles : Raspberry Pi, Mini-PC par USB, Proxmox VM et Mac UTM" width="1200" height="630" loading="eager" decoding="async" fetchpriority="high">
  </picture>
  <figcaption>Un seul logiciel officiel pour installer Home Assistant OS sur son propre matériel, jusqu’au premier démarrage. <span class="credit">Illustration réalisée pour cet article : XAV59213</span></figcaption>
</figure>

Tous ceux qui ont installé Home Assistant sur leur propre matériel s’en souviennent : avant même d’allumer une première ampoule ou de créer sa première automatisation, il fallait apprivoiser un vocabulaire technique peu accueillant — « image disque », « flashage », « bail DHCP » —, télécharger le bon fichier, utiliser un logiciel séparé, parfois sortir le tournevis pour démonter le disque d’un mini-PC, puis fouiller l’interface de sa box pour retrouver l’adresse IP de la machine… avant d’attendre encore une vingtaine de minutes devant l’écran de préparation.

Le **21 décembre 2026**, l’équipe de Home Assistant (billet signé Franck Nijhof, alias Frenck) a publié la **version 1.0.0** du **[Home Assistant Installer](https://www.home-assistant.io/installer/)**. L’objectif est clair : rendre cette toute première étape accessible au plus grand nombre, sans perdre le contrôle local qui fait la force de la plateforme.

<div class="ha-callout" markdown="1">
**En bref**

- **Quoi** : **Home Assistant Installer 1.0.0**, l’application officielle, gratuite et open source (licence Apache 2.0) pour installer **Home Assistant OS** sur son propre matériel.
- **Sur quel ordinateur** : **Windows 10/11** (64 bits, 10 Mo), **macOS 14.5+** (Apple Silicon et Intel, 24 Mo) et **Linux 64 bits** (paquets `.deb` pour Ubuntu 22.04+ / Debian 12+, `.rpm` pour Fedora, ou version portable de 103 Mo).
- **Pour quelles cibles** : Raspberry Pi, cartes ODROID, mini-PC / anciens PC portables (via clé USB), serveur **Proxmox**, machine virtuelle **UTM sur Mac Apple Silicon**, ainsi que la réinstallation des **Home Assistant Green, Yellow et Blue**.
- **La grande limite à connaître** : l’outil installe uniquement une **nouvelle instance fraîche de Home Assistant OS**. Il ne met pas à jour et ne migre pas une installation existante, et ne couvre pas Home Assistant en conteneur (Docker).
</div>

## Ce que change concrètement l’installateur officiel

Jusqu’ici, les débutants qui voulaient éviter la technique n’avaient qu’une vraie alternative clé en main : acheter un **Home Assistant Green** préinstallé (ce qui reste d’ailleurs la solution la plus simple pour démarrer sans rien préparer). Pour tous ceux qui avaient déjà un Raspberry Pi, un mini-PC ou un serveur Proxmox à la maison, il fallait assembler plusieurs outils.

Le Home Assistant Installer regroupe tout dans une seule application, maintenue par les mêmes équipes que Home Assistant et qui se met à jour automatiquement. Concrètement, voici ce qu’il fait à votre place :

- **Accueil dans votre langue et détection réseau** : dès l’ouverture, l’application affiche les instances Home Assistant déjà présentes sur votre réseau local. Plus besoin d’aller chercher une adresse IP dans les menus de votre routeur.
- **Choix automatique de la bonne image** : vous indiquez simplement sur quel matériel vous souhaitez installer Home Assistant, et l’outil télécharge la bonne version de Home Assistant OS et la vérifie.
- **Fin des 20 minutes d’attente au premier démarrage** : l’installateur écrit Home Assistant OS **avec Home Assistant déjà inclus**, ce qui supprime la longue étape de « préparation » habituelle au premier lancement.
- **Accompagnement jusqu’à la première connexion** : une fois l’installation lancée sur la machine cible, l’application surveille votre réseau local et vous ouvre directement la page de premier démarrage dès que Home Assistant est prêt.

Pour la petite histoire, Franck Nijhof raconte que l’idée lui était venue dès **mai 2020** avec un premier prototype inspiré du Raspberry Pi Imager, resté dans les tiroirs. Il l’a reprise le soir du réveillon de Noël 2025, en assumant ouvertement s’être aidé de l’intelligence artificielle pour bâtir un prototype plus ambitieux, avant que les équipes backend, design, OS, produit et les testeurs de la communauté Discord ne le transforment en version 1.0 fiable.

## Pour qui est-il fait, et quelles cibles sont prises en charge ?

L’installateur couvre presque tous les scénarios courants d’installation domestique, du curieux qui veut juste essayer jusqu’à l’utilisateur qui gère un serveur Proxmox.

### Raspberry Pi et autres cartes (ODROID)

On choisit son modèle de carte (Raspberry Pi, ODROID, etc.), puis le support cible — **carte SD**, **SSD** ou **module eMMC** sur ODROID — et on lance l’écriture. Si l’installation doit se faire en Wi-Fi, on peut saisir les identifiants du réseau dès cette étape (même si, comme le rappelle Franck Nijhof, le câble Ethernet reste préférable pour la stabilité d’une centrale domotique). L’application indique ensuite quand déplacer le support sur la carte et attend que celle-ci apparaisse sur le réseau.

### Mini-PC, clients légers et anciens ordinateurs portables

C’est sans doute l’amélioration la plus pratique au quotidien. Donner une seconde vie à un ancien mini-PC (type Intel NUC), un client léger ou un vieux PC portable évite du déchet électronique, mais obligeait souvent à ouvrir la machine pour brancher son disque dans un boîtier USB.

Avec le Home Assistant Installer, **plus besoin de tournevis ni de boîtier externe** : l’application prépare une **clé USB d’installation**. Il suffit de la brancher sur le mini-PC, de démarrer dessus et de suivre les étapes à l’écran. Deux détails bien pensés méritent d’être soulignés :

- une fois la clé créée, l’installation sur le mini-PC **n’a même pas besoin de connexion Internet** ;
- la clé **conserve la langue** de l’ordinateur sur lequel elle a été préparée.

Et si vous préférez les méthodes classiques, l’outil permet toujours d’écrire directement sur un disque ou de générer une image **ISO**.

### Serveur Proxmox

Pour ceux qui font déjà tourner plusieurs services sur **Proxmox**, l’installateur se connecte directement au serveur depuis l’application. On choisit le **nœud**, le **stockage**, le **réseau**, le **nombre de cœurs** et la **mémoire vive**. L’outil crée la machine virtuelle, transfère Home Assistant, démarre la VM et vous donne son adresse.

C’est un vrai plus par rapport aux scripts communautaires en ligne de commande : on n’a plus besoin de copier-coller des commandes trouvées sur Internet sans toujours mesurer ce qu’elles exécutent.

### Essayer Home Assistant sur un Mac (Apple Silicon)

Vous hésitez encore à acheter du matériel dédié ? Sur un **Mac équipé d’une puce Apple Silicon**, l’installateur peut créer en quelques minutes une machine virtuelle **UTM** prête à l’emploi. C’est idéal pour découvrir l’interface ou monter une instance de test rapide. Pour piloter réellement sa maison au quotidien, l’équipe continue toutefois de recommander une machine dédiée allumée en permanence (Home Assistant Green, Raspberry Pi ou mini-PC).

### Matériel officiel Home Assistant

Si vous préférez sauter complètement l’étape d’installation, le **Home Assistant Green** (fabriqué par Nabu Casa, partenaire commercial de l’Open Home Foundation) reste livré préinstallé : on branche l’alimentation et le réseau, et c’est parti. Et si un jour vous avez besoin de **réinstaller** un Home Assistant **Green**, **Yellow** ou **Blue**, l’installateur prend aussi ce cas en charge.

## Comment se déroule l’installation ?

Le parcours reste volontairement simple et se résume en trois grandes étapes :

1. **Préparer le matériel** : avoir sous la main le Raspberry Pi (et sa carte SD ou son SSD), le mini-PC (et une clé USB), ou l’accès à son serveur Proxmox. La page officielle d’installation fournit un guide dédié pour chaque matériel.
2. **Lancer le Home Assistant Installer** : sur votre ordinateur Windows, macOS ou Linux, vous sélectionnez la cible. L’application télécharge la dernière version de Home Assistant OS, contrôle son intégrité et réalise l’installation (ou crée la clé USB / la VM).
3. **Ouvrir Home Assistant** : dès que la machine démarre et rejoint le réseau local, l’installateur la repère et vous renvoie vers l’assistant de configuration initiale.

## Confidentialité et limites à garder en tête

Sur le plan de la vie privée, l’équipe reste fidèle aux principes de l’Open Home Foundation : **aucun compte n’est demandé**, et l’installateur **n’envoie aucun rapport d’erreur ni aucune télémétrie**. Il n’utilise le réseau que pour quatre tâches strictement nécessaires : télécharger Home Assistant, dialoguer avec votre serveur Proxmox, repérer la nouvelle instance sur le réseau local et vérifier ses propres mises à jour.

Il faut en revanche bien noter ses **limites actuelles** :

- **Nouvelle installation uniquement** : l’outil prépare une installation fraîche de Home Assistant OS. Il ne sert ni à mettre à jour ni à migrer une installation déjà en place.
- **Pas de mode conteneur** : si vous souhaitez faire tourner Home Assistant dans Docker à côté d’autres services sur un NAS ou un serveur Linux existant, ce n’est pas le rôle de cet installateur.
- **Version 1.0** : Franck Nijhof le dit sans détour, cette première version n’est pas la ligne d’arrivée. Certaines cartes ou configurations particulières peuvent encore poser problème ; le projet étant open source, les retours de bugs et demandes d’évolutions sont ouverts sur GitHub.

## Mon avis pratique

Après plus de dix ans de domotique, je vois tout de suite ce que cet outil va changer pour la communauté — et particulièrement pour les nouveaux venus sur Forum Domotique. La marche d’entrée de Home Assistant n’a jamais vraiment été son utilisation quotidienne, qui a fait d’énormes progrès ces dernières années, mais bien cette première heure un peu intimidante où l’on se demande si l’on a téléchargé la bonne image et pourquoi rien ne répond sur le réseau.

Trois points me semblent particulièrement réussis :

- **La clé USB pour mini-PC sans démontage** : c’est un vrai soulagement pour recycler un vieux PC ou aider un proche à démarrer, sans risquer d’abîmer un boîtier ni acheter d’adaptateur USB.
- **La création guidée de VM Proxmox** : beaucoup d’utilisateurs qui passent à un mini-PC choisissent Proxmox pour héberger aussi d’autres services. Pouvoir créer une VM officielle propre en quelques clics rassurera tous ceux qui hésitaient à lancer des scripts en ligne de commande.
- **La suppression des 20 minutes d’attente** : quand on installe Home Assistant pour la première fois, rester bloqué devant un écran de préparation fait vite croire que quelque chose a planté. Arriver directement à l’onboarding change vraiment la première impression.

Deux petits conseils pratiques si vous le testez : **vérifiez toujours deux fois le disque ou la clé USB sélectionné** avant de lancer l’écriture (c’est un classique qui évite de mauvaises surprises), et **privilégiez le câble Ethernet** plutôt que le Wi-Fi dès que c’est possible, même si l’installateur facilite désormais la configuration sans fil.

## Sources

- [Blog officiel Home Assistant : « Meet the Home Assistant Installer » (Franck Nijhof, 21 décembre 2026)](https://www.home-assistant.io/blog/2026/12/21/meet-the-home-assistant-installer/)
- [Page officielle de téléchargement : Home Assistant Installer (v1.0.0)](https://www.home-assistant.io/installer/)
- [Dépôt GitHub officiel : home-assistant/installer (licence Apache 2.0)](https://github.com/home-assistant/installer)
- [Discussions et demandes d’évolutions Home Assistant sur GitHub](https://github.com/orgs/home-assistant/discussions)
- [Home Assistant Green (site officiel)](https://www.home-assistant.io/green/)

**Crédit visuel** : illustration réalisée pour cet article (aucun logo ni visuel officiel n’est reproduit).

**À lire aussi sur le site** : mon guide [Commencer avec Home Assistant]({{ '/contenus/guides/commencer-avec-home-assistant/article.html' | relative_url }}) et mon article sur [Home Assistant 2026.12]({{ '/actualite-home-assistant/home-assistant-2026-12/' | relative_url }}).
