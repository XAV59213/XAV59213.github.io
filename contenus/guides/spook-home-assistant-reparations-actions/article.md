---
title: "Spook : voir ce qui ne fonctionne plus dans Home Assistant"
short_title: "Spook : réparations et actions pour Home Assistant"
description: "Spook, l’intégration de frenck pour Home Assistant : ce qu’elle fait, comment l’installer, les réparations qu’elle remonte, ses 290 actions, et mon retour d’expérience sur ma production."
image: /contenus/guides/spook-home-assistant-reparations-actions/images/couverture-spook.jpg
cover_alt: "Couverture : « Spook : voir ce qui ne fonctionne plus dans Home Assistant », avec le petit fantôme de Spook et le chiffre 91, le nombre d’alertes remontées dès l’installation"
date: 2026-12-15
last_modified_at: 2026-12-15
section: guides
tags:
  - domotique
  - home-assistant
  - spook
  - reparations
  - maintenance
  - automatisations
seo:
  title: "Spook pour Home Assistant : réparations et actions | XAV59213"
pdf: /contenus/guides/spook-home-assistant-reparations-actions/spook-home-assistant-reparations-actions.pdf
---

<p class="ha-kicker">Guide · Spook · Réparations · Actions · Home Assistant</p>

# Spook : voir ce qui ne fonctionne plus dans Home Assistant

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/couverture-spook-640.webp 640w, images/affichage/couverture-spook-1200.webp 1200w" sizes="(max-width: 42em) 100vw, 1200px">
  <img src="images/affichage/couverture-spook-1200.jpg" srcset="images/affichage/couverture-spook-640.jpg 640w, images/affichage/couverture-spook-1200.jpg 1200w" sizes="(max-width: 42em) 100vw, 1200px" alt="Couverture : « Spook : voir ce qui ne fonctionne plus dans Home Assistant », avec le petit fantôme de Spook et le chiffre 91, le nombre d’alertes remontées dès l’installation" width="1200" height="630" loading="eager" decoding="async" fetchpriority="high">
</picture>
  <figcaption>Spook, l’intégration de Franck Nijhof (frenck) qui repère ce qui ne marche plus dans Home Assistant. <span class="credit">Visuel : XAV59213. Logo de Spook : Franck Nijhof, licence MIT</span></figcaption>
</figure>

*Une intégration gratuite qui fouille mes automatisations, mes scripts et mes tableaux de bord, et qui me dit ce qui pointe vers quelque chose qui n’existe plus.*

Avec le temps, une maison Home Assistant accumule des fantômes : une lampe remplacée, une station météo disparue, un blueprint essayé une fois, une carte personnalisée désinstallée. Rien ne plante. Home Assistant exécute l’automatisation sans se plaindre, et l’étape qui utilise l’élément disparu ne fait simplement plus rien.

C’est exactement ce que Spook cherche. Dès son installation sur ma production, il a remonté **91 alertes** dans *Paramètres > Corrections*. Les corrections ont commencé, et au moment de mes captures d’écran le compteur affichait **88 corrections**.

Dans ce guide, je te raconte ce que Spook est, comment l’installer, ce qu’il détecte, ce qu’il ajoute (des centaines d’actions, des entités, des assistants), pourquoi je le trouve très utile, et ses limites. Je ne cite que ce que la documentation officielle confirme, et mes exemples personnels sont volontairement anonymes : ni identifiant, ni adresse, ni nom d’automatisation.

> **Avertissement** : Spook est une intégration personnalisée. Il n’est pas fait, recommandé ni supporté par le projet Home Assistant, et il est fourni tel quel, sans garantie. Pour faire ce qu’il fait, il utilise des fonctions non documentées, des API privées et des contournements, ce que son auteur dit lui-même. Fais une sauvegarde avant de l’installer, et garde en tête qu’une mise à jour de Home Assistant peut le gêner (une mise à jour de Spook corrige alors le problème).

## Sommaire

- Ce que c’est
- Installation et précautions
- Les réparations : ce que Spook détecte
- Mon retour d’expérience : 91 alertes sur ma production
- Les actions supplémentaires, avec des exemples
- Déclencheurs et conditions
- Les entités, capteurs et assistants ajoutés
- Le panneau, le score, X-ray et le reste
- Pourquoi c’est très utile
- Les limites et les précautions
- Questions fréquentes
- Sources
- Conclusion

## Ce que c’est

Spook (« fantôme » en néerlandais, avec le slogan *Your homie*) est une **intégration personnalisée** pour Home Assistant, créée par **Franck Nijhof, alias frenck**. Elle est gratuite, sous licence MIT, sans compte, sans cloud et sans suivi. Franck Nijhof travaille sur Home Assistant lui-même, mais Spook reste son projet personnel. Il existe depuis février 2023, et la version 6.0.0, parue le 13 décembre 2026, est la dernière au moment où j’écris.

D’après son auteur, Spook comble un manque : des fonctions utiles à beaucoup de monde mais qui ne rentrent pas dans le cadre de Home Assistant (trop spécifiques, trop expérimentales, ou qui contournent des règles que le projet garde pour de bonnes raisons). Il sert aussi de terrain d’essai : certaines fonctions, comme des fonctions de templates ou quelques réparations, sont parties de Spook pour rejoindre Home Assistant.

Concrètement, Spook fait six choses :

1. **Il trouve ce qui est cassé ou abandonné** et le met dans les *Corrections* de Home Assistant, là où tu regardes déjà.
2. **Il ajoute des actions** (290 d’après le site), plus des déclencheurs et des conditions, directement dans l’éditeur d’automatisations.
3. **Il ajoute des entités, des appareils et des assistants** (helpers) pour des parties de Home Assistant qui n’en avaient pas.
4. **Il donne une note de santé** de ta maison, de 0 à 100, et un panneau dédié dans la barre latérale.
5. **Il améliore l’interface** : plus de 40 thèmes, plus de 4 000 icônes, des cartes et des badges pour tes tableaux de bord, et une aide dans l’éditeur de code.
6. **Il peut parler à une IA** (ChatGPT, Claude, Copilot ou autre) via le serveur MCP de Home Assistant, pour les administrateurs.

## Installation et précautions

**Prérequis** : Home Assistant **2026.12.1 ou plus récent** pour Spook 6. Ce minimum monte avec le temps, car Spook suit Home Assistant. Tu vois ta version dans *Paramètres > À propos*.

**Où l’installer** : j’ai installé Spook par **HACS**. La documentation de Spook décrit deux chemins selon ta version de Home Assistant : **HACS** pour les versions 2026.8 à 2026.10, et le **Marketplace intégré** de Home Assistant à partir de la 2026.11. C’est le même circuit : HACS a laissé place au Marketplace. Les étapes ci-dessous suivent la doc du Marketplace ; avec HACS, c’est la même logique (chercher Spook, l’installer, puis activer l’intégration).

1. Ouvre *Paramètres > Marketplace* et cherche **Spook**. La première fois, Home Assistant te demande de lire son avis sur les contenus de la communauté.
2. Clique sur **Installer**. Home Assistant installe Spook et ouvre tout de suite sa configuration.
3. Lis le message d’accueil, puis clique sur **Valider** (*Submit*) et sur **Terminer** (*Finish*).

Spook met quelques minutes à faire le tour de ta maison. Certains contrôles attendent même dix minutes après le démarrage de Home Assistant pour ne pas le ralentir. Ce qu’il trouve apparaît dans les *Corrections*, avec la mention « par Spook » sous le titre.

**Les précautions que je te conseille :**

- **Fais une sauvegarde complète avant**, comme avant toute intégration personnalisée. C’est mon conseil, pas une exigence de la doc.
- **Lis l’avertissement** ci-dessus : Spook n’est pas supporté par le projet Home Assistant. Ne demande pas d’aide à Home Assistant pour Spook, mais sur la page d’assistance de Spook.
- **Prévois du temps** : à l’installation, la liste des corrections peut passer de vide à plusieurs dizaines en quelques minutes. La doc le dit elle-même : tout ce qui est listé existait déjà avant Spook, rien n’est cassé « aujourd’hui », et rien n’est urgent. Une note « Spook a emménagé : commencez ici » l’explique, elle ne compte pas comme un problème et disparaît d’elle-même au bout d’une semaine.
- **Sur ordinateur et téléphone, recharge le navigateur ou redémarre l’application** une fois après une mise à jour, sinon les cartes et les icônes de Spook ne s’affichent pas (consigne des notes de la 6.0.0).
- **Si tu utilises une IA avec Home Assistant**, la 6.0.0 demande de sélectionner **Spook** à côté de **Home Assistant** dans ses outils, sinon l’IA ne les reçoit plus.
- **Sache comment le retirer** avant de l’installer : voir la section sur les limites.

## Les réparations : ce que Spook détecte

C’est la fonction qui m’a convaincu. La page « toutes les réparations » du site de Spook liste **96 types de problèmes**, regroupés par domaine. Ils reviennent tous au même schéma : quelque chose a été renommé, remplacé ou supprimé, et autre chose y fait encore référence.

- **Automatisations (23 types)** : entités, appareils, pièces, étages, labels ou actions qui n’existent plus ; attributs ou états que l’entité n’a jamais ; déclencheurs, conditions ou identifiants de déclencheur inconnus ; utilisateurs supprimés ; modèles (templates) qui ne peuvent jamais être vrais, qui appellent une fonction inconnue ou qui comparent un état (du texte) avec un nombre
- **Scripts (20 types)** : les mêmes familles de problèmes que pour les automatisations
- **Tableaux de bord (15 types)** : entités, appareils, pièces, vues ou actions introuvables ; **ressources de cartes manquantes ou en double** ; thèmes inconnus ; fichiers publics du dossier www
- **Modèles des helpers template (9 types)** : entités, appareils, états et attributs disparus, modèles qui ne passent jamais
- **Home Assistant (13 types)** : helpers construits sur une entité disparue ; entités d’une intégration inconnue ; pièces, étages et labels vides ou inutilisés ; **blueprints inutilisés** ; **intégrations personnalisées inutilisées**
- **Alertes, groupes de notification, HomeKit, personnes, proximité, énergie, scènes, enregistreur, pipelines vocaux** : une alerte qui surveille une entité disparue ; un groupe de notification dont un membre n’existe plus ; un pont HomeKit qui inclut une entité disparue ; un traceur d’appareil inconnu ; une statistique orpheline ; un moteur vocal supprimé

Ce qui est précieux, c’est la précision. La doc décrit pour chaque réparation ce que ça veut dire, ce qui se passe (souvent « l’étape ne fait rien, et tu n’as aucune erreur ») et comment corriger. Quelques exemples tirés de la documentation :

- Une automatisation attend l’état « On » d’une lampe, alors que l’état réel est « on » : le déclencheur ne se produit jamais, et rien ne te le dit.
- Une carte de tableau de bord garde une ressource vers un fichier d’une carte personnalisée qui n’existe plus : chaque navigateur essaie de le charger à chaque page, sans succès.
- Un groupe de notification renvoie vers une action d’un téléphone remplacé : les autres reçoivent le message, pas celui-là, sans erreur.

**Comment corriger.** Spook explique ce qu’il a trouvé, où, et comment le corriger. Selon le cas, un bouton fait la correction (par exemple « Supprimer le blueprint inutilisé », ou « Effacer le réglage » pour un capteur de pièce supprimé), ou bien le lien du titre t’ouvre l’automatisation dans l’éditeur pour que tu choisisses l’entité de remplacement ou que tu retires l’étape. Dès que tu enregistres, Spook revérifie et la réparation disparaît d’elle-même.

Si Spook se trompe, ou si tu veux garder les choses telles quelles, tu peux **ignorer** la réparation, la **mettre en sommeil** pour plus tard, ou **exclure** un élément (une automatisation, un appareil, une pièce, un tableau de bord) dans la page *Réglages* du panneau de Spook, ou avec le label « Excluded from Spook » (c’est le nom du label dans la doc). Les automatisations désactivées sont laissées tranquilles, et revérifiées quand tu les réactives.

## Mon retour d’expérience : 91 alertes sur ma production

Dès l’installation sur mon Home Assistant de production, Spook a remonté **91 alertes**. Au moment où j’ai fait les captures d’écran ci-dessous, les corrections avaient commencé et le compteur affichait **88 corrections**. Les corrections sont toujours en cours.

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/spook-parametres-compteur-640.webp 640w, images/affichage/spook-parametres-compteur-1200.webp 1200w" sizes="(max-width: 42em) 100vw, 1200px">
  <img src="images/affichage/spook-parametres-compteur-1200.jpg" srcset="images/affichage/spook-parametres-compteur-640.jpg 640w, images/affichage/spook-parametres-compteur-1200.jpg 1200w" sizes="(max-width: 42em) 100vw, 1200px" alt="Page Paramètres de Home Assistant : le compteur « 88 corrections » et, dessous, la carte « Spook a emménagé : commencez ici ». Le reste de la page est volontairement flouté." width="1200" height="776" loading="lazy" decoding="async">
</picture>
  <figcaption>La page Paramètres le jour de l’installation : le compteur affiche 88 corrections, avec la note « Spook a emménagé : commencez ici ». Le reste de la page est flouté.</figcaption>
</figure>

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/spook-reparations-vue-ensemble-640.webp 640w, images/affichage/spook-reparations-vue-ensemble-1200.webp 1200w" sizes="(max-width: 42em) 100vw, 1200px">
  <img src="images/affichage/spook-reparations-vue-ensemble-1200.jpg" srcset="images/affichage/spook-reparations-vue-ensemble-640.jpg 640w, images/affichage/spook-reparations-vue-ensemble-1200.jpg 1200w" sizes="(max-width: 42em) 100vw, 1200px" alt="Page Corrections de Home Assistant : liste de réparations signalées par Spook, floutées, sous la note « Spook a emménagé : commencez ici »." width="1200" height="776" loading="lazy" decoding="async">
</picture>
  <figcaption>La page Corrections : une ligne par problème trouvé, les intitulés sont floutés pour ne rien montrer de ma maison.</figcaption>
</figure>

Voici ce que Spook a trouvé chez moi, en exemples anonymes :

- **2 automatisations d’alarme qui pointaient vers un appareil supprimé.** C’est le cas le plus sensible : Home Assistant n’affiche aucune erreur, et une alarme dont le déclencheur ou l’action vise un appareil supprimé ne le montre que le jour où l’on en a besoin. La doc de Spook décrit ce cas : les déclencheurs, conditions et actions qui utilisent cet appareil ne fonctionnent plus.
- **Des entités d’une station météo disparue**, encore utilisées par une automatisation, un script et un tableau de bord. Une seule station disparue, et trois endroits à nettoyer.
- **Des templates avec des noms d’attributs à la mauvaise casse, ou avec un tiret en trop.** Spook vérifie les attributs que l’entité possède réellement, alors que sans lui, d’après la doc, on n’a aucune erreur : un déclencheur ou une condition qui attend un attribut inexistant ne passe simplement jamais.
- **Un service TTS qui n’existe plus.** Une action de synthèse vocale qui appelle un service disparu : l’étape échoue à l’exécution.
- **15 accessoires HomeKit morts.** Le pont HomeKit pointait encore vers des entités qui n’existent plus.
- **Des groupes avec des membres disparus.**
- **13 intégrations HACS et 13 blueprints inutilisés.** Rien d’urgent : Spook les classe parmi les choses « à remarquer », des éléments installés ou importés que plus rien n’utilise.
- **Des cartes Lovelace avec des ressources ou des entités introuvables.**

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/spook-blueprint-inutilise.webp">
  <img src="images/affichage/spook-blueprint-inutilise.jpg" alt="Réparation « Blueprint inutilisé : Garbage Check », avec trois choix : supprimer le blueprint inutilisé, me laisser le corriger, ou le garder et arrêter de le demander." width="610" height="414" loading="lazy" decoding="async">
</picture>
  <figcaption>Un blueprint que plus aucune automatisation n’utilise. Spook propose de le supprimer, de me laisser le corriger, ou de le garder.</figcaption>
</figure>

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/spook-integration-inutilisee.webp">
  <img src="images/affichage/spook-integration-inutilisee.jpg" alt="Réparation « Watchman est installée, et rien ne l’utilise », avec trois choix : supprimer via le Marketplace, m’en occuper moi-même, ou la garder et arrêter de le demander." width="610" height="472" loading="lazy" decoding="async">
</picture>
  <figcaption>Une intégration personnalisée installée et plus utilisée : Spook explique comment il l’a vérifié et propose de la désinstaller par le Marketplace.</figcaption>
</figure>

Sur ces deux captures, Spook reste prudent : pour l’intégration, il explique qu’elle est installée depuis une certaine date et que rien ne l’utilise (ni la page des intégrations, ni la configuration YAML, ni une autre intégration), et il vérifie une dernière fois avant de la faire désinstaller. Pour le blueprint, il propose trois choix. **Ne supprime pas à l’aveugle** : vérifie d’abord toi-même qu’aucun de tes scripts ou de tes tableaux de bord n’en dépend, et fais une sauvegarde avant.

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/spook-entite-inconnue.webp">
  <img src="images/affichage/spook-entite-inconnue.jpg" alt="Réparation d’automatisation : les étapes qui utilisent des noms disparus ne peuvent plus atteindre leurs cibles. Le détail des entités est flouté." width="586" height="390" loading="lazy" decoding="async">
</picture>
  <figcaption>Une automatisation qui pointe vers une entité disparue. La réparation explique quoi faire : modifier l’automatisation et choisir le remplaçant, ou retirer l’étape. Le détail est flouté.</figcaption>
</figure>

Ce qu’il faut retenir de ce premier passage : **tout existait déjà avant l’installation**, Spook n’a rien cassé, il a seulement rendu visible ce qui ne l’était pas. Il donne en quelques minutes la liste complète, classée par automatisation, script ou tableau de bord, avec l’explication de ce qui cloche.

## Les actions supplémentaires, avec des exemples

Spook ajoute **290 actions** d’après le site (la doc dit « presque 300 »). Elles apparaissent dans l’éditeur d’automatisations et de scripts, **marquées d’un petit fantôme** : cherche le mot que tu veux, et celles de Spook se reconnaissent. En YAML, leur nom est de la forme `domaine.action`, par exemple `automation.snooze`. Beaucoup viennent compléter des intégrations existantes, comme `light` ou `climate`.

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/spook-actions-outils-dev-640.webp 640w, images/affichage/spook-actions-outils-dev-1200.webp 1200w" sizes="(max-width: 42em) 100vw, 1200px">
  <img src="images/affichage/spook-actions-outils-dev-1200.jpg" srcset="images/affichage/spook-actions-outils-dev-640.jpg 640w, images/affichage/spook-actions-outils-dev-1200.jpg 1200w" sizes="(max-width: 42em) 100vw, 1200px" alt="Outils de développement, onglet Actions : la recherche « spook » liste notamment Boo, Échec aléatoire et Attendre une condition, chacune marquée d’un petit fantôme." width="1200" height="776" loading="lazy" decoding="async">
</picture>
  <figcaption>Outils de développement, onglet Actions : en cherchant « spook », on retrouve ses actions, chacune avec son identifiant (spook.boo, spook.random_fail, spook.wait_for_condition…).</figcaption>
</figure>

Voici des exemples réels, par domaine, tirés de la liste officielle :

- **Automatisations** : `automation.snooze`, `automation.turn_on_for`, `automation.run`, `automation.get_traces`. Mettre une automatisation en sommeil deux heures puis la rallumer toute seule (même après un redémarrage) ; la lancer comme si un de ses déclencheurs s’était produit ; lire un résumé des dernières exécutions.
- **Lumières** : `light.fade`, `light.turn_on_for`, `light.set_brightness`, `light.next_effect`. Un lever de soleil progressif sur 30 minutes ; allumer pour une durée donnée puis éteindre.
- **Médias** : `media_player.fade_volume`, `media_player.announce`. Monter le volume doucement pour un réveil ; annoncer un message à un volume dédié, puis remettre le volume d’avant.
- **Chauffage** : `climate.increase_temperature`, `climate.set_hvac_mode_for`, `climate.next_preset_mode`. Monter la consigne d’un cran ; passer en chauffage huit heures, puis revenir au mode précédent.
- **Volets** : `cover.increase_position`, `cover.decrease_position`. Ouvrir ou fermer d’un cran.
- **Sauvegardes** : `backup.create_manual`, `backup.purge`, `backup.list`. Lancer une sauvegarde avant une grosse mise à jour ; nettoyer les anciennes selon une règle (garder les plus récentes, supprimer les plus vieilles), y compris les sauvegardes manuelles que Home Assistant ne nettoie jamais.
- **Mises à jour** : `update.install_all`, `update.get_release_notes`. Installer d’un coup les mises à jour d’une pièce, d’un label ou de toute la maison (sans toucher à Home Assistant lui-même) ; lire les notes de version dans une notification.
- **Scripts et scènes** : `script.run_in`, `script.run_at`, `scene.snapshot`, `scene.restore`. Lancer un script plus tard, avec survie à un redémarrage (ce qu’un délai ne fait pas) ; mémoriser l’état de la maison et le remettre ensuite.
- **Entités** : `homeassistant.search_entities`, `homeassistant.rename_entity`, `homeassistant.update_entity_id`, `homeassistant.delete_all_orphaned_entities`. Chercher « tous les capteurs de batterie du grenier » ; renommer ; supprimer les entités que plus rien ne fournit (avec une mise en garde dans la doc : cela inclut celles d’une intégration hors ligne ou en cours de rechargement).
- **Pièces, étages, labels, catégories** : `homeassistant.create_area`, `homeassistant.add_entity_to_area`, `homeassistant.add_label_to_entity`…. Ranger la maison depuis une automatisation.
- **Tableaux de bord** : `lovelace.get_config`, `lovelace.save_config`, `lovelace.add_resource`. Sauvegarder la configuration d’un tableau de bord avant qu’une automatisation la change ; changer de tableau de bord à Noël.
- **Notifications et journaux** : `mobile_app.ask`, `persistent_notification.list`, `system_log.list`, `logger.set_integration_level`. Poser une question sur les téléphones avec jusqu’à trois réponses ; envoyer sur le téléphone les erreurs du journal ; activer les journaux de débogage d’une intégration au moment où elle échoue.
- **Intégrations et réseau** : `homeassistant.list_config_entries`, `homeassistant.disable_config_entry`, `http.unban_ip`. Lister les intégrations en échec ; désactiver une configuration ; lever un bannissement d’adresse sans redémarrer.
- **Utilisateurs** : `homeassistant.list_users`, `homeassistant.list_sessions`, `homeassistant.disable_user`. Savoir qui peut se connecter et d’où, sans jamais afficher de mot de passe ni de jeton.
- **Listes de tâches** : `todo.move_item`, `todo.shift_due`. Réordonner une liste ; décaler d’une semaine toutes les échéances.
- **Tests** : `spook.boo`, `spook.random_fail`, `spook.wait_for_condition`. Faire échouer une étape exprès pour voir comment réagit l’automatisation ; attendre qu’une condition soit vraie, sans template.

Et les actions « pendant un moment » : `turn_on_for` et `turn_off_for` existent pour les lumières, interrupteurs, ventilateurs, humidificateurs, sirènes, télécommandes, lecteurs multimédias, thermostats et assistants booléens. Elles survivent à un redémarrage : « allumé ce soir » ne devient pas « allumé pour toujours ».

Deux exemples en YAML, tirés de la documentation :

```yaml
# Mettre une automatisation en sommeil pendant une heure
action: automation.snooze
target:
  entity_id: automation.mon_automatisation
data:
  duration: "01:00:00"
```

```yaml
# Éteindre doucement un salon en une heure, un pas toutes les 30 secondes
action: light.fade
target:
  area_id: salon
data:
  duration: "01:00:00"
  brightness_pct: 0
  interval: 30
```

Et une sauvegarde avant une grosse mise à jour, avec un message quand elle est terminée :

```yaml
- action: backup.create_manual
  data:
    name: Avant la grosse mise à jour
  response_variable: made
- action: notify.persistent_notification
  data:
    message: "Sauvegarde {{ made.name }} terminée."
```

> **Bon à savoir** : une fonction de fondu comme `light.fade` ne garde rien en mémoire. Un redémarrage de Home Assistant ou le rechargement de Spook arrête tous les fondus là où ils en sont, et seuls la luminosité et la température de couleur se fondent, pas la couleur. Lis toujours la section « limites connues » de chaque action avant de t’en servir pour quelque chose d’important.

## Déclencheurs et conditions

Spook ajoute aussi **24 déclencheurs** et **10 conditions**. Ils ne portent pas de fantôme, mais leur nom YAML commence par `spook.`.

**Déclencheurs** (extraits) : programmation **cron** (« le dernier vendredi du mois »), **entité silencieuse** (rien n’a écrit dans l’entité depuis un moment, ce qui attrape l’appareil mort qui n’est jamais passé en « indisponible »), **entité revenue** après une indisponibilité, **entité qui ne se stabilise pas** (*flapping*), **appareil ajouté**, **appareil découvert**, **intégration en échec**, **mise à jour installée**, **réparation créée ou résolue**, **automatisation désactivée**, **température cible atteinte**, **position atteinte**, **tous ceux-ci se sont produits** et **déclencheurs dans l’ordre**.

**Conditions** : **délai de repos** (`spook.cooldown` : l’automatisation ne se relance pas plus d’une fois toutes les dix minutes, par exemple), **chance** (un pourcentage au hasard), **déclenché par un utilisateur** ou **par une automatisation**, **quelqu’un est connecté**, **réparation en attente**, **température à sa cible**, **entité disponible**.

## Les entités, capteurs et assistants ajoutés

Spook ajoute des appareils et des entités pour des parties de Home Assistant qui n’en avaient pas. Tu les trouves dans *Paramètres > Appareils et services > Spook*.

- **Un appareil « Home Assistant »** : des boutons pour recharger et redémarrer, et des **capteurs de comptage** : le nombre total d’entités, un compteur par type d’entité (lumières, capteurs, automatisations, scripts, etc.), et des compteurs de pièces, d’appareils et d’intégrations. Utile pour un tableau de bord d’inventaire ou une alerte « il y a trop d’entités indisponibles ».
- **Un appareil « Réparations »** : des boutons pour ignorer ou ne plus ignorer toutes les réparations d’un coup, des capteurs qui comptent les réparations actives, ignorées et au total, et une entité événement qui se déclenche chaque fois qu’une réparation arrive, change ou disparaît. Tu peux donc recevoir une notification quand une nouvelle réparation apparaît.
- **Un appareil « Bonheur »** (*Happiness*) : le score de 0 à 100, l’humeur de Spook, et un capteur pour chacune des six « lentilles » (configuration, fiabilité, mises à jour, récupération, sécurité, système). On peut mettre le score dans une jauge de tableau de bord, ou déclencher une automatisation quand l’humeur passe à « effrayé ».
- **Un appareil « Home Assistant Link »** (le cloud de Nabu Casa) : des interrupteurs pour Alexa, Google Assistant, leurs rapports d’état et l’accès à distance, utilisables depuis un tableau de bord ou une automatisation. Ils ne fonctionnent que si tu es connecté à ce service.

**Sept assistants (helpers)** se créent depuis *Paramètres > Appareils et services > Assistants > Créer un assistant*, en cherchant le fantôme :

- **Attribut en capteur** : transformer un attribut (la consigne d’un thermostat, par exemple) en capteur, avec unité et statistiques à long terme, sans template.
- **Étalonnage** : corriger un capteur de température qui lit un degré trop haut, avec un décalage ou un facteur.
- **Comptage** : combien de lampes sont allumées, de fenêtres ouvertes, d’appareils indisponibles, par pièce, étage, label ou domaine.
- **Inverse** : inverser un interrupteur, un capteur binaire, un volet ou une vanne qui fonctionne à l’envers.
- **Copie en lecture seule** : afficher l’état d’une serrure sur un tableau de bord ou dans un assistant vocal, sans pouvoir l’ouvrir.
- **Tâche récurrente** : changer le filtre tous les 90 jours, ou réviser la pompe à chaleur toutes les 2 000 heures ; un capteur dit quand c’est dû et un bouton le marque comme fait.
- **Temps dans l’état** : depuis quand la porte est fermée, quand le mouvement a eu lieu pour la dernière fois, avec une valeur qui survit à un redémarrage.

## Le panneau, le score, X-ray et le reste

Au-delà des réparations, Spook apporte plusieurs choses. Cette partie reprend la documentation officielle ; je ne l’ai pas encore toute essayée :

- **Un panneau dans la barre latérale** (pour les administrateurs), avec cinq onglets : Accueil, Réparations, X-ray, Outils et Réglages. Le panneau liste les problèmes par automatisation, tableau de bord ou appareil, indique ce qui ferait le plus remonter le score, et permet d’exclure un élément ou de relancer l’analyse.
- **Le score de bonheur** : un chiffre de 0 à 100 et une humeur, calculés à partir de plus de 120 contrôles (configuration, fiabilité, mises à jour, sauvegardes, sécurité, système). Seul ce qui ne va pas enlève des points, et il n’y a aucun bonus pour avoir supprimé quelque chose d’inutile.
- **X-ray** : ta maison dessinée comme une maison, étage par étage, pièce par pièce, avec un carré par appareil. On voit ce qui est injoignable, les batteries faibles, ce qui utilise tel appareil avant de le remplacer. X-ray ne fait que regarder, il ne modifie rien.
- **Des cartes et des badges** pour tes tableaux de bord (réparations, batteries, appareils indisponibles, intégrations en échec, automatisations en sommeil), ou **un tableau de bord Spook** complet sans rien à configurer.
- **Plus de 40 thèmes** (clair, sombre, contraste élevé, daltoniens, saisonniers) et **plus de 4 000 icônes** préfixées `spook:`.
- **L’aide dans l’éditeur de code** : le nom derrière un identifiant, des aperçus d’icônes et de couleurs, et la vérification des templates pendant que tu les écris, avec les mêmes contrôles que les réparations.
- **La découverte d’appareils** : Spook repère sur ton réseau ou en Bluetooth des appareils qui ont besoin d’une intégration personnalisée du Marketplace, et te dit laquelle. Elle est activée par défaut et on peut la couper.
- **Le lien avec une IA** : ChatGPT, Claude, Copilot ou autre peuvent interroger ta maison via le serveur MCP de Home Assistant (« qu’est-ce qui est cassé ? », « où cette lampe est-elle utilisée ? »). Seulement pour les administrateurs, et pas pour Assist. Attention, ce que l’IA lit de ta maison part chez l’éditeur de l’IA, sauf si elle tourne sur ton ordinateur. Cette partie n’a pas été testée sur ma installation.


## Pourquoi c’est très utile

- **Home Assistant ne dit rien.** Une automatisation qui pointe vers une entité disparue s’exécute sans erreur, et l’étape ne fait rien. Pour une alarme, un chauffage ou un arrosage, c’est le genre de panne qu’on découvre trop tard.
- **Tout est au même endroit.** Pas besoin de relire tout ton YAML : les problèmes arrivent dans les *Corrections* de Home Assistant, avec l’explication et le lien vers la bonne automatisation.
- **Il précise la cause.** Entité renommée, appareil remplacé, intégration retirée : la réparation dit où et quoi.
- **Il ne change rien tout seul.** La détection ne modifie rien. Quand un bouton propose de corriger, Spook demande d’abord, et revérifie avant d’agir.
- **Il fait le ménage.** Blueprints, intégrations personnalisées, pièces vides, labels inutilisés : on retrouve une maison plus propre, donc plus facile à maintenir.
- **Il comble des manques précis** : fondu de lumière, sommeil d’une automatisation, sauvegarde avant mise à jour, déclencheur « entité silencieuse », capteurs de comptage, tâches récurrentes… sans écrire de templates compliqués.
- **Il se retire facilement**, et c’est gratuit.

## Les limites et les précautions

- **Pas supporté par Home Assistant.** C’est écrit noir sur blanc dans la doc. Spook utilise des API privées, des fonctions non documentées et du *monkey-patching*, et il n’a pas à respecter l’architecture du projet.
- **Une mise à jour de Home Assistant peut le gêner.** La doc l’admet : c’est la contrepartie de ce qu’il fait, et une mise à jour de Spook corrige ensuite. Lis donc les notes de version de Spook avant de mettre à jour, et garde une sauvegarde.
- **Un tsunami au premier lancement.** Beaucoup de réparations d’un coup, dont certaines ne sont pas urgentes. Il faut trier : ce qui touche la sécurité ou une alarme d’abord.
- **Il peut se tromper.** La doc le dit : un appareil branché seulement à Noël peut sembler « manquant ». Une réparation qui crie au loup est un bogue à signaler ; en attendant, on ignore ou on exclut.
- **« Inutilisé » ne veut pas dire « inutile ».** À toi de vérifier avant de supprimer un blueprint ou une intégration.
- **Il privilégie les certitudes.** Il essaie de ne signaler que ce qui est vraiment cassé : cela ne remplace pas ta propre relecture.
- **Les actions « pendant un moment » créent une dépendance.** Une automatisation mise en sommeil ou une lumière allumée pour une durée reste dans cet état si Spook est désactivé ou supprimé. Une planification faite avec `script.run_in` ou `script.run_at` ne part plus sans Spook.
- **Les IA** : si tu relies une IA à Home Assistant, elle travaille avec un accès administrateur, et ce qu’elle lit part chez son éditeur. Choisis ce qu’elle peut faire.
- **Le retirer** : désinstalle d’abord les assistants créés avec Spook, supprime l’intégration, puis les fichiers par le Marketplace. Sans Spook, les automatisations qui utilisent ses actions, déclencheurs ou conditions ne fonctionnent plus, et plus personne ne te le dira. Vérifie avant.

## Questions fréquentes

**Spook est-il officiel ?**
Non. C’est une intégration personnalisée de Franck Nijhof, que le projet Home Assistant ne supporte pas. Pour l’aide, passe par la page d’assistance de Spook.

**Combien ça coûte ?**
Rien : gratuit, licence MIT, sans version payante.

**Est-ce que Spook envoie des données quelque part ?**
Il n’a ni compte, ni cloud, ni suivi à lui. Il va sur Internet pour ce que tu utilises, par exemple vérifier environ une fois par jour les blueprints importés depuis une adresse. Une recherche d’icônes sur Iconify envoie ce que tu tapes à Iconify.

**Est-ce que Spook ralentit Home Assistant ?**
Il travaille, puisqu’il lit tes automatisations et tes tableaux de bord. Les contrôles lourds attendent la fin du démarrage et ne se relancent que quand quelque chose change. Si tu constates un ralentissement, la doc le considère comme un bogue à signaler.

**Est-ce que ça change mes automatisations ?**
La détection ne change rien. Les corrections proposées demandent ton accord.

**Je veux faire taire un contrôle.**
Tu peux ignorer une réparation, en désactiver un type de contrôle dans le panneau, ou exclure un élément.

## Sources

- Site officiel de Spook : <https://spook.boo>
- Installation : <https://spook.boo/installation>
- Première prise en main : <https://spook.boo/usage>
- Toutes les réparations : <https://spook.boo/all-repairs>
- Liste des actions : <https://spook.boo/actions>
- Déclencheurs : <https://spook.boo/triggers> · Conditions : <https://spook.boo/conditions>
- Assistants : <https://spook.boo/helpers>
- Le score de bonheur : <https://spook.boo/happiness>
- Le panneau : <https://spook.boo/panel> · X-ray : <https://spook.boo/xray>
- Désinstallation : <https://spook.boo/uninstalling>
- Questions avant l’installation : <https://spook.boo/faq>
- Corriger sa première réparation : <https://spook.boo/fix-your-first-repair>
- Tableaux de bord, cartes et badges : <https://spook.boo/dashboards> · Thèmes : <https://spook.boo/themes> · Icônes : <https://spook.boo/icons>
- Éditeur de code : <https://spook.boo/code-editor> · Découverte d’appareils : <https://spook.boo/discovery>
- Connecter une IA : <https://spook.boo/connect-your-ai-app>
- Gestion des entités : <https://spook.boo/entities>
- Dépannage : <https://spook.boo/troubleshooting> · Avertissements : <https://spook.boo/disclaimers> · Histoire du projet : <https://spook.boo/background-and-history>
- Dépôt GitHub : <https://github.com/frenck/spook> (licence MIT)
- Notes de la version 6.0.0 : <https://github.com/frenck/spook/releases/tag/v6.0.0>
- Mon forum : [Forum Domotique](https://xav59213.github.io/forumdomotique/)

## Conclusion

Spook ne remplace pas ta rigueur, mais il te montre ce que Home Assistant ne te dit pas. Sur ma production, il a mis le doigt sur deux alarmes qui visaient un appareil supprimé, des restes de station météo, des templates avec des noms d’attributs erronés, un service vocal disparu, des accessoires HomeKit morts et bien d’autres restes. Les corrections sont en cours.

Mon conseil : installe-le après une sauvegarde, laisse-le faire son premier passage, trie par urgence en commençant par ce qui touche la sécurité (une alarme, un chauffage), et ne supprime rien sans vérifier.

> « Et félicitations à Franck pour l’idée de ce projet : en un coup d’œil, on voit tout. »
>
> <cite>Xavier (XAV59213)</cite>

Si tu l’as installé aussi, ou si une de tes réparations te pose question, viens en parler sur le **Forum Domotique** (<https://xav59213.github.io/forumdomotique/>).
