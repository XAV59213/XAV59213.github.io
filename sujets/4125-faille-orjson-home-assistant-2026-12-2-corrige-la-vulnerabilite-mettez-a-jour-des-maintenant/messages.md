---
title: "Faille orjson : Home Assistant 2026.12.2 corrige la vulnérabilité, mettez à jour dès maintenant"
description: "Faille orjson : Home Assistant 2026.12.2 la corrige et l’accès distant Home Assistant Link est coupé en attendant la mise à jour. Ce qu’il faut faire."
image: /contenus/actualites/faille-orjson-home-assistant-2026-12-2-mise-a-jour-securite/images/couverture-faille-orjson-home-assistant-og.jpg
cover_alt: "Illustration : bouclier de sécurité, mention « Alerte de sécurité » et passage de la version 2026.12.1 à la 2026.12.2"
date: 2026-12-11
canonical_url: "https://forumdomotique.com/forums/topic/4125-faille-orjson-home-assistant-2026122-corrige-la-vuln%C3%A9rabilit%C3%A9-mettez-%C3%A0-jour-d%C3%A8s-maintenant/"
seo:
  title: "Faille orjson : mettez Home Assistant à jour en 2026.12.2 | XAV59213"
---
<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/4125-faille-orjson-home-assistant-2026122-corrige-la-vuln%C3%A9rabilit%C3%A9-mettez-%C3%A0-jour-d%C3%A8s-maintenant/">Lire et commenter sur Forum Domotique</a></p>

# Faille orjson : Home Assistant 2026.12.2 corrige la vulnérabilité, mettez à jour dès maintenant

- **Catégorie :** [Home Assistant](https://forumdomotique.com/forums/7-home-assistant/)
- **Sujet :** https://forumdomotique.com/forums/topic/4125-faille-orjson-home-assistant-2026122-corrige-la-vuln%C3%A9rabilit%C3%A9-mettez-%C3%A0-jour-d%C3%A8s-maintenant/
- **Auteur :** XAV59213
- **Message :** 11 décembre 2026 à 07:31 (Europe/Paris)

![Faille orjson : Home Assistant 2026.12.2 corrige la vulnérabilité, mettez à jour dès maintenant](https://xav59213.github.io/forumdomotique/contenus/actualites/faille-orjson-home-assistant-2026-12-2-mise-a-jour-securite/images/couverture-faille-orjson-home-assistant-og.jpg)

Bonjour à tous,

Petite alerte, mais une vraie : si votre Home Assistant tourne encore en **2026.12.1 ou plus ancien**, passez en **2026.12.2** dès que possible.

**Ce qui s'est passé**
Le 10 décembre, Trail of Bits et OpenAI ont révélé cinq failles critiques dans **orjson**, la bibliothèque Python qui lit et écrit le JSON dans Home Assistant. Elles peuvent permettre d'exécuter du code ou de modifier ce qu'une application lit. L'auteur d'orjson n'a publié aucun correctif. Home Assistant a donc publié la **2026.12.2** le soir même : elle remplace orjson par meteorjson, sa version corrigée.

**Ce qui change tout de suite pour vous**
Par précaution, Nabu Casa a **coupé l'accès distant Home Assistant Link** sur toutes les installations en 2026.12.1 et antérieures. Il revient une fois la mise à jour faite.

**Ce qu'il faut faire**
1. Connectez-vous à Home Assistant **depuis votre réseau local**.
2. Faites et téléchargez une **sauvegarde**.
3. Lancez la **mise à jour**, puis vérifiez que vous êtes bien en **2026.12.2 ou plus récent**.

Si vous n'êtes pas chez vous, la page de votre compte Nabu Casa permet, en dernier recours, de réactiver temporairement l'accès distant pour faire la mise à jour (comptez jusqu'à 15 minutes).

**Mon expérience**
« J'ai dû me mettre en local pour pouvoir la faire. Home Assistant a désactivé le Link pour mettre en sécurité les utilisateurs. »

À ce jour, **aucune exploitation de ces failles contre Home Assistant n'est confirmée**. C'était une mesure de précaution, et elle est bienvenue.

L'article complet, avec les détails techniques et toutes les sources officielles, est sur ma vitrine : [Faille orjson : Home Assistant 2026.12.2 corrige la vulnérabilité](https://xav59213.github.io/forumdomotique/contenus/actualites/faille-orjson-home-assistant-2026-12-2-mise-a-jour-securite/article.html)

Vous avez déjà fait la mise à jour ? Dites-moi si tout s'est bien passé de votre côté.

— XAV59213

🏠 Ma vitrine : [xav59213.github.io/forumdomotique](https://xav59213.github.io/forumdomotique/)
🔌 [Mes intégrations](https://xav59213.github.io/forumdomotique/mes-integrations/) · 📘 [Tutos et guides](https://xav59213.github.io/forumdomotique/guides/) · ☕ [Le coin bistrot](https://xav59213.github.io/forumdomotique/coin-bistrot-de-la-domotique/)
