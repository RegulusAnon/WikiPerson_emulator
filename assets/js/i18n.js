/* Wikibox Person Emulator — i18n (UI strings, infobox labels, date formats, examples)
 * Languages: en, pt, es, fr, ru. Powered by Patheon Team */
(function () {
  'use strict';

  var SIG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="90" viewBox="0 0 300 90">' +
    '<path d="M12 62c18-40 30-52 34-40s-14 44-6 46 22-40 32-38-6 30 4 30 18-26 26-24-4 22 6 22 20-30 30-26-10 24 2 24 26-20 34-16 4 14 16 12 30-18 40-14 14 10 32 6 30-8 34-10" fill="none" stroke="#1a1a2e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M40 76c60-6 150-10 230-14" fill="none" stroke="#1a1a2e" stroke-width="1.6" stroke-linecap="round"/></svg>');

  /* Localized texts of the fictional example person */
  var EX = {
    en: {
      name: 'Helena Vasconcelos', full: 'Helena Maria Vasconcelos Ribeiro', birthName: 'Helena Maria Vasconcelos',
      alt: 'Portrait of Helena Vasconcelos', caption: 'Vasconcelos in 2019',
      place: '[[Porto Alegre]], [[Rio Grande do Sul]], Brazil', other: 'Lena Vasconcelos', nick: '"The Quark Lady"',
      nat: 'Brazilian', cit: 'Brazil · Portugal',
      edu: [['[[Federal University of Rio Grande do Sul]]', 'BSc'], ['[[University of Cambridge]]', 'PhD']],
      occ: ['Physicist', 'science communicator', 'author'], active: '1987–present',
      employer: '[[Austral Institute of Physics]]',
      known: ['[[Vasconcelos–Ribeiro effect]]', "''[[The Universe in Miniature]]''"],
      spouse: '[[Marco Ribeiro]]', parents: ['Antônio Vasconcelos', 'Lúcia Vasconcelos'], rel: ['Pedro Vasconcelos', 'brother'],
      awards: ['[[Lumen Prize in Physics]]', '[[Austral Medal for Science Outreach]]'],
      sec: 'Scientific career', fields: ['Fields', '[[Particle physics]]'],
      inst: ['Institutions', '[[Austral Institute of Physics]]\n[[CERN]]'], adv: ['Doctoral advisor', 'Arthur Whitmore']
    },
    pt: {
      name: 'Helena Vasconcelos', full: 'Helena Maria Vasconcelos Ribeiro', birthName: 'Helena Maria Vasconcelos',
      alt: 'Retrato de Helena Vasconcelos', caption: 'Vasconcelos em 2019',
      place: '[[Porto Alegre]], [[Rio Grande do Sul]], Brasil', other: 'Lena Vasconcelos', nick: '"A Dama dos Quarks"',
      nat: 'Brasileira', cit: 'Brasil · Portugal',
      edu: [['[[Universidade Federal do Rio Grande do Sul]]', 'Bacharelado'], ['[[Universidade de Cambridge]]', 'Doutorado']],
      occ: ['Física', 'divulgadora científica', 'escritora'], active: '1987–presente',
      employer: '[[Instituto Austral de Física]]',
      known: ['[[Efeito Vasconcelos–Ribeiro]]', "''[[O Universo em Miniatura]]''"],
      spouse: '[[Marco Ribeiro]]', parents: ['Antônio Vasconcelos', 'Lúcia Vasconcelos'], rel: ['Pedro Vasconcelos', 'irmão'],
      awards: ['[[Prêmio Lúmen de Física]]', '[[Medalha Austral de Divulgação]]'],
      sec: 'Carreira científica', fields: ['Área', '[[Física de partículas]]'],
      inst: ['Instituições', '[[Instituto Austral de Física]]\n[[CERN]]'], adv: ['Orientador(a)', 'Arthur Whitmore']
    },
    es: {
      name: 'Helena Vasconcelos', full: 'Helena Maria Vasconcelos Ribeiro', birthName: 'Helena Maria Vasconcelos',
      alt: 'Retrato de Helena Vasconcelos', caption: 'Vasconcelos en 2019',
      place: '[[Porto Alegre]], [[Río Grande del Sur]], Brasil', other: 'Lena Vasconcelos', nick: '"La Dama de los Quarks"',
      nat: 'Brasileña', cit: 'Brasil · Portugal',
      edu: [['[[Universidad Federal de Río Grande del Sur]]', 'Licenciatura'], ['[[Universidad de Cambridge]]', 'Doctorado']],
      occ: ['Física', 'divulgadora científica', 'escritora'], active: '1987–presente',
      employer: '[[Instituto Austral de Física]]',
      known: ['[[Efecto Vasconcelos–Ribeiro]]', "''[[El Universo en Miniatura]]''"],
      spouse: '[[Marco Ribeiro]]', parents: ['Antônio Vasconcelos', 'Lúcia Vasconcelos'], rel: ['Pedro Vasconcelos', 'hermano'],
      awards: ['[[Premio Lumen de Física]]', '[[Medalla Austral de Divulgación]]'],
      sec: 'Carrera científica', fields: ['Campo', '[[Física de partículas]]'],
      inst: ['Instituciones', '[[Instituto Austral de Física]]\n[[CERN]]'], adv: ['Director(a) doctoral', 'Arthur Whitmore']
    },
    fr: {
      name: 'Helena Vasconcelos', full: 'Helena Maria Vasconcelos Ribeiro', birthName: 'Helena Maria Vasconcelos',
      alt: 'Portrait d’Helena Vasconcelos', caption: 'Vasconcelos en 2019',
      place: '[[Porto Alegre]], [[Rio Grande do Sul]], Brésil', other: 'Lena Vasconcelos', nick: '« La Dame des Quarks »',
      nat: 'Brésilienne', cit: 'Brésil · Portugal',
      edu: [['[[Université fédérale du Rio Grande do Sul]]', 'Licence'], ['[[Université de Cambridge]]', 'Doctorat']],
      occ: ['Physicienne', 'vulgarisatrice scientifique', 'autrice'], active: 'depuis 1987',
      employer: '[[Institut austral de physique]]',
      known: ['[[Effet Vasconcelos–Ribeiro]]', "''[[L’Univers en miniature]]''"],
      spouse: '[[Marco Ribeiro]]', parents: ['Antônio Vasconcelos', 'Lúcia Vasconcelos'], rel: ['Pedro Vasconcelos', 'frère'],
      awards: ['[[Prix Lumen de physique]]', '[[Médaille australe de vulgarisation]]'],
      sec: 'Carrière scientifique', fields: ['Domaine', '[[Physique des particules]]'],
      inst: ['Institutions', '[[Institut austral de physique]]\n[[CERN]]'], adv: ['Directeur de thèse', 'Arthur Whitmore']
    },
    ru: {
      name: 'Элена Васконселос', full: 'Элена Мария Васконселос Рибейру', birthName: 'Элена Мария Васконселос',
      alt: 'Портрет Элены Васконселос', caption: 'Васконселос в 2019 году',
      place: '[[Порту-Алегри]], [[Риу-Гранди-ду-Сул]], Бразилия', other: 'Лена Васконселос', nick: '«Леди кварков»',
      nat: 'бразильский', cit: 'Бразилия · Португалия',
      edu: [['[[Федеральный университет Риу-Гранди-ду-Сул]]', 'бакалавр'], ['[[Кембриджский университет]]', 'PhD']],
      occ: ['Физик', 'популяризатор науки', 'писательница'], active: 'с 1987 года',
      employer: '[[Южный институт физики]]',
      known: ['[[Эффект Васконселос — Рибейру]]', "''[[Вселенная в миниатюре]]''"],
      spouse: '[[Марку Рибейру]]', parents: ['Антониу Васконселос', 'Лусия Васконселос'], rel: ['Педру Васконселос', 'брат'],
      awards: ['[[Премия «Люмен» по физике]]', '[[Южная медаль за популяризацию науки]]'],
      sec: 'Научная деятельность', fields: ['Научная сфера', '[[Физика элементарных частиц]]'],
      inst: ['Место работы', '[[Южный институт физики]]\n[[ЦЕРН]]'], adv: ['Научный руководитель', 'Артур Уитмор']
    }
  };

  function exampleData(lang) {
    var t = EX[lang] || EX.en;
    return {
      v: 1,
      settings: { listStyle: 'plainlist', aboveColor: '', headerColor: '', width: 22, showAge: true, showArticle: true },
      honorificPrefix: '', name: t.name, honorificSuffix: '',
      image: { src: '', width: 220, alt: t.alt }, caption: t.caption,
      fullName: t.full,
      birth: { name: t.birthName, day: '14', month: '3', year: '1962', text: '', place: t.place },
      death: { enabled: false, day: '', month: '', year: '', text: '', place: '', cause: '' },
      restingPlace: '',
      otherNames: [{ v: t.other }], nicknames: [{ v: t.nick }],
      nationality: t.nat, citizenship: t.cit,
      education: [
        { institution: t.edu[0][0], degree: t.edu[0][1], year: '1984' },
        { institution: t.edu[1][0], degree: t.edu[1][1], year: '1991' }
      ],
      almaMater: [],
      occupations: t.occ.map(function (v) { return { v: v }; }),
      yearsActive: t.active, employer: t.employer,
      knownFor: t.known.map(function (v) { return { v: v }; }),
      notableWorks: [], height: lang === 'ru' ? '1,68 м' : lang === 'en' ? '1.68 m' : '1,68 m', party: '',
      spouses: [{ name: t.spouse, start: '1990', end: '2004', reason: 'div' }],
      partners: [], children: [{ v: '2' }],
      parents: t.parents.map(function (v) { return { v: v }; }),
      relatives: [{ name: t.rel[0], relation: t.rel[1] }],
      awards: [{ name: t.awards[0], year: '2009' }, { name: t.awards[1], year: '2016' }],
      custom: [
        { type: 'header', label: t.sec, value: '' },
        { type: 'field', label: t.fields[0], value: t.fields[1] },
        { type: 'field', label: t.inst[0], value: t.inst[1] },
        { type: 'field', label: t.adv[0], value: t.adv[1] }
      ],
      signature: { src: SIG, width: 150, alt: '' },
      websites: [{ label: '', url: 'https://example.org' }]
    };
  }

  /* Russian plural: 1 год, 2–4 года, 5+ лет (range uses its last number) */
  function ruYears(a) {
    var n = parseInt(String(a).split('–').pop(), 10), m10 = n % 10, m100 = n % 100;
    var w = (m10 === 1 && m100 !== 11) ? 'год' : (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) ? 'года' : 'лет';
    return a + ' ' + w;
  }

  var I = {};

  /* ===================== ENGLISH ===================== */
  I.en = {
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    fmt: {
      full: function (d, m, y) { return m + ' ' + d + ', ' + y; },
      my: function (m, y) { return m + ' ' + y; },
      age: function (a) { return 'age ' + a; },
      aged: function (a) { return 'aged ' + a; },
      married: 'm.', present: 'present',
      reasons: { div: 'div.', died: 'died', sep: 'sep.', ann: 'ann.' }
    },
    ib: {
      born: 'Born', died: 'Died', deathCause: 'Cause of death', restingPlace: 'Resting place',
      fullName: 'Full name', otherNames: 'Other names', nicknames: ['Nickname', 'Nicknames'],
      nationality: 'Nationality', citizenship: 'Citizenship', education: 'Education', almaMater: 'Alma mater',
      occupations: ['Occupation', 'Occupations'], yearsActive: 'Years active', employer: 'Employer',
      knownFor: 'Known for', notableWorks: ['Notable work', 'Notable works'], height: 'Height',
      party: 'Political party', spouses: ['Spouse', 'Spouses'], partners: ['Partner', 'Partners'],
      children: 'Children', parents: ['Parent', 'Parents'], relatives: 'Relatives', awards: 'Awards',
      signature: 'Signature', website: 'Website'
    },
    article: {
      and: 'and', natFirst: true, keepNatCase: true,
      lead: function (o) {
        var art = /^[aeiou]/i.test(o.desc) ? 'an' : 'a';
        var life = o.dead ? '(' + (o.bd || '?') + ' – ' + (o.dd || '?') + ')' : (o.bd ? '(born ' + o.bd + ')' : '');
        return '<b>' + o.name + '</b> ' + life + ' ' + (o.dead ? 'was' : 'is') + (o.desc ? ' ' + art + ' ' + o.desc : '') + '.';
      },
      h2: 'Early life and education',
      p: 'This is placeholder article text, shown only to preview how the infobox sits beside the body of a biography page. Edit the fields on the left and the box on the right updates instantly. Nothing here is real information about any person.'
    },
    ui: {
      title: 'Wikibox Person Emulator', tagline: 'Biography infobox editor',
      example: 'Example', reset: 'New', saveJson: 'Save JSON', loadJson: 'Load JSON',
      png: 'Export PNG', wikitext: 'Wikitext', desktop: 'Desktop', mobile: 'Mobile', article: 'Article context',
      preview: 'Live preview', confirmReset: 'Clear all fields and start a blank infobox?',
      confirmExample: 'Replace the current infobox with the example?',
      saved: 'Saved in this browser', quota: 'Browser storage is full — images are too large to auto-save. Use “Save JSON”.',
      loaded: 'Configuration loaded', badJson: 'This file is not a valid configuration.',
      pngDone: 'PNG exported', pngFail: 'PNG export failed. External images may block export — upload the file instead of using a URL.',
      copied: 'Copied to clipboard', copy: 'Copy', download: 'Download .txt', close: 'Close', template: 'Template',
      tplEn: 'Infobox person (English)', tplPt: 'Info/Biografia (Portuguese)',
      add: '+ Add', up: 'Move up', down: 'Move down', remove: 'Remove', upload: 'Upload…', clear: 'Clear',
      urlPh: 'https://… image URL', markupHint: "Supports [[link]], [[page|text]], '''bold''', ''italic'', [https://url text] and line breaks.",
      footer: 'Independent visual emulator. Not affiliated with any encyclopedia or foundation. Powered by Patheon Team.',
      s: {
        header: 'Name & photo', names: 'Names', birth: 'Birth', death: 'Death', nation: 'Nationality',
        career: 'Career', education: 'Education', family: 'Family', awards: 'Awards & honours',
        signature: 'Signature', links: 'Website & links', custom: 'Custom fields', look: 'Appearance'
      },
      f: {
        honorificPrefix: 'Honorific prefix', name: 'Display name (shown at the top)', honorificSuffix: 'Honorific suffix',
        'image.src': 'Photo', 'image.width': 'Photo width (px)', 'image.alt': 'Alt text', caption: 'Caption',
        fullName: 'Full name', 'birth.name': 'Birth name', otherNames: 'Other / former / stage names', nicknames: 'Nicknames',
        birth: 'Date of birth', 'birth.text': 'Or free text (overrides date)', 'birth.place': 'Place of birth',
        'death.enabled': 'This person has died (show “Died” fields)', death: 'Date of death', 'death.text': 'Or free text (overrides date)',
        'death.place': 'Place of death', 'death.cause': 'Cause of death', restingPlace: 'Resting place',
        nationality: 'Nationality', citizenship: 'Citizenship',
        occupations: 'Occupations', yearsActive: 'Years active', employer: 'Employer', knownFor: 'Known for',
        notableWorks: 'Notable works', party: 'Political party', height: 'Height',
        education: 'Education', almaMater: 'Alma mater',
        spouses: 'Spouses', partners: 'Partners', children: 'Children (names or a number)', parents: 'Parents', relatives: 'Relatives',
        awards: 'Awards, honours and distinctions',
        'signature.src': 'Signature image', 'signature.width': 'Signature width (px)', 'signature.alt': 'Signature alt text',
        websites: 'Official website, social media and external links',
        custom: 'Extra rows (height, teams, affiliations, sections…)',
        'settings.width': 'Box width (em)', 'settings.aboveColor': 'Name bar background', 'settings.headerColor': 'Section header background',
        'settings.listStyle': 'Occupations / known-for list style', 'settings.showAge': 'Calculate age automatically'
      },
      c: { v: 'Value', institution: 'Institution', degree: 'Degree', year: 'Year', name: 'Name', start: 'From', end: 'To',
        reason: 'End', relation: 'Relation', label: 'Label', url: 'https://…', value: 'Value', type: 'Type' },
      opt: { '': '—', div: 'divorced', died: 'died', sep: 'separated', ann: 'annulled', plainlist: 'One per line', hlist: 'Inline ( · )',
        field: 'Row', header: 'Section header', day: 'Day', month: 'Month', year: 'Year' }
    }
  };

  /* ===================== PORTUGUÊS ===================== */
  I.pt = {
    months: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    fmt: {
      full: function (d, m, y) { return d + ' de ' + m + ' de ' + y; },
      my: function (m, y) { return m + ' de ' + y; },
      age: function (a) { return a + ' anos'; },
      aged: function (a) { return a + ' anos'; },
      married: 'c.', present: 'presente',
      reasons: { div: 'div.', died: 'viuvez', sep: 'sep.', ann: 'anul.' }
    },
    ib: {
      born: 'Nascimento', died: 'Morte', deathCause: 'Causa da morte', restingPlace: 'Sepultamento',
      fullName: 'Nome completo', otherNames: 'Outros nomes', nicknames: ['Apelido', 'Apelidos'],
      nationality: 'Nacionalidade', citizenship: 'Cidadania', education: 'Educação', almaMater: 'Alma mater',
      occupations: ['Ocupação', 'Ocupações'], yearsActive: 'Período de atividade', employer: 'Empregador',
      knownFor: 'Conhecido(a) por', notableWorks: ['Obra notável', 'Obras notáveis'], height: 'Altura',
      party: 'Partido político', spouses: ['Cônjuge', 'Cônjuges'], partners: ['Companheiro(a)', 'Companheiros(as)'],
      children: 'Filhos', parents: ['Progenitor(a)', 'Progenitores'], relatives: 'Parentesco', awards: 'Prêmios',
      signature: 'Assinatura', website: 'Página oficial'
    },
    article: {
      and: 'e', natFirst: false,
      lead: function (o) {
        var life = o.dead ? '(' + (o.bd || '?') + ' – ' + (o.dd || '?') + ')' : (o.bd ? '(' + o.bd + ')' : '');
        return '<b>' + o.name + '</b> ' + life + ' ' + (o.dead ? 'foi' : 'é') + (o.desc ? ' ' + o.desc : '') + '.';
      },
      h2: 'Biografia',
      p: 'Este é um texto de artigo de demonstração, exibido apenas para mostrar como a caixa de informações se posiciona ao lado do corpo de uma página biográfica. Edite os campos à esquerda e a caixa à direita é atualizada na hora. Nada aqui é informação real sobre qualquer pessoa.'
    },
    ui: {
      title: 'Wikibox Person Emulator', tagline: 'Editor de caixas de biografia',
      example: 'Exemplo', reset: 'Nova', saveJson: 'Salvar JSON', loadJson: 'Carregar JSON',
      png: 'Exportar PNG', wikitext: 'Wikitexto', desktop: 'Desktop', mobile: 'Celular', article: 'Contexto de artigo',
      preview: 'Pré-visualização em tempo real', confirmReset: 'Limpar todos os campos e começar uma caixa em branco?',
      confirmExample: 'Substituir a caixa atual pelo exemplo?',
      saved: 'Salvo neste navegador', quota: 'O armazenamento do navegador está cheio — as imagens são grandes demais para o salvamento automático. Use “Salvar JSON”.',
      loaded: 'Configuração carregada', badJson: 'Este arquivo não é uma configuração válida.',
      pngDone: 'PNG exportado', pngFail: 'Falha ao exportar PNG. Imagens externas podem bloquear a exportação — envie o arquivo em vez de usar uma URL.',
      copied: 'Copiado para a área de transferência', copy: 'Copiar', download: 'Baixar .txt', close: 'Fechar', template: 'Predefinição',
      tplEn: 'Infobox person (inglês)', tplPt: 'Info/Biografia (português)',
      add: '+ Adicionar', up: 'Subir', down: 'Descer', remove: 'Remover', upload: 'Enviar…', clear: 'Limpar',
      urlPh: 'https://… URL da imagem', markupHint: "Aceita [[link]], [[página|texto]], '''negrito''', ''itálico'', [https://url texto] e quebras de linha.",
      footer: 'Emulador visual independente. Sem afiliação com qualquer enciclopédia ou fundação. Powered by Patheon Team.',
      s: {
        header: 'Nome e foto', names: 'Nomes', birth: 'Nascimento', death: 'Falecimento', nation: 'Nacionalidade',
        career: 'Carreira', education: 'Formação', family: 'Família', awards: 'Prêmios e honrarias',
        signature: 'Assinatura', links: 'Site e links', custom: 'Campos personalizados', look: 'Aparência'
      },
      f: {
        honorificPrefix: 'Prefixo honorífico', name: 'Nome exibido (no topo)', honorificSuffix: 'Sufixo honorífico',
        'image.src': 'Foto', 'image.width': 'Largura da foto (px)', 'image.alt': 'Texto alternativo', caption: 'Legenda',
        fullName: 'Nome completo', 'birth.name': 'Nome de nascimento', otherNames: 'Outros nomes / nomes anteriores / nome artístico', nicknames: 'Apelidos',
        birth: 'Data de nascimento', 'birth.text': 'Ou texto livre (substitui a data)', 'birth.place': 'Local de nascimento',
        'death.enabled': 'Pessoa falecida (exibir campos de “Morte”)', death: 'Data de falecimento', 'death.text': 'Ou texto livre (substitui a data)',
        'death.place': 'Local de falecimento', 'death.cause': 'Causa da morte', restingPlace: 'Local de sepultamento',
        nationality: 'Nacionalidade', citizenship: 'Cidadania',
        occupations: 'Ocupações', yearsActive: 'Anos de atividade', employer: 'Empregador', knownFor: 'Conhecido(a) por',
        notableWorks: 'Obras notáveis', party: 'Partido político', height: 'Altura',
        education: 'Educação', almaMater: 'Alma mater',
        spouses: 'Cônjuges', partners: 'Companheiros(as)', children: 'Filhos (nomes ou número)', parents: 'Pais', relatives: 'Parentes',
        awards: 'Prêmios, honrarias e distinções',
        'signature.src': 'Imagem da assinatura', 'signature.width': 'Largura da assinatura (px)', 'signature.alt': 'Texto alternativo da assinatura',
        websites: 'Site oficial, redes sociais e links externos',
        custom: 'Linhas extras (altura, equipes, filiações, seções…)',
        'settings.width': 'Largura da caixa (em)', 'settings.aboveColor': 'Fundo da barra do nome', 'settings.headerColor': 'Fundo dos cabeçalhos de seção',
        'settings.listStyle': 'Estilo da lista de ocupações / conhecido por', 'settings.showAge': 'Calcular idade automaticamente'
      },
      c: { v: 'Valor', institution: 'Instituição', degree: 'Título', year: 'Ano', name: 'Nome', start: 'De', end: 'Até',
        reason: 'Fim', relation: 'Parentesco', label: 'Rótulo', url: 'https://…', value: 'Valor', type: 'Tipo' },
      opt: { '': '—', div: 'divórcio', died: 'viuvez', sep: 'separação', ann: 'anulação', plainlist: 'Um por linha', hlist: 'Em linha ( · )',
        field: 'Linha', header: 'Cabeçalho de seção', day: 'Dia', month: 'Mês', year: 'Ano' }
    }
  };

  /* ===================== ESPAÑOL ===================== */
  I.es = {
    months: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
    fmt: {
      full: function (d, m, y) { return d + ' de ' + m + ' de ' + y; },
      my: function (m, y) { return m + ' de ' + y; },
      age: function (a) { return a + ' años'; },
      aged: function (a) { return a + ' años'; },
      married: 'matr.', present: 'presente',
      reasons: { div: 'div.', died: 'viudez', sep: 'sep.', ann: 'anul.' }
    },
    ib: {
      born: 'Nacimiento', died: 'Fallecimiento', deathCause: 'Causa de muerte', restingPlace: 'Sepultura',
      fullName: 'Nombre completo', otherNames: 'Otros nombres', nicknames: ['Apodo', 'Apodos'],
      nationality: 'Nacionalidad', citizenship: 'Ciudadanía', education: 'Educación', almaMater: 'Alma máter',
      occupations: ['Ocupación', 'Ocupaciones'], yearsActive: 'Años activo', employer: 'Empleador',
      knownFor: 'Conocido(a) por', notableWorks: ['Obra notable', 'Obras notables'], height: 'Altura',
      party: 'Partido político', spouses: ['Cónyuge', 'Cónyuges'], partners: ['Pareja', 'Parejas'],
      children: 'Hijos', parents: ['Progenitor(a)', 'Padres'], relatives: 'Familiares', awards: 'Premios',
      signature: 'Firma', website: 'Sitio web'
    },
    article: {
      and: 'y', natFirst: false,
      lead: function (o) {
        var life = o.dead ? '(' + (o.bd || '?') + ' – ' + (o.dd || '?') + ')' : (o.bd ? '(' + o.bd + ')' : '');
        return '<b>' + o.name + '</b> ' + life + ' ' + (o.dead ? 'fue' : 'es') + (o.desc ? ' ' + o.desc : '') + '.';
      },
      h2: 'Biografía',
      p: 'Este es un texto de artículo de demostración, que se muestra solo para ver cómo se ubica la ficha junto al cuerpo de una página biográfica. Edita los campos de la izquierda y la ficha de la derecha se actualiza al instante. Nada aquí es información real sobre ninguna persona.'
    },
    ui: {
      title: 'Wikibox Person Emulator', tagline: 'Editor de fichas biográficas',
      example: 'Ejemplo', reset: 'Nueva', saveJson: 'Guardar JSON', loadJson: 'Cargar JSON',
      png: 'Exportar PNG', wikitext: 'Wikitexto', desktop: 'Escritorio', mobile: 'Móvil', article: 'Contexto de artículo',
      preview: 'Vista previa en tiempo real', confirmReset: '¿Borrar todos los campos y empezar una ficha en blanco?',
      confirmExample: '¿Reemplazar la ficha actual por el ejemplo?',
      saved: 'Guardado en este navegador', quota: 'El almacenamiento del navegador está lleno: las imágenes son demasiado grandes para el guardado automático. Usa «Guardar JSON».',
      loaded: 'Configuración cargada', badJson: 'Este archivo no es una configuración válida.',
      pngDone: 'PNG exportado', pngFail: 'No se pudo exportar el PNG. Las imágenes externas pueden bloquear la exportación: sube el archivo en lugar de usar una URL.',
      copied: 'Copiado al portapapeles', copy: 'Copiar', download: 'Descargar .txt', close: 'Cerrar', template: 'Plantilla',
      tplEn: 'Infobox person (inglés)', tplPt: 'Info/Biografia (portugués)',
      add: '+ Añadir', up: 'Subir', down: 'Bajar', remove: 'Eliminar', upload: 'Subir…', clear: 'Borrar',
      urlPh: 'https://… URL de la imagen', markupHint: "Admite [[enlace]], [[página|texto]], '''negrita''', ''cursiva'', [https://url texto] y saltos de línea.",
      footer: 'Emulador visual independiente. Sin afiliación con ninguna enciclopedia ni fundación. Powered by Patheon Team.',
      s: {
        header: 'Nombre y foto', names: 'Nombres', birth: 'Nacimiento', death: 'Fallecimiento', nation: 'Nacionalidad',
        career: 'Carrera', education: 'Formación', family: 'Familia', awards: 'Premios y honores',
        signature: 'Firma', links: 'Sitio web y enlaces', custom: 'Campos personalizados', look: 'Apariencia'
      },
      f: {
        honorificPrefix: 'Prefijo honorífico', name: 'Nombre mostrado (arriba)', honorificSuffix: 'Sufijo honorífico',
        'image.src': 'Foto', 'image.width': 'Ancho de la foto (px)', 'image.alt': 'Texto alternativo', caption: 'Pie de foto',
        fullName: 'Nombre completo', 'birth.name': 'Nombre de nacimiento', otherNames: 'Otros nombres / anteriores / artísticos', nicknames: 'Apodos',
        birth: 'Fecha de nacimiento', 'birth.text': 'O texto libre (reemplaza la fecha)', 'birth.place': 'Lugar de nacimiento',
        'death.enabled': 'Persona fallecida (mostrar campos de «Fallecimiento»)', death: 'Fecha de fallecimiento', 'death.text': 'O texto libre (reemplaza la fecha)',
        'death.place': 'Lugar de fallecimiento', 'death.cause': 'Causa de muerte', restingPlace: 'Lugar de sepultura',
        nationality: 'Nacionalidad', citizenship: 'Ciudadanía',
        occupations: 'Ocupaciones', yearsActive: 'Años de actividad', employer: 'Empleador', knownFor: 'Conocido(a) por',
        notableWorks: 'Obras notables', party: 'Partido político', height: 'Altura',
        education: 'Educación', almaMater: 'Alma máter',
        spouses: 'Cónyuges', partners: 'Parejas', children: 'Hijos (nombres o número)', parents: 'Padres', relatives: 'Familiares',
        awards: 'Premios, honores y distinciones',
        'signature.src': 'Imagen de la firma', 'signature.width': 'Ancho de la firma (px)', 'signature.alt': 'Texto alternativo de la firma',
        websites: 'Sitio web oficial, redes sociales y enlaces externos',
        custom: 'Filas extra (altura, equipos, afiliaciones, secciones…)',
        'settings.width': 'Ancho de la ficha (em)', 'settings.aboveColor': 'Fondo de la barra del nombre', 'settings.headerColor': 'Fondo de los encabezados de sección',
        'settings.listStyle': 'Estilo de lista de ocupaciones / conocido por', 'settings.showAge': 'Calcular la edad automáticamente'
      },
      c: { v: 'Valor', institution: 'Institución', degree: 'Título', year: 'Año', name: 'Nombre', start: 'Desde', end: 'Hasta',
        reason: 'Fin', relation: 'Parentesco', label: 'Etiqueta', url: 'https://…', value: 'Valor', type: 'Tipo' },
      opt: { '': '—', div: 'divorcio', died: 'viudez', sep: 'separación', ann: 'anulación', plainlist: 'Uno por línea', hlist: 'En línea ( · )',
        field: 'Fila', header: 'Encabezado de sección', day: 'Día', month: 'Mes', year: 'Año' }
    }
  };

  /* ===================== FRANÇAIS ===================== */
  I.fr = {
    months: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    fmt: {
      full: function (d, m, y) { return (d === 1 ? '1er' : d) + ' ' + m + ' ' + y; },
      my: function (m, y) { return m + ' ' + y; },
      age: function (a) { return a + ' ans'; },
      aged: function (a) { return 'à ' + a + ' ans'; },
      married: 'mar.', present: 'aujourd’hui',
      reasons: { div: 'div.', died: 'veuvage', sep: 'sép.', ann: 'annul.' }
    },
    ib: {
      born: 'Naissance', died: 'Décès', deathCause: 'Cause du décès', restingPlace: 'Sépulture',
      fullName: 'Nom complet', otherNames: 'Autres noms', nicknames: ['Surnom', 'Surnoms'],
      nationality: 'Nationalité', citizenship: 'Citoyenneté', education: 'Formation', almaMater: 'Alma mater',
      occupations: ['Activité', 'Activités'], yearsActive: 'Période d’activité', employer: 'Employeur',
      knownFor: 'Connu(e) pour', notableWorks: ['Œuvre notable', 'Œuvres notables'], height: 'Taille',
      party: 'Parti politique', spouses: ['Conjoint(e)', 'Conjoints'], partners: ['Partenaire', 'Partenaires'],
      children: 'Enfants', parents: ['Parent', 'Parents'], relatives: 'Parentèle', awards: 'Distinctions',
      signature: 'Signature', website: 'Site web'
    },
    article: {
      and: 'et', natFirst: false,
      lead: function (o) {
        var life = o.dead ? '(' + (o.bd || '?') + ' – ' + (o.dd || '?') + ')' : (o.bd ? '(né(e) le ' + o.bd + ')' : '');
        return '<b>' + o.name + '</b> ' + life + ' ' + (o.dead ? 'était' : 'est') + (o.desc ? ' ' + o.desc : '') + '.';
      },
      h2: 'Biographie',
      p: 'Ceci est un texte d’article fictif, affiché uniquement pour montrer comment l’infobox se place à côté du corps d’une page biographique. Modifiez les champs à gauche : la boîte à droite se met à jour instantanément. Rien ici n’est une information réelle sur une personne.'
    },
    ui: {
      title: 'Wikibox Person Emulator', tagline: 'Éditeur d’infobox biographiques',
      example: 'Exemple', reset: 'Nouvelle', saveJson: 'Enregistrer JSON', loadJson: 'Charger JSON',
      png: 'Exporter PNG', wikitext: 'Wikicode', desktop: 'Ordinateur', mobile: 'Mobile', article: 'Contexte d’article',
      preview: 'Aperçu en direct', confirmReset: 'Effacer tous les champs et repartir d’une infobox vide ?',
      confirmExample: 'Remplacer l’infobox actuelle par l’exemple ?',
      saved: 'Enregistré dans ce navigateur', quota: 'Le stockage du navigateur est plein : les images sont trop lourdes pour l’enregistrement automatique. Utilisez « Enregistrer JSON ».',
      loaded: 'Configuration chargée', badJson: 'Ce fichier n’est pas une configuration valide.',
      pngDone: 'PNG exporté', pngFail: 'Échec de l’export PNG. Les images externes peuvent bloquer l’export : importez le fichier au lieu d’utiliser une URL.',
      copied: 'Copié dans le presse-papiers', copy: 'Copier', download: 'Télécharger .txt', close: 'Fermer', template: 'Modèle',
      tplEn: 'Infobox person (anglais)', tplPt: 'Info/Biografia (portugais)',
      add: '+ Ajouter', up: 'Monter', down: 'Descendre', remove: 'Supprimer', upload: 'Importer…', clear: 'Effacer',
      urlPh: 'https://… URL de l’image', markupHint: "Accepte [[lien]], [[page|texte]], '''gras''', ''italique'', [https://url texte] et les retours à la ligne.",
      footer: 'Émulateur visuel indépendant. Sans affiliation avec une encyclopédie ou une fondation. Powered by Patheon Team.',
      s: {
        header: 'Nom et photo', names: 'Noms', birth: 'Naissance', death: 'Décès', nation: 'Nationalité',
        career: 'Carrière', education: 'Formation', family: 'Famille', awards: 'Distinctions',
        signature: 'Signature', links: 'Site web et liens', custom: 'Champs personnalisés', look: 'Apparence'
      },
      f: {
        honorificPrefix: 'Préfixe honorifique', name: 'Nom affiché (en haut)', honorificSuffix: 'Suffixe honorifique',
        'image.src': 'Photo', 'image.width': 'Largeur de la photo (px)', 'image.alt': 'Texte alternatif', caption: 'Légende',
        fullName: 'Nom complet', 'birth.name': 'Nom de naissance', otherNames: 'Autres noms / anciens noms / nom de scène', nicknames: 'Surnoms',
        birth: 'Date de naissance', 'birth.text': 'Ou texte libre (remplace la date)', 'birth.place': 'Lieu de naissance',
        'death.enabled': 'Personne décédée (afficher les champs « Décès »)', death: 'Date de décès', 'death.text': 'Ou texte libre (remplace la date)',
        'death.place': 'Lieu de décès', 'death.cause': 'Cause du décès', restingPlace: 'Sépulture',
        nationality: 'Nationalité', citizenship: 'Citoyenneté',
        occupations: 'Activités', yearsActive: 'Période d’activité', employer: 'Employeur', knownFor: 'Connu(e) pour',
        notableWorks: 'Œuvres notables', party: 'Parti politique', height: 'Taille',
        education: 'Formation', almaMater: 'Alma mater',
        spouses: 'Conjoints', partners: 'Partenaires', children: 'Enfants (noms ou nombre)', parents: 'Parents', relatives: 'Parentèle',
        awards: 'Prix, honneurs et distinctions',
        'signature.src': 'Image de la signature', 'signature.width': 'Largeur de la signature (px)', 'signature.alt': 'Texte alternatif de la signature',
        websites: 'Site officiel, réseaux sociaux et liens externes',
        custom: 'Lignes supplémentaires (équipes, affiliations, sections…)',
        'settings.width': 'Largeur de la boîte (em)', 'settings.aboveColor': 'Fond de la barre du nom', 'settings.headerColor': 'Fond des en-têtes de section',
        'settings.listStyle': 'Style de liste des activités / connu pour', 'settings.showAge': 'Calculer l’âge automatiquement'
      },
      c: { v: 'Valeur', institution: 'Établissement', degree: 'Diplôme', year: 'Année', name: 'Nom', start: 'De', end: 'À',
        reason: 'Fin', relation: 'Lien', label: 'Libellé', url: 'https://…', value: 'Valeur', type: 'Type' },
      opt: { '': '—', div: 'divorce', died: 'veuvage', sep: 'séparation', ann: 'annulation', plainlist: 'Un par ligne', hlist: 'En ligne ( · )',
        field: 'Ligne', header: 'En-tête de section', day: 'Jour', month: 'Mois', year: 'Année' }
    }
  };

  /* ===================== РУССКИЙ ===================== */
  I.ru = {
    months: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
    monthsNom: ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'],
    fmt: {
      full: function (d, m, y) { return d + ' ' + m + ' ' + y; },
      my: function (m, y) { return m + ' ' + y; },
      age: function (a) { return ruYears(a); },
      aged: function (a) { return ruYears(a); },
      married: 'с', present: 'наст. время',
      reasons: { div: 'разв.', died: 'вдовство', sep: 'раздельно', ann: 'аннул.' }
    },
    ib: {
      born: 'Рождение', died: 'Смерть', deathCause: 'Причина смерти', restingPlace: 'Место погребения',
      fullName: 'Полное имя', otherNames: 'Другие имена', nicknames: ['Прозвище', 'Прозвища'],
      nationality: 'Национальность', citizenship: 'Гражданство', education: 'Образование', almaMater: 'Альма-матер',
      occupations: ['Род деятельности', 'Род деятельности'], yearsActive: 'Годы активности', employer: 'Работодатель',
      knownFor: 'Известность', notableWorks: ['Известное произведение', 'Известные произведения'], height: 'Рост',
      party: 'Партия', spouses: ['Супруг(а)', 'Супруги'], partners: ['Партнёр', 'Партнёры'],
      children: 'Дети', parents: ['Родитель', 'Родители'], relatives: 'Родственники', awards: 'Награды',
      signature: 'Автограф', website: 'Сайт'
    },
    article: {
      and: 'и', natFirst: true,
      lead: function (o) {
        var life = o.dead ? '(' + (o.bd || '?') + ' — ' + (o.dd || '?') + ')' : (o.bd ? '(род. ' + o.bd + ')' : '');
        return '<b>' + o.name + '</b> ' + life + (o.desc ? ' — ' + o.desc : '') + '.';
      },
      h2: 'Биография',
      p: 'Это условный текст статьи, который показывает, как карточка располагается рядом с основным текстом биографической страницы. Редактируйте поля слева — карточка справа обновляется мгновенно. Здесь нет реальной информации о каком-либо человеке.'
    },
    ui: {
      title: 'Wikibox Person Emulator', tagline: 'Редактор карточек персоналий',
      example: 'Пример', reset: 'Новая', saveJson: 'Сохранить JSON', loadJson: 'Загрузить JSON',
      png: 'Экспорт PNG', wikitext: 'Викитекст', desktop: 'Компьютер', mobile: 'Телефон', article: 'Вид статьи',
      preview: 'Предпросмотр в реальном времени', confirmReset: 'Очистить все поля и начать с пустой карточки?',
      confirmExample: 'Заменить текущую карточку примером?',
      saved: 'Сохранено в этом браузере', quota: 'Хранилище браузера заполнено — изображения слишком велики для автосохранения. Используйте «Сохранить JSON».',
      loaded: 'Настройки загружены', badJson: 'Этот файл не является корректной конфигурацией.',
      pngDone: 'PNG экспортирован', pngFail: 'Не удалось экспортировать PNG. Внешние изображения могут блокировать экспорт — загрузите файл вместо ссылки.',
      copied: 'Скопировано в буфер обмена', copy: 'Копировать', download: 'Скачать .txt', close: 'Закрыть', template: 'Шаблон',
      tplEn: 'Infobox person (английский)', tplPt: 'Info/Biografia (португальский)',
      add: '+ Добавить', up: 'Выше', down: 'Ниже', remove: 'Удалить', upload: 'Загрузить…', clear: 'Очистить',
      urlPh: 'https://… ссылка на изображение', markupHint: "Поддерживается [[ссылка]], [[страница|текст]], '''жирный''', ''курсив'', [https://url текст] и переносы строк.",
      footer: 'Независимый визуальный эмулятор. Не связан ни с одной энциклопедией или фондом. Powered by Patheon Team.',
      s: {
        header: 'Имя и фото', names: 'Имена', birth: 'Рождение', death: 'Смерть', nation: 'Гражданство',
        career: 'Деятельность', education: 'Образование', family: 'Семья', awards: 'Награды и почести',
        signature: 'Автограф', links: 'Сайт и ссылки', custom: 'Дополнительные поля', look: 'Оформление'
      },
      f: {
        honorificPrefix: 'Почётный префикс', name: 'Отображаемое имя (вверху)', honorificSuffix: 'Почётный суффикс',
        'image.src': 'Фото', 'image.width': 'Ширина фото (px)', 'image.alt': 'Альтернативный текст', caption: 'Подпись',
        fullName: 'Полное имя', 'birth.name': 'Имя при рождении', otherNames: 'Другие / прежние / сценические имена', nicknames: 'Прозвища',
        birth: 'Дата рождения', 'birth.text': 'Или свободный текст (вместо даты)', 'birth.place': 'Место рождения',
        'death.enabled': 'Человек умер (показать поля «Смерть»)', death: 'Дата смерти', 'death.text': 'Или свободный текст (вместо даты)',
        'death.place': 'Место смерти', 'death.cause': 'Причина смерти', restingPlace: 'Место погребения',
        nationality: 'Национальность', citizenship: 'Гражданство',
        occupations: 'Род деятельности', yearsActive: 'Годы активности', employer: 'Работодатель', knownFor: 'Известен(а) как',
        notableWorks: 'Известные произведения', party: 'Партия', height: 'Рост',
        education: 'Образование', almaMater: 'Альма-матер',
        spouses: 'Супруги', partners: 'Партнёры', children: 'Дети (имена или число)', parents: 'Родители', relatives: 'Родственники',
        awards: 'Награды, почести и звания',
        'signature.src': 'Изображение автографа', 'signature.width': 'Ширина автографа (px)', 'signature.alt': 'Альтернативный текст автографа',
        websites: 'Официальный сайт, соцсети и внешние ссылки',
        custom: 'Доп. строки (команды, членство, разделы…)',
        'settings.width': 'Ширина карточки (em)', 'settings.aboveColor': 'Фон строки с именем', 'settings.headerColor': 'Фон заголовков разделов',
        'settings.listStyle': 'Стиль списка деятельности / «известен как»', 'settings.showAge': 'Вычислять возраст автоматически'
      },
      c: { v: 'Значение', institution: 'Учебное заведение', degree: 'Степень', year: 'Год', name: 'Имя', start: 'С', end: 'По',
        reason: 'Конец', relation: 'Родство', label: 'Подпись', url: 'https://…', value: 'Значение', type: 'Тип' },
      opt: { '': '—', div: 'развод', died: 'вдовство', sep: 'раздельно', ann: 'аннулирован', plainlist: 'По одному в строке', hlist: 'В строку ( · )',
        field: 'Строка', header: 'Заголовок раздела', day: 'День', month: 'Месяц', year: 'Год' }
    }
  };

  Object.keys(I).forEach(function (k) {
    I[k].example = function () { return exampleData(k); };
  });
  I.LANGS = [['pt', 'PT', 'Português'], ['en', 'EN', 'English'], ['es', 'ES', 'Español'], ['fr', 'FR', 'Français'], ['ru', 'RU', 'Русский']];
  window.WPE_I18N = I;
})();
