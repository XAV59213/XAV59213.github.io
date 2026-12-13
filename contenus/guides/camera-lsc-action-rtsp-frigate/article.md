---
title: "Caméra LSC Action → RTSP 100 % local → Frigate"
short_title: "Caméra LSC Action : RTSP local dans Frigate"
description: "Comment j’ai fait passer ma caméra LSC Action de Tuya à un flux RTSP 100 % local, avec une carte SD, puis dans Frigate et Home Assistant, sans cloud."
image: /contenus/guides/camera-lsc-action-rtsp-frigate/images/couverture-lsc-action-frigate.jpg
cover_alt: "Couverture : caméra LSC Action, « Caméra LSC Action → 100 % local dans Frigate », RTSP sans Tuya, via carte SD, logos Action et Frigate"
date: 2026-12-13
last_modified_at: 2026-12-13
section: guides
tags:
  - domotique
  - home-assistant
  - frigate
  - camera
  - rtsp
  - lsc
seo:
  title: "Caméra LSC Action : RTSP 100 % local dans Frigate | XAV59213"
pdf: /contenus/guides/camera-lsc-action-rtsp-frigate/camera-lsc-action-rtsp-frigate.pdf
---

<p class="ha-kicker">Guide · Caméra LSC · RTSP · Frigate · Home Assistant</p>

# Caméra LSC Action → RTSP 100 % local → Frigate

<figure class="ha-figure">
  <picture>
  <source type="image/webp" srcset="images/affichage/couverture-lsc-action-frigate-640.webp 640w, images/affichage/couverture-lsc-action-frigate-1200.webp 1200w" sizes="(max-width: 42em) 100vw, 1200px">
  <img src="images/affichage/couverture-lsc-action-frigate-1200.jpg" srcset="images/affichage/couverture-lsc-action-frigate-640.jpg 640w, images/affichage/couverture-lsc-action-frigate-1200.jpg 1200w" sizes="(max-width: 42em) 100vw, 1200px" alt="Couverture : caméra LSC Action, « Caméra LSC Action → 100 % local dans Frigate », RTSP sans Tuya, via carte SD, logos Action et Frigate" width="1200" height="630" loading="eager" decoding="async" fetchpriority="high">
</picture>
  <figcaption>Caméra LSC Action : du cloud Tuya au RTSP 100 % local dans Frigate, via une carte SD. <span class="credit">Visuel : XAV59213</span></figcaption>
</figure>

*Achetée en faisant mes courses chez Action, branchée sur Tuya au début… et maintenant 100 % locale dans Frigate, sans cloud.*

Je l'avoue : cette caméra, je ne l'ai pas cherchée. Je faisais mes courses chez Action, je suis tombé sur une caméra LSC Smart Connect à un prix tellement bas que je l'ai mise dans le caddie en me disant : « au pire, je la laisse sur Tuya ».

Sauf que Tuya, c'est le cloud, une appli de plus, et surtout **aucun flux RTSP ni ONVIF proposé dans l'application**. Or chez moi, tout passe par Frigate (avec un Coral USB) et Home Assistant. Une caméra qui ne parle pas RTSP, c'est une caméra qui ne rentre pas dans Frigate.

Bonne nouvelle : cette caméra embarque une puce **Anyka AK3918** et possède un **mode test usine** que l'on peut activer avec une simple carte microSD, de façon **réversible**. Le 18 novembre 2026, je l'ai fait pour ma caméra de terrasse. Résultat : un flux RTSP local, du H.264, un contrôle PTZ via ONVIF, et la caméra qui tourne dans Frigate sans passer par Internet.

Dans ce guide, je te montre exactement ce que j'ai fait, dans l'ordre, avec les fichiers et la config à copier-coller. Mon IP et mes mots de passe sont remplacés par des placeholders : à toi de mettre les tiens.

> ⚠️ **Avertissement** : tu modifies le comportement d'une caméra grand public. La méthode décrite est réversible (retire la carte SD et la caméra reprend son comportement normal), mais je ne peux pas te garantir le même résultat sur un autre firmware ou un autre lot. Fais-le à tes risques, et surtout ne touche pas à ce que tu ne comprends pas.

## Sommaire

- Ce que j'ai utilisé / prérequis
- Étape 1 : appairer la caméra (et constater qu'il n'y a pas de RTSP)
- Étape 2 : la SD « simple » avec _ak39_factory.ini
- Étape 3 : tester le flux dans VLC
- Étape 4 : le kit SD complet (image, H.264, ONVIF, fluidité)
- Étape 5 : go2rtc et Frigate
- Étape 6 : Home Assistant
- Étape 7 (optionnelle) : couper Internet à la caméra
- Les pièges que j'ai rencontrés
- Encadré : l'autre méthode (telnet via shadow)
- Questions fréquentes
- Sources
- Conclusion

## Ce que j'ai utilisé / prérequis

- **Caméra** : LSC Smart Camera **PTZ Dualband** (Action), puce **Anyka AK3918**. C'est celle qui est installée chez moi, en terrasse.
- **Le lien Amazon** que j'ai souvent vu passer pour ce type de caméra : <https://amzn.eu/d/09zAj2FX>. Attention : à l'écriture de ces lignes, la page Amazon peut afficher une **caméra intérieure rotative** (indoor) et pas exactement mon modèle. Pour moi, c'est un **modèle proche / équivalent** : le modèle réellement installé et testé ici est la **PTZ Dualband** de la terrasse. Si tu as une autre référence LSC, vérifie bien que c'est une puce Anyka avant de te lancer.
- **Une carte microSD** (de préférence petite, ≤ 32 Go, formatée en **FAT32**).
- **Le toolkit** : <https://github.com/tasarren/lsc-tuya-toolkit>
- **Frigate 0.18.x** (chez moi la 0.18.3) avec un **Coral USB**. Si tu n'as pas encore Frigate, j'ai tout détaillé ici : [Frigate sous Docker dans un LXC Proxmox avec un Coral USB](https://xav59213.github.io/forumdomotique/contenus/guides/frigate-docker-lxc-proxmox-coral-usb/article.html).
- **Home Assistant** (avec l'intégration Frigate), et **VLC** sur ton PC pour tester le flux.
- Un **réseau Wi-Fi en 2,4 GHz** : la caméra ne sait pas faire de 5 GHz.

Dans les exemples : `CAMERA_IP` = l'adresse IP fixe que tu donneras à la caméra (chez moi une adresse en `192.168.1.x`, que je ne publie pas), `MON_SSID` et `MON_MOT_DE_PASSE_WIFI` = ton Wi-Fi.

## Étape 1 : appairer la caméra (et constater qu'il n'y a pas de RTSP)

Au départ, j'ai fait comme tout le monde : appli **Smart Life / Tuya**, appairage Wi-Fi, et la caméra est apparue dans Home Assistant via l'intégration **Tuya**. Ça marche pour l'image et quelques fonctions, mais :

- **pas de RTSP**, **pas d'ONVIF** dans l'appli ;
- donc **impossible** de l'ajouter dans Frigate ;
- et tout passe par le cloud Tuya.

C'est exactement ce qu'on veut contourner.

## Étape 2 : la SD « simple » avec _ak39_factory.ini

L'astuce : ces caméras Anyka ont un **mode test usine**. Au démarrage, si la carte SD contient un fichier `_ak39_factory.ini` à la racine, la caméra lit ce fichier, se connecte au Wi-Fi qu'il indique, prend l'IP indiquée **et active un serveur RTSP** sur le port 554.

1. **Formate la carte microSD en FAT32.**
2. À la **racine** de la carte, crée un fichier texte nommé exactement `_ak39_factory.ini`.
3. Mets-y ton Wi-Fi et une **IP fixe** (voir l'exemple ci-dessous : valeurs fictives).
4. Éteins la caméra, **insère la SD**, rallume-la.

Voici le fichier que j'ai réellement utilisé, avec mon Wi-Fi et mon IP remplacés par des placeholders :

```ini
[wifi_station]
ssid=MON_SSID
passphrase=MON_MOT_DE_PASSE_WIFI
ip=CAMERA_IP
netmask=255.255.255.0
gateway=192.168.x.1

[aging_test]
aging_value=0
```

- `[wifi_station]` : le Wi-Fi (**2,4 GHz**) et l'**IP fixe** de la caméra, avec le masque et la passerelle de ton réseau (chez moi, la passerelle est ma Freebox).
- `[aging_test]` / `aging_value=0` : désactive le test de vieillissement usine.

Respecte bien les crochets des sections et les noms des clés : c'est ce format que la caméra lit.

Au démarrage, la caméra **bouge** (elle fait un tour de PTZ) et **émet des bips** : c'est **normal**, c'est le mode usine qui démarre. Laisse-lui une bonne minute.

> 💡 Rien n'est gravé définitivement : **retire la SD, redémarre**, et la caméra revient à son fonctionnement Tuya normal.

## Étape 3 : tester le flux dans VLC

Sur ton PC, dans VLC : **Média → Ouvrir un flux réseau**, puis :

```
rtsp://CAMERA_IP:554/main_ch
```

Si tu vois l'image : gagné, ta caméra parle RTSP, en local, sans compte ni cloud. 🎉

À ce stade, tu peux déjà brancher Frigate. Mais j'ai poussé un cran plus loin, parce que l'image n'était pas parfaite chez moi.

## Étape 4 : le kit SD complet (image, H.264, ONVIF, fluidité)

Le toolkit propose une **structure de fichiers à copier sur la carte** (dossier `custom/configs/` et compagnie). Voici ce que j'ai réglé, et pourquoi :

| Réglage | Valeur | Pourquoi |
|---|---|---|
| `sensor_inv` | `1` | Mon image était à l'envers (caméra montée au plafond / à l'envers) : `1` la remet à l'endroit. |
| `main_enc_out_type` | `0` | **H.264** au lieu de H.265. Frigate, le navigateur et surtout l'accélération matérielle encaissent beaucoup mieux le H.264. |
| ONVIF | port `8080` | Pour piloter le **PTZ** depuis Frigate. |
| Prompts vocaux | coupés | Plus de « Bip, mode usine… » à chaque redémarrage. |
| `_ht_hw_settings.ini` | allégé : **1920x1080**, **keyframe toutes les 1 s** | Image plus fluide sur le Wi-Fi, et Frigate récupère une image clé plus vite. |

Voici l'arborescence réelle de ma carte (kit issu de lsc-tuya-toolkit, copié **à la racine**) :

```
SD:/
├── _ak39_factory.ini              # Wi-Fi + IP fixe + passerelle
├── _ht_ap_mode.conf               # fichier vide : déclenche le démarrage des scripts du kit
├── _ht_av_mode.conf.disabled
├── _ht_get_log.conf.disabled
├── hack.sh
├── hostapd
├── shadow
├── TZ                             # Europe/Paris
├── README.txt
├── logs/
└── custom/
    ├── audio/silent.mp3           # remplace la voix usine (prompts coupés)
    ├── bin/ptzctl                 # commandes PTZ pour l'ONVIF
    ├── configs/
    │   ├── hack.conf              # interrupteurs : ONVIF=1, ONVIF_PTZ=1, MUTE_FACTORY_PROMPT=1, OFFLINE=1…
    │   ├── _ht_hw_settings.ini    # sensor_inv=1, main_enc_out_type=0, 1920x1080, main_goplen=15
    │   ├── _ht_sw_settings.ini
    │   ├── factory_cfg.ini
    │   ├── onvif_simple_server.conf   # port=8080, ptz=1, flux rtsp://…:554/main_ch
    │   ├── ptz.conf
    │   ├── wifi.conf
    │   └── hosts                  # domaines Tuya redirigés vers 127.0.0.1 (OFFLINE=1)
    ├── scripts/                   # entrypoint.sh, onvif.sh, offline.sh, ptz_*.sh/ptz_move…
    └── state/
```

Où se trouve chaque réglage du tableau :
- `sensor_inv = 1` et `main_enc_out_type = 0` : dans `custom/configs/_ht_hw_settings.ini` (le sous-flux aussi, `sub_enc_out_type = 0`).
- 1920x1080 et image clé toutes les 1 s : même fichier, `main_width = 1920`, `main_height = 1080`, `main_fps = 15`, `main_goplen = 15`.
- ONVIF port 8080 : `custom/configs/onvif_simple_server.conf` (`port=8080`), activé par `ONVIF=1` et `ONVIF_PTZ=1` dans `custom/configs/hack.conf`.
- Prompts usine coupés : `MUTE_FACTORY_PROMPT=1` dans `hack.conf`.

Petit historique, pour comprendre : le premier kit complet (18 novembre) sortait encore en H.265 et en 2304x1296. J'ai ensuite passé `main_enc_out_type` à `0` (H.264), puis allégé le flux en 1920x1080 avec une image clé par seconde. Le 2 décembre, j'ai refait le kit avec mon nouveau Wi-Fi et quelques options en plus (vision nocturne automatique, WDR, fuseau Europe/Paris). C'est cette dernière version qui est décrite ici.

> 🔒 La carte contient aussi `shadow` et un telnet de secours sans mot de passe sur le port 24 (`TELNET=1`). Ne publie jamais le contenu de ta carte tel quel, et garde la caméra hors d'Internet (voir l'étape 7).

Insère la SD, **redémarre la caméra**, re-teste dans VLC : image à l'endroit, en H.264, plus fluide.

## Étape 5 : go2rtc et Frigate

Plutôt que de laisser Frigate et d'autres clients taper directement dans la caméra (qui n'aime pas ça, voir les pièges), je passe par **go2rtc** (intégré à Frigate) : il se connecte **une seule fois** à la caméra et redistribue le flux.

Voici ma config (extraite de ma config réelle, nettoyée) :

```yaml
go2rtc:
  streams:
    terrasse:
      - rtsp://CAMERA_IP:554/main_ch
      - "ffmpeg:terrasse#audio=opus"

cameras:
  terrasse:
    enabled: true
    friendly_name: Terrasse
    ffmpeg:
      inputs:
        - path: rtsp://127.0.0.1:8554/terrasse
          input_args: preset-rtsp-restream
          roles:
            - detect
            - record
    objects:
      track:
        - person
        - car
    detect:
      enabled: true
      width: 640
      height: 360
      fps: 5
    record:
      enabled: true
    snapshots:
      enabled: true
      timestamp: true
      bounding_box: false
    live:
      streams:
        Terrasse: terrasse
    onvif:
      host: CAMERA_IP
      port: 8080
      user: ONVIF_USER          # placeholder : ne publie jamais tes vrais identifiants
      password: ONVIF_PASSWORD  # placeholder
    motion:
      mask:
        horodatage:
          friendly_name: Horodatage
          enabled: true
          coordinates: 0,0,0.45,0,0.45,0.08,0,0.08
```

Ce que j'ai choisi, et pourquoi :

- **Une seule entrée caméra**, via go2rtc (`rtsp://127.0.0.1:8554/terrasse`) : la caméra ne voit qu'une connexion.
- **`audio=opus`** : go2rtc transcode le son pour la lecture dans le navigateur / Home Assistant.
- **Détection en 640x360 à 5 images/s** : largement suffisant pour **personne** et **voiture**, et ça ménage le Coral et le CPU. Le flux d'enregistrement reste en pleine définition.
- **Snapshots** avec horodatage et **sans cadre** (`bounding_box: false`) : plus propres pour les notifications.
- **`motion.mask`** : l'horodatage incrusté dans l'image déclenche sinon de faux mouvements. Je masque ce coin.
- **ONVIF `8080`** : active les flèches PTZ dans l'interface de Frigate.

Redémarre Frigate, ouvre la caméra **Terrasse** : image en direct, détection active, PTZ qui répond.

## Étape 6 : Home Assistant

Avec l'intégration **Frigate** de Home Assistant (via HACS), la caméra remonte automatiquement :

- `camera.terrasse` pour l'image ;
- des capteurs **occupation** (personne, voiture) ;
- les **snapshots** et événements utilisables dans des automatisations (notification avec photo, par exemple).

Chez moi, la caméra est en enregistrement continu et la détection de mouvement active ; les capteurs personne et voiture remontent bien dans HA. Si tu avais déjà la caméra via **Tuya**, pense à **retirer** l'ancienne entité pour ne pas avoir de doublon.

## Étape 7 (optionnelle) : couper Internet à la caméra

Une fois que tout marche en local, **la caméra n'a plus besoin d'aller sur Internet**.

Ce qui est déjà en place chez moi : le kit active le mode hors ligne (`OFFLINE=1` dans `custom/configs/hack.conf`). Le fichier `custom/configs/hosts` est alors monté sur `/etc/hosts` de la caméra et **redirige les domaines Tuya** (US, CN, EU) vers `127.0.0.1`. En revanche, je n'ai pas ajouté de blocage côté Freebox : la caméra garde sa passerelle dans `_ak39_factory.ini`.

En complément, et **c'est conseillé mais pas obligatoire**, tu peux :
1. Garder la caméra sur ton **réseau local** (Frigate doit pouvoir la joindre).
2. **Bloquer son accès à Internet dans la Freebox** (contrôle parental / blocage de l'appareil), ou, pour les plus bricoleurs, ne pas lui donner de passerelle.
3. Vérifier que Frigate et VLC fonctionnent toujours.

## Les pièges que j'ai rencontrés

- **Carte SD de plus de 32 Go** : en général, Windows ne propose pas FAT32 au-delà de 32 Go. Prends une petite carte, ou utilise un outil de formatage dédié. La caméra ne lira pas de l'exFAT.
- **Extension `.txt` cachée sous Windows** : tu crées `_ak39_factory.ini`… et Windows en fait `_ak39_factory.ini.txt`. Active **Affichage → Extensions de noms de fichiers** dans l'Explorateur et vérifie.
- **H.265** : si la caméra sort du H.265 (`main_enc_out_type` pas à `0`), VLC peut afficher une image figée ou rien, et Frigate/navigateur galèrent. Force le **H.264**.
- **Une seule connexion RTSP** : la caméra ne digère pas plusieurs clients en même temps. D'où go2rtc : **lui seul** se connecte à la caméra. Ne garde pas VLC ouvert pendant que tu règles Frigate.
- **2,4 GHz uniquement** : le Wi-Fi 5 GHz ne fonctionne pas, même sur le modèle « Dualband » dans ce mode. SSID 2,4 GHz obligatoire.
- **Ça bouge et ça bipe au boot** : normal en mode usine, ne panique pas.
- **Image à l'envers** : `sensor_inv=1`.
- **Ne pas laisser les fichiers d'une autre méthode en permanence** : si tu utilises plutôt la méthode telnet (encadré ci-dessous), ne laisse pas les fichiers de démarrage sur la SD indéfiniment, ils réécrivent la mémoire flash à chaque démarrage et usent la caméra.

## Encadré : l'autre méthode (telnet via shadow)

> Il existe une autre technique, décrite par **guino** (dépôt *LSCOutdoor1080P*) pour certains **autres firmwares** : un fichier vide `_ht_av_tuning.conf` plus un fichier `shadow` posés sur la SD donnent un accès **telnet root**. Le but est alors de patcher la caméra à la main.
>
> **Ce guide ne suit pas cette voie** : j'ai utilisé le **mode usine + toolkit**, qui est réversible et qui m'a suffi. Si ton firmware ne réagit pas au `_ak39_factory.ini`, va lire le dépôt de guino. Dans tous les cas, **ne laisse pas ces fichiers en permanence sur la SD** (usure de la flash à chaque boot) et change le mot de passe root dès que possible.

## Questions fréquentes

**Est-ce réversible ?**
Oui : retire la carte SD, redémarre, et la caméra reprend son fonctionnement Tuya normal.

**Ça marche avec le modèle du lien Amazon ?**
Pas forcément. La page Amazon peut montrer une caméra intérieure rotative ; c'est un modèle proche, mais ce que j'ai installé, c'est la **PTZ Dualband** de chez Action. Vérifie la puce (Anyka AK3918) avant d'acheter.

**Faut-il laisser la SD dans la caméra ?**
Oui. Chez moi, **la carte SD reste dans la caméra en permanence** : c'est elle qui porte le mode usine et tous les réglages du kit (H.264, image à l'endroit, ONVIF/PTZ). Si je la retire, la caméra repart sur son fonctionnement Tuya normal.

**Pourquoi go2rtc et pas directement la caméra dans Frigate ?**
Parce que la caméra n'accepte pas bien plusieurs connexions simultanées. go2rtc se connecte une fois et redistribue (détection, enregistrement, live, Home Assistant).

**Et le son ?**
go2rtc le transcode en Opus pour la lecture dans le navigateur. Le **retour audio** (parler à travers la caméra) n'est pas couvert ici.

**Pourquoi 640x360 pour la détection ?**
Parce que c'est suffisant pour une personne ou une voiture, et ça économise le CPU/Coral. L'enregistrement reste en haute définition.

**Mes identifiants ONVIF ?**
Mets-les uniquement dans ta config privée. Ne les publie jamais.

## Sources

- Toolkit : [tasarren/lsc-tuya-toolkit](https://github.com/tasarren/lsc-tuya-toolkit)
- guino : [LSCOutdoor1080P](https://github.com/guino/LSCOutdoor1080P) (méthode telnet / shadow, autres firmwares)
- HeartyGFX : [LSC-Anyka-RTSP-Hack](https://github.com/HeartyGFX/LSC-Anyka-RTSP-Hack) (« 100% Local RTSP for LSC/Anyka/Tuya cameras »)
- Mon guide Frigate : [Frigate sous Docker dans un LXC Proxmox avec Coral USB](https://xav59213.github.io/forumdomotique/contenus/guides/frigate-docker-lxc-proxmox-coral-usb/article.html)
- Documentation Frigate et go2rtc : <https://docs.frigate.video>
- Lien produit (modèle proche) : <https://amzn.eu/d/09zAj2FX>

## Conclusion

Pour quelques euros ramassés pendant les courses, j'ai une caméra de terrasse qui détecte les personnes et les voitures, qui enregistre en local, qui remonte dans Home Assistant, et qui ne dépend plus d'aucun cloud. La seule vraie contrainte : un peu de patience au début (SD FAT32, 2,4 GHz, H.264) et une bonne config go2rtc.

Si tu as une caméra LSC qui dort sur Tuya, ou si tu bloques sur une étape, viens en parler sur le **Forum Domotique** (<https://xav59213.github.io/forumdomotique/>). Dis-moi ton modèle, ce que ta SD contient, et ce que dit VLC : on trouvera.
