/* Wikibox Person Emulator — i18n (UI strings, infobox labels, date formats, examples)
 * Powered by Patheon Team */
(function () {
  'use strict';

  var SIG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="90" viewBox="0 0 300 90">' +
    '<path d="M12 62c18-40 30-52 34-40s-14 44-6 46 22-40 32-38-6 30 4 30 18-26 26-24-4 22 6 22 20-30 30-26-10 24 2 24 26-20 34-16 4 14 16 12 30-18 40-14 14 10 32 6 30-8 34-10" fill="none" stroke="#1a1a2e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M40 76c60-6 150-10 230-14" fill="none" stroke="#1a1a2e" stroke-width="1.6" stroke-linecap="round"/></svg>');

  function exampleData(lang) {
    var pt = lang === 'pt';
    return {
      v: 1,
      settings: { listStyle: 'plainlist', aboveColor: '', headerColor: '', width: 22, showAge: true, showArticle: true },
      honorificPrefix: '',
      name: 'Helena Vasconcelos',
      honorificSuffix: '',
      image: { src: '', width: 220, alt: pt ? 'Retrato de Helena Vasconcelos' : 'Portrait of Helena Vasconcelos' },
      caption: pt ? 'Vasconcelos em 2019' : 'Vasconcelos in 2019',
      fullName: 'Helena Maria Vasconcelos Ribeiro',
      birth: { name: 'Helena Maria Vasconcelos', day: '14', month: '3', year: '1962', text: '', place: pt ? '[[Porto Alegre]], [[Rio Grande do Sul]], Brasil' : '[[Porto Alegre]], [[Rio Grande do Sul]], Brazil' },
      death: { enabled: false, day: '', month: '', year: '', text: '', place: '', cause: '' },
      restingPlace: '',
      otherNames: [{ v: 'Lena Vasconcelos' }],
      nicknames: [{ v: pt ? '"A Dama dos Quarks"' : '"The Quark Lady"' }],
      nationality: pt ? 'Brasileira' : 'Brazilian',
      citizenship: pt ? 'Brasil · Portugal' : 'Brazil · Portugal',
      education: [
        { institution: pt ? '[[Universidade Federal do Rio Grande do Sul]]' : '[[Federal University of Rio Grande do Sul]]', degree: pt ? 'Bacharelado' : 'BSc', year: '1984' },
        { institution: pt ? '[[Universidade de Cambridge]]' : '[[University of Cambridge]]', degree: pt ? 'Doutorado' : 'PhD', year: '1991' }
      ],
      almaMater: [],
      occupations: pt ? [{ v: 'Física' }, { v: 'divulgadora científica' }, { v: 'escritora' }] : [{ v: 'Physicist' }, { v: 'science communicator' }, { v: 'author' }],
      yearsActive: pt ? '1987–presente' : '1987–present',
      employer: pt ? '[[Instituto Austral de Física]]' : '[[Austral Institute of Physics]]',
      knownFor: pt ? [{ v: '[[Efeito Vasconcelos–Ribeiro]]' }, { v: "''[[O Universo em Miniatura]]''" }] : [{ v: '[[Vasconcelos–Ribeiro effect]]' }, { v: "''[[The Universe in Miniature]]''" }],
      notableWorks: [],
      height: '1,68 m',
      party: '',
      spouses: [{ name: '[[Marco Ribeiro]]', start: '1990', end: '2004', reason: 'div' }],
      partners: [],
      children: [{ v: '2' }],
      parents: [{ v: 'Antônio Vasconcelos' }, { v: 'Lúcia Vasconcelos' }],
      relatives: [{ name: 'Pedro Vasconcelos', relation: pt ? 'irmão' : 'brother' }],
      awards: pt ? [{ name: '[[Prêmio Lúmen de Física]]', year: '2009' }, { name: '[[Medalha Austral de Divulgação]]', year: '2016' }]
                 : [{ name: '[[Lumen Prize in Physics]]', year: '2009' }, { name: '[[Austral Medal for Science Outreach]]', year: '2016' }],
      custom: pt ? [
        { type: 'header', label: 'Carreira científica', value: '' },
        { type: 'field', label: 'Área', value: '[[Física de partículas]]' },
        { type: 'field', label: 'Instituições', value: '[[Instituto Austral de Física]]\n[[CERN]]' },
        { type: 'field', label: 'Orientador(a)', value: 'Arthur Whitmore' }
      ] : [
        { type: 'header', label: 'Scientific career', value: '' },
        { type: 'field', label: 'Fields', value: '[[Particle physics]]' },
        { type: 'field', label: 'Institutions', value: '[[Austral Institute of Physics]]\n[[CERN]]' },
        { type: 'field', label: 'Doctoral advisor', value: 'Arthur Whitmore' }
      ],
      signature: { src: SIG, width: 150, alt: '' },
      websites: [{ label: '', url: 'https://example.org' }]
    };
  }

  var months_en = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var months_pt = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

  window.WPE_I18N = {
    en: {
      months: months_en,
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
        lead: function (o) {
          var art = /^[aeiou]/i.test(o.desc) ? 'an' : 'a';
          var life = o.dead ? '(' + (o.bd || '?') + ' – ' + (o.dd || '?') + ')' : (o.bd ? '(born ' + o.bd + ')' : '');
          return '<b>' + o.name + '</b> ' + life + ' ' + (o.dead ? 'was' : 'is') + (o.desc ? ' ' + art + ' ' + o.desc : '') + '.';
        },
        h2: 'Early life and education',
        p: 'This is placeholder article text, shown only to preview how the infobox sits beside the body of a biography page. Edit the fields on the left and the box on the right updates instantly. Nothing here is real information about any person.'
      },
      ui: {
        title: 'Wikibox Person Emulator',
        tagline: 'Biography infobox editor',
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
        c: {
          v: 'Value', institution: 'Institution', degree: 'Degree', year: 'Year', name: 'Name', start: 'From', end: 'To',
          reason: 'End', relation: 'Relation', label: 'Label', url: 'https://…', value: 'Value', type: 'Type'
        },
        opt: {
          '': '—', div: 'divorced', died: 'died', sep: 'separated', ann: 'annulled', plainlist: 'One per line', hlist: 'Inline ( · )',
          field: 'Row', header: 'Section header', day: 'Day', month: 'Month', year: 'Year'
        }
      },
      example: function () { return exampleData('en'); }
    },

    pt: {
      months: months_pt,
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
        lead: function (o) {
          var life = o.dead ? '(' + (o.bd || '?') + ' – ' + (o.dd || '?') + ')' : (o.bd ? '(' + o.bd + ')' : '');
          return '<b>' + o.name + '</b> ' + life + ' ' + (o.dead ? 'foi' : 'é') + (o.desc ? ' ' + o.desc : '') + '.';
        },
        h2: 'Biografia',
        p: 'Este é um texto de artigo de demonstração, exibido apenas para mostrar como a caixa de informações se posiciona ao lado do corpo de uma página biográfica. Edite os campos à esquerda e a caixa à direita é atualizada na hora. Nada aqui é informação real sobre qualquer pessoa.'
      },
      ui: {
        title: 'Wikibox Person Emulator',
        tagline: 'Editor de caixas de biografia',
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
        c: {
          v: 'Valor', institution: 'Instituição', degree: 'Título', year: 'Ano', name: 'Nome', start: 'De', end: 'Até',
          reason: 'Fim', relation: 'Parentesco', label: 'Rótulo', url: 'https://…', value: 'Valor', type: 'Tipo'
        },
        opt: {
          '': '—', div: 'divórcio', died: 'viuvez', sep: 'separação', ann: 'anulação', plainlist: 'Um por linha', hlist: 'Em linha ( · )',
          field: 'Linha', header: 'Cabeçalho de seção', day: 'Dia', month: 'Mês', year: 'Ano'
        }
      },
      example: function () { return exampleData('pt'); }
    }
  };
})();
