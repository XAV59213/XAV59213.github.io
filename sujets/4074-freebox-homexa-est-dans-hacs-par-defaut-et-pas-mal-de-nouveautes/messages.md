---
title: "**Freebox Homexa est dans HACS par défaut 🎉 (et pas mal de nouveautés)**"
description: "Bonne nouvelle : Freebox Homexa est enfin dans la bibliothèque HACS officielle ! frenck a fait une revue complète du code, il m'a demandé quelques…"
image: /sujets/4074-freebox-homexa-est-dans-hacs-par-defaut-et-pas-mal-de-nouveautes/images/IMG_7808.png
date: 2026-11-02
canonical_url: "https://forumdomotique.com/forums/topic/4074-freebox-homexa-est-dans-hacs-par-d%C3%A9faut-%F0%9F%8E%89-et-pas-mal-de-nouveaut%C3%A9s/"
last_modified_at: 2026-12-21
github_repo: freebox_homexa
depot: freebox_homexa
pdf: /sujets/4074-freebox-homexa-est-dans-hacs-par-defaut-et-pas-mal-de-nouveautes/integration-freebox_homexa.pdf
seo:
  title: "Freebox Homexa dans HACS par défaut – nouveautés | XAV59213"
  og_title_sync: true
faq:
  - q: "Faut-il ajouter un dépôt personnalisé dans HACS ?"
    a: "Non. Freebox Homexa est disponible dans la bibliothèque HACS : il suffit de chercher « Freebox Homexa », de la télécharger, de redémarrer Home Assistant puis d’ajouter l’intégration. Le dépôt personnalisé n’est plus nécessaire, et on peut le retirer sans perdre l’intégration."
  - q: "Quels appareils Free l’intégration prend-elle en charge ?"
    a: "La Freebox Server, la Freebox Home (interrupteurs, caméras, volets, détecteurs de mouvement, contacts, alarme), les répéteurs Wi-Fi Free (F-RP01A) et le Freebox Player (Devialet, Mini 4K, Pop)."
  - q: "Faut-il copier un jeton dans le fichier de configuration ?"
    a: "Non. Tout passe par l’interface : on indique l’hôte et le port HTTPS (443 par défaut), on valide l’appairage sur l’écran de la Freebox, puis on accorde les droits à l’application Home Assistant dans Freebox OS."
  - q: "Pourquoi les entités passent-elles en indisponible ?"
    a: "Quand la Freebox est injoignable, le journal affiche une seule fois « Freebox injoignable » et les entités Homexa deviennent indisponibles. Elles reviennent seules au retour de la Freebox. Pour une automatisation qui utilise `to:`, le README conseille d’ajouter `not_from: [unavailable, unknown]` afin qu’elle ne se relance pas à ce moment."
  - q: "Pourquoi le bouton HDMI ne change-t-il pas l’entrée du téléviseur ?"
    a: "Sur le Player, HDMI désigne la sortie vers le téléviseur (CEC One Touch Play) : elle réveille la TV, mais ne sélectionne pas HDMI 1, 2 ou 3."
  - q: "Que faire si Home Assistant n’est pas sur le même sous-réseau que le Player ?"
    a: "Le nom Freebox-Player.local ne se résout alors pas. Dans les options, le champ « Adresse du Player » permet d’indiquer l’adresse du Player, ou un nom que le DNS résout. Laissé vide, il ne change rien au comportement habituel."
cas_usage:
  - titre: "Piloter l’alarme et les équipements Freebox Home"
    texte: "L’alarme propose trois modes comme l’application Free (Présent, Absent, Désarmé). Les interrupteurs, caméras, volets, détecteurs de mouvement et contacts de la Freebox Home sont détectés automatiquement."
  - titre: "Savoir qui est connecté au Wi-Fi"
    texte: "Le suivi des appareils du réseau (`device_tracker`) s’accompagne du niveau de signal Wi-Fi en dBm, de la bande, du SSID et du point d’accès ou répéteur. Les capteurs de signal peuvent être désactivés dans les options."
  - titre: "Commander le Freebox Player depuis Home Assistant"
    texte: "Volume, lecture et pause passent par l’API du Player, et l’entité `remote` envoie les touches et les sources (TV, HDMI, YouTube, Netflix). `media_player.play_media` peut aussi lire un fichier audio, par exemple une sirène ou une annonce."
---
<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/4074-freebox-homexa-est-dans-hacs-par-d%C3%A9faut-%F0%9F%8E%89-et-pas-mal-de-nouveaut%C3%A9s/">Lire et commenter sur Forum Domotique</a> · <a href="https://github.com/XAV59213/freebox_homexa">Dépôt HACS : Freebox Homexa</a></p>


<section class="carousel photo-carousel" data-carousel data-lightbox aria-roledescription="carrousel" aria-label="Photos de l’article (4)" tabindex="0">
<div class="carousel-track" data-track>
<figure class="photo-slide" data-slide>
  <a href="images/IMG_7808.png" data-full="images/IMG_7808.png" data-alt="Photo 1 — **Freebox Homexa est dans HACS par défaut 🎉 (et pas mal de nouveautés)**" aria-label="Agrandir la photo 1 : Photo 1 — **Freebox Homexa est dans HACS par défaut 🎉 (et pas mal de nouveautés)**">
    <img src="images/IMG_7808.png" alt="Photo 1 — **Freebox Homexa est dans HACS par défaut 🎉 (et pas mal de nouveautés)**" loading="eager">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/freebox-homexa-card.jpg" data-full="images/freebox-homexa-card.jpg" data-alt="Photo 2 — **Freebox Homexa est dans HACS par défaut 🎉 (et pas mal de nouveautés)**" aria-label="Agrandir la photo 2 : Photo 2 — **Freebox Homexa est dans HACS par défaut 🎉 (et pas mal de nouveautés)**">
    <img src="images/freebox-homexa-card.jpg" alt="Photo 2 — **Freebox Homexa est dans HACS par défaut 🎉 (et pas mal de nouveautés)**" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/homexa-tnt-card.jpg" data-full="images/homexa-tnt-card.jpg" data-alt="Photo 3 — **Freebox Homexa est dans HACS par défaut 🎉 (et pas mal de nouveautés)**" aria-label="Agrandir la photo 3 : Photo 3 — **Freebox Homexa est dans HACS par défaut 🎉 (et pas mal de nouveautés)**">
    <img src="images/homexa-tnt-card.jpg" alt="Photo 3 — **Freebox Homexa est dans HACS par défaut 🎉 (et pas mal de nouveautés)**" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/homexa-calls-card.jpg" data-full="images/homexa-calls-card.jpg" data-alt="Photo 4 — **Freebox Homexa est dans HACS par défaut 🎉 (et pas mal de nouveautés)**" aria-label="Agrandir la photo 4 : Photo 4 — **Freebox Homexa est dans HACS par défaut 🎉 (et pas mal de nouveautés)**">
    <img src="images/homexa-calls-card.jpg" alt="Photo 4 — **Freebox Homexa est dans HACS par défaut 🎉 (et pas mal de nouveautés)**" loading="lazy">
  </a>
</figure>
</div>
<button type="button" class="carousel-nav" data-prev aria-label="Photo précédente">‹</button>
<button type="button" class="carousel-nav" data-next aria-label="Photo suivante">›</button>
<div class="carousel-dots" data-dots></div>
<div class="carousel-live" data-live aria-live="polite"></div>
<p class="carousel-hint">Faites défiler les photos, ou ouvrez-les pour les agrandir (si JavaScript est activé).</p>
</section>

# **Freebox Homexa est dans HACS par défaut 🎉 (et pas mal de nouveautés)**

<div class="ha-callout info">
<p><strong>Mise à jour (état au 21 décembre 2026) :</strong> Freebox Homexa est désormais en version <a href="https://github.com/XAV59213/freebox_homexa/releases/tag/28.8.120"><strong>28.8.120</strong></a>. Un <strong>panneau latéral dédié</strong> dans le menu gauche de Home Assistant (<code>freebox-homexa-panel</code>) regroupe désormais toute la Freebox au même endroit, avec un nouvel onglet TV et un onglet « Ma box ». <a href="#mise-a-jour-21-decembre-2026">Voir le détail ci-dessous</a>.</p>
</div>


Bonjour à tous 👋

Quand j’ai présenté le projet en avril 2025, **Freebox Homexa** n’était qu’un projet : rassembler en une seule intégration Home Assistant tous les bouts de code éparpillés pour la Freebox. Un an et demi plus tard, le projet a bien grandi : il est dans la **bibliothèque officielle de HACS** depuis le 2 novembre 2026, et la version actuelle est la [**28.8.93**](https://github.com/XAV59213/freebox_homexa/releases/tag/28.8.93).

👉 **Le plus simple :** cliquez sur ce bouton. Un clic ouvre directement l’intégration dans votre HACS, et le dépôt est ajouté automatiquement :

![Ouvrir dans HACS](images/hacs_repository.svg)
<!-- source : https://my.home-assistant.io/badges/hacs_repository.svg -->

![La carte Freebox Homexa](images/freebox-homexa-card.jpg)
<!-- source : https://raw.githubusercontent.com/XAV59213/freebox_homexa/main/docs/images/freebox-homexa-card.jpg -->

### 🤔 À quoi ça sert, concrètement ?

Si vous êtes chez Free, votre Freebox fait beaucoup plus que donner Internet : elle gère le Wi-Fi, le téléphone, la télé avec le Player, et pour certains l’alarme et les détecteurs du pack **Freebox Home**. Freebox Homexa fait remonter tout ça dans Home Assistant, **en local**, via l’API officielle de Freebox OS :

- 🖥️ **Freebox Server** : état, débits, températures, Wi-Fi, disques, redémarrage
- 🏠 **Freebox Home** : détection automatique des interrupteurs, caméras, volets, détecteurs de mouvement et d’ouverture
- 🚨 **Alarme** : les trois modes de l’appli Free, **Présent / Absent / Désarmé**
- 📶 **Appareils connectés** : qui est à la maison (téléphones, PC…), la force du signal Wi-Fi, la bande, le répéteur utilisé
- 📡 **Répéteurs Wi-Fi Free** : en ligne ou non, et leurs clients
- 📺 **Freebox Player** (Devialet, Mini 4K, Pop) : volume, lecture, sources, télécommande
- 📞 **Téléphone** : journal d’appels, appels manqués, et même faire sonner le téléphone fixe
- 🗓️ **Programme TNT** : le guide TV, avec des rappels avant vos émissions

Projet indépendant, **non affilié à Free**.

### 🎨 Trois cartes livrées avec l’intégration

Rien à installer en plus : les cartes arrivent avec l’intégration et se règlent dans l’éditeur visuel.

- **Freebox Homexa** (`custom:freebox-homexa-card`) : alarme, volets, détecteurs, Player et signal Wi-Fi, une tuile par appareil
- **Homexa TNT** (`custom:homexa-tnt-card`) : en ce moment, à suivre, 1re et 2e partie de soirée, guide par jour, chaînes favorites, rappels en un clic, et maintenant un bouton **« Regarder sur… »** qui zappe directement sur le Player. Merci à **cyclope205**, dont le projet *Programme TNT FR* a servi de base

![La carte Homexa TNT](images/homexa-tnt-card.jpg)
<!-- source : https://raw.githubusercontent.com/XAV59213/freebox_homexa/main/docs/images/homexa-tnt-card.jpg -->

- **Homexa Appels** (`custom:homexa-calls-card`) : le journal d’appels, avec les manqués, reçus et émis, l’heure, la durée et les non lus

![La carte Homexa Appels](images/homexa-calls-card.jpg)
<!-- source : https://raw.githubusercontent.com/XAV59213/freebox_homexa/main/docs/images/homexa-calls-card.jpg -->

### ✨ Les nouveautés récentes (depuis l’arrivée dans HACS)

- 📞 **Faire sonner le téléphone fixe** branché sur la Freebox (port FXS), avec deux boutons ou une action, pendant 1 à 300 secondes. Pratique pour retrouver le combiné, ou comme sonnette d’alerte
- 📺 **Bouton « Regarder sur… »** dans la carte TNT
- 🖼️ Le Player affiche l’**affiche du programme** ou le **logo de la chaîne**, et « YouTube » / « Netflix » quand c’est la source
- 🔧 On peut **changer l’adresse de la Freebox sans supprimer l’intégration** (par exemple passer de l’adresse `*.fbxos.fr` à `mafreebox.freebox.fr`)
- 🧭 La Freebox est reconnue par son adresse MAC : si son adresse change, l’intégration suit
- 🐛 De nombreuses corrections sur les Player sans API locale (Pop) et sur les réponses vides de la Freebox

Pour mettre à jour : **HACS > Freebox Homexa > Mettre à jour**, puis redémarrez Home Assistant.

### 🛠️ Installation pas à pas (bibliothèque officielle HACS)

*Pour ceux qui débutent : HACS, c’est un peu le « magasin d’applications » communautaire de Home Assistant. Il permet d’installer et de mettre à jour en quelques clics des intégrations qui ne sont pas fournies d’origine. S’il n’est pas encore installé chez vous, le guide officiel est ici :* [*https://hacs.xyz/docs/use/*](https://hacs.xyz/docs/use/)

L’intégration fait partie de la **bibliothèque HACS par défaut** : plus besoin d’ajouter un dépôt personnalisé.

**Le plus rapide :** un clic sur ce bouton ouvre directement l’intégration dans votre HACS, et le dépôt est ajouté automatiquement :

![Ouvrir dans HACS](images/hacs_repository.svg)
<!-- source : https://my.home-assistant.io/badges/hacs_repository.svg -->

**Ou à la main :**

1. Dans Home Assistant, ouvrez **HACS** dans le menu de gauche
2. Tapez **Freebox Homexa** dans la barre de recherche
3. Ouvrez la fiche, puis cliquez sur **Télécharger**
4. Redémarrez Home Assistant (**Paramètres > Système > bouton ⏻ en haut à droite > Redémarrer**)
5. Allez dans **Paramètres > Appareils et services > + Ajouter une intégration**, et cherchez **Freebox Homexa**

⚠️ Petite subtilité qui piège souvent au début : HACS ne fait que **télécharger les fichiers**. Ce sont les étapes 4 et 5 qui créent réellement l’intégration et ses entités. Si vous ne voyez qu’une entité `update.…` après l’installation, c’est normal : c’est HACS qui surveille les mises à jour, il reste juste l’étape 5.

⚠️ Il faut Home Assistant **2026.8** ou plus récent.

Raccourci pour l’étape 5 : <https://my.home-assistant.io/redirect/config_flow_start/?domain=freebox_homexa>

### 🔐 L’appairage avec la Freebox

C’est l’étape qui surprend la première fois, alors je détaille :

1. À l’étape 5, indiquez l’adresse de la Freebox : le plus souvent `mafreebox.freebox.fr` (ou votre adresse `xxx.fbxos.fr`)
2. **Validez l’appairage sur l’écran de la Freebox** (l’écran LCD du Server, avec les flèches). Vous avez un petit moment pour le faire
3. Ouvrez **Freebox OS > Paramètres > Gestion des accès > Applications** [http://mafreebox.freebox.fr](http://mafreebox.freebox.fr) et donnez les droits nécessaires à l’application Home Assistant : Home, Player, LAN, Téléphonie… selon ce que vous voulez piloter

Pas de jeton à copier dans `configuration.yaml` : tout passe par l’interface. Si vous utilisez aussi l’intégration Freebox officielle de Home Assistant, mieux vaut la désactiver : les deux en parallèle saturent l’API.

Les options (suivi des appareils connectés, signal Wi-Fi, intervalle du pack Home, code télécommande du Player…) se règlent ensuite dans **Paramètres > Appareils et services > Freebox Homexa > Configurer**.

### 📚 Pour aller plus loin

- [Guide utilisateur complet]({{ site.baseurl }}/contenus/guides/guide-utilisateur-freebox-homexa/article.html) (écrit pour la 28.8.24, toujours valable pour l’essentiel)
- [La présentation d’origine du projet (avril 2025)](https://forumdomotique.com/forums/topic/101-pr%C3%A9sentation-du-projet-freebox_homexa/)
- Wiki du projet : <https://github.com/XAV59213/freebox_homexa/wiki>


---

<a id="mise-a-jour-21-decembre-2026"></a>
## Mise à jour (21 décembre 2026) : panneau latéral Freebox Homexa (version 28.8.120)

Depuis la version **28.8.117** (21 décembre 2026), Freebox Homexa intègre un **panneau latéral** directement accessible depuis le menu gauche de Home Assistant (composant `freebox-homexa-panel`, chemin `/freebox-homexa`, icône `mdi:router-wireless`). Il est enregistré automatiquement par l’intégration via `panel_custom` : aucune ressource Lovelace ni configuration YAML n’est à ajouter.

### Ce qu’apporte le panneau latéral

Le panneau rassemble l’ensemble des données et commandes de la Freebox dans une vue dédiée, aux polices et icônes de Home Assistant, compatible thème clair ou sombre, responsive (onglets en bas de l’écran sur mobile) et traduite en 5 langues (FR, EN, DE, IT, NL). Avec plusieurs Freebox, un seul panneau s’affiche avec un sélecteur.

- **En-tête** : indicateurs clés en haut de page, dont l’état de l’alarme, et actions rapides avec confirmation avant exécution.
- **Accueil** : vue synthétique de l’état général de la box et des alertes.
- **Ma box** (ajouté en 28.8.120) : rendu visuel propre au modèle de Freebox détecté automatiquement (Delta Server, Player Devialet ou Pop S ; illustration simplifiée pour les autres modèles), légendes pointant vers les composants de la box et températures avec mini-graphique sur 24 h.
- **Réseau** : connexion, graphique des débits avec légende et historique, et état des ports LAN.
- **Appareils** : appareils connectés présentés en tuiles avec type, adresse IP et connexion, tri, filtres de connexion et fiche détaillée ; les appareils hors ligne sont repliés pour garder la vue lisible.
- **Wi-Fi** : état du Wi-Fi dans les actions, répéteurs Wi-Fi Free et clients associés.
- **Téléphone** : appels traduits et groupés par jour, combinés DECT, sonneries et messagerie vocale (écoute, lecture sur le Player, marquer comme lu et supprimer).
- **Maison** : équipements Freebox Home en tuiles, commandes des volets, alarme en sélecteur, niveaux de piles et alertes.
- **TV** (ajouté en 28.8.119) : carrousel Homexa TNT (Carrousel, Favoris, Guide TV, Top films, Enregistrements PVR s’ils sont activés), commandes du Freebox Player (volume, Muet, YouTube, Netflix, Prime Video) et télécommande avec touches libellées.

### Comment l’activer

Le panneau latéral est **désactivé par défaut** afin de ne pas modifier votre barre latérale sans votre accord. Pour l’activer :

1. Mettez à jour l’intégration via **HACS > Freebox Homexa > Mettre à jour** puis redémarrez Home Assistant.
2. Ouvrez **Paramètres > Appareils et services > Freebox Homexa > Configurer**.
3. Cochez l’option `panel_enabled`. Vous pouvez aussi personnaliser le titre affiché dans la barre gauche (`panel_title`, « Freebox Homexa » par défaut) et réserver l’accès aux administrateurs (`panel_admin_only`).

```text
Paramètres > Appareils et services > Freebox Homexa > Configurer
  - panel_enabled    : activer le panneau latéral (désactivé par défaut)
  - panel_title      : titre dans le menu gauche (par défaut : "Freebox Homexa")
  - panel_admin_only : réserver aux administrateurs (désactivé par défaut)
```

### Nouveautés datées (21 décembre 2026)

- **21 décembre 2026 — [28.8.120](https://github.com/XAV59213/freebox_homexa/releases/tag/28.8.120)** : nouvel onglet « Ma box » dans le panneau latéral (rendu spécifique Delta Server, Player Devialet et Pop S, légendes matérielles et mini-graphique des températures sur 24 h).
- **21 décembre 2026 — [28.8.119](https://github.com/XAV59213/freebox_homexa/releases/tag/28.8.119)** : ajout de l’onglet TV (carrousel Homexa TNT, commandes du Player et télécommande libellée), révision de tous les onglets (alertes, DECT, appareils, Wi-Fi, ports LAN, piles) et suppression des doublons dans l’onglet Téléphone.
- **21 décembre 2026 — [28.8.118](https://github.com/XAV59213/freebox_homexa/releases/tag/28.8.118)** : refonte complète du panneau latéral (polices et icônes Home Assistant, graphique des débits, tuiles appareils et Maison, barre d’onglets en bas sur mobile, thème clair ou sombre).
- **21 décembre 2026 — [28.8.117](https://github.com/XAV59213/freebox_homexa/releases/tag/28.8.117)** : introduction du panneau latéral Freebox Homexa dans la barre gauche de Home Assistant (option `panel_enabled`, désactivé par défaut).

### 🔗 Liens

- Dépôt GitHub : <https://github.com/XAV59213/freebox_homexa>
- Dernière version (28.8.93) : <https://github.com/XAV59213/freebox_homexa/releases/tag/28.8.93>
- Signaler un bug ou proposer une idée : <https://github.com/XAV59213/freebox_homexa/issues>

Vos retours, idées et remontées de bugs sont les bienvenus, ici ou sur GitHub 😉

Bonne domotique ! 🏠  
Xavier (XAV59213)

Rappel : Freebox Homexa utilise uniquement l’API officielle de Freebox OS, et n’est ni affilié ni soutenu par Free / Iliad.
