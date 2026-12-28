---
title: "Chauffage fil pilote : un panneau « Chauffage » s'invite dans la barre latérale de Home Assistant"
description: "Mon intégration HACS Chauffage fil pilote FR ajoute un panneau « Chauffage » dans le menu de gauche de Home Assistant : ce qu'il apporte, comment l'afficher et les nouveautés v3.2.2."
image: /sujets/4238-chauffage-fil-pilote-un-panneau-chauffage-sinvite-dans-la-barre-laterale-de-home-assistant/images/entete-panneau-chauffage.png
date: 2026-12-21
canonical_url: "https://forumdomotique.com/forums/topic/4238-chauffage-fil-pilote-un-panneau-%C2%AB-chauffage-%C2%BB-sinvite-dans-la-barre-lat%C3%A9rale-de-home-assistant/"
seo:
  title: "Chauffage fil pilote : un panneau « Chauffage » s'invite dans la barre latérale de Home Assistant | XAV59213"
---
<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/4238-chauffage-fil-pilote-un-panneau-%C2%AB-chauffage-%C2%BB-sinvite-dans-la-barre-lat%C3%A9rale-de-home-assistant/">Lire et commenter sur Forum Domotique</a></p>

# Chauffage fil pilote : un panneau « Chauffage » s'invite dans la barre latérale de Home Assistant

- **Catégorie :** [Projets et Personnalisations](https://forumdomotique.com/forums/12-projets-et-personnalisations/)
- **Sujet :** https://forumdomotique.com/forums/topic/4238-chauffage-fil-pilote-un-panneau-%C2%AB-chauffage-%C2%BB-sinvite-dans-la-barre-lat%C3%A9rale-de-home-assistant/
- **Auteur du premier message du sujet :** XAV59213
- **Messages de XAV59213 dans ce sujet :** 1
- **Premier message de XAV59213 :** 21 décembre 2026 à 11:48 (Europe/Paris)
- **Dernier message de XAV59213 :** 21 décembre 2026 à 11:48 (Europe/Paris)

---

## Message 1 — 21 décembre 2026 à 11:48 (Europe/Paris)

- **Lien :** https://forumdomotique.com/forums/topic/4238-chauffage-fil-pilote-un-panneau-%C2%AB-chauffage-%C2%BB-sinvite-dans-la-barre-lat%C3%A9rale-de-home-assistant/

![Le panneau Chauffage dans Home Assistant](images/entete-panneau-chauffage.png)

Bonjour à toutes et à tous,

Il y a des soirs d'hiver où l'on voudrait embrasser toute la maison d'un seul regard : savoir quelle pièce chauffe, laquelle a la fenêtre ouverte, combien de kilowattheures la journée a déjà coûté. Jusqu'ici, il fallait pour cela composer son propre tableau de bord, carte après carte. Avec les dernières versions de mon intégration HACS **Chauffage fil pilote FR**, ce regard d'ensemble a désormais sa propre adresse : une entrée **Chauffage**, coiffée de l'icône radiateur (`mdi:radiator`), directement dans le menu de gauche de Home Assistant.

## Ce qu'apporte le panneau

Un clic sur « Chauffage », et toute l'installation se déploie sur une seule page, sans écrire une ligne de YAML :

- **Une vue globale** : pièces en chauffe, temps de chauffe et consommation (du jour et au total), alertes actives (fenêtre ouverte, sonde muette, surchauffe, détecteur instable, ordre fil pilote non supporté).
- **Un onglet par bâtiment** : le thermostat central se pilote sur place (mode, préréglage, consigne), avec l'interrupteur **Mode Vacances** et sa date de fin, la présence, le calendrier et la saison de chauffe.
- **La grille des radiateurs** : température, consigne, ordre fil pilote réellement envoyé, motif de la décision (`motif_ordre`), chauffe et kWh, et des boutons pour changer d'ordre en un geste.
- **Une barre « Période »** : Aujourd'hui, 7 jours, 30 jours ou 12 mois, qui fait varier les chiffres de toute la page.
- **Répartition & Historique** : consommation et temps de chauffe par pièce et par bâtiment, avec un graphique dans le temps et une vue **Par année**, tirés des statistiques longue durée de Home Assistant (comptez environ une heure après l'installation pour que les premières statistiques apparaissent).
- **Un journal d'activité** : changements de mode, décisions fil pilote et leur motif, fenêtres, absence, vacances, filtrables par bâtiment ou par radiateur.

Le tout épouse le thème clair comme le thème sombre et se replie sagement sur l'écran d'un téléphone.

## ⚠️ À activer pour le voir

> **Le panneau n'apparaît que si les conditions suivantes sont réunies.** L'option est cochée d'origine, mais il vaut mieux vérifier, surtout après une mise à jour.
>
> 1. **Mettez l'intégration à jour dans HACS**, en version **3.3.2 ou plus récente** (la 3.3.3 est la dernière). La 3.3.0 introduisait le panneau, mais un défaut pouvait le faire disparaître juste après le démarrage ; il est corrigé en 3.3.2.
> 2. **Redémarrez Home Assistant** pour charger la nouvelle version.
> 3. **Ayez au moins un thermostat central** configuré et chargé : c'est lui qui porte les réglages du panneau. Sans thermostat central, il n'y a pas de panneau.
> 4. Ouvrez **Paramètres → Appareils et services → Chauffage**, puis les **options du thermostat central**, et vérifiez que la case **« Afficher le panneau latéral Chauffage »** est bien cochée. On peut aussi y changer le **titre du panneau**.
> 5. Si la case **« Panneau latéral réservé aux administrateurs »** est cochée, seuls les comptes administrateurs verront l'entrée : les autres membres de la famille ne la verront pas.
> 6. Toujours rien ? **Rechargez la page sans cache** (Ctrl+F5 sur PC) ou rouvrez l'application mobile. Pensez aussi à vérifier que l'entrée n'a pas été masquée dans la personnalisation de la barre latérale de votre profil Home Assistant.

## En images : clair et sombre, sur PC et sur mobile

*Sur PC, thème clair*

![Panneau Chauffage, PC, thème clair](images/panel-desktop-light.png)

*Sur PC, thème sombre*

![Panneau Chauffage, PC, thème sombre](images/panel-desktop-dark.png)

*Sur mobile, thème clair et thème sombre*

![Panneau Chauffage, mobile, thème clair](images/panel-mobile-light.png) ![Panneau Chauffage, mobile, thème sombre](images/panel-mobile-dark.png)

*(Les prénoms de la ligne Présence ont été floutés.)*

## Les nouveautés de la v3.2.2, en coulisses

Le panneau est la vitrine ; la v3.2.2, publiée juste avant, en a renforcé les fondations, en partie grâce aux retours de JoeEdison :

- **Éco régulé** : sur option, l'Éco suit désormais sa propre consigne (Éco en dessous, Arrêt au-dessus) au lieu d'être simplement transmis au radiateur.
- **Mode Vacances** : un ordre dédié pendant l'absence prolongée, avec un garde-fou **Hors-gel à 7 °C** et une date de fin optionnelle.
- **Fenêtre ouverte** : la pièce passe en **Arrêt**.
- **Absence mieux gérée** : on peut choisir les personnes ou groupes à suivre et le délai avant de considérer la maison vide.
- **Repli pour Confort -1 / -2** : si un module fil pilote ne connaît pas ces ordres, l'intégration bascule sur un Confort régulé à la bonne consigne et le signale (alerte et Réparation Home Assistant).

## Liens

- Le dépôt de l'intégration : [github.com/XAV59213/chauffage](https://github.com/XAV59213/chauffage)
- La v3.3.3, dernière version : [Release v3.3.3](https://github.com/XAV59213/chauffage/releases/tag/v3.3.3)
- La v3.2.2 : [Release v3.2.2](https://github.com/XAV59213/chauffage/releases/tag/v3.2.2)
- La présentation complète sur ma vitrine : [Le panneau Chauffage](https://xav59213.github.io/forumdomotique/sujets/596-chauffage-electrique-fil-pilote-fr-enfin-une-integration-qui-parle-francais/messages.html#panneau-chauffage)

Vos retours, vos captures et vos idées sont les bienvenus ici : c'est en lisant vos messages que l'intégration grandit.

— XAV59213

🏠 Ma vitrine : [xav59213.github.io/forumdomotique](https://xav59213.github.io/forumdomotique/)
🔌 [Mes intégrations](https://xav59213.github.io/forumdomotique/mes-integrations/) · 📘 [Tutos et guides](https://xav59213.github.io/forumdomotique/guides/) · ☕ [Le coin bistrot](https://xav59213.github.io/forumdomotique/coin-bistrot-de-la-domotique/)
