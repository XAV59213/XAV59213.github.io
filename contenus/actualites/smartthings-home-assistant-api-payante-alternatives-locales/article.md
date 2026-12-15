---
title: "SmartThings dans Home Assistant : l’accès à l’API devient payant le 15 décembre, mais pas de panique, des solutions existent"
short_title: "SmartThings payant : pas de panique"
description: "Samsung fait payer l’accès à l’API SmartThings, et l’intégration SmartThings de Home Assistant en dépend. Ce qui change, qui paie quoi, et les solutions locales de la communauté."
excerpt_fr: "Depuis le 15 décembre 2026, l’intégration SmartThings de Home Assistant demande un abonnement Samsung à 4,99 $ par mois. Ce qui est vrai, ce qui est nuancé, et les solutions locales pour garder une grande partie de vos appareils sans abonnement."
image: /contenus/actualites/smartthings-home-assistant-api-payante-alternatives-locales/images/couverture-smartthings-home-assistant-og.jpg
cover_alt: "Illustration : le titre « SmartThings, pas de panique » à gauche ; à droite, un nuage grisé marqué 4,99 $ par mois au-dessus d’une maison reliée directement à un lave-linge, un réfrigérateur, un téléviseur et un capteur par des liens locaux verts"
date: 2026-12-15
section: actualites
tags:
  - home-assistant
  - smartthings
  - samsung
  - controle-local
  - localthings
seo:
  title: "SmartThings payant dans Home Assistant : les solutions | XAV59213"
  type: NewsArticle
related:
  - /actualite-home-assistant/home-assistant-2026-12/
---

<p class="ha-kicker">Actualité · Home Assistant · SmartThings</p>

# SmartThings dans Home Assistant : l’accès à l’API devient payant le 15 décembre, mais pas de panique, des solutions existent

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/couverture-smartthings-640.webp 640w, images/affichage/couverture-smartthings-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/couverture-smartthings-1200.jpg" srcset="images/affichage/couverture-smartthings-640.jpg 640w, images/affichage/couverture-smartthings-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Illustration : le titre « SmartThings, pas de panique » à gauche ; à droite, un nuage grisé marqué 4,99 $ par mois au-dessus d’une maison reliée directement à un lave-linge, un réfrigérateur, un téléviseur et un capteur par des liens locaux verts" width="1200" height="630" loading="eager" decoding="async" fetchpriority="high">
  </picture>
  <figcaption>Le chemin local évite le nuage de Samsung, donc l’abonnement. <span class="credit">Illustration réalisée pour cet article : XAV59213</span></figcaption>
</figure>

Si vous avez des appareils Samsung ou un hub SmartThings dans Home Assistant, vous avez peut-être vu passer l’annonce : **le 15 décembre 2026, l’intégration SmartThings ne serait plus gratuite**. C’est vrai, mais il faut bien lire ce qui change. Ce n’est pas Home Assistant qui fait payer : c’est **Samsung, qui fait payer l’accès à son API dans le nuage**, celle que l’intégration utilise. Et la bonne nouvelle, c’est que la communauté a déjà préparé de quoi s’en passer pour beaucoup d’appareils. Voici, point par point, ce qui est confirmé, ce qui ne l’est pas, et ce que vous pouvez faire.

<div class="ha-callout" markdown="1">
**En bref**

- **Ce qui change** : Samsung fait payer l’accès à son API SmartThings. Le plan pour les particuliers qui utilisent un outil comme Home Assistant coûte **4,99 $ par mois** (Developer Plan), avec 100 000 appels par mois.
- **La date** : le **15 décembre 2026**. Après cette date, Samsung coupe les accès à son API qui n’ont pas de plan payant, **même dans les pays où le plan n’est pas vendu**.
- **Ce qui reste gratuit** : l’application SmartThings, les routines, les pilotes locaux du hub. Seul l’accès à l’API dans le nuage, par OAuth, est payant.
- **Pas de panique** : Zigbee, Z-Wave, Matter, télévisions Samsung et même une partie de l’électroménager se pilotent **en local, sans abonnement**.
</div>

## Ce qui change exactement, et quand

Samsung a annoncé le changement le **23 juin 2026** sur le blog et la communauté SmartThings : des offres payantes pour son API, dont un plan à **4,99 $ par mois** pour les développeurs individuels non commerciaux. Voici le calendrier officiel, tel que le rapportent Samsung et Nabu Casa :

| Date | Ce qui se passe |
| --- | --- |
| 23 juin 2026 | Samsung annonce les offres payantes. L’accès reste gratuit pour l’instant. |
| 4 novembre 2026 | Les plans payants ouvrent. Sans plan, on ne peut plus créer ni modifier d’application API ; les intégrations déjà installées continuent de fonctionner. |
| 2 décembre 2026 | Home Assistant 2026.12 change la configuration de l’intégration SmartThings : elle demande désormais un plan Samsung actif. |
| **15 décembre 2026** | Sans plan payant, les clés actives sont désactivées et les appels sont bloqués par Samsung. |

Le Developer Plan comprend **100 000 appels API par mois**, jusqu’à **10 applications installées**, les événements en quasi temps réel et un tableau de bord d’usage. Un seul abonnement suffit pour plusieurs emplacements du même compte, tant que l’on reste dans le quota.

## Qui paie quoi

- **Vous, à Samsung.** Le plan se souscrit sur le SmartThings Developer Center, avec votre compte Samsung. C’est Samsung qui facture.
- **Ni Home Assistant ni Nabu Casa ne vendent cet abonnement.** Home Assistant a seulement adapté l’intégration aux nouvelles règles de Samsung. Dans les pages officielles que j’ai consultées, rien n’indique de frais de leur côté.
- **Ce qui est facturé, c’est l’accès par API**, pas vos appareils ni l’application SmartThings.

Autre point à connaître : le plan n’est vendu que dans **neuf pays**. D’après la liste affichée dans le Developer Center, relevée par un utilisateur sur la communauté SmartThings, il s’agit des États-Unis, de la Corée, de la Belgique, de la **France**, de l’Allemagne, de l’Italie, des Pays-Bas, de la Pologne et du Royaume-Uni. En France, vous pouvez donc souscrire. Ailleurs, la date du 15 décembre s’applique quand même, ce qui est un vrai problème pour ceux qui voudraient payer et ne le peuvent pas.

## Qui est concerné, et qui ne l’est pas

**Concerné** : toute installation qui passe par l’**intégration SmartThings de Home Assistant**. Cela inclut les appareils reliés à un hub SmartThings, les appareils Samsung qui n’existent que dans le nuage (lave-linge, sèche-linge, réfrigérateur, aspirateur) et les télévisions Samsung quand elles sont ajoutées par cette intégration.

**Non concerné** :

- l’**application SmartThings** sur votre téléphone, qui reste gratuite ;
- les **routines et automatisations** créées dans l’application ;
- les **pilotes locaux** du hub SmartThings ;
- tout ce que Home Assistant pilote **sans passer par SmartThings** : Zigbee, Z-Wave, Matter, ou l’intégration propre à une marque.

## Pas de panique : les solutions, selon vos appareils

Nabu Casa a publié le 15 décembre un guide pour quitter SmartThings, et la communauté a fait le reste. Le principe est simple : **si l’appareil peut parler à Home Assistant directement, il n’a plus besoin du nuage de Samsung.**

| Votre appareil | La solution et sa difficulté |
| --- | --- |
| Capteurs, boutons, prises Zigbee ou Z-Wave sur un hub SmartThings | Les appairer directement à Home Assistant avec un coordinateur Zigbee ou Z-Wave. **Difficulté moyenne** : il faut tout réappairer. |
| Appareils Hue, Shelly, TP-Link et autres marques | Ajouter l’intégration de la marque dans Home Assistant. **Facile.** |
| Appareils Matter et Thread | Les partager depuis l’application SmartThings avec un code, puis les ajouter à Home Assistant, sans réinitialisation. **Facile à moyenne.** |
| Télévisions Samsung (Tizen) | L’intégration officielle « Samsung Smart TV », en local. **Facile.** |
| Lave-linge, sèche-linge, réfrigérateur, four, climatiseur Samsung | **LocalThings**, intégration communautaire, en local. **Difficulté moyenne.** |
| Appareil sans solution locale | Un capteur d’appoint (prise de mesure, capteur de vibration, capteur de porte). **Facile, mais limité.** |

### Zigbee et Z-Wave : reprendre la main

Si votre hub SmartThings ne sert qu’à faire vivre des capteurs Zigbee ou Z-Wave, un coordinateur branché sur Home Assistant les gère très bien, sans nuage. Nabu Casa cite les clés Home Assistant Connect ZBT-2 (Zigbee) et ZWA-2 (Z-Wave). **Il faudra réappairer chaque appareil**, et revoir les automatisations qui les utilisaient : on ne récupère pas les radios du hub. Faites une sauvegarde complète avant de commencer.

### Matter et Thread : le partage

Pour un appareil Matter, SmartThings peut le **partager avec un autre service** : l’application affiche un code d’appairage, que vous saisissez dans Home Assistant. Pas de réinitialisation. Une fois qu’il fonctionne dans Home Assistant, vous pouvez le retirer de SmartThings. Pour Thread, Home Assistant doit aussi pouvoir utiliser un routeur de bordure Thread.

### Les télévisions Samsung : en local depuis toujours

L’intégration officielle **Samsung Smart TV** de Home Assistant pilote les télévisions Tizen (2016 et plus récentes) sur le réseau local : marche et arrêt, volume, source, applications. Pour ceux qui veulent aller plus loin, la communauté maintient **ha-samsungtv-smart** (dépôt TheFab21, via HACS, licence Apache 2.0), qui ajoute par exemple le mode Art de The Frame et des réglages d’image. Son mainteneur précise que SmartThings y est facultatif : le contrôle de base reste local.

### L’électroménager Samsung : LocalThings

C’est le cas le plus délicat, puisque ces appareils n’avaient que le nuage. La communauté a une réponse : **LocalThings**, un projet de mbillow, qui parle aux appareils Samsung **directement sur votre réseau domestique**, sans compte ni abonnement. Quelques repères vérifiés sur son dépôt :

- **Ce qu’il gère** : lave-linge, sèche-linge, réfrigérateur, climatiseur, four, micro-ondes, lave-vaisselle, table de cuisson, purificateur d’air, pompe à chaleur EHS, barre de son, et un aspirateur robot en début de prise en charge.
- **Compatibilité** : la plupart des appareils **de 2022 environ et plus récents**, et quelques modèles plus anciens.
- **Installation** : par HACS (il est dans la liste par défaut), puis on saisit l’**adresse IP** de l’appareil. L’adresse est à réserver sur votre routeur.
- **Un projet vivant** : licence MIT, environ 1 700 étoiles sur GitHub, version 0.41.0 du 6 décembre 2026, dernières modifications le 15 décembre.

Ses **limites**, qu’il faut connaître :

- **Gardez les appareils enregistrés dans SmartThings.** Si vous en retirez un de l’application, il peut réinitialiser son réseau et quitter le Wi-Fi.
- L’appareil **continue de parler à Samsung** de son côté : LocalThings ne l’en empêche pas, il n’utilise simplement plus ce chemin.
- **Certains appareils demandent une clé ou un certificat** que l’intégration ne peut pas obtenir à votre place.
- Pour les téléviseurs, LocalThings demande un identifiant que la plupart des propriétaires **ne peuvent pas encore obtenir** : utilisez plutôt l’intégration Samsung Smart TV.
- C’est un **projet communautaire** : l’équipe de Nabu Casa précise qu’elle ne peut pas fournir d’aide dessus. Le dépôt compte plus d’une centaine de tickets et de demandes de modification ouverts, et la compatibilité se vérifie modèle par modèle.

### Le plan B : un capteur d’appoint

Pour un appareil qu’aucune solution locale ne gère, Nabu Casa propose de lui associer un capteur : une prise avec mesure de consommation sur le lave-linge (notification quand la puissance reste sous 3 W pendant 2 minutes), un capteur de vibration sur le sèche-linge, un capteur d’ouverture et un thermomètre dans le réfrigérateur. Vous saurez qu’un cycle est terminé ou qu’une porte est restée ouverte, mais **pas la progression ni les réglages à distance**.

## Et si je préfère payer ?

C’est tout à fait possible, et c’est la solution qui change le moins de choses si vous êtes en **France** ou dans un autre des neuf pays. Il faut souscrire le plan sur le Developer Center de SmartThings, générer un **jeton d’accès personnel** (avec les portées « Applications »), puis laisser Home Assistant créer sa propre application SmartThings sur votre compte. Le jeton n’est utilisé que pour la configuration, et il **expire au bout de 24 heures** : utilisez-le tout de suite. La documentation officielle de Home Assistant détaille les étapes, et la ré-authentification des entrées existantes.

**Un mot sur les jetons personnels.** Il ne faut pas compter sur eux comme contournement gratuit : d’après le courriel de Samsung reproduit sur la communauté Home Assistant, les jetons personnels existants **expirent eux aussi le 15 décembre 2026**, et la configuration de Home Assistant exige de toute façon un plan actif.

## Que faire aujourd’hui

1. **Faites l’inventaire** : dans Home Assistant, listez les appareils qui passent par SmartThings (Paramètres, Appareils et services, SmartThings).
2. **Triez-les** avec le tableau plus haut : ceux qui peuvent passer en local, ceux qui n’ont pas de solution.
3. **Sauvegardez** votre installation avant toute migration.
4. **Migrez d’abord ce qui est simple** : télévisions, Zigbee, Z-Wave, marques qui ont leur propre intégration.
5. **Décidez pour le reste** : tester LocalThings, ajouter des capteurs d’appoint, ou souscrire le plan si vous êtes dans un pays concerné.

## Ce qui n’est pas confirmé

- **Le prix en euros.** La page de Samsung affiche **4,99 $ par mois**, hors taxes aux États-Unis. Certains articles de presse parlent de 4,99 € en France, mais je n’ai pas pu le vérifier sur la page de Samsung.
- **La liste des neuf pays.** Samsung renvoie à sa foire aux questions, que je n’ai pas pu consulter. La liste vient d’un utilisateur qui l’a relevée dans le Developer Center, et elle est reprise par la presse spécialisée.
- **Ce qui arrive aux connexions existantes après le 15 décembre.** Samsung indique que les clés actives sont désactivées et que les appels sont bloqués. Home Assistant demande alors de se ré-authentifier. Le comportement exact peut varier d’une installation à l’autre.
- **Les évolutions futures.** Samsung précise que les détails, les prix et la disponibilité des plans peuvent changer.
- **Votre appareil précis.** La compatibilité de LocalThings dépend du modèle et du micrologiciel : je ne l’ai pas testée sur du matériel, je rapporte la documentation du projet.

## Sources

- [Nabu Casa : « Move your SmartThings devices to Home Assistant » (15 décembre 2026)](https://www.nabucasa.com/news/2026-12-15-smartthings-to-home-assistant/)
- [Blog SmartThings : « SmartThings API Additional Details for Developers and Business Partners » (30 octobre 2026)](https://blog.smartthings.com/smartthings-updates/smartthings-api-additional-details-for-developers-and-business-partners/)
- [Communauté SmartThings : « A New Enhanced SmartThings API Experience » (23 juin 2026)](https://community.smartthings.com/t/a-new-enhanced-smartthings-api-experience/309947)
- [SmartThings Developer Center : offres et tarifs de l’API](https://developer.smartthings.com/smartthingsapi)
- [Documentation Home Assistant : intégration SmartThings](https://www.home-assistant.io/integrations/smartthings/)
- [Notes de version Home Assistant 2026.12, rubrique SmartThings](https://www.home-assistant.io/blog/2026/12/02/release-202612/)
- [Documentation Home Assistant : intégration Samsung Smart TV](https://www.home-assistant.io/integrations/samsungtv/)
- [Communauté Home Assistant : « SmartThings charging for API access as of December 15th. 2026 »](https://community.home-assistant.io/t/smartthings-charging-for-api-access-as-of-december-15th-2026/1032782)
- [Communauté SmartThings : disponibilité du Developer Plan, la liste des pays](https://community.smartthings.com/t/smartthings-api-developer-plan-availability-in-greece/312132)
- [Dépôt LocalThings (mbillow)](https://github.com/mbillow/localthings)
- [Dépôt ha-samsungtv-smart (TheFab21)](https://github.com/TheFab21/ha-samsungtv-smart)

**Crédit visuel** : illustration réalisée pour cet article (aucun logo ni visuel officiel n’est reproduit).

**À lire aussi sur le site** : mon article sur [Home Assistant 2026.12 et Home Assistant Link]({{ '/actualite-home-assistant/home-assistant-2026-12/' | relative_url }}).
