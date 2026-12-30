---
layout: ha-dev
title: 'Bêta Home Assistant 2027.1 : MQTT 5 obligatoire, Aqara en Matter et cartes personnalisées'
short_title: 'Bêta 2027.1 : MQTT 5 obligatoire et Aqara en Matter'
description: 'La bêta Home Assistant 2027.1.0b0 en français : tableau Énergie, MQTT 5 obligatoire, Aqara et serrures Matter, nouvelles intégrations et changements cassants.'
excerpt_fr: 'La première bêta 2027.1.0b0 est disponible : chauffage urbain et frais fixes dans le tableau Énergie, MQTT 5 obligatoire, nouvelles fonctions Matter et quatre nouvelles intégrations. Article mis à jour au fil des bêtas.'
image: /actualite-ha-dev/home-assistant-2027-1-beta/images/cover.png
cover_alt: 'Couverture : la bêta de Home Assistant 2027.1, janvier 2027'
date: 2026-12-30
canonical_url: "https://forumdomotique.com/forums/topic/4315-b%C3%AAta-home-assistant-20271-mqtt-5-obligatoire-aqara-en-matter-et-cartes-personnalis%C3%A9es/"
section: actualite-ha-dev
cycle: 2027-1
version: '2027.1'
month: Janvier 2027
planned_fr: 6 janvier 2027
release_url: https://rc.home-assistant.io/blog/2026/12/30/release-20271/
official_title: '2027.1 Beta: The heat is on'
changelog_url: https://rc.home-assistant.io/changelogs/core-2027.1
contributors_url: https://contributors.home-assistant.io/blog/
tags:
- home-assistant
- beta
- canal-dev
- '2027.1'
seo:
  title: "Bêta Home Assistant 2027.1 – MQTT 5 et Aqara en Matter | XAV59213"
  type: NewsArticle
---

<div class="ha-callout" markdown="1">
**Article mis à jour au fil des bêtas, dernière mise à jour le 30/12/2026 (bêta 2027.1.0b0).** La première bêta de Home Assistant 2027.1, la [2027.1.0b0](https://github.com/home-assistant/core/releases/tag/2027.1.0b0), a été publiée le **mercredi 30 décembre 2026** à 19 h 41 (heure de Paris). La version stable est annoncée pour le **mercredi 6 janvier 2027**. Home Assistant précise que ses [notes de la bêta](https://rc.home-assistant.io/blog/2026/12/30/release-20271/) sont encore en cours de rédaction et seront complétées dans les prochains jours. Cet article sera lui aussi complété à chaque bêta, puis à la sortie de la version stable. Rien n’est figé avant cette date : une nouveauté peut encore être modifiée ou retirée pendant la bêta.
</div>

La première version de l’année ouvre son cycle de test, et voici ce que vous pouvez découvrir dès maintenant. Le tableau Énergie accueille le chauffage urbain et les frais fixes, l’éditeur de cartes est réorganisé, et MQTT gagne une carte de votre installation. Cette bêta apporte aussi un changement à ne pas négliger pour ceux qui utilisent MQTT : Home Assistant ne se connecte plus à son broker qu’en **MQTT 5**. Le [journal complet des changements](https://rc.home-assistant.io/changelogs/core-2027.1) confirme la présence des nouveautés annoncées ici avant la bêta, notamment pour MQTT 5, les appareils Aqara en Matter et les cartes personnalisées.

<div class="ha-callout info" markdown="1">
**En bref (bêta 2027.1.0b0, 30/12/2026)**
- **Énergie** : un onglet pour le chauffage urbain et l’ajout des frais fixes, comme les abonnements, au calcul des coûts.
- **MQTT 5 obligatoire** : les versions 3.1 et 3.1.1 du protocole ont été retirées du code le 30 novembre. Avec l’application Mosquitto officielle, il n’y a rien à faire ; un broker qui ne connaît pas MQTT 5 ne pourra plus être utilisé. MQTT gagne aussi une carte de votre installation.
- **Aqara en Matter** : le FP400 indique le nombre de personnes détectées, et les éclairages Aqara compatibles, comme la Floor Lamp T1 et le LED Strip T2, proposent leurs effets dans le sélecteur d’effets de Home Assistant.
- **Matter** : horaires d’accès pour les serrures qui les gèrent, entité « sonnette » dédiée, capteurs d’énergie pour les appareils qui ne donnent que des mesures par période.
- **Intégrations** : Bambu Lab, DVLA Vehicle Enquiry Service, Sony TV RS-232 et Zendure arrivent ; Brunt Blind Engine est retirée.
- **Cartes personnalisées et HACS** : l’interface ne reconstruit plus l’objet `hass` à chaque changement d’état, et les cartes affichent un squelette pendant leur chargement.
</div>

## Le calendrier prévu

| Étape | Date | État au 30/12/2026 |
|---|---|---|
| Première bêta (2027.1.0b0) | mercredi 30 décembre 2026 | [publiée](https://github.com/home-assistant/core/releases/tag/2027.1.0b0) |
| Bêtas suivantes | pendant la semaine de bêta | à venir |
| Version stable 2027.1 | mercredi 6 janvier 2027 (annoncée) | à venir |
| Versions correctives 2027.1.x | après la sortie stable | à venir |

## Les nouveautés de la première bêta

### Chauffage urbain et frais fixes dans le tableau Énergie

Le tableau Énergie reçoit un onglet **Chaleur** (« Heat »), à côté de l’électricité, du gaz et de l’eau ([n° 193399](https://github.com/home-assistant/core/pull/193399)). Il est pensé pour les logements raccordés à un réseau de **chauffage urbain**, qui enregistraient jusqu’ici leur chaleur comme du gaz. Les compteurs exprimés en gigajoules ou en mégawattheures sont convertis en kilowattheures. Si vous utilisiez déjà une source de gaz pour enregistrer de la chaleur, Home Assistant vous propose de la déplacer avec son historique de consommation et de coûts ([n° 197142](https://github.com/home-assistant/core/pull/197142)).

Vous pouvez aussi ajouter des **frais fixes** pour l’électricité, le gaz, l’eau et la chaleur, dans **Paramètres › Tableaux de bord › Énergie** ([n° 192947](https://github.com/home-assistant/core/pull/192947)) : abonnement, frais de réseau ou frais de raccordement, par jour, par mois ou par an. Le montant complet est ajouté au début de chaque période. Les onglets gaz, eau et chaleur montrent également la consommation de chaque appareil.

### Un éditeur de cartes mieux rangé et un seul avis de redémarrage

L’éditeur des cartes **Tile**, **Area** et **Gauge** répartit maintenant ses options en quatre onglets : l’essentiel (ce que la carte affiche), l’apparence, la mise en page et les extras (actions au toucher et visibilité). Vous pouvez essayer une action directement depuis l’éditeur, puis la copier dans une autre carte, une automatisation ou un script. Les autres cartes gardent pour l’instant leur éditeur habituel. Les tableaux de bord existants ne changent pas et le YAML reste valable.

Les cartes **Tile** gagnent aussi une barre de progression pour les minuteurs et la possibilité de régler une heure directement sur la carte, par exemple pour le début du chauffage ou une alarme.

Quand plusieurs intégrations personnalisées mises à jour depuis le Marketplace demandent un redémarrage, Home Assistant n’affiche plus qu’**un seul avis** en haut des Paramètres, avec un bouton pour redémarrer ([n° 200408](https://github.com/home-assistant/core/pull/200408)). Le même type d’avis existe pour le redémarrage du système.

### L’intelligence artificielle, toujours facultative

Un assistant IA peut désormais créer, modifier et supprimer des automatisations, des scripts et des scènes, gérer des tableaux de bord, faire une sauvegarde, consulter les mises à jour en attente et aider à chercher l’origine d’un problème. Home Assistant rappelle que l’IA reste **facultative** : le serveur MCP qui relie des applications comme ChatGPT ou Claude est désactivé par défaut, et les outils de gestion sont réservés aux administrateurs. Comme ces outils peuvent effectuer des modifications sans demander confirmation, la note officielle conseille de faire une sauvegarde avant de confier une tâche importante à l’assistant.

### Une carte pour voir toute son installation MQTT

MQTT rejoint Zigbee, Z-Wave et Matter avec sa propre carte ([frontend n° 55786](https://github.com/home-assistant/frontend/pull/55786)). Elle part du broker et montre les appareils, leurs entités et les sujets utilisés. En sélectionnant un sujet, vous voyez ses derniers messages arriver. Pour l’ouvrir : **Paramètres › Appareils et services › MQTT › Configurer**, puis **Show map**. Attention si vous partagez des captures : ces messages peuvent contenir des mots de passe.

MQTT peut aussi se connecter directement à un broker installé sur la même machine par un **socket Unix**, au lieu de passer par le réseau ([n° 198414](https://github.com/home-assistant/core/pull/198414)).

### Autres améliorations au quotidien

- **Tableaux de bord plus rapides** : quand l’état d’une entité change, seules les cartes qui l’utilisent sont mises à jour.
- **Planificateur** : l’éditeur d’horaires affiche la semaine, et un bloc horaire peut s’appliquer à plusieurs jours.
- **Automatisations** : pour une attente limitée dans le temps, l’éditeur propose directement une branche si l’événement attendu arrive et une autre si le délai est dépassé.
- **Outil États** : la liste des entités a été refaite, avec une recherche et un panneau de détails.
- **Intégrations existantes** : les téléviseurs LG webOS peuvent s’allumer par le réseau avec Wake-on-LAN ([n° 187152](https://github.com/home-assistant/core/pull/187152)), les lampes WiZ récentes qui exigent des commandes signées peuvent recevoir leur clé ([n° 199026](https://github.com/home-assistant/core/pull/199026)), et Music Assistant gagne un minuteur d’arrêt.

## Ce qui avait été annoncé, désormais dans la bêta

Le [journal complet des changements de la 2027.1](https://rc.home-assistant.io/changelogs/core-2027.1) contient bien le passage obligatoire à MQTT 5, les ajouts Matter pour le FP400 et les éclairages Aqara, ainsi que les changements destinés aux cartes personnalisées.

### MQTT 5 devient obligatoire

C’est le changement le plus important pour les installations qui utilisent MQTT. La [demande de modification officielle n° 195316](https://github.com/home-assistant/core/pull/195316), fusionnée le **30 novembre 2026** et présente dans la 2027.1.0b0, retire la prise en charge des versions **3.1 et 3.1.1** du protocole MQTT. Désormais, Home Assistant se connecte toujours au broker en **MQTT 5**, et l’option **MQTT protocol** disparaît des réglages du broker.

L’abandon avait été préparé en amont : la [demande n° 169759](https://github.com/home-assistant/core/pull/169759), « Deprecate MQTT protocol versions 3.x and migrate to version 5 », fait partie de la version **2026.6**. Depuis, Home Assistant essayait de faire passer automatiquement les configurations existantes en version 5, et affichait une réparation quand le broker refusait cette version.

Ce qui change concrètement avec la 2027.1, d’après la demande n° 195316 :

- la migration automatique et l’ancienne réparation disparaissent ;
- si le broker refuse la connexion parce qu’il ne gère pas MQTT 5, une **nouvelle réparation** apparaît et Home Assistant **cesse de se reconnecter** ; elle disparaît après une connexion réussie ;
- l’ancien réglage de protocole reste dans la configuration enregistrée, pour qu’un retour à une version précédente de Home Assistant reste possible.

La modification ne concerne que la liaison **entre Home Assistant et le broker**. Les appareils (Shelly, Tasmota, Zigbee2MQTT…) continuent de se connecter au broker comme avant. D’après [smarthomeassistent.de](https://www.smarthomeassistent.de/home-assistant-2027-1-mqtt-5/), Mosquitto gère MQTT 5.0, 3.1.1 et 3.1 : avec lui comme intermédiaire, les appareils n’ont rien à changer.

En revanche, certains brokers ne connaissent pas MQTT 5. La [documentation de NATS](https://docs.nats.io/running-a-nats-service/configuration/mqtt) indique que NATS gère MQTT v3.1.1 et **refuse** un client qui demande MQTT v5. smarthomeassistent.de cite aussi Aedes, souvent utilisé dans Node-RED, dont le développeur indique que MQTT 5 n’est pas encore prêt.

### Aqara en Matter : le capteur de présence FP400

Le 18 décembre 2026, un message du [forum Aqara](https://forum.aqara.com/t/home-assistant-matter-upgrade-coming-in-january-for-fp400-aqara-lights-huge-thanks-to-aqara/371069) a annoncé que la prise en charge Matter élargie du **FP400** et des éclairages Aqara Matter avait été fusionnée dans Home Assistant pour la version de janvier 2027.1. Les deux demandes citées ont été fusionnées le 18 décembre et figurent toutes les deux dans le journal complet de cette première bêta.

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

Ces fonctions passent par le cluster Matter propre à Aqara : elles concernent les éclairages Aqara compatibles, pas toutes les lampes Matter. Une autre demande ajoute aux rubans lumineux Aqara en Matter une entité pour le nombre de segments ([n° 200313](https://github.com/home-assistant/core/pull/200313)).

### D’autres ajouts Matter présents dans la bêta

Trois autres demandes Matter, fusionnées en décembre, sont elles aussi dans la 2027.1.0b0 :

- **Horaires d’accès des serrures** ([n° 194228](https://github.com/home-assistant/core/pull/194228), 25 décembre) : Home Assistant peut définir, lire ou effacer des horaires hebdomadaires, des plages de dates ponctuelles et des horaires de vacances pour les serrures Matter. Chaque fonction n’est proposée que si la serrure l’annonce. La demande cite notamment l’**Aqara Smart Lock U200** comme compatible avec les trois types d’horaires.
- **Sonnettes Matter** ([n° 197906](https://github.com/home-assistant/core/pull/197906), 25 décembre) : une sonnette Matter reçoit sa propre entité d’événement « sonnette », avec l’événement standard « ring » (sonnerie).
- **Énergie par période** ([n° 198484](https://github.com/home-assistant/core/pull/198484), 21 décembre) : certains appareils Matter indiquent l’énergie période par période, sans total cumulé. Ils peuvent avoir des capteurs « Periodic energy » utilisables dans le tableau Énergie.

### Quatre nouvelles intégrations, et Brunt qui s’en va

- **Bambu Lab** ([n° 194584](https://github.com/home-assistant/core/pull/194584)) : suivi en local d’une imprimante 3D Bambu Lab, avec l’avancement de l’impression, les températures, la caméra et le contenu des bobines de l’AMS. Pour mettre en pause, reprendre ou arrêter une impression depuis Home Assistant, les imprimantes au firmware récent doivent être en mode développeur.
- **DVLA Vehicle Enquiry Service** ([n° 176149](https://github.com/home-assistant/core/pull/176149)) : pour les véhicules du Royaume-Uni, suivi des échéances de la taxe automobile et du contrôle technique (MOT) à partir du numéro d’immatriculation, sans compte.
- **Sony TV RS-232** ([n° 191127](https://github.com/home-assistant/core/pull/191127)) : commande d’un téléviseur Sony Bravia ou d’un écran professionnel par son port série.
- **Zendure** ([n° 190503](https://github.com/home-assistant/core/pull/190503)) : surveillance et commande d’une batterie domestique Zendure sur le réseau local, sans compte. Vous voyez la puissance échangée entre les panneaux solaires, la batterie, la maison et le réseau, et vous pouvez modifier les limites de puissance et de charge. D’après les notes de la bêta, l’intégration gère pour l’instant la **SolarFlow 5 Max**.

À l’inverse, l’intégration **Brunt Blind Engine** est retirée ([n° 197611](https://github.com/home-assistant/core/pull/197611)), car Brunt a cessé son activité et son service en ligne n’est plus disponible.

Huit intégrations se configurent désormais depuis l’interface : Emby, Google Wifi, Honeywell Total Connect Comfort (Europe), Iperf3, SNMP, Sony Projector, Tank Utility et ZoneMinder.

### Cartes personnalisées et HACS : ce qui change dans l’interface

Un développeur de cartes personnalisées, Darryn Capes-Davis, a publié le 20 décembre sur le [forum communautaire](https://community.home-assistant.io/t/ha-2027-1-0-dev-frontend-custom-plugin-development-and-ha-changes-to-review/1040503) une revue des changements de l’interface prévus pour la 2027.1. Deux d’entre eux sont bien présents dans le journal complet de la 2027.1 :

- **`hass` n’est plus reconstruit à chaque changement d’état** ([frontend n° 57067](https://github.com/home-assistant/frontend/pull/57067), 18 décembre). Les cartes personnalisées hébergées normalement par Home Assistant continuent de recevoir les mises à jour d’état. En revanche, du code qui récupère `hass` par un autre chemin peut ne plus se mettre à jour : l’auteur cite les fenêtres de Browser Mod qui affichent des cartes personnalisées.
- **Des squelettes pendant le chargement** ([frontend n° 56106](https://github.com/home-assistant/frontend/pull/56106), 15 décembre) : chaque carte et chaque badge du tableau de bord est placé dans un cadre qui affiche un squelette pendant le chargement et garde la hauteur précédente, pour éviter que la page ne saute.

Les cartes **Tile** reçoivent aussi le nouveau sélecteur de contenu ([frontend n° 56775](https://github.com/home-assistant/frontend/pull/56775), également dans cette bêta) : chacune des deux lignes peut afficher un nom, l’état, un attribut, un texte choisi, ou un mélange. Le journal ajoute un **SDK pour les cartes personnalisées** avec les états des entités ([frontend n° 57099](https://github.com/home-assistant/frontend/pull/57099)). Pour l’utilisateur, cela veut surtout dire une chose : si vous utilisez des cartes ou des modules HACS, **mettez-les à jour** quand leurs auteurs publient une version compatible, et vérifiez vos tableaux de bord après la mise à jour.

## Quelques correctifs de cette bêta

- **Overkiz** : les capteurs de contact ne signalent plus une fenêtre ouverte comme fermée ([n° 199250](https://github.com/home-assistant/core/pull/199250)). Les unités des capteurs de durée de fonctionnement Atlantic sont corrigées ([n° 197250](https://github.com/home-assistant/core/pull/197250)).
- **Z-Wave** : les événements Z-Wave JS ne sont plus dupliqués après une nouvelle interrogation d’un nœud ([n° 199447](https://github.com/home-assistant/core/pull/199447)), et une nouvelle découverte Z-Wave n’ajoute plus une seconde fois les entités existantes ([n° 200362](https://github.com/home-assistant/core/pull/200362)).
- **Matter** : l’interrupteur d’une borne de recharge n’active plus la charge lorsque la limite est de 0 A ([n° 198668](https://github.com/home-assistant/core/pull/198668)).
- **MQTT** : les textes manquants lors de la configuration d’un appareil sont corrigés ([n° 200050](https://github.com/home-assistant/core/pull/200050)).

## Ce qui a bougé d’une bêta à l’autre

**b0 (30 décembre 2026, 19 h 41).** Ouverture de la bêta avec la [2027.1.0b0](https://github.com/home-assistant/core/releases/tag/2027.1.0b0) et les premières [notes de la bêta](https://rc.home-assistant.io/blog/2026/12/30/release-20271/). Au programme : chauffage urbain et frais fixes dans le tableau Énergie, nouvel éditeur de cartes, carte MQTT, horaires d’accès des serrures Matter et quatre nouvelles intégrations. Cette première version contient aussi le passage obligatoire à MQTT 5, les ajouts Aqara en Matter et les changements des cartes personnalisées annoncés avant son ouverture.

| Bêta | Date (heure de Paris) | Ce qui a changé |
|---|---|---|
| [2027.1.0b0](https://github.com/home-assistant/core/releases/tag/2027.1.0b0) | 30/12/2026, 19 h 41 | Ouverture de la bêta et premières notes officielles |

Les prochaines bêtas seront ajoutées ici au fil de leur publication.

## Changements cassants annoncés

Prenez un moment pour parcourir cette partie avant d’installer la bêta. Voici les changements qui demandent le plus d’attention ; la [liste officielle des changements incompatibles](https://rc.home-assistant.io/blog/2026/12/30/release-20271/#backward-incompatible-changes) en donne le détail.

- **MQTT 5** ([n° 195316](https://github.com/home-assistant/core/pull/195316)) : la prise en charge de MQTT 3.1 et 3.1.1 est retirée (voir plus haut). Ce changement figure dans le journal complet des changements, mais pas dans la rubrique des changements incompatibles des notes actuelles de la bêta.
- **Cœur de Home Assistant** ([n° 191552](https://github.com/home-assistant/core/pull/191552)) : les entrées de configuration en double, c’est-à-dire celles qui ont le même identifiant unique dans une même intégration, sont supprimées automatiquement. Home Assistant en garde une par groupe et supprime aussi les appareils et entités qui n’appartenaient qu’aux entrées supprimées. Une réparation indique les entrées retirées.
- **Z-Wave** ([n° 197702](https://github.com/home-assistant/core/pull/197702)) : **zwave-js-server 3.13.0** ou plus récent est nécessaire, soit l’application Z-Wave JS en version 1.13.0 minimum.
- **Matter** : les entités de sélection de sensibilité propres à certains capteurs Aqara et Heiman sont supprimées au profit de l’entité numérique de sensibilité ([n° 196265](https://github.com/home-assistant/core/pull/196265)). Les appareils composés, comme un compteur triphasé ou une multiprise derrière un pont, sont répartis en appareils enfants ; les identifiants d’entité ne changent pas, mais `device_entities()` sur l’appareil d’origine ne renvoie plus les entités déplacées ([n° 197539](https://github.com/home-assistant/core/pull/197539)). Certains préréglages de thermostats Matter changent aussi de nom ([n° 200510](https://github.com/home-assistant/core/pull/200510)).
- **Brunt Blind Engine** ([n° 197611](https://github.com/home-assistant/core/pull/197611)) : l’intégration est retirée.
- **Application mobile et SmartThings** : l’attribut `battery_level` disparaît du suivi d’appareil de Mobile App ([n° 198137](https://github.com/home-assistant/core/pull/198137)) et des volets SmartThings ([n° 198112](https://github.com/home-assistant/core/pull/198112)). Utilisez le capteur de batterie à la place.
- **Modèles (templates)** ([n° 187676](https://github.com/home-assistant/core/pull/187676)) : `as_timestamp` lit désormais une date sans fuseau horaire dans le fuseau configuré dans Home Assistant, et non plus dans celui du système. Si vous ajoutiez un décalage pour compenser, retirez-le.
- **Lecteurs multimédias** ([n° 199018](https://github.com/home-assistant/core/pull/199018)) : `media_player.play_media` n’accepte plus `true` ou `false` pour `enqueue`. Remplacez-les par `add` ou `play`.
- **Récepteurs infrarouges et radio** ([n° 195653](https://github.com/home-assistant/core/pull/195653), [n° 196465](https://github.com/home-assistant/core/pull/196465)) : leur état ne change plus que lorsqu’une intégration reconnaît le signal. Les automatisations déclenchées par n’importe quel changement d’état de ces récepteurs ne réagiront plus aux signaux inconnus.
- **Insteon et Panasonic Viera** ([n° 199795](https://github.com/home-assistant/core/pull/199795), [n° 200418](https://github.com/home-assistant/core/pull/200418)) : une commande qui échoue renvoie maintenant une erreur et arrête l’automatisation ou le script, sauf si l’option **Continue on error** est activée.
- **Hikvision** ([n° 199576](https://github.com/home-assistant/core/pull/199576)) : certains enregistreurs configurés comme une seule caméra deviennent des enregistreurs avec un appareil par canal. Les automatisations qui ciblent l’ancien appareil n’atteignent plus ces entités.
- **Netatmo** ([n° 169989](https://github.com/home-assistant/core/pull/169989)) : les caméras indiquent `idle` quand la surveillance est active, au lieu de `streaming`. Utilisez l’attribut `monitoring`, et notez que les sonnettes Netatmo ne peuvent plus être activées ou désactivées depuis Home Assistant.
- **UniFi Network** ([n° 197923](https://github.com/home-assistant/core/pull/197923)) : l’interrupteur « Blocked » d’un client est corrigé et fonctionne à l’inverse d’auparavant. L’activer bloque maintenant le client : inversez vos automatisations concernées.
- **OpenWrt (ubus)** ([n° 199711](https://github.com/home-assistant/core/pull/199711)) : tous les routeurs configurés sont considérés comme un seul lieu pour la détection de présence.
- **NuHeat** ([n° 176586](https://github.com/home-assistant/core/pull/176586)) : l’ancienne API par identifiant et mot de passe a été retirée. Reconnectez votre entrée NuHeat existante pour continuer à utiliser vos thermostats.
- **Homematic** ([n° 199036](https://github.com/home-assistant/core/pull/199036)) : l’entité de hub `homematic.<name>` est supprimée. Utilisez le capteur des messages de service.
- **Overkiz** ([n° 197250](https://github.com/home-assistant/core/pull/197250)) : les durées de fonctionnement des pompes à chaleur et des appoints électriques sont maintenant exprimées en heures. Supprimez les corrections que vous aviez ajoutées ; l’historique déjà enregistré n’est pas corrigé.
- **Philips Hue** ([n° 193372](https://github.com/home-assistant/core/pull/193372)) : sur les ponts V1 (ronds), la transition de `hue.hue_activate_scene` est exprimée en secondes. Si vous multipliiez cette valeur par dix, divisez-la par dix.
- **Motionblinds et WMS WebControl pro** ([n° 196362](https://github.com/home-assistant/core/pull/196362), [n° 197432](https://github.com/home-assistant/core/pull/197432)) : le sens des stores bannes est inversé. Ouvert signifie maintenant déployé, et fermé signifie rétracté.
- **Sonarr** ([n° 198109](https://github.com/home-assistant/core/pull/198109)) : les capteurs n’ont plus d’attributs. Utilisez les actions Sonarr pour récupérer les mêmes données.
- **KNX** ([n° 198506](https://github.com/home-assistant/core/pull/198506)) : les noms des outils KNX destinés aux assistants IA commencent tous par `knx__`.
- **Mealie** ([n° 194776](https://github.com/home-assistant/core/pull/194776)) : Mealie 3.7.0 ou plus récent est nécessaire.
- **DSMR Smart Meter** ([n° 191776](https://github.com/home-assistant/core/pull/191776)) : le réglage de l’intervalle de mise à jour est supprimé et toutes les valeurs sont traitées, ce qui peut faire grossir la base de données plus vite.

## Pour le canal bêta

Avant d’installer cette première bêta, deux points méritent d’être vérifiés sur une installation de test :

1. **MQTT** : ouvrez les **Réparations** de Home Assistant. D’après smarthomeassistent.de, si aucune réparation liée au passage à MQTT 5 n’y figure et que MQTT fonctionne, la migration automatique a déjà réussi. Si une telle réparation est encore affichée, Home Assistant ne pourra plus se connecter à ce broker à partir de la 2027.1. Si vous utilisez l’application **Mosquitto** officielle, vous êtes prêt ; si votre broker est externe, vérifiez dans sa documentation qu’il gère MQTT 5.
2. **Cartes personnalisées et HACS** : mettez à jour vos cartes et modules quand leurs auteurs publient une version compatible, puis vérifiez que vos tableaux de bord affichent bien les états en direct.

Comme toujours sur le canal bêta : **sauvegarde complète avant chaque mise à jour**.

<div class="ha-avis" markdown="1">
**Mon avis**

Home Assistant va encore nous surprendre tout au long de 2027, avec l’IA en plus. J’ai hâte de voir toutes les évolutions.
</div>

Vous utilisez MQTT avec un broker externe ? Vos cartes HACS fonctionnent-elles toujours après la mise à jour ? Racontez-le sur le forum, en indiquant le numéro de bêta.

<p class="ha-signature">— XAV59213</p>
