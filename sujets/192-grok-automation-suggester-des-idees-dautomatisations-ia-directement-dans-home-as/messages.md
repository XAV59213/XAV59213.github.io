---
title: "🧠 Grok Automation Suggester – Des idées d’automatisations IA directement dans Home Assistant !"
description: "Grok Automation Suggester est une intégration personnalisée pour Home Assistant qui utilise l'intelligence artificielle Grok de xAI pour vous suggérer des…"
image: /sujets/192-grok-automation-suggester-des-idees-dautomatisations-ia-directement-dans-home-as/images/Capturedcrandu2025-06-0711-23-20.png
date: 2025-06-07
canonical_url: "https://forumdomotique.com/forums/topic/192-%F0%9F%A7%A0-grok-automation-suggester-des-id%C3%A9es-dautomatisations-ia-directement-dans-home-assistant/"
last_modified_at: 2026-12-09
github_repo: grok_automation_suggester
depot: grok_automation_suggester
seo:
  title: "Grok Automation Suggester – automatisations IA | XAV59213"
pdf: /sujets/192-grok-automation-suggester-des-idees-dautomatisations-ia-directement-dans-home-as/integration-grok_automation_suggester.pdf
faq:
  - q: "Faut-il une clé API ?"
    a: "Oui, une clé API Grok, à obtenir sur console.x.ai. Le README indique qu’elle peut être gratuite ou premium. On la saisit à l’ajout de l’intégration, avec le modèle et le nombre maximal de tokens."
  - q: "Comment installer Grok Automation Suggester ?"
    a: "Avec HACS, en ajoutant `https://github.com/XAV59213/grok_automation_suggester` comme dépôt personnalisé, puis en installant l’intégration et en redémarrant Home Assistant. L’installation manuelle copie le dossier `custom_components/grok_automation_suggester/`."
  - q: "Comment lancer la génération de suggestions ?"
    a: "Avec le service `grok_automation_suggester.generate_suggestions`. Le paramètre `all_entities` analyse toutes les entités ou seulement les nouvelles, et `custom_prompt` oriente les suggestions."
  - q: "Quels capteurs l’intégration fournit-elle ?"
    a: "`sensor.grok_automation_suggestions`, qui contient les suggestions, et `sensor.grok_automation_status`, qui indique l’état de la connexion à l’API Grok. Les suggestions apparaissent aussi en notifications persistantes dans Home Assistant."
  - q: "Peut-on guider les suggestions ?"
    a: "Oui, avec un prompt personnalisé. Le README donne l’exemple « Crée des automatisations pour économiser l’énergie »."
cas_usage:
  - titre: "Recevoir une idée quand une nouvelle entité apparaît"
    texte: "Le dépôt fournit une automatisation d’exemple, `grok_new_entity_automation.yaml`, qui déclenche une suggestion quand une nouvelle entité est détectée."
  - titre: "Orienter les idées vers un objectif"
    texte: "Avec `custom_prompt`, on demande par exemple des automatisations pour économiser l’énergie."
  - titre: "Obtenir une automatisation prête à relire"
    texte: "Le README montre une suggestion type : allumer la lampe du salon sur détection de mouvement, seulement le soir. Elle est à relire avant de l’utiliser."
---
{% raw %}
<p class="forum-cta"><a href="https://forumdomotique.com/forums/topic/192-%F0%9F%A7%A0-grok-automation-suggester-des-id%C3%A9es-dautomatisations-ia-directement-dans-home-assistant/">Lire et commenter sur Forum Domotique</a> · <a href="https://github.com/XAV59213/grok_automation_suggester">Dépôt HACS : Grok Automation Suggester</a></p>


<section class="carousel photo-carousel" data-carousel data-lightbox aria-roledescription="carrousel" aria-label="Photos de l’article (3)" tabindex="0">
<div class="carousel-track" data-track>
<figure class="photo-slide" data-slide>
  <a href="images/Capturedcrandu2025-06-0711-23-20.png" data-full="images/Capturedcrandu2025-06-0711-23-20.png" data-alt="Photo 1 — 🧠 Grok Automation Suggester – Des idées d’automatisations IA directement dans Home Assistant !" aria-label="Agrandir la photo 1 : Photo 1 — 🧠 Grok Automation Suggester – Des idées d’automatisations IA directement dans Home Assistant !">
    <img src="images/Capturedcrandu2025-06-0711-23-20.png" alt="Photo 1 — 🧠 Grok Automation Suggester – Des idées d’automatisations IA directement dans Home Assistant !" loading="eager">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/Capturedcrandu2025-06-0711-25-35.png" data-full="images/Capturedcrandu2025-06-0711-25-35.png" data-alt="Photo 2 — 🧠 Grok Automation Suggester – Des idées d’automatisations IA directement dans Home Assistant !" aria-label="Agrandir la photo 2 : Photo 2 — 🧠 Grok Automation Suggester – Des idées d’automatisations IA directement dans Home Assistant !">
    <img src="images/Capturedcrandu2025-06-0711-25-35.png" alt="Photo 2 — 🧠 Grok Automation Suggester – Des idées d’automatisations IA directement dans Home Assistant !" loading="lazy">
  </a>
</figure>
<figure class="photo-slide" data-slide>
  <a href="images/Capturedcrandu2025-06-0711-25-57.png" data-full="images/Capturedcrandu2025-06-0711-25-57.png" data-alt="Photo 3 — 🧠 Grok Automation Suggester – Des idées d’automatisations IA directement dans Home Assistant !" aria-label="Agrandir la photo 3 : Photo 3 — 🧠 Grok Automation Suggester – Des idées d’automatisations IA directement dans Home Assistant !">
    <img src="images/Capturedcrandu2025-06-0711-25-57.png" alt="Photo 3 — 🧠 Grok Automation Suggester – Des idées d’automatisations IA directement dans Home Assistant !" loading="lazy">
  </a>
</figure>
</div>
<button type="button" class="carousel-nav" data-prev aria-label="Photo précédente">‹</button>
<button type="button" class="carousel-nav" data-next aria-label="Photo suivante">›</button>
<div class="carousel-dots" data-dots></div>
<div class="carousel-live" data-live aria-live="polite"></div>
<p class="carousel-hint">Faites défiler les photos, ou ouvrez-les pour les agrandir (si JavaScript est activé).</p>
</section>

# 🧠 Grok Automation Suggester – Des idées d’automatisations IA directement dans Home Assistant !

### 🔥 Une intégration fun, utile et inspirée par JARVIS & Le Guide du voyageur galactique !

---

### 🚀 C'est quoi Grok Automation Suggester ?

Grok Automation Suggester est une intégration personnalisée pour Home Assistant qui utilise **l'intelligence artificielle Grok de xAI** pour vous **suggérer des automatisations**, directement dans votre interface Home Assistant.

Vous connectez votre clé API, et l’intégration vous propose des idées adaptées à vos entités (lumières, capteurs, interrupteurs…), avec une **touche d’humour intergalactique** ✨

> Exemple de prompt IA :  
> *"Yo, j’ai repéré ton capteur de mouvement dans le salon, et je pense que ta lampe pourrait s’allumer toute seule. Voici une idée sympa en YAML..."*

---

### 📷 Aperçu en images

**Suggestions IA dans Home Assistant :**

![Capture d’écran du 2025-06-07 11-23-20.png](images/Capturedcrandu2025-06-0711-23-20.png)
<!-- source : https://cdn.forumdomotique.com/monthly_2025_06/Capturedcrandu2025-06-0711-23-20.png.9f6719a6dc0a183befa3e64e96a8acbe.png -->

**Capteur avec YAML généré :**

![Capture d’écran du 2025-06-07 11-25-35.png](images/Capturedcrandu2025-06-0711-25-35.png)
<!-- source : https://cdn.forumdomotique.com/monthly_2025_06/Capturedcrandu2025-06-0711-25-35.png.19b9ac6c95644c14cc901f555d83206c.png -->

**Service pour générer les idées d’automatisations :**  
![Capture d’écran du 2025-06-07 11-25-57.png](images/Capturedcrandu2025-06-0711-25-57.png)
<!-- source : https://cdn.forumdomotique.com/monthly_2025_06/Capturedcrandu2025-06-0711-25-57.png.31bc336bf3a969f41e7684105b226a58.png -->

---

### 💡 Fonctionnalités principales

- Génère des **automatisations intelligentes** grâce à l’IA Grok.
- Style unique & humoristique ✨
- Suggestions dans des **notifications persistantes** ou via **capteurs**.
- Compatible UI Home Assistant.
- Facile à utiliser, sans YAML compliqué.

---

### 🛠️ Installation

#### 📦 Via HACS (conseillé) :

1. Allez dans HACS > Intégrations > 3 points en haut > Dépôts personnalisés
2. Ajoutez ce dépôt :  
   👉 `https://github.com/XAV59213/grok_automation_suggester`
3. Recherchez **Grok Automation Suggester** et installez.
4. Redémarrez Home Assistant.

#### 📁 Installation manuelle :

1. Téléchargez le code ici :  
   👉 [GitHub – grok_automation_suggester](https://github.com/XAV59213/grok_automation_suggester)
2. Copiez le dossier `custom_components/grok_automation_suggester/` dans le dossier `config/custom_components/` de Home Assistant.
3. Redémarrez Home Assistant.

---

### ⚙️ Configuration

1. Allez dans **Paramètres > Appareils & Services > Ajouter une intégration**
2. Choisissez **Grok Automation Suggester**
3. Entrez votre clé API Grok : [console.x.ai](https://console.x.ai)
4. En option : personnalisez le modèle, le style de réponse, le nombre de tokens, etc.

---

### 🎯 Utilisation

#### ✅ Générer manuellement :

Allez dans **Développeur > Services**, appelez :  
`grok_automation_suggester.generate_suggestions`

Paramètres :

- `all_entities`: `true` ou `false`
- `custom_prompt`: *"Crée des automatisations pour la sécurité..."*

#### 🧠 Automatisation incluse :

Une automatisation (`grok_new_entity_automation.yaml`) déclenche automatiquement des suggestions à chaque fois qu’une **nouvelle entité est détectée**.

```yaml
- id: grok_new_entity_automation
  alias: Détection de nouvelle entité pour Grok Suggestions
  description: Déclenche la génération de suggestions lorsqu’une nouvelle entité est ajoutée au registre.
  trigger:
    - platform: event
      event_type: entity_registry_updated
  condition:
    - condition: template
      value_template: "{{ trigger.event is defined and trigger.event.data.action == 'create' and trigger.event.data.entity_id is defined }}"
  action:
    - service: system_log.write
      data:
        message: >
          Nouvelle entité détectée: {% if trigger.event is defined and trigger.event.data.entity_id is defined %}{{ trigger.event.data.entity_id }}{% else %}inconnue{% endif %}. Lancement des suggestions Grok.
        level: info
    - service: grok_automation_suggester.generate_suggestions
      data:
        all_entities: false
    - delay: 5
    - choose:
        - conditions:
            - condition: template
              value_template: "{{ states('sensor.grok_automation_suggestions') != 'No suggestions' }}"
          sequence:
            - service: notify.persistent_notification
              data:
                title: "Nouvelles suggestions d’automatisation Grok"
                message: >
                  Des suggestions ont été générées. État du capteur: {{ states('sensor.grok_automation_suggestions') }}.
                  Consultez sensor.grok_automation_suggestions ou grok_suggestions.yaml pour les détails.
```

---

### 🔐 Clé API requise

Vous aurez besoin d’une clé gratuite (ou payante) depuis le site officiel Grok de xAI :  
👉 [console.x.ai](https://console.x.ai)

---

### 🤝 Contribuer ou poser vos questions

📁 Dépôt GitHub :  
👉 <https://github.com/XAV59213/grok_automation_suggester>

🛠️ Suggestions / Bugs : utilisez les **Issues** sur GitHub ou laissez un message ici !

---

---

### 🛸 Alors, prêt à automatiser avec style et intelligence ?

> **Essayez Grok, et laissez votre maison devenir plus maligne que vous !** 😄

---
{% endraw %}
