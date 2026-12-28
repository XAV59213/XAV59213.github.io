---
title: "Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !"
description: "Je vous présente Chauffage Électrique Fil Pilote FR , une intégration Home Assistant 100 % locale spécialement conçue pour les radiateurs à fil pilote 6…"
image: /sujets/596-chauffage-electrique-fil-pilote-fr-enfin-une-integration-qui-parle-francais/images/og-partage.jpg
date: 2025-12-09
canonical_url: "https://forumdomotique.com/forums/topic/596-chauffage-%C3%A9lectrique-fil-pilote-fr-enfin-une-int%C3%A9gration-qui-parle-fran%C3%A7ais/"
last_modified_at: 2026-12-21
github_repo: chauffage
depot: chauffage
pdf: /sujets/596-chauffage-electrique-fil-pilote-fr-enfin-une-integration-qui-parle-francais/integration-chauffage.pdf
seo:
  title: "Chauffage Électrique Fil Pilote FR – intégration | XAV59213"
faq:
  - q: "Avec quels radiateurs et quels modules fonctionne l’intégration ?"
    a: "Avec les radiateurs électriques français à fil pilote. Le README cite le NodOn SIN-4-FP-21, Legrand et Delta Dore, des sondes Zigbee, et Zigbee2MQTT (relais `select`) ou ZHA (relais `climate`)."
  - q: "L’intégration a-t-elle besoin du cloud ?"
    a: "Non. Elle est décrite comme 100 % locale, sans aucun cloud."
  - q: "Quels ordres fil pilote sont envoyés aux radiateurs ?"
    a: "Les six ordres du fil pilote : Confort, Confort -1 °C, Confort -2 °C, Eco, Hors-gel et Arrêt. Le thermostat principal est virtuel et les envoie à tous les radiateurs équipés d’un relais."
  - q: "Comment ajouter plusieurs radiateurs ?"
    a: "On ajoute d’abord l’intégration pour créer le thermostat virtuel (sonde, calendrier, présence, fenêtres du salon, météo), puis on l’ajoute à nouveau pour chaque radiateur, avec son relais, sa sonde et la fenêtre de la pièce."
  - q: "Que se passe-t-il quand une fenêtre est ouverte ?"
    a: "Si la fenêtre du salon reste ouverte plus de 45 secondes, tous les radiateurs passent en mode fenêtre (Hors-gel par défaut, ou Eco ou Arrêt dans Configurer). Si elle est refermée avant 45 secondes, rien ne change. Une fenêtre ne fait que baisser l’ordre."
  - q: "L’intégration protège-t-elle contre la surchauffe ?"
    a: "Oui, depuis la version 3.1.54 : le thermostat central propose une consigne maximale de sécurité (23 °C) et une marge de surchauffe (2 °C). En cas de surchauffe pendant 3 minutes, l’arrêt est forcé et une notification est envoyée."
cas_usage:
  - titre: "Chauffer selon un calendrier et la présence"
    texte: "En mode Auto, un calendrier actif donne le mode Confort. Quand le nombre de personnes présentes (capteur choisi) est à zéro, les radiateurs passent en Eco."
  - titre: "Couper le chauffage hors saison"
    texte: "Depuis la version 3.1.59, une coupure automatique hors saison de chauffe (du 15 octobre au 15 avril par défaut) et selon la température extérieure moyenne sur 24 h (seuil de 16 °C par défaut) met le fil pilote à l’arrêt."
  - titre: "Comprendre les décisions de chaque radiateur"
    texte: "Chaque radiateur garde ses 200 dernières décisions, avec l’auteur du changement (utilisateur, automatisation, thermostat central ou système). La carte Lovelace Chauffage Fil Pilote regroupe thermostat, radiateurs, températures, fenêtres, piles et consommation."
---
<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/596-chauffage-%C3%A9lectrique-fil-pilote-fr-enfin-une-int%C3%A9gration-qui-parle-fran%C3%A7ais/">Lire et commenter sur Forum Domotique</a> · <a href="https://github.com/XAV59213/chauffage">Dépôt HACS : Chauffage Électrique Fil Pilote FR</a></p>


<section class="carousel photo-carousel" data-carousel data-lightbox aria-roledescription="carrousel" aria-label="Photos de l’article (8)" tabindex="0">
<div class="carousel-track" data-track>
<figure class="photo-slide" data-slide>
  <a href="images/IMG_6431.jpeg" data-full="images/IMG_6431.jpeg" data-alt="Photo 1 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !" aria-label="Agrandir la photo 1 : Photo 1 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !">
    <img src="images/IMG_6431.jpeg" alt="Photo 1 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !" loading="eager">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/carte-chauffage.jpg" data-full="images/carte-chauffage.jpg" data-alt="Photo 2 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !" aria-label="Agrandir la photo 2 : Photo 2 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !">
    <img src="images/carte-chauffage.jpg" alt="Photo 2 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/carte-gestion-chauffage-central.jpg" data-full="images/carte-gestion-chauffage-central.jpg" data-alt="La carte Gestion Chauffage Central dans Home Assistant" aria-label="Agrandir la photo 3 : La carte Gestion Chauffage Central dans Home Assistant">
    <img src="images/carte-gestion-chauffage-central.jpg" alt="La carte Gestion Chauffage Central dans Home Assistant" width="1410" height="2348" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/config-thermostat.jpg" data-full="images/config-thermostat.jpg" data-alt="Photo 4 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !" aria-label="Agrandir la photo 4 : Photo 4 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !">
    <img src="images/config-thermostat.jpg" alt="Photo 4 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/config-thermostat-2.jpg" data-full="images/config-thermostat-2.jpg" data-alt="Photo 5 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !" aria-label="Agrandir la photo 5 : Photo 5 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !">
    <img src="images/config-thermostat-2.jpg" alt="Photo 5 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/config-thermostat-3.jpg" data-full="images/config-thermostat-3.jpg" data-alt="Photo 6 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !" aria-label="Agrandir la photo 6 : Photo 6 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !">
    <img src="images/config-thermostat-3.jpg" alt="Photo 6 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/config-thermostat-4.jpg" data-full="images/config-thermostat-4.jpg" data-alt="Photo 7 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !" aria-label="Agrandir la photo 7 : Photo 7 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !">
    <img src="images/config-thermostat-4.jpg" alt="Photo 7 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/config-thermostat-5.jpg" data-full="images/config-thermostat-5.jpg" data-alt="Photo 8 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !" aria-label="Agrandir la photo 8 : Photo 8 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !">
    <img src="images/config-thermostat-5.jpg" alt="Photo 8 — Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !" loading="lazy">
  </a>
</figure>
</div>
<button type="button" class="carousel-nav" data-prev aria-label="Photo précédente">‹</button>
<button type="button" class="carousel-nav" data-next aria-label="Photo suivante">›</button>
<div class="carousel-dots" data-dots></div>
<div class="carousel-live" data-live aria-live="polite"></div>
<p class="carousel-hint">Faites défiler les photos, ou ouvrez-les pour les agrandir (si JavaScript est activé).</p>
</section>

# Chauffage Électrique Fil Pilote FR – Enfin une intégration qui parle français !

<div class="ha-callout info">
<p><strong>Mise à jour (état au 21 décembre 2026) :</strong> Chauffage Électrique Fil Pilote FR est désormais en version <a href="https://github.com/XAV59213/chauffage/releases/tag/v3.3.7"><strong>v3.3.7</strong></a>. L’intégration ajoute un <strong>panneau latéral « Chauffage »</strong> dans le menu gauche de Home Assistant (<code>electric-heater-panel</code>) avec suivi par période, courbes de températures, consommation, puissance, sondes et journal d’activité, ainsi que le correctif hors-gel de la v3.2.1. <a href="#mise-a-jour-21-decembre-2026">Voir le détail ci-dessous</a>.</p>
</div>


Salut la communauté 👋

Grosse mise à jour pour ce sujet ! Voici une présentation complète et à jour de **Chauffage Électrique Fil Pilote FR** 🔥, une intégration Home Assistant **100 % locale** pensée pour nos radiateurs électriques français à **fil pilote** : modules NodOn SIN-4-FP-21, Legrand, Delta Dore… avec des sondes de température Zigbee, via Zigbee2MQTT ou ZHA. Aucun cloud, aucun abonnement.

Depuis ma première présentation de décembre 2025, elle a énormément évolué, et elle fait maintenant partie de la **bibliothèque officielle de HACS**. Oubliez donc mon avertissement sur la v1.0.8 : la version actuelle est la [**v3.1.76**](https://github.com/XAV59213/chauffage/releases/tag/v3.1.76).

👉 **Le plus simple :** cliquez sur ce bouton. Un clic ouvre directement l’intégration dans votre HACS, et le dépôt est ajouté automatiquement :

![Ouvrir dans HACS](images/hacs_repository.svg)
<!-- source : https://my.home-assistant.io/badges/hacs_repository.svg -->

![La carte Chauffage Fil Pilote](images/carte-chauffage.jpg)
<!-- source : https://raw.githubusercontent.com/XAV59213/chauffage/main/docs/images/carte-chauffage.jpg -->

<a id="panneau-chauffage"></a>
### 🆕 Nouveau : le panneau Chauffage dans le menu de Home Assistant (v3.3.0)

Depuis la [**v3.3.0**](https://github.com/XAV59213/chauffage/releases/tag/v3.3.0), l’intégration s’installe aussi dans le **menu de gauche de Home Assistant**, sous l’icône d’un petit radiateur. Un clic suffit pour embrasser toute la maison d’un seul regard : les pièces qui chauffent, le temps de chauffe et la consommation du jour, les alertes (fenêtre ouverte, ordre non supporté), le thermostat central et chaque radiateur, que l’on peut ajuster sur place. Il s’appuie sur les nouveautés de la v3.2.2 : un Éco enfin régulé sur sa propre consigne, un mode Vacances avec garde-fou hors-gel, l’Arrêt en cas de fenêtre ouverte et une gestion plus fine de l’absence.

Il apparaît après la mise à jour par HACS et un redémarrage de Home Assistant.

![Le panneau Chauffage de Home Assistant : pièces en chauffe, consommation du jour, alertes, thermostat central et radiateurs par pièce](images/panneau-chauffage-menu-ha.jpg)
*Le panneau Chauffage, présenté ici avec des données d’exemple.*

### 🤔 Le fil pilote, c’est quoi au juste ?

La plupart des radiateurs électriques installés en France ont un petit fil supplémentaire, souvent noir ou gris : le **fil pilote**. En envoyant un signal sur ce fil, on dit au radiateur dans quel mode se mettre : **Confort, Confort -1 °C, Confort -2 °C, Éco, Hors-gel ou Arrêt**. C’est ce qu’on appelle les « 6 ordres ».

Pour piloter ce fil depuis Home Assistant, on ajoute un petit module (par exemple un NodOn SIN-4-FP-21 en Zigbee) derrière le radiateur. Le problème, c’est que les thermostats virtuels existants (Versatile Thermostat est génial, énorme respect à jmcollin78) ne parlent pas nativement ces ordres français. D’où cette intégration, taillée pour la France.

### 🧠 Comment ça fonctionne ?

L’idée est de tout piloter depuis **un seul thermostat central virtuel**, comme une molette unique pour toute la maison :

- 🎛️ le thermostat central envoie le bon ordre fil pilote à **tous les radiateurs**
- 🏠 chaque **pièce** a sa sonde de température, son module, et éventuellement son capteur de fenêtre
- 🗓️ en mode **Auto**, c’est votre **calendrier** de chauffe qui décide : Confort quand il est actif, un mode plus économique sinon
- 👨‍👩‍👧 **personne à la maison** → Éco automatiquement
- 🪟 **fenêtre ouverte** plus de 45 secondes → le radiateur de la pièce passe en Hors-gel (ou Éco, ou Arrêt, au choix), puis reprend dès qu’on referme
- ✋ un radiateur réglé à la main garde votre réglage, même après un redémarrage, jusqu’à ce que vous le remettiez en Auto

### ✨ Ce qui a changé depuis décembre 2025

La liste est longue (une centaine de versions !), alors voici l’essentiel :

- ✅ **Dans la bibliothèque HACS par défaut**
- 🎨 **Une carte Lovelace complète livrée avec l’intégration** : thermostat, radiateurs, températures des pièces, fenêtres, piles des capteurs, consommation et courbes de puissance. Aucune option obligatoire, tout est détecté automatiquement
- 🛡️ **Sécurités** : consigne maximale (23 °C par défaut), détection de **surchauffe** ou d’un radiateur qui chauffe alors qu’il devrait être coupé, avec arrêt forcé et notification
- 🍂 **Saison de chauffe** : coupure automatique hors saison (du 15 avril au 15 octobre par défaut) ou quand il fait doux dehors (moyenne sur 24 h au-dessus de 16 °C)
- ⚡ **Consommation** par radiateur et pour la maison, en utilisant le vrai compteur du module quand il existe
- 📜 **Historique des décisions** : pour chaque radiateur, on sait pourquoi il a changé de mode, et **qui** l’a demandé (vous, une automatisation, le thermostat central…)
- 🔧 Reconfiguration du thermostat et des radiateurs sans tout supprimer, diagnostics téléchargeables, alertes quand une sonde ou un module a disparu
- 🧪 Des tests automatisés à chaque modification

### 🛠️ Installation pas à pas (bibliothèque officielle HACS)

*Pour ceux qui débutent : HACS, c’est un peu le « magasin d’applications » communautaire de Home Assistant. Il permet d’installer et de mettre à jour en quelques clics des intégrations qui ne sont pas fournies d’origine. S’il n’est pas encore installé chez vous, le guide officiel est ici :* [*https://hacs.xyz/docs/use/*](https://hacs.xyz/docs/use/)

L’intégration fait partie de la **bibliothèque HACS par défaut** : plus besoin d’ajouter un dépôt personnalisé.

**Le plus rapide :** un clic sur ce bouton ouvre directement l’intégration dans votre HACS, et le dépôt est ajouté automatiquement :

![Ouvrir dans HACS](images/hacs_repository.svg)
<!-- source : https://my.home-assistant.io/badges/hacs_repository.svg -->

**Ou à la main :**

1. Dans Home Assistant, ouvrez **HACS** dans le menu de gauche
2. Tapez **Chauffage Électrique Fil Pilote FR** dans la barre de recherche
3. Ouvrez la fiche, puis cliquez sur **Télécharger**
4. Redémarrez Home Assistant (**Paramètres > Système > bouton ⏻ en haut à droite > Redémarrer**)
5. Allez dans **Paramètres > Appareils et services > + Ajouter une intégration**, et cherchez **Chauffage Électrique Fil Pilote FR**

⚠️ Petite subtilité qui piège souvent au début : HACS ne fait que **télécharger les fichiers**. Ce sont les étapes 4 et 5 qui créent réellement l’intégration et ses entités. Si vous ne voyez qu’une entité `update.…` après l’installation, c’est normal : c’est HACS qui surveille les mises à jour, il reste juste l’étape 5.

⚠️ Il faut Home Assistant **2025.1** ou plus récent.

Raccourci pour l’étape 5 : <https://my.home-assistant.io/redirect/config_flow_start/?domain=electric_heater>

### ⚙️ Configuration : deux étapes à bien comprendre

C’est la partie qui pose le plus de questions, alors je détaille. On ajoute l’intégration **plusieurs fois** :

1. **Une première fois pour créer le thermostat central.** L’assistant vous demande la sonde de référence, le calendrier de chauffe, le capteur de présence (par exemple le nombre de personnes à la maison), les fenêtres du salon et la météo.
2. **Puis une fois par radiateur.** Pour chaque pièce, vous refaites **+ Ajouter une intégration > Chauffage Électrique Fil Pilote FR**, et vous choisissez cette fois le module fil pilote du radiateur, la sonde de la pièce et, si vous en avez un, le capteur de fenêtre.

![Configuration du thermostat virtuel](images/config-thermostat.jpg)
<!-- source : https://raw.githubusercontent.com/XAV59213/chauffage/main/docs/images/config-thermostat.jpg -->

![Configuration, suite](images/config-thermostat-2.jpg)
<!-- source : https://raw.githubusercontent.com/XAV59213/chauffage/main/docs/images/config-thermostat-2.jpg -->

![Configuration, étape 3](images/config-thermostat-3.jpg)
<!-- source : https://raw.githubusercontent.com/XAV59213/chauffage/main/docs/images/config-thermostat-3.jpg -->

![Configuration, étape 4](images/config-thermostat-4.jpg)
<!-- source : https://raw.githubusercontent.com/XAV59213/chauffage/main/docs/images/config-thermostat-4.jpg -->

![Configuration, étape 5](images/config-thermostat-5.jpg)
<!-- source : https://raw.githubusercontent.com/XAV59213/chauffage/main/docs/images/config-thermostat-5.jpg -->

Tout se modifie ensuite via **Configurer** sur l’intégration. Le module peut être une entité `select` (Zigbee2MQTT) ou `climate` (ZHA).

### 🎨 Ajouter la carte

Voici à quoi ressemble la carte une fois ajoutée au tableau de bord :

<figure class="apercu-carte">
  <a href="images/carte-gestion-chauffage-central.jpg">
    <picture>
      <source type="image/webp" srcset="images/carte-gestion-chauffage-central.webp">
      <img src="images/carte-gestion-chauffage-central.jpg" alt="La carte Gestion Chauffage Central dans Home Assistant, avec le thermostat, les personnes présentes, l’alerte de détecteur de fenêtre et la liste des radiateurs" width="1410" height="2348" loading="lazy" decoding="async">
    </picture>
  </a>
  <figcaption>La carte Gestion Chauffage Central dans Home Assistant</figcaption>
</figure>

**Tableau de bord > Modifier > Ajouter une carte**, puis cherchez **« Chauffage Fil Pilote »**. En YAML, une seule ligne suffit :

```plaintext
type: custom:electric-heater-card
```

Chaque bloc (thermostat, radiateurs, températures, fenêtres, piles, consommation, puissances) peut ensuite être masqué dans l’éditeur visuel.

### 💬 @wibip, pour ta question de mai

Désolé pour le délai ! Le thermostat central se crée à la première étape décrite ci-dessus : après l’installation via HACS et un redémarrage, **Paramètres > Appareils et services > + Ajouter une intégration > Chauffage Électrique Fil Pilote FR**. Ensuite, on ajoute l’intégration une fois de plus pour chaque radiateur. Dis-moi si ça coince.

### 📚 Documentation

Le dépôt contient un wiki complet en français : [Configuration](https://github.com/XAV59213/chauffage/blob/main/wiki/Configuration.md), [Fonctionnement](https://github.com/XAV59213/chauffage/blob/main/wiki/Fonctionnement.md), [Carte](https://github.com/XAV59213/chauffage/blob/main/wiki/Carte.md), [Dépannage](https://github.com/XAV59213/chauffage/blob/main/wiki/Depannage.md).


---

<a id="mise-a-jour-21-decembre-2026"></a>
## Mise à jour (21 décembre 2026) : panneau latéral Chauffage (version v3.3.7) et correctifs récents

Depuis la version **v3.3.0** (21 décembre 2026), l’intégration enregistre automatiquement un **panneau latéral « Chauffage »** dans la barre gauche de Home Assistant (composant `electric-heater-panel`, chemin `/chauffage`, icône `mdi:radiator`), via `panel_custom`. Aucune ressource Lovelace ni configuration YAML n’est nécessaire.

<figure class="apercu-carte">
  <a href="images/panneau-chauffage.png">
    <picture>
      <source type="image/webp" srcset="images/panneau-chauffage.webp">
      <img src="images/panneau-chauffage.png" alt="Panneau latéral Chauffage dans le menu gauche de Home Assistant : vue globale, thermostat central, grille des radiateurs, courbes de température, consommation, puissance, sondes, répartition et journal d’activité" width="1280" height="3152" loading="lazy" decoding="async">
    </picture>
  </a>
  <figcaption>Le panneau latéral « Chauffage » en version v3.3.5+ (données d’exemple issues du dépôt GitHub XAV59213/chauffage)</figcaption>
</figure>

### Ce qu’apporte le panneau latéral

Compatible thème clair/sombre et responsive mobile/PC, le panneau s’appuie directement sur les statistiques longue durée de Home Assistant (`recorder/statistics_during_period`), sans dépendance externe :

- **Vue globale et barre « Période »** : pièces en chauffe, temps de chauffe, consommation et alertes actives (fenêtres ouvertes, sondes indisponibles, surchauffe, détecteur instable, ordre fil pilote non supporté). La barre Période en haut (**Aujourd’hui / 7 jours / 30 jours / 12 mois**) pilote les indicateurs, les tuiles radiateurs et la répartition.
- **Un onglet par bâtiment** : thermostat central interactif (mode, préréglage, consigne), interrupteur **Mode Vacances** avec date de fin facultative, présence, calendrier et saison.
- **Grille des radiateurs** : température, consigne, ordre fil pilote réel, `motif_ordre`, temps de chauffe, consommation de la période, alertes et contrôles rapides.
- **Températures des pièces** (v3.3.5) : une courbe par pièce avec consigne en pointillés sur 24 h, moyenne et bande min/max sur 7 jours, 30 jours ou 12 mois, légende cliquable et bascule Température / Humidité.
- **Consommation et puissance par radiateur** (v3.3.5) : temps de chauffe et kWh par pièce (compteur réel ou estimation, ligne Total), et mini-cartes de puissance instantanée en W avec courbe de la période lorsque le compteur lié expose un capteur de puissance.
- **Sondes** (v3.3.5) : température, humidité et niveau de pile de la sonde de chaque pièce, mise en évidence en cas d’indisponibilité.
- **Répartition & Historique** (v3.3.3) : consommation et temps de chauffe par pièce et par bâtiment, graphique dans le temps et vue **Par année** (années civiles disponibles, avec détail par pièce et par bâtiment).
- **Journal d’activité** (v3.3.3) : événements des 7 derniers jours (changements de mode, décisions fil pilote et motif, fenêtres, absence, mode Vacances), filtrables par bâtiment ou par radiateur.

### Activation et options

Le panneau est **activé par défaut** dès la mise à jour via HACS et le redémarrage de Home Assistant. Ses options se règlent sur le thermostat central dans **Paramètres > Appareils et services > Chauffage Électrique Fil Pilote FR > Configurer** :

```text
Paramètres > Appareils et services > Chauffage Électrique Fil Pilote FR > Configurer (thermostat central)
  - panel_enabled    : afficher ou masquer le panneau latéral (activé par défaut)
  - panel_title      : titre dans le menu gauche (par défaut : "Chauffage")
  - panel_admin_only : réserver aux administrateurs (désactivé par défaut)
```

### Nouveautés et correctifs datés

- **21 décembre 2026 — [v3.3.7](https://github.com/XAV59213/chauffage/releases/tag/v3.3.7)** : correctif sur « Conso aujourd’hui » (le total cumulé du bâtiment ne baisse plus pendant un redémarrage, évitant une fausse remise à zéro dans les statistiques ; le panneau utilise les capteurs du jour pour Aujourd’hui et la somme des compteurs des pièces pour 7 jours, 30 jours, 12 mois et Par année).
- **21 décembre 2026 — [v3.3.0](https://github.com/XAV59213/chauffage/releases/tag/v3.3.0) à [v3.3.5](https://github.com/XAV59213/chauffage/releases/tag/v3.3.5)** : lancement du panneau latéral « Chauffage », puis ajout de la barre Période, de « Répartition & Historique » (avec vue Par année), du Journal d’activité et des blocs Températures/Humidité des pièces, Consommation par radiateur, Puissance des radiateurs et Sondes.
- **21 décembre 2026 — [v3.2.2](https://github.com/XAV59213/chauffage/releases/tag/v3.2.2)** : Éco régulé sur sa consigne (`regulate_eco`), Mode Vacances par bâtiment avec date de fin et garde-fou hors-gel à 7 °C, prise en charge des entités `person` et `group` pour l’absence avec délai `away_delay`, repli automatique vers Confort si un relais ne gère pas Confort-1 / Confort-2, et attribut de diagnostic `motif_ordre`.
- **18 décembre 2026 — [v3.2.1](https://github.com/XAV59213/chauffage/releases/tag/v3.2.1)** : correctif en mode hors-gel — une chauffe destinée à maintenir la pièce autour de 7,5 °C n’est plus signalée comme « le radiateur n’obéit pas au fil pilote » et ne force plus l’arrêt ; l’alerte reste active si la pièce est nettement au-dessus de la consigne hors-gel.

### 🔗 Liens

- Dépôt GitHub : <https://github.com/XAV59213/chauffage>
- Dernière version (v3.1.76) : <https://github.com/XAV59213/chauffage/releases/tag/v3.1.76>
- Signaler un bug ou proposer une idée : <https://github.com/XAV59213/chauffage/issues>

Vos retours, idées et remontées de bugs sont les bienvenus, ici ou sur GitHub 😉

Bonne domotique ! 🏠  
Xavier (XAV59213)
