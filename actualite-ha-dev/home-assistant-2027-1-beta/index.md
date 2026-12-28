---
layout: ha-dev
title: 'Bêta Home Assistant 2027.1 : MQTT 5 obligatoire, Aqara en Matter et cartes personnalisées'
short_title: 'Bêta 2027.1 : MQTT 5 obligatoire et Aqara en Matter'
description: 'Le cycle bêta de Home Assistant 2027.1 (bêta attendue le 30 décembre 2026, version stable le 6 janvier 2027) en français : MQTT 5 obligatoire, Aqara FP400 et éclairages Aqara en Matter, cartes personnalisées.'
excerpt_fr: 'Avant la première bêta : MQTT 5 devient obligatoire, le capteur Aqara FP400 et les éclairages Aqara gagnent des fonctions en Matter, et l’interface change pour les cartes personnalisées. Article mis à jour au fil des bêtas.'
image: /actualite-ha-dev/home-assistant-2027-1-beta/images/cover.png
cover_alt: 'Couverture : la bêta de Home Assistant 2027.1, janvier 2027'
date: 2026-12-28
canonical_url: "https://forumdomotique.com/forums/topic/4315-b%C3%AAta-home-assistant-20271-mqtt-5-obligatoire-aqara-en-matter-et-cartes-personnalis%C3%A9es/"
section: actualite-ha-dev
cycle: 2027-1
version: '2027.1'
month: Janvier 2027
planned_fr: 6 janvier 2027
contributors_url: https://contributors.home-assistant.io/blog/
tags:
- home-assistant
- beta
- canal-dev
- '2027.1'
seo:
  title: "Bêta Home Assistant 2027.1 – MQTT 5 et Aqara en Matter | XAV59213"
  type: NewsArticle
preview: true
beta_prevue_fr: 30 décembre 2026
---

<div class="ha-callout" markdown="1">
**Article mis à jour au fil des bêtas, dernière mise à jour le 28/12/2026.** La première bêta de Home Assistant 2027.1 est attendue le **mercredi 30 décembre 2026**, et la version stable le **mercredi 6 janvier 2027**. Au 28 décembre, aucune bêta n’est encore sortie : la dernière version publiée est la [2026.12.3](https://github.com/home-assistant/core/releases/tag/2026.12.3), du 19 décembre. Cet article présente donc seulement ce qui est **déjà annoncé ou déjà fusionné** dans le code de développement. Il sera complété à chaque bêta, puis à la sortie de la version stable. Rien n’est figé avant cette date : une nouveauté peut encore être modifiée ou retirée pendant la bêta.
</div>

La première version de l’année arrive, et elle apporte un changement à ne pas négliger pour ceux qui utilisent MQTT : à partir de la **2027.1**, Home Assistant ne se connectera plus à son broker qu’en **MQTT 5**. Autour de ce point, plusieurs ajouts sont déjà dans le code de développement : de nouvelles fonctions Matter pour le capteur de présence **Aqara FP400** et pour des éclairages Aqara, des serrures et sonnettes Matter mieux prises en charge, et une nouvelle intégration **Zendure**. L’interface, elle, change sa façon de transmettre les états aux cartes, ce qui peut demander une mise à jour de certaines cartes personnalisées. Voici ce qui se prépare avant l’ouverture de la bêta ; la suite de l’article suivra les bêtas une par une.

<div class="ha-callout info" markdown="1">
**En bref (au 28/12/2026)**
- **MQTT 5 obligatoire** : les versions 3.1 et 3.1.1 du protocole ont été retirées du code le 30 novembre. Avec l’application Mosquitto officielle, il n’y a rien à faire ; un broker qui ne connaît pas MQTT 5 ne pourra plus être utilisé.
- **Aqara en Matter** : le FP400 indique le nombre de personnes détectées, et les éclairages Aqara compatibles, comme la Floor Lamp T1 et le LED Strip T2, proposent leurs effets dans le sélecteur d’effets de Home Assistant.
- **Matter** : horaires d’accès pour les serrures qui les gèrent, entité « sonnette » dédiée, capteurs d’énergie pour les appareils qui ne donnent que des mesures par période.
- **Intégrations** : Zendure arrive, pour des batteries domestiques lues en local ; Brunt Blind Engine est retirée.
- **Cartes personnalisées et HACS** : l’interface ne reconstruit plus l’objet `hass` à chaque changement d’état, et les cartes affichent un squelette pendant leur chargement.
</div>

## Le calendrier prévu

| Étape | Date | État au 28/12/2026 |
|---|---|---|
| Première bêta (2027.1.0b0) | mercredi 30 décembre 2026 (attendue) | pas encore publiée |
| Bêtas suivantes | pendant la semaine de bêta | à venir |
| Version stable 2027.1 | mercredi 6 janvier 2027 (annoncée) | à venir |
| Versions correctives 2027.1.x | après la sortie stable | à venir |

## Ce qui se prépare pour la bêta

### MQTT 5 devient obligatoire

C’est le changement le plus important pour les installations qui utilisent MQTT. La [demande de modification officielle n° 195316](https://github.com/home-assistant/core/pull/195316), fusionnée le **30 novembre 2026**, retire la prise en charge des versions **3.1 et 3.1.1** du protocole MQTT. Désormais, Home Assistant se connecte toujours au broker en **MQTT 5**, et l’option **MQTT protocol** disparaît des réglages du broker.

L’abandon avait été préparé en amont : la [demande n° 169759](https://github.com/home-assistant/core/pull/169759), « Deprecate MQTT protocol versions 3.x and migrate to version 5 », fait partie de la version **2026.6**. Depuis, Home Assistant essayait de faire passer automatiquement les configurations existantes en version 5, et affichait une réparation quand le broker refusait cette version.

Ce qui change concrètement avec la 2027.1, d’après la demande n° 195316 :

- la migration automatique et l’ancienne réparation disparaissent ;
- si le broker refuse la connexion parce qu’il ne gère pas MQTT 5, une **nouvelle réparation** apparaît et Home Assistant **cesse de se reconnecter** ; elle disparaît après une connexion réussie ;
- l’ancien réglage de protocole reste dans la configuration enregistrée, pour qu’un retour à une version précédente de Home Assistant reste possible.

La modification ne concerne que la liaison **entre Home Assistant et le broker**. Les appareils (Shelly, Tasmota, Zigbee2MQTT…) continuent de se connecter au broker comme avant. D’après [smarthomeassistent.de](https://www.smarthomeassistent.de/home-assistant-2027-1-mqtt-5/), Mosquitto gère MQTT 5.0, 3.1.1 et 3.1 : avec lui comme intermédiaire, les appareils n’ont rien à changer.

En revanche, certains brokers ne connaissent pas MQTT 5. La [documentation de NATS](https://docs.nats.io/running-a-nats-service/configuration/mqtt) indique que NATS gère MQTT v3.1.1 et **refuse** un client qui demande MQTT v5. smarthomeassistent.de cite aussi Aedes, souvent utilisé dans Node-RED, dont le développeur indique que MQTT 5 n’est pas encore prêt.

### Aqara en Matter : le capteur de présence FP400

Le 18 décembre 2026, un message du [forum Aqara](https://forum.aqara.com/t/home-assistant-matter-upgrade-coming-in-january-for-fp400-aqara-lights-huge-thanks-to-aqara/371069) a annoncé que la prise en charge Matter élargie du **FP400** et des éclairages Aqara Matter avait été fusionnée dans Home Assistant pour la version de janvier 2027.1. Les deux demandes citées sont bien fusionnées dans le code de développement, le 18 décembre, et absentes de la 2026.12.3.

Avec la [demande n° 195403](https://github.com/home-assistant/core/pull/195403), Home Assistant ajoute des entités propres au **Aqara Spatial Multi-Sensor FP400** :

- **Nombre de personnes** détectées, en temps réel. Une automatisation peut ainsi distinguer une personne seule de plusieurs personnes dans la pièce.
- **Angle de montage** détecté, en degrés, et **orientation** du capteur (par exemple vertical, ou fixé au plafond et tourné vers le bas).
- **Zones de détection** : le nombre de zones configurées.
- Un bouton pour **lancer l’apprentissage spatial** directement depuis Home Assistant.
- Des réglages : hauteur de montage en millimètres, emplacement mur ou plafond, position sur un mur (à plat, coin gauche ou coin droit), inversion des coordonnées, détection de direction et distance d’approche.

D’après [smarthome-news.de](https://smarthome-news.de/home-assistant-2027-1-mehr-matter-funktionen-aqara-fp400-floor-lamp-t1-led-strip-t2/), l’affichage du nombre de zones ne remplace pas leur création : Aqara indique toujours l’application Aqara Home et un hub Aqara pour créer jusqu’à huit zones personnalisées.

### Floor Lamp T1, LED Strip T2 et autres éclairages Aqara compatibles

Avec la [demande n° 198228](https://github.com/home-assistant/core/pull/198228), les éclairages Aqara qui utilisent le cluster Matter propre à Aqara gagnent :

- leurs **effets intégrés** (par exemple Candlelight, Fireflies, Sunrise, Sunset) directement dans le **sélecteur d’effets** des lumières de Home Assistant ;
- les **effets personnalisés** créés dans l’application Aqara, qui apparaissent automatiquement sous le nom donné dans l’application ;
- des **limites de variation** minimale et maximale, une **luminosité initiale** réglable de 0 à 50 %, et une **courbure de transition** de 0,2 à 6,0.

Ces fonctions passent par le cluster Matter propre à Aqara : elles concernent les éclairages Aqara compatibles, pas toutes les lampes Matter.

### D’autres ajouts Matter déjà fusionnés

Trois autres demandes Matter ont été fusionnées dans le code de développement en décembre, sans être présentes dans la 2026.12.3 :

- **Horaires d’accès des serrures** ([n° 194228](https://github.com/home-assistant/core/pull/194228), 25 décembre) : Home Assistant peut définir, lire ou effacer des horaires hebdomadaires, des plages de dates ponctuelles et des horaires de vacances pour les serrures Matter. Chaque fonction n’est proposée que si la serrure l’annonce. La demande cite notamment l’**Aqara Smart Lock U200** comme compatible avec les trois types d’horaires.
- **Sonnettes Matter** ([n° 197906](https://github.com/home-assistant/core/pull/197906), 25 décembre) : une sonnette Matter reçoit sa propre entité d’événement « sonnette », avec l’événement standard « ring » (sonnerie).
- **Énergie par période** ([n° 198484](https://github.com/home-assistant/core/pull/198484), 21 décembre) : certains appareils Matter indiquent l’énergie période par période, sans total cumulé. Ils pourront avoir des capteurs « Periodic energy » utilisables dans le tableau Énergie.

### Intégrations : Zendure arrive, Brunt est retirée

La [demande n° 190503](https://github.com/home-assistant/core/pull/190503), fusionnée le 3 décembre, ajoute une intégration **Zendure** pour des batteries domestiques (SolarFlow 2400 AC+ et SolarFlow 5000 Max Pro, vérifiées sur du matériel réel selon la demande). Elle communique avec l’appareil par son interface HTTP locale, sans passer par le cloud Zendure et sans compte ni jeton. Cette première version fournit des capteurs de puissance, de niveau et d’état de batterie, ainsi que des capteurs de diagnostic.

À l’inverse, l’intégration **Brunt Blind Engine** est retirée ([n° 197611](https://github.com/home-assistant/core/pull/197611), 10 décembre), car Brunt a cessé son activité et son service en ligne n’est plus disponible.

### Cartes personnalisées et HACS : ce qui change dans l’interface

Un développeur de cartes personnalisées, Darryn Capes-Davis, a publié le 20 décembre sur le [forum communautaire](https://community.home-assistant.io/t/ha-2027-1-0-dev-frontend-custom-plugin-development-and-ha-changes-to-review/1040503) une revue des changements de l’interface prévus pour la 2027.1. Deux d’entre eux sont confirmés par les demandes officielles :

- **`hass` n’est plus reconstruit à chaque changement d’état** ([frontend n° 57067](https://github.com/home-assistant/frontend/pull/57067), 18 décembre). Les cartes personnalisées hébergées normalement par Home Assistant continuent de recevoir les mises à jour d’état. En revanche, du code qui récupère `hass` par un autre chemin peut ne plus se mettre à jour : l’auteur cite les fenêtres de Browser Mod qui affichent des cartes personnalisées.
- **Des squelettes pendant le chargement** ([frontend n° 56106](https://github.com/home-assistant/frontend/pull/56106), 15 décembre) : chaque carte et chaque badge du tableau de bord est placé dans un cadre qui affiche un squelette pendant le chargement et garde la hauteur précédente, pour éviter que la page ne saute.

La revue signale aussi que les cartes **Tile** acceptent un nouveau réglage du contenu principal et secondaire ([frontend n° 56775](https://github.com/home-assistant/frontend/pull/56775)), les anciens réglages restant convertis. Pour l’utilisateur, cela veut surtout dire une chose : si vous utilisez des cartes ou des modules HACS, **mettez-les à jour** quand leurs auteurs publient une version compatible, et vérifiez vos tableaux de bord après la mise à jour.

## Ce qui a bougé d’une bêta à l’autre

*Section à compléter à partir du 30 décembre 2026, avec les notes de chaque bêta.*

| Bêta | Date | Ce qui a changé |
|---|---|---|
| 2027.1.0b0 | attendue le 30/12/2026 | à compléter |
| bêtas suivantes | à venir | à compléter |

## Changements cassants annoncés

*Section à compléter avec la liste officielle des changements incompatibles, publiée avec la bêta puis la version stable.* Déjà connu : **MQTT 5 devient obligatoire** (voir plus haut).

## Pour le canal bêta

Avant la première bêta, deux points méritent d’être vérifiés sur une installation de test :

1. **MQTT** : ouvrez les **Réparations** de Home Assistant. D’après smarthomeassistent.de, si aucune réparation liée au passage à MQTT 5 n’y figure et que MQTT fonctionne, la migration automatique a déjà réussi. Si une telle réparation est encore affichée, Home Assistant ne pourra plus se connecter à ce broker à partir de la 2027.1. Si vous utilisez l’application **Mosquitto** officielle, vous êtes prêt ; si votre broker est externe, vérifiez dans sa documentation qu’il gère MQTT 5.
2. **Cartes personnalisées et HACS** : mettez à jour vos cartes et modules quand leurs auteurs publient une version compatible, puis vérifiez que vos tableaux de bord affichent bien les états en direct.

Comme toujours sur le canal bêta : **sauvegarde complète avant chaque mise à jour**.

<div class="ha-avis" markdown="1">
**Mon avis**

Home Assistant va encore nous surprendre tout au long de 2027, avec l’IA en plus. J’ai hâte de voir toutes les évolutions.
</div>

Vous utilisez MQTT avec un broker externe ? Vos cartes HACS fonctionnent-elles toujours après la mise à jour ? Racontez-le sur le forum, en indiquant le numéro de bêta.

<p class="ha-signature">— XAV59213</p>
