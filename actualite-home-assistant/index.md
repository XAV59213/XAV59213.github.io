---
title: "Actualité Home Assistant : toutes les mises à jour 2025 et 2026 expliquées en français"
description: "Chaque version mensuelle de Home Assistant expliquée en français par XAV59213 : nouveautés, intégrations, breaking changes et conseils de mise à jour."

image: /actualite-home-assistant/home-assistant-2026-12/images/cover.png
date: 2026-12-02
permalink: /actualite-home-assistant/
seo:
  title: "Actualité Home Assistant 2026 : chaque version en français"
  type: CollectionPage
---

# Actualité Home Assistant

<p class="section-lead">Chaque mois, Home Assistant publie une nouvelle version. Ici, chacune est <strong>expliquée en français</strong> : ce qui change vraiment, comment s’en servir pas à pas, les nouvelles intégrations et les <strong>points à vérifier avant de mettre à jour</strong>. Toutes les informations proviennent des notes de version officielles, citées et liées dans chaque article.</p>

{% assign releases_all = site.pages | where: "section", "actualite-ha" | sort: "date" | reverse %}
{% assign releases = releases_all | where_exp: "p", "p.version contains '2026.'" %}
{% assign releases_2025 = releases_all | where_exp: "p", "p.version contains '2025.'" %}

{% include ha-hero.html items=releases label="Les dernières versions de Home Assistant" %}

## Toutes les versions de 2026

{% include ha-cards.html items=releases label="Toutes les versions de 2026" %}

## Toutes les versions de 2025

<p class="section-lead">L’année 2025 de Home Assistant, version par version : sauvegardes automatiques, tableaux de bord par pièce, arrivée d’AI Task, nouveau tableau de bord Home, et pour finir Labs en décembre. Chaque article reprend les notes officielles et détaille les versions correctives.</p>

{% include ha-cards.html items=releases_2025 label="Toutes les versions de 2025" carousel=true %}

<p class="ha-note">📰 À relire aussi : <a href="{{ '/contenus/actualites/home-assistant-2025-12-labs-tableau-de-bord-energie/article.html' | relative_url }}">mon actualité sur la 2025.12, ses Labs et son tableau de bord énergie</a>, publiée fin novembre 2025.</p>

<p class="ha-note">💡 Avant chaque mise à jour : faites une <strong>sauvegarde complète</strong> (Paramètres › Système › Sauvegardes) et lisez la rubrique « Breaking changes » de l’article. Les versions correctives (.1, .2…) sortent généralement chaque semaine du mois : attendre la première d’entre elles est souvent un bon réflexe.</p>
