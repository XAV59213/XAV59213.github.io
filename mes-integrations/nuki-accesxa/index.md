---
title: "Nuki Accès XA : l’intégration Home Assistant (HACS) pour gérer les accès de votre Nuki"
short_title: "Nuki Accès XA"
description: "Nuki Accès XA, intégration HACS officielle : crée et supprime les codes du Keypad Nuki dans Home Assistant, pour la maison principale et les locations."
image: /mes-integrations/nuki-accesxa/images/couverture-nuki-accesxa.jpg
cover_alt: "Couverture : Nuki Accès XA, l’intégration HACS qui gère les accès de votre Nuki dans Home Assistant"
date: 2026-12-06
last_modified_at: 2026-12-19
github_repo: nuki_accesxa
depot: nuki_accesxa
permalink: /mes-integrations/nuki-accesxa/
tags:
  - domotique
  - home-assistant
  - hacs
  - nuki
  - serrure-connectee
  - location
seo:
  title: "Nuki Accès XA : codes Keypad Nuki gérés dans Home Assistant"
faq_inline: true
faq:
  - q: "Faut-il un Bridge Nuki ?"
    a: "Non avec un Smart Lock Pro, qui intègre le Wi-Fi : l’API Nuki Web fonctionne sans Bridge. Il en faut un pour un modèle plus ancien, sans Wi-Fi."
  - q: "Mes codes existants sont-ils modifiés ou supprimés ?"
    a: "Non. Seuls les codes Keypad dont le nom commence par `NA-` (préfixe configurable) sont gérés par l’intégration. Les autres sont affichés dans l’onglet Autorisations, mais jamais modifiés ni supprimés, sauf si vous activez l’option de gestion des autorisations existantes et confirmez chaque action."
  - q: "Combien de codes le Keypad peut-il contenir ?"
    a: "Sur Smart Lock 3.0, 4e et 5e génération, le Keypad accepte 200 codes : l’intégration s’arrête à 190 pour garder une marge, et une réparation signale que la limite approche dès 180 codes. Sur Smart Lock 1.0, 2.0 et sur l’Opener, la limite est de 100 codes : l’intégration s’arrête à 95 et l’alerte arrive à 90."
  - q: "Peut-on ouvrir la porte depuis Home Assistant avec cette intégration ?"
    a: "Seulement si vous activez l’entité `lock` (ou le service `lock_action`) avec un jeton d’API qui a la portée `smartlock.action`. C’est désactivé par défaut : l’entité `lock` est facultative."
  - q: "Pourquoi un code créé n’apparaît-il pas tout de suite sur le Keypad ?"
    a: "L’API Nuki est asynchrone : un code créé devient visible environ 15 à 20 secondes plus tard. L’intégration attend et évite les doublons."
  - q: "Comment installer les blueprints de Nuki Accès XA ?"
    a: "HACS n’installe pas les blueprints. Le dépôt en fournit quinze, pour la maison principale, la location ou tous les logements : on les importe un par un avec les liens « Importer dans Home Assistant » de la section Les blueprints de cette page, puis on crée une automatisation à partir de chacun."
  - q: "L’intégration fonctionne-t-elle sans connexion Internet ?"
    a: "Non. Elle dépend de l’API Nuki Web (connectivité cloud) : il faut un compte Nuki Web et un jeton d’API."
cas_usage:
  - titre: "Louer un logement"
    texte: "Chaque séjour réservé dans un calendrier Home Assistant (Airbnb, Booking, Google Agenda, CalDAV…) ou dans une adresse iCal produit un code Keypad à 6 chiffres. Il est créé quelques jours avant l’arrivée (2 jours par défaut), valable de l’arrivée au départ (16 h et 10 h par défaut, avec 30 minutes de marge), puis supprimé."
  - titre: "Gérer les accès d’une maison principale"
    texte: "Sans réservation, des profils donnent à chacun un code limité à une plage horaire. Le README cite par exemple le ménage le mardi et le vendredi de 9 h à 12 h, ou une infirmière tous les jours de 7 h à 8 h. Chaque passage est notifié et inscrit à l’historique, et un interrupteur suspend un profil pendant les vacances sans perdre son code."
  - titre: "Programmer le code du ménage entre deux séjours"
    texte: "Le profil Ménage est programmé automatiquement du départ (avec un délai) jusqu’à l’arrivée suivante, avec une heure de fin au plus tard et une durée maximale."
---
{% assign nuki_version = site.data.integrations | where: "repo", "nuki_accesxa" | map: "version" | first %}

<p class="ha-kicker">Mes intégrations · HACS · Home Assistant · Nuki</p>

# Nuki Accès XA : l’intégration Home Assistant (HACS) pour gérer les accès de votre Nuki

<figure class="ha-figure">
  <picture>
    <source type="image/webp" srcset="images/couverture-nuki-accesxa.webp 1200w, images/couverture-nuki-accesxa@2x.webp 2400w" sizes="(min-width: 900px) 860px, 100vw">
    <img src="images/couverture-nuki-accesxa.jpg" srcset="images/couverture-nuki-accesxa.jpg 1200w, images/couverture-nuki-accesxa@2x.jpg 2400w" sizes="(min-width: 900px) 860px, 100vw" alt="Couverture : Nuki Accès XA, l’intégration HACS qui gère les accès de votre Nuki dans Home Assistant" width="1200" height="630" loading="eager" decoding="async">
  </picture>
  <figcaption>Nuki Accès XA, une intégration Home Assistant à installer avec HACS. <span class="credit">Visuel : XAV59213. Logos : Nuki, Home Assistant, HACS.</span></figcaption>
</figure>

Créer un code pour un voyageur, le supprimer au départ, savoir qui est passé et quand, ne jamais atteindre la limite des 200 codes du Keypad… Tout cela, l’application Nuki ne le fait pas toute seule, et Home Assistant non plus quand la serrure est branchée en Matter.

> **Nuki Accès XA est désormais disponible dans la liste par défaut de HACS.** Il suffit de la chercher dans HACS pour l’installer.

**Nuki Accès XA** est une nouvelle intégration que Xavier (XAV59213) publie sur GitHub. Elle s’installe avec HACS et pilote les **codes du Keypad Nuki** grâce à l’**API Nuki Web**, pour une **résidence principale** comme pour des **logements en location**.

<div class="ha-callout info">
<p><strong>En bref (état au 19 décembre 2026) :</strong></p>
<ul>
<li><strong>Nom :</strong> Nuki Accès XA, domaine <code>nuki_accesxa</code>, dépôt <a href="https://github.com/XAV59213/nuki_accesxa">XAV59213/nuki_accesxa</a>.</li>
<li><strong>Dernière version publiée :</strong> <a href="https://github.com/XAV59213/nuki_accesxa/releases/tag/v0.16.2">0.16.2</a> (14 décembre 2026, 14 h 28, heure de Paris), licence MIT, Home Assistant <strong>2026.8.0 ou plus récent</strong>.</li>
<li><strong>Matériel prévu :</strong> Nuki Smart Lock Pro (5<sup>e</sup> génération) avec un Keypad 2 NFC. Les autres serrures et l’Opener du compte sont pris en charge, d’après la documentation du dépôt.</li>
<li><strong>Installation :</strong> directement depuis HACS, car elle figure dans la <strong>liste par défaut</strong>.</li>
<li><strong>État :</strong> « quasiment terminée », et ouverte aux contributions.</li>
</ul>
</div>

## Pourquoi cette intégration existe

<div class="ha-avis" markdown="1">
### 💬 Le mot de Xavier

« Pourquoi je l’ai créée : pour compléter en totalité l’intégration. J’ai fait beaucoup de recherches et je n’ai trouvé aucune intégration complète, donc voilà le résultat après 2 semaines non-stop de code. L’intégration est quasiment terminée. N’hésitez pas à créer une issue, ou pour les codeurs une PR, si vous voulez participer à l’amélioration. »
</div>

Pour l’instant, Xavier ne loue pas encore, mais bientôt : c’est pour cela qu’il a mis ce système en place.

Pour comprendre le « pourquoi », deux faits vérifiés.

**1. Matter ne gère pas les codes PIN d’une Nuki.** Avec une Smart Lock Pro appairée en Matter, Home Assistant voit la serrure, mais pas la gestion des codes. Jürgen Pansy l’a écrit, au nom de Nuki, sur le forum des développeurs de Nuki, le 4 avril 2026 : « *Nuki locks currently do not support to manage PIN codes via Matter.* » (les serrures Nuki ne permettent pas, aujourd’hui, de gérer les codes PIN via Matter). La discussion est ici : [Matter support in Home Assistant 2026.4](https://developer.nuki.io/t/matter-support-in-home-assistant-2026-4/39721).

**2. Le Keypad a une limite.** D’après l’[aide officielle de Nuki](https://help.nuki.io/hc/fr/articles/5543038254353), on peut créer jusqu’à **200 codes d’accès** pour le Keypad d’une Smart Lock 4<sup>e</sup> ou 5<sup>e</sup> génération (Pro, Ultra, Go), et au maximum 20 empreintes. Pour une location, créer un code par séjour sans jamais en supprimer mène droit à ce plafond : il faut **créer, puis nettoyer**. C’est précisément ce que l’intégration automatise.

Nuki documente la création et la suppression d’un code Keypad par programme avec l’**API Nuki Web** (`PUT /smartlock/auth` avec le type 13, jeton « Bearer » ; le code a 6 chiffres, sans zéro, et ne commence pas par 12). Nuki Accès XA s’appuie sur elle.

## Ce que fait Nuki Accès XA

Tout ce qui suit est décrit dans le [README du dépôt](https://github.com/XAV59213/nuki_accesxa#readme) (version {{ nuki_version }}) et retrouvé dans le code : assistant de configuration, services, cartes et blueprints.

### Pour une location

- **Un code Keypad par séjour**, créé quelques jours avant l’arrivée (2 jours par défaut), valable de l’arrivée au départ (avec des marges de 30 minutes par défaut), puis **supprimé** après.
- Les réservations viennent d’un **calendrier Home Assistant** (Airbnb, Booking, Google Agenda, CalDAV… via l’intégration « Calendrier distant » pour les liens iCal) ou d’une adresse iCal. Les jours « bloqués » ou « indisponibles » sont ignorés.
- Des **événements** Home Assistant à chaque étape : `nuki_accesxa_arrival`, `nuki_accesxa_guest_arrived` (première ouverture réelle avec le code du séjour) et `nuki_accesxa_departure`.
- Un profil **Ménage entre séjours** : son code est valable du départ à l’arrivée suivante.
- Plusieurs logements, y compris plusieurs logements sur une même serrure (avec les garde-fous décrits dans le README).

<figure class="ha-figure">
  <img src="images/schema-architecture.png" alt="Schéma en quatre étapes : réservations, Nuki Accès XA dans Home Assistant, API Nuki Web, puis serrure Smart Lock Pro et Keypad 2 NFC" width="900" height="1092" style="max-width:min(100%,640px);height:auto" loading="lazy" decoding="async">
  <figcaption>Le chemin d’un code : de la réservation jusqu’à la serrure. <span class="credit">Schéma : XAV59213</span></figcaption>
</figure>

<figure class="ha-figure">
  <img src="images/schema-cycle-code-voyageur.png" alt="Schéma en cinq étapes : réservation lue, code créé deux jours avant, arrivée à 16 h, première ouverture, départ à 10 h et suppression du code" width="900" height="1408" style="max-width:min(100%,640px);height:auto" loading="lazy" decoding="async">
  <figcaption>La vie d’un code voyageur, avec les valeurs par défaut du dépôt. <span class="credit">Schéma : XAV59213</span></figcaption>
</figure>

### Pour une maison principale

- **Profils d’accès** : ménage, médecin, infirmière, gardien, amis, famille, personnalisé, avec jours, plages horaires, dates ou calendrier Home Assistant. Un profil peut être **suspendu** sans perdre son code.
- **Famille** : un code par membre (entités `person`), attribué et affiché en local seulement.
- **Qui est passé, quand** : dernière ouverture, historique des passages, présence estimée des intervenants.
- **Planning des accès** : un calendrier mensuel et hebdomadaire des créneaux, avec les passages réels.
- **Code temporaire en un clic** (30 minutes à 1 jour) et **mode vacances** qui suspend les codes non familiaux avec un aperçu avant validation.
- **Retour des enfants** et **verrouillage quand tout le monde est parti** : désactivés par défaut. Le verrouillage automatique n’envoie que l’ordre « verrouiller », jamais « déverrouiller ».

<figure class="ha-figure">
  <img src="images/carte-planning-acces-maison-principale.jpg" alt="Carte Planning des accès d’une maison principale, vue mensuelle avec des créneaux colorés par groupe" width="828" height="724" loading="lazy" decoding="async">
  <figcaption>Le Planning des accès d’une maison principale. <span class="credit">Capture du dépôt nuki_accesxa, données fictives</span></figcaption>
</figure>


### Veille de la maison principale (depuis la 0.12.0)

Quatre fonctions facultatives, **désactivées par défaut**, s’ajoutent aux profils d’une maison principale (Options → *Fonctions de la maison principale*) :

- **Photo à chaque entrée** : une caméra Home Assistant au choix (Frigate n’est pas obligatoire) prend un instantané, rangé dans un dossier privé, joint à la notification et visible en vignette dans l’historique (administrateurs). Le clip vidéo Frigate n’est pas repris.
- **Sécurité de nuit** : un interrupteur *Mode nuit* par maison ; au début de la plage, la serrure est verrouillée si la porte est fermée (jamais de déverrouillage automatique). Une alerte part à chaque entrée de nuit, et une alerte critique si la porte reste ouverte trop longtemps.
- **Bilan de la semaine** : un résumé réglable (dimanche 19:00 par défaut), avec un service `send_weekly_report`.
- **Batterie anticipée** : une estimation des jours restants pour la serrure. Le Keypad, lui, n’a pas de pourcentage dans l’API Nuki : seulement un indicateur « critique ».

Les séjours de voyageurs ne sont pas photographiés. Aucun code et aucun nom n’apparaissent dans les états, les journaux ou les notifications.

<figure class="ha-figure">
  <img src="images/carte-veille-maison-principale.jpg" alt="Section Surveillance de la maison d’une carte Lovelace : mode nuit, photos des dernières entrées, bilan de la semaine et batterie anticipée" width="828" height="925" loading="lazy" decoding="async">
  <figcaption>La veille de la maison principale, dans la carte. <span class="credit">Capture du dépôt nuki_accesxa, données fictives</span></figcaption>
</figure>

### Nouveautés de la 0.14.0 à la 0.16.2

Entre le 11 et le 14 décembre 2026, Nuki Accès XA est passé de la 0.13.1 à la {{ nuki_version }}. Voici les principales nouveautés, d’après les [notes de version du dépôt](https://github.com/XAV59213/nuki_accesxa/releases).

- **Cinq langues (0.14.1, 0.14.2 et 0.14.3).** L’interface, les cartes, les notifications et les **15 blueprints** existent en **français, anglais, allemand, italien et néerlandais**. La langue suit celle de Home Assistant ; une autre langue retombe sur l’anglais. Le README existe aussi en cinq langues : [français](https://github.com/XAV59213/nuki_accesxa/blob/main/README.md), [anglais](https://github.com/XAV59213/nuki_accesxa/blob/main/README.en.md), [allemand](https://github.com/XAV59213/nuki_accesxa/blob/main/README.de.md), [italien](https://github.com/XAV59213/nuki_accesxa/blob/main/README.it.md) et [néerlandais](https://github.com/XAV59213/nuki_accesxa/blob/main/README.nl.md).
- **Le même code d’un événement à l’autre (0.14.0).** Pour un profil lié à un calendrier, l’option **Garder le même code entre les événements** désactive le code chez Nuki entre deux événements, sans le supprimer, puis le réactive avec le même code à l’événement suivant. Un **filtre sur le titre de l’événement**, facultatif, permet à un même calendrier de servir plusieurs profils, par exemple un gardien d’animaux, des voisins ou des visiteurs.
- **Des codes voyageurs protégés (0.15.0).** Un calendrier iCal **vide ou tronqué** ne supprime plus les codes voyageurs : un code n’est retiré qu’après plusieurs synchronisations réussies sans la réservation (3 par défaut, réglable de 1 à 10), et jamais pendant un séjour en cours ou qui commence dans les 24 heures. Une réservation annulée entraîne donc, par défaut, une suppression différée d’environ 30 à 45 minutes.
- **Une limite de codes selon l’appareil (0.15.0).** La limite est de **200** codes sur Smart Lock 3.0, 4<sup>e</sup> et 5<sup>e</sup> génération (arrêt à 190), et de **100** codes sur Smart Lock 1.0, 2.0 et sur l’Opener (arrêt à 95). Les suppressions de codes sont aussi vérifiées chez Nuki, et relancées si elles n’ont pas été appliquées.
- **Serrures et Opener créés automatiquement (0.15.0).** Toute serrure ou tout Opener du compte Nuki apparaît dans Home Assistant, même s’il n’est rattaché à aucun logement ; on peut le rattacher ensuite, sans doublon. L’auto-évaluation de l’échelle de qualité Home Assistant atteint le niveau **Silver**, ce qui n’est pas une certification officielle.
- **Départ anticipé et état du séjour (0.16.0).** Une action `nuki_accesxa.early_checkout` et un bouton **Départ anticipé**, avec confirmation, sur la carte arrêtent le code du voyageur immédiatement ; ce départ est mémorisé, et le code n’est pas recréé. Un capteur **État du séjour**, pour chaque location, indique où en est le séjour, sans nom ni code. Après une erreur réseau ou un délai dépassé, l’intégration ne crée **aucun code en double**. Entre deux séjours consécutifs, les marges sont aussi bornées pour que deux codes de voyageurs ne soient jamais valables en même temps.
- **Néerlandais relu (0.16.1).** Le néerlandais a été relu par Sjoerd Brenninkmeijer, de [Slimme-woning.nl](https://slimme-woning.nl/), et ses corrections sont appliquées au README, à l’interface, aux blueprints, aux cartes et aux notifications. Seuls les textes affichés changent.
- **Carte sans CDN et calendriers sans blocage (0.16.2).** Cette version apporte deux corrections demandées par la relecture de la liste par défaut de HACS. La carte géographique embarque désormais **Leaflet 1.9.4** (licence BSD 2-Clause) : elle ne télécharge plus cette bibliothèque depuis le CDN unpkg et n’a donc plus besoin d’un CDN. Les calendriers sont lus en dehors de la boucle d’événements, ce qui ne bloque plus Home Assistant. L’usage ne change pas : la carte et la lecture des calendriers se comportent comme avant.
- **Dans la liste par défaut de HACS (17 décembre 2026).** L’intégration a été acceptée dans la liste par défaut de HACS ([demande de fusion n° 15785](https://github.com/hacs/default/pull/15785)) : elle s’installe désormais sans passer par un dépôt personnalisé.

### Pour les deux

- **Cinq cartes Lovelace** avec éditeur visuel, enregistrées automatiquement : carte principale, calendrier, carte géographique, historique des passages et vue d’ensemble (avec une page Statut).
- **Toutes les autorisations de la serrure en lecture seule** : comptes de l’application, codes Keypad, empreintes (rattachées à un code Keypad), télécommandes Fob, badges NFC. Rien n’est modifié sans que vous l’autorisiez dans les options.
- **État de la serrure** : verrouillée ou non, porte, batterie, connexion, firmware, journal d’activité. L’entité `lock` est **facultative** et désactivée par défaut.
- **15 blueprints** d’automatisation, présentés plus bas dans [Les blueprints de Nuki Accès XA](#les-blueprints-de-nuki-accès-xa) : batterie faible, message d’accueil, rappel de fin d’accès, tentatives Keypad refusées, nouvelle autorisation créée hors intégration, porte restée ouverte, télécommande utilisée, sonnerie de l’Opener, etc.
- **Une interface en français, anglais, allemand, italien et néerlandais**, et un capteur « Résumé (Assist) » avec une phrase prête à être lue par la voix.

<figure class="ha-figure">
  <img src="images/carte-vue-ensemble.jpg" alt="Carte Vue d’ensemble : trois logements avec frise des séjours, état de la serrure, batterie et nombre de codes Keypad sur 200" width="828" height="1058" loading="lazy" decoding="async">
  <figcaption>La vue d’ensemble : séjours, serrure, batterie et nombre de codes face à la limite de 200. <span class="credit">Capture du dépôt nuki_accesxa, données fictives</span></figcaption>
</figure>

<div class="ha-note">
<p>📷 <strong>Les captures de cet article viennent de la documentation du dépôt et utilisent des données fictives</strong> (noms de logements et d’intervenants inventés). Elles ne montrent aucune installation réelle, aucun code, aucun nom de voyageur.</p>
</div>

## Ce qu’il faut avant de commencer

1. **Un compte Nuki Web et un jeton d’API.** Nuki Web doit être activé dans l’application Nuki. Ensuite, sur [web.nuki.io](https://web.nuki.io/), ouvre le menu **API** et génère un jeton.
2. **Les bonnes portées (permissions) pour ce jeton** : `smartlock`, `smartlock.auth` et `smartlock.log`. Ajoute `smartlock.action` seulement si tu veux l’entité `lock` ou le service `lock_action`, et `account` si tu veux la liste des utilisateurs du compte.
3. **Une Smart Lock Pro 5<sup>e</sup> génération** (ou une serrure compatible) avec un **Keypad 2 NFC** appairé. Le Wi-Fi de la Smart Lock Pro suffit : aucun Bridge n’est nécessaire pour l’API Nuki Web.
4. **Pour une location : un calendrier** Home Assistant (ou une adresse iCal) qui contient les réservations.

<div class="ha-note">
<p>🔒 <strong>Le jeton d’API donne accès à ta serrure.</strong> Ne le publie jamais (ni dans un message, ni dans une capture d’écran, ni dans une issue GitHub). Il se colle une seule fois dans l’assistant de configuration, et l’intégration ne l’écrit pas dans ses journaux, d’après sa documentation. Si tu le perds de vue, révoque-le sur web.nuki.io et crée-en un autre.</p>
</div>

À savoir : selon ton compte, certaines fonctions de Nuki Web peuvent demander une mise à niveau de l’abonnement (le dépannage du dépôt cite les erreurs 402 et 426).

## Installer Nuki Accès XA avec HACS

Nuki Accès XA fait partie de la **liste par défaut de HACS** : plus besoin de l’ajouter comme dépôt personnalisé.

1. Dans Home Assistant, ouvre **HACS**.
2. Cherche **Nuki Accès XA**, ouvre la fiche, puis clique sur **Télécharger**.
3. **Redémarre Home Assistant**.

Raccourcis : [ouvrir le dépôt dans HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=XAV59213&repository=nuki_accesxa&category=integration) et [lancer la configuration](https://my.home-assistant.io/redirect/config_flow_start/?domain=nuki_accesxa). Pour une **installation manuelle**, copie le dossier `custom_components/nuki_accesxa` dans le dossier `custom_components` de ta configuration, puis redémarre.

## La configuration, pas à pas

1. **Colle le jeton.** L’intégration liste les serrures de ton compte.
2. **Choisis le type de logement** : *Maison principale* ou *Location*. Donne-lui un nom, choisis la ou les serrures, puis (pour une location) le calendrier des réservations. L’adresse et l’emplacement sont facultatifs, mais utiles pour le message d’accueil.
3. **Ajoute d’autres logements ou des profils d’accès**, puis termine.

Le type se choisit **par logement**. Pour une maison principale et un gîte sur deux serrures différentes, crée un logement par serrure. Le type peut se changer plus tard (*Configurer → Changer le type d’un logement*), sans laisser d’entité orpheline.

Si le calendrier devient injoignable, aucun code n’est touché : une **réparation** guide vers un autre calendrier.

## Exemple d’automatisation : le message d’accueil

Cet exemple vient du dépôt (valeurs fictives). Il se déclenche au début d’un séjour, récupère l’adresse et le code, puis envoie un message.

{% raw %}
```yaml
automation:
  - alias: "Message d'accueil voyageur"
    triggers:
      - trigger: event
        event_type: nuki_accesxa_arrival
    actions:
      - action: nuki_accesxa.get_access_info
        data:
          property_id: "{{ trigger.event.data.property_id }}"
          reservation_key: "{{ trigger.event.data.reservation_key }}"
        response_variable: acces
      - action: notify.notify
        data:
          message: >-
            Bienvenue ! Adresse : {{ acces.location.address }}.
            Code du Keypad : {{ acces.code }}.
            Itinéraire : {{ acces.location.links.google_maps }}
            (Waze : {{ acces.location.links.waze }}).
```
{% endraw %}

Le dépôt propose aussi le blueprint **Message d’accueil**, qui fait la même chose sans écrire de YAML, et qui prévient l’agent d’entretien entre deux séjours. Les blueprints ne s’installent pas avec HACS : on les importe par leur adresse, depuis les liens de la section [Les blueprints de Nuki Accès XA](#les-blueprints-de-nuki-accès-xa) ou les boutons du [README](https://github.com/XAV59213/nuki_accesxa#blueprints).

<div class="ha-note">
<p>🔒 Ce message contient le code du Keypad : choisis un service de notification qui arrive vraiment à la bonne personne. Dans Home Assistant, les états, les attributs, les événements et les journaux de l’intégration ne contiennent jamais un code ; seul un administrateur peut le lire, à la demande.</p>
</div>

## Les blueprints de Nuki Accès XA

Un blueprint est un modèle d’automatisation prêt à l’emploi : on l’importe dans Home Assistant, on remplit quelques réglages, et l’automatisation est créée sans écrire une ligne de YAML. Nuki Accès XA en fournit **quinze**, rangés dans le dossier [`blueprints/automation/nuki_accesxa/`](https://github.com/XAV59213/nuki_accesxa/tree/main/blueprints/automation/nuki_accesxa) du dépôt.

Comme le précise le README, **HACS n’installe pas les blueprints** : on les importe un par un avec les liens ci-dessous, qui ouvrent l’import directement dans ton Home Assistant. Ensuite, il suffit de créer une automatisation à partir du blueprint et de choisir l’action à exécuter (une notification, une lumière, une sirène…).

Chaque blueprint indique à quel usage il s’adresse : **maison principale**, **location** ou **tous types**. Leurs noms, descriptions et réglages existent en français et en anglais, et depuis la 0.14.3 aussi en allemand, en italien et en néerlandais, dans un sous-dossier par langue. Chacun propose un réglage *Langue du message*, qui offre les cinq langues. Ils demandent Home Assistant 2026.8.0 ou plus récent.

Les traductions sont les bienvenues : n’hésite pas à ouvrir une [issue](https://github.com/XAV59213/nuki_accesxa/issues/new) ou une [pull request](https://github.com/XAV59213/nuki_accesxa/pulls) sur le dépôt nuki_accesxa pour proposer une autre langue.

<figure class="ha-figure">
  <a href="images/blueprints-liste-home-assistant.jpg" aria-label="Agrandir l’image : Les quinze blueprints Nuki Accès XA importés dans Home Assistant, dans Paramètres → Automatisations et scènes → Blueprints.">
  <picture>
    <source type="image/webp" srcset="images/blueprints-liste-home-assistant.webp">
    <img src="images/blueprints-liste-home-assistant.jpg" alt="Liste des blueprints dans Home Assistant, filtrée sur « Nuki » : les quinze blueprints Nuki Accès XA avec leur étiquette Maison principale, Tous types ou Location, leur type Automatisation, leur nom de fichier et le nombre d’automatisations en cours" width="1658" height="1072" style="max-width:100%;height:auto" loading="lazy" decoding="async">
  </picture>
  </a>
  <figcaption>Les quinze blueprints Nuki Accès XA importés dans Home Assistant, dans Paramètres → Automatisations et scènes → Blueprints. <span class="credit">Capture : installation de Xavier.</span> Touchez ou cliquez sur l’image pour l’ouvrir en taille réelle.</figcaption>
</figure>

### Pour une maison principale

- **Retour des enfants** : prévient au retour d’un enfant (son code Keypad, son empreinte, son badge, son application ou, à défaut, sa présence) et alerte s’il n’est « pas encore rentré » après l’heure prévue. On peut le limiter à un seul enfant. *Utile pour :* savoir que les enfants sont bien rentrés, sans avoir à le demander.<br>
  <a class="bp-import" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FXAV59213%2Fnuki_accesxa%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnuki_accesxa%2Fchild_return.yaml">Importer « Retour des enfants » dans Home Assistant</a>

- **Arrivée ou départ d’un membre de la famille** : envoie une notification quand une personne de la famille arrive ou part, et quand plus personne n’est à la maison. *Utile pour :* suivre les allées et venues de la famille, et savoir quand la maison est vide.<br>
  <a class="bp-import" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FXAV59213%2Fnuki_accesxa%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnuki_accesxa%2Ffamily_presence.yaml">Importer « Arrivée ou départ d’un membre de la famille » dans Home Assistant</a>

- **Verrouillage automatique à la sortie** : réagit quand la serrure a été verrouillée parce que toute la famille est partie, quand le verrouillage a échoué, quand la porte est restée ouverte ou quand une personne de passage est estimée à l’intérieur. Par défaut, il signale l’échec et la porte restée ouverte. *Utile pour :* être prévenu si la porte n’a pas pu être verrouillée au départ de tout le monde.<br>
  <a class="bp-import" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FXAV59213%2Fnuki_accesxa%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnuki_accesxa%2Fauto_lock.yaml">Importer « Verrouillage automatique à la sortie » dans Home Assistant</a>

- **Visite manquée ou passage hors créneau** : prévient quand une visite attendue (médecin, infirmier, ménage, gardien) n’a pas eu lieu pendant son créneau, ou quand un accès sert en dehors de son créneau. *Utile pour :* savoir qu’un intervenant n’est pas venu, ou qu’un accès a servi à une heure inhabituelle.<br>
  <a class="bp-import" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FXAV59213%2Fnuki_accesxa%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnuki_accesxa%2Fhousehold_alert.yaml">Importer « Visite manquée ou passage hors créneau » dans Home Assistant</a>

- **Rappel avant la fin d’un accès** : prévient quelques jours avant la date de fin d’un profil d’accès (3 jours à 9 h par défaut), pour le prolonger ou le laisser expirer. *Utile pour :* ne pas être surpris par un code qui cesse de fonctionner.<br>
  <a class="bp-import" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FXAV59213%2Fnuki_accesxa%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnuki_accesxa%2Fprofile_expiry_reminder.yaml">Importer « Rappel avant la fin d’un accès » dans Home Assistant</a>

- **Sécurité de nuit** : réagit au mode nuit : entrée pendant la nuit, porte ouverte ou verrouillage impossible au début de la nuit, porte restée ouverte trop longtemps. On choisit les situations à signaler et les actions : lumière, sirène, caméra ou message. *Utile pour :* réagir tout de suite à une entrée ou à une porte ouverte pendant la nuit.<br>
  <a class="bp-import" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FXAV59213%2Fnuki_accesxa%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnuki_accesxa%2Fnight_security.yaml">Importer « Sécurité de nuit » dans Home Assistant</a>

<figure class="ha-figure">
  <a href="images/blueprint-child-return.jpg" aria-label="Agrandir l’image : Maison principale : les réglages du blueprint « Retour des enfants ».">
  <picture>
    <source type="image/webp" srcset="images/blueprint-child-return.webp">
    <img src="images/blueprint-child-return.jpg" alt="Réglages du blueprint « Retour des enfants », pour une maison principale, dans Home Assistant : choix facultatif d’un seul enfant, événements à suivre (retour et retard, retour seulement ou retard seulement), actions à exécuter et langue du message" width="1658" height="1072" style="max-width:100%;height:auto" loading="lazy" decoding="async">
  </picture>
  </a>
  <figcaption>Maison principale : les réglages du blueprint « Retour des enfants ». <span class="credit">Capture : installation de Xavier.</span> Touchez ou cliquez sur l’image pour l’ouvrir en taille réelle.</figcaption>
</figure>

<figure class="ha-figure">
  <a href="images/blueprint-automatisation-depuis-blueprint.jpg" aria-label="Agrandir l’image : Une automatisation créée à partir du blueprint « Arrivée ou départ d’un membre de la famille ».">
  <picture>
    <source type="image/webp" srcset="images/blueprint-automatisation-depuis-blueprint.webp">
    <img src="images/blueprint-automatisation-depuis-blueprint.jpg" alt="Automatisation créée dans Home Assistant à partir du blueprint « Arrivée ou départ d’un membre de la famille » : blueprint utilisé, notification à envoyer (service flouté) et langue du message" width="1658" height="1072" style="max-width:100%;height:auto" loading="lazy" decoding="async">
  </picture>
  </a>
  <figcaption>Une automatisation créée à partir du blueprint « Arrivée ou départ d’un membre de la famille ». <span class="credit">Capture : installation de Xavier.</span> Touchez ou cliquez sur l’image pour l’ouvrir en taille réelle.</figcaption>
</figure>

### Pour une location

- **Message d’accueil avec carte et liens** : prépare le message d’accueil du voyageur (code, adresse, liens Google Maps, Waze et Plans), à la création du code ou à l’arrivée, et le transmet à l’action d’envoi de ton choix. Une option prévient aussi l’agent d’entretien quand le code du ménage est programmé entre deux séjours. *Utile pour :* envoyer aux voyageurs un message complet, sans écrire de YAML.<br>
  <a class="bp-import" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FXAV59213%2Fnuki_accesxa%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnuki_accesxa%2Fwelcome_message.yaml">Importer « Message d’accueil avec carte et liens » dans Home Assistant</a>

- **Code ménage par séjour** : prévient quand le code ménage d’un séjour est créé, mis à jour, supprimé, ignoré ou régénéré. Le message ne contient jamais le code, seulement les dates de validité. Il faut d’abord activer l’option *Code ménage par séjour* de la location. *Utile pour :* suivre le code du ménage sans jamais le faire circuler dans une notification.<br>
  <a class="bp-import" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FXAV59213%2Fnuki_accesxa%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnuki_accesxa%2Fcleaner_code.yaml">Importer « Code ménage par séjour » dans Home Assistant</a>

<figure class="ha-figure">
  <a href="images/blueprint-welcome-message-2.jpg" aria-label="Agrandir l’image : Location : les réglages du blueprint « Message d’accueil avec carte et liens ».">
  <picture>
    <source type="image/webp" srcset="images/blueprint-welcome-message-2.webp">
    <img src="images/blueprint-welcome-message-2.jpg" alt="Réglages du blueprint « Message d’accueil avec carte et liens », pour une location, dans Home Assistant : identifiant du logement, moment d’envoi, début et fin du message, action d’envoi et langue du message" width="1658" height="1072" style="max-width:100%;height:auto" loading="lazy" decoding="async">
  </picture>
  </a>
  <figcaption>Location : les réglages du blueprint « Message d’accueil avec carte et liens ». <span class="credit">Capture : installation de Xavier.</span> Touchez ou cliquez sur l’image pour l’ouvrir en taille réelle.</figcaption>
</figure>

### Pour tous les logements

- **Batterie faible (serrure et Keypad)** : prévient quand la batterie de la serrure ou du Keypad devient critique, puis rappelle tous les N jours (2 par défaut) tant que le problème dure. *Utile pour :* changer les piles avant que la serrure ne tombe en panne.<br>
  <a class="bp-import" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FXAV59213%2Fnuki_accesxa%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnuki_accesxa%2Flow_battery.yaml">Importer « Batterie faible (serrure et Keypad) » dans Home Assistant</a>

- **Tentatives Keypad refusées** : alerte après un nombre de codes, d’empreintes ou de badges refusés dans un laps de temps (3 refus en 10 minutes par défaut). Le code saisi n’est jamais transmis. *Utile pour :* repérer une possible tentative d’intrusion.<br>
  <a class="bp-import" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FXAV59213%2Fnuki_accesxa%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnuki_accesxa%2Finvalid_code.yaml">Importer « Tentatives Keypad refusées » dans Home Assistant</a>

- **Nouvelle autorisation hors intégration** : prévient quand un compte de l’application, un code Keypad, une télécommande ou un badge est créé en dehors de Nuki Accès XA, par exemple depuis l’application Nuki. *Utile pour :* savoir tout de suite qu’un accès a été ajouté sans passer par l’intégration.<br>
  <a class="bp-import" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FXAV59213%2Fnuki_accesxa%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnuki_accesxa%2Funmanaged_auth.yaml">Importer « Nouvelle autorisation hors intégration » dans Home Assistant</a>

- **Porte restée ouverte** : prévient quand la porte reste ouverte plus longtemps que le délai réglé (5 minutes par défaut), avec des rappels. On peut se limiter aux alertes renforcées (mode nuit, tout le monde parti, mode vacances, location vide). *Utile pour :* ne pas laisser la porte ouverte sans le savoir.<br>
  <a class="bp-import" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FXAV59213%2Fnuki_accesxa%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnuki_accesxa%2Fdoor_left_open.yaml">Importer « Porte restée ouverte » dans Home Assistant</a>

- **Porte ouverte alors que verrouillée** : prévient quand le détecteur de porte signale une porte ouverte alors que la serrure est verrouillée, une seule fois tant que cet état dure. *Utile pour :* repérer un état inhabituel : porte forcée ou détecteur à recaler.<br>
  <a class="bp-import" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FXAV59213%2Fnuki_accesxa%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnuki_accesxa%2Fdoor_locked_open.yaml">Importer « Porte ouverte alors que verrouillée » dans Home Assistant</a>

- **Télécommande utilisée** : déclenche une scène, une arrivée ou une notification quand une télécommande Nuki Fob est utilisée. *Utile pour :* lancer une scène d’arrivée, par exemple, quand on ouvre avec la télécommande.<br>
  <a class="bp-import" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FXAV59213%2Fnuki_accesxa%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnuki_accesxa%2Ffob_used.yaml">Importer « Télécommande utilisée » dans Home Assistant</a>

- **Sonnerie (Nuki Opener)** : réagit quand le Nuki Opener détecte une sonnerie à l’interphone : notification, carillon ou caméra. Deux options : seulement si la sonnerie est coupée, et proposer le bouton *Créer un code 2 h* sur la notification (maison principale). *Utile pour :* être prévenu d’une visite, même quand la sonnerie de l’interphone est coupée.<br>
  <a class="bp-import" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FXAV59213%2Fnuki_accesxa%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnuki_accesxa%2Fring.yaml">Importer « Sonnerie (Nuki Opener) » dans Home Assistant</a>

<figure class="ha-figure">
  <a href="images/blueprint-low-battery.jpg" aria-label="Agrandir l’image : Tous types : les réglages du blueprint « Batterie faible (serrure et Keypad) ».">
  <picture>
    <source type="image/webp" srcset="images/blueprint-low-battery.webp">
    <img src="images/blueprint-low-battery.jpg" alt="Réglages du blueprint « Batterie faible (serrure et Keypad) », pour tous types de logement, dans Home Assistant : capteurs batterie critique, notification à envoyer, répétition en jours et langue du message" width="1658" height="1072" style="max-width:100%;height:auto" loading="lazy" decoding="async">
  </picture>
  </a>
  <figcaption>Tous types : les réglages du blueprint « Batterie faible (serrure et Keypad) ». <span class="credit">Capture : installation de Xavier.</span> Touchez ou cliquez sur l’image pour l’ouvrir en taille réelle.</figcaption>
</figure>

Tous ces blueprints sont aussi présentés, avec leurs boutons d’import, dans la [section Blueprints du README](https://github.com/XAV59213/nuki_accesxa#blueprints).

## Confidentialité et sécurité

D’après la documentation du dépôt :

- Les codes créés chez Nuki s’appellent `NA-<TYPE>-<8 caractères>` : **aucun nom, libellé ou adresse ne quitte Home Assistant**.
- Seuls les codes dont le nom commence par `NA-` sont gérés. Les autres sont **affichés mais jamais modifiés ni supprimés**, sauf si tu l’autorises dans les options, avec confirmation à chaque action.
- Les codes sont **masqués par défaut** ; un administrateur peut les révéler 30 secondes avec le bouton « œil » (option activée par défaut, que l’on peut couper).
- Les diagnostics masquent le jeton, les adresses, les coordonnées et les personnes.

## Les limites, dites franchement

L’intégration est « quasiment terminée », et le dépôt le dit lui-même avec honnêteté. Xavier l’utilise sur sa propre Smart Lock Pro.

- **Les tests automatiques du dépôt** (353 tests Python et 124 tests avec un vrai Home Assistant et un serveur Nuki simulé) passent, et la couverture mesurée est de 84 %, d’après le README. Dans ces tests, les actions sur la serrure restent simulées.
- **Elle dépend du cloud** : l’intégration passe par l’API Nuki Web (`cloud_polling`). Sans connexion à Internet, elle ne fonctionne pas.
- **Elle interroge Nuki à intervalles réguliers.** Les webhooks (mise à jour en temps réel) sont en option et exigent une intégration « Nuki Advanced API » validée par Nuki : un simple jeton d’API ne suffit pas. Sans eux, l’intégration continue par sondage. Les changements faits dans l’application Nuki n’arrivent qu’à la synchronisation quotidienne.
- **Un code n’apparaît pas instantanément** sur le Keypad : l’API est asynchrone (environ 15 à 20 secondes).
- **Pas de code à usage unique chez Nuki** : « usage unique » signifie ici une fenêtre courte et la suppression au premier passage lu dans le journal.
- **Limite logicielle de 190 codes** par serrure sur Smart Lock 3.0, 4<sup>e</sup> et 5<sup>e</sup> génération (le Keypad en accepte 200), et de 95 sur Smart Lock 1.0, 2.0 et sur l’Opener (limite de 100), depuis la 0.15.0. Le Keypad ne donne pas de pourcentage de batterie dans l’API, seulement un indicateur « critique ».
- **Projet indépendant**, non affilié à Nuki Home Solutions. Le dépôt indique aussi que son échelle de qualité est une auto-évaluation, pas une certification.

## Et les autres intégrations Nuki ou de location ?

Il en existe déjà, et certaines sont très bien. Voici ce que disent leurs propres pages (consultées le 6 décembre 2026), sans classement :

| Projet | Ce qu’il fait, d’après sa page |
| --- | --- |
| [Nuki Pro](https://github.com/msdevio/nuki_pro) (dans la liste par défaut de HACS) | Smart Lock 5<sup>e</sup> génération : API Nuki Web et MQTT local en option ; serrure, accessoires (Door Sensor, Keypad, Fob), activité ; un interrupteur par code Keypad ; un service pour créer un code Keypad. |
| [hass_nuki_ng](https://github.com/kvj/hass_nuki_ng) (dépôt personnalisé) | Mode Bridge, API Web ou hybride ; capteurs détaillés ; contrôle des autorisations (codes Keypad, comptes) si la serrure le permet. |
| [Rental Control](https://github.com/tykeal/homeassistant-rental-control) | Calendriers de location (iCal) et codes de porte, avec Keymaster en option. Son README ne mentionne pas Nuki. |

Nuki Accès XA ne cherche pas à les remplacer pour l’état de la serrure : son entité `lock` est facultative. Ce qu’elle ajoute, c’est la **vie complète d’un accès** : réservations, profils, planning, famille, suppression automatique, cartes et blueprints, au même endroit.

## Participer au projet

C’est l’invitation de Xavier : l’intégration avance vite, et elle sera meilleure avec vos retours.

- **Un bug, une idée, une demande de fonction ?** [Ouvre une issue](https://github.com/XAV59213/nuki_accesxa/issues/new/choose) (des modèles sont fournis, en français ou en anglais). Avant de créer une issue, regarde la FAQ et le dépannage du README, et les [issues existantes](https://github.com/XAV59213/nuki_accesxa/issues).
- **Tu codes ?** Propose une [pull request](https://github.com/XAV59213/nuki_accesxa/pulls) : le guide [CONTRIBUTING](https://github.com/XAV59213/nuki_accesxa/blob/main/CONTRIBUTING.md) demande une fonction ou un correctif par demande, avec ses tests et le `CHANGELOG.md` à jour.
- **Une question d’usage ?** Le sujet [Nuki Accès XA : le Keypad, enfin géré par Home Assistant](https://forumdomotique.com/forums/topic/4117-nuki-acc%C3%A8s-xa-le-keypad-enfin-g%C3%A9r%C3%A9-par-home-assistant/) sur le Forum Domotique est plus adapté qu’une issue.

<div class="ha-note">
<p>🔒 <strong>Dans une issue, n’écris jamais</strong> : ton jeton d’API Nuki, un code PIN, un nom de personne, une adresse réelle ou l’identifiant d’une serrure. Utilise plutôt le téléchargement des <strong>diagnostics</strong> de l’intégration, dont les valeurs sont masquées.</p>
</div>

{% include cas-usage.html %}

{% include faq.html %}

## Pour aller plus loin

Ce texte présente Nuki Accès XA dans Mes intégrations. Un second volet du test de la Nuki Smart Lock Pro, déjà annoncé, racontera comment l’intégrer via l’API Nuki Web ; il sera publié à part.

- Le [test de la Nuki Smart Lock Pro 5<sup>e</sup> génération](https://xav59213.github.io/contenus/tests/test-nuki-smart-lock-pro-5-installation-usages/article.html) : installation et usages au quotidien, avec le Keypad 2 NFC, le Door Sensor et le Fob.
- Le [code promo lecteurs `forumdomotique15`](https://forumdomotique.com/forums/topic/4108-code-promo-nuki-%E2%88%9215-pour-les-lecteurs-de-forum-domotique-jusquau-31-d%C3%A9cembre-2026/) (−15 % sur la boutique Nuki, jusqu’au 31 décembre 2026). Voir aussi les [mentions légales]({{ '/mentions-legales/' | relative_url }}) du site.
- Le [sujet sur Forum Domotique](https://forumdomotique.com/forums/topic/4117-nuki-acc%C3%A8s-xa-le-keypad-enfin-g%C3%A9r%C3%A9-par-home-assistant/) : présentation de Nuki Accès XA, pour en discuter.
- Le dépôt : [github.com/XAV59213/nuki_accesxa](https://github.com/XAV59213/nuki_accesxa), le [journal des versions](https://github.com/XAV59213/nuki_accesxa/blob/main/CHANGELOG.md) et le [README en anglais](https://github.com/XAV59213/nuki_accesxa/blob/main/README.en.md).

{% include nuki-liens-affilies.html titre="h3" %}

<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/4117-nuki-acc%C3%A8s-xa-le-keypad-enfin-g%C3%A9r%C3%A9-par-home-assistant/">Lire et commenter sur Forum Domotique</a></p>

<p class="ha-signature">Un retour d’expérience avec Nuki Accès XA ? Racontez-le sur le <a href="https://forumdomotique.com/forums/topic/4117-nuki-acc%C3%A8s-xa-le-keypad-enfin-g%C3%A9r%C3%A9-par-home-assistant/">Forum Domotique</a>.</p>
