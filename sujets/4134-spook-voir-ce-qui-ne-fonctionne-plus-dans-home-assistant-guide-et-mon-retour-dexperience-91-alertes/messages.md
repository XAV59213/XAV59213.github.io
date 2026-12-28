---
title: "Spook : voir ce qui ne fonctionne plus dans Home Assistant (guide et mon retour d’expérience, 91 alertes)"
description: "Spook, l’intégration de frenck qui repère ce qui ne fonctionne plus dans Home Assistant : ce qu’elle fait, l’installation en bref, quelques conseils et mon retour d’expérience avec 91 alertes dès l’installation."
image: /contenus/guides/spook-home-assistant-reparations-actions/images/couverture-spook.jpg
cover_alt: "Couverture : « Spook : voir ce qui ne fonctionne plus dans Home Assistant », avec le petit fantôme de Spook et le chiffre 91, le nombre d’alertes remontées dès l’installation"
date: 2026-12-15
canonical_url: "https://forumdomotique.com/forums/topic/4134-spook-voir-ce-qui-ne-fonctionne-plus-dans-home-assistant-guide-et-mon-retour-dexp%C3%A9rience-91-alertes/"
seo:
  title: "Spook : voir ce qui ne fonctionne plus dans Home Assistant | XAV59213"
---
<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/4134-spook-voir-ce-qui-ne-fonctionne-plus-dans-home-assistant-guide-et-mon-retour-dexp%C3%A9rience-91-alertes/">Lire et commenter sur Forum Domotique</a></p>

# Spook : voir ce qui ne fonctionne plus dans Home Assistant (guide et mon retour d’expérience, 91 alertes)

- **Catégorie :** [Tutoriels, Guides & Astuces des Membres](https://forumdomotique.com/forums/87-tutoriels-guides-astuces-des-membres/)
- **Sujet :** https://forumdomotique.com/forums/topic/4134-spook-voir-ce-qui-ne-fonctionne-plus-dans-home-assistant-guide-et-mon-retour-dexp%C3%A9rience-91-alertes/
- **Auteur :** XAV59213
- **Message :** 15 décembre 2026 à 17:46 (Europe/Paris)
- **Identifiant :** `5650`
- **Lien :** https://forumdomotique.com/forums/topic/4134-spook-voir-ce-qui-ne-fonctionne-plus-dans-home-assistant-guide-et-mon-retour-dexp%C3%A9rience-91-alertes/?do=findComment&comment=5650

![Couverture : « Spook : voir ce qui ne fonctionne plus dans Home Assistant », avec le petit fantôme de Spook et le chiffre 91, le nombre d’alertes remontées dès l’installation](https://xav59213.github.io/forumdomotique/contenus/guides/spook-home-assistant-reparations-actions/images/couverture-spook.jpg)

Bonjour à tous,

Avec le temps, une installation Home Assistant accumule des fantômes : une lampe remplacée, une station météo disparue, un blueprint essayé une fois, une carte personnalisée désinstallée. Rien ne plante pour autant. L’automatisation s’exécute sans se plaindre, et l’étape qui s’appuie sur l’élément disparu ne fait simplement plus rien.

**Spook** (« fantôme » en néerlandais), l’intégration personnalisée de **Franck Nijhof (frenck)**, est faite pour débusquer ces fantômes. Gratuite, sous licence MIT, sans compte, sans cloud et sans suivi, elle fouille vos automatisations, vos scripts et vos tableaux de bord, puis range ce qu’elle trouve dans *Paramètres > Corrections*, avec la mention « par Spook » sous chaque titre.

**Pourquoi c’est utile**
Le plus précieux, c’est que Home Assistant, lui, ne dit rien : une alarme, un chauffage ou un arrosage qui vise un appareil supprimé ne le montre que le jour où l’on en a besoin. Spook, lui, liste tout au même endroit, explique la cause (entité renommée, appareil remplacé, intégration retirée) et ouvre l’automatisation concernée dans l’éditeur. Il ne modifie rien tout seul : les corrections proposées demandent votre accord. Et il fait aussi le ménage, en signalant les blueprints, les intégrations personnalisées ou les pièces que plus rien n’utilise.

En prime, il ajoute près de 300 actions (290 d’après le site), reconnaissables à leur petit fantôme dans l’éditeur : mettre une automatisation en sommeil pour une durée donnée (`automation.snooze`), éteindre une lumière en fondu (`light.fade`), lancer une sauvegarde avant une grosse mise à jour (`backup.create_manual`)… S’y ajoutent des déclencheurs, comme la programmation cron ou l’« entité silencieuse », des conditions, des assistants, un panneau dédié et une note de santé de 0 à 100.

**Mon retour d’expérience : 91 alertes dès l’installation**
Dès l’installation sur mon Home Assistant de production, Spook a remonté **91 alertes**. Voici, en exemples volontairement anonymes, ce qu’il a trouvé chez moi :

- **2 automatisations d’alarme qui pointaient vers un appareil supprimé.** C’est le cas le plus sensible, puisqu’une alarme ne révèle ce genre de panne que le jour où l’on en a besoin.
- **Des entités d’une station météo disparue**, encore utilisées par une automatisation, un script et un tableau de bord : une seule station disparue, et trois endroits à nettoyer.
- **Des templates avec des noms d’attributs à la mauvaise casse, ou avec un tiret en trop.** Sans erreur affichée, un déclencheur ou une condition qui attend un attribut inexistant ne passe simplement jamais.
- **Un service TTS qui n’existe plus** : l’action de synthèse vocale qui l’appelait échouait à l’exécution.
- **15 accessoires HomeKit morts**, que le pont HomeKit incluait encore.
- **Des groupes avec des membres disparus.**
- **13 intégrations HACS et 13 blueprints inutilisés**, classés par Spook parmi les choses « à remarquer ».
- **Des cartes Lovelace avec des ressources ou des entités introuvables.**

Ce qu’il faut retenir de ce premier passage : **tout existait déjà avant l’installation**. Spook n’a rien cassé, il a seulement rendu visible ce qui ne l’était pas, en quelques minutes, classé par automatisation, script ou tableau de bord.

**L’installation, en bref**
Spook 6 demande **Home Assistant 2026.12.1 ou plus récent**. De mon côté, je l’ai installé par **HACS**. La documentation décrit deux chemins selon votre version : HACS pour les versions 2026.8 à 2026.10, et le **Marketplace intégré** à partir de la 2026.11. La logique reste la même :

1. Cherchez **Spook** dans HACS ou dans *Paramètres > Marketplace*.
2. Cliquez sur **Installer**. La configuration de Spook s’ouvre aussitôt.
3. Lisez le message d’accueil, puis cliquez sur **Valider** (*Submit*) et sur **Terminer** (*Finish*).

Spook met ensuite quelques minutes à faire le tour de la maison ; certains contrôles attendent même dix minutes après le démarrage pour ne pas le ralentir.

**Quelques conseils**
- **Faites une sauvegarde complète avant**, comme avant toute intégration personnalisée.
- **Ne vous laissez pas impressionner par le premier flot d’alertes** : tout ce qui est listé existait déjà, et rien n’est urgent.
- **Triez par urgence**, en commençant par ce qui touche la sécurité (une alarme, un chauffage).
- **Ne supprimez rien à l’aveugle** : « inutilisé » ne veut pas dire « inutile ». Vérifiez vous-même avant de retirer un blueprint ou une intégration.
- **Gardez ses limites en tête** : Spook n’est pas supporté par le projet Home Assistant, et une mise à jour de Home Assistant peut le gêner, jusqu’à ce qu’une mise à jour de Spook corrige le problème.
- **Après une mise à jour, rechargez le navigateur ou redémarrez l’application** une fois, sinon les cartes et les icônes de Spook ne s’affichent pas.

Le guide complet, avec le détail des réparations, des actions, des déclencheurs, des assistants et des limites, ainsi que toutes les sources officielles, est à lire sur ma vitrine : [Spook : voir ce qui ne fonctionne plus dans Home Assistant](https://xav59213.github.io/forumdomotique/contenus/guides/spook-home-assistant-reparations-actions/article.html)

> « Et félicitations à Franck pour l’idée de ce projet : en un coup d’œil, on voit tout. »

Et vous, avez-vous déjà installé Spook ? Combien de fantômes a-t-il trouvés chez vous ?

— XAV59213

🏠 Ma vitrine : [xav59213.github.io/forumdomotique](https://xav59213.github.io/forumdomotique/)
🔌 [Mes intégrations](https://xav59213.github.io/forumdomotique/mes-integrations/) · 📘 [Tutos et guides](https://xav59213.github.io/forumdomotique/guides/) · ☕ [Le coin bistrot](https://xav59213.github.io/forumdomotique/coin-bistrot-de-la-domotique/)
