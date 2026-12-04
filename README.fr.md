# Wikibox Person Emulator

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md) · **Français** · [Русский](README.ru.md)

Éditeur visuel **100 % statique** d’infobox de personnes, de biographies et de personnalités publiques, dans le style classique des infobox biographiques des encyclopédies en ligne.
Il fonctionne directement depuis GitHub / GitHub Pages : pas de backend, pas de compilation, pas de serveur.

> **Powered by Patheon Team**

## 🌐 Démo en ligne

**Ouvrir l’éditeur en français :** https://regulusanon.github.io/WikiPerson_emulator/fr/

- Toutes les langues : [Português](https://regulusanon.github.io/WikiPerson_emulator/pt/) · [English](https://regulusanon.github.io/WikiPerson_emulator/en/) · [Español](https://regulusanon.github.io/WikiPerson_emulator/es/) · **[Français](https://regulusanon.github.io/WikiPerson_emulator/fr/)** · [Русский](https://regulusanon.github.io/WikiPerson_emulator/ru/)
- Détection automatique de la langue du navigateur: https://regulusanon.github.io/WikiPerson_emulator/
- Code source: https://github.com/RegulusAnon/WikiPerson_emulator

## Fonctionnalités

- **Aperçu en direct**, dans un article fictif (titre, texte, boîte flottant à droite) ou la boîte seule
- Modes **Ordinateur** et **Mobile** (sur mobile, la boîte occupe toute la largeur, comme sur les versions mobiles)
- **Export PNG** de l’infobox seule, en haute résolution
- **Export en wikicode** pour `{{Infobox person}}` (anglais) ou `{{Info/Biografia}}` (portugais)
- **Enregistrement automatique** dans le `localStorage` + **Enregistrer / Charger JSON**
- Interface en **5 langues** : portugais (`/pt/`), anglais (`/en/`), espagnol (`/es/`), français (`/fr/`) et russe (`/ru/`), avec détection automatique de la langue du navigateur
- Entièrement adaptatif (responsive)

## Champs modifiables

| Groupe | Champs |
|---|---|
| Nom et photo | Nom affiché, préfixe/suffixe honorifique, photo (import ou URL), largeur, texte alternatif, légende |
| Noms | Nom complet, nom de naissance, autres noms / anciens noms / nom de scène, surnoms |
| Naissance | Jour / mois / année (dates partielles acceptées) ou texte libre, lieu |
| Décès | Afficher/masquer, date ou texte libre, lieu, cause, sépulture |
| Nationalité | Nationalité, citoyenneté |
| Carrière | Activités (plusieurs), période d’activité, employeur, connu(e) pour, œuvres notables, parti politique, taille |
| Formation | Établissement + diplôme + année (plusieurs lignes), alma mater |
| Famille | Conjoints (début, fin, motif : divorce / veuvage / séparation / annulation), partenaires, enfants, parents, parentèle (avec le lien) |
| Distinctions | Prix + année (plusieurs lignes) |
| Signature | Import ou URL, largeur, texte alternatif |
| Site web et liens | Site officiel, réseaux sociaux et liens externes (libellé + URL) |
| Champs personnalisés | Lignes libres (libellé/valeur) et **en-têtes de section** — p. ex. « Carrière scientifique », « Service militaire », équipes, affiliations |
| Apparence | Largeur de la boîte, couleur de la barre du nom, couleur des en-têtes, style des listes (un par ligne ou en ligne avec ·), âge automatique |

Chaque liste permet d’**ajouter, supprimer et réordonner** des lignes.

**Balisage accepté dans les champs :** `[[lien]]`, `[[page|texte]]`, `'''gras'''`, `''italique''`, `[https://url texte]` et retours à la ligne.

**Âge automatique :** « (64 ans) » pour une personne vivante et « (à 59 ans) » à la date du décès ; avec des dates partielles, une fourchette s’affiche (p. ex. « 75–76 »). Chaque langue a son propre format de date et ses règles de pluriel.

## Utilisation

1. Ouvrez la page (`/pt/`, `/en/`, `/es/`, `/fr/` ou `/ru/`).
2. Cliquez sur **Exemple** pour un modèle rempli, ou sur **Nouvelle** pour partir de zéro.
3. Modifiez les champs à gauche : la boîte à droite se met à jour instantanément.
4. **Exporter PNG** télécharge l’image de la boîte ; **Wikicode** ouvre le code prêt à copier ou télécharger.
5. **Enregistrer JSON** sauvegarde votre travail dans un fichier ; **Charger JSON** le restaure. Les fichiers fonctionnent dans toutes les langues.

> Astuce : pour l’export PNG, **importez** les images plutôt que d’utiliser des URL. Les images d’autres sites sans CORS bloquent l’export. Les images volumineuses sont redimensionnées automatiquement.

## Publier sur GitHub Pages

1. Créez un dépôt et poussez tout le contenu de ce dossier (y compris `.nojekyll`).
2. Dans **Settings → Pages**, choisissez *Deploy from a branch*, branche `main`, dossier `/ (root)`.
3. Ouvrez `https://VOTRE-UTILISATEUR.github.io/NOM-DU-DEPOT/` — p. ex. : https://regulusanon.github.io/WikiPerson_emulator/.

En local, il suffit d’ouvrir `fr/index.html` dans un navigateur ou de servir le dossier :
```bash
python3 -m http.server 8000   # http://localhost:8000
```

## À propos du wikicode

- **`Infobox person` (anglais) :** utilise `{{birth date and age}}`, `{{death date and age}}`, `{{birth year and age}}`, `{{marriage}}`, `{{plainlist}}`/`{{hlist}}` et `{{URL}}`. Le nom complet, les surnoms et les champs personnalisés vont dans `| module = {{Infobox | child = yes …}}`.
- **`Info/Biografia` (portugais) :** correspondance des paramètres *approximative* (`nome`, `nascimento_data` avec `{{dni}}`, `morte_data` avec `{{morte}}`, `ocupação`, `cônjuge`, `prêmios`…). Vérifiez les noms de paramètres sur le wiki de destination ; les champs personnalisés sont placés dans un commentaire HTML à la fin.
- L’interface française peut exporter l’un ou l’autre de ces deux modèles. Les modèles des wikis dans d’autres langues ne sont pas générés.
- Les images importées localement reçoivent un nom de fichier provisoire avec un commentaire : téléversez le fichier sur le wiki et remplacez le nom.

## Structure

```
.
├── index.html              # détecte la langue du navigateur → /pt/ /en/ /es/ /fr/ /ru/
├── pt/ en/ es/ fr/ ru/     # un index.html par langue d’interface
├── assets/
│   ├── css/app.css         # interface de l’éditeur
│   ├── css/infobox.css     # apparence de l’infobox et de l’article
│   ├── js/i18n.js          # textes, libellés, formats de date, exemples (5 langues)
│   ├── js/render.js        # générateurs HTML de l’infobox et du wikicode
│   ├── js/app.js           # éditeur, stockage, import/export
│   └── vendor/html2canvas.min.js   # export PNG (MIT, inclus localement)
├── README.md  README.pt-BR.md  README.es.md  README.fr.md  README.ru.md
├── .nojekyll
└── LICENSE
```

**Ajouter une langue :** copiez `en/index.html` dans un nouveau dossier, changez `lang` / `data-ui`, ajoutez un bloc dans `assets/js/i18n.js` (ainsi qu’une entrée dans `EX` pour l’exemple) et un lien dans le sélecteur de langue.

## Crédits

- Inspiré de l’esprit de [Wikibox Military Editor](https://github.com/RegulusAnon/wikiboxmileditor).
- Export PNG : [html2canvas](https://html2canvas.hertzen.com), de Niklas von Hertzen (MIT), inclus dans `assets/vendor/`.
- La personne d’exemple (« Helena Vasconcelos ») et toutes les données d’exemple sont fictives.
- Licence : MIT (voir `LICENSE`).

## Avertissement

Ceci est un émulateur visuel indépendant. Il n’est ni affilié, ni approuvé, ni lié à une encyclopédie en ligne ou à la fondation qui l’exploite, et n’utilise aucun de leurs logos ni marques.

---

**Powered by Patheon Team**
