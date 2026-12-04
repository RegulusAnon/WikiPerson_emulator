# Wikibox Person Emulator

Editor visual **100% estático** de *infoboxes* de pessoas, biografias e figuras públicas — no estilo clássico das caixas de informação biográficas de enciclopédias online.
Funciona direto do GitHub / GitHub Pages: sem backend, sem build, sem servidor.

> **Powered by Patheon Team**

🇧🇷 [Português](#português) · 🇺🇸 [English](#english)

---

## Português

### Recursos

- **Pré-visualização em tempo real**, com contexto de artigo (título, texto de exemplo, caixa flutuando à direita) ou só a caixa
- Modos **Desktop** e **Celular** (no celular a caixa ocupa a largura toda, como nas versões móveis)
- **Exportação em PNG** (só a infobox, em alta resolução, fundo preservado)
- **Exportação em wikitexto** para `{{Infobox person}}` (inglês) ou `{{Info/Biografia}}` (português)
- **Salvamento automático** no `localStorage` + **Salvar / Carregar JSON**
- Interface em **Português** e **Inglês** (`/pt/` e `/en/`), com detecção automática do idioma do navegador
- Totalmente responsivo

### Campos editáveis

| Grupo | Campos |
|---|---|
| Nome e foto | Nome exibido, prefixo/sufixo honorífico, foto (upload ou URL), largura, texto alternativo, legenda |
| Nomes | Nome completo, nome de nascimento, outros nomes / anteriores / artísticos, apelidos |
| Nascimento | Dia / mês / ano (aceita datas parciais) ou texto livre, local |
| Falecimento | Ativar/ocultar, data ou texto livre, local, causa, sepultamento |
| Nacionalidade | Nacionalidade, cidadania |
| Carreira | Ocupações (várias), anos de atividade, empregador, conhecido por, obras notáveis, partido, altura |
| Formação | Instituição + título + ano (várias linhas), alma mater |
| Família | Cônjuges (início, fim, motivo: divórcio/viuvez/separação/anulação), companheiros(as), filhos, pais, parentes (com parentesco) |
| Prêmios | Prêmio + ano (várias linhas) |
| Assinatura | Upload ou URL, largura, texto alternativo |
| Site e links | Site oficial, redes sociais e links externos (rótulo + URL) |
| Campos personalizados | Linhas livres (rótulo/valor) e **cabeçalhos de seção** — ex.: "Carreira científica", "Carreira militar", equipes, filiações |
| Aparência | Largura da caixa, cor da barra do nome, cor dos cabeçalhos, estilo das listas (um por linha ou em linha com ·), cálculo automático da idade |

Todas as listas permitem **adicionar, remover e reordenar** linhas.

**Marcação aceita nos campos:** `[[link]]`, `[[página|texto]]`, `'''negrito'''`, `''itálico''`, `[https://url texto]` e quebras de linha.

**Idade automática:** "(64 anos)" para pessoas vivas e "(59 anos)" na data de morte; com datas parciais mostra intervalo (ex.: "75–76").

### Como usar

1. Abra a página (`/pt/` ou `/en/`).
2. Clique em **Exemplo** para ver um modelo preenchido ou em **Nova** para começar do zero.
3. Edite os campos à esquerda — a caixa à direita atualiza na hora.
4. **Exportar PNG** baixa a imagem da caixa; **Wikitexto** abre o código pronto para copiar ou baixar.
5. **Salvar JSON** guarda o trabalho em arquivo; **Carregar JSON** restaura.

> Dica: para exportar PNG, prefira **enviar** as imagens (upload) em vez de usar URL. Imagens de outros sites sem CORS bloqueiam a exportação do canvas. Uploads grandes são redimensionados automaticamente.

### Publicar no GitHub Pages

1. Crie um repositório e envie todo o conteúdo desta pasta (incluindo `.nojekyll`).
2. Em **Settings → Pages**, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
3. Acesse `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

Para rodar localmente basta abrir `pt/index.html` no navegador, ou servir a pasta:
```bash
python3 -m http.server 8000   # http://localhost:8000
```

### Sobre o wikitexto

- **Inglês (`Infobox person`)**: usa `{{birth date and age}}`, `{{death date and age}}`, `{{birth year and age}}`, `{{marriage}}`, `{{plainlist}}`/`{{hlist}}` e `{{URL}}`. Nome completo, apelidos e campos personalizados vão para `| module = {{Infobox | child = yes …}}`.
- **Português (`Info/Biografia`)**: mapeamento de parâmetros *de melhor esforço* (`nome`, `nascimento_data` com `{{dni}}`, `morte_data` com `{{morte}}`, `ocupação`, `cônjuge`, `prêmios`…). Confira os nomes de parâmetros da predefinição na wiki de destino; campos personalizados saem em um comentário HTML no final.
- Imagens enviadas localmente geram um nome de arquivo provisório com um comentário — envie o arquivo para a wiki e substitua o nome.

---

## English

**Wikibox Person Emulator** is a fully static editor for biography infoboxes (person, individual, public figure). No backend, no build step — runs straight from GitHub Pages.

**Features:** live preview (article context or box only, desktop/mobile), PNG export of the infobox only, wikitext export (`{{Infobox person}}` or `{{Info/Biografia}}`), autosave to `localStorage`, JSON save/load, Portuguese and English UI, responsive layout.

**Fields:** photo + caption, display/full/birth/other names and nicknames, birth & death (full or partial dates, or free text; death can be hidden), nationality, citizenship, occupations, years active, employer, known for, notable works, party, height, education (institution, degree, year), alma mater, spouses (with divorce/widowed/separated/annulled), partners, children, parents, relatives, awards, signature, websites & social links, and free custom rows/section headers. Every list supports add / remove / reorder. Wiki-style markup (`[[link]]`, `'''bold'''`, `''italic''`, `[url text]`) works in every field.

**Deploy:** push this folder to a repository, enable **Settings → Pages → Deploy from a branch → main / root**. Locally, just open `en/index.html` or run `python3 -m http.server`.

---

## Estrutura / Structure

```
.
├── index.html              # detects language → /pt/ or /en/
├── pt/index.html           # Portuguese UI
├── en/index.html           # English UI
├── assets/
│   ├── css/app.css         # editor UI
│   ├── css/infobox.css     # infobox + article look
│   ├── js/i18n.js          # UI strings, infobox labels, date formats, examples
│   ├── js/render.js        # infobox HTML + wikitext generators (pure functions)
│   ├── js/app.js           # editor, storage, import/export
│   └── vendor/html2canvas.min.js   # PNG export (MIT, bundled locally)
├── .nojekyll
├── LICENSE
└── README.md
```

To add a language: copy `en/index.html` to a new folder, change `lang`/`data-ui`, and add a matching block in `assets/js/i18n.js`.

## Créditos / Credits

- Inspired by the spirit of [Wikibox Military Editor](https://github.com/RegulusAnon/wikiboxmileditor).
- PNG export: [html2canvas](https://html2canvas.hertzen.com) by Niklas von Hertzen (MIT), bundled in `assets/vendor/`.
- The example person ("Helena Vasconcelos") and all example data are fictional.

## Aviso / Disclaimer

Este é um emulador visual independente. Não é afiliado, endossado ou conectado a nenhuma enciclopédia online nem à fundação que as mantém, e não usa logotipos ou marcas delas.
This is an independent visual emulator, not affiliated with or endorsed by any online encyclopedia or its operating foundation, and it uses none of their logos or trademarks.

---

**Powered by Patheon Team**
