---
title: "Box Domotique - Raspberry Pi5 pour HA et capteurs Zigbee"
description: "Ta liste est super complète, t’as bien bossé Pour le HDMI : pas besoin si tu configures en headless via Ethernet/WiFi, utilise Raspberry Pi Imager pour…"
image: /assets/images/vignettes-themes/zigbee.jpg

date: 2025-11-28
canonical_url: "https://forumdomotique.com/forums/topic/548-box-domotique-raspberry-pi5-pour-ha-et-capteurs-zigbee/"
cover_alt: "Vignette de rubrique Zigbee — XAV59213, Forum Domotique"
---
<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/548-box-domotique-raspberry-pi5-pour-ha-et-capteurs-zigbee/">Lire et commenter sur Forum Domotique</a></p>

# Box Domotique - Raspberry Pi5 pour HA et capteurs Zigbee

- **Catégorie :** [Choisir sa box domotique](https://forumdomotique.com/forums/100-choisir-sa-box-domotique/)
- **Sujet :** https://forumdomotique.com/forums/topic/548-box-domotique-raspberry-pi5-pour-ha-et-capteurs-zigbee/
- **Auteur du premier message du sujet :** un autre membre (XAV59213 a répondu dans ce sujet)
- **Messages de XAV59213 dans ce sujet :** 1
- **Premier message de XAV59213 :** 28 novembre 2025 à 11:03 (Europe/Paris)

---

## Message 1 — 28 novembre 2025 à 11:03 (Europe/Paris)

- **Identifiant :** `1373`
- **Lien :** https://forumdomotique.com/forums/topic/548-box-domotique-raspberry-pi5-pour-ha-et-capteurs-zigbee/#findComment-1373

Salut [@CDRN](https://forumdomotique.com/profile/617-cdrn/) !

Ta liste est super complète, t’as bien bossé.

Pour le HDMI : pas besoin si tu configures en headless via Ethernet/WiFi, utilise Raspberry Pi Imager pour préconfigurer une fois l’image installée sur ta sd ou ton ssd ta pas besoin d’écran juste attendre la fin de l’installation puis tu te connectes direct `http://ton-ip:8123`

Pour l’installation, j’avais fait un post.

<https://forumdomotique.com/forums/topic/402-cr%C3%A9er-sa-box-domotique-parfaite-de-limpression-3d-%C3%A0-la-configuration-home-assistant/?do=embed&comment=892&embedComment=892&embedDo=findComment#comment-892>

SSD : opte pour la solution 3 officielle, plus fiable et compatible. Choisis un 2242 (plus compact, moins de chauffe), marque comme Samsung ou WD.

Boîtier : celui officiel pour la sol.3 va nickel.

SD : oui, indispensable pour l’install initiale (flashe l’OS dessus), pas besoin de lecteur SSD séparé.

Zigbee : prends un Conbee II ou SkyConnect, stables.

Pour ton chauffage IR : regarde Broadlink RM4, intègre facile avec Home Assistant pour émuler la télécommande. Lien exemple : <https://www.broadlink.com/products/rm4>

Bonne install, dis-nous si besoin !

---
