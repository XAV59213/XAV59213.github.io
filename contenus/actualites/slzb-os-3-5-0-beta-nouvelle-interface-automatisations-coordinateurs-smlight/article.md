---
title: "SLZB-OS 3.5.0 en bêta : nouvelle interface, automatisations sans code et ZeroStack pour les coordinateurs SMLIGHT"
short_title: "SLZB-OS 3.5.0, la bêta"
description: "SLZB-OS 3.5.0 est en bêta (3.5.0.dev1) : nouvelle interface web, automatisations sans code, ZeroStack, Thread plus mûr. Ce que ça change avec ZHA, Zigbee2MQTT et Thread."
image: /contenus/actualites/slzb-os-3-5-0-beta-nouvelle-interface-automatisations-coordinateurs-smlight/images/couverture-slzb-os-3-5-0.jpg
cover_alt: "Couverture : SLZB-OS 3.5.0 en version bêta, coordinateurs SMLIGHT, avec le rendu officiel du SLZB-MR4U"
date: 2026-12-15
section: actualites
tags:
  - domotique
  - zigbee
  - smlight
seo:
  title: "SLZB-OS 3.5.0 bêta – SMLIGHT | XAV59213"
  type: NewsArticle
related:
  - /contenus/tests/test-slzb-mr4u-coordinateur-zigbee-thread-matter/article.html
  - /contenus/actualites/slzb-os-v3-4-6-mise-a-jour-stable-coordinateurs-smlight/article.html
  - /contenus/guides/guide-du-smlight-slzb-mr4u-installation-multi-radio-dedie-a-lopen-border-router-pour-matte/article.html
---

<p class="ha-kicker">Actualité · SMLIGHT · SLZB-OS</p>

# SLZB-OS 3.5.0 en bêta : nouvelle interface, automatisations sans code et ZeroStack

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/couverture-slzb-os-3-5-0-640.webp 640w, images/affichage/couverture-slzb-os-3-5-0-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/couverture-slzb-os-3-5-0-1200.jpg" srcset="images/affichage/couverture-slzb-os-3-5-0-640.jpg 640w, images/affichage/couverture-slzb-os-3-5-0-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="SLZB-OS 3.5.0, version bêta : rendu officiel du coordinateur SLZB-MR4U et de ses deux antennes sur un fond de réseau maillé" width="1200" height="630" loading="eager" decoding="async" fetchpriority="high">
  </picture>
  <figcaption>SLZB-OS 3.5.0, en version bêta pour l’instant. <span class="credit">Rendu produit : SMLIGHT · composition graphique pour l’article</span></figcaption>
</figure>

SMLIGHT prépare la prochaine grande version de **SLZB-OS**, le système embarqué de ses coordinateurs Zigbee et Thread. La **3.5.0** est pour l’instant une **bêta** : la première version de test s’appelle **3.5.0.dev1**. SMLIGHT le dit lui-même dans son manuel : pour être tranquille, mieux vaut attendre la version finale.

Cet article fait le point sur ce que cette bêta annonce, sur ce que cela change pour un utilisateur de Home Assistant, et sur la version stable à installer aujourd’hui.

## Où en sont les versions ?

| Version | Statut | Ce que l’on sait |
| --- | --- | --- |
| **3.5.0.dev1** | Bêta (test) | Notes publiées dans le changelog officiel de SMLIGHT. Réservée à ceux qui veulent tester. |
| **3.4.7** | Stable | Fichiers de mise à jour publiés le 1er décembre 2026 sur le serveur de SMLIGHT. |
| **3.4.8** | Fichiers publiés | Fichiers apparus le 15 décembre 2026 sur le serveur de mises à jour, sans notes de version publiées au moment où j’écris. |

La **3.4.7** reste donc la version stable décrite par SMLIGHT. Si vous n’avez aucune raison de tester, c’est elle qu’il faut viser pour un coordinateur qui fait tourner votre maison.

## Une interface web entièrement refaite

L’interface web n’avait presque pas changé depuis 2024. SMLIGHT l’a reconstruite de zéro et conserve toutes les fonctions existantes :

- **Plus rapide et plus légère** : une page s’ouvre environ deux fois plus vite. Sur un Ultima mesuré en réseau local, la première page est prête en 241 ms au lieu de 527 ms. Les valeurs se mettent à jour en direct, sans recharger la page.
- **Un tableau de bord personnalisable** : avec le bouton « Customize », on choisit les cartes et leur ordre, y compris pour des appareils Zigbee du mode Zigbee Hub autonome (un thermostat ou une serrure à côté de l’état du coordinateur). La disposition est enregistrée sur le coordinateur, donc identique dans tous les navigateurs.
- **Une recherche instantanée** : `Ctrl+K`, quelques lettres (« channel », « password »), et on tombe sur la bonne page ou le bon réglage.
- **Votre apparence** : thème clair, sombre ou système, densité, taille du texte, couleur d’accent, police, menu à gauche ou à droite. Sur téléphone, le menu s’ouvre en bas de l’écran.
- **Une page par radio** (« Radio 1 · Coordinator », « Radio 2 · Thread RCP ») avec son mode, son firmware, sa connexion et ses outils au même endroit. C’est pratique sur un coordinateur à deux radios comme le SLZB-MR4U.
- **Fuseau horaire** par recherche de ville, de pays ou de décalage UTC, et LED réglables séparément (voyants d’état, port Ethernet, anneau Ambilight de l’Ultima).

Les anciens favoris restent valables : par exemple `/mode` ou `/settings/ota` ouvrent la nouvelle page correspondante.

## Des automatisations sans code, directement sur le coordinateur

C’est la grande nouveauté fonctionnelle. SLZB-OS 3.5.0 permet de **construire des automatisations en reliant des blocs sur un canevas**, sans écrire de code. Elles tournent **sur le coordinateur lui-même**, même quand Home Assistant, votre serveur ou Internet sont indisponibles.

L’exemple de SMLIGHT : « quand le détecteur du couloir voit un mouvement entre le coucher du soleil et 23 h, allume la lumière du couloir et éteins-la 5 minutes plus tard ». Cela fait quatre blocs : un déclencheur, une condition horaire, une action et un délai.

- **Déclencheurs** : changement de valeur, heure sur des jours choisis, lever ou coucher du soleil avec décalage, intervalle régulier, et un bloc thermostat qui maintient une température.
- **Actions** : modifier une valeur, basculer, attendre, écrire une ligne de journal, publier en MQTT, envoyer une requête HTTP ou une notification (7 services pris en charge).
- **Sources** : appareils du mode Zigbee Hub autonome, capteurs et boutons du coordinateur, état du réseau et du VPN, codes infrarouge et 433 MHz reçus.
- Jusqu’à **10 automatisations**, avec import et export en fichier, ou conversion en script Berry ordinaire pour le modifier à la main.

Dans le manuel, cette fonction est signalée comme réservée aux modèles de la série U (SLZB-06xU, MRxU, U2L) et à l’Ultima : le SLZB-MR4U en fait partie.

## Radios : ZeroStack, connexion plus fiable et Thread plus mûr

- **ZeroStack** : un seul firmware pour la radio, qui peut faire coordinateur Zigbee, routeur Zigbee ou Thread (RCP ou routeur de bordure). Changer de mode ne demande plus de nouveau firmware : SLZB bascule la radio et redémarre. Attention, changer de mode efface les données réseau de la radio.
- **Connexion réseau plus fiable avec zeesm, Zigbee2MQTT et ZHA** : une trame radio n’est plus découpée en plusieurs paquets réseau.
- **Thread** (modèles de la série U) : le routeur de bordure (OTBR) n’est plus marqué bêta. Nouveau : un interrupteur **TREL** pour faire communiquer des routeurs de bordure entre eux par votre réseau Ethernet ou Wi-Fi. La page prévient aussi si le firmware de la radio ne contient pas ce dont le routeur de bordure a besoin.
- **USB Passthrough** (modèles de la série U) : le coordinateur détecte seul si une clé USB demande le réglage « autoboot » et à quelle vitesse elle fonctionne (SMLIGHT cite une clé Z-Wave). La liste d’adresses autorisées protège désormais aussi ces ports.
- Un nouvel appareil compagnon, le **SMLIGHT ZREL**, étend votre réseau Zigbee vers un autre lieu en passant par Ethernet : garage, cave ou bâtiment voisin.

## Mode Zigbee Hub autonome

Ce mode transforme le coordinateur en petit hub Zigbee indépendant, pour des installations simples. La 3.5.0 apporte, entre autres :

- la **liaison directe** entre appareils (une télécommande qui commande une lampe ou un groupe) : cela continue de fonctionner même coordinateur éteint ;
- la couleur et la température de couleur d’un **groupe entier** ;
- une réponse aux appareils qui demandent si la passerelle est en ligne ;
- la publication en MQTT des commandes d’appareils inconnus, utilisables dans vos automatisations ;
- des corrections pour la découverte Home Assistant sur les modèles hors série U.

## Sécurité et mises à jour

- **Connexion plus sûre** : votre mot de passe web n’est plus envoyé sur le réseau ; le navigateur prouve qu’il le connaît sans le transmettre. Après 5 mots de passe erronés en une minute, la connexion est suspendue pour cet ordinateur, et le mot de passe d’usine `admin` ne peut plus servir à activer la protection. D’autres sites web ne peuvent plus envoyer de commandes en arrière-plan au coordinateur.
- **Vérification du firmware** : le coordinateur contrôle le fichier avant de l’installer et refuse celui d’un autre modèle.
- **Mode sans échec** : après trois plantages de suite, le prochain démarrage n’exécute que les fonctions de base (ni scripts, ni applications, ni automatisations, ni Zigbee Hub), pour que vous puissiez corriger la cause depuis l’interface.
- **Scripts** : un script qui plante le coordinateur à chaque démarrage peut maintenant être arrêté depuis l’interface web.

## Pourquoi c’est utile avec Home Assistant

- **Intégration SLZB de Home Assistant** : SMLIGHT indique qu’elle continue de fonctionner avec le nouveau firmware, sans rien changer de votre côté.
- **ZHA et Zigbee2MQTT** : la même chose vaut pour eux, avec en prime la connexion réseau plus fiable vers la radio. Si vous utilisez Zigbee2MQTT, SMLIGHT recommande de l’arrêter avant de mettre à jour une radio, pour qu’il sauvegarde son réseau Zigbee.
- **Thread et Matter** : un routeur de bordure qui sort de la bêta et le TREL sont de bonnes nouvelles si vous faites du Matter over Thread avec un coordinateur comme le SLZB-MR4U.
- **Des filets de sécurité locaux** : les automatisations internes ne remplacent pas Home Assistant, mais elles permettent à quelques scénarios simples (lumière du couloir, thermostat) de survivre à une panne du serveur.

## Avant de mettre à jour une bêta

SMLIGHT donne plusieurs précautions :

- Vos réglages (réseau, mots de passe, scripts, applications, Zigbee Hub et ses appareils) sont conservés, et les radios et leurs réseaux ne sont pas touchés. **Téléchargez tout de même une sauvegarde.**
- **Tout a changé de place.** Les anciens liens ouvrent la nouvelle page, mais il faut s’habituer au nouveau menu.
- L’interface web peut être ouverte dans **deux fenêtres de navigateur au maximum** ; une troisième demande d’en fermer une.
- Les anciennes adresses créées pour l’ancienne interface sont supprimées, par exemple `/config` et la plupart des actions de `/api2`. Ce dont Home Assistant a besoin, le webhook des scripts et `/metrics` restent. L’**API v2** (`/api2`, `/ha_info`, `/ha_sensors`) fonctionne encore, **mais pas pour longtemps** : si vous avez vos propres outils, passez à l’API v3.
- **Bêta dev1 : l’option « Erase network data » (effacer les données réseau) est activée pour chaque mise à jour de radio, et la mise à jour automatique efface aussi le réseau.** Désactivez-la à la main et laissez la mise à jour automatique éteinte tant que vous n’avez pas une version plus récente.
- Le **canal de mise à jour** (Stable, Beta ou All) se règle dans la carte « Firmware update options » : seuls les canaux Beta et All affichent les versions de test. Un retour vers la 3.4.7 est possible de la même façon, depuis la liste des versions ou à partir d’un fichier.

La mise à jour se fait depuis l’interface web : **System → Firmware update** en 3.5.0, **Settings and Tools → Firmware update** en 3.4.7 et avant. Les fichiers `-ota.bin` sont disponibles sur le [serveur de mises à jour de SMLIGHT](https://updates.smlight.tech/firmware/slzb06x/core/) (nom avec `-u-` pour les modèles de la série U et l’Ultima, sans `-u-` pour les autres), et Home Assistant propose aussi la mise à jour si vous utilisez l’intégration SMLIGHT. La mise à jour de SLZB-OS n’est jamais automatique.

## La stable du moment : SLZB-OS 3.4.7

La 3.4.7 est la version stable qui regroupe toutes les versions DEV précédentes, de la 3.3.3.dev1 à la 3.4.5.dev0. Par rapport à la 3.4.6, elle corrige trois choses :

- sur les réseaux IPv6, le routeur pouvait remplacer les serveurs DNS du coordinateur, ce qui empêchait la résolution des noms et faisait échouer les mises à jour ou l’envoi de retours ;
- en mode Zigbee Hub, la découverte Home Assistant et les commandes MQTT fonctionnent de nouveau sur les modèles hors série U ;
- dans les scripts, `sendOnOff()`, `sendBri()`, `sendColor()` et `sendColorTemp()` sans point de terminaison utilisent celui de l’appareil qui porte la fonction (par exemple les ampoules Philips Hue, qui utilisent le point 11).

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/capture-ota-slzb-os-3-4-7-640.webp 640w, images/affichage/capture-ota-slzb-os-3-4-7-754.webp 754w" sizes="(max-width: 42em) 92vw, 520px">
    <img src="images/affichage/capture-ota-slzb-os-3-4-7-754.jpg" srcset="images/affichage/capture-ota-slzb-os-3-4-7-640.jpg 640w, images/affichage/capture-ota-slzb-os-3-4-7-754.jpg 754w" sizes="(max-width: 42em) 92vw, 520px" alt="Fenêtre de mise à jour OTA d’un SLZB-MR4U en version 3.4.6, proposant le bouton Flash v3.4.7 avec ses notes de version, puis la version de développement 3.4.5.dev0" width="754" height="829" loading="lazy" decoding="async">
  </picture>
  <figcaption>La mise à jour OTA d’un SLZB-MR4U en 3.4.6, qui propose la 3.4.7 (ancienne interface, 2 décembre 2026). <span class="credit">Capture : XAV59213</span></figcaption>
</figure>

Parmi les nouveautés reprises des versions DEV, on retrouve notamment le partage de port du pont Wi-Fi, la console de commandes Thread (OpenThread CLI) dans la page OTBR, l’état du broker MQTT dans les scripts Berry, la méthode HTTP PUT, la gestion de deux appareils USB en même temps, et la grosse mise à jour du mode Zigbee Hub. Le détail est dans [l’actualité sur la 3.4.6]({{ '/contenus/actualites/slzb-os-v3-4-6-mise-a-jour-stable-coordinateurs-smlight/article.html' | relative_url }}) et dans le changelog.

<p class="ha-note"><strong>Si vous utilisez l’USB Passthrough</strong> : SMLIGHT publie une page « Breaking changes » pour la 3.4.7. Certains appareils USB (CDC-ACM) qui avaient deux interfaces n’en ont plus qu’une. Si vous aviez choisi l’interface de données, le coordinateur pilote désormais aussi les lignes RTS et CTS : une clé qui démarre toute seule par ces lignes (« autoboot ») peut ne plus fonctionner. Si c’est le cas, activez « My dongle has autoboot ». La 3.5.0 trouve ce réglage seule.</p>

## Faut-il l’installer maintenant ?

- **Coordinateur en service à la maison, Zigbee2MQTT ou ZHA en production** : restez en 3.4.7 stable et attendez la version finale de la 3.5.0.
- **Vous aimez tester** (second appareil, banc d’essai, simple curiosité) : la bêta est faite pour cela. Faites une sauvegarde, notez les deux précautions sur l’effacement du réseau radio, et gardez la 3.4.7 sous la main pour revenir en arrière.

Cet article repose sur les notes de version et le manuel de SMLIGHT. Je n’y présente aucun test personnel de la bêta.

## Sources

- [Changelog officiel SLZB-OS (SMLIGHT)](https://smlight.tech/support/manuals/books/slzb-os/page/changelog-slzb-os) : notes de la v3.5.0.dev1 et de la v3.4.7
- [What’s new in SLZB-OS 3.5.0 (SMLIGHT)](https://smlight.tech/support/manuals/books/slzb-os/page/whats-new-in-slzb-os-350)
- [Firmware update, manuel SLZB-OS (SMLIGHT)](https://smlight.tech/support/manuals/books/slzb-os/page/firmware-update)
- [Breaking changes : v3.4.7 (SMLIGHT)](https://smlight.tech/support/manuals/books/slzb-os/page/breaking-changes-v347)
- [Serveur de mises à jour SMLIGHT (dossier des firmwares SLZB-OS)](https://updates.smlight.tech/firmware/slzb06x/core/) : dates des fichiers 3.4.7 et 3.4.8
- [Page produit SLZB-MRxU (SMLIGHT)](https://smlight.tech/product/slzb-mr4u)

**Crédits visuels** : rendu du SLZB-MR4U sur la couverture © SMLIGHT ; capture de la mise à jour OTA : XAV59213 ; le fond et la composition de la couverture sont des illustrations réalisées pour cet article. Aucune capture de la nouvelle interface n’est reprise ici : les images du manuel appartiennent à SMLIGHT.

**À lire aussi sur le site** : mon [test du SLZB-MR4U]({{ '/contenus/tests/test-slzb-mr4u-coordinateur-zigbee-thread-matter/article.html' | relative_url }}), mon [guide d’installation du SLZB-MR4U pour Matter/Thread]({{ '/contenus/guides/guide-du-smlight-slzb-mr4u-installation-multi-radio-dedie-a-lopen-border-router-pour-matte/article.html' | relative_url }}) et l’[actualité SLZB-OS 3.4.6]({{ '/contenus/actualites/slzb-os-v3-4-6-mise-a-jour-stable-coordinateurs-smlight/article.html' | relative_url }}).
