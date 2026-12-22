---
title: "Mes intégrations GitHub / HACS"
description: "Mes intégrations Home Assistant sur HACS : Freebox Homexa, chauffage fil pilote, SMS Free Mobile, jours fériés, saints du jour, Lune, Starship, piscine et Nuki Accès XA."

image: /assets/images/og-default.png
last_modified_at: 2026-12-21
permalink: /mes-integrations/
seo:
  title: "Intégrations Home Assistant HACS en français | XAV59213"
  type: CollectionPage
---

# Mes intégrations GitHub / HACS

<p class="section-lead">Ici se trouvent uniquement les <strong>dépôts et présentations d’intégrations</strong> que je développe (XAV59213). Les tests produits, les guides et les réponses dans les sujets d’autres membres sont dans des rubriques à part.</p>

{% include telechargements-bloc.html details=false %}

<div class="feature-grid">
{% for item in site.data.integrations %}
  <article class="feature-card">
    {% if item.image %}
    {% if forloop.first %}{% include card-img.html src=item.image alt=item.name class="card-thumb" width=280 height=140 loading="eager" fetchpriority="high" kind="card" sizes="(max-width: 540px) calc(100vw - 50px), 346px" %}{% else %}{% include card-img.html src=item.image alt=item.name class="card-thumb" width=280 height=140 loading="lazy" kind="card" sizes="(max-width: 540px) calc(100vw - 50px), 346px" %}{% endif %}
    {% endif %}
    {% if item.nouveau %}<span class="card-nouveau">Nouveau</span>{% endif %}
    <div class="tag">{% if item.official %}HACS officiel{% else %}Dépôt HACS personnalisé{% endif %}{% if item.version %} · version {{ item.version }}{% endif %}</div>
    <h2 class="card-title">{% if item.page %}<a href="{{ item.page | relative_url }}">{{ item.name }}</a>{% else %}{{ item.name }}{% endif %}</h2>
    <p>{{ item.blurb }}</p>
    {% include auteur.html class="auteur-card" %}
    {% include telechargements-compteur.html repo=item.repo compact=true linked=true %}
    <p class="repo-actions">
      <a href="https://github.com/XAV59213/{{ item.repo }}">Dépôt GitHub</a>
      <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=XAV59213&amp;repository={{ item.repo }}&amp;category=integration"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" width="248" height="28" alt="Ouvrir le dépôt {{ item.name }} dans HACS"></a>
    </p>
    {% include github-star.html repo=item.repo compact=true %}
    {% if item.related %}
    <ul class="integration-related">
      {% for r in item.related %}
      <li><a href="{{ r.url | relative_url }}">{{ r.title }}</a></li>
      {% endfor %}
    </ul>
    {% endif %}
  </article>
{% endfor %}
</div>

{% include telechargements-tableau.html %}

Tous les projets : [github.com/XAV59213](https://github.com/XAV59213).
