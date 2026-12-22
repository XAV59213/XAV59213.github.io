---
layout: ha-release
title: "Home Assistant 2026.12 : des volets qu’on attrape, des boutons qui en font plus, et Home Assistant Link"
short_title: "2026.12 : des volets qu’on attrape"
description: "Home Assistant 2026.12 (2 décembre 2026) en français : dialogue des volets redessiné, boutons multi-appuis, voix nouvelle génération et 15 nouvelles intégrations."

excerpt_fr: "Le dialogue des volets dessine votre volet et se commande en l’attrapant, les boutons gèrent double appui et appui long, la voix nouvelle génération arrive dans Labs et Home Assistant Cloud devient Home Assistant Link. Pour nous : volets Freebox et alerte Météo-France à vérifier."
image: /actualite-home-assistant/home-assistant-2026-12/images/cover.png
cover_alt: "Couverture : nouveautés de Home Assistant 2026.12, décembre 2026"
date: 2026-12-02
release_date: 2026-12-02
section: actualite-ha
featured: true
version: "2026.12"
month: "Décembre 2026"
official_title: "2026.12: Under cover 🪟"
release_url: https://www.home-assistant.io/blog/2026/12/02/release-202612/
changelog_url: https://www.home-assistant.io/changelogs/core-2026.12/
tags: [home-assistant, mise-a-jour, 2026.12, volets, home-assistant-link]
seo:
  title: "Home Assistant 2026.12 – volets et boutons multi-appuis | XAV59213"
  type: NewsArticle
gallery:
  - src: images/cover-more-info.webp
    caption: "Le nouveau dialogue des volets : le dessin du volet est la commande, avec des positions favorites en dessous."
  - src: images/timer-list-dialog.webp
    caption: "Les minuteurs vocaux d’un satellite, avec compte à rebours, dans la nouvelle entité Liste de minuteurs."
  - src: images/camera-player.webp
    caption: "Le lecteur de caméra de Home Assistant : le même sur tous les navigateurs et dans les applications."
  - src: images/energy-batteries.webp
    caption: "Tableau Énergie : deux batteries domestiques mesurées par sens de circulation, et non plus estimées."
  - src: images/energy-suggestions.webp
    caption: "Paramètres › Énergie liste les compteurs oubliés et propose de les ajouter au tableau."
  - src: images/add-device-or-integration.webp
    caption: "Le dialogue unique « Ajouter un appareil ou une intégration », avec navigation par catégorie."
  - src: images/startup-details.webp
    caption: "Suivre le démarrage de Home Assistant en direct, intégration par intégration."
  - src: images/integration-health.webp
    caption: "L’élément « Santé » d’une intégration : entités disponibles, réparations, erreurs du journal."
  - src: images/database-usage.webp
    caption: "La carte Base de données de la page Stockage : quelles tables et quelles entités prennent de la place."
  - src: images/link-settings.webp
    caption: "Home Assistant Cloud devient Home Assistant Link dans les Paramètres."
---

Il y a des versions qui ajoutent des fonctions, et d’autres qui changent la façon dont on touche sa maison du bout des doigts. La **2026.12**, sortie le **2 décembre 2026** et dernière version de l’année, est de la seconde espèce. Son titre officiel, « *Under cover* », annonce la couleur : le **dialogue des volets est redessiné de zéro**, et l’on commande désormais un volet en **attrapant son dessin**. Frenck, qui en a fait sa nouveauté préférée, rappelle que l’ancien curseur à l’envers « n’a jamais eu beaucoup de sens pour une porte de garage ». Autour de ce morceau de choix : des **boutons qui comprennent le double appui et l’appui long**, quelle que soit leur marque, une **voix nouvelle génération** à essayer dans Labs, un **lecteur de caméra** enfin identique partout, des **batteries mesurées** dans le tableau Énergie, et **15 nouvelles intégrations**. Et, sans rien avoir à faire, vous verrez **Home Assistant Cloud devenir Home Assistant Link**.

<div class="ha-callout" markdown="1">
**Mise à jour de sécurité du 10 décembre 2026 :** si vous êtes en 2026.12.0 ou 2026.12.1, passez en **2026.12.2 ou plus récent**. Cette version corrige des failles critiques dans la bibliothèque orjson, et l’accès distant Home Assistant Link a été désactivé sur les versions 2026.12.1 et antérieures en attendant. [Lire l’article : faille orjson, ce qu’il faut faire]({{ '/contenus/actualites/faille-orjson-home-assistant-2026-12-2-mise-a-jour-securite/article.html' | relative_url }}).
</div>

<div class="ha-callout info" markdown="1">
**En bref**
- 🪟 **Volets** : un dialogue qui dessine votre volet et se commande en l’attrapant, des positions favorites, des volets ouverts affichés en bleu.
- 🔘 **Boutons** : double, triple ou quadruple appui, appui long qui se répète, relâchement, avec les mêmes déclencheurs pour toutes les marques compatibles.
- 🗣️ **Voix nouvelle génération** (Labs), minuteurs vocaux visibles et pilotables dans Home Assistant, lecteur de caméra unifié.
- ⚡ Tableau **Énergie** : batteries mesurées par sens de circulation, compteurs oubliés signalés.
- 🔗 **Home Assistant Cloud devient Home Assistant Link**, rien à faire de votre côté.
- 🇫🇷 Pour nous : la **Freebox pilote les volets roulants**, et l’**état de l’alerte Météo-France** change (à vérifier dans vos automatisations).
</div>

## ✨ Les nouveautés phares

### 🪟 Un dialogue de volets qu’on attrape

Stores, volets roulants, rideaux, portes de garage, portails : pour Home Assistant, ce sont tous des *covers*, et jusqu’ici ils partageaient tous le même dialogue, avec un curseur à l’envers et quelques boutons. Logique pour certains, déroutant pour d’autres. Les notes officielles le disent joliment : on n’avait jamais l’impression de commander la chose suspendue devant sa fenêtre.

Le nouveau dialogue affiche un **dessin de votre volet**, adapté à son type : un volet roulant ressemble à un volet roulant, une porte de garage à une porte de garage. Et **ce dessin est la commande**.

{% include ha-figure.html src="images/cover-more-info.webp" caption="Le volet du bureau ouvert à 25 % : le ciel bleu apparaît dans la partie ouverte, les positions favorites sont en dessous." %}

**Pour s’en servir :**
1. Ouvrez un volet depuis une tuile ou une carte : le nouveau dialogue s’affiche.
2. **Touchez** le dessin pour envoyer le volet à cette position, ou **faites-le glisser** pour le déplacer depuis sa position actuelle. Un volet qui ne sait qu’ouvrir et fermer réagit à un glisser au-delà de la moitié.
3. Utilisez au besoin les boutons **Ouvrir**, **Stop** et **Fermer** placés dessous.
4. Ajoutez vos **positions favorites** : « mi-ouvert » n’est plus qu’à un appui.

Les volets avec **inclinaison** ont un sélecteur position / inclinaison, comme le dialogue des lumières passe de la luminosité à la couleur. Les portes, fenêtres et clapets ont un panneau plus simple, car Home Assistant utilise aussi ces types pour des chatières ou des vitres de voiture. Détail d’honnêteté appréciable : le dessin ne montre **que ce que le volet rapporte réellement** ; pendant un mouvement, la position demandée est affichée à part. Pour le clavier et les lecteurs d’écran, le dessin se comporte comme un curseur classique.

Le reste de l’interface suit : les volets ouverts **s’allument en bleu**, comme le ciel du dessin, sur les tuiles et les fonctions de carte, et les icônes sont rafraîchies (les stores bannes ont enfin la leur, les portails s’ouvrent avec de vraies flèches). Ce chantier, né d’une opportunité de la feuille de route de l’Open Home Foundation, est passé par plusieurs tours de design, un prototype cliquable et beaucoup de retours de la communauté ; MotionBlinds, partenaire *Works with Home Assistant*, a même partagé les dessins de sa propre application.

### 🔘 Des boutons qui en font plus

Un bouton au mur reste l’une des plus belles commandes d’une maison : tout le monde le comprend, sans téléphone ni voix. Mais un bouton qui ne connaît qu’un tour, c’est un peu du gâchis, et exploiter le double appui ou l’appui long imposait jusqu’ici des déclencheurs d’appareil différents pour chaque marque, voire un template.

Cette version pose les fondations d’un langage commun :
- Le déclencheur **Bouton appuyé** (*Button pressed*) fonctionne désormais aussi avec les **télécommandes et interrupteurs muraux**. Sous **Nombre d’appuis**, choisissez double, triple ou quadruple appui.
- **Bouton maintenu** (*Button held*) se déclenche quand on maintient le bouton ; avec un **intervalle**, il se répète tant qu’on le tient (idéal pour faire varier une lumière pas à pas).
- **Fin du maintien** (*Button hold ended*) se déclenche au relâchement : démarrer les stores à l’appui long, les arrêter quand on lâche.
- Une condition **Le bouton est maintenu** (*Button is being held*) permet un effet « touche Maj » : un bouton fait autre chose tant qu’on en tient un autre.

Tout se règle dans l’éditeur d’automatisations, en ciblant la télécommande ou même une pièce entière. Trois précisions officielles : c’est **un début** (aujourd’hui, **ZHA**, pour la plupart des télécommandes et interrupteurs Zigbee, et **Universal Devices ISY/IoX** gèrent tout ; **Lutron Caséta** et **OpenDisplay** gèrent *Bouton appuyé*, les autres intégrations suivront) ; un bouton ne peut faire que ce qu’il signale (pas de double appui s’il ne rapporte pas les appuis multiples) ; et **les automatisations existantes ne changent pas**.

### 🗣️ Essayer la voix nouvelle génération

Votre téléviseur a déjà allumé le salon en prononçant quelque chose qui ressemblait à « Okay Nabu » ? C’est que la détection du mot d’activation tourne sur une petite puce, et qu’elle doit être rapide, donc un peu zélée. La voix nouvelle génération ajoute un **deuxième avis** : quand un satellite se réveille, Home Assistant envoie ce bout d’audio à un **modèle bien plus grand**, qui vérifie que le mot d’activation a vraiment été dit. Sinon, rien ne se passe. Ce modèle tourne dans une nouvelle app **Voice Support**, sur votre propre matériel.

Deux bénéfices en découlent : **plus besoin d’attendre le bip** (« Okay Nabu, allume les lumières » d’une traite) et **moins de commandes coupées**, l’app détectant mieux la fin de la phrase, les voix douces et celles des enfants.

**Pour l’essayer :** **Paramètres › Système › Labs**, activez **Next-generation voice**. Sur Home Assistant OS, l’app et l’intégration **Voice support** s’installent toutes seules (et disparaissent si vous désactivez) ; sur Home Assistant Container, vous lancez l’app vous-même, comme l’explique la documentation. À savoir : c’est un **aperçu**, seuls **Okay Nabu**, **Hey Jarvis** et **Hey Mycroft** sont vérifiés pour l’instant, et la **Voice Preview Edition** a besoin de son **firmware bêta**.

**Les minuteurs vocaux entrent dans la maison.** Les minuteurs lancés à la voix sur un satellite ESPHome (comme la Voice Preview Edition) vivent désormais dans une nouvelle entité **Liste de minuteurs**. On peut donc les démarrer depuis une automatisation (trois minutes de thé quand la bouilloire s’arrête), les prolonger, les mettre en pause, les annuler, ou recevoir une notification à la fin. Une carte dédiée affiche tous les minuteurs d’un satellite avec un compte à rebours en direct.

{% include ha-figure.html src="images/timer-list-dialog.webp" caption="Deux minuteurs en cours (pain et pâtes) sur une Voice Preview Edition, avec ajout d’une minute, pause et annulation." %}

### 📹 Un lecteur de caméra identique partout

Ouvrir une caméra donnait jusqu’ici le lecteur vidéo du navigateur : différent dans Chrome, Safari, Firefox et les applications Companion, et parfois privé de fonctions comme l’image dans l’image. Le dialogue des caméras a désormais **son propre lecteur** :
- **Zoom** au pincement, au double clic ou avec Ctrl/Cmd et la molette, avec une mini-carte qui montre la zone regardée.
- **Image dans l’image**, y compris pour les caméras **MJPEG**.
- Un **badge** indique l’état du flux ; un clic explique le mode de transmission utilisé (WebRTC, HLS ou MJPEG).
- **L’écran reste allumé** tant que la caméra est ouverte : la tablette de l’entrée ne s’endort plus pendant qu’on regarde qui sonne.

{% include ha-figure.html src="images/camera-player.webp" caption="Le nouveau lecteur sur une caméra d’entrée : badge « Live », son, image dans l’image et plein écran." %}

### ⚡ Un tableau Énergie plus juste

**Batteries mesurées plutôt que devinées.** Le tableau Énergie ne connaissait que l’énergie entrée et sortie de votre batterie domestique ; d’où elle venait et où elle allait n’était qu’une estimation, parfois fausse (une charge nocturne sur le réseau pouvait apparaître comme solaire). Si votre batterie le permet, vous déclarez maintenant l’énergie **par sens de circulation** : depuis le réseau, depuis le solaire, vers la maison, vers le réseau. Les cartes et le graphique de flux utilisent alors les vraies valeurs. La capacité utile peut aussi venir d’un **capteur**, et les batteries qui ne rapportent qu’un total continuent de fonctionner comme avant.

{% include ha-figure.html src="images/energy-batteries.webp" caption="Deux batteries domestiques dans l’onglet Électricité : charge et décharge heure par heure, et répartition des flux." %}

**Les compteurs oubliés.** Qui n’a jamais ajouté une prise connectée en oubliant de la mettre dans le tableau Énergie ? **Paramètres › Énergie** liste désormais les compteurs d’énergie, de gaz et d’eau absents du tableau, sur le bon onglet. On choisit leur rôle (consommation réseau, production solaire, appareil individuel…), puis **Ajouter**, ou **Ignorer** pour ne plus en entendre parler.

{% include ha-figure.html src="images/energy-suggestions.webp" caption="31 compteurs pas encore dans le tableau Énergie, chacun avec un menu « Ajouter comme »." %}

Et aussi : réglages des sources ouverts **en pleine page**, option **Combiner les sources** de même type, **appareils au gaz** individuels (cuisinière, chaudière), **coût net** de la période sur le graphique d’électricité, et le graphique *Power sources* renommé *Power profile*.

### 🔗 Home Assistant Cloud devient Home Assistant Link

Annoncé en octobre, le changement de nom est effectif : **même service, nouveau nom, nouvelle icône**. Les sauvegardes cloud s’appellent désormais **sauvegardes hors site**. Il n’y a **rien à faire** : abonnement, accès à distance, voix et sauvegardes continuent de fonctionner, et l’intégration garde le domaine `cloud`, donc votre YAML, vos automatisations et vos scripts ne bougent pas.

Les notes en profitent pour remettre les pendules à l’heure : Home Assistant appartient à l’**Open Home Foundation**, une fondation à but non lucratif, et non à une entreprise. **Nabu Casa** en est un partenaire commercial, qui exploite Home Assistant Link, fabrique le matériel officiel et reverse l’essentiel des bénéfices des abonnements à la fondation.

{% include ha-figure.html src="images/link-settings.webp" caption="La page Home Assistant Link des Paramètres : accès à distance, sauvegardes hors site, voix et application Companion." %}

### 🔍 Mieux comprendre ce que fait Home Assistant

- **Trouver, puis ajouter.** Tout commence par un seul dialogue, **Ajouter un appareil ou une intégration** : d’abord ce qui a été découvert, puis l’ajout d’un appareil Zigbee, Z-Wave ou Matter, et une navigation par **catégorie** (Climat, Stores et rideaux…) ou par **marque**. La recherche couvre marques, catégories, intégrations et entrées, avec un filtre local / cloud.
- **Regarder Home Assistant démarrer.** Pendant un redémarrage, le bouton d’information du message de démarrage montre en direct combien d’intégrations sont prêtes, lesquelles se configurent et depuis combien de temps, lesquelles ont échoué ; une fois démarré, on voit la durée totale et les plus lentes.
- **Cette intégration va-t-elle bien ?** Un élément **Santé** dans le menu ⋮ de chaque intégration réunit état, entités disponibles, réparations ouvertes, erreurs et avertissements récents du journal, et temps de configuration, chaque problème renvoyant à l’endroit où le corriger.
- **Pourquoi ma base de données est-elle si grosse ?** **Paramètres › Système › Stockage** gagne une carte **Base de données** : **Calculer**, et elle montre la taille, les tables, l’espace inutilisé et surtout **les entités responsables**. La page Stockage est désormais disponible sur **tous les types d’installation**, Container compris.

{% include ha-figure.html src="images/add-device-or-integration.webp" caption="Le dialogue « Ajouter un appareil ou une intégration », ici sur la catégorie Stores et rideaux." %}

{% include ha-figure.html src="images/startup-details.webp" caption="152 intégrations sur 159 prêtes après 47 secondes : le démarrage suivi en direct." %}

{% include ha-figure.html src="images/integration-health.webp" caption="La fiche Santé d’une imprimante injoignable : configuration en échec, entités indisponibles." %}

{% include ha-figure.html src="images/database-usage.webp" caption="La carte Base de données : 337 Mo, la taille de chaque table et les entités les plus gourmandes." %}

### 🤖 Un assistant IA qui aide à configurer

Après le dépannage le mois dernier, l’assistant IA apprend à **configurer et ranger**. « Ajoute les nouveaux capteurs, donne-leur des noms clairs, range-les dans la bonne pièce et mets-leur l’étiquette Sécurité » : l’assistant ajoute l’intégration, renomme les appareils et les répartit dans vos pièces, vous vérifiez. Il peut aussi lire une automatisation et ses traces pour expliquer pourquoi la lumière du couloir ne s’est pas allumée. La même chose fonctionne depuis une application d’IA externe via le serveur **Model Context Protocol** (**Paramètres › Système › IA**).

Pour tout le monde : « éteins les lumières dans 5 minutes » marche depuis n’importe quel appareil, et une annonce peut être **diffusée dans une seule pièce** ou un étage. Pour les administrateurs, le jeu d’outils **Home Assistant** s’étoffe beaucoup (intégrations, entrées, pièces, étages, étiquettes, énergie, statistiques, réparations, apps). Deux garde-fous officiels : ces outils **agissent sans demander**, d’où le conseil de garder un assistant séparé, limité au **contrôle des appareils**, pour l’usage quotidien ; et ils sont **réservés aux administrateurs**, le serveur MCP pouvant n’exposer que des outils en **lecture seule**.

## 🧩 Nouvelles intégrations

✅ **15 nouvelles intégrations** :
- **Electrolux**, développée par Electrolux elle-même, pour les appareils Electrolux, AEG et Frigidaire (lave-vaisselle, lave-linge, sèche-linge, réfrigérateurs, fours, hottes, purificateurs, climatiseurs, robots aspirateurs…).
- **E3/DC** (centrale d’énergie domestique HagerEnergy, en local), **Powersensor** (prises et capteurs, en local), **Intesis Modbus** (passerelle Modbus pour climatiseur, une unité Mitsubishi Heavy Industries pour commencer).
- **Tile BLE** : vos traceurs Tile en Bluetooth, **sans le cloud Tile**, avec un bouton pour les faire sonner.
- **Trimlight** (éclairage extérieur permanent Edge Pro, en local) et **BUSY Bar** (afficheur de statut de bureau).
- **Infrarouge** : **BenQ Projector**, **Croma**, **Daikin**, **Fujitsu**, **NAD** et **Sony Infrared**, à piloter via un émetteur infrarouge déjà configuré (avec un récepteur, Home Assistant suit même la télécommande d’origine).
- **Liste de minuteurs** (*Timer list*) et **Voice support**, briques des nouveautés vocales décrites plus haut.

S’y ajoutent des intégrations virtuelles pour mieux trouver les marques (AEG, Frigidaire et +Home via Electrolux ; plusieurs marques de poêles via **Palazzetti**, dont Godin, Invicta et Jøtul ; plusieurs marques de piscines via **NeoPool**). Côté communauté, **1 578 intégrations** ont rejoint le **Marketplace** depuis la 2026.11, et c’est là qu’arriveront désormais la plupart des nouveautés : les intégrations intégrées à Home Assistant seront dorénavant **sélectionnées** par l’équipe.

**Compensation**, **EPH Controls**, **London Air**, **Meraki**, **MeteoAlarm** et **Microsoft Text-to-Speech** passent par l’interface. **Crownstone** (service cloud fermé) et **Fitbit** (API Web arrêtée par Google le 2 novembre 2026, à remplacer par **Google Health**) sont retirées.

## 🔧 Améliorations notables

- 🇫🇷 **Freebox** : pilotage des **volets roulants** appairés à une Freebox Delta ou Freebox Home, et trafic des ports LAN. **Météo-France** atteint le niveau **or** de l’échelle de qualité. **Overkiz** : fours démarrables et sèche-serviettes Atlantic à niveaux de chauffe.
- **Matter** : dispositifs de fermeture Matter 1.5 (portes de garage, portails, fenêtres de toit) comme volets, vision nocturne des caméras compatibles, nombre de piles des appareils sur batterie.
- **Shelly** : vrais ventilateurs, verrouillage des entrées physiques (contre les petits doigts), action `shelly.command`, **IR Controller Gen4** reconnu comme émetteur/récepteur infrarouge, enregistrements des caméras dans le navigateur multimédia. **ESPHome** reçoit les signaux **radiofréquence** (433 MHz).
- **Philips Hue** : couleur par segment pour les lumières *gradient*. **HomeKit Bridge** : enregistrement **HomeKit Secure Video**. **Ring** : audio bidirectionnel (Labs). **Reolink** : miniatures des enregistrements.
- **Tuya** (gros mois : climatiseurs, détecteurs de chute, disjoncteurs, distributeurs pour animaux…), **UniFi Network** (calendrier des règles de pare-feu) et **UniFi Protect** (détecteurs de fumée), **Alexa Devices** (thermostat et prise Amazon), **SwitchBot** (connexion au compte par le navigateur), **FRITZ!Box Tools** (signal et débit de chaque appareil), **Synology DSM** (mise à jour par paquet), **KNX** (entités suggérées depuis le projet ETS).
- Côté interface, plusieurs vœux du mois « What the Heck?! » exaucés : **dupliquer un dashboard**, couleurs et segments des jauges dans l’éditeur visuel, formats de date prédéfinis, réorganiser les vues **par glisser-déposer**, filtre **Sans pièce**, dernière utilisation des **jetons d’accès longue durée**, prolonger un minuteur au-delà de sa durée initiale, erreurs d’automatisation signalées **sur le champ fautif**, suppression multiple d’automatisations et de scripts.
- Et encore : une page **Santé du réseau** dans ZHA, une action `recorder.get_history`, un capteur d’**usure du disque** dans Supervisor, des **icônes de pièces** suggérées, des graphiques d’historique qui tiennent la dernière valeur, des journaux filtrables par niveau, une meilleure prise en charge des **lecteurs d’écran**, et le **malais** comme nouvelle langue.

## ⚠️ Breaking changes à surveiller

La liste officielle compte une quarantaine d’entrées. Celles qui méritent le plus d’attention :

- 🇫🇷 **Météo-France** : l’état du capteur d’alerte était toujours en français (`Vert`, `Jaune`, `Orange`, `Rouge`). Il devient **`green`, `yellow`, `orange` ou `red`**, affiché dans votre langue. **Mettez à jour vos automatisations, scripts et templates** qui testent cet état.
- **Appareils enfants** : dans **Matter**, **ZHA**, **HomeKit Device** et **UniFi Network**, chaque prise d’une multiprise, canal d’un interrupteur multiple ou port devient un **appareil enfant**. Les identifiants d’entité ne changent pas, mais les **noms affichés** (`friendly_name`) oui, et `device_entities()` / `device_id()` peuvent renvoyer un autre appareil (UniFi).
- **Z-Wave** : **zwave-js-server 3.12.0** minimum (app Z-Wave JS **1.11.0** ou Z-Wave JS UI **11.26.2**). Plusieurs modules de volets prennent la classe de ce qu’ils pilotent (`shutter`, `blind`, `gate`, `shade`) au lieu de `window`, ce qui change les déclencheurs et conditions qui les visent.
- **Inclinaison des lamelles** : basculer l’inclinaison de lamelles fermées à 100 les **ouvre** désormais (BleBox, Lutron Caséta, Qbus, Z-Wave). **Overkiz** : les stores vénitiens **Somfy RTS** à inclinaison seule n’ont plus que des actions d’inclinaison (`cover.open_cover_tilt`…), et la pergola bioclimatique Somfy ouvre ses lames à la verticale. **Matter** : les volets roulants prennent la classe `shutter` au lieu de `awning`.
- **Supervisor** : la commande WebSocket `supervisor/api` est **réservée aux administrateurs** ; l’app communautaire **Home Assistant Matter Hub** doit être en **2.1.0** ou plus.
- **Recorder et SQL** : un `%` suivi de deux chiffres hexadécimaux dans le nom de base ou le chemin SQLite est maintenant décodé ; écrivez `%25` pour garder un `%`.
- **Intégrations personnalisées** : un formulaire qui renvoie un type de résultat en texte (`"form"`, `"abort"`) au lieu de `FlowResultType` **échoue** avec une `TypeError` (déprécié depuis 2022.7).
- Et aussi : **Fitbit** et **Crownstone** retirées ; **ESPHome** (recharger l’intégration efface les minuteurs en cours) ; **Utility Meter** (décalage de 28 jours ramené à 27) ; **Tuya** (unités vides supprimées, statistiques à corriger) ; **AccuWeather** et **Vallox** (valeurs en minuscules) ; **AprilAire** (migration d’adresse MAC irréversible) ; **SmartThings** (plus de connexion via Home Assistant Cloud pour les nouvelles installations) ; **System Bridge** (actions réservées aux administrateurs) ; **BSB-LAN**, **Portainer**, **UniFi Protect** 7.4, **VeSync**… : voir les [notes officielles]({{ page.release_url }}#backward-incompatible-changes).

## 🩹 Versions correctives

Après chaque version mensuelle, Home Assistant publie des versions correctives (en principe une par semaine) qui ne contiennent que des corrections de bugs et des mises à jour de bibliothèques. Voici le détail de celles de la **2026.12**, d’après la liste officielle des changements ; il s’enrichira au fil des sorties. Le nombre indiqué compte tous les changements listés, mises à jour de bibliothèques comprises.

{% include ha-patches.html key="2026-12" %}

## 💾 Conseil de mise à jour

1. **Sauvegarde complète** avant tout, comme à chaque version mensuelle (et vérifiez qu’elle est bien partie hors site si vous utilisez Home Assistant Link).
2. Parcourez les breaking changes, en particulier si vous utilisez **Météo-France**, **Z-Wave** (serveur à mettre à jour d’abord), **Matter / ZHA / UniFi** avec des multiprises, des stores **Overkiz / Somfy RTS** ou l’app **Matter Hub**.
3. Après la mise à jour, ouvrez quelques volets pour découvrir le nouveau dialogue, et passez par **Paramètres › Énergie** pour voir quels compteurs vous aviez oubliés.
4. La voix nouvelle génération reste dans **Labs** : essayez-la, mais en gardant en tête qu’il s’agit d’un aperçu.

<div class="ha-avis" markdown="1">
### 💬 Mon avis

Cette version me parle doublement. D’abord parce que le **nouveau dialogue des volets** est exactement le genre d’amélioration qui rend Home Assistant plus naturel pour toute la famille : on ne règle plus un pourcentage, on attrape un volet. Ensuite parce que l’intégration officielle **Freebox** sait désormais piloter les volets roulants appairés à la Freebox, un sujet que je connais bien en tant qu’auteur de Freebox Homexa : plus il y a de façons propres de piloter ses volets depuis la Freebox, mieux c’est pour tout le monde. Les **boutons multi-appuis** posent des fondations prometteuses, même s’il faudra attendre que les intégrations suivent. Mon seul point de vigilance, et il est bien français : le passage de l’**alerte Météo-France** en `green` / `yellow` / `orange` / `red`, qui cassera silencieusement les automatisations qui testaient « Orange » ou « Rouge ». À vérifier avant de mettre à jour.
</div>

Le nouveau dialogue des volets vous plaît ? Vos automatisations Météo-France ont survécu ? Racontez-le sur [Forum Domotique](https://forumdomotique.com/) !

<p class="ha-signature">— XAV59213</p>
