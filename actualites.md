---
title: "Actualités"
description: "Actualités domotique de XAV59213 : versions de Home Assistant, mises à jour des coordinateurs Zigbee et Thread, nouveautés et points clés expliqués en français."
image: /assets/images/og-default.png
date: 2026-11-20
permalink: /actualites/
# URLs Jekyll (sans baseurl) à mettre en avant, dans l’ordre :
# la première devient « à la une », les suivantes « À lire aussi ».
# Liste vide : l’actualité la plus récente s’affiche automatiquement.
une_urls:
  - /contenus/actualites/home-assistant-installer-installation-guidee-raspberry-pi-mini-pc-proxmox/article.html
  - /contenus/actualites/smartthings-home-assistant-api-payante-alternatives-locales/article.html
  - /contenus/actualites/faille-orjson-home-assistant-2026-12-2-mise-a-jour-securite/article.html
  - /sujets/536-zigbee-40-revolution-iot-adieu-les-pannes-bonjour-la-magie-connectee/messages.html
  - /sujets/676-le-drame-invisible-quand-ton-wi-fi-tue-ton-zigbee-en-silence/messages.html
seo:
  title: "Actualités domotique et Home Assistant en français | XAV59213"
  type: CollectionPage
---

# Actualités

<p class="section-lead">Les notes de version et actualités Home Assistant publiées sur Forum Domotique, ainsi que les publications mises en avant. L’<strong>actualité à la une</strong> est la plus récente, sauf si une ou plusieurs publications sont mises en avant.</p>

<p class="ha-note">📰 Retrouvez aussi chaque version 2025 et 2026 expliquée en détail dans la section <a href="{{ '/actualite-home-assistant/' | relative_url }}">Actualité Home Assistant</a>.</p>

{% comment %}Une actualité n'est écartée comme doublon que si son canonical_url pointe vers la vitrine elle-même
(ou si elle est marquée sitemap: false, cas des archives 2026.1 à 2026.3). Un canonical vers Forum Domotique ne la masque pas.{% endcomment %}
{% assign news_legacy_all = site.pages | where: "section", "actualites" %}
{% assign news_legacy = "" | split: "" %}
{% for item in news_legacy_all %}
  {% assign canon_vitrine = false %}
  {% if item.canonical_url %}
    {% assign canon_debut = item.canonical_url | slice: 0, 1 %}
    {% if item.canonical_url contains "xav59213.github.io" or canon_debut == "/" %}{% assign canon_vitrine = true %}{% endif %}
  {% endif %}
  {% if item.sitemap == false %}{% assign canon_vitrine = true %}{% endif %}
  {% unless canon_vitrine %}
    {% assign une_news = news_legacy_all | slice: forloop.index0, 1 %}
    {% assign news_legacy = news_legacy | concat: une_news %}
  {% endunless %}
{% endfor %}
{% assign news_ha = site.pages | where: "section", "actualite-ha" %}
{% assign news = news_legacy | concat: news_ha | sort: "date" | reverse %}
{% assign news_une = news | first %}
{% assign pinned_pages = nil %}
{% if page.une_urls %}
  {% for u in page.une_urls %}
    {% if u != "" %}
      {% assign found = site.pages | where: "url", u %}
      {% if found.size > 0 %}
        {% if pinned_pages %}
          {% assign pinned_pages = pinned_pages | concat: found %}
        {% else %}
          {% assign pinned_pages = found %}
        {% endif %}
      {% endif %}
    {% endif %}
  {% endfor %}
{% endif %}
{% if pinned_pages and pinned_pages.size > 0 %}
  {% assign news_une = pinned_pages | first %}
  {% assign pins_to_add = nil %}
  {% for p in pinned_pages %}
    {% assign already = news | where: "url", p.url %}
    {% if already.size == 0 %}
      {% assign found = site.pages | where: "url", p.url %}
      {% if pins_to_add %}
        {% assign pins_to_add = pins_to_add | concat: found %}
      {% else %}
        {% assign pins_to_add = found %}
      {% endif %}
    {% endif %}
  {% endfor %}
  {% if pins_to_add %}
    {% assign news = pins_to_add | concat: news %}
  {% endif %}
{% endif %}
{% include featured-une.html une=news_une label="Actualité à la une" button="Lire l’actualité" %}
{% if pinned_pages %}
  {% for p in pinned_pages %}
    {% unless forloop.first %}
      {% include featured-une.html une=p label="À lire aussi" button="Lire l’article" class="featured-also" %}
    {% endunless %}
  {% endfor %}
{% endif %}

## Dernières actualités

{% include item-cards.html items=news label="Dernières actualités" filters=true %}
