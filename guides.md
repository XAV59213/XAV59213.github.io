---
title: "Guides"
description: "Guides Home Assistant pas à pas de XAV59213 : bien démarrer, fil pilote NodOn, Zigbee sans neutre, SLZB-MR4U, Freebox Homexa, Music Assistant et sauvegardes."
image: /assets/images/og-default.png
date: 2026-11-20
permalink: /guides/
seo:
  title: "Guides Home Assistant pas à pas en français | XAV59213"
  type: CollectionPage
---

# Guides

<p class="section-lead">Des pas à pas pour installer, configurer et sauvegarder sa maison connectée. Le <strong>guide à la une</strong> est le plus récent, sauf choix contraire dans l’entête de l’article.</p>

{% assign guides = site.pages | where: "section", "guides" | sort: "date" | reverse %}
{% assign guides_feat = guides | where: "featured", true %}
{% if guides_feat.size > 0 %}
  {% assign guide_une = guides_feat | first %}
{% else %}
  {% assign guide_une = guides | first %}
{% endif %}
{% include featured-une.html une=guide_une label="Guide à la une" button="Lire le guide" %}

## Derniers guides

{% include item-cards.html items=guides label="Derniers guides" filters=true %}

## Autres guides publiés sur le forum

Le [guide utilisateur Freebox Homexa]({{ '/contenus/guides/guide-utilisateur-freebox-homexa/article.html' | relative_url }}) est désormais dans la rubrique ci-dessus. L’[archive du sujet 4008]({{ '/sujets/4008-guide-utilisateur-freebox-homexa-de-linstallation-a-lutilisation-v28824/messages.html' | relative_url }}) reste disponible.

Le guide [Connecter son imprimante 3D à Home Assistant avec OctoPrint]({{ '/contenus/guides/connecter-imprimante-3d-home-assistant-octoprint/article.html' | relative_url }}) est également publié ci-dessus. L’[archive du sujet 620]({{ '/sujets/620-connecter-son-imprimante-3d-a-home-assistant-avec-octoprint-sur-raspberry-pi-mon/messages.html' | relative_url }}) reste disponible.

Le guide [Intégrer ResMed myAir CPAP dans Home Assistant]({{ '/contenus/guides/integrer-resmed-myair-cpap-home-assistant/article.html' | relative_url }}) est également publié ci-dessus. L’[archive du sujet 489]({{ '/sujets/489-integrer-resmed-myair-cpap-dans-home-assistant/messages.html' | relative_url }}) reste disponible.

Quelques autres tutoriels rédigés directement dans un sujet du forum :

- [Ajouter la musique du disque Freebox à Music Assistant]({{ '/sujets/618-comment-ajouter-la-musique-stockee-sur-le-disque-dur-de-votre-freebox-a-music-as/messages.html' | relative_url }})

Voir aussi les [actualités]({{ '/actualites/' | relative_url }}).
