---
title: "Nuki Accès XA : le Keypad, enfin géré par Home Assistant"
description: "Présentation de Nuki Accès XA : en Matter, Home Assistant ne gère pas les codes du Keypad Nuki. L’intégration les crée et les supprime via l’API Nuki Web."
image: /mes-integrations/nuki-accesxa/images/presentation-forum-nuki-accesxa.jpg
cover_alt: "Nuki Accès XA — Codes Keypad, locations et maison principale, visuel de présentation"
date: 2026-12-06
canonical_url: "https://forumdomotique.com/forums/topic/4117-nuki-acc%C3%A8s-xa-le-keypad-enfin-g%C3%A9r%C3%A9-par-home-assistant/"
seo:
  title: "Nuki Accès XA : les codes Keypad que Matter ne gère pas"
depot: nuki_accesxa
---
<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/4117-nuki-acc%C3%A8s-xa-le-keypad-enfin-g%C3%A9r%C3%A9-par-home-assistant/">Lire et commenter sur Forum Domotique</a></p>

<div class="ha-callout info" markdown="1">
**Mise à jour du 24 décembre 2026 :** Nuki Accès XA fait désormais partie de la bibliothèque HACS par défaut ; il n’est plus nécessaire de l’ajouter comme dépôt personnalisé.
</div>

# Nuki Accès XA : le Keypad, enfin géré par Home Assistant

- **Catégorie :** [Projets et Personnalisations](https://forumdomotique.com/forums/12-projets-et-personnalisations/)
- **Sujet :** https://forumdomotique.com/forums/topic/4117-nuki-acc%C3%A8s-xa-le-keypad-enfin-g%C3%A9r%C3%A9-par-home-assistant/
- **Auteur :** XAV59213
- **Message :** 6 décembre 2026 à 16:27 (Europe/Paris)
- **Identifiant :** `5625`
- **Lien :** https://forumdomotique.com/forums/topic/4117-nuki-acc%C3%A8s-xa-le-keypad-enfin-g%C3%A9r%C3%A9-par-home-assistant/?do=findComment&comment=5625

![Nuki Accès XA : le Keypad, enfin géré par Home Assistant](https://xav59213.github.io/mes-integrations/nuki-accesxa/images/presentation-forum-nuki-accesxa.jpg)

Bonjour à tous,

Brancher une Nuki en Matter, c’est bien… sauf que Home Assistant ne peut pas gérer les codes du Keypad. Et l’application Nuki, elle, ne crée pas toute seule un code pour chaque séjour, ni ne le retire au départ.

J’ai donc créé **Nuki Accès XA**, une intégration HACS (projet indépendant, non affilié à Nuki) qui pilote les codes via l’API Nuki Web, pour une résidence principale comme pour des logements en location. La version actuelle est la 0.12.1.

- En location : un code par séjour, créé avant l’arrivée, puis supprimé au départ.
- À la maison : des profils pour la famille, les soignants et les services, avec un planning des accès.
- Des cartes Lovelace, un historique des passages, et aucun nom de personne n’est envoyé à Nuki.

On l’installe dans HACS comme **dépôt personnalisé** (elle n’est pas encore dans la liste par défaut) : [ouvrir dans HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=XAV59213&repository=nuki_accesxa&category=integration), ou ajouter `https://github.com/XAV59213/nuki_accesxa` (catégorie Intégration), puis redémarrer.

La présentation complète est sur [ma vitrine](https://xav59213.github.io/mes-integrations/nuki-accesxa/), et le dépôt sur [GitHub](https://github.com/XAV59213/nuki_accesxa).

Si vous n’avez pas encore la serrure, le code **forumdomotique15** offre −15 % sur les Smart Lock Go, Pro et Ultra jusqu’au 31 décembre : voir [ce sujet](https://forumdomotique.com/forums/topic/4108-code-promo-nuki-%E2%88%9215-pour-les-lecteurs-de-forum-domotique-jusquau-31-d%C3%A9cembre-2026/).

— XAV59213

🏠 Ma vitrine : [https://xav59213.github.io/](https://xav59213.github.io/)
🔌 [Mes intégrations](https://xav59213.github.io/mes-integrations/) · 📘 [Tutos et guides](https://xav59213.github.io/guides/) · ☕ [Le coin bistrot](https://xav59213.github.io/coin-bistrot-de-la-domotique/)
