---
title: "Spook 6.2.0 : VS Code, historique, météo prévue et un panneau plus large sur grand écran"
short_title: "Spook 6.2.0 : les nouveautés"
description: "Spook 6.2.0 pour Home Assistant : l’extension VS Code, les conditions d’historique et de météo prévue, les nouvelles réparations, Matter, la compatibilité avec Home Assistant 2027.1 et la contribution de XAV59213 au panneau."
image: /contenus/actualites/spook-6-2-0-nouveautes-contribution-panneau/images/couverture-spook-6-2-0.jpg
cover_alt: "Couverture : « Spook 6.2.0, les nouveautés », avec le fantôme de Spook et un panneau qui s’élargit sur grand écran"
date: 2026-12-28
section: actualites
tags:
  - domotique
  - home-assistant
  - spook
  - hacs
seo:
  title: "Spook 6.2.0 : nouveautés et contribution au panneau | XAV59213"
  type: NewsArticle
related:
  - /contenus/guides/spook-home-assistant-reparations-actions/article.html
---

<p class="ha-kicker">Actualité · Spook · Home Assistant</p>

# Spook 6.2.0 : VS Code, historique, météo prévue et un panneau plus large sur grand écran

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/couverture-spook-6-2-0-640.webp 640w, images/affichage/couverture-spook-6-2-0-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/couverture-spook-6-2-0-1200.jpg" srcset="images/affichage/couverture-spook-6-2-0-640.jpg 640w, images/affichage/couverture-spook-6-2-0-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Couverture : « Spook 6.2.0, les nouveautés », avec le fantôme de Spook et un panneau qui s’élargit sur grand écran" width="1200" height="630" loading="eager" decoding="async" fetchpriority="high">
  </picture>
  <figcaption>Spook 6.2.0, publié le 28 décembre 2026. <span class="credit">Visuel : XAV59213. Logo de Spook : Franck Nijhof, licence MIT</span></figcaption>
</figure>

Le **28 décembre 2026**, Franck Nijhof (frenck) a publié **Spook 6.2.0**, une nouvelle version de son intégration personnalisée pour Home Assistant. Elle apporte une extension pour Visual Studio Code, des conditions qui interrogent l’historique et les prévisions météo, de nouvelles réparations, la surveillance des appareils Matter hors ligne, et plusieurs corrections pour préparer l’arrivée de Home Assistant 2027.1.

Cette version a aussi une petite particularité pour le site : **XAV59213 fait partie des contributeurs**. Sa proposition de modification, la [pull request n° 3424](https://github.com/frenck/spook/pull/3424), permet au panneau de Spook d’utiliser davantage la largeur des grands écrans.

<div class="ha-callout" markdown="1">
**En bref**

- **La version** : Spook 6.2.0, publiée le 28 décembre 2026 sur GitHub, après la 6.1.0 du 18 décembre.
- **Spook pour VS Code** : une extension pour modifier automatisations, scripts, scènes et tableaux de bord dans VS Code, sans SSH ni partage de fichiers.
- **L’historique** : quatre conditions (A été, Temps passé, Combien de fois, Dernière fois) et une condition sur les chiffres d’un capteur (Historique des valeurs).
- **La météo prévue** : huit déclencheurs et huit conditions qui regardent les prévisions, plus une action qui cherche un créneau sec.
- **Les réparations** : Spook signale les parties d’automatisation qui ne peuvent jamais fonctionner et les paramètres qui ne font rien.
- **Matter** : les appareils Matter hors ligne sont signalés, comme ceux en Zigbee et en Z-Wave.
- **Home Assistant 2027.1** : plusieurs corrections gardent Spook fonctionnel avec la prochaine version de Home Assistant.
- **La contribution de XAV59213** : sur un écran de 1 920 px, le contenu du panneau passe de 920 à 1 440 px de large.
</div>

## Sommaire

- Spook, en quelques mots
- Spook arrive dans VS Code
- Des conditions qui connaissent l’historique
- L’historique des valeurs d’un capteur
- Des déclencheurs et des conditions qui regardent la météo prévue
- Des réparations pour ce qui ne peut jamais marcher
- Matter, et des réparations que l’on peut ignorer
- Les corrections importantes, dont la compatibilité avec Home Assistant 2027.1
- La contribution de XAV59213 : un panneau plus large sur grand écran
- L’avis de XAV59213
- Sources

## Spook, en quelques mots

Spook est une **intégration personnalisée** pour Home Assistant, créée par Franck Nijhof (frenck). Elle est gratuite et sous licence MIT. Elle repère ce qui ne fonctionne plus dans une installation (une entité supprimée, un appareil injoignable, un service disparu) et le signale dans les **Corrections** de Home Assistant. Elle ajoute aussi des actions, des déclencheurs, des conditions, un panneau dans la barre latérale avec un score de santé de la maison, et la vue **X-ray** qui dessine la maison pièce par pièce.

Si tu découvres Spook, mon [guide Spook : voir ce qui ne fonctionne plus dans Home Assistant]({{ '/contenus/guides/spook-home-assistant-reparations-actions/article.html' | relative_url }}) explique l’installation, les réparations et les actions, avec mon retour d’expérience.

Comme toujours avec Spook, il s’agit d’une intégration personnalisée, qui n’est ni faite ni prise en charge par le projet Home Assistant. Une sauvegarde avant une mise à jour reste une bonne habitude.

## Spook arrive dans VS Code

La grande nouveauté mise en avant par frenck, c’est **Spook for Home Assistant**, une extension pour **Visual Studio Code**. Elle s’adresse à ceux qui préfèrent un éditeur de code à l’interface de Home Assistant.

D’après les notes de version et la description de la modification, voici ce qu’elle permet :

- **Se connecter sans SSH ni partage de fichiers** : on indique l’adresse de son Home Assistant, on se connecte, et on retrouve ses fichiers, y compris les automatisations, scripts, scènes et tableaux de bord créés dans l’interface.
- **Modifier en YAML** une automatisation, un script, une scène ou un tableau de bord, avec la complétion, la validation et la mise en forme adaptées à la maison connectée. Une sauvegarde est refusée si l’élément a été modifié entre-temps dans Home Assistant.
- **Voir le vrai tableau de bord à côté de son YAML** : on peut y déplacer, modifier ou ajouter une carte, et le YAML suit.
- **Comprendre ce qui s’est passé** : valeurs en direct, exécutions enregistrées, points d’arrêt. On peut demander pourquoi une automatisation s’est lancée, ou ne s’est pas lancée.
- **Retrouver où une entité est utilisée** dans toute la maison, et la renommer partout en une fois.
- **Lire les journaux** de Home Assistant, des applications et du système, avec un lien depuis une ligne vers l’élément concerné.

L’extension fonctionne aussi depuis l’application **Studio Code Server**. Et pour ceux qui utilisent une IA, GitHub Copilot dans VS Code reçoit les connaissances et les outils de Spook pour Home Assistant : le YAML proposé est présenté sous forme de différences avant d’être appliqué.

Pour l’installer, cherche **Spook for Home Assistant** dans les extensions de VS Code, ou suis la [page d’installation officielle](https://spook.boo/vscode-installation).

## Des conditions qui connaissent l’historique

Jusqu’ici, une question comme « la porte a-t-elle été ouverte dans la dernière heure ? » demandait un assistant ou un modèle (template). Spook 6.2.0 ajoute **quatre conditions** qui lisent l’historique des entités, sans modèle ni assistant supplémentaire. Elles acceptent une cible : des entités, des appareils, des pièces, des étages ou des étiquettes.

| Condition (nom en français) | Ce qu’elle vérifie |
| --- | --- |
| **A été** | L’entité a-t-elle été dans un état donné à un moment de la période ? |
| **Temps passé** | A-t-elle passé au moins, ou moins de, telle durée dans cet état ? |
| **Combien de fois** | Est-elle passée dans cet état au moins, ou au plus, tant de fois ? |
| **Dernière fois** | La dernière fois qu’elle était dans cet état remonte-t-elle à plus, ou moins, de tant de temps ? |

La période se choisit de deux façons : **dans les dernières** minutes, heures ou jours, ou sur une **période** comme aujourd’hui, hier, cette semaine, la semaine dernière, ce mois-ci, le mois dernier ou cette année.

Quelques exemples d’usage dans une automatisation :

- Ne lancer le rappel de fermeture que si la porte arrière **a été** ouverte aujourd’hui.
- Vérifier que le chauffage a fonctionné **moins de** 2 heures aujourd’hui.
- Savoir si le lave-vaisselle a tourné au moins une fois dans les 3 derniers jours.

Deux détails comptent. D’abord, **« inconnu » n’est pas « non »** : si l’historique ne peut pas répondre (pas d’enregistreur, entité exclue, période plus ancienne que la durée de conservation), la condition signale une erreur au lieu de répondre faux. Ensuite, une action **Historique** (`spook.history`) et un outil pour les agents IA donnent les quatre réponses d’un coup.

## L’historique des valeurs d’un capteur

La condition **Historique des valeurs** (`spook.value_history`) fait la même chose pour les **chiffres** d’un capteur : la température la plus haute aujourd’hui, la pluie de la semaine, plus chaud qu’hier à la même heure, plus de puissance que la semaine dernière.

On choisit ce que l’on compare :

- **le plus haut**, **le plus bas** ou **la moyenne** d’un capteur qui mesure ;
- **la consommation**, c’est-à-dire l’évolution d’un compteur ;
- une **comparaison** facultative avec un jour plus tôt, une semaine plus tôt, un an plus tôt ou juste avant ;
- un **seuil** : au-dessus, en dessous, entre ou en dehors, avec un nombre ou une autre entité.

Elle s’appuie sur les **statistiques à long terme** de l’enregistreur, par pas de 5 minutes. Comme elles sont conservées sans limite de durée, une comparaison avec l’année précédente est possible. Une période en cours est comparée à la même partie de la période précédente : aujourd’hui jusqu’à maintenant, avec la même partie d’hier.

Exemple : prévenir quand la consommation électrique de la journée dépasse celle de la même journée la semaine dernière. Une action et un outil IA du même nom donnent aussi ces chiffres.

## Des déclencheurs et des conditions qui regardent la météo prévue

Troisième nouveauté de cette série : **Météo attendue**. Spook ajoute **huit déclencheurs et huit conditions**, portant les mêmes noms :

- **Pluie attendue**, **Neige attendue**, **Orage attendu** ;
- **Température attendue**, **Vent attendu**, **UV attendus** ;
- **Période sèche attendue** ;
- **Météo attendue**, pour les autres valeurs des prévisions (humidité, couverture nuageuse, point de rosée, pression, température ressentie, probabilité de précipitations).

On choisit **quand** regarder : dans les prochaines heures, aujourd’hui, cette nuit ou demain. Les seuils de température et de vent gardent leur unité, et les prévisions sont converties si besoin.

Exemples :

- Déclencher une notification quand les prévisions annoncent une température **sous 0 °C** cette nuit, pour protéger les plantes ou les canalisations.
- Ne pas ouvrir l’arrosage si de la **pluie est attendue** aujourd’hui.
- Rentrer le store quand un **vent** fort est prévu.

Une action, **Trouver un créneau météo** (`spook.find_weather_window`), cherche la première période assez longue sans pluie, avec éventuellement une température et un vent limites. Les notes de version citent l’exemple du moment où le linge peut être étendu dehors.

## Des réparations pour ce qui ne peut jamais marcher

Certaines erreurs se chargent sans rien dire, mais ne fonctionnent jamais. Spook 6.2.0 les remonte désormais dans les **Corrections**, pour que ceux qui n’utilisent ni les outils IA ni l’éditeur les voient aussi. Il y a une réparation par automatisation, script ou scène concerné, avec la liste de ce qui a été trouvé. Il n’y a pas de bouton de correction : la réparation indique quoi changer et renvoie vers l’éditeur.

**Parties qui ne peuvent jamais fonctionner** :

- une étape demande une réponse à une action qui n’en donne pas, ou appelle une action qui ne donne qu’une réponse sans la récupérer ;
- un déclencheur ou une condition d’état numérique a une borne « au-dessus » supérieure ou égale à la borne « en dessous » ;
- une action de lumière utilise `color_temp` ou `kelvin`, retirés dans Home Assistant 2026.3.

**Paramètres qui ne font rien** :

- `max` avec le mode single ou restart, ou `max_exceeded` avec restart ;
- `continue_on_timeout` sur une attente qui n’a pas de délai (`timeout`).

Quand l’automatisation vient d’un blueprint et que le problème est dans le blueprint lui-même, Spook crée une réparation à part qui nomme le blueprint et conseille de le mettre à jour ou de demander à son auteur.

## Matter, et des réparations que l’on peut ignorer

- **Matter** : proposé par @Jump-333, ce changement permet à Spook de repérer les **appareils Matter hors ligne**, comme il le faisait déjà pour Zigbee et Z-Wave. Le contrôle « Appareils Zigbee, Z-Wave et Matter hors ligne » compte désormais aussi pour le score de santé.
- **Réparations à ignorer** : proposé par @moryoav, le nouveau réglage `fixable: false` de l’action `repairs.create` affiche **Ignorer** au lieu de **Soumettre**. C’est utile pour une alerte que l’on sait normale, par exemple un appareil qui se met en veille et passe hors ligne.
- **Déclencheur de réparation créée** : proposé par @TheTarry, `spook.repair_issue_created` donne maintenant les valeurs qui remplissent le texte de la réparation (`trigger.translation_placeholders`).

## Les corrections importantes, dont la compatibilité avec Home Assistant 2027.1

Home Assistant 2027.1, la prochaine version mensuelle, modifie plusieurs fonctionnements internes dont Spook se sert. Cette version prépare le terrain :

- **Z-Wave JS** : les actions Z-Wave JS de Spook visant une cible échouaient sur Home Assistant 2027.1. Spook détecte maintenant la version installée et appelle la bonne forme.
- **Énergie et éditeurs** : Home Assistant 2027.1 range les réglages d’énergie autrement et déplace l’enregistrement des automatisations, scripts et scènes. Sans correction, 53 modules de Spook ne se chargeaient plus sur la version de développement, et la réparation liée à l’énergie ne pouvait plus vérifier.
- **Exécuter maintenant, Thread et aide de l’éditeur** : ces trois parties continuaient de casser sur 2027.1 et fonctionnent de nouveau, tout en restant compatibles avec 2026.12.

D’autres corrections utiles au quotidien :

- **X-ray** ne prend plus les parties d’un appareil pour un hub, place une partie dans la pièce de l’appareil dont elle fait partie, et ne signale plus comme injoignables les appareils exclus de Spook.
- **Le panneau** s’affiche en sombre avec un thème sombre qui n’a pas de modes, et **Safari** affiche l’icône d’onglet de Spook.
- **Entité renommée** : quand une entité renommée est désignée par son identifiant de registre, Spook explique maintenant qu’il suffit de recharger l’automatisation, au lieu de proposer un remplacement qui ne convient pas.
- **Démarrage et blueprints** : Spook fait moins de travail au démarrage, et ne relit un fichier de blueprint que si son texte a changé.

## La contribution de XAV59213 : un panneau plus large sur grand écran

La [pull request n° 3424](https://github.com/frenck/spook/pull/3424), « Let the panel use more of the width on large screens » (laisser le panneau utiliser plus de largeur sur les grands écrans), a été ouverte par **XAV59213** le 27 décembre 2026 et fusionnée par frenck le même jour, à 23 h 26 (heure de Paris). Elle figure dans la version 6.2.0, dans la rubrique des améliorations.

**Le problème.** Sur un écran d’ordinateur de 1 920 px, le contenu du panneau de Spook restait dans une colonne centrée de **920 px**, et environ la moitié de l’écran restait vide de chaque côté.

**Ce qui change.** La limite de 920 px est conservée, mais elle s’élargit avec la taille de l’écran, pour la barre d’onglets et pour le contenu, qui restent alignés :

| Largeur de l’écran | Avant | Après |
| --- | --- | --- |
| Moins de 1 280 px (téléphone, tablette, petite fenêtre) | 920 px au plus | inchangé |
| De 1 280 à 1 535 px | 920 px | 1 200 px |
| 1 536 px et plus | 920 px | 1 440 px |

Sur la vue d’ensemble, les six angles de la section **« Comment je vois votre maison »** passent de trois colonnes à **une seule rangée de six** à partir de 1 536 px. La largeur gagnée sert donc aux tuiles, au lieu de les étirer. Quand six noms longs se partagent une rangée, ils peuvent passer sur plusieurs lignes.

La vue **X-ray** n’est pas modifiée : elle utilisait déjà toute la place disponible.

D’après la description de la modification, les vérifications du projet (lint, typage, tests et construction) passent, et le panneau a été mesuré dans Chrome à plusieurs largeurs, de 420 à 1 920 px. La modification touche deux fichiers du panneau, avec 10 lignes ajoutées et 5 retirées.

Liens : [la pull request n° 3424](https://github.com/frenck/spook/pull/3424) et [les notes de version de Spook 6.2.0](https://github.com/frenck/spook/releases/tag/v6.2.0).

## L’avis de XAV59213

<blockquote><p>« Très fière d’avoir participé, même pour 10 lignes de code. Félicitations à Franck, très belle intégration. »</p><p>— XAV59213</p></blockquote>

## Sources

- [Spook 6.2.0 sur GitHub : notes de version](https://github.com/frenck/spook/releases/tag/v6.2.0)
- [Pull request n° 3424 : Let the panel use more of the width on large screens](https://github.com/frenck/spook/pull/3424)
- [Pull request n° 3309 : conditions Historique](https://github.com/frenck/spook/pull/3309)
- [Pull request n° 3316 : Historique des valeurs](https://github.com/frenck/spook/pull/3316)
- [Pull request n° 3326 : Météo attendue](https://github.com/frenck/spook/pull/3326)
- [Pull request n° 3348 : Spook for VS Code](https://github.com/frenck/spook/pull/3348)
- [Pull request n° 3402 : parties qui ne peuvent jamais fonctionner](https://github.com/frenck/spook/pull/3402)
- [Pull request n° 3383 : Matter dans Spook](https://github.com/frenck/spook/pull/3383)
- [Pull request n° 3325 : réparations que l’on peut ignorer](https://github.com/frenck/spook/pull/3325)
- [Pull requests n° 3298](https://github.com/frenck/spook/pull/3298), [n° 3409](https://github.com/frenck/spook/pull/3409) et [n° 3441](https://github.com/frenck/spook/pull/3441) : compatibilité avec Home Assistant 2027.1
- [Blog de Spook : Spook for Home Assistant dans VS Code](https://spook.boo/blog/home-assistant-vs-code)
- [Documentation de Spook : installation de l’extension VS Code](https://spook.boo/vscode-installation)

**Crédit visuel** : couverture réalisée pour cet article. Logo de Spook : Franck Nijhof, licence MIT. Aucune capture d’un autre site n’est reprise.

**À lire aussi sur le site** : mon [guide Spook : voir ce qui ne fonctionne plus dans Home Assistant]({{ '/contenus/guides/spook-home-assistant-reparations-actions/article.html' | relative_url }}).
