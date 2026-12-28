---
title: "Commande intelligente de volet roulant ?"
description: "Commande intelligente de volet roulant ? Réponses de XAV59213 des 30 novembre, 2 et 6 décembre 2026 : conseil matériel Zigbee, exemple d’automatisation au coucher du soleil, et explications sur ce qu’est Home Assistant et ce qu’il coûte."
image: /assets/images/vignettes-themes/home-assistant.jpg

date: 2026-11-30
canonical_url: "https://forumdomotique.com/forums/topic/4105-commande-intelligente-de-volet-roulant/"
seo:
  title: "Commande intelligente de volet roulant (sujet 4105) | XAV59213"
cover_alt: "Vignette de rubrique Home Assistant — XAV59213, Forum Domotique"
---
<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/4105-commande-intelligente-de-volet-roulant/">Lire et commenter sur Forum Domotique</a></p>

# Commande intelligente de volet roulant ?

- **Catégorie :** [Café Domotique](https://forumdomotique.com/forums/85-caf%C3%A9-domotique/)
- **Sujet :** https://forumdomotique.com/forums/topic/4105-commande-intelligente-de-volet-roulant/
- **Auteur du premier message du sujet :** un autre membre (XAV59213 a répondu dans ce sujet)
- **Messages de XAV59213 archivés dans cette page :** 3
- **Premier message de XAV59213 :** 30 novembre 2026 à 17:31 (Europe/Paris)
- **Dernier message de XAV59213 :** 6 décembre 2026 à 14:21 (Europe/Paris)

---

## Question d’origine (résumé)

Un autre membre, domi59, a ouvert ce sujet pour remplacer un module de volet roulant et piloter l’ouverture et la fermeture de façon plus moderne, y compris selon le soleil. Le premier message de XAV59213 lui conseille une solution Zigbee et Home Assistant. Le second répond à une question de suivi de domi59 : il souhaite que les volets s’actionnent aussi pendant une absence prolongée, en tenant compte des heures de lever et de coucher du soleil. Le troisième précise ce qu’est Home Assistant et ce qu’il coûte.

---

## Message 1 — 30 novembre 2026 à 17:31 (Europe/Paris)

- **Identifiant :** `5604`
- **Lien :** https://forumdomotique.com/forums/topic/4105-commande-intelligente-de-volet-roulant/?do=findComment&comment=5604

Bonjour Dom,

De mon côté je passe principalement en Zigbee chez moi. Je ne veux plus de modules WiFi ni d’interrupteurs WiFi, et surtout je privilégie le local (pas de dépendance au cloud).

Donc pour ton volet Somfy, je te conseille plutôt un module Zigbee (type NodOn SIN-4-RS-20 ou Nous B4Z) avec une clé Zigbee (SMLIGHT par exemple) + Home Assistant. C’est plus fiable, plus réactif, et tout reste en local.

Pour la luminosité aussi : un capteur Zigbee comme l’**Aqara Light Sensor T1 (GZCGQ11LM)**. Il remonte les lux en local et les automatisations se font dans Home Assistant.

Le DieseRC (WiFi/Tuya) fera le job basique, mais ce n’est plus le type de solution que je recommande.

---

## Message 2 — 2 décembre 2026 à 19:07 (Europe/Paris)

- **Identifiant :** `5613`
- **Lien :** https://forumdomotique.com/forums/topic/4105-commande-intelligente-de-volet-roulant/?do=findComment&comment=5613

Bonjour domi59,

Tu as raison : la plupart des capteurs de luminosité vendus sont des capteurs de présence et de luminosité, pensés d’abord pour l’éclairage. Pour piloter des volets au rythme du soleil, on peut d’ailleurs s’en passer. Home Assistant calcule chaque jour les heures de lever et de coucher du soleil pour ta ville, et l’automatisation fonctionne aussi bien quand tu es là qu’en ton absence, même pendant plusieurs semaines.

Pour exemple, voici celle que j’utilise chez moi : elle ferme tous les volets 30 minutes après le coucher du soleil. Il suffit de la coller dans Home Assistant (Automatisations, nouvelle automatisation, puis « Modifier en YAML ») et de remplacer les noms de volets par les tiens :

```yaml
alias: Fermeture des volets (soleil + 30 min)
description: Ferme les volets 30 minutes après le coucher du soleil
triggers:
  - trigger: sun
    event: sunset
    offset: "00:30:00"
conditions: []
actions:
  - action: cover.close_cover
    target:
      entity_id:
        - cover.volet_cuisine
        - cover.volet_salon
        - cover.volet_chambre
mode: single
```

Pour l’ouverture, même principe avec `event: sunrise`.

Avant d’aller plus loin, j’ai besoin de deux précisions pour bien te conseiller :

1. Sur quel module de volet roulant pars-tu (marque et modèle, Zigbee, Wi-Fi ou autre) ? Ou bien tu n’as pas encore choisi ?
2. As-tu l’intention d’utiliser Home Assistant, ou plutôt une autre box ou l’application du fabricant ?

Au plaisir,
— XAV59213

---

## Message 3 — 6 décembre 2026 à 14:21 (Europe/Paris)

- **Identifiant :** `5623`
- **Lien :** https://forumdomotique.com/forums/topic/4105-commande-intelligente-de-volet-roulant/?do=findComment&comment=5623

Bonjour Dom59,

Oui, Home Assistant est un logiciel de domotique, et il est entièrement gratuit et libre (open source). Il réunit dans une seule application tous les appareils de la maison, quelle que soit leur marque : volets, éclairage, chauffage, caméras, capteurs… et c’est lui qui fait tourner les automatisations, comme celle que j’ai partagée pour fermer les volets au coucher du soleil.

Le seul coût, c’est la machine qui le fait tourner en permanence à la maison. Si tu es chez Free avec une Freebox qui accepte les machines virtuelles, tu peux l’installer directement dessus, sans rien acheter de plus. Sinon, un Raspberry Pi fait très bien l’affaire : j’ai raconté toute ma démarche dans mon tuto [Créer sa box domotique parfaite : de l’impression 3D à la configuration Home Assistant](https://forumdomotique.com/forums/topic/402-cr%C3%A9er-sa-box-domotique-parfaite-de-limpression-3d-%C3%A0-la-configuration-home-assistant/). Selon tes modules, il faut parfois ajouter une clé Zigbee. Il existe aussi un abonnement, Home Assistant Link, mais il est facultatif : il sert surtout à piloter la maison à distance très simplement, et il finance le projet.

Tout fonctionne en local, sans dépendre d’un cloud de fabricant, et c’est justement ce qui permet à tes volets de suivre le soleil même quand tu es absent pendant longtemps.

Et si tu veux voir à quoi ça ressemble avant d’investir quoi que ce soit, [@CedricMD](https://forumdomotique.com/profile/7-cedricmd/) a mis à disposition une maison de démonstration : tu peux tester Home Assistant gratuitement, en quelques secondes, sur [testhomeassistant.fr](https://testhomeassistant.fr). Il en parle dans son article [Pas encore prêt pour le serveur ? Essayez Home Assistant gratuitement en 3s !](https://forumdomotique.com/forums/topic/484-pas-encore-pr%C3%AAt-pour-le-serveur-essayez-home%E2%80%AFassistant-gratuitement-en-3s/)

Si tu veux te lancer, je peux t’indiquer par quoi commencer.

Au plaisir,
— XAV59213

---

## Message 4 — 7 décembre 2026 à 19:36 (Europe/Paris)

- **Identifiant :** `5631`
- **Lien :** https://forumdomotique.com/forums/topic/4105-commande-intelligente-de-volet-roulant/?do=findComment&comment=5631

Bonjour Dom,

Merci pour ton retour, je comprends tout à fait : pour un seul volet, Home Assistant peut paraître un peu lourd, surtout quand le temps manque.

Le DieseRC que tu as commandé pourra déjà te donner la commande depuis le téléphone, et tu pourras toujours te lancer plus tard si tu en as envie. Quand tu auras un moment, n'hésite pas, je serai là pour t'indiquer par où commencer.

Au plaisir,
— XAV59213

🏠 Ma vitrine : [xav59213.github.io/forumdomotique](https://xav59213.github.io/forumdomotique/)
🔌 [Mes intégrations](https://xav59213.github.io/forumdomotique/mes-integrations/) · 📘 [Tutos et guides](https://xav59213.github.io/forumdomotique/guides/) · ☕ [Le coin bistrot](https://xav59213.github.io/forumdomotique/coin-bistrot-de-la-domotique/)

---
