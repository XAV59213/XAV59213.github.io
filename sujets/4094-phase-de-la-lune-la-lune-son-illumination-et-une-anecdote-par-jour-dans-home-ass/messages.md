---
title: "🌙 Phase de la Lune – La lune, son illumination et une anecdote par jour dans Home Assistant"
description: "Intégration Phase de la Lune pour Home Assistant (HACS) : phase en français, illumination, anecdote du jour et carte Lovelace, calculés en local, sans API."
image: /sujets/4094-phase-de-la-lune-la-lune-son-illumination-et-une-anecdote-par-jour-dans-home-ass/images/og-partage.jpg
date: 2026-11-20
canonical_url: "https://forumdomotique.com/forums/topic/4094-%F0%9F%8C%99-phase-de-la-lune-la-lune-son-illumination-et-une-anecdote-par-jour-dans-home-assistant/"
last_modified_at: 2026-12-09
github_repo: phase_lune
depot: phase_lune
pdf: /sujets/4094-phase-de-la-lune-la-lune-son-illumination-et-une-anecdote-par-jour-dans-home-ass/integration-phase_lune.pdf
seo:
  title: "Phase de la Lune Home Assistant : intégration HACS en local"
  og_title_sync: true
faq:
  - q: "Faut-il une API ou un compte en ligne ?"
    a: "Non. La phase de la lune, son illumination et le texte poétique sont calculés localement, sans API ni dépendance, et l’intégration n’utilise pas le réseau."
  - q: "Comment installer Phase de la Lune ?"
    a: "Phase de la Lune fait partie de la bibliothèque HACS par défaut. Dans HACS, cherchez Phase de la Lune, ouvrez la fiche, puis cliquez sur Télécharger et redémarrez Home Assistant. Il faut Home Assistant 2024.12 ou plus récent. Ajoutez ensuite l’intégration dans Paramètres, puis Appareils et services."
  - q: "Quels capteurs l’intégration crée-t-elle ?"
    a: "Quatre capteurs, regroupés sur un appareil de service « Phase de la Lune » : la phase (identifiant d’image en anglais), la phase en français, l’illumination en pourcentage et l’anecdote du jour. La carte Lovelace `custom:phase-lune-card`, chargée automatiquement par l’intégration, les affiche."
  - q: "Pourquoi l’image de la lune est-elle inversée ?"
    a: "Dans l’hémisphère sud, l’image est volontairement inversée (croissant et décroissant). Le pays se choisit à l’installation (France par défaut) et se modifie ensuite avec Configurer. Le nom de la phase et l’illumination sont les mêmes partout."
  - q: "À quelle fréquence les valeurs sont-elles mises à jour ?"
    a: "Le calcul est local et se fait toutes les 15 minutes. En cas d’erreur inattendue, les capteurs passent à « indisponible », puis reviennent au calcul suivant."
  - q: "Quelle est la précision du calcul ?"
    a: "La phase et l’illumination viennent de l’élongation vraie Lune-Soleil (formules de Meeus), vérifiées sur 249 instants officiels de l’USNO, avec un écart d’environ 2 minutes. Pour les quartiers, la pleine lune et la nouvelle lune, la phase couvre une fenêtre d’environ 11 à 14 heures autour de l’instant exact, ce qui peut donner un décalage d’un jour avec un calendrier. L’intégration est conçue pour les années 1950 à 2050."
cas_usage:
  - titre: "Afficher la lune du jour"
    texte: "La carte `custom:phase-lune-card` montre la lune, la phase actuelle, un texte poétique et l’anecdote du jour, une pour chaque jour de l’année. Elle convient à un tableau de bord ou à une tablette murale."
  - titre: "Être prévenu les nuits de pleine lune"
    texte: "Une automatisation déclenchée quand le capteur de phase passe à `full_moon` peut envoyer une notification ou allumer un éclairage d’ambiance."
  - titre: "Réduire l’éclairage du jardin les nuits sombres"
    texte: "Le README donne l’exemple d’une automatisation qui ramène l’éclairage du jardin à 30 % quand l’illumination de la lune passe sous 10 %."
---
<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/4094-%F0%9F%8C%99-phase-de-la-lune-la-lune-son-illumination-et-une-anecdote-par-jour-dans-home-assistant/">Lire et commenter sur Forum Domotique</a> · <a href="https://github.com/XAV59213/phase_lune">Dépôt HACS : Phase de la Lune</a></p>


<section class="carousel photo-carousel" data-carousel data-lightbox aria-roledescription="carrousel" aria-label="Photos de l’article (4)" tabindex="0">
<div class="carousel-track" data-track>
<figure class="photo-slide" data-slide>
  <a href="images/card-preview.jpg" data-full="images/card-preview.jpg" data-alt="Photo 1 — 🌙 Phase de la Lune – La lune, son illumination et une anecdote par jour dans Home Assistant" aria-label="Agrandir la photo 1 : Photo 1 — 🌙 Phase de la Lune – La lune, son illumination et une anecdote par jour dans Home Assistant">
    <img src="images/card-preview.jpg" alt="Photo 1 — 🌙 Phase de la Lune – La lune, son illumination et une anecdote par jour dans Home Assistant" loading="eager">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/device-sensors.jpg" data-full="images/device-sensors.jpg" data-alt="Photo 2 — 🌙 Phase de la Lune – La lune, son illumination et une anecdote par jour dans Home Assistant" aria-label="Agrandir la photo 2 : Photo 2 — 🌙 Phase de la Lune – La lune, son illumination et une anecdote par jour dans Home Assistant">
    <img src="images/device-sensors.jpg" alt="Photo 2 — 🌙 Phase de la Lune – La lune, son illumination et une anecdote par jour dans Home Assistant" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/config-country.jpg" data-full="images/config-country.jpg" data-alt="Photo 3 — 🌙 Phase de la Lune – La lune, son illumination et une anecdote par jour dans Home Assistant" aria-label="Agrandir la photo 3 : Photo 3 — 🌙 Phase de la Lune – La lune, son illumination et une anecdote par jour dans Home Assistant">
    <img src="images/config-country.jpg" alt="Photo 3 — 🌙 Phase de la Lune – La lune, son illumination et une anecdote par jour dans Home Assistant" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/full_moon.png" data-full="images/full_moon.png" data-alt="Photo 4 — 🌙 Phase de la Lune – La lune, son illumination et une anecdote par jour dans Home Assistant" aria-label="Agrandir la photo 4 : Photo 4 — 🌙 Phase de la Lune – La lune, son illumination et une anecdote par jour dans Home Assistant">
    <img src="images/full_moon.png" alt="Photo 4 — 🌙 Phase de la Lune – La lune, son illumination et une anecdote par jour dans Home Assistant" loading="lazy">
  </a>
</figure>
</div>
<button type="button" class="carousel-nav" data-prev aria-label="Photo précédente">‹</button>
<button type="button" class="carousel-nav" data-next aria-label="Photo suivante">›</button>
<div class="carousel-dots" data-dots></div>
<div class="carousel-live" data-live aria-live="polite"></div>
<p class="carousel-hint">Faites défiler les photos, ou ouvrez-les pour les agrandir (si JavaScript est activé).</p>
</section>

<div class="ha-callout info" markdown="1">
**À lire aussi :** [Maison 3D]({{ '/sujets/4096-projet-en-cours-maison-3d-votre-maison-qui-vit-au-rythme-de-la-meteo-dans-home-a/messages.html' | relative_url }}), l’intégration qui anime la photo de votre maison selon la météo, les saisons et la lune.
</div>

# 🌙 Phase de la Lune – La lune, son illumination et une anecdote par jour dans Home Assistant

Bonjour à tous 👋

Après Saints du Jour et Jour Férié, voici une nouvelle petite intégration « culture et calendrier » pour Home Assistant : **Phase de la Lune** 🌙. Elle calcule chaque jour la phase de la lune, son pourcentage d’illumination, et l’accompagne d’un petit texte poétique et d’une **anecdote du jour**.

Elle fait déjà partie de la **bibliothèque officielle de HACS**. La version actuelle est la [**1.3.3**](https://github.com/XAV59213/phase_lune/releases/tag/1.3.3).

👉 **Le plus simple :** cliquez sur ce bouton. Un clic ouvre directement l’intégration dans votre HACS, et le dépôt est ajouté automatiquement :

![Ouvrir dans HACS](images/hacs_repository.svg)
<!-- source : https://my.home-assistant.io/badges/hacs_repository.svg -->

![La carte Phase de la Lune](images/card-preview.jpg)
<!-- source : https://raw.githubusercontent.com/XAV59213/phase_lune/main/docs/images/card-preview.jpg -->

### 🤔 À quoi ça sert, concrètement ?

Certains jardinent avec la lune, d’autres aiment simplement savoir si ce soir ce sera pleine lune pour sortir la tête dehors, et beaucoup trouvent juste qu’une jolie lune donne du cachet à une tablette murale. C’est un peu pour tout ce monde-là que j’ai écrit cette intégration.

Le calcul se fait **entièrement en local**, sans compte, sans API et sans connexion Internet. Il s’appuie sur les formules astronomiques de Jean Meeus, et je l’ai vérifié sur **249 instants officiels** de l’observatoire naval américain (USNO) : l’écart est d’environ deux minutes. Largement suffisant pour savoir quand sortir le télescope 😄

Une fois installée, l’intégration crée un appareil **Phase de la Lune** avec **4 capteurs** :

- 🌓 la **phase en français** (« Premier quartier », « Gibbeuse croissante »…)
- 🖼️ la **phase « image »**, qui sert à afficher la bonne illustration parmi les 8 fournies
- 💡 l’**illumination**, en pourcentage
- 📖 l’**anecdote du jour** : 365 anecdotes différentes, une pour chaque jour de l’année (science, exploration, mythologie, folklore…)

![Les capteurs créés](images/device-sensors.jpg)
<!-- source : https://raw.githubusercontent.com/XAV59213/phase_lune/main/docs/images/device-sensors.jpg -->

### 🌍 Et si on habite dans l’hémisphère sud ?

À l’installation, on choisit son **pays** (la France par défaut). La phase est la même partout sur Terre, mais vue de l’hémisphère sud, la lune est « à l’envers » : l’image est alors inversée automatiquement, croissant et décroissant échangés. Le pays peut être changé plus tard dans les options.

![Le choix du pays](images/config-country.jpg)
<!-- source : https://raw.githubusercontent.com/XAV59213/phase_lune/main/docs/images/config-country.jpg -->

### ✨ Les grandes étapes depuis la première version

L’intégration est jeune (1.0.0 fin octobre 2026), mais elle a déjà bien avancé :

- 🎨 **Une carte Lovelace livrée avec l’intégration**, avec éditeur visuel : grande image de la lune, phase, texte poétique et anecdote
- 🖼️ Les **8 images de phases sont incluses** : plus rien à copier dans le dossier `www`
- 📖 **365 anecdotes uniques**, en français et en anglais
- 🌍 Le **choix du pays** et la gestion de l’hémisphère sud
- 💡 Un capteur d’**illumination** et un capteur d’**anecdote** dédiés
- 🎯 Un calcul plus précis, vérifié sur les données USNO (1.3.2)
- ✅ L’entrée dans la **bibliothèque HACS par défaut**

### 🛠️ Installation pas à pas (bibliothèque officielle HACS)

*Pour ceux qui débutent : HACS, c’est un peu le « magasin d’applications » communautaire de Home Assistant. Il permet d’installer et de mettre à jour en quelques clics des intégrations qui ne sont pas fournies d’origine. S’il n’est pas encore installé chez vous, le guide officiel est ici :* [*https://hacs.xyz/docs/use/*](https://hacs.xyz/docs/use/)

L’intégration fait partie de la **bibliothèque HACS par défaut** : plus besoin d’ajouter un dépôt personnalisé.

**Le plus rapide :** un clic sur ce bouton ouvre directement l’intégration dans votre HACS, et le dépôt est ajouté automatiquement :

![Ouvrir dans HACS](images/hacs_repository.svg)
<!-- source : https://my.home-assistant.io/badges/hacs_repository.svg -->

**Ou à la main :**

1. Dans Home Assistant, ouvrez **HACS** dans le menu de gauche
2. Tapez **Phase de la Lune** dans la barre de recherche
3. Ouvrez la fiche, puis cliquez sur **Télécharger**
4. Redémarrez Home Assistant (**Paramètres > Système > bouton ⏻ en haut à droite > Redémarrer**)
5. Allez dans **Paramètres > Appareils et services > + Ajouter une intégration**, et cherchez **Phase de la Lune**

⚠️ Petite subtilité qui piège souvent au début : HACS ne fait que **télécharger les fichiers**. Ce sont les étapes 4 et 5 qui créent réellement l’intégration et ses entités. Si vous ne voyez qu’une entité `update.…` après l’installation, c’est normal : c’est HACS qui surveille les mises à jour, il reste juste l’étape 5.

L’assistant ne pose qu’une seule question : votre **pays** (France par défaut). Il faut Home Assistant **2024.12** ou plus récent.

Raccourci pour l’étape 5 : <https://my.home-assistant.io/redirect/config_flow_start/?domain=phase_lune>

### 🎨 Ajouter la carte

1. Ouvrez votre tableau de bord en mode **Modifier**
2. **Ajouter une carte**, puis cherchez **« Phase de la Lune »**
3. Réglez le titre, la langue (français ou anglais) et ce que vous voulez afficher

En YAML :

```plaintext
type: custom:phase-lune-card
title: Phase de la Lune
language: fr
show_illumination: true
show_anecdote: true
```

L’entité n’est pas obligatoire : la carte retrouve toute seule les capteurs de l’intégration.

### ⚠️ Bon à savoir

- Pleine lune, nouvelle lune et quartiers sont affichés dans une fenêtre d’environ une demi-journée autour de l’instant exact, comme l’intégration Lune officielle de Home Assistant
- Le calcul est prévu pour les années **1950 à 2050** environ
- Les illustrations des phases viennent du projet de **papo-o** (communauté Home Assistant), merci à lui

![Pleine lune](images/full_moon.png)
<!-- source : https://raw.githubusercontent.com/XAV59213/phase_lune/main/media/moon_phases/full_moon.png -->

### 🔗 Liens

- Dépôt GitHub : <https://github.com/XAV59213/phase_lune>
- Dernière version (1.3.3) : <https://github.com/XAV59213/phase_lune/releases/tag/1.3.3>
- Signaler un bug ou proposer une idée : <https://github.com/XAV59213/phase_lune/issues>

Vos retours, idées et remontées de bugs sont les bienvenus, ici ou sur GitHub 😉

Bonne domotique ! 🏠  
Xavier (XAV59213)
