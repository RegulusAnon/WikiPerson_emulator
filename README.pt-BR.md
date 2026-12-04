# Wikibox Person Emulator

[English](README.md) · **Português** · [Español](README.es.md) · [Français](README.fr.md) · [Русский](README.ru.md)

Editor visual **100% estático** de *infoboxes* de pessoas, indivíduos, biografias e figuras públicas — no estilo clássico das caixas de informação biográficas de enciclopédias online.
Funciona direto do GitHub / GitHub Pages: sem backend, sem build, sem servidor.

> **Powered by Patheon Team**

## 🌐 Demonstração online

**Abra o editor em português:** https://regulusanon.github.io/WikiPerson_emulator/pt/

- Todos os idiomas: **[Português](https://regulusanon.github.io/WikiPerson_emulator/pt/)** · [English](https://regulusanon.github.io/WikiPerson_emulator/en/) · [Español](https://regulusanon.github.io/WikiPerson_emulator/es/) · [Français](https://regulusanon.github.io/WikiPerson_emulator/fr/) · [Русский](https://regulusanon.github.io/WikiPerson_emulator/ru/)
- Detectar o idioma do navegador automaticamente: https://regulusanon.github.io/WikiPerson_emulator/
- Código-fonte: https://github.com/RegulusAnon/WikiPerson_emulator

## Recursos

- **Pré-visualização em tempo real**, dentro de um artigo de exemplo (título, texto, caixa flutuando à direita) ou só a caixa
- Modos **Desktop** e **Celular** (no celular a caixa ocupa a largura toda, como nas versões móveis)
- **Exportação em PNG** só da infobox, em alta resolução
- **Exportação em wikitexto** para `{{Infobox person}}` (inglês) ou `{{Info/Biografia}}` (português)
- **Salvamento automático** no `localStorage` + **Salvar / Carregar JSON**
- Interface em **5 idiomas**: português (`/pt/`), inglês (`/en/`), espanhol (`/es/`), francês (`/fr/`) e russo (`/ru/`), com detecção automática do idioma do navegador
- Totalmente responsivo

## Campos editáveis

| Grupo | Campos |
|---|---|
| Nome e foto | Nome exibido, prefixo/sufixo honorífico, foto (upload ou URL), largura, texto alternativo, legenda |
| Nomes | Nome completo, nome de nascimento, outros nomes / anteriores / artísticos, apelidos |
| Nascimento | Dia / mês / ano (aceita datas parciais) ou texto livre, local |
| Falecimento | Exibir/ocultar, data ou texto livre, local, causa, sepultamento |
| Nacionalidade | Nacionalidade, cidadania |
| Carreira | Ocupações (várias), anos de atividade, empregador, conhecido por, obras notáveis, partido político, altura |
| Formação | Instituição + título + ano (várias linhas), alma mater |
| Família | Cônjuges (início, fim, motivo: divórcio / viuvez / separação / anulação), companheiros(as), filhos, pais, parentes (com parentesco) |
| Prêmios | Prêmio + ano (várias linhas) |
| Assinatura | Upload ou URL, largura, texto alternativo |
| Site e links | Site oficial, redes sociais e links externos (rótulo + URL) |
| Campos personalizados | Linhas livres (rótulo/valor) e **cabeçalhos de seção** — ex.: "Carreira científica", "Serviço militar", equipes, filiações |
| Aparência | Largura da caixa, cor da barra do nome, cor dos cabeçalhos, estilo das listas (um por linha ou em linha com ·), idade automática |

Todas as listas permitem **adicionar, remover e reordenar** linhas.

**Marcação aceita nos campos:** `[[link]]`, `[[página|texto]]`, `'''negrito'''`, `''itálico''`, `[https://url texto]` e quebras de linha.

**Idade automática:** "(64 anos)" para pessoas vivas e a idade na data da morte; com datas parciais mostra um intervalo (ex.: "75–76"). Cada idioma usa seu próprio formato de data e regras de plural.

## Como usar

1. Abra a página (`/pt/`, `/en/`, `/es/`, `/fr/` ou `/ru/`).
2. Clique em **Exemplo** para ver um modelo preenchido ou em **Nova** para começar do zero.
3. Edite os campos à esquerda — a caixa à direita atualiza na hora.
4. **Exportar PNG** baixa a imagem da caixa; **Wikitexto** abre o código pronto para copiar ou baixar.
5. **Salvar JSON** guarda o trabalho em arquivo; **Carregar JSON** restaura. Os arquivos funcionam em qualquer idioma.

> Dica: para exportar PNG, prefira **enviar** as imagens em vez de usar URL. Imagens de outros sites sem CORS bloqueiam a exportação. Uploads grandes são redimensionados automaticamente.

## Publicar no GitHub Pages

1. Crie um repositório e envie todo o conteúdo desta pasta (incluindo `.nojekyll`).
2. Em **Settings → Pages**, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
3. Acesse `https://SEU-USUARIO.github.io/NOME-DO-REPO/` — ex.: https://regulusanon.github.io/WikiPerson_emulator/.

Para rodar localmente, basta abrir `pt/index.html` no navegador ou servir a pasta:
```bash
python3 -m http.server 8000   # http://localhost:8000
```

## Sobre o wikitexto

- **`Infobox person` (inglês):** usa `{{birth date and age}}`, `{{death date and age}}`, `{{birth year and age}}`, `{{marriage}}`, `{{plainlist}}`/`{{hlist}}` e `{{URL}}`. Nome completo, apelidos e campos personalizados vão para `| module = {{Infobox | child = yes …}}`.
- **`Info/Biografia` (português):** mapeamento de parâmetros *de melhor esforço* (`nome`, `nascimento_data` com `{{dni}}`, `morte_data` com `{{morte}}`, `ocupação`, `cônjuge`, `prêmios`…). Confira os nomes dos parâmetros na wiki de destino; campos personalizados saem num comentário HTML no final.
- As interfaces em espanhol, francês e russo podem exportar qualquer uma dessas duas predefinições. Predefinições de wikis em outros idiomas não são geradas.
- Imagens enviadas localmente geram um nome de arquivo provisório com um comentário — envie o arquivo para a wiki e substitua o nome.

## Estrutura

```
.
├── index.html              # detecta o idioma do navegador → /pt/ /en/ /es/ /fr/ /ru/
├── pt/ en/ es/ fr/ ru/     # um index.html por idioma da interface
├── assets/
│   ├── css/app.css         # interface do editor
│   ├── css/infobox.css     # aparência da infobox e do artigo
│   ├── js/i18n.js          # textos, rótulos, formatos de data, exemplos (5 idiomas)
│   ├── js/render.js        # geradores de HTML da infobox e de wikitexto
│   ├── js/app.js           # editor, armazenamento, importação/exportação
│   └── vendor/html2canvas.min.js   # exportação PNG (MIT, incluída localmente)
├── README.md  README.pt-BR.md  README.es.md  README.fr.md  README.ru.md
├── .nojekyll
└── LICENSE
```

**Adicionar um idioma:** copie `en/index.html` para uma nova pasta, troque `lang` / `data-ui`, adicione um bloco em `assets/js/i18n.js` (e uma entrada em `EX` para o exemplo) e um link no seletor de idiomas.

## Créditos

- Inspirado no espírito do [Wikibox Military Editor](https://github.com/RegulusAnon/wikiboxmileditor).
- Exportação PNG: [html2canvas](https://html2canvas.hertzen.com), de Niklas von Hertzen (MIT), incluída em `assets/vendor/`.
- A pessoa de exemplo ("Helena Vasconcelos") e todos os dados de exemplo são fictícios.
- Licença: MIT (veja `LICENSE`).

## Aviso

Este é um emulador visual independente. Não é afiliado, endossado ou conectado a nenhuma enciclopédia online nem à fundação que a mantém, e não usa seus logotipos ou marcas.

---

**Powered by Patheon Team**
