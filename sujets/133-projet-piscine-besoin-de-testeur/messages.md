---
title: "Projet Piscine BESOIN DE TESTEUR"
description: "Objectif : L'intégration Piscinexa est une solution personnalisée pour la gestion et la surveillance des piscines via Home Assistant. Elle permet de…"
image: /sujets/133-projet-piscine-besoin-de-testeur/images/banner-piscinexa.jpg
date: 2025-05-08
canonical_url: "https://forumdomotique.com/forums/topic/133-projet-piscine-besoin-de-testeur/"
last_modified_at: 2026-12-30
github_repo: piscinexa
depot: piscinexa
pdf: /sujets/133-projet-piscine-besoin-de-testeur/integration-piscinexa.pdf
short_title: "Piscinexa"
seo:
  title: "Piscinexa : gestion de piscine dans Home Assistant | XAV59213"
  og_title_sync: true
faq:
  - q: "Que permet de gérer Piscinexa ?"
    a: "La qualité de l’eau de la piscine (pH, chlore, température, volume), la filtration et les recommandations de traitement. L’intégration calcule le volume d’eau, le temps de filtration recommandé et les quantités de pH et de chlore à ajouter."
  - q: "Comment configurer Piscinexa ?"
    a: "Dans Paramètres, Appareils et services, on ajoute l’intégration et on suit le flux de configuration : dimensions de la piscine, valeurs actuelles et cibles de pH et de chlore. L’installation manuelle consiste à copier le dossier `custom_components/piscinexa` puis à redémarrer Home Assistant."
  - q: "Quels services et capteurs sont fournis ?"
    a: "Deux services, `piscinexa.test_calcul` et `piscinexa.reset_valeurs`, un capteur de journal (`sensor.piscinexa_log`), des entrées numériques réglables depuis l’interface et des boutons intégrés."
  - q: "Existe-t-il un tableau de bord prêt à l’emploi ?"
    a: "Oui. Le dépôt fournit un fichier YAML, `piscine_dashboard_advanced.yaml`, à adapter dans Lovelace. L’interface de l’intégration est disponible en français et en anglais."
cas_usage:
  - titre: "Calculer la filtration et les traitements"
    texte: "À partir des dimensions et des mesures de pH et de chlore, l’intégration indique le volume d’eau, le temps de filtration recommandé et les quantités de pH et de chlore à ajouter."
  - titre: "Suivre sa piscine sur un tableau de bord"
    texte: "Le tableau de bord YAML du dépôt réunit les entités de l’intégration. Un capteur de journal intégré complète l’ensemble."
---
<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/133-projet-piscine-besoin-de-testeur/">Lire et commenter sur Forum Domotique</a> · <a href="https://github.com/XAV59213/piscinexa">Dépôt HACS : Piscinexa</a></p>


<section class="carousel photo-carousel" data-carousel data-lightbox aria-roledescription="carrousel" aria-label="Photos de l’article (9)" tabindex="0">
<div class="carousel-track" data-track>
<figure class="photo-slide" data-slide>
  <a href="images/banner-piscinexa.jpg" data-full="images/banner-piscinexa.jpg" data-alt="Bannière de Piscinexa, l’entretien de la piscine dans Home Assistant" aria-label="Agrandir la photo 1 : Bannière de Piscinexa">
    <img src="images/banner-piscinexa.jpg" alt="Bannière de Piscinexa, l’entretien de la piscine dans Home Assistant" loading="eager">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/piscinexa.png" data-full="images/piscinexa.png" data-alt="Photo 1 — Projet Piscine BESOIN DE TESTEUR" aria-label="Agrandir la photo 1 : Photo 1 — Projet Piscine BESOIN DE TESTEUR">
    <img src="images/piscinexa.png" alt="Photo 2 — Projet Piscine BESOIN DE TESTEUR" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/Capturedcrandu2025-05-1012-52-38.png" data-full="images/Capturedcrandu2025-05-1012-52-38.png" data-alt="Photo 2 — Projet Piscine BESOIN DE TESTEUR" aria-label="Agrandir la photo 2 : Photo 2 — Projet Piscine BESOIN DE TESTEUR">
    <img src="images/Capturedcrandu2025-05-1012-52-38.png" alt="Photo 2 — Projet Piscine BESOIN DE TESTEUR" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/Sanstitre.jpeg" data-full="images/Sanstitre.jpeg" data-alt="Photo 3 — Projet Piscine BESOIN DE TESTEUR" aria-label="Agrandir la photo 3 : Photo 3 — Projet Piscine BESOIN DE TESTEUR">
    <img src="images/Sanstitre.jpeg" alt="Photo 3 — Projet Piscine BESOIN DE TESTEUR" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/Sanstitre1.jpeg" data-full="images/Sanstitre1.jpeg" data-alt="Photo 4 — Projet Piscine BESOIN DE TESTEUR" aria-label="Agrandir la photo 4 : Photo 4 — Projet Piscine BESOIN DE TESTEUR">
    <img src="images/Sanstitre1.jpeg" alt="Photo 4 — Projet Piscine BESOIN DE TESTEUR" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/Capturedcrandu2025-05-1812-17-32.png" data-full="images/Capturedcrandu2025-05-1812-17-32.png" data-alt="Photo 5 — Projet Piscine BESOIN DE TESTEUR" aria-label="Agrandir la photo 5 : Photo 5 — Projet Piscine BESOIN DE TESTEUR">
    <img src="images/Capturedcrandu2025-05-1812-17-32.png" alt="Photo 5 — Projet Piscine BESOIN DE TESTEUR" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/Capture_d_ecran_du_2025-05-18_12-17-32.png" data-full="images/Capture_d_ecran_du_2025-05-18_12-17-32.png" data-alt="Photo 6 — Projet Piscine BESOIN DE TESTEUR" aria-label="Agrandir la photo 6 : Photo 6 — Projet Piscine BESOIN DE TESTEUR">
    <img src="images/Capture_d_ecran_du_2025-05-18_12-17-32.png" alt="Photo 6 — Projet Piscine BESOIN DE TESTEUR" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/Capture_d_ecran_du_2025-05-18_12-18-23.png" data-full="images/Capture_d_ecran_du_2025-05-18_12-18-23.png" data-alt="Photo 7 — Projet Piscine BESOIN DE TESTEUR" aria-label="Agrandir la photo 7 : Photo 7 — Projet Piscine BESOIN DE TESTEUR">
    <img src="images/Capture_d_ecran_du_2025-05-18_12-18-23.png" alt="Photo 7 — Projet Piscine BESOIN DE TESTEUR" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/Capture_d_ecran_du_2025-05-18_12-18-55.png" data-full="images/Capture_d_ecran_du_2025-05-18_12-18-55.png" data-alt="Photo 8 — Projet Piscine BESOIN DE TESTEUR" aria-label="Agrandir la photo 8 : Photo 8 — Projet Piscine BESOIN DE TESTEUR">
    <img src="images/Capture_d_ecran_du_2025-05-18_12-18-55.png" alt="Photo 8 — Projet Piscine BESOIN DE TESTEUR" loading="lazy">
  </a>
</figure>
</div>
<button type="button" class="carousel-nav" data-prev aria-label="Photo précédente">‹</button>
<button type="button" class="carousel-nav" data-next aria-label="Photo suivante">›</button>
<div class="carousel-dots" data-dots></div>
<div class="carousel-live" data-live aria-live="polite"></div>
<p class="carousel-hint">Faites défiler les photos, ou ouvrez-les pour les agrandir (si JavaScript est activé).</p>
</section>

# Projet Piscine BESOIN DE TESTEUR

<div class="ha-callout info">
<p><strong>Mise à jour du 30 décembre 2026 :</strong> Piscinexa est désormais en version <a href="https://github.com/XAV59213/piscinexa/releases/tag/1.2.0"><strong>1.2.0</strong></a> : vous pouvez régler vos cibles de pH et de chlore, saisir vos mesures à la main et retrouver vos données après un redémarrage de Home Assistant. <a href="#mise-a-jour-30-decembre-2026">Voir le détail ci-dessous</a>. Le texte d’origine est conservé tel qu’il a été publié.</p>
</div>

Bonjour à tous 👋

Il y a un an et demi, j’ouvrais ce sujet pour trouver des testeurs à mon projet piscine. Le projet a bien mûri, alors voici une présentation complète et à jour de **Piscinexa** 💧, mon intégration Home Assistant qui aide à **entretenir sa piscine** : quelle quantité de produit ajouter, combien de temps filtrer, et si l’eau est dans les clous.

🚧 **Petite précision importante : Piscinexa est toujours en cours de développement.** Elle est déjà utilisable, mais certaines fonctions vont encore évoluer, et quelques bugs peuvent subsister. Mon objectif est de la **finaliser au cours de l’année 2027**. En attendant, elle **n’est pas encore dans la bibliothèque officielle de HACS** : on l’installe comme **dépôt personnalisé**, ce qui ne prend que quelques secondes (tout est expliqué plus bas).

La version actuelle est la [**1.0.20**](https://github.com/XAV59213/piscinexa/releases/tag/1.0.20).

👉 **Le plus simple :** cliquez sur ce bouton. Même si l’intégration n’est pas encore dans la bibliothèque officielle, un clic l’ouvre directement dans votre HACS et ajoute le dépôt personnalisé automatiquement :

![Ouvrir dans HACS](images/hacs_repository.svg)
<!-- source : https://my.home-assistant.io/badges/hacs_repository.svg -->

![Le tableau de bord Piscinexa](images/Capture_d_ecran_du_2025-05-18_12-17-32.png)
<!-- source : https://raw.githubusercontent.com/XAV59213/piscinexa/main/images/Capture%20d%E2%80%99%C3%A9cran%20du%202025-05-18%2012-17-32.png -->

### 🤔 À quoi ça sert, concrètement ?

Quiconque a une piscine connaît la scène : on fait la mesure avec la trousse ou la bandelette, le pH est à 7,8, et là… combien de pH moins faut-il mettre pour 40 m³ ? Et combien de temps faire tourner la pompe avec l’eau à 26 °C ?

Piscinexa fait ces calculs pour vous. Vous lui décrivez votre bassin une fois pour toutes, puis vous lui donnez vos mesures (à la main, ou automatiquement si vous avez des sondes), et elle vous indique :

- 📏 le **volume d’eau**, calculé à partir des dimensions (piscine rectangulaire ou ronde)
- ⏱️ le **temps de filtration recommandé**, selon la température de l’eau
- 🧪 la **quantité de pH+, pH- ou chlore à ajouter** pour atteindre vos valeurs cibles, selon la forme du produit (liquide, granulés…)
- 🚦 l’**état** du pH, du chlore et de la température, d’un coup d’œil
- ⚡ la **consommation** de la pompe, si vous avez un capteur de puissance

Les sondes sont **facultatives** : sans aucun matériel connecté, vous pouvez saisir vos mesures dans Home Assistant et profiter des calculs.

### ✨ Ce qui a changé depuis le début du sujet

- 🔘 Les boutons **« Tester »** et **« Réinitialiser »** fonctionnent enfin, grâce à trois actions désormais bien enregistrées (1.0.17)
- 🧪 Nouvelle action **« Appliquer un traitement »** : vous indiquez le produit et la quantité ajoutés, Piscinexa estime le nouveau pH ou chlore et met la valeur à jour
- 🌍 Les textes en **français et en anglais**, et des messages d’erreur clairs dans l’assistant de configuration
- 🛠️ Un démarrage sans erreur, et la compatibilité avec les futures versions de Home Assistant
- 📦 Une installation propre via HACS (archive dédiée, compteur de téléchargements)
- 📊 Un **tableau de bord avancé** prêt à l’emploi, revu et corrigé

### 🛠️ Installation pas à pas (dépôt personnalisé HACS)

*Pour ceux qui débutent : HACS, c’est un peu le « magasin d’applications » communautaire de Home Assistant. Il permet d’installer et de mettre à jour en quelques clics des intégrations qui ne sont pas fournies d’origine. S’il n’est pas encore installé chez vous, le guide officiel est ici :* [*https://hacs.xyz/docs/use/*](https://hacs.xyz/docs/use/)

Piscinexa étant encore en développement, elle **n’est pas encore dans la bibliothèque officielle de HACS** : on l’ajoute comme **dépôt personnalisé**, ça prend trente secondes.

**Le plus rapide :** un clic sur ce bouton ouvre directement l’intégration dans votre HACS, et le dépôt est ajouté automatiquement :

![Ouvrir dans HACS](images/hacs_repository.svg)
<!-- source : https://my.home-assistant.io/badges/hacs_repository.svg -->

**Ou à la main :**

1. Dans Home Assistant, ouvrez **HACS** dans le menu de gauche
2. Cliquez sur les **⋮** en haut à droite, puis sur **Dépôts personnalisés**
3. Collez l’adresse `https://github.com/XAV59213/piscinexa`, choisissez le type **Intégration**, puis **Ajouter**
4. Cherchez **Piscinexa** dans HACS, ouvrez la fiche et cliquez sur **Télécharger**
5. Redémarrez Home Assistant (**Paramètres > Système > bouton ⏻ en haut à droite > Redémarrer**)
6. Allez dans **Paramètres > Appareils et services > + Ajouter une intégration**, et cherchez **Piscinexa**

⚠️ HACS ne fait que **télécharger les fichiers** : ce sont le redémarrage et l’étape 6 qui créent réellement l’intégration et ses entités.

Il faut Home Assistant **2025.4** ou plus récent.

Raccourci pour l’étape 6 : <https://my.home-assistant.io/redirect/config_flow_start/?domain=piscinexa>

### ⚙️ La configuration, étape par étape

L’assistant vous pose les questions dans l’ordre, sans aucun YAML :

1. **Nom** et **type** de piscine
2. **Dimensions** : longueur, largeur (ou diamètre) et profondeur, pour calculer le volume
3. **pH** : valeur actuelle et valeur cible, saisies à la main ou lues sur une sonde
4. **Chlore** : même principe, en mg/L
5. **Température** de l’eau : à la main ou via une sonde
6. **Puissance** de la pompe : facultatif, via un capteur de puissance
7. **Produits** utilisés pour le pH+, le pH- et le chlore
8. Un **récapitulatif**, et c’est terminé

Vous pouvez gérer **plusieurs bassins** (piscine et spa, par exemple) en ajoutant l’intégration une fois par bassin.

![Exemple de capteurs](images/Capture_d_ecran_du_2025-05-18_12-18-23.png)
<!-- source : https://raw.githubusercontent.com/XAV59213/piscinexa/main/images/Capture%20d%E2%80%99%C3%A9cran%20du%202025-05-18%2012-18-23.png -->

### 📊 Le tableau de bord

Le dépôt fournit des tableaux de bord prêts à copier, dont un [tableau de bord avancé](https://github.com/XAV59213/piscinexa/blob/main/custom_components/piscinexa/piscine_dashboard_advanced.yaml) : graphiques pH et chlore, énergie des pompes, éclairage… Pour ceux qui veulent construire le leur pas à pas, mon tutoriel est toujours là : [Créer un tableau de bord de gestion de piscine dans Home Assistant](https://forumdomotique.com/forums/topic/90-cr%C3%A9er-un-tableau-de-bord-de-gestion-de-piscine-dans-home-assistant/).

![Tableau de bord, suite](images/Capture_d_ecran_du_2025-05-18_12-18-55.png)
<!-- source : https://raw.githubusercontent.com/XAV59213/piscinexa/main/images/Capture%20d%E2%80%99%C3%A9cran%20du%202025-05-18%2012-18-55.png -->

### 💬 @lakes, pour ta question de mai

Désolé pour le délai ! Pour répondre franchement : non, je n’ai pas encore pu tester d’analyseur pH et chlore connecté, faute d’avoir aujourd’hui un appareil sous la main. C’est un point que j’aimerais vraiment intégrer d’ici la version finale de 2027. Si toi ou quelqu’un d’autre en utilisez un (Flipr, iopool, sonde Zigbee ou Wi-Fi…), vos retours m’aideraient beaucoup à le prendre en charge correctement 🙏

### 🙋 On cherche toujours des testeurs !

Comme le projet est toujours en développement jusqu’à sa version finale prévue en 2027, les retours de ceux qui ont une piscine m’aident énormément, en particulier avec des sondes pH et chlore connectées. @lakes, @Carlito, @Alcha, @dekloo : merci pour votre intérêt, vos retours sur cette version sont les bienvenus avant la saison 😉

<a id="mise-a-jour-30-decembre-2026"></a>
## Mise à jour (30 décembre 2026) : nouveautés de Piscinexa 1.1.0 et 1.2.0

Depuis la [version 1.1.0](https://github.com/XAV59213/piscinexa/releases/tag/1.1.0), Piscinexa propose un **panneau latéral** dans le menu de gauche de Home Assistant et une **carte Lovelace** (`custom:piscinexa-card`), tous deux ajoutés automatiquement. Vous y suivez votre piscine et pouvez passer d’un bassin à l’autre si vous en avez plusieurs.

La [version 1.2.0](https://github.com/XAV59213/piscinexa/releases/tag/1.2.0) du 28 décembre 2026 ajoute les fonctions suivantes :

- **Cibles de pH et de chlore réglables** : modifiez-les depuis le panneau, la carte ou les nouvelles entités `number`. Les doses sont recalculées dès qu’une cible change, et vos réglages sont enregistrés.
- **Mesures manuelles** : sans capteur externe, saisissez vous-même le pH, le chlore et la température.
- **Données conservées après un redémarrage** : Home Assistant retrouve les mesures, les cibles, le temps de filtration du jour et l’énergie consommée.
- **Alertes** : trois capteurs binaires signalent un problème de pH, de chlore ou de filtration. Pour recevoir une notification, importez le [blueprint d’alerte](https://github.com/XAV59213/piscinexa/blob/1.2.0/blueprints/automation/piscinexa/alerte_probleme_piscine.yaml) : il envoie un seul message si le problème persiste.
- **Filtration quotidienne** : le compteur du temps de filtration réalisé repart de zéro chaque jour à minuit.
- **Énergie** : si vous avez configuré un capteur de puissance, un nouveau capteur indique l’énergie consommée en kWh. Vous pouvez l’utiliser dans le tableau de bord Énergie de Home Assistant.
- **Diagnostics et visuels** : vous pouvez télécharger un diagnostic pour faciliter la recherche d’un problème. Les entités et les actions ont aussi leurs propres icônes, et l’intégration fournit son logo et son icône (affichés à partir de Home Assistant 2026.3).

Si vous utilisez vos propres tableaux de bord YAML, privilégiez les nouvelles entités `number` de Piscinexa : les anciennes entités `input_number` et `input_select` restent créées pour la compatibilité, mais et ne conservent pas seules leurs valeurs après un redémarrage.

### 🔗 Liens

- Dépôt GitHub : <https://github.com/XAV59213/piscinexa>
- Dernière version (1.0.20) : <https://github.com/XAV59213/piscinexa/releases/tag/1.0.20>
- Signaler un bug ou proposer une idée : <https://github.com/XAV59213/piscinexa/issues>

Vos retours, idées et remontées de bugs sont les bienvenus, ici ou sur GitHub 😉

Bonne domotique ! 🏠  
Xavier (XAV59213)
