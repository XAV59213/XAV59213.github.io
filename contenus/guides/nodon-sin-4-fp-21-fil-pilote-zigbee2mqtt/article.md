---
title: "Piloter ses radiateurs à fil pilote avec le NodOn SIN-4-FP-21, Zigbee2MQTT et Home Assistant : le guide complet"
short_title: "NodOn SIN-4-FP-21 : le fil pilote dans Home Assistant"
description: "Câbler le module fil pilote NodOn SIN-4-FP-21, l’appairer dans Zigbee2MQTT et piloter ses radiateurs avec l’intégration Chauffage : le guide en photos."
image: /contenus/guides/nodon-sin-4-fp-21-fil-pilote-zigbee2mqtt/images/couverture-og-1200x630.jpg
seo:
  title: "Fil pilote Zigbee : NodOn SIN-4-FP-21 et Home Assistant"
cover_alt: "Couverture : le fil pilote en Zigbee avec le NodOn SIN-4-FP-21, rendu officiel du module devant un salon chaleureux avec un radiateur"
date: 2026-11-29
section: guides
tags:
  - domotique
  - zigbee
  - chauffage
  - zigbee2mqtt
related:
  - /contenus/guides/guide-du-smlight-slzb-mr4u-installation-multi-radio-dedie-a-lopen-border-router-pour-matte/article.html
  - /contenus/tests/test-slzb-mr4u-coordinateur-zigbee-thread-matter/article.html
  - /contenus/actualites/slzb-os-v3-4-6-mise-a-jour-stable-coordinateurs-smlight/article.html
  - /sujets/596-chauffage-electrique-fil-pilote-fr-enfin-une-integration-qui-parle-francais/messages.html
pdf: /contenus/guides/nodon-sin-4-fp-21-fil-pilote-zigbee2mqtt/nodon-sin-4-fp-21-fil-pilote-zigbee2mqtt.pdf
---

<p class="ha-kicker">Guide · Chauffage électrique · Zigbee2MQTT</p>

# Piloter ses radiateurs à fil pilote avec le NodOn SIN-4-FP-21, Zigbee2MQTT et Home Assistant

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/couverture-sin-4-fp-21-640.webp 640w, images/affichage/couverture-sin-4-fp-21-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/couverture-sin-4-fp-21-1200.jpg" srcset="images/affichage/couverture-sin-4-fp-21-640.jpg 640w, images/affichage/couverture-sin-4-fp-21-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Le fil pilote en Zigbee avec le NodOn SIN-4-FP-21 : le module devant un salon chaleureux chauffé par un radiateur électrique" width="1200" height="630" loading="eager" decoding="async" fetchpriority="high">
  </picture>
  <figcaption>Le module fil pilote Zigbee NodOn SIN-4-FP-21. <span class="credit">Rendu produit © NodOn · fond : illustration générée pour l’article</span></figcaption>
</figure>

Si ta maison est chauffée avec des radiateurs électriques, il y a de bonnes chances qu’un petit fil passe inaperçu derrière chacun d’eux : le **fil pilote**. Bien utilisé, il permet de dire à chaque radiateur s’il doit chauffer en Confort, baisser en Éco, rester en Hors-gel ou s’arrêter. Le tout sans changer de radiateur.

Dans ce guide, je te montre comment brancher le **module fil pilote Zigbee NodOn SIN-4-FP-21**, l’ajouter à **Zigbee2MQTT** avec mon coordinateur **SMLIGHT SLZB-MR4U**, puis le confier à mon intégration **[Chauffage Électrique Fil Pilote FR](https://github.com/XAV59213/chauffage)** pour gérer les pièces, le planning et même les dépendances.

## Sommaire

1. [Le fil pilote et le SIN-4-FP-21, c’est quoi ?](#le-fil-pilote-et-le-sin-4-fp-21-cest-quoi-)
2. [Ce qu’il te faut](#ce-quil-te-faut)
3. [Sécurité électrique d’abord](#sécurité-électrique-dabord)
4. [Le câblage, borne par borne](#le-câblage-borne-par-borne)
5. [L’appairage dans Zigbee2MQTT](#lappairage-dans-zigbee2mqtt)
6. [Les entités dans Home Assistant et les 6 ordres](#les-entités-dans-home-assistant-et-les-6-ordres)
7. [Relier les modules à l’intégration Chauffage](#relier-les-modules-à-lintégration-chauffage)
8. [Des automatisations utiles](#des-automatisations-utiles)
9. [Dépannage](#dépannage)
10. [FAQ](#faq)

## Le fil pilote et le SIN-4-FP-21, c’est quoi ?

Le fil pilote est un conducteur en plus de la phase et du neutre. En faisant varier le signal sur ce fil, on envoie au radiateur un **ordre** parmi six : **Confort, Confort -1 °C, Confort -2 °C, Éco, Hors-gel et Arrêt**. C’est le principe des « 6 ordres », présent sur la plupart des radiateurs électriques vendus en France.

Le **NodOn SIN-4-FP-21** est un micro-module **Zigbee 3.0** qui se glisse dans la boîte de la sortie de câble du radiateur, derrière le passe-câble. Il reçoit les ordres de ta box domotique en Zigbee et les transmet au radiateur par le fil pilote. Au passage, il **mesure la puissance instantanée (W) et l’énergie cumulée** consommées par le radiateur.

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/produit-nodon-sin-4-fp-21-640.webp 640w, images/affichage/produit-nodon-sin-4-fp-21-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/produit-nodon-sin-4-fp-21-1200.jpg" srcset="images/affichage/produit-nodon-sin-4-fp-21-640.jpg 640w, images/affichage/produit-nodon-sin-4-fp-21-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Deux vues du module NodOn SIN-4-FP-21 : un petit boîtier blanc et noir à bandeau rouge, avec un bornier à vis sur un côté et le logo Zigbee" width="1200" height="600" loading="lazy" decoding="async">
  </picture>
  <figcaption>Le SIN-4-FP-21 sous ses deux faces : le bornier à vis, le voyant LED et le bouton PRESS. <span class="credit">Rendus produit © NodOn</span></figcaption>
</figure>

### Ses caractéristiques officielles

D’après la notice et la fiche NodOn :

- **Alimentation** : 230 V AC, 50 Hz, pour une consommation propre **inférieure à 1 W**
- **Puissance maximale du radiateur piloté** : **3 680 W**
- **Fil pilote** : 6 ordres
- **Mesure** : puissance instantanée (W) et énergie cumulée, avec une passerelle compatible
- **Radio** : Zigbee 3.0 sur 2,4 GHz, portée annoncée **jusqu’à 40 m en intérieur**, mises à jour **OTA**
- **Bornes** : fils de **1,5 à 4 mm²**, dénudés sur **8 mm**
- **Dimensions** : 40 × 44 × 16,9 mm pour 34 g, indice de protection IP 20
- **Température ambiante** : de -20 à 35 °C dans un boîtier d’encastrement, jusqu’à 40 °C à l’air libre ou dans les boîtiers NodOn (rail DIN, pose en saillie)
- **Garantie** : 2 ans

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/nodon-installation-sortie-de-cable-640.webp 640w, images/affichage/nodon-installation-sortie-de-cable-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/nodon-installation-sortie-de-cable-1200.jpg" srcset="images/affichage/nodon-installation-sortie-de-cable-640.jpg 640w, images/affichage/nodon-installation-sortie-de-cable-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Rendu NodOn d’un module SIN-4-FP-21 placé dans la boîte de sortie de câble, dans le mur derrière un radiateur électrique blanc" width="1200" height="800" loading="lazy" decoding="async">
  </picture>
  <figcaption>Le montage le plus courant : le module dans la boîte de sortie de câble, derrière le radiateur. <span class="credit">Rendu © NodOn</span></figcaption>
</figure>

Chez moi, j’ai installé **5 modules, un par radiateur**, tous **en sortie de câble** : chacun est dans la boîte d’encastrement, derrière la plaque, là où arrive le raccordement du radiateur.

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/photo-module-sortie-de-cable-640.webp 640w, images/affichage/photo-module-sortie-de-cable-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/photo-module-sortie-de-cable-1200.jpg" srcset="images/affichage/photo-module-sortie-de-cable-640.jpg 640w, images/affichage/photo-module-sortie-de-cable-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Un radiateur électrique blanc et, à côté, sur le mur au ras de la plinthe, la plaque de sortie de câble d’où part le câble du radiateur" width="1200" height="1600" loading="lazy" decoding="async" style="max-width:520px;margin-inline:auto">
  </picture>
  <figcaption>Un de mes radiateurs : le module est caché dans la boîte de la sortie de câble, derrière la plaque. L’étiquette de la plaque est floutée. <span class="credit">Photo : XAV59213</span></figcaption>
</figure>

## Ce qu’il te faut

- **Home Assistant** avec **Zigbee2MQTT** et le broker **Mosquitto** (ou un autre broker MQTT). Si tu débutes, mon guide [Commencer avec Home Assistant]({{ '/contenus/guides/commencer-avec-home-assistant/article.html' | relative_url }}) est un bon point de départ.
- **Un coordinateur Zigbee**. Chez moi, c’est le **SMLIGHT SLZB-MR4U**, que je présente dans mon [test du SLZB-MR4U]({{ '/contenus/tests/test-slzb-mr4u-coordinateur-zigbee-thread-matter/article.html' | relative_url }}) et mon [guide d’installation multi-radio]({{ '/contenus/guides/guide-du-smlight-slzb-mr4u-installation-multi-radio-dedie-a-lopen-border-router-pour-matte/article.html' | relative_url }}). Pense à le passer en [SLZB-OS v3.4.6]({{ '/contenus/actualites/slzb-os-v3-4-6-mise-a-jour-stable-coordinateurs-smlight/article.html' | relative_url }}), la dernière version stable.
- **Un SIN-4-FP-21 par radiateur**, et un radiateur **équipé d’un fil pilote** (souvent noir ou gris dans le câble du radiateur).
- **Une phase et un neutre** dans la boîte de sortie de câble, puisque le module s’alimente en 230 V.
- Un tournevis d’électricien, un testeur ou un VAT (vérificateur d’absence de tension), et si besoin des bornes de connexion pour la terre.
- Pour aller plus loin : une **sonde de température Zigbee par pièce** et, si tu veux, des **détecteurs d’ouverture** sur les fenêtres. L’intégration Chauffage s’en sert pour réguler.

Chez moi, les modules sont appairés sur mon instance Zigbee2MQTT « Z2M Maison », qui passe par mon coordinateur **SLZB-MR4U**. Je l’ai déjà mis à jour en [SLZB-OS v3.4.6]({{ '/contenus/actualites/slzb-os-v3-4-6-mise-a-jour-stable-coordinateurs-smlight/article.html' | relative_url }}) : son panneau dans Home Assistant affiche la version actuelle v3.4.6, marquée « Installé ».

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/capture-slzb-mr4u-ota-v3-4-6-640.webp 640w, images/affichage/capture-slzb-mr4u-ota-v3-4-6-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/capture-slzb-mr4u-ota-v3-4-6-1200.jpg" srcset="images/affichage/capture-slzb-mr4u-ota-v3-4-6-640.jpg 640w, images/affichage/capture-slzb-mr4u-ota-v3-4-6-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Fenêtre « Mise à jour du système SLZB (OTA) » du SLZB-MR4U : version actuelle du micrologiciel v3.4.6, notes de version de la v3.4.6 stable et bouton « Flash v3.4.6 » marqué Installé" width="1200" height="735" loading="lazy" decoding="async">
  </picture>
  <figcaption>Mon SLZB-MR4U, le coordinateur de mes modules, déjà passé en SLZB-OS v3.4.6. <span class="credit">Capture : XAV59213</span></figcaption>
</figure>

## Sécurité électrique d’abord

<p class="ha-note">⚠️ <strong>Danger d’électrocution.</strong> On travaille sur du 230 V. <strong>Coupe le disjoncteur du circuit radiateur au tableau</strong>, puis vérifie l’absence de tension avec un VAT avant de toucher un fil. Comme le rappelle NodOn, n’intervient jamais sur le module si sa LED est allumée. Le module doit être placé dans une <strong>boîte de raccordement conforme</strong> et l’installation doit respecter la norme <strong>NF C 15-100</strong>. Si tu n’es pas à l’aise, fais appel à un électricien qualifié : c’est le bon réflexe, pas un aveu de faiblesse.</p>

Trois points auxquels on ne pense pas toujours :

- **Le fil pilote est sous tension** quand il transmet un ordre. Traite-le comme une phase : il ne doit jamais toucher la terre ni rester dénudé.
- **Plusieurs radiateurs peuvent partager un même disjoncteur.** Vérifie au VAT, et pas seulement à l’étiquette du tableau.
- **Ne dépasse pas 3 680 W** par module, et garde-le **dans la boîte d’encastrement** : la notice limite la température ambiante à 35 °C dans ce cas, alors évite de le coincer contre le corps chaud du radiateur.

## Le câblage, borne par borne

Le module a un bornier à vis repéré **L, L ♨, FP, N et N ♨** (le petit radiateur ♨ désigne le côté radiateur). Voici le schéma, redessiné d’après la figure 1 de la notice NodOn :

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/schema-cablage-sin-4-fp-21-640.webp 640w, images/affichage/schema-cablage-sin-4-fp-21-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/schema-cablage-sin-4-fp-21-1200.jpg" srcset="images/affichage/schema-cablage-sin-4-fp-21-640.jpg 640w, images/affichage/schema-cablage-sin-4-fp-21-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Schéma de câblage : la phase et le neutre d’arrivée vont sur les bornes L et N du module ; la phase, le fil pilote et le neutre du radiateur vont sur les bornes L radiateur, FP et N radiateur" width="1200" height="860" loading="lazy" decoding="async">
  </picture>
  <figcaption>Le câblage du SIN-4-FP-21, d’après la notice officielle. <span class="credit">Schéma : XAV59213, d’après la notice NodOn</span></figcaption>
</figure>

Étape par étape, **courant coupé** :

1. **Démonte le passe-câble** du radiateur pour accéder à la boîte de sortie de câble.
2. **Repère les fils** : côté mur, la phase et le neutre d’arrivée ; côté radiateur, sa phase (souvent marron), son neutre (bleu) et son fil pilote (souvent noir ou gris). Les couleurs varient d’un fabricant à l’autre : en cas de doute, vérifie la notice du radiateur.
3. Raccorde la **phase d’arrivée** sur **L** et le **neutre d’arrivée** sur **N**.
4. Raccorde la **phase du radiateur** sur **L ♨**, son **neutre** sur **N ♨** et son **fil pilote** sur **FP**.
5. Si le radiateur a un fil de **terre** vert/jaune, il ne passe pas par le module : il reste raccordé à la terre de la boîte, comme avant.
6. **Vérifie que le fil pilote est bien sur la borne FP** avant de remettre le courant. NodOn insiste sur ce point.
7. Range le module dans la boîte, **remonte le passe-câble** et remets le courant.

<p class="ha-note">💡 Si un ancien fil pilote arrive déjà du mur (depuis un programmateur centralisé, par exemple), demande conseil à un électricien avant de modifier quoi que ce soit.</p>

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/photo-module-encastre-cablage-640.webp 640w, images/affichage/photo-module-encastre-cablage-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/photo-module-encastre-cablage-1200.jpg" srcset="images/affichage/photo-module-encastre-cablage-640.jpg 640w, images/affichage/photo-module-encastre-cablage-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Une boîte d’encastrement orange dans un mur blanc, plaque retirée, avec le module NodOn câblé à l’intérieur et le câble blanc du radiateur qui en sort" width="1200" height="1488" loading="lazy" decoding="async" style="max-width:520px;margin-inline:auto">
  </picture>
  <figcaption>Le module câblé dans la boîte d’encastrement de la sortie de câble, plaque retirée. <span class="credit">Photo : XAV59213</span></figcaption>
</figure>

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/photo-bornes-sin-4-fp-21-640.webp 640w, images/affichage/photo-bornes-sin-4-fp-21-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/photo-bornes-sin-4-fp-21-1200.jpg" srcset="images/affichage/photo-bornes-sin-4-fp-21-640.jpg 640w, images/affichage/photo-bornes-sin-4-fp-21-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Gros plan sur le bornier du module NodOn sorti de sa boîte : les repères L, L radiateur, FP, N et N radiateur, les fils du radiateur et la LED à côté du bouton PRESS" width="1200" height="1600" loading="lazy" decoding="async" style="max-width:520px;margin-inline:auto">
  </picture>
  <figcaption>Le bornier en gros plan : on lit bien les repères L, L ♨, FP, N et N ♨, à côté de la LED et du bouton PRESS. <span class="credit">Photo : XAV59213</span></figcaption>
</figure>

## L’appairage dans Zigbee2MQTT

À la première mise sous tension, **la LED du module clignote en orange** : il cherche un réseau Zigbee. Tu as **15 minutes** pour l’accueillir.

1. Dans Home Assistant, ouvre **Zigbee2MQTT**.
2. Clique sur **« Permit join »** (autoriser l’appairage) pour ouvrir le réseau pendant quelques minutes.
3. Le module rejoint le réseau, Zigbee2MQTT l’**interroge** (l’« interview ») puis le reconnaît comme **NodOn SIN-4-FP-21, « Pilot wire heating module »**. La **LED passe au vert** : c’est gagné.
4. **Renomme-le tout de suite** avec un nom clair, par exemple `radiateur_salon`. Coche l’option de mise à jour de l’ID d’entité Home Assistant pour que les entités suivent le nouveau nom.
5. Referme l’appairage une fois tous tes modules ajoutés.

Si la LED est redevenue orange fixe au bout de 15 minutes sans réseau trouvé, **un appui bref sur le bouton** relance la recherche.

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/capture-z2m-page-module-640.webp 640w, images/affichage/capture-z2m-page-module-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/capture-z2m-page-module-1200.jpg" srcset="images/affichage/capture-z2m-page-module-640.jpg 640w, images/affichage/capture-z2m-page-module-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Page « À propos » d’un module SIN-4-FP-21 dans Zigbee2MQTT : support natif, type Router, réseau monophasé, modèle SIN-4-FP-21 de NodOn, ID et version du firmware" width="1200" height="620" loading="lazy" decoding="async">
  </picture>
  <figcaption>La page d’un de mes modules dans Zigbee2MQTT. Le nom, les adresses et le topic MQTT sont masqués. <span class="credit">Capture : XAV59213</span></figcaption>
</figure>

Sur cette page, Zigbee2MQTT indique **« Native support »** et le type **Router**, alimenté sur le secteur (réseau monophasé). Le module fait donc aussi **routeur Zigbee** : il relaie le signal des appareils voisins, ce qui renforce le maillage de la maison.

### Réinitialiser ou retirer le module

Pour le sortir d’un réseau (ou repartir de zéro), module raccordé et sous tension :

1. **Appuie plus de 5 secondes** sur le bouton : la LED clignote en orange.
2. **Appuie à nouveau brièvement** pour valider. La LED clignote alternativement en rouge et vert, puis en orange.
3. Le module a retrouvé sa configuration d’origine et peut rejoindre un nouveau réseau.

### Les mises à jour du firmware

Zigbee2MQTT gère les **mises à jour OTA** du SIN-4-FP-21. Elles apparaissent dans l’onglet **OTA** de Zigbee2MQTT et, dans Home Assistant, sous forme d’entité de mise à jour du module.

Chez moi, Zigbee2MQTT affiche l’**ID de firmware 3.12.0-3.1.3** et la **version 196867**.

## Les entités dans Home Assistant et les 6 ordres

D’après la documentation Zigbee2MQTT, le module expose :

- **`pilot_wire_mode`** : le mode du fil pilote, une liste de choix. Dans Home Assistant, c’est une entité **`select`**, par exemple `select.radiateur_salon_pilot_wire_mode`. **C’est elle qui compte pour le chauffage.**
- **`power`** : la puissance instantanée en **W**, par exemple `sensor.radiateur_salon_power`.
- **`energy`** : l’énergie cumulée en **kWh**, par exemple `sensor.radiateur_salon_energy`. Tu peux l’ajouter au **tableau de bord Énergie**.
- **`state`** : un interrupteur ON/OFF (`switch.radiateur_salon`).
- **`power_on_behavior`** : le comportement au retour du courant (`off`, `on`, `toggle` ou `previous`).

Les noms d’entités dépendent du nom donné dans Zigbee2MQTT : vérifie-les dans **Paramètres → Appareils et services → Entités**.

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/modes-fil-pilote-home-assistant-640.webp 640w, images/affichage/modes-fil-pilote-home-assistant-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/modes-fil-pilote-home-assistant-1200.jpg" srcset="images/affichage/modes-fil-pilote-home-assistant-640.jpg 640w, images/affichage/modes-fil-pilote-home-assistant-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Les six ordres du fil pilote : Confort (comfort), Confort -1 °C (comfort_-1), Confort -2 °C (comfort_-2), Éco (eco), Hors-gel (frost_protection) et Arrêt (off), avec leur effet" width="1200" height="760" loading="lazy" decoding="async">
  </picture>
  <figcaption>Les 6 ordres et les valeurs utilisées par Zigbee2MQTT et l’intégration Chauffage. <span class="credit">Visuel : XAV59213, d’après Zigbee2MQTT et le README de l’intégration</span></figcaption>
</figure>

Les valeurs de `pilot_wire_mode`, et leur effet selon Zigbee2MQTT :

- **`comfort`** : la température réglée sur le radiateur
- **`comfort_-1`** et **`comfort_-2`** : 1 ou 2 °C de moins
- **`eco`** : 3,5 °C de moins que la consigne du radiateur
- **`frost_protection`** : hors-gel, autour de 7 à 8 °C
- **`off`** : le radiateur ne chauffe plus

Pour tester ton câblage, choisis simplement un mode dans l’entité `select` et regarde la puissance mesurée réagir : en Confort, un radiateur froid se met à consommer ; en Arrêt, la puissance retombe.

Et l’interrupteur ON/OFF ? Chez moi, je n’y touche pas : c’est l’**intégration Chauffage qui le gère**, selon que le **calendrier chauffage** est actif ou non. Pour le reste, tout passe par `pilot_wire_mode`.

## Relier les modules à l’intégration Chauffage

Choisir un mode à la main, c’est bien. Laisser Home Assistant le faire selon l’heure, la présence et la température de chaque pièce, c’est mieux ! C’est le rôle de mon intégration **Chauffage Électrique Fil Pilote FR**, 100 % locale, que tu trouves dans **HACS** (dernière version : [v3.2.0](https://github.com/XAV59213/chauffage/releases/tag/v3.2.0) du 25 novembre 2026). Je la présente aussi sur le [forum]({{ '/sujets/596-chauffage-electrique-fil-pilote-fr-enfin-une-integration-qui-parle-francais/messages.html' | relative_url }}).

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/illustration-maison-zones-chauffage-640.webp 640w, images/affichage/illustration-maison-zones-chauffage-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/illustration-maison-zones-chauffage-1200.jpg" srcset="images/affichage/illustration-maison-zones-chauffage-640.jpg 640w, images/affichage/illustration-maison-zones-chauffage-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Illustration d’une maison et d’un atelier au fond du jardin en hiver, dont les radiateurs brillent de couleurs différentes selon leur mode, reliés à une petite box domotique" width="1200" height="675" loading="lazy" decoding="async">
  </picture>
  <figcaption>Une maison, des pièces, et même une dépendance : chaque radiateur reçoit son propre ordre. <span class="credit">Illustration générée pour l’article</span></figcaption>
</figure>

### Le principe

- Un **thermostat central virtuel** (`climate.electric_heater_central`) expose les 6 ordres comme **presets** : `comfort`, `comfort_-1`, `comfort_-2`, `eco`, `frost_protection` et `off`. Les mêmes noms que Zigbee2MQTT, donc rien à traduire.
- Chaque **radiateur** a son **relais fil pilote** (l’entité `select` du SIN-4-FP-21), sa **sonde de température** et, si tu veux, ses **fenêtres**.
- Trois modes : **Auto** (calendrier, présence, fenêtres), **Chauffage** (mode et consigne envoyés tels quels) et **Éteint**.

### Installer et configurer

1. Dans **HACS**, cherche **Chauffage Électrique Fil Pilote FR**, installe-la puis **redémarre Home Assistant**.
2. **Paramètres → Appareils et services → Ajouter une intégration → Chauffage Électrique Fil Pilote FR**.
3. Crée d’abord le **thermostat** : sonde (ou moyenne des pièces), **calendrier** ou **planning** (`calendar.*` ou `schedule.*`) pour le mode Auto, capteur de présence, fenêtres du salon, météo locale (affichage seulement) et consignes.
4. **Ajoute à nouveau l’intégration pour chaque radiateur** : un nom de pièce, le **relais fil pilote** et la **sonde de la pièce** (obligatoire).

Pour le relais, choisis bien l’entité **`select.<nom>_pilot_wire_mode`** du module, et pas une entité `climate`. Le wiki de l’intégration le rappelle : c’est ce qui permet au thermostat de vraiment couper les radiateurs.

Bonus pratique : le compteur `sensor.<nom>_energy` du SIN-4-FP-21 est **détecté automatiquement** s’il se trouve sur l’appareil du relais. L’intégration affiche alors la consommation réelle de chaque radiateur, et la puissance mesurée sert aussi à repérer un radiateur qui chauffe alors qu’il devrait être coupé.

Mes 5 modules sont configurés dans l’intégration. Voici l’écran **Configurer le radiateur** de l’un d’eux :

- **Relais fil pilote** : l’entité **Pilot wire mode** du module, c’est-à-dire le `select` du SIN-4-FP-21
- **Sonde de température de la pièce** : une sonde de température dans la pièce
- **Capteurs fenêtre de la pièce** : les détecteurs d’ouverture de la pièce
- **Compteur d’énergie** : laissé vide, pour que l’intégration détecte toute seule le `sensor.*_energy` du module
- **Puissance du radiateur** : optionnelle, à 0 ici (0 = non suivie)

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/capture-chauffage-config-radiateur-640.webp 640w, images/affichage/capture-chauffage-config-radiateur-1200.webp 1144w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/capture-chauffage-config-radiateur-1200.jpg" srcset="images/affichage/capture-chauffage-config-radiateur-640.jpg 640w, images/affichage/capture-chauffage-config-radiateur-1200.jpg 1144w" sizes="(max-width: 42em) 92vw, 800px" alt="Fenêtre « Configurer le radiateur » de l’intégration Chauffage : nom de la pièce, relais fil pilote Pilot wire mode, sonde Température, capteurs de fenêtre, compteur d’énergie vide et puissance du radiateur à 0 W" width="1144" height="1672" loading="lazy" decoding="async" style="max-width:420px;margin-inline:auto">
  </picture>
  <figcaption>La configuration d’un de mes radiateurs dans l’intégration Chauffage. Les noms de la pièce, des appareils et des capteurs sont masqués. <span class="credit">Capture : XAV59213</span></figcaption>
</figure>

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/affichage/capture-tableau-de-bord-chauffage-640.webp 640w, images/affichage/capture-tableau-de-bord-chauffage-1200.webp 1200w" sizes="(max-width: 42em) 92vw, 800px">
    <img src="images/affichage/capture-tableau-de-bord-chauffage-1200.jpg" srcset="images/affichage/capture-tableau-de-bord-chauffage-640.jpg 640w, images/affichage/capture-tableau-de-bord-chauffage-1200.jpg 1200w" sizes="(max-width: 42em) 92vw, 800px" alt="Trois cartes d’un tableau de bord Home Assistant sur fond sombre : le thermostat Gestion Chauffage Central à 20,7 °C en Confort, la carte du radiateur du salon et un graphique des températures des pièces sur 24 heures" width="1200" height="383" loading="lazy" decoding="async">
  </picture>
  <figcaption>Un extrait de mon tableau de bord : le thermostat central, un radiateur et les températures des pièces sur 24 h. Le fond d’écran et la légende du graphique sont retirés. <span class="credit">Capture : XAV59213</span></figcaption>
</figure>

### Comment l’intégration décide

En **Auto**, d’après le wiki de l’intégration :

- calendrier **actif** et quelqu’un à la maison : **Confort**
- calendrier **inactif** : le mode configuré (Hors-gel par défaut sur une nouvelle installation)
- **personne à la maison** : **Éco**
- **fenêtre ouverte plus de 45 s** : le radiateur concerné passe en mode fenêtre (Hors-gel par défaut). Une fenêtre du salon fait basculer tous les radiateurs.
- **sonde indisponible** : Hors-gel par sécurité, avec une alerte de pile

La régulation se fait avec la sonde de la pièce : quand la pièce atteint la consigne, le radiateur repasse en Éco (réglable), et il remonte en Confort sous la consigne moins l’hystérésis (0,3 °C par défaut).

Chez moi, la **consigne du thermostat central est réglée sur 20,7 °C**. C’est elle qui commande les modules à travers l’intégration Chauffage : la régulation est faite par l’intégration, avec les sondes de chaque pièce.

### Les dépendances : un bâtiment, un thermostat

Depuis la **v3.2.0**, l’intégration gère **plusieurs bâtiments** : la maison, un atelier, un studio au fond du jardin… Tu crées une entrée **Bâtiment**, puis son **Thermostat** (un par bâtiment, avec tous ses réglages), puis ses **Radiateurs**. Chaque bâtiment a sa saison de chauffe, ses sécurités et ses statistiques. La carte affiche un onglet par bâtiment et le total « Toutes dépendances » du jour.

### La carte du tableau de bord

L’intégration fournit sa propre carte, sans rien installer de plus :

```yaml
type: custom:electric-heater-card
```

Tableau de bord → **Modifier** → **Ajouter une carte** → cherche **Chauffage Fil Pilote**. Le thermostat, les radiateurs, les fenêtres, les sondes et les alertes sont trouvés automatiquement.

## Des automatisations utiles

**Sans l’intégration**, tu peux piloter un module directement. Exemple : passer un radiateur en Hors-gel quand sa fenêtre est ouverte depuis une minute.

```yaml
alias: "Salon : hors-gel si la fenêtre reste ouverte"
triggers:
  - trigger: state
    entity_id: binary_sensor.fenetre_salon
    to: "on"
    for: "00:01:00"
actions:
  - action: select.select_option
    target:
      entity_id: select.radiateur_salon_pilot_wire_mode
    data:
      option: frost_protection
```

**Avec l’intégration**, laisse-la gérer les fenêtres et le planning, et agis sur le thermostat central. Exemple : tout passer en Hors-gel au départ en vacances. Un mode choisi à la main en Auto est gardé jusqu’au prochain changement du calendrier.

```yaml
alias: "Vacances : tout en hors-gel"
triggers:
  - trigger: state
    entity_id: input_boolean.vacances
    to: "on"
actions:
  - action: climate.set_preset_mode
    target:
      entity_id: climate.electric_heater_central
    data:
      preset_mode: frost_protection
```

Remplace les noms d’entités par les tiens (fenêtre, `input_boolean`, radiateur), et vérifie le nom exact du thermostat central dans **Paramètres → Entités**.

<p class="ha-note">ℹ️ Le wiki de l’intégration nomme le thermostat central `climate.electric_heater_central`. Le nom peut varier selon votre installation : vérifiez-le dans <strong>Paramètres → Entités</strong>.</p>

## Dépannage

- **La LED reste orange** : le réseau n’était pas ouvert à temps. Relance « Permit join » puis fais un appui bref sur le bouton du module.
- **Le module n’est pas reconnu ou l’interview échoue** : rapproche-le du coordinateur ou d’un routeur Zigbee (une prise secteur par exemple), puis réessaie. Un module dans une boîte en métal ou derrière un radiateur capte moins bien.
- **Le radiateur ne réagit à aucun ordre** : vérifie que le fil pilote est bien sur **FP** et que le radiateur a vraiment un fil pilote. Certains radiateurs doivent être réglés sur un mode « programmation » ou « automatique » pour obéir au fil pilote : regarde sa notice.
- **La puissance reste à 0 W** : vérifie que la phase et le neutre du radiateur passent bien par **L ♨** et **N ♨**, et non directement par l’arrivée.
- **Le menu du relais est vide dans l’intégration** : cherche `select.*pilot_wire*` dans **Outils de développement → États**.
- **Le radiateur ne suit plus le thermostat** : il a peut-être été réglé à la main. Remets-le en **Auto**, ou change le mode du thermostat central.

## FAQ

**Faut-il un neutre dans la boîte du radiateur ?**
Oui. Le module s’alimente en 230 V entre **L** et **N**, et la phase et le neutre d’arrivée sont nécessaires. Chez moi, le neutre était bien présent à chaque sortie de câble.

**Mon radiateur n’a pas de fil pilote, ça marche quand même ?**
Le SIN-4-FP-21 est fait pour les radiateurs à fil pilote. Pour un radiateur sans fil pilote ou un chauffe-eau en ON/OFF, NodOn propose plutôt son actionneur chauffage électrique **FPS-4-1-00**.

**Peut-on le mettre au tableau électrique ?**
Oui, avec le **boîtier rail DIN** NodOn : il pilote alors le circuit de chauffage correspondant. Chez moi, j’ai choisi la sortie de câble, un module par radiateur.

**Est-ce compatible avec ZHA ?**
L’intégration Chauffage accepte aussi un relais `climate` venant de ZHA. Ce guide se concentre sur Zigbee2MQTT, que j’utilise.

**Et si le courant ou le Zigbee coupe ?**
L’intégration renvoie l’ordre dès qu’un relais revient, puis toutes les 10 minutes par défaut.

## Conclusion

Le SIN-4-FP-21 est la petite pièce qui manque à beaucoup de radiateurs pour entrer dans la maison connectée. Une fois câblé et appairé dans Zigbee2MQTT, il donne à Home Assistant les 6 ordres du fil pilote et la consommation réelle de chaque radiateur. Avec l’intégration Chauffage, tes pièces chauffent quand il le faut, et seulement quand il le faut.

<blockquote>
<p>« Depuis 2 ans, aucun fail : je le garantis les yeux fermés. »</p>
<p>— XAV59213, 5 modules SIN-4-FP-21 à la maison</p>
</blockquote>

Des questions ou un retour sur ton installation ? Viens en parler sur le [sujet de l’intégration Chauffage]({{ '/sujets/596-chauffage-electrique-fil-pilote-fr-enfin-une-integration-qui-parle-francais/messages.html' | relative_url }}) du forum.

## Sources

- [Fiche produit NodOn SIN-4-FP-21](https://nodon.fr/products/module-chauffage-fil-pilote-zigbee) et [article NodOn sur le module](https://nodon.fr/blogs/infos/connectez-vos-radiateurs-a-fil-pilote-en-zigbee-avec-le-module-encastrable-sin-4-fp-21)
- [Notice officielle NodOn (support)](https://support.nodon.fr/support/solutions/articles/150000192080-module-chauffage-fil-pilote-zigbee-sin-4-fp-21-)
- [Page Zigbee2MQTT du NodOn SIN-4-FP-21](https://www.zigbee2mqtt.io/devices/SIN-4-FP-21.html)
- [Intégration Chauffage Électrique Fil Pilote FR (GitHub)](https://github.com/XAV59213/chauffage) et son [wiki](https://github.com/XAV59213/chauffage/blob/main/wiki/Home.md)

**Crédits visuels** : photos et captures de mon installation (modules, Zigbee2MQTT, SLZB-MR4U, intégration Chauffage) : XAV59213 ; rendus du SIN-4-FP-21 et du montage en sortie de câble © NodOn ; schéma de câblage et visuel des 6 ordres : XAV59213 ; le fond de la couverture et l’illustration de la maison sont des illustrations générées pour cet article.
