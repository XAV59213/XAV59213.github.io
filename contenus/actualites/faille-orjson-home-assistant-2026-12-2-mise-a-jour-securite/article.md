---
title: "Faille orjson : Home Assistant 2026.12.2 corrige la vulnérabilité, mettez à jour dès maintenant"
short_title: "Faille orjson : passez en 2026.12.2"
description: "Faille de sécurité dans orjson : Home Assistant 2026.12.2 la corrige et l’accès distant Home Assistant Link a été coupé en attendant. Ce qui s’est passé et quoi faire."
excerpt_fr: "Des chercheurs ont révélé des failles critiques dans orjson, une bibliothèque utilisée par Home Assistant. La 2026.12.2 la remplace, et l’accès distant Home Assistant Link a été désactivé sur les versions 2026.12.1 et antérieures. Voici quoi faire."
image: /contenus/actualites/faille-orjson-home-assistant-2026-12-2-mise-a-jour-securite/images/couverture-faille-orjson-home-assistant-og.jpg
cover_alt: "Illustration : bouclier de sécurité avec une coche, mention « Alerte de sécurité », « Faille orjson : 2026.12.2 » et le passage de la version 2026.12.1 et antérieures à la version 2026.12.2 ou plus"
date: 2026-12-11
section: actualites
tags:
  - home-assistant
  - securite
  - mise-a-jour
  - 2026.12.2
  - home-assistant-link
seo:
  title: "Faille orjson : mettez Home Assistant à jour en 2026.12.2 | XAV59213"
  type: NewsArticle
related:
  - /actualite-home-assistant/home-assistant-2026-12/
---

<p class="ha-kicker">Actualité · Sécurité · Home Assistant 2026.12.2</p>

# Faille orjson : Home Assistant 2026.12.2 corrige la vulnérabilité, mettez à jour dès maintenant

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/couverture-faille-orjson-640.webp 640w, images/affichage/couverture-faille-orjson-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/couverture-faille-orjson-1200.jpg" srcset="images/affichage/couverture-faille-orjson-640.jpg 640w, images/affichage/couverture-faille-orjson-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Illustration : bouclier de sécurité avec une coche, mention « Alerte de sécurité », « Faille orjson : 2026.12.2 » et le passage de la version 2026.12.1 et antérieures à la version 2026.12.2 ou plus" width="1200" height="630" loading="eager" decoding="async" fetchpriority="high">
  </picture>
  <figcaption>Mise à jour de sécurité de Home Assistant : passez en 2026.12.2 ou plus récent. <span class="credit">Illustration réalisée pour cet article : XAV59213</span></figcaption>
</figure>

Le 10 décembre 2026, des chercheurs ont révélé des **failles critiques dans orjson**, une bibliothèque Python que Home Assistant utilise pour lire et écrire du JSON. Dans la foulée, l’équipe de Home Assistant a publié la **version 2026.12.2**, et Nabu Casa a **coupé l’accès distant Home Assistant Link** sur toutes les installations en 2026.12.1 ou plus ancien, le temps que chacun se mette à jour. Voici, point par point, ce qui s’est passé, qui est concerné et ce qu’il faut faire maintenant.

<div class="ha-callout" markdown="1">
**En bref**
- **Concerné** : toute installation Home Assistant en **2026.12.1 ou antérieure**.
- **À faire** : passer en **2026.12.2 ou plus récent**, de préférence **depuis votre réseau local**, après avoir fait une sauvegarde.
- **Accès distant (Home Assistant Link)** : désactivé par Nabu Casa sur les versions 2026.12.1 et antérieures, à rétablir en vous mettant à jour.
- **Cause** : des failles dans orjson, sans version corrigée côté auteur d’orjson ; Home Assistant fait désormais pointer ses imports vers meteorjson, le correctif publié par Trail of Bits.
</div>

## Ce qui s’est passé

**orjson** est une bibliothèque Python qui lit et écrit du JSON très rapidement. Le 10 décembre 2026, les équipes de **Trail of Bits** et d’**OpenAI** ont publié leur divulgation : des vulnérabilités dans orjson qui peuvent permettre, d’une part, l’**exécution de code arbitraire** lors de la sérialisation de données non fiables, et d’autre part la **modification de ce qu’une application lit** quand elle analyse du JSON non fiable. Les deux équipes affirment avoir démontré une exécution de code dans leurs tests.

Quelques points importants, tels que les chercheurs les présentent :

- **Cinq identifiants CVE** sont cités : CVE-2026-111182, CVE-2026-111186, CVE-2026-111189, CVE-2026-120505 et CVE-2026-120506.
- Les versions touchées vont **au moins de la 3.10.6** (juillet 2024) **jusqu’à la 3.13.0**, la dernière. Les chercheurs précisent qu’il ne faut **pas revenir à une version plus ancienne** pour s’en protéger.
- Il n’existe **aucune version corrigée d’orjson** publiée par son mainteneur : selon le récit des chercheurs, il n’a ni reconnu les failles ni publié de correctif malgré plusieurs tentatives de contact depuis le 6 août 2026, et deux nouvelles versions d’orjson sont sorties entre-temps sans les corriger.
- Trail of Bits a donc publié **meteorjson**, un fork temporaire qui garde la même interface qu’orjson 3.13 et ne change que les correctifs. L’entreprise s’engage à le maintenir **jusqu’au 31 mai 2027**.

## Ce que Home Assistant a fait

Le jour même, un signalement a été ouvert sur le dépôt de Home Assistant Core, puis la **demande de modification n° 197772**, « Use meteorjson as a drop-in replacement for orjson », a été **fusionnée le 10 décembre**. Elle ajoute meteorjson et un petit composant qui redirige les `import orjson` vers meteorjson, ce qui couvre le code de Home Assistant comme celui de ses dépendances. Le paquet orjson d’origine reste installé parce que beaucoup de dépendances le réclament, mais c’est la redirection qui prend le dessus. L’auteur précise que cette solution est **temporaire** et que meteorjson est environ **15 à 18 % plus lent** qu’orjson lors de son test.

Cette correction est livrée dans **Home Assistant 2026.12.2**, publiée le **10 décembre 2026**. Les notes de version la classent en **« mise à jour de sécurité critique »** : « This release fixes critical security vulnerabilities. Update as soon as possible. » Home Assistant a aussi publié une **alerte officielle** (alerts.home-assistant.io) demandant de passer en 2026.12.2 ou plus récent si l’on utilise la 2026.12.1 ou une version antérieure.

## Ce que Home Assistant a désactivé : l’accès distant Home Assistant Link

C’est la partie qui touche le plus directement les utilisateurs. **Home Assistant Link** (le nouveau nom, depuis le 2 décembre 2026, de Home Assistant Cloud) propose l’**accès distant** : joindre sa maison depuis l’extérieur, y compris avec l’application mobile. Nabu Casa a annoncé le 10 décembre que cet accès distant était **désactivé pour tous les utilisateurs sur Home Assistant 2026.12.1 et plus ancien**, « à cause d’une vulnérabilité », afin de **protéger les systèmes**.

D’après la page d’aide de Nabu Casa :

- **accès distant activé et pas encore mis à jour** : le système a été **déconnecté immédiatement** ;
- **accès distant désactivé** : le système **n’est pas vulnérable** selon Nabu Casa, il n’y a rien à faire, mais la mise à jour reste recommandée.

Pour **retrouver l’accès distant**, Home Assistant demande de passer en 2026.12.2. La marche à suivre de Nabu Casa est détaillée ci-dessous.

## Ce qu’il faut faire tout de suite

**Option recommandée : mettre à jour depuis votre réseau local** (c’est la méthode « préférée » indiquée par Nabu Casa) :

1. Connectez-vous à Home Assistant **sur votre réseau local** (chez vous, sur le même réseau).
2. **Faites et téléchargez une sauvegarde.**
3. **Mettez à jour Home Assistant** : dans les Paramètres, ouvrez le menu à trois points en haut à droite, puis lancez la recherche de mises à jour, comme l’indique l’équipe de Home Assistant.
4. Vérifiez que la version installée est bien **2026.12.2 ou plus récente**.

**Dernier recours : mettre à jour à distance.** Si vous n’êtes pas chez vous, Nabu Casa propose, **uniquement en dernier ressort**, de passer par la page de votre compte Nabu Casa : une bannière en haut de la page explique comment **réactiver temporairement l’accès distant**. Le rétablissement peut prendre **jusqu’à 15 minutes**. Vous accédez alors à votre installation à distance pour la **mettre à jour immédiatement**. Attention : si vous aviez désactivé l’option **« Autoriser l’activation externe de l’accès distant »** dans les réglages de Home Assistant Link, vous ne pourrez pas réactiver l’accès distant à distance.

Si l’accès distant ne revient pas après la mise à jour, la page d’aide officielle de Nabu Casa, liée dans les sources ci-dessous, détaille les étapes pour **reconnecter Home Assistant Link**.

## Mon témoignage

Je l’ai vécu moi-même, et voici mes mots :

<blockquote><p>« J’ai dû me mettre en local pour pouvoir la faire [la mise à jour]. Home Assistant a désactivé le Link pour mettre en sécurité les utilisateurs. »</p><p>— XAV59213</p></blockquote>

C’est précisément la méthode que Nabu Casa recommande en priorité : mettre à jour depuis le réseau local.

## Ce qui n’est pas confirmé

Pour rester honnête sur ce que l’on sait :

- Je n’ai trouvé, dans les sources officielles consultées, **aucune indication d’une exploitation de ces failles contre des installations Home Assistant**. Le signalement ouvert sur GitHub précise lui-même qu’il vient de la lecture des avis publiés et du code, et qu’**aucune attaque n’a été testée contre Home Assistant**.
- Nabu Casa parle d’« une vulnérabilité » sans détailler le lien technique avec l’accès distant. Home Assistant a toutefois présenté la coupure et la correction dans un même message de sécurité.
- La liste des CVE et des versions touchées est celle publiée par Trail of Bits. Je n’ai pas vérifié ces numéros dans une base de vulnérabilités tierce.

## Sources

- [Alerte officielle Home Assistant : « Update Home Assistant Core to address orjson vulnerabilities »](https://alerts.home-assistant.io/alerts/orjson/)
- [Notes de version 2026.12 de Home Assistant, rubrique 2026.12.2 (10 décembre)](https://www.home-assistant.io/blog/2026/12/02/release-202612/)
- [Journal des changements de Home Assistant 2026.12](https://www.home-assistant.io/changelogs/core-2026.12/)
- [Version 2026.12.2 de Home Assistant Core sur GitHub](https://github.com/home-assistant/core/releases/tag/2026.12.2)
- [Demande de modification n° 197772 : « Use meteorjson as a drop-in replacement for orjson »](https://github.com/home-assistant/core/pull/197772)
- [Signalement n° 197750 sur home-assistant/core : orjson 3.13.0 et les cinq CVE](https://github.com/home-assistant/core/issues/197750)
- [Nabu Casa : « Update Home Assistant to keep remote access » (10 décembre 2026)](https://www.nabucasa.com/news/2026-12-10-remote-access-security-update/)
- [Aide Nabu Casa : reconnecter Home Assistant Link après la désactivation de l’accès distant](https://support.nabucasa.com/hc/en-us/articles/41353664169757-Reconnect-Home-Assistant-Link-after-remote-access-has-been-disabled)
- [Trail of Bits : « Unpatched critical vulnerabilities in orjson » (10 décembre 2026)](https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/)

**Crédit visuel** : illustration réalisée pour cet article (aucun logo ni visuel officiel n’est reproduit).

**À lire aussi sur le site** : mon article sur [Home Assistant 2026.12 et Home Assistant Link]({{ '/actualite-home-assistant/home-assistant-2026-12/' | relative_url }}).
