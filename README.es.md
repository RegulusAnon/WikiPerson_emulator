# Wikibox Person Emulator

[English](README.md) · [Português](README.pt-BR.md) · **Español** · [Français](README.fr.md) · [Русский](README.ru.md)

Editor visual **100 % estático** de fichas (*infoboxes*) de personas, biografías y figuras públicas, al estilo clásico de las fichas biográficas de las enciclopedias en línea.
Funciona directamente desde GitHub / GitHub Pages: sin backend, sin compilación, sin servidor.

> **Powered by Patheon Team**

## 🌐 Demo en línea

**Abre el editor en español:** https://regulusanon.github.io/WikiPerson_emulator/es/

- Todos los idiomas: [Português](https://regulusanon.github.io/WikiPerson_emulator/pt/) · [English](https://regulusanon.github.io/WikiPerson_emulator/en/) · **[Español](https://regulusanon.github.io/WikiPerson_emulator/es/)** · [Français](https://regulusanon.github.io/WikiPerson_emulator/fr/) · [Русский](https://regulusanon.github.io/WikiPerson_emulator/ru/)
- Detectar automáticamente el idioma del navegador: https://regulusanon.github.io/WikiPerson_emulator/
- Código fuente: https://github.com/RegulusAnon/WikiPerson_emulator

## Funciones

- **Vista previa en tiempo real**, dentro de un artículo de ejemplo (título, texto, ficha flotando a la derecha) o solo la ficha
- Modos **Escritorio** y **Móvil** (en móvil la ficha ocupa todo el ancho, como en las versiones móviles)
- **Exportación a PNG** solo de la ficha, en alta resolución
- **Exportación a wikitexto** para `{{Infobox person}}` (inglés) o `{{Info/Biografia}}` (portugués)
- **Guardado automático** en `localStorage` + **Guardar / Cargar JSON**
- Interfaz en **5 idiomas**: portugués (`/pt/`), inglés (`/en/`), español (`/es/`), francés (`/fr/`) y ruso (`/ru/`), con detección automática del idioma del navegador
- Totalmente adaptable (responsive)

## Campos editables

| Grupo | Campos |
|---|---|
| Nombre y foto | Nombre mostrado, prefijo/sufijo honorífico, foto (subida o URL), ancho, texto alternativo, pie de foto |
| Nombres | Nombre completo, nombre de nacimiento, otros nombres / anteriores / artísticos, apodos |
| Nacimiento | Día / mes / año (admite fechas parciales) o texto libre, lugar |
| Fallecimiento | Mostrar/ocultar, fecha o texto libre, lugar, causa, sepultura |
| Nacionalidad | Nacionalidad, ciudadanía |
| Carrera | Ocupaciones (varias), años de actividad, empleador, conocido por, obras notables, partido político, altura |
| Formación | Institución + título + año (varias filas), alma máter |
| Familia | Cónyuges (desde, hasta, motivo: divorcio / viudez / separación / anulación), parejas, hijos, padres, familiares (con parentesco) |
| Premios | Premio + año (varias filas) |
| Firma | Subida o URL, ancho, texto alternativo |
| Sitio web y enlaces | Sitio oficial, redes sociales y enlaces externos (etiqueta + URL) |
| Campos personalizados | Filas libres (etiqueta/valor) y **encabezados de sección**: p. ej. «Carrera científica», «Servicio militar», equipos, afiliaciones |
| Apariencia | Ancho de la ficha, color de la barra del nombre, color de encabezados, estilo de listas (uno por línea o en línea con ·), edad automática |

Todas las listas permiten **añadir, eliminar y reordenar** filas.

**Marcado admitido en los campos:** `[[enlace]]`, `[[página|texto]]`, `'''negrita'''`, `''cursiva''`, `[https://url texto]` y saltos de línea.

**Edad automática:** «(64 años)» para personas vivas y la edad en la fecha de fallecimiento; con fechas parciales muestra un intervalo (p. ej. «75–76»). Cada idioma usa su propio formato de fecha y reglas de plural.

## Cómo usarlo

1. Abre la página (`/pt/`, `/en/`, `/es/`, `/fr/` o `/ru/`).
2. Pulsa **Ejemplo** para ver una ficha rellena o **Nueva** para empezar desde cero.
3. Edita los campos de la izquierda: la ficha de la derecha se actualiza al instante.
4. **Exportar PNG** descarga la ficha como imagen; **Wikitexto** abre el código listo para copiar o descargar.
5. **Guardar JSON** guarda tu trabajo en un archivo; **Cargar JSON** lo restaura. Los archivos sirven en cualquier idioma.

> Consejo: para exportar a PNG, **sube** las imágenes en lugar de usar URL. Las imágenes de otros sitios sin CORS bloquean la exportación. Las imágenes grandes se redimensionan automáticamente.

## Publicar en GitHub Pages

1. Crea un repositorio y sube todo el contenido de esta carpeta (incluido `.nojekyll`).
2. En **Settings → Pages**, elige *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
3. Abre `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/` — p. ej.: https://regulusanon.github.io/WikiPerson_emulator/.

Para usarlo en local basta con abrir `es/index.html` en el navegador o servir la carpeta:
```bash
python3 -m http.server 8000   # http://localhost:8000
```

## Sobre el wikitexto

- **`Infobox person` (inglés):** usa `{{birth date and age}}`, `{{death date and age}}`, `{{birth year and age}}`, `{{marriage}}`, `{{plainlist}}`/`{{hlist}}` y `{{URL}}`. El nombre completo, los apodos y los campos personalizados van en `| module = {{Infobox | child = yes …}}`.
- **`Info/Biografia` (portugués):** correspondencia de parámetros *aproximada* (`nome`, `nascimento_data` con `{{dni}}`, `morte_data` con `{{morte}}`, `ocupação`, `cônjuge`, `prêmios`…). Comprueba los nombres de parámetros en la wiki de destino; los campos personalizados salen en un comentario HTML al final.
- La interfaz en español puede exportar cualquiera de estas dos plantillas. No se generan plantillas de wikis en otros idiomas.
- Las imágenes subidas localmente generan un nombre de archivo provisional con un comentario: sube el archivo a la wiki y sustituye el nombre.

## Estructura

```
.
├── index.html              # detecta el idioma del navegador → /pt/ /en/ /es/ /fr/ /ru/
├── pt/ en/ es/ fr/ ru/     # un index.html por idioma de la interfaz
├── assets/
│   ├── css/app.css         # interfaz del editor
│   ├── css/infobox.css     # aspecto de la ficha y del artículo
│   ├── js/i18n.js          # textos, etiquetas, formatos de fecha, ejemplos (5 idiomas)
│   ├── js/render.js        # generadores de HTML de la ficha y de wikitexto
│   ├── js/app.js           # editor, almacenamiento, importación/exportación
│   └── vendor/html2canvas.min.js   # exportación PNG (MIT, incluida localmente)
├── README.md  README.pt-BR.md  README.es.md  README.fr.md  README.ru.md
├── .nojekyll
└── LICENSE
```

**Añadir un idioma:** copia `en/index.html` a una carpeta nueva, cambia `lang` / `data-ui`, añade un bloque en `assets/js/i18n.js` (y una entrada en `EX` para el ejemplo) y un enlace en el selector de idiomas.

## Créditos

- Inspirado en el espíritu de [Wikibox Military Editor](https://github.com/RegulusAnon/wikiboxmileditor).
- Exportación PNG: [html2canvas](https://html2canvas.hertzen.com), de Niklas von Hertzen (MIT), incluida en `assets/vendor/`.
- La persona de ejemplo («Helena Vasconcelos») y todos los datos de ejemplo son ficticios.
- Licencia: MIT (ver `LICENSE`).

## Aviso

Este es un emulador visual independiente. No está afiliado, respaldado ni vinculado a ninguna enciclopedia en línea ni a la fundación que la gestiona, y no usa sus logotipos ni marcas.

---

**Powered by Patheon Team**
