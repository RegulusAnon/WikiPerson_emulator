# Wikibox Person Emulator

**English** · [Português](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Русский](README.ru.md)

A **100% static** visual editor for biography infoboxes — people, individuals, public figures — in the classic style of the person infoboxes found in online encyclopedias.
It runs straight from GitHub / GitHub Pages: no backend, no build step, no server.

> **Powered by Patheon Team**

## 🌐 Live demo

**Open the editor in English:** https://regulusanon.github.io/WikiPerson_emulator/en/

- All languages: [Português](https://regulusanon.github.io/WikiPerson_emulator/pt/) · **[English](https://regulusanon.github.io/WikiPerson_emulator/en/)** · [Español](https://regulusanon.github.io/WikiPerson_emulator/es/) · [Français](https://regulusanon.github.io/WikiPerson_emulator/fr/) · [Русский](https://regulusanon.github.io/WikiPerson_emulator/ru/)
- Auto-detect browser language: https://regulusanon.github.io/WikiPerson_emulator/
- Source code: https://github.com/RegulusAnon/WikiPerson_emulator

## Features

- **Live preview**, either inside a mock article (title, placeholder text, box floating on the right) or as the box alone
- **Desktop** and **Mobile** modes (on mobile the box takes the full width, as on mobile skins)
- **PNG export** of the infobox only, in high resolution
- **Wikitext export** for `{{Infobox person}}` (English) or `{{Info/Biografia}}` (Portuguese)
- **Autosave** in `localStorage` + **Save / Load JSON**
- Interface in **5 languages**: Portuguese (`/pt/`), English (`/en/`), Spanish (`/es/`), French (`/fr/`) and Russian (`/ru/`), with automatic browser-language detection
- Fully responsive

## Editable fields

| Group | Fields |
|---|---|
| Name & photo | Display name, honorific prefix/suffix, photo (upload or URL), width, alt text, caption |
| Names | Full name, birth name, other / former / stage names, nicknames |
| Birth | Day / month / year (partial dates allowed) or free text, place |
| Death | Show/hide, date or free text, place, cause, resting place |
| Nationality | Nationality, citizenship |
| Career | Occupations (multiple), years active, employer, known for, notable works, political party, height |
| Education | Institution + degree + year (multiple rows), alma mater |
| Family | Spouses (from, to, end reason: divorce / widowed / separated / annulled), partners, children, parents, relatives (with relation) |
| Awards | Award + year (multiple rows) |
| Signature | Upload or URL, width, alt text |
| Website & links | Official website, social media and external links (label + URL) |
| Custom fields | Free rows (label/value) and **section headers** — e.g. "Scientific career", "Military service", teams, affiliations |
| Appearance | Box width, name-bar colour, section-header colour, list style (one per line or inline with ·), automatic age |

Every list supports **add, remove and reorder**.

**Markup accepted in fields:** `[[link]]`, `[[page|text]]`, `'''bold'''`, `''italic''`, `[https://url text]` and line breaks.

**Automatic age:** "(age 64)" for living people and "(aged 59)" at the date of death; partial dates produce a range (e.g. "75–76"). Each language uses its own date format and plural rules.

## How to use

1. Open the page (`/pt/`, `/en/`, `/es/`, `/fr/` or `/ru/`).
2. Click **Example** for a filled-in sample, or **New** to start from scratch.
3. Edit the fields on the left — the box on the right updates instantly.
4. **Export PNG** downloads the box as an image; **Wikitext** opens the code, ready to copy or download.
5. **Save JSON** keeps your work in a file; **Load JSON** restores it. Saved files work in every language.

> Tip: for PNG export, **upload** images rather than using URLs. Images from other sites without CORS block canvas export. Large uploads are resized automatically.

## Deploy on GitHub Pages

1. Create a repository and push the whole content of this folder (including `.nojekyll`).
2. Go to **Settings → Pages**, choose *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. Open `https://YOUR-USER.github.io/REPO-NAME/` — e.g. https://regulusanon.github.io/WikiPerson_emulator/.

To run locally, just open `en/index.html` in a browser, or serve the folder:
```bash
python3 -m http.server 8000   # http://localhost:8000
```

## About the wikitext

- **`Infobox person` (English):** uses `{{birth date and age}}`, `{{death date and age}}`, `{{birth year and age}}`, `{{marriage}}`, `{{plainlist}}`/`{{hlist}}` and `{{URL}}`. Full name, nicknames and custom fields go into `| module = {{Infobox | child = yes …}}`.
- **`Info/Biografia` (Portuguese):** *best-effort* parameter mapping (`nome`, `nascimento_data` with `{{dni}}`, `morte_data` with `{{morte}}`, `ocupação`, `cônjuge`, `prêmios`…). Check the parameter names on the target wiki; custom fields are output in an HTML comment at the end.
- The Spanish, French and Russian interfaces can export either of these two templates. Templates for other language wikis are not generated.
- Locally uploaded images get a placeholder file name with a comment — upload the file to the wiki and replace the name.

## Structure

```
.
├── index.html              # detects the browser language → /pt/ /en/ /es/ /fr/ /ru/
├── pt/ en/ es/ fr/ ru/     # one index.html per interface language
├── assets/
│   ├── css/app.css         # editor UI
│   ├── css/infobox.css     # infobox + article look
│   ├── js/i18n.js          # UI strings, infobox labels, date formats, examples (5 languages)
│   ├── js/render.js        # infobox HTML + wikitext generators (pure functions)
│   ├── js/app.js           # editor, storage, import/export
│   └── vendor/html2canvas.min.js   # PNG export (MIT, bundled locally)
├── README.md  README.pt-BR.md  README.es.md  README.fr.md  README.ru.md
├── .nojekyll
└── LICENSE
```

**Adding a language:** copy `en/index.html` into a new folder, change `lang` / `data-ui`, add a block to `assets/js/i18n.js` (plus an entry in `EX` for the example) and a link in the language switcher.

## Credits

- Inspired by the spirit of [Wikibox Military Editor](https://github.com/RegulusAnon/wikiboxmileditor).
- PNG export: [html2canvas](https://html2canvas.hertzen.com) by Niklas von Hertzen (MIT), bundled in `assets/vendor/`.
- The example person ("Helena Vasconcelos") and all example data are fictional.
- License: MIT (see `LICENSE`).

## Disclaimer

This is an independent visual emulator. It is not affiliated with, endorsed by, or connected to any online encyclopedia or its operating foundation, and it uses none of their logos or trademarks.

---

**Powered by Patheon Team**
