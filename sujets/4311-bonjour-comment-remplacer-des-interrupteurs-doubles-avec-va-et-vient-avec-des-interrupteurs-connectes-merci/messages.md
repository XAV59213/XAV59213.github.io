---
title: "Bonjour, comment remplacer des interrupteurs doubles avec va et vient avec des interrupteurs connectés ? Merci"
description: "Remplacer des interrupteurs doubles avec va-et-vient par des modules ou des interrupteurs connectés Zigbee : réponses de XAV59213 des 27 et 29 décembre 2026."
image: /assets/images/vignettes-themes/zigbee.jpg

date: 2026-12-27
canonical_url: "https://forumdomotique.com/forums/topic/4311-bonjour-comment-remplacer-des-interrupteurs-doubles-avec-va-et-vient-avec-des-interrupteurs-connect%C3%A9s-merci/"
seo:
  title: "Remplacer des interrupteurs doubles avec va-et-vient par du Zigbee (sujet 4311) | XAV59213"
cover_alt: "Vignette de rubrique Zigbee — XAV59213, Forum Domotique"
---
<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/4311-bonjour-comment-remplacer-des-interrupteurs-doubles-avec-va-et-vient-avec-des-interrupteurs-connect%C3%A9s-merci/">Lire et commenter sur Forum Domotique</a></p>

# Bonjour, comment remplacer des interrupteurs doubles avec va et vient avec des interrupteurs connectés ? Merci

- **Catégorie :** [Zigbee](https://forumdomotique.com/forums/60-zigbee/)
- **Sujet :** https://forumdomotique.com/forums/topic/4311-bonjour-comment-remplacer-des-interrupteurs-doubles-avec-va-et-vient-avec-des-interrupteurs-connect%C3%A9s-merci/
- **Auteur du premier message du sujet :** un autre membre (XAV59213 a répondu dans ce sujet)
- **Messages de XAV59213 dans ce sujet :** 2
- **Premier message de XAV59213 :** 27 décembre 2026 à 17:07 (Europe/Paris)
- **Dernier message de XAV59213 :** 29 décembre 2026 à 18:50 (Europe/Paris)

---

## Question d’origine (résumé)

Le 27 décembre 2026, un autre membre a demandé comment remplacer des interrupteurs doubles avec va-et-vient par des interrupteurs connectés. Il a ensuite demandé s’il était préférable d’utiliser des modules ou des interrupteurs connectés.

---

## Message 1 — 27 décembre 2026 à 17:07 (Europe/Paris)

- **Identifiant :** `5850`
- **Lien :** https://forumdomotique.com/forums/topic/4311-bonjour-comment-remplacer-des-interrupteurs-doubles-avec-va-et-vient-avec-des-interrupteurs-connect%C3%A9s-merci/#findComment-5850

Bonjour ThierryCH et bienvenue sur le forum ! 👋

Bonne nouvelle : oui, c'est tout à fait possible. Et si ton premier Sonoff Zigbee dans les WC fonctionne déjà avec Home Assistant, tu as fait le plus dur : ton réseau Zigbee est en place, il suffit maintenant de l'agrandir.

J'ai justement testé le Sonoff ZBMINIL2 dans les trois configurations que tu décris (télérupteur, va-et-vient et interrupteur simple), avec les schémas, les vidéos et le paramétrage dans Zigbee2MQTT. Tout est expliqué pas à pas ici :  
👉 [Installer et configurer le SONOFF ZBMINIL2 ZigBee sur Home Assistant : guide complet (poussoir, va-et-vient, interrupteur simple)](https://forumdomotique.com/guides-tutoriels/home-assistant/installer-sonoff-zbminil2-home-assistant-zigbee-sans-neutre/)

**Le principe à retenir**  
Un module = une lumière (un circuit). Un double interrupteur commande deux lumières, il faut donc deux modules. Le gros avantage du ZBMINIL2, c'est qu'il n'a pas besoin du fil neutre : il se glisse derrière l'interrupteur, dans une boîte de dérivation ou dans le tableau électrique, et tu gardes tes interrupteurs actuels.

**Pour tes télérupteurs (les 2 chambres et le salon)**  
C'est le cas le plus simple. Le module remplace le télérupteur dans le tableau électrique, sur le même disjoncteur 10 A, et tes boutons poussoirs restent en place. On le passe en mode « poussoir » (trois appuis rapides sur le bouton du module). Je te conseille vraiment de retirer le télérupteur plutôt que de le garder : avec le télérupteur, Home Assistant ne sait plus si la lumière est allumée ou éteinte.

**Pour tes va-et-vient (salon/cuisine, cuisine/extérieur, salle à manger/escalier, escalier/couloir)**  
Le module se place là où arrivent la phase, les fils navettes (souvent orange ou violets) et le départ vers la lampe, en général dans une boîte de dérivation. Tes deux interrupteurs se branchent sur ses bornes S1 et S2, et chacun allume ou éteint la même lumière, avec un retour d'état fiable dans Home Assistant. C'est tout le chapitre « va-et-vient » du guide.

**Combien de modules ?**  
Compte un module par lumière. À vue de nez, tu en auras entre 8 et 10 selon ton installation. Par exemple, si l'escalier est commandé à la fois depuis la salle à manger et depuis le couloir, c'est une seule lumière, donc un seul module.

**Et si tu préfères changer les interrupteurs eux-mêmes ?**  
C'est l'autre façon de faire : remplacer tes interrupteurs par des interrupteurs muraux connectés Zigbee (Aqara, par exemple, si c'est la marque à laquelle tu pensais). C'est plus joli et on voit tout de suite que c'est connecté, mais c'est plus cher, et pour un va-et-vient il faut souvent un interrupteur câblé d'un côté et un interrupteur sans fil de l'autre. Avec les ZBMINIL2, tu gardes tes interrupteurs actuels, c'est plus économique et invisible.

**Quelques conseils avant de te lancer**
- Coupe toujours le disjoncteur avant d'intervenir, et vérifie avec un multimètre ou un tournevis testeur.
- Note bien le câblage actuel avant de débrancher quoi que ce soit (une photo avec ton téléphone, c'est l'idéal).
- Les modules branchés sur le secteur servent aussi de répéteurs Zigbee : plus tu en installes, plus ton réseau devient solide.
- En cas de doute sur le câblage, un électricien te fera ça rapidement.

Pour t'aider plus précisément, peux-tu nous dire quelle clé Zigbee tu utilises avec Home Assistant (Sonoff, SkyConnect, ConBee…) et s'il y a un fil neutre (bleu) dans tes boîtes d'interrupteurs ? Une photo de ton tableau électrique et d'une boîte de va-et-vient ouverte nous aiderait beaucoup aussi.

Bonne installation, et n'hésite pas à revenir nous montrer le résultat ! 😉

— XAV59213

🏠 Ma vitrine : [xav59213.github.io](https://xav59213.github.io/)  
🔌 [Mes intégrations](https://xav59213.github.io/mes-integrations/) · 📘 [Tutos et guides](https://xav59213.github.io/guides/) · ☕ [Le coin bistrot](https://xav59213.github.io/coin-bistrot-de-la-domotique/)

---

## Message 2 — 29 décembre 2026 à 18:50 (Europe/Paris)

- **Identifiant :** `5860`
- **Lien :** https://forumdomotique.com/forums/topic/4311-bonjour-comment-remplacer-des-interrupteurs-doubles-avec-va-et-vient-avec-des-interrupteurs-connect%C3%A9s-merci/#findComment-5860

Bonjour ThierryCH,

Merci pour ces photos, elles permettent de mieux voir ton installation. Ta clé Sonoff ZBDongle-P est une bonne base : ton réseau Zigbee est déjà en place.

Pour ta seconde question, la réponse est non : avec des modules, tu n'auras pas deux modules dans la même boîte pour un va-et-vient. Un va-et-vient, ce sont deux interrupteurs qui commandent une seule lumière. Il suffit donc d'un seul module pour cette lumière. On le place là où l'on retrouve la phase et le retour vers la lampe, et tes deux interrupteurs restent en place. Chacun continue d'allumer et d'éteindre la même lumière, en passant par ce module. Le second interrupteur n'a pas besoin de son propre module.

Le seul cas où deux modules peuvent se retrouver derrière un même appareillage, c'est un interrupteur double qui commande deux lumières différentes : un module par lumière, et non un module par interrupteur du va-et-vient.

Pour le choix entre modules et interrupteurs, il n'y a pas de mauvaise réponse. Si vous aimez tous les deux les interrupteurs Sonoff, c'est une très bonne raison de les choisir : le mur garde un aspect soigné, et c'est l'interrupteur lui-même qui devient connecté. Les modules ont un autre avantage : ils restent invisibles et vous conservez vos mécanismes Schneider actuels. Ils sont souvent plus économiques, et le ZBMINIL2 se passe du fil neutre. Sur les photos du dos de tes mécanismes, aucun fil bleu n'apparaît, même si une vue du fond de la boîte permettrait de le confirmer. Si tu pars sur des interrupteurs muraux Sonoff, vérifie dans la notice du modèle choisi s'il a besoin d'un neutre.

Si l'aspect des interrupteurs compte pour vous, je partirais plutôt sur les interrupteurs Sonoff dans les pièces où on les voit, et je garderais les modules là où vous préférez conserver vos interrupteurs actuels.

— XAV59213

🏠 Ma vitrine : [xav59213.github.io](https://xav59213.github.io/)  
🔌 [Mes intégrations](https://xav59213.github.io/mes-integrations/) · 📘 [Tutos et guides](https://xav59213.github.io/guides/) · ☕ [Le coin bistrot](https://xav59213.github.io/coin-bistrot-de-la-domotique/)

---
