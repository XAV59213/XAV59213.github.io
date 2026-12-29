---
title: "Groupexa 0.3.0 : des groupes de personnes pour choisir qui voit quoi dans Home Assistant"
description: "Groupexa 0.3.0, l’intégration HACS de XAV59213 : des groupes de personnes pour choisir les vues, les cartes, les sections et les entrées du menu que chacun voit dans Home Assistant."
image: /sujets/4318-groupexa-030-des-groupes-de-personnes-pour-choisir-qui-voit-quoi-dans-home-assistant/images/couverture-groupexa.jpg
date: 2026-12-29
canonical_url: "https://forumdomotique.com/forums/topic/4318-groupexa-030-des-groupes-de-personnes-pour-choisir-qui-voit-quoi-dans-home-assistant/"
seo:
  title: "Groupexa 0.3.0 : des groupes de personnes pour choisir qui voit quoi dans Home Assistant | XAV59213"
---
<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/4318-groupexa-030-des-groupes-de-personnes-pour-choisir-qui-voit-quoi-dans-home-assistant/">Lire et commenter sur Forum Domotique</a></p>

# Groupexa 0.3.0 : des groupes de personnes pour choisir qui voit quoi dans Home Assistant

- **Catégorie :** [Projets et Personnalisations](https://forumdomotique.com/forums/12-projets-et-personnalisations/)
- **Sujet :** https://forumdomotique.com/forums/topic/4318-groupexa-030-des-groupes-de-personnes-pour-choisir-qui-voit-quoi-dans-home-assistant/
- **Auteur du premier message du sujet :** XAV59213
- **Messages de XAV59213 dans ce sujet :** 1
- **Premier message de XAV59213 :** 29 décembre 2026 à 12:49 (Europe/Paris)
- **Dernier message de XAV59213 :** 29 décembre 2026 à 12:49 (Europe/Paris)

---

## Message 1 — 29 décembre 2026 à 12:49 (Europe/Paris)

- **Lien :** https://forumdomotique.com/forums/topic/4318-groupexa-030-des-groupes-de-personnes-pour-choisir-qui-voit-quoi-dans-home-assistant/

Bonjour à tous,

Si plusieurs personnes partagent votre installation Home Assistant, avec des besoins différents, **Groupexa** peut vous intéresser. Cette nouvelle intégration personnalisée, publiée le 29 décembre 2026 par XAV59213, ajoute des **groupes de personnes** pour gérer automatiquement les vues, les cartes, les sections et les entrées du menu de gauche que chacun voit.

![Couverture : Groupexa, groupes de personnes pour Home Assistant](images/couverture-groupexa.jpg)

*Groupexa, une intégration Home Assistant à installer avec HACS. Visuel : XAV59213, données fictives.*

> **En bref**
>
> Groupexa est disponible en version [**0.3.0**](https://github.com/XAV59213/groupexa/releases/tag/v0.3.0), sous licence MIT. Il demande Home Assistant 2024.6.0 ou plus récent d’après le fichier `hacs.json`, et son interface est disponible en français et en anglais. L’installation se fait avec HACS, en ajoutant un dépôt personnalisé : Groupexa ne figure pas encore dans la liste officielle de HACS.

---

## Pourquoi j'ai créé Groupexa

> **Le mot de Xavier**
>
> > « Home Assistant ne gère pas les groupes. Cela augmente le rangement des utilisateurs : voiture, personne, admin, etc. »

Home Assistant distingue les administrateurs et les utilisateurs. Groupexa permet de raisonner par groupes et de mettre à jour d’un seul coup tout ce qu’un groupe voit, au lieu de régler la visibilité personne par personne et vue par vue.

---

## Créer des groupes et leur associer des vues

Vous pouvez créer des groupes comme **Famille**, **Jardinier**, **Femme de ménage** ou **Amis**. Chaque groupe a un nom et réunit des utilisateurs Home Assistant et/ou des personnes (`person.*`). Seuls les administrateurs peuvent créer, modifier ou supprimer des groupes et décider de ce qu’ils voient. Deux groupes ne peuvent pas porter le même nom, même si seules la casse, les accents ou les espaces diffèrent.

Une personne est rattachée à son utilisateur grâce à son attribut `user_id`. Une personne sans utilisateur associé ne peut pas être ajoutée à la visibilité d’une vue, mais elle compte dans le capteur de présence du groupe.

![Schéma reliant les groupes aux vues des tableaux de bord](images/schema_groupes_vues.png)

*Plusieurs groupes peuvent partager une même vue, comme la vue Terrasse pour Famille et Amis. Illustration : XAV59213, données fictives.*

Dans les options d’un groupe, vous cochez les vues liées, au format *tableau de bord › vue*. Groupexa gère uniquement les tableaux de bord en mode **storage**, créés dans l’interface : les tableaux de bord YAML sont ignorés et signalés comme non gérables.

- Quand vous ajoutez ou retirez un membre, toutes les vues liées à son groupe sont mises à jour d’un coup.
- Une vue liée à plusieurs groupes est visible par l’ensemble des membres de ces groupes.
- Si une vue n’est plus liée à aucun groupe, ou si le groupe est supprimé, sa visibilité d’origine est restaurée.
- Avant chaque écriture, la configuration du tableau de bord est sauvegardée dans `<config>/groupexa_backups/`.

---

## Régler le menu de gauche, les sections et les cartes

| **Élément** | **Ce que vous pouvez régler par groupe** |
| --- | --- |
| **Menu de gauche** | Activez l’option **Gérer le menu de gauche de ce groupe**, désactivée par défaut, puis cochez les entrées visibles. Si un utilisateur appartient à plusieurs groupes qui gèrent le menu, il voit l’ensemble des entrées autorisées par ces groupes. |
| **Sections et cartes** | Depuis la version 0.3.0, une arborescence **Sections → Cartes** permet de choisir les groupes autorisés à voir chaque élément. Groupexa utilise les conditions « Utilisateur » natives de Home Assistant et conserve les conditions que vous avez ajoutées à la main, par exemple sur un état ou sur la taille d’écran. |
| **Apparence** | Chaque groupe peut recevoir une couleur et une icône MDI. Dans le panneau, les photos des personnes remplacent leurs initiales. |

Quand le menu n’est plus géré, son état d’origine est restauré. De même, les conditions initiales d’une carte ou d’une section sont restaurées quand elle n’est plus gérée.

> Quelques limites du menu de gauche : Home Assistant affiche toujours le panneau par défaut (généralement Aperçu). Un utilisateur peut encore modifier sa propre barre latérale, mais ses changements seront remplacés à la prochaine synchronisation.

> **Un administrateur voit toujours tout**
>
> Tous les administrateurs actifs voient les vues, les sections et les cartes gérées par Groupexa, et aucune restriction ne s’applique à leur menu de gauche, même s’ils appartiennent à un groupe.

---

## Tout gérer depuis le panneau Groupexa

Dès qu’au moins un groupe est configuré, une entrée **Groupexa** apparaît dans le menu de gauche, uniquement pour les administrateurs. Le panneau suit la langue de l’utilisateur et le thème clair ou sombre de Home Assistant.

| **Onglet** | **À quoi il sert** |
| --- | --- |
| **Groupes** | Créer, renommer ou supprimer un groupe, choisir ses membres, sa couleur et son icône, et régler ce qu’il voit. |
| **Qui voit quoi** | Consulter une matrice des vues par groupe ou par utilisateur. |
| **Aperçu** | Choisir un utilisateur pour voir, en lecture seule, ce que Groupexa lui montre à cet instant. |
| **Sauvegardes** | Consulter les sauvegardes et en restaurer une, après confirmation. |

![Panneau Groupexa : groupes, membres, vues, sections et cartes](images/panneau-groupexa.png)

*Le panneau Groupexa 0.3.0 : membres, vues liées, sections et cartes. Rendu : XAV59213, données de démonstration.*

![Aperçu en tant qu’un membre du groupe Jardinier](images/apercu-groupexa.png)

*L’onglet Aperçu : ce que voit un membre du groupe Jardinier. Rendu : XAV59213, données de démonstration.*

### Limiter un groupe dans le temps

La version 0.3.0 permet de définir une période datée, avec une date de début et/ou de fin, ou des plages hebdomadaires récurrentes, par exemple le mardi et le jeudi de 9 h à 12 h. Les horaires suivent le fuseau de Home Assistant, et les plages qui passent minuit sont prises en charge.

En dehors des plages actives, le groupe devient inactif : ses membres perdent ce qui est propre à ce groupe, tout en conservant ce que leur donnent leurs autres groupes actifs. Les administrateurs ne sont jamais restreints. Un capteur binaire « groupe actif » indique l’état de chaque groupe, et la synchronisation se fait automatiquement à chaque changement de plage.

---

## Afficher la présence et utiliser Groupexa dans vos automatisations

Chaque groupe crée un capteur **Membres présents**, qui compte les membres dont la personne est à l’état `home`. Ses attributs donnent notamment la liste des membres et celle des présents.

![Capteur de membres présents du groupe Famille et ses attributs](images/capteur.png)

*Un capteur de présence par groupe. Illustration : XAV59213, données fictives.*

### La carte Lovelace custom:groupexa-card

Nouvelle dans la version 0.3.0, la carte `custom:groupexa-card` est utilisable par tous les utilisateurs. Elle fonctionne en lecture seule, s’enregistre automatiquement au démarrage et propose un éditeur visuel dans le sélecteur de cartes.

- **Mode carte** (par défaut) : couleur et icône du groupe, nombre de membres présents, état de l’horaire et avatars des membres, en couleur s’ils sont à la maison et grisés sinon.
- **Mode badges** : une bande compacte de badges, un par groupe.

![Carte Groupexa en mode carte, en mode badges compact et en thème sombre](images/carte-groupexa.png)

*La carte Groupexa en mode carte, en mode badges compact et en thème sombre. Rendu : XAV59213, données de démonstration.*

Exemple de configuration repris du README :

```yaml
type: custom:groupexa-card
title: Présence par groupe
mode: card # ou "badges"
show_schedule: true
entities:
  - sensor.famille_membres_presents
  - sensor.jardinier_membres_presents
```

### Les services

| **Service** | **Action** |
| --- | --- |
| `groupexa.sync` | Recalcule la visibilité de toutes les vues liées. Aucun paramètre. |
| `groupexa.add_member` | Ajoute une personne ou un utilisateur à un groupe. Paramètres : `group` et `member`. |
| `groupexa.remove_member` | Retire une personne ou un utilisateur d’un groupe. Paramètres : `group` et `member`. |

Ces services peuvent être appelés depuis une automatisation ou un script. Lorsqu’un utilisateur les appelle lui-même, il doit être administrateur.

---

## À savoir avant d’installer

> **Masquer n’est pas une sécurité**
>
> Masquer une vue, une carte, une section ou une entrée du menu de gauche est seulement une règle d’affichage. Un utilisateur non administrateur peut toujours lire les états des entités par l’API de Home Assistant, ou ouvrir une page directement par son adresse. Seuls les panneaux réservés aux administrateurs sont réellement protégés par Home Assistant. **N’utilisez pas Groupexa pour protéger des informations sensibles.**

---

## Installer Groupexa avec HACS

1. Ouvrez **HACS** dans Home Assistant.
2. Allez dans le menu ⋮, puis **Dépôts personnalisés**.
3. Ajoutez `https://github.com/XAV59213/groupexa` avec la catégorie **Intégration**.
4. Installez **Groupexa**, puis redémarrez Home Assistant.
5. Allez dans **Paramètres → Appareils et services → Ajouter une intégration → Groupexa**, donnez un nom au groupe et choisissez ses membres.

Vous pouvez aussi [ouvrir directement le dépôt Groupexa dans HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=XAV59213&repository=groupexa&category=integration). Pour une installation manuelle, copiez le dossier `custom_components/groupexa` dans le dossier `custom_components` de votre configuration, puis redémarrez Home Assistant.

Vous pouvez retrouver le détail des versions, de la 0.1.0 à la 0.3.0, dans le [journal des versions](https://github.com/XAV59213/groupexa/blob/v0.3.0/CHANGELOG.md).

---

## À vous de tester

Si le projet vous tente, installez Groupexa et essayez de créer vos propres groupes. Venez ensuite partager vos retours dans ce sujet : vos questions, les groupes que vous avez créés, ce qui fonctionne bien chez vous et ce qui pourrait être amélioré. Vos messages seront les bienvenus.

> **Pour aller plus loin**
>
> - [L’article complet sur Groupexa](https://xav59213.github.io/mes-integrations/groupexa/)
> - [Le dépôt Groupexa sur GitHub](https://github.com/XAV59213/groupexa) et ses [notes de version 0.3.0](https://github.com/XAV59213/groupexa/releases/tag/v0.3.0)

*Visuels : bannière, illustrations et rendus du dépôt Groupexa (XAV59213), avec des données fictives ou de démonstration.*

— XAV59213

🏠 Ma vitrine : [xav59213.github.io](https://xav59213.github.io/)  
🔌 [Mes intégrations](https://xav59213.github.io/mes-integrations/) · 📘 [Tutos et guides](https://xav59213.github.io/guides/) · ☕ [Le coin bistrot](https://xav59213.github.io/coin-bistrot-de-la-domotique/)
