---
title: "Guide utilisateur Freebox Homexa — de l’installation à l’utilisation (v28.8.24)"
description: "Suite à la mise à jour 28.8.24 , guide complet : de l’installation HACS jusqu’à l’usage quotidien Dépôt : github.com/XAV59213/freebox homexa Intégration…"
image: /sujets/4008-guide-utilisateur-freebox-homexa-de-linstallation-a-lutilisation-v28824/images/entete-freebox-homexa-og.jpg

date: 2026-09-27
github_repo: freebox_homexa
depot: freebox_homexa
cover_alt: "Freebox Homexa — Guide utilisateur, de l’installation à l’utilisation"
pdf: /sujets/4008-guide-utilisateur-freebox-homexa-de-linstallation-a-lutilisation-v28824/guide-freebox-homexa-v28824.pdf
canonical_url: "https://forumdomotique.com/forums/topic/4008-guide-utilisateur-freebox-homexa-de-linstallation-%C3%A0-lutilisation-v28824/"
sitemap: false
seo:
  title: "Guide Freebox Homexa – archive du forum | XAV59213"
---
<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/4008-guide-utilisateur-freebox-homexa-de-linstallation-%C3%A0-lutilisation-v28824/">Lire et commenter sur Forum Domotique</a> · <a href="https://github.com/XAV59213/freebox_homexa">Dépôt HACS : Freebox Homexa</a></p>

<div class="ha-callout info" markdown="1">
**Nouvelle version.** Ce guide est aussi publié dans la rubrique Guides : [Guide utilisateur Freebox Homexa]({{ '/contenus/guides/guide-utilisateur-freebox-homexa/article.html' | relative_url }}).
</div>

<div class="ha-callout info" markdown="1">
**Médias d’origine indisponibles.** Les 4 images et le PDF joints au message d’origine étaient hébergés sur litter.catbox.moe, un hébergeur temporaire : ils ont expiré. Ils sont remplacés ici par des visuels équivalents et un PDF reconstitué.
</div>

<div class="ha-callout info" markdown="1">
**Mise à jour (21 décembre 2026).** Ce guide a été écrit pour la version 28.8.24 ; son texte d’origine est conservé tel quel ci-dessous. La version actuelle est la **[28.8.120](https://github.com/XAV59213/freebox_homexa/releases/tag/28.8.120)**, et Freebox Homexa fait désormais partie de la **bibliothèque officielle de HACS** : il suffit de rechercher « Freebox Homexa » dans HACS, sans ajouter de dépôt personnalisé. Les compléments datés (installation manuelle, cartes Lovelace et panneau latéral, exemples d’automatisations, FAQ, documentation de référence) se trouvent [en fin de page](#complements-du-21-decembre-2026).
</div>

# Guide utilisateur Freebox Homexa — de l’installation à l’utilisation (v28.8.24)

<!-- Bannière reconstituée (l’original hx4wox.jpg est introuvable) à partir des visuels du dépôt et des photos d’appairage. -->
![Freebox Homexa — Guide utilisateur, de l’installation à l’utilisation](images/entete-freebox-homexa.jpg)

Suite à la mise à jour **28.8.24**, guide complet : de l’installation HACS jusqu’à l’usage quotidien.

**Projet indépendant, non affilié à Free.**  
Dépôt : [github.com/XAV59213/freebox_homexa](https://github.com/XAV59213/freebox_homexa)  
Sujet d’origine : [Présentation du projet](https://forumdomotique.com/forums/topic/101-pr%C3%A9sentation-du-projet-freebox_homexa/)  
<!-- source : https://litter.catbox.moe/ugx9jt.pdf — fichier d’origine introuvable (hébergeur temporaire, lien mort). -->
PDF : [télécharger le guide (version reconstituée)](guide-freebox-homexa-v28824.pdf).

**Sommaire**

1. C’est quoi Homexa ?
2. Prérequis
3. Installation HACS
4. Appairage (Server / Delta Devialet)
5. Dans Home Assistant
6. Services utiles
7. Dépannage

---

## 1. C’est quoi Homexa ?

Intégration custom Home Assistant qui regroupe Server, pack Home, répéteurs, LAN/Wi-Fi et Player.

- **Freebox Server** — état, réseau, Wi-Fi, débits
- **Freebox Home** — interrupteurs, caméras, volets, PIR, contacts
- **Alarme** — Présent / Absent / Désarmé (comme l’app Free)
- **Clients LAN / Wi-Fi** — device_tracker + RSSI (dBm)
- **Répéteurs F-RP01A** — capteur En ligne + clients
- **Player** — Devialet, Mini 4K, Pop : volume, sources, télécommande

> **HDMI sur le Player** = sortie TV en CEC (One Touch Play). Ça réveille la TV. Ça ne change pas l’entrée HDMI 1/2/3.

---

## 2. Prérequis

- Home Assistant **2026.8.0+**
- HACS
- Freebox OS (Révolution, Mini 4K, Delta, Pop, Ultra)
- « Permettre les nouvelles demandes d’associations » coché dans Freebox OS
- Être devant la box : l’appairage se valide **sur l’écran / la façade**

> **Astuce forum** — poll Home à 5 s + intégration officielle Freebox encore active = API saturée. Désactive l’officielle.

---

## 3. Installation HACS

1. HACS → trois points → **Dépôts personnalisés**
2. URL : `https://github.com/XAV59213/freebox_homexa`
3. Catégorie : **Integration**
4. Installer **Freebox Homexa** puis redémarrer HA

Mise à jour : HACS → Freebox Homexa → Mettre à jour → reboot HA.

---

## 4. Appairage — deux modèles, deux formats

Paramètres → Appareils et services → Ajouter une intégration → **Freebox Homexa**.  
Host : `mafreebox.freebox.fr` / IP LAN / `xxx.fbxos.fr`. Pas de token dans configuration.yaml.

### Server / Révolution — écran + flèches

Popup HA « Lier le routeur Freebox ». Clique **Valider**, puis sur le Server la **flèche droite = Oui**.

<!-- source : https://litter.catbox.moe/7jykrx.png — fichier d’origine introuvable. -->
![Appairage Server : dialogue Lier le routeur Freebox et écran Autoriser l’application ? Non ou Oui](images/server-fleches.jpg)

*Écran Server : Autoriser l’application ? Non < > Oui.*

### Delta / Devialet — façade tactile

Sur la façade Devialet, choisir **oui** avec les **boutons tactiles clignotants** (ce n’est pas le même geste que les flèches du Server).

<!-- source : https://litter.catbox.moe/jd2672.png — fichier d’origine introuvable. -->
![Appairage Delta : texte de l’appli Freebox et façade affichant AUTORISER](images/delta-autoriser.jpg)

*Façade Delta / Devialet : message AUTORIZ + boutons tactiles.*

Ensuite dans Freebox OS → Applications : droits **Home, Player, LAN, Wi-Fi**.

![Accueil de Freebox OS 4.13](images/accueil-freebox-os.jpg)

![Paramètres de la Freebox en mode avancé : Gestion des accès se trouve dans Divers](images/parametres-mode-avance.jpg)

![Gestion des accès, onglet Applications](images/gestion-acces-applications.jpg)

![Modification des droits d’accès de l’application Home Assistant (homeassistant), tous les droits cochés](images/droits-tous-coches.jpg)

![Modification des droits d’accès de l’application Home Assistant (homeassistant), une partie des droits cochés](images/droits-partiels.jpg)

**Options (Configurer)**

- Suivre les clients LAN → device_tracker
- Capteurs RSSI Wi-Fi → dBm
- Device Homexa par client → à décocher si doublons HA 2026.8
- Intervalle Home → 5 / 10 / 15 / 20 / 25 / 30 s
- Code télécommande Player → 8 chiffres (Réglages → Système → Informations)

---

## 5. Dans Home Assistant

<!-- source : https://litter.catbox.moe/msv8d9.jpg — fichier d’origine introuvable ; remplacé par la capture officielle du dépôt Freebox Homexa (docs/images/freebox-homexa-card.jpg), même étape (tableau de bord Lovelace Homexa). -->
![Dashboard Lovelace Homexa](images/freebox-homexa-card.jpg)

**Alarme — mapping app Free**

| App Free | Home Assistant |
| --- | --- |
| Présent | armed_home |
| Absent | armed_away |
| Désarmé | disarmed |
| Armement | arming |
| Sirène | triggered |

PIN masqué dans les attributs. PIR / contacts = binary_sensor. Volets = cover. F-RP01A = En ligne + clients.

Player : volume, mute, play/pause. Sources : TV, HDMI CEC, YouTube, Netflix, Disney+, Prime.  
Remote : power, tv, ok, flèches, vol_inc / vol_dec, mute, play, 0–9.

---

## 6. Services utiles

- `freebox_homexa.reboot` — redémarre le Server
- `freebox_homexa.reload` — rediscover Home
- `freebox_homexa.remote` — touche Player
- `freebox_homexa.tv_guide` / `play_channel` — guide / chaîne TNT

Exemples concrets :

- Téléphone `not_home` 10 min → `alarm_arm_away`. Retour → désarmer ou Présent. Réserve l’IP DHCP.
- PIR on + nuit → lumière. Poll 5–10 s si l’officielle est off.
- `media_player.select_source` YouTube / Netflix. HDMI CEC = réveil TV seulement.
- Groupe cover pour les volets après sunset.

---

## 7. Dépannage

| Symptôme | Piste |
| --- | --- |
| Intégration morte | HA 2026.8.0+ |
| bad_json alarme | Homexa 28.8.2+ |
| 2 boutons d’alarme seulement | Passer en 28.8+ |
| Répéteur invisible | Reboot HA |
| Player absent | Droit Player + reboot |
| Remote muet | Code 8 chiffres |
| HDMI ≠ entrée TV | Normal : CEC uniquement |
| Pas de RSSI | Client Ethernet ou droit LAN manquant |
| Doublons devices | Décocher device par client |
| PIR à la traîne | Officielle off + poll 5/10 s |

Logs : Paramètres → Système → Journaux, filtre `freebox_homexa`.

Licence MIT. Vos retours (modèle de box, Player, nombre de répéteurs) font avancer la suite.

---

## Compléments du 21 décembre 2026
{: #complements-du-21-decembre-2026}

*Les sections suivantes ont été ajoutées le 21 décembre 2026 pour la version 28.8.120. Elles complètent le guide d’origine sans le modifier.*

### Installation manuelle (sans HACS)

1. Téléchargez l’archive `freebox_homexa.zip` depuis la [dernière release GitHub](https://github.com/XAV59213/freebox_homexa/releases/latest).
2. Copiez le dossier `custom_components/freebox_homexa` dans `/config/custom_components/` de votre Home Assistant.
3. Redémarrez Home Assistant.

### Cartes Lovelace et panneau latéral

L’intégration embarque **6 cartes Lovelace**, enregistrées automatiquement : aucune ressource JavaScript à déclarer à la main.

| Carte | Rôle |
| --- | --- |
| `custom:freebox-server-card` | État de la connexion, santé système (températures, ventilateurs), débits, appels manqués, redémarrage |
| `custom:freebox-homexa-card` | Vue d’ensemble et pilotage : alarme, Player, éléments Freebox Home |
| `custom:homexa-calls-card` | Historique des appels et appels manqués |
| `custom:homexa-phone-card` | Sonnerie FXS/DECT, messagerie vocale, lecture sur un lecteur multimédia |
| `custom:homexa-tnt-card` | Guide des programmes TNT et rappels (éditeur visuel) |
| `custom:homexa-pvr-card` | Suivi et programmation des enregistrements TV (option PVR requise) |

**Panneau latéral « Freebox Homexa ».** Activez l’option **Afficher le panneau latéral** dans **Configurer → Options générales** ; son titre est personnalisable et l’accès peut être réservé aux administrateurs. L’onglet **« Ma box »** affiche un rendu adapté au modèle détecté (**Delta Server**, **Player Devialet**, **Pop S**, illustration simplifiée pour les autres modèles), avec légendes des composants et mini-graphique des températures sur 24 h.

Les blocs YAML complets de chaque carte sont dans la documentation : [Cartes Lovelace et panneau latéral](https://github.com/XAV59213/freebox_homexa/blob/main/docs/Cartes-Lovelace.md).

### Exemples d’automatisations

Adaptez les noms d’entités et le service `notify` à votre installation. Ajoutez `not_from: [unavailable, unknown]` aux déclencheurs `state` pour éviter un faux déclenchement quand la Freebox redémarre.

**Sirène sur le Freebox Player quand l’alarme se déclenche**

```yaml
alias: Freebox — Sirène du Player si l'alarme se déclenche
triggers:
  - trigger: state
    entity_id: alarm_control_panel.systeme_d_alarme
    to: triggered
    not_from:
      - unavailable
      - unknown
actions:
  - action: media_player.play_media
    target:
      entity_id: media_player.freebox_player
    data:
      media_content_id: freebox_homexa://sound/alarme_sirene
      media_content_type: audio/mpeg
```

**Sonnerie courte du téléphone fixe (port FXS) comme alerte sonore** (droit Téléphonie requis dans Freebox OS)

```yaml
alias: Freebox — Sonnerie FXS courte sur alerte
triggers:
  - trigger: state
    entity_id: binary_sensor.sonnette_entree
    to: "on"
actions:
  - action: freebox_homexa.start_fxs_ring
    data:
      duration: 5
```

**Notification mobile sur appel manqué**

```yaml
alias: Freebox — Notification d'appel manqué
triggers:
  - trigger: event
    event_type: freebox_homexa_missed_call
actions:
  - action: notify.mobile_app_mon_telephone
    data:
      title: Appel manqué sur la Freebox
      message: "Appel manqué reçu (consultez la carte Homexa Appels)."
```

D’autres exemples (Wi-Fi coupé la nuit, enregistrement TV, messagerie vocale) : [Exemples d’automatisations](https://github.com/XAV59213/freebox_homexa/blob/main/docs/Automatisations.md).

### FAQ

**Faut-il encore ajouter un dépôt personnalisé dans HACS ?**  
Non. Freebox Homexa est dans la bibliothèque officielle de HACS : recherchez « Freebox Homexa ». La méthode par dépôt personnalisé décrite plus haut reste valable mais n’est plus nécessaire.

**Peut-on garder l’intégration officielle Freebox en parallèle ?**  
C’est possible, mais si l’intervalle Home est réduit à 5 secondes, mieux vaut désactiver l’intégration officielle pour ne pas multiplier les requêtes vers la box.

**Pourquoi je ne vois pas les enregistrements TV (PVR) ?**  
L’option **Enregistrements TV (PVR)** est désactivée par défaut. Activez-la dans **Configurer** et accordez le droit PVR dans Freebox OS.

**Où sont les débits reçus/émis des ports LAN ?**  
Ces entités sont créées désactivées pour alléger les interrogations de la box. Activez-les dans les entités du Freebox Server si besoin.

**Pourquoi les numéros n’apparaissent-ils pas dans les événements d’appel ?**  
Par confidentialité, l’option **Inclure le numéro dans les événements** est décochée par défaut. Sans contact connu, l’événement indique « Inconnu ».

<div class="ha-callout info" markdown="1">
**Documentation de référence.** Le détail technique (entités, configuration, compatibilité, dépannage) est tenu à jour dans la [documentation du dépôt](https://github.com/XAV59213/freebox_homexa/blob/main/docs/Home.md) ([dossier docs/](https://github.com/XAV59213/freebox_homexa/tree/main/docs)) et dans le [wiki Freebox Homexa](https://github.com/XAV59213/freebox_homexa/wiki).
</div>
