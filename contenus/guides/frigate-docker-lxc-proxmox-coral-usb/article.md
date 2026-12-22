---
title: "Frigate sous Docker dans un LXC Proxmox avec un Coral USB : le guide complet (et pourquoi j’ai quitté l’installation community-scripts)"
short_title: "Frigate sous Docker dans un LXC Proxmox + Coral USB"
description: "Frigate 0.18.3 dans Docker, dans un LXC Proxmox VE 9 avec un Coral USB : commandes à copier, sécurité du port 5000, Home Assistant et mise à jour simple."
image: /contenus/guides/frigate-docker-lxc-proxmox-coral-usb/images/couverture-frigate-docker-lxc-proxmox.jpg
cover_alt: "Couverture : Frigate en Docker dans un LXC Proxmox avec Coral USB, le guide complet"
date: 2026-12-02
last_modified_at: 2026-12-09
section: guides
tags:
  - domotique
  - home-assistant
  - frigate
  - proxmox
  - docker
  - coral
  - video-surveillance
pdf: /contenus/guides/frigate-docker-lxc-proxmox-coral-usb/frigate-docker-lxc-proxmox-coral-usb.pdf
seo:
  title: "Frigate sous Docker dans un LXC Proxmox avec Coral USB | XAV59213"
faq_inline: true
faq:
  - q: "Pourquoi un LXC privilégié ?"
    a: "Parce que le Coral USB passe mal dans un LXC non privilégié. La documentation de Frigate dit d’ailleurs que beaucoup de monde utilise un LXC privilégié pour que les périphériques traversent LXC puis Docker."
  - q: "Pourquoi passer tout `/dev/bus/usb` et pas juste le Coral ?"
    a: "Parce que le Coral change d’identité USB une fois initialisé (`1a6e:089a` avant, `18d1:9302` après). En passant tout le dossier, il reste visible dans les deux cas."
  - q: "Peut-on garder l’ancien Frigate pendant le test ?"
    a: "Oui, mais **éteint** quand le nouveau tourne : les deux se partageraient le même Coral."
  - q: "Frigate est-il officiellement supporté dans un LXC ?"
    a: "Non : la documentation de Frigate dit qu’il [ne l’est pas](https://docs.frigate.video/frigate/installation) et que le montage peut être complexe. Ce guide décrit ce qui marche chez moi."
  - q: "Mes enregistrements survivent-ils à une mise à jour, ou à la suppression du LXC ?"
    a: "Oui : ils sont sur un dossier de l’hôte (`/mnt/frigate-media`), monté dans le LXC."
  - q: "Qu’est-ce que tu retiens du passage à Docker ?"
    a: "Ce que je retiens : la simplicité pour mettre à jour Frigate. Le 2 décembre 2026, une commande a suffi : 273 s de téléchargement, 11,9 s de redémarrage, puis le rechargement de l’intégration Frigate dans Home Assistant (trois points, puis Recharger)."
cas_usage:
  - titre: "Remplacer une installation community-scripts impossible à mettre à jour"
    texte: "Le script community-scripts crée une installation native, sans Docker, qu’il ne sait pas mettre à jour sur place. Avec Docker dans un LXC Proxmox, on migre l’ancienne configuration (étape 4) et les enregistrements restent sur un dossier de l’hôte, même si l’on détruit le LXC (étape 8)."
  - titre: "Mettre Frigate à jour avec une seule commande"
    texte: "Un numéro de version à changer dans `docker-compose.yml`, puis `docker compose pull && docker compose up -d` : la configuration et les enregistrements sont conservés (étape 9)."
  - titre: "Brancher Frigate à un Home Assistant installé sur une autre machine"
    texte: "Home Assistant se connecte à Frigate avec l’app Frigate Proxy et l’intégration Frigate, par le port 5000 du réseau local, qui ne doit jamais être redirigé sur la box (étape 7 et section sécurité)."
---

<p class="ha-kicker">Guide · Proxmox · Docker · Frigate · Coral USB</p>

# Frigate sous Docker dans un LXC Proxmox avec un Coral USB : le guide complet (et pourquoi j’ai quitté l’installation community-scripts)

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/couverture-frigate-docker-lxc-proxmox-640.webp 640w, images/affichage/couverture-frigate-docker-lxc-proxmox-1200.webp 1200w" sizes="(max-width: 42em) 100vw, 1200px">
  <img src="images/affichage/couverture-frigate-docker-lxc-proxmox-1200.jpg" srcset="images/affichage/couverture-frigate-docker-lxc-proxmox-640.jpg 640w, images/affichage/couverture-frigate-docker-lxc-proxmox-1200.jpg 1200w" sizes="(max-width: 42em) 100vw, 1200px" alt="Couverture : Frigate en Docker dans un LXC Proxmox avec Coral USB, le guide complet" width="1200" height="630" loading="eager" decoding="async" fetchpriority="high">
</picture>
  <figcaption>Frigate dans Docker, dans un LXC, sur Proxmox VE 9, avec un Coral USB. <span class="credit">Visuel : XAV59213</span></figcaption>
</figure>

Mon Frigate tournait dans un conteneur LXC créé par le **script community-scripts**. Ça marche très bien… jusqu’au jour où il faut le mettre à jour. Le 2 décembre 2026, j’en ai eu assez : j’ai tout refait avec **Docker, dans un LXC Proxmox**, en gardant mon **Coral USB**, ma configuration et mes enregistrements.

Dans ce guide, je te montre pourquoi j’ai changé, puis **toutes les étapes que j’ai suivies, avec les commandes exactes à copier-coller**. À la fin, mettre Frigate à jour tient en **un numéro de version à changer et une commande**.

<div class="ha-callout info">
<p><strong>Ce que j’ai utilisé, tel quel :</strong> Proxmox VE 9, un LXC Debian 12 privilégié, Docker, Frigate <strong>0.18.3</strong>, un Coral USB, et Home Assistant sur <strong>une autre machine</strong>. Les valeurs (identifiant 108, ancien conteneur 105, adresse IP <code>192.168.1.47</code>) sont des <strong>exemples à remplacer</strong> par les tiens. J’ai d’abord installé la 0.18.2, puis je suis passé en 0.18.3 le 2 décembre 2026, avec la commande de l’<a href="#etape-9">étape 9</a>.</p>
<p><strong>Bon à savoir :</strong> la documentation de Frigate précise que Frigate <a href="https://docs.frigate.video/frigate/installation">ne supporte pas officiellement</a> son exécution dans un LXC, que l’installation peut être complexe, et que passer un périphérique à travers LXC puis Docker peut être difficile. C’est pour ça que ce guide détaille chaque étape.</p>
</div>

<div class="ha-note">
<p>🔒 <strong>Sécurité : installe la 0.18.3.</strong> Les commandes de ce guide utilisent l’image <code>ghcr.io/blakeblackshear/frigate:0.18.3</code>. La <strong>0.18.3</strong>, sortie le <strong>19 novembre 2026</strong>, corrige <a href="https://github.com/blakeblackshear/frigate/security/advisories/GHSA-7822-v38f-8p44">GHSA-7822-v38f-8p44</a>, une faille critique qui touche les versions <strong>0.18.0 à 0.18.2</strong>. Le nginx intégré permettait une exécution de code à distance <strong>sans authentification</strong> (l’avis cite le port 5000). Voir aussi la partie <a href="#securite">Sécurité</a>.</p>
</div>

## Sommaire

- [Pourquoi j’ai quitté l’installation community-scripts](#pourquoi)
- [L’architecture, en un schéma](#architecture)
- [Sécurité : le port 5000, à lire avant de commencer](#securite)
- [Ce qu’il te faut](#ce-quil-te-faut)
- [Étape 0 : préparer l’hôte Proxmox](#etape-0)
- [Étape 1 : créer le LXC](#etape-1)
- [Étape 2 : passer le Coral au LXC et démarrer](#etape-2)
- [Étape 3 : installer Docker](#etape-3)
- [Étape 4 : migrer l’ancienne configuration (facultatif)](#etape-4)
- [Étape 5 : le docker-compose.yml et le premier démarrage](#etape-5)
- [Étape 6 : ouvrir l’interface de Frigate](#etape-6)
- [Étape 7 : brancher Home Assistant](#etape-7)
- [Étape 8 : finaliser, et supprimer l’ancien Frigate](#etape-8)
- [Étape 9 : mettre à jour Frigate plus tard](#etape-9)
- [Les pièges que j’ai rencontrés (dépannage)](#pieges)
- [Cas d’usage](#cas-usage)
- [Questions fréquentes](#faq)
- [Sources](#sources)

<h2 id="pourquoi">Pourquoi j’ai quitté l’installation community-scripts</h2>

Mon ancien Frigate vivait dans un LXC créé par le script **community-scripts**. C’est une **installation native, sans Docker** : les services `frigate`, `nginx` et `go2rtc`, installés dans `/opt/frigate`. Chez moi, il était resté bloqué en **0.18.0**. Voici ce qui m’a fait changer :

- **Le script ne sait pas mettre à jour sur place.** Ce n’est pas une impression : son propre message de mise à jour dit, en anglais, de créer un nouveau conteneur et de transférer sa configuration (« To update Frigate, create a new container and transfer your configuration »). Voir [le script `ct/frigate.sh`](https://github.com/community-scripts/ProxmoxVE/blob/main/ct/frigate.sh).
- **L’installation était cassée au moment où j’en avais besoin.** Début novembre, le script plantait à la création : un fichier téléchargé pendant la construction de Frigate renvoyait une erreur 404. Le [ticket n° 18515](https://github.com/community-scripts/ProxmoxVE/issues/18515) raconte le problème, et le script a été **désactivé le 8 novembre**. Le ticket a été fermé le 19 novembre avec une montée en version vers la 0.18.3, et le script a continué d’évoluer depuis : regarde son état avant de t’en servir. Le fond du problème, lui, ne change pas : pas de mise à jour sur place.
- **Les failles critiques de la 0.18.2.** [Frigate 0.18.2](https://github.com/blakeblackshear/frigate/releases/tag/v0.18.2), sortie le 16 octobre 2026, corrige deux failles d’exécution de code à distance (en root dans le conteneur) : [GHSA-93xj-hg88-ffg7](https://github.com/blakeblackshear/frigate/security/advisories/GHSA-93xj-hg88-ffg7), exploitable **même par un compte en simple consultation**, et [GHSA-qjjw-3v66-279f](https://github.com/blakeblackshear/frigate/security/advisories/GHSA-qjjw-3v66-279f), pour un compte administrateur. Avec mon installation native, les appliquer n’avait rien de simple.
- **Pas de snapshot du LXC.** Impossible d’en faire un chez moi, à cause du point de montage vers le dossier des enregistrements sur l’hôte.

Avec Docker, la mise à jour devient : **changer le numéro de version dans un fichier, puis une commande**. La configuration et les enregistrements restent où ils sont. C’est exactement ce que j’ai fait le 2 décembre 2026 : j’ai d’abord installé la 0.18.2, puis je suis passé en 0.18.3 le jour même, comme à l’[étape 9](#etape-9).

<figure class="ha-figure">
  <a href="images/comparatif-natif-docker-frigate.png"><picture>
  <source type="image/webp" srcset="images/affichage/comparatif-natif-docker-frigate-640.webp 640w, images/affichage/comparatif-natif-docker-frigate-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
  <img src="images/affichage/comparatif-natif-docker-frigate-1200.jpg" srcset="images/affichage/comparatif-natif-docker-frigate-640.jpg 640w, images/affichage/comparatif-natif-docker-frigate-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Tableau comparatif : installation native avec le script community-scripts contre Docker dans un LXC, sur la mise à jour, la version, la configuration et l’installation" width="1200" height="760" loading="lazy" decoding="async">
</picture></a>
  <figcaption>Installation native ou Docker : ce qui change surtout à la mise à jour. <span class="credit">Schéma : XAV59213</span> Touche l’image pour l’agrandir.</figcaption>
</figure>

<h2 id="architecture">L’architecture, en un schéma</h2>

Voici comment tout s’emboîte. De l’extérieur vers l’intérieur : l’**hôte Proxmox VE 9**, un **LXC Debian 12 privilégié** nommé `frigate-docker`, **Docker**, puis le **conteneur Frigate 0.18.3**.

<figure class="ha-figure">
  <a href="images/schema-architecture-frigate-docker-lxc.png"><picture>
  <source type="image/webp" srcset="images/affichage/schema-architecture-frigate-docker-lxc-640.webp 640w, images/affichage/schema-architecture-frigate-docker-lxc-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
  <img src="images/affichage/schema-architecture-frigate-docker-lxc-1200.jpg" srcset="images/affichage/schema-architecture-frigate-docker-lxc-640.jpg 640w, images/affichage/schema-architecture-frigate-docker-lxc-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Schéma d’architecture : l’hôte Proxmox VE 9 contient le LXC privilégié frigate-docker, qui contient Docker et le conteneur Frigate 0.18.3 ; le dossier /mnt/frigate-media est monté en /media/frigate ; le Coral passe par /dev/bus/usb ; Home Assistant, sur une autre machine, se connecte au port 5000 par le réseau local ; le port 5000 n’est jamais redirigé sur la box" width="1200" height="860" loading="lazy" decoding="async">
</picture></a>
  <figcaption>L’architecture du guide. Home Assistant tourne sur une autre machine et parle à Frigate par le réseau local. <span class="credit">Schéma : XAV59213</span> Touche l’image pour l’agrandir.</figcaption>
</figure>

| Élément | Où il se trouve | Rôle |
| --- | --- | --- |
| Enregistrements | `/mnt/frigate-media` sur l’hôte, monté en `/media/frigate` dans le LXC | Les vidéos restent sur l’hôte, même si on détruit le LXC |
| Configuration | `/opt/frigate/config` dans le LXC, vue en `/config` dans le conteneur | Le `config.yml` de Frigate |
| Coral USB | `/dev/bus/usb`, passé de l’hôte au LXC, puis à Docker | Détection d’objets |
| Home Assistant | Une autre machine | Se connecte avec l’app **Frigate Proxy** et l’intégration **Frigate** |

<h2 id="securite">Sécurité : le port 5000, à lire avant de commencer</h2>

Frigate expose plusieurs ports. Deux comptent pour la sécurité :

| Port | Ce que c’est | Que faire |
| --- | --- | --- |
| **8971** | Interface et API **avec identifiant** | C’est celui à utiliser au quotidien, dans ton navigateur. |
| **5000** | API **sans aucune authentification** | **Réseau local uniquement. Jamais de redirection sur la box.** |

<div class="ha-note">
<p>⚠️ <strong>Le port 5000 n’a pas d’authentification.</strong> La documentation de Frigate le décrit comme un accès interne non authentifié, à limiter, et précise que sur ce port toutes les requêtes sont traitées comme anonymes, <strong>avec des droits d’administrateur</strong>. Concrètement : <strong>ne le redirige jamais sur ta box internet</strong>, ne le mets pas derrière un accès public, et ne l’ouvre que sur ton réseau local. Je ne l’utilise que parce que l’app Frigate Proxy de Home Assistant s’y connecte, par le réseau local.</p>
</div>

Quelques réflexes de bon sens :

- **Au quotidien, utilise le port 8971**, celui avec identifiant. Il demande une connexion et un certificat à accepter la première fois.
- **Au premier démarrage, Frigate génère un compte administrateur et son mot de passe, et les affiche dans les journaux.** La documentation recommande d’en choisir un nouveau après la première connexion (Réglages → Utilisateurs). Et **ne publie jamais tes journaux sans avoir masqué ce mot de passe**, ni aucun identifiant de caméra.
- **Reste à jour.** Les failles ci-dessous sont graves, et c’est exactement ce que Docker simplifie :
  - [GHSA-93xj-hg88-ffg7](https://github.com/blakeblackshear/frigate/security/advisories/GHSA-93xj-hg88-ffg7) (critique, corrigée en 0.18.2) : un compte « consultation » pouvait exécuter du code en root.
  - [GHSA-qjjw-3v66-279f](https://github.com/blakeblackshear/frigate/security/advisories/GHSA-qjjw-3v66-279f) (critique, corrigée en 0.18.2) : même chose depuis un compte administrateur.
  - [GHSA-7822-v38f-8p44](https://github.com/blakeblackshear/frigate/security/advisories/GHSA-7822-v38f-8p44) (critique, corrigée en **0.18.3**) : le nginx intégré aux versions 0.18.0 à 0.18.2 permettait une exécution de code à distance **sans authentification**. L’avis précise que le port 5000 est concerné, ce qui est une raison de plus de le garder sur le réseau local.
  - Une troisième correction de sécurité, de gravité moyenne, figure aussi dans les notes de la 0.18.2 ([GHSA-3cxh-fj2f-h497](https://github.com/blakeblackshear/frigate/security/advisories/GHSA-3cxh-fj2f-h497)).

<h2 id="ce-quil-te-faut">Ce qu’il te faut</h2>

- Un hôte **Proxmox VE 9** et un accès à son **shell** (console web de Proxmox, ou SSH).
- Un **Coral USB**, branché sur un port USB de l’hôte.
- Un **dossier pour les enregistrements** sur l’hôte (dans mon cas `/mnt/frigate-media`).
- Un **Home Assistant** (ici sur une autre machine), avec l’intégration Frigate et l’app Frigate Proxy.
- Tes caméras, bien sûr, et un peu de temps : le téléchargement de l’image Frigate prend environ 5 minutes chez moi.
- Si tu migres : ton **ancien Frigate**, qu’il faudra éteindre (ici le LXC numéro 105).

<div class="ha-note">
<p>💡 <strong>Conseil :</strong> ton LXC prend son adresse en DHCP (<code>ip=dhcp</code>). Pense à lui <strong>réserver une adresse sur ta box</strong> (ou à fixer l’IP), sinon Home Assistant perdra Frigate le jour où l’adresse change.</p>
</div>

<h2 id="etape-0">Étape 0 : préparer l’hôte Proxmox</h2>

Toutes les commandes de ce guide se tapent dans le **shell de l’hôte Proxmox**, sauf indication contraire.

**a) Mettre à jour la liste des modèles et récupérer Debian 12 :**

```bash
pveam update
```

Cherche ensuite le modèle `debian-12-standard` :

```bash
pveam available --section system | grep debian-12-standard
```

Puis télécharge-le (commandes standard de Proxmox : le nom exact vient de la ligne précédente) :

```bash
pveam download local debian-12-standard_12.12-1_amd64.tar.zst
```

**b) Vérifier que l’hôte voit le Coral :**

```bash
lsusb
```

Le Coral apparaît sous **deux identités**. C’est important pour la suite :

- `1a6e:089a` : **Global Unichip Corp.**, avant son initialisation ;
- `18d1:9302` : **Google Inc.**, une fois initialisé par Frigate.

C’est pour ça qu’on passe **tout `/dev/bus/usb`** au conteneur, et pas un seul périphérique : l’identité du Coral change.

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/capture-console-maj-lsusb-coral-640.webp 640w, images/affichage/capture-console-maj-lsusb-coral-1002.webp 1002w" sizes="(max-width: 42em) 92vw, 800px">
  <img src="images/affichage/capture-console-maj-lsusb-coral-1002.jpg" srcset="images/affichage/capture-console-maj-lsusb-coral-640.jpg 640w, images/affichage/capture-console-maj-lsusb-coral-1002.jpg 1002w" sizes="(max-width: 42em) 92vw, 800px" alt="Console Proxmox : mise à jour de Frigate en 0.18.3 puis lsusb sur l’hôte, avec le Coral initialisé (18d1:9302 Google Inc.)" width="1002" height="527" loading="eager" decoding="async" fetchpriority="high">
</picture>
  <figcaption>Sur l’hôte, après la mise à jour en 0.18.3, <code>lsusb</code> voit le Coral initialisé : <code>Bus 001 Device 003: ID 18d1:9302 Google Inc.</code> Le haut de cette capture est la mise à jour elle-même, détaillée à l’<a href="#etape-9">étape 9</a>. <span class="credit">Capture : XAV59213</span></figcaption>
</figure>


**c) Avoir le dossier des enregistrements :**

```bash
mkdir -p /mnt/frigate-media
```

(Si tu en as déjà un, par exemple celui de ton ancien Frigate, garde-le : on le branchera tel quel.)

<h2 id="etape-1">Étape 1 : créer le LXC</h2>

Voici la commande que j’ai utilisée, **en une seule ligne**. L’identifiant **108** est mon choix : prends-en un libre chez toi.

```bash
pct create 108 local:vztmpl/debian-12-standard_12.12-1_amd64.tar.zst --hostname frigate-docker --ostype debian --cores 12 --memory 16384 --swap 1024 --rootfs local-lvm:32 --unprivileged 0 --features nesting=1,keyctl=1,fuse=1 --net0 name=eth0,bridge=vmbr0,ip=dhcp,type=veth --mp0 /mnt/frigate-media,mp=/media/frigate,backup=0 --onboot 0 --timezone Europe/Paris --start 0
```

Ce que fait chaque option :

| Option | Ce qu’elle fait |
| --- | --- |
| `108` | L’identifiant du conteneur (à adapter) |
| `local:vztmpl/debian-12-standard_12.12-1_amd64.tar.zst` | Le modèle Debian 12 téléchargé à l’étape 0 (vérifie le nom exact chez toi avec `pveam list local`) |
| `--hostname frigate-docker` | Le nom du LXC |
| `--cores 12 --memory 16384 --swap 1024` | Mes ressources (12 cœurs, 16 Go de RAM, 1 Go de swap). **À adapter** à ta machine et à ton nombre de caméras |
| `--rootfs local-lvm:32` | Le disque du LXC : 32 Go sur `local-lvm` |
| `--unprivileged 0` | Un LXC **privilégié** : le Coral USB passe mal dans un LXC non privilégié |
| `--features nesting=1,keyctl=1,fuse=1` | Les fonctions qui permettent à Docker de tourner dans le LXC |
| `--net0 name=eth0,bridge=vmbr0,ip=dhcp,type=veth` | Réseau sur le pont `vmbr0`, adresse en DHCP |
| `--mp0 /mnt/frigate-media,mp=/media/frigate,backup=0` | Le dossier des enregistrements de l’hôte, vu en `/media/frigate`, et exclu des sauvegardes du LXC |
| `--onboot 0` | Ne démarre pas tout seul pour l’instant (on le passera à 1 à l’étape 8) |
| `--timezone Europe/Paris` | Le fuseau horaire (à adapter) |
| `--start 0` | Ne démarre pas tout de suite : il faut d’abord passer le Coral |

<div class="ha-note">
<p>La documentation de Frigate le confirme : pour un LXC, il faut en général <code>fuse=1,nesting=1</code>, et beaucoup de gens utilisent un LXC <strong>privilégié</strong> pour que les périphériques passent bien jusqu’à Docker. Voir la <a href="https://docs.frigate.video/frigate/installation">page d’installation</a> (partie Proxmox).</p>
</div>

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/capture-proxmox-lxc108-ressources-640.webp 640w, images/affichage/capture-proxmox-lxc108-ressources-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
  <img src="images/affichage/capture-proxmox-lxc108-ressources-1200.jpg" srcset="images/affichage/capture-proxmox-lxc108-ressources-640.jpg 640w, images/affichage/capture-proxmox-lxc108-ressources-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Proxmox : le conteneur 108 frigate-docker, onglet Resources, avec 16 Go de mémoire, 12 cœurs, un disque de 32 Go et le point de montage /mnt/frigate-media vers /media/frigate" width="1200" height="387" loading="lazy" decoding="async">
</picture>
  <figcaption>Le LXC 108 <code>frigate-docker</code> dans Proxmox VE 9, onglet Resources : 16 Go de mémoire, 1 Go de swap, 12 cœurs, disque racine de 32 Go (<code>local-lvm</code>), et le point de montage <code>/mnt/frigate-media</code> vu en <code>/media/frigate</code> (<code>backup=0</code>). <span class="credit">Capture : XAV59213</span></figcaption>
</figure>


<h2 id="etape-2">Étape 2 : passer le Coral au LXC et démarrer</h2>

On ajoute deux lignes au fichier de configuration du conteneur : l’une autorise les périphériques USB (le numéro 189), l’autre y monte le dossier `/dev/bus/usb` de l’hôte. Puis on démarre le LXC et on vérifie que tout répond.

```bash
cat >> /etc/pve/lxc/108.conf << 'EOF'
lxc.cgroup2.devices.allow: c 189:* rwm
lxc.mount.entry: /dev/bus/usb dev/bus/usb none bind,optional,create=dir
EOF
```

Puis on démarre le LXC et on vérifie que tout répond :

```bash
pct start 108 && sleep 15 && pct exec 108 -- ip -4 -o addr show eth0 && pct exec 108 -- ls /media/frigate
```

Ce que tu dois voir : **l’adresse IP du LXC** (c’est celle qu’il faudra mettre dans Home Assistant à l’étape 7) puis le **contenu de ton dossier d’enregistrements** (vide si c’est une installation neuve).

<div class="ha-callout">
<p>⚠️ <strong>Colle les blocs un par un.</strong> Dans la console web de Proxmox, un long bloc multi-lignes peut être coupé en route et laisser le shell bloqué dans le <code>heredoc</code> (le <code><< 'EOF'</code>). Si ça t’arrive, fais <strong>Ctrl+C</strong>, puis recolle <strong>bloc par bloc</strong> (voir les <a href="#pieges">pièges</a>).</p>
</div>

<h2 id="etape-3">Étape 3 : installer Docker</h2>

Dans le LXC, on installe `curl` et `usbutils`, puis Docker avec le script officiel, et on vérifie les versions et la présence du Coral :

```bash
pct exec 108 -- bash -c "apt-get update && apt-get install -y curl usbutils && curl -fsSL https://get.docker.com | sh && docker --version && docker compose version && lsusb"
```

À la fin, **le Coral doit apparaître dans la liste de `lsusb`**. Les avertissements « locale » pendant l’installation sont **sans gravité**.

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/capture-console-docker-versions-lsusb-640.webp 640w, images/affichage/capture-console-docker-versions-lsusb-1002.webp 1002w" sizes="(max-width: 42em) 92vw, 800px">
  <img src="images/affichage/capture-console-docker-versions-lsusb-1002.jpg" srcset="images/affichage/capture-console-docker-versions-lsusb-640.jpg 640w, images/affichage/capture-console-docker-versions-lsusb-1002.jpg 1002w" sizes="(max-width: 42em) 92vw, 800px" alt="Console Proxmox : dans le LXC 108, Docker 29.10.1, Docker Compose v5.8.1, et lsusb avec le Coral initialisé (18d1:9302 Google Inc.)" width="1002" height="308" loading="lazy" decoding="async">
</picture>
  <figcaption>Dans le LXC 108 : Docker 29.10.1 (build c48360f), Docker Compose v5.8.1, et <code>lsusb</code> qui voit le Coral initialisé (<code>18d1:9302</code> Google Inc.). <span class="credit">Capture : XAV59213</span></figcaption>
</figure>


<h2 id="etape-4">Étape 4 : migrer l’ancienne configuration (facultatif)</h2>

Si tu pars d’une **installation neuve**, passe directement à la fin de cette étape. Si tu migres un ancien Frigate (chez moi, le LXC 105), copie sa configuration dans le nouveau conteneur.

<div class="ha-note">
<p>⚠️ <strong>Éteins d’abord l’ancien Frigate.</strong> Si tu copies sa configuration alors qu’il tourne, <code>tar</code> échoue avec l’erreur « <code>frigate.db: file changed as we read it</code> » : la base de données change pendant la copie. Éteins le conteneur avant (dans Proxmox, ou avec <code>pct shutdown 105</code>).</p>
</div>

Avec l’ancien LXC (ici 105) **éteint** :

```bash
pct mount 105 && tar czf /root/frigate-config-105.tgz -C /var/lib/lxc/105/rootfs/config . && pct unmount 105 && pct exec 108 -- mkdir -p /opt/frigate/config && cat /root/frigate-config-105.tgz | pct exec 108 -- tar xzf - -C /opt/frigate/config
```

La commande monte le disque de l’ancien conteneur, en archive le dossier `config`, le démonte, crée `/opt/frigate/config` dans le nouveau LXC, puis y décompresse l’archive.

**Installation neuve ?** Crée d’abord le dossier :

```bash
pct exec 108 -- mkdir -p /opt/frigate/config
```

Puis le fichier `/opt/frigate/config/config.yml`. Voici un **exemple de base**, d’après la [documentation officielle de Frigate 0.18](https://docs.frigate.video/guides/getting_started) : MQTT désactivé, détecteur Coral USB, une caméra d’exemple avec la détection et l’enregistrement sur le même flux. **Ce n’est pas ma configuration** : remplace le nom de la caméra et l’URL RTSP (`utilisateur`, `motdepasse`, `IP_CAMERA` et le chemin `/stream`) par les tiens.

```yaml
mqtt:
  enabled: False

detectors:
  coral:
    type: edgetpu
    device: usb

cameras:
  camera_exemple:
    ffmpeg:
      inputs:
        - path: rtsp://utilisateur:motdepasse@IP_CAMERA:554/stream
          roles:
            - detect
            - record
    detect:
      enabled: True
    record:
      enabled: True
```

Si tu as un second flux, plus détaillé, pour l’enregistrement, la documentation montre comment lui donner uniquement le rôle `record`. MQTT est désactivé ici pour démarrer simplement : un courtier devient nécessaire plus tard si tu branches l’intégration Home Assistant (c’est indiqué dans la [documentation d’installation](https://docs.frigate.video/frigate/installation)).

<h2 id="etape-5">Étape 5 : le docker-compose.yml et le premier démarrage</h2>

Crée le fichier `/opt/frigate/docker-compose.yml` dans le LXC. Crée-le avec l’éditeur de ton choix, par exemple depuis la console du LXC dans Proxmox. Voici son contenu :

```yaml
services:
  frigate:
    container_name: frigate
    image: ghcr.io/blakeblackshear/frigate:0.18.3
    restart: unless-stopped
    privileged: true
    shm_size: 512mb
    devices:
      - /dev/bus/usb:/dev/bus/usb
    volumes:
      - /etc/localtime:/etc/localtime:ro
      - ./config:/config
      - /media/frigate:/media/frigate
      - type: tmpfs
        target: /tmp/cache
        tmpfs:
          size: 1000000000
    ports:
      - "8971:8971"
      - "5000:5000"
      - "8554:8554"
      - "8555:8555/tcp"
      - "8555:8555/udp"
```

À retenir dans ce fichier :

- `image: …:0.18.3` : **c’est ici que tu choisis la version**. C’est aussi ici que je l’ai changée pour passer de la 0.18.2 à la 0.18.3 (voir l’[étape 9](#etape-9)).
- `devices: /dev/bus/usb` : c’est le passage du **Coral**.
- `./config:/config` : la configuration vit dans `/opt/frigate/config`. `/media/frigate` : les enregistrements, sur l’hôte.
- `ports` : `8971` (interface avec identifiant), `5000` (**API sans authentification : réseau local seulement**), `8554` (RTSP), `8555` (WebRTC).

Puis on lance, depuis la console du LXC :

```bash
cd /opt/frigate && docker compose up -d
```

**Le téléchargement de l’image prend environ 5 minutes** : c’est normal que la commande semble longue.

Pour voir les derniers journaux :

```bash
docker logs --tail 40 frigate
```

Dans les journaux, tu peux voir des messages `pthread_setaffinity_np failed` venant d’onnxruntime : ils sont **sans gravité**.

<div class="ha-note">
<p>🔒 <strong>Ne publie pas tes journaux tels quels.</strong> Au premier démarrage, Frigate y affiche le <strong>mot de passe</strong> du compte administrateur qu’il crée. Masque-le (et les identifiants de caméra) avant toute capture ou copie.</p>
</div>

Pour vérifier que le Coral est bien détecté, cette commande filtrée (à lancer depuis le **shell de l’hôte**) est plus lisible :

```bash
pct exec 108 -- bash -c "docker logs frigate 2>&1 | grep -iE 'starting|edgetpu|coral|detector|version' | tail -20"
```

Tu dois y voir notamment `Starting Frigate (0.18.3-a19e23a)`, `Attempting to load TPU as usb`, puis `TPU found`. Dans les premières secondes, des erreurs **502** et **connection refused** vers `127.0.0.1:5001` peuvent apparaître : c’est **normal au démarrage** (voir les [pièges](#pieges)).

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/capture-console-logs-frigate-tpu-640.webp 640w, images/affichage/capture-console-logs-frigate-tpu-1002.webp 1002w" sizes="(max-width: 42em) 92vw, 800px">
  <img src="images/affichage/capture-console-logs-frigate-tpu-1002.jpg" srcset="images/affichage/capture-console-logs-frigate-tpu-640.jpg 640w, images/affichage/capture-console-logs-frigate-tpu-1002.jpg 1002w" sizes="(max-width: 42em) 92vw, 800px" alt="Console Proxmox : journaux filtrés de Frigate 0.18.3, avec Starting Frigate, Attempting to load TPU as usb, puis TPU found" width="1002" height="731" loading="lazy" decoding="async">
</picture>
  <figcaption>Les journaux filtrés de Frigate, le 2 décembre 2026 : go2rtc 1.9.14, <code>Starting Frigate (0.18.3-a19e23a)</code>, <code>Attempting to load TPU as usb</code>, puis <code>TPU found</code>. Les erreurs 502 et « connection refused » vers <code>127.0.0.1:5001</code> au tout début du démarrage sont normales. <span class="credit">Capture : XAV59213</span></figcaption>
</figure>


<h2 id="etape-6">Étape 6 : ouvrir l’interface de Frigate</h2>

Dans ton navigateur, ouvre :

```text
https://IP:8971
```

en remplaçant `IP` par l’adresse du LXC (`192.168.1.47` dans l’exemple, **à remplacer par la tienne**). C’est l’interface **avec identifiant**. **Accepte le certificat** quand le navigateur te le demande.

- Le **port 8971** est celui à utiliser pour l’interface, au quotidien.
- Le **port 5000** est l’API **sans authentification** : à n’ouvrir que sur le réseau local, **jamais redirigé sur la box internet** (voir la partie [Sécurité](#securite)).

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/capture-frigate-systeme-coral-640.webp 640w, images/affichage/capture-frigate-systeme-coral-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
  <img src="images/affichage/capture-frigate-systeme-coral-1200.jpg" srcset="images/affichage/capture-frigate-systeme-coral-640.jpg 640w, images/affichage/capture-frigate-systeme-coral-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Page Système de Frigate 0.18.3 : le détecteur Coral affiche une inférence de 39,29 ms et une utilisation CPU de 9,8 %" width="1200" height="662" loading="lazy" decoding="async">
</picture>
  <figcaption>Page Système de Frigate 0.18.3-a19e23a, le 2 décembre 2026 vers 18 h 38, juste après la mise à jour. Le détecteur Coral (<code>coral</code>) affiche une inférence de 39,29 ms et une utilisation CPU de 9,8 %. <span class="credit">Capture : XAV59213</span></figcaption>
</figure>


<h2 id="etape-7">Étape 7 : brancher Home Assistant</h2>

Home Assistant tourne sur une **autre machine**. Il se connecte à Frigate avec l’app **Frigate Proxy** et l’intégration **Frigate**.

Chez moi, l’app **Frigate Proxy** (version **1.6**) est en cours d’exécution, avec Ingress. Dans Contrôles, « Lancer au démarrage », « Chien de garde », « Mise à jour automatique » et « Afficher dans la barre latérale » sont activés.

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/capture-ha-frigate-proxy-info-640.webp 640w, images/affichage/capture-ha-frigate-proxy-info-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
  <img src="images/affichage/capture-ha-frigate-proxy-info-1200.jpg" srcset="images/affichage/capture-ha-frigate-proxy-info-640.jpg 640w, images/affichage/capture-ha-frigate-proxy-info-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Onglet Info de l’app Frigate Proxy dans Home Assistant : version 1.6, en cours d’exécution, Ingress, et les contrôles Lancer au démarrage, Chien de garde, Mise à jour automatique et Afficher dans la barre latérale activés" width="1200" height="627" loading="lazy" decoding="async">
</picture>
  <figcaption>L’app Frigate Proxy, onglet Info : version 1.6, statut « En cours d’exécution », Ingress, et les quatre contrôles activés. <span class="credit">Capture : XAV59213</span></figcaption>
</figure>

Pour la configuration, dans l’onglet **Configuration** :

1. Dans le champ **server**, mets **`http://IP:5000`** (chez moi `http://192.168.1.47:5000`, à remplacer par l’adresse de ton LXC). C’est bien le **port 5000** de Frigate, sur le **réseau local**. C’est **le seul champ à changer**.
2. Garde **`proxy_pass_host`** et **`proxy_pass_real_ip`** activés, comme chez moi.
3. Dans la section **Réseau**, tu verras le port **5002** (affiché « 5002 vers 5000/tcp »). **Ne le change pas** : le 5002 est **le port de l’app elle-même**, pas celui de Frigate.

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/capture-ha-frigate-proxy-config-640.webp 640w, images/affichage/capture-ha-frigate-proxy-config-724.webp 724w" sizes="(max-width: 42em) 92vw, 800px">
  <img src="images/affichage/capture-ha-frigate-proxy-config-724.jpg" srcset="images/affichage/capture-ha-frigate-proxy-config-640.jpg 640w, images/affichage/capture-ha-frigate-proxy-config-724.jpg 724w" sizes="(max-width: 42em) 92vw, 800px" alt="Onglet Configuration de Frigate Proxy : server vaut http://192.168.1.47:5000, proxy_pass_host et proxy_pass_real_ip sont activés, et le port 5002 pointe vers 5000/tcp" width="724" height="740" loading="lazy" decoding="async">
</picture>
  <figcaption>Onglet Configuration : le seul champ à modifier est <strong>server</strong> (ici l’exemple du guide, <code>http://192.168.1.47:5000</code>). <code>proxy_pass_host</code> et <code>proxy_pass_real_ip</code> restent activés. Le port <strong>5002</strong>, celui de l’app, ne bouge pas (5002 → 5000/tcp). <span class="credit">Capture : XAV59213</span></figcaption>
</figure>

<div class="ha-callout">
<p>⚠️ Si l’app affiche <strong><code>ERR_CONNECTION_REFUSED</code></strong>, c’est que le port 5000 est lié à <code>127.0.0.1</code> (donc inaccessible depuis l’autre machine). Vérifie les <code>ports</code> du <code>docker-compose.yml</code> : la ligne doit bien être <code>"5000:5000"</code>.</p>
</div>

Dans l’**intégration Frigate**, renseigne aussi **la nouvelle adresse IP** à la place de l’ancienne (la même que dans **server**, par exemple `192.168.1.47:5000`).

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/capture-ha-integration-frigate-0183-640.webp 640w, images/affichage/capture-ha-integration-frigate-0183-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
  <img src="images/affichage/capture-ha-integration-frigate-0183-1200.jpg" srcset="images/affichage/capture-ha-integration-frigate-0183-640.jpg 640w, images/affichage/capture-ha-integration-frigate-0183-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Intégration Frigate dans Home Assistant, version 5.16.0 : 7 appareils et 277 entités, entrée 192.168.1.47:5000, tous les appareils en 5.16.0/0.18.3-a19e23a" width="1200" height="736" loading="lazy" decoding="async">
</picture>
  <figcaption>L’intégration Frigate (personnalisée, 5.16.0) après rechargement : 7 appareils, 277 entités, entrée <code>192.168.1.47:5000</code>, tous les appareils en 5.16.0/0.18.3-a19e23a. <span class="credit">Capture : XAV59213</span></figcaption>
</figure>

<div class="ha-note">
<p>Après une mise à jour de Frigate, les appareils de l’intégration peuvent encore afficher <strong>l’ancienne version</strong> tant qu’on n’a pas <strong>rechargé l’intégration</strong> (trois points, puis <strong>Recharger</strong>). Chez moi, ils sont passés de <strong>0.18.2</strong> à <strong>0.18.3</strong> après ce rechargement.</p>
</div>

<h2 id="etape-8">Étape 8 : finaliser, et supprimer l’ancien Frigate</h2>

Une fois que tout fonctionne : on fait démarrer le nouveau LXC avec Proxmox, et on empêche l’ancien de démarrer.

```bash
pct set 108 --onboot 1
```

```bash
pct set 105 --onboot 0
```

<div class="ha-note">
<p>⚠️ <strong>Les deux Frigate ne doivent jamais tourner en même temps</strong> : ils se partageraient le même Coral. Si tu migres, garde l’ancien éteint.</p>
</div>

Quand tu es sûr que tout marche, tu peux supprimer l’ancien conteneur (ici 105) :

```bash
pct destroy 105
```

**Tes enregistrements ne sont pas effacés** : ils sont sur `/mnt/frigate-media`, dans l’hôte, pas dans le LXC.

<h2 id="etape-9">Étape 9 : mettre à jour Frigate plus tard</h2>

C’est là que Docker fait gagner du temps. Chez moi, j’ai d’abord installé la **0.18.2**, puis le **2 décembre 2026** je suis passé en **0.18.3** : un `sed` sur le numéro de version (le « tag » de l’image), puis une commande.

D’abord, on change le tag dans `docker-compose.yml` :

```bash
pct exec 108 -- bash -c "cd /opt/frigate && sed -i 's/frigate:0.18.2/frigate:0.18.3/' docker-compose.yml"
```

Puis on télécharge la nouvelle image et on relance le conteneur :

```bash
pct exec 108 -- bash -c "cd /opt/frigate && docker compose pull && docker compose up -d"
```

Chez moi, le 2 décembre 2026, le téléchargement de l’image 0.18.3 a pris **273 s** (environ 4 min 30), et le démarrage du conteneur **11,9 s**. Un `docker inspect` confirme l’image `ghcr.io/blakeblackshear/frigate:0.18.3`. **La configuration et les enregistrements ont été conservés.**

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/capture-console-maj-lsusb-coral-640.webp 640w, images/affichage/capture-console-maj-lsusb-coral-1002.webp 1002w" sizes="(max-width: 42em) 92vw, 800px">
  <img src="images/affichage/capture-console-maj-lsusb-coral-1002.jpg" srcset="images/affichage/capture-console-maj-lsusb-coral-640.jpg 640w, images/affichage/capture-console-maj-lsusb-coral-1002.jpg 1002w" sizes="(max-width: 42em) 92vw, 800px" alt="Console Proxmox : docker compose pull de l’image 0.18.3 en 273,0 s, démarrage du conteneur en 11,9 s, docker inspect qui confirme frigate:0.18.3, puis lsusb avec le Coral 18d1:9302" width="1002" height="527" loading="lazy" decoding="async">
</picture>
  <figcaption>La mise à jour du 2 décembre 2026 : l’image <code>frigate:0.18.3</code> est téléchargée en 273,0 s, le conteneur démarre en 11,9 s, et <code>docker inspect</code> affiche bien <code>ghcr.io/blakeblackshear/frigate:0.18.3</code>. En bas, <code>lsusb</code> sur l’hôte voit toujours le Coral (<code>18d1:9302</code> Google Inc.). <span class="credit">Capture : XAV59213</span></figcaption>
</figure>

Pour une prochaine mise à jour, remplace le numéro de version dans la ligne `image:` (avec un `sed` comme ci-dessus, ou à la main), puis relance la même commande `docker compose pull && docker compose up -d`.

<h2 id="pieges">Les pièges que j’ai rencontrés (dépannage)</h2>

| Symptôme | Cause et solution |
| --- | --- |
| **Le shell reste bloqué** après avoir collé un long bloc dans la console web de Proxmox | Le bloc a été coupé et le shell attend la fin du `heredoc`. **Ctrl+C**, puis colle **bloc par bloc**. |
| **`ERR_CONNECTION_REFUSED`** dans l’app Frigate Proxy de Home Assistant | Le port 5000 est lié à `127.0.0.1`. Il doit être exposé sur le réseau local (`"5000:5000"`). |
| Messages **`pthread_setaffinity_np failed`** d’onnxruntime dans les journaux | **Sans gravité** : tu peux les ignorer. |
| Erreurs **502** ou **connection refused** vers `127.0.0.1:5001` dans les journaux, pendant les premières secondes | **Normal au démarrage** : Frigate n’a pas encore fini de démarrer. Ça disparaît ensuite. Ce n’est pas le même problème que l’`ERR_CONNECTION_REFUSED` de Frigate Proxy ci-dessus. |
| **`frigate.db: file changed as we read it`** pendant la copie de la configuration | L’ancien Frigate tournait encore. **Éteins-le** avant de copier. |
| Les avertissements « locale » pendant l’installation de Docker | **Sans gravité** (étape 3). |

{% include cas-usage.html %}

{% include faq.html %}

## Conclusion

Frigate dans Docker, dans un LXC Proxmox, avec un Coral USB : un peu plus de travail au départ, mais ensuite, **une mise à jour, c’est un numéro de version et une commande**, avec la configuration et les enregistrements qui restent en place. Et avec des failles critiques corrigées coup sur coup en 0.18.2 puis 0.18.3, c’est une vraie tranquillité d’esprit. Garde juste en tête la règle d’or : **le port 5000 reste sur le réseau local, jamais sur la box**.

Des questions ou un retour sur ton installation ? Viens en parler [sur Forum Domotique](https://forumdomotique.com/forums/topic/4116-frigate-sur-proxmox-enfin-une-mise-%C3%A0-jour-en-une-commande/).

<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/4116-frigate-sur-proxmox-enfin-une-mise-%C3%A0-jour-en-une-commande/">Lire et commenter sur Forum Domotique</a></p>

<h2 id="sources">Sources</h2>

- [Frigate : installation](https://docs.frigate.video/frigate/installation) (ports, Docker Compose, partie Proxmox LXC) et [authentification](https://docs.frigate.video/configuration/authentication) (ports 8971 et 5000, mot de passe administrateur)
- [Frigate : détecteurs](https://docs.frigate.video/configuration/object_detectors) (Coral USB)
- [Frigate : premiers pas](https://docs.frigate.video/guides/getting_started) et [caméras](https://docs.frigate.video/configuration/cameras) (exemple de `config.yml` pour une installation neuve)
- [Notes de version de Frigate 0.18.2](https://github.com/blakeblackshear/frigate/releases/tag/v0.18.2) et [0.18.3](https://github.com/blakeblackshear/frigate/releases/tag/v0.18.3)
- Avis de sécurité Frigate : [GHSA-93xj-hg88-ffg7](https://github.com/blakeblackshear/frigate/security/advisories/GHSA-93xj-hg88-ffg7), [GHSA-qjjw-3v66-279f](https://github.com/blakeblackshear/frigate/security/advisories/GHSA-qjjw-3v66-279f), [GHSA-7822-v38f-8p44](https://github.com/blakeblackshear/frigate/security/advisories/GHSA-7822-v38f-8p44)
- community-scripts : [ticket n° 18515](https://github.com/community-scripts/ProxmoxVE/issues/18515) et [script `ct/frigate.sh`](https://github.com/community-scripts/ProxmoxVE/blob/main/ct/frigate.sh)
- [Installer Docker sur Debian](https://docs.docker.com/engine/install/debian/)

**Crédits visuels** : schéma d’architecture, comparatif et couverture : XAV59213. Captures (consoles Proxmox, LXC 108, journaux Frigate, page Système, Frigate Proxy et intégration Frigate) : XAV59213.
