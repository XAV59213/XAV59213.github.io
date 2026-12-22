---
title: "SLZB-OS v3.4.6 : la nouvelle version stable pour les coordinateurs SMLIGHT (SLZB-MR4U et série U)"
short_title: "SLZB-OS v3.4.6, la mise à jour stable"
description: "SLZB-OS v3.4.6 est sortie en version stable : Zigbee Hub et ses 4 000 appareils, Thread/OTBR plus fiable, USB Passthrough, Tailscale sur la série U. Le point."
image: /contenus/actualites/slzb-os-v3-4-6-mise-a-jour-stable-coordinateurs-smlight/images/couverture-slzb-os-v3-4-6.jpg
cover_alt: "Couverture : SLZB-OS v3.4.6, mise à jour stable des coordinateurs SMLIGHT, avec le rendu officiel du SLZB-MR4U"
date: 2026-11-29
section: actualites
tags:
  - domotique
  - zigbee
  - smlight
seo:
  title: "SLZB-OS v3.4.6 – version stable SMLIGHT | XAV59213"
  type: NewsArticle
related:
  - /contenus/tests/test-slzb-mr4u-coordinateur-zigbee-thread-matter/article.html
  - /contenus/guides/guide-du-smlight-slzb-mr4u-installation-multi-radio-dedie-a-lopen-border-router-pour-matte/article.html
forum_url: https://forumdomotique.com/forums/topic/4106-slzb-os-v346-la-mise-%C3%A0-jour-stable-des-coordinateurs-smlight/
---

<p class="ha-kicker">Actualité · SMLIGHT · SLZB-OS</p>

# SLZB-OS v3.4.6 : la nouvelle version stable pour les coordinateurs SMLIGHT

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/couverture-slzb-os-v3-4-6-640.webp 640w, images/affichage/couverture-slzb-os-v3-4-6-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/couverture-slzb-os-v3-4-6-1200.jpg" srcset="images/affichage/couverture-slzb-os-v3-4-6-640.jpg 640w, images/affichage/couverture-slzb-os-v3-4-6-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="SLZB-OS v3.4.6, mise à jour stable : rendu officiel du coordinateur SLZB-MR4U et de ses deux antennes sur un fond de réseau maillé" width="1200" height="630" loading="eager" decoding="async" fetchpriority="high">
  </picture>
  <figcaption>SLZB-OS v3.4.6, la nouvelle version stable. <span class="credit">Rendu produit : SMLIGHT · fond illustratif généré pour l’article</span></figcaption>
</figure>

Bonne nouvelle pour tous ceux qui ont un coordinateur SMLIGHT à la maison : **SLZB-OS v3.4.6 est disponible en version stable**. Elle est apparue le **27 novembre 2026** sur le serveur de mises à jour officiel de SMLIGHT, en deux versions : une pour les SLZB-06x et MRx, une pour la **série U** (06xU, MRxU, dont le **SLZB-MR4U**).

Pendant plusieurs mois, les nouveautés sont arrivées par petites touches dans des versions DEV, réservées aux plus curieux. La v3.4.6 les rassemble toutes dans une version stable. Voici ce qui change vraiment, sans jargon inutile.

## Qu’est-ce que la v3.4.6 ?

Les notes de version de SMLIGHT tiennent en une phrase : *« This is the stable OS update, which includes all changes from previous DEV releases »*. C’est donc **la version stable qui reprend tout ce qui a été publié en DEV depuis la dernière stable, la v3.3.1** : de la v3.3.3.dev1 jusqu’à la v3.4.5.dev0.

Pour qui était resté sur la v3.3.1, ça fait beaucoup d’un coup ! Voici les points les plus importants.

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/photo-boite-slzb-mr4u-640.webp 640w, images/affichage/photo-boite-slzb-mr4u-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/photo-boite-slzb-mr4u-1200.jpg" srcset="images/affichage/photo-boite-slzb-mr4u-640.jpg 640w, images/affichage/photo-boite-slzb-mr4u-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="La boîte du SMLIGHT SLZB-MR4U posée sur une table blanche, à côté de son colis" width="1200" height="900" loading="lazy" decoding="async">
  </picture>
  <figcaption>Le SLZB-MR4U dans sa boîte, l’un des coordinateurs de la série U concernés. <span class="credit">Photo : XAV59213</span></figcaption>
</figure>

## Les principales nouveautés

### 🐝 Zigbee Hub : la plus grosse évolution

Le mode **Zigbee Hub** transforme le SLZB en passerelle Zigbee autonome. Il appaire vos appareils et fait tourner des automatisations locales, sans logiciel en plus. SMLIGHT le destine aux installations petites et simples, et c’est lui qui gagne le plus dans cette version :

- **Plus de 4 000 appareils pris en charge**, grâce à des descriptions d’appareils (« converters ») générées par IA. Comme elles ne tiennent pas toutes dans la mémoire du coordinateur, chacune est **téléchargée une seule fois depuis le serveur SMLIGHT, au moment de l’appairage**. Seuls le modèle et le fabricant de l’appareil sont envoyés. La série U et l’Ultima les téléchargent elles-mêmes. Sur les modèles non-U, c’est votre navigateur qui s’en charge, alors laissez l’interface ouverte une minute après l’appairage.
- **Plus d’appareils par hub** : jusqu’à 16 sur les modèles non-U et jusqu’à **80 sur la série U** et l’Ultima.
- **Une carte du réseau** : un clic sur « Scan » montre comment vos appareils sont reliés et la force de chaque lien. Pratique pour repérer un capteur mal desservi et placer une prise ou une ampoule secteur entre lui et le hub, puisqu’elles relaient le signal.
- **Les groupes** : une seule commande pilote tous les membres, et Home Assistant voit le groupe comme une seule lumière ou un seul interrupteur.
- **Une meilleure gestion des appareils sur pile** : les réglages destinés à un appareil endormi lui sont envoyés à son réveil, au lieu d’échouer. Les demandes (binding, reporting) sont mises en file d’attente pour chaque appareil.
- **Plus de sécurité (Zigbee 3.0)** : prise en charge des codes d’installation (le QR code de certains appareils), clé réseau personnelle, et **changement de canal sans réappairer**.
- **Des appareils hors ligne signalés** (option désactivée par défaut), un tableau de bord qui pilote directement thermostats, volets, lumières, serrures ou sirènes, et des **courbes des capteurs** sur 1, 6 ou 24 heures.
- Le Zigbee Hub peut aussi tourner sur les radios **EFR32**, avec une connexion à la radio plus stable.

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/illustration-carte-reseau-zigbee-640.webp 640w, images/affichage/illustration-carte-reseau-zigbee-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/illustration-carte-reseau-zigbee-1200.jpg" srcset="images/affichage/illustration-carte-reseau-zigbee-640.jpg 640w, images/affichage/illustration-carte-reseau-zigbee-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Illustration d’une maison vue de dessus avec un hub Zigbee au centre relié à des ampoules, prises et capteurs, les liens forts en vert et les liens faibles en orange" width="1200" height="675" loading="lazy" decoding="async">
  </picture>
  <figcaption>Le principe de la carte du réseau : voir d’un coup d’œil les liens forts et les liens faibles. <span class="credit">Illustration générée pour l’article, ce n’est pas une capture de SLZB-OS</span></figcaption>
</figure>

<p class="ha-note">⚠️ <strong>Clé réseau par défaut</strong> : SMLIGHT précise que les réseaux Zigbee Hub utilisent au départ une clé identique sur tous les hubs SLZB, un peu comme le mot de passe d’usine d’une box. Pensez à la changer dans les réglages du Zigbee Hub avec « Change the key keeping the devices ». Ça prend environ 30 secondes et vous n’avez pas à réappairer vos appareils.</p>

Et si vous utilisez **Zigbee2MQTT ou ZHA**, comme moi dans mon [test du SLZB-MR4U]({{ '/contenus/tests/test-slzb-mr4u-coordinateur-zigbee-thread-matter/article.html' | relative_url }}), rien ne vous oblige à passer au Zigbee Hub. SMLIGHT le rappelle : pour les grands réseaux ou les fonctions avancées, Zigbee2MQTT et ZHA restent le bon choix, et le SLZB continue d’être leur coordinateur.

### 🧵 Thread / OTBR : plus stable sur le coordinateur

Le mode **« Thread + OTBR running on device »**, c’est-à-dire le routeur de bordure Thread qui tourne directement sur un coordinateur de la série U, reçoit une longue liste de corrections :

- si Thread se fige, le coordinateur **redémarre tout seul en une minute environ**, au lieu de rester injoignable ;
- après un redémarrage rapide, le coordinateur **garde son identifiant et son rôle de routeur Thread** : le maillage n’a plus à se reconstruire autour de lui ;
- le mDNS reste toujours actif dans ce mode, car Home Assistant et les autres applications Thread s’en servent pour trouver le routeur de bordure ;
- les informations annoncées aux autres systèmes ont été corrigées (SmartThings, par exemple, pouvait refuser le routeur de bordure), tout comme plusieurs soucis de NAT64 et de démarrage ;
- un bouton permet d’arrêter et de relancer l’OTBR proprement, et une console de commandes Thread est proposée aux utilisateurs avancés.

À noter : SMLIGHT a fait passer ce mode du statut « expérimental » à « bêta » pendant ce cycle. Si vous utilisez le MR4U en routeur de bordure, mon [guide d’installation du SLZB-MR4U pour Matter/Thread]({{ '/contenus/guides/guide-du-smlight-slzb-mr4u-installation-multi-radio-dedie-a-lopen-border-router-pour-matte/article.html' | relative_url }}) reste d’actualité.

### 🔌 USB Passthrough amélioré

- **Nouveau pilote USB** : l’ancien manquait de stabilité. Le coordinateur pouvait planter ou ne pas démarrer quand un appareil USB était branché.
- **Jusqu’à deux appareils USB en même temps**.
- Une page USB Passthrough repensée : appareils connectés, état, et un bouton pour passer une clé en mode bootloader.
- Des corrections pour les adaptateurs FTDI, et un appareil USB alimenté par le port USB-C du SLZB ne perd plus son alimentation au hasard.

### 🔐 Tailscale VPN sur la série U

C’est l’une des nouveautés les plus attendues : **Tailscale arrive sur les coordinateurs de la série U**. Les notes de SMLIGHT le saluent d’un clin d’œil (*« yes, you are awake »*). Plusieurs corrections ont suivi : connexion par le bon relais, compatibilité avec un serveur Headscale, modification de l’appareil depuis la console d’administration. WireGuard a aussi été retravaillé, et une nouvelle fonction de redirection de ports permet même de joindre, à travers le VPN, des appareils Wi-Fi connectés au SLZB.

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/illustration-acces-distant-vpn-640.webp 640w, images/affichage/illustration-acces-distant-vpn-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/illustration-acces-distant-vpn-1200.jpg" srcset="images/affichage/illustration-acces-distant-vpn-640.jpg 640w, images/affichage/illustration-acces-distant-vpn-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Illustration d’une maison connectée reliée à un smartphone et un ordinateur portable par un tunnel chiffré symbolisé par un bouclier et un cadenas" width="1200" height="675" loading="lazy" decoding="async">
  </picture>
  <figcaption>L’idée d’un accès distant chiffré à votre coordinateur, comme le permet Tailscale. <span class="credit">Illustration générée pour l’article, sans logo officiel</span></figcaption>
</figure>

### 📜 Des scripts Berry plus stables

- Un script Berry **ne peut plus bloquer le système** : une fonction de rappel qui dure plus d’une seconde est arrêtée avec une erreur, et une boucle trop gourmande laisse du temps au reste du système.
- Les scripts qui tournent en même temps **ne mélangent plus leurs données**.
- Les erreurs d’un script sont gérées et journalisées au lieu de faire planter la machine virtuelle.
- Nouveautés pour les bricoleurs : applications Berry (en aperçu), état du broker MQTT, requêtes HTTP PUT…

### ⚡ De meilleures performances réseau

- Le **serveur de sockets**, qui relie la radio à Zigbee2MQTT ou ZHA par le réseau, a été retravaillé. Un réglage TCP_NODELAY n’était pas appliqué, et un seul paquet perdu pouvait retarder les trames radio suivantes de plusieurs secondes. C’est corrigé, et chaque trame radio part désormais en un seul paquet TCP.
- Une latence plus faible vers les radios, et une meilleure détection des coupures de connexion.
- Une interface web plus rapide, et des commandes Philips Hue qui passent d’environ 600 ms à 20 ms depuis les scripts.

### Et aussi…

Une nouvelle page de connexion, un **retour automatique à l’ancien firmware** si l’appareil plante dans les 30 secondes qui suivent une mise à jour, le choix du canal de mise à jour (stable ou DEV), le MQTT sécurisé (MQTTS), et une sauvegarde de la configuration SLZB-OS (expérimentale).

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/interface-slzb-os-mr4u-640.webp 640w, images/affichage/interface-slzb-os-mr4u-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/interface-slzb-os-mr4u-1200.jpg" srcset="images/affichage/interface-slzb-os-mr4u-640.jpg 640w, images/affichage/interface-slzb-os-mr4u-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Interface web SLZB-OS du SLZB-MR4U en thème sombre : menu Hub Zigbee, Réseau, Z2M et ZHA, VPN, USB et Scripts" width="1200" height="685" loading="lazy" decoding="async">
  </picture>
  <figcaption>L’interface web SLZB-OS de mon SLZB-MR4U, capturée en octobre 2025 sur une version précédente. Les adresses réseau sont floutées. <span class="credit">Capture : XAV59213</span></figcaption>
</figure>

## Pour qui ?

La v3.4.6 est publiée pour **toute la gamme SLZB-OS** : SLZB-06x, SLZB-MRx et la **série U** (SLZB-06xU, SLZB-MRxU), dont le **SLZB-MR4U**. Certaines nouveautés sont propres à la série U, comme **Tailscale** et le mode **Thread + OTBR sur le coordinateur**. D’autres dépendent de votre usage : les améliorations du Zigbee Hub ne concernent que ceux qui l’utilisent.

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/photo-slzb-mr4u-antennes-640.webp 640w, images/affichage/photo-slzb-mr4u-antennes-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/photo-slzb-mr4u-antennes-1200.jpg" srcset="images/affichage/photo-slzb-mr4u-antennes-640.jpg 640w, images/affichage/photo-slzb-mr4u-antennes-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Le coordinateur SLZB-MR4U noir avec ses deux antennes, posé devant sa boîte jaune et bleue" width="1200" height="900" loading="lazy" decoding="async">
  </picture>
  <figcaption>Mon SLZB-MR4U et ses deux antennes, une pour chaque radio. <span class="credit">Photo : XAV59213</span></figcaption>
</figure>

## Comment faire la mise à jour

D’après le manuel SLZB-OS, tout se passe depuis l’interface web du coordinateur, page **« Firmware update »** :

1. **Mise à jour en ligne** : SLZB-OS récupère et installe la dernière version stable depuis les serveurs SMLIGHT. Vous pouvez aussi envoyer vous-même un fichier `.bin`.
2. Vous confirmez, et le coordinateur **redémarre tout seul** à la fin de l’installation.

Le manuel précise que la mise à jour de SLZB-OS **ne touche pas à votre réseau Zigbee** quand vous utilisez Zigbee2MQTT ou ZHA, puisque les appairages sont stockés chez eux.

<p class="ha-note">💡 <strong>Avant de vous lancer, surtout si vous venez de la v3.3.1</strong> : la v3.4.6 inclut les <a href="https://smlight.tech/support/manuals/books/slzb-os/page/v335dev1">changements importants de la v3.3.5.dev1</a>. En <strong>mode Zigbee Hub</strong>, les anciennes sauvegardes du réseau deviennent incompatibles : SMLIGHT conseille d’en refaire une après la mise à jour, et prévient qu’il faudra peut-être réappairer certains appareils. En <strong>USB Passthrough</strong>, vérifiez après la mise à jour que la bonne interface de votre appareil USB est sélectionnée. Lisez cette page avant de cliquer, ça évite les surprises !</p>

## Faut-il faire la mise à jour ?

Oui : c’est une **mise à jour recommandée pour gagner en stabilité**, en particulier si vous êtes encore sur la v3.3.1. Elle rassemble des mois de corrections de stabilité : un Thread qui se relance tout seul, un nouveau pilote USB, des scripts qui ne peuvent plus bloquer le système et une liaison réseau plus réactive avec Zigbee2MQTT et ZHA. Prenez simplement deux minutes pour lire les changements importants ci-dessus, surtout si vous utilisez le Zigbee Hub ou l’USB Passthrough.

## Sources

- [Changelog officiel SLZB-OS (SMLIGHT)](https://smlight.tech/support/manuals/books/slzb-os/page/changelog-slzb-os) : le détail de chaque version DEV reprise dans la v3.4.6
- [Changements importants de la v3.3.5.dev1 (SMLIGHT)](https://smlight.tech/support/manuals/books/slzb-os/page/v335dev1)
- [Manuel SLZB-OS : réglages et mise à jour du firmware (SMLIGHT)](https://smlight.tech/support/manuals/books/slzb-os/page/settings)
- [Page produit SLZB-MRxU (SMLIGHT)](https://smlight.tech/product/slzb-mr4u)
- Notes de version v3.4.6 publiées par SMLIGHT sur son serveur de mises à jour le 27/11/2026

**Crédits visuels** : rendu du SLZB-MR4U sur la couverture © SMLIGHT ; photos et capture de l’interface : XAV59213 ; la carte du réseau, l’accès distant et le fond de la couverture sont des illustrations générées pour cet article.

**À lire aussi sur le site** : mon [test du SLZB-MR4U]({{ '/contenus/tests/test-slzb-mr4u-coordinateur-zigbee-thread-matter/article.html' | relative_url }}) et mon [guide d’installation du SLZB-MR4U pour Matter/Thread]({{ '/contenus/guides/guide-du-smlight-slzb-mr4u-installation-multi-radio-dedie-a-lopen-border-router-pour-matte/article.html' | relative_url }}).
