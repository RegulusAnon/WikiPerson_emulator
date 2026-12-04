/* Wikibox Person Emulator — editor application
 * Static, no build step. Powered by Patheon Team */
(function () {
  'use strict';

  var LANG = document.documentElement.getAttribute('data-ui') || 'en';
  var L = window.WPE_I18N[LANG], U = L.ui, R = window.WPE_RENDER;
  var KEY = 'wpe:person:v1';

  /* ---------- form schema ---------- */
  var S = [
    { id: 'header', open: true, fields: [
      { k: 'name', t: 'text', hint: true },
      { k: 'honorificPrefix', t: 'text' },
      { k: 'honorificSuffix', t: 'text' },
      { k: 'image.src', t: 'image', max: 800 },
      { k: 'image.width', t: 'number', min: 60, max: 400, step: 5 },
      { k: 'image.alt', t: 'text' },
      { k: 'caption', t: 'text' }
    ] },
    { id: 'names', fields: [
      { k: 'fullName', t: 'text' },
      { k: 'birth.name', t: 'text' },
      { k: 'otherNames', t: 'list', cols: [{ k: 'v' }] },
      { k: 'nicknames', t: 'list', cols: [{ k: 'v' }] }
    ] },
    { id: 'birth', fields: [
      { k: 'birth', t: 'date' },
      { k: 'birth.text', t: 'text' },
      { k: 'birth.place', t: 'text' }
    ] },
    { id: 'death', fields: [
      { k: 'death.enabled', t: 'check' },
      { k: 'death', t: 'date', dep: 'death.enabled' },
      { k: 'death.text', t: 'text', dep: 'death.enabled' },
      { k: 'death.place', t: 'text', dep: 'death.enabled' },
      { k: 'death.cause', t: 'text', dep: 'death.enabled' },
      { k: 'restingPlace', t: 'text', dep: 'death.enabled' }
    ] },
    { id: 'nation', fields: [
      { k: 'nationality', t: 'text' },
      { k: 'citizenship', t: 'text' }
    ] },
    { id: 'career', fields: [
      { k: 'occupations', t: 'list', cols: [{ k: 'v' }] },
      { k: 'yearsActive', t: 'text' },
      { k: 'employer', t: 'text' },
      { k: 'knownFor', t: 'list', cols: [{ k: 'v' }] },
      { k: 'notableWorks', t: 'list', cols: [{ k: 'v' }] },
      { k: 'party', t: 'text' },
      { k: 'height', t: 'text' }
    ] },
    { id: 'education', fields: [
      { k: 'education', t: 'list', cols: [{ k: 'institution' }, { k: 'degree', w: 'mid' }, { k: 'year', w: 'narrow' }] },
      { k: 'almaMater', t: 'list', cols: [{ k: 'v' }] }
    ] },
    { id: 'family', fields: [
      { k: 'spouses', t: 'list', cols: [{ k: 'name' }, { k: 'start', w: 'narrow' }, { k: 'end', w: 'narrow' }, { k: 'reason', t: 'select', w: 'mid', opts: ['', 'div', 'died', 'sep', 'ann'] }] },
      { k: 'partners', t: 'list', cols: [{ k: 'name' }, { k: 'start', w: 'narrow' }, { k: 'end', w: 'narrow' }] },
      { k: 'children', t: 'list', cols: [{ k: 'v' }] },
      { k: 'parents', t: 'list', cols: [{ k: 'v' }] },
      { k: 'relatives', t: 'list', cols: [{ k: 'name' }, { k: 'relation', w: 'mid' }] }
    ] },
    { id: 'awards', fields: [
      { k: 'awards', t: 'list', cols: [{ k: 'name' }, { k: 'year', w: 'narrow' }] }
    ] },
    { id: 'signature', fields: [
      { k: 'signature.src', t: 'image', max: 600 },
      { k: 'signature.width', t: 'number', min: 40, max: 300, step: 5 },
      { k: 'signature.alt', t: 'text' }
    ] },
    { id: 'links', fields: [
      { k: 'websites', t: 'list', cols: [{ k: 'label', w: 'mid' }, { k: 'url' }] }
    ] },
    { id: 'custom', fields: [
      { k: 'custom', t: 'list', cols: [{ k: 'type', t: 'select', w: 'mid', opts: ['field', 'header'] }, { k: 'label', w: 'mid' }, { k: 'value', t: 'textarea' }], def: { type: 'field' } }
    ] },
    { id: 'look', fields: [
      { k: 'settings.width', t: 'number', min: 14, max: 40, step: 0.5 },
      { k: 'settings.aboveColor', t: 'color' },
      { k: 'settings.headerColor', t: 'color' },
      { k: 'settings.listStyle', t: 'select', opts: ['plainlist', 'hlist'] },
      { k: 'settings.showAge', t: 'check' }
    ] }
  ];

  /* ---------- state ---------- */
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function getP(o, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); }
  function setP(o, p, v) {
    var ks = p.split('.'), a = o;
    for (var i = 0; i < ks.length - 1; i++) { if (a[ks[i]] == null) a[ks[i]] = {}; a = a[ks[i]]; }
    a[ks[ks.length - 1]] = v;
  }
  function load() {
    try { var raw = localStorage.getItem(KEY); return raw ? R.normalize(JSON.parse(raw)) : null; } catch (e) { return null; }
  }
  var state = load() || L.example();
  var view = 'desktop';
  var quotaWarned = false;

  var saveT;
  function save() {
    clearTimeout(saveT);
    saveT = setTimeout(function () {
      try { localStorage.setItem(KEY, JSON.stringify(state)); }
      catch (e) { if (!quotaWarned) { toast(U.quota); quotaWarned = true; } }
    }, 300);
  }

  /* ---------- DOM helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function el(tag, attrs) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'text') e.textContent = attrs[k];
      else if (k === 'on') Object.keys(attrs.on).forEach(function (ev) { e.addEventListener(ev, attrs.on[ev]); });
      else if (attrs[k] !== undefined && attrs[k] !== null && attrs[k] !== false) e.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    });
    for (var i = 2; i < arguments.length; i++) if (arguments[i]) e.append(arguments[i]);
    return e;
  }
  function btn(label, fn, cls, title) { return el('button', { type: 'button', class: 'btn ' + (cls || ''), title: title, text: label, on: { click: fn } }); }
  var toastT;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  /* ---------- rendering ---------- */
  var rT;
  function changed() { clearTimeout(rT); rT = setTimeout(render, 60); save(); }
  function render() {
    var stage = $('#preview');
    document.body.classList.toggle('wpe-mobile', view === 'mobile');
    var standalone = !state.settings.showArticle;
    stage.className = 'page' + (standalone ? ' standalone' : '');
    stage.innerHTML = '<div class="wpe-article' + (standalone ? ' wpe-standalone' : '') + '">' +
      (standalone ? R.infobox(state, L) : R.article(state, L)) + '</div>';
    stage.querySelectorAll('a.ib-link').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); }); });
    document.title = (R.plain(state.name) ? R.plain(state.name) + ' — ' : '') + U.title;
  }
  function updateDeps() {
    document.querySelectorAll('[data-dep]').forEach(function (f) {
      f.classList.toggle('hidden', !getP(state, f.getAttribute('data-dep')));
    });
  }

  /* ---------- controls ---------- */
  function readImage(file, maxW, cb) {
    var fr = new FileReader();
    fr.onload = function () {
      if (file.type === 'image/svg+xml' || file.type === 'image/gif') return cb(fr.result);
      var img = new Image();
      img.onload = function () {
        if (img.naturalWidth <= maxW) return cb(fr.result);
        var c = document.createElement('canvas'), sc = maxW / img.naturalWidth;
        c.width = maxW; c.height = Math.round(img.naturalHeight * sc);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        cb(c.toDataURL(file.type === 'image/jpeg' ? 'image/jpeg' : 'image/png', 0.9));
      };
      img.onerror = function () { cb(fr.result); };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }

  function control(f) {
    var v = getP(state, f.k);
    switch (f.t) {
      case 'text': {
        var i = el('input', { type: 'text', value: v || '' });
        i.addEventListener('input', function () { setP(state, f.k, i.value); changed(); });
        return i;
      }
      case 'number': {
        var n = el('input', { type: 'number', value: v, min: f.min, max: f.max, step: f.step || 1 });
        n.addEventListener('input', function () { setP(state, f.k, n.value === '' ? '' : Number(n.value)); changed(); });
        return n;
      }
      case 'check': {
        var c = el('input', { type: 'checkbox' }); c.checked = !!v;
        c.addEventListener('change', function () { setP(state, f.k, c.checked); updateDeps(); changed(); });
        return c;
      }
      case 'select': {
        var s = el('select');
        f.opts.forEach(function (o) { var op = el('option', { value: o, text: U.opt[o] || o }); if (o === v) op.selected = true; s.append(op); });
        s.addEventListener('change', function () { setP(state, f.k, s.value); changed(); });
        return s;
      }
      case 'color': {
        var wrap = el('div', { class: 'color-ctl' });
        var pick = el('input', { type: 'color', value: /^#[0-9a-f]{6}$/i.test(v) ? v : '#b0c4de' });
        var txt = el('input', { type: 'text', value: v || '', placeholder: '— (#b0c4de)' });
        pick.addEventListener('input', function () { txt.value = pick.value; setP(state, f.k, pick.value); changed(); });
        txt.addEventListener('input', function () { setP(state, f.k, txt.value.trim()); if (/^#[0-9a-f]{6}$/i.test(txt.value)) pick.value = txt.value; changed(); });
        wrap.append(pick, txt, btn('✕', function () { txt.value = ''; setP(state, f.k, ''); changed(); }, 'icon small', U.clear));
        return wrap;
      }
      case 'date': {
        var d = el('div', { class: 'date3' });
        var day = el('input', { type: 'number', min: 1, max: 31, placeholder: U.opt.day, value: getP(state, f.k + '.day') || '' });
        var mon = el('select');
        mon.append(el('option', { value: '', text: U.opt.month }));
        (L.monthsNom || L.months).forEach(function (m, idx) {
          var op = el('option', { value: String(idx + 1), text: m });
          if (String(getP(state, f.k + '.month')) === String(idx + 1)) op.selected = true;
          mon.append(op);
        });
        var yr = el('input', { type: 'number', placeholder: U.opt.year, value: getP(state, f.k + '.year') || '' });
        [[day, 'day'], [mon, 'month'], [yr, 'year']].forEach(function (p) {
          p[0].addEventListener(p[0].tagName === 'SELECT' ? 'change' : 'input', function () { setP(state, f.k + '.' + p[1], p[0].value); changed(); });
        });
        d.append(day, mon, yr);
        return d;
      }
      case 'image': {
        var box = el('div', { class: 'img-ctl' });
        var thumb = el('img', { class: 'thumb', alt: '' });
        var url = el('input', { type: 'text', placeholder: U.urlPh });
        var file = el('input', { type: 'file', accept: 'image/*', style: 'display:none' });
        function sync() {
          var val = getP(state, f.k) || '';
          url.value = /^data:/.test(val) ? '' : val;
          url.placeholder = /^data:/.test(val) ? '✓ ' + U.upload.replace('…', '') + ' (local)' : U.urlPh;
          thumb.src = val || R.PLACEHOLDER; thumb.style.opacity = val ? 1 : 0.4;
        }
        url.addEventListener('input', function () { setP(state, f.k, url.value.trim()); sync(); changed(); });
        file.addEventListener('change', function () {
          if (!file.files[0]) return;
          readImage(file.files[0], f.max || 800, function (data) { setP(state, f.k, data); sync(); changed(); file.value = ''; });
        });
        sync();
        box.append(el('div', { class: 'row' }, thumb, url), el('div', { class: 'row' },
          btn(U.upload, function () { file.click(); }, 'small'),
          btn(U.clear, function () { setP(state, f.k, ''); sync(); changed(); }, 'small danger'), file));
        return box;
      }
      case 'list': return listEditor(f);
    }
  }

  function listEditor(f) {
    var wrap = el('div', { class: 'list' });
    function arr() { var a = getP(state, f.k); if (!Array.isArray(a)) { a = []; setP(state, f.k, a); } return a; }
    function draw() {
      wrap.innerHTML = '';
      arr().forEach(function (item, i) {
        var r = el('div', { class: 'lrow' });
        f.cols.forEach(function (c) {
          var inp;
          if (c.t === 'select') {
            inp = el('select', { title: U.c[c.k] });
            c.opts.forEach(function (o) { var op = el('option', { value: o, text: U.opt[o] || o }); if ((item[c.k] || '') === o) op.selected = true; inp.append(op); });
            inp.addEventListener('change', function () { item[c.k] = inp.value; changed(); });
          } else if (c.t === 'textarea') {
            inp = el('textarea', { placeholder: U.c[c.k] || '', rows: 1 }); inp.value = item[c.k] || '';
            inp.style.minHeight = '32px';
            inp.addEventListener('input', function () { item[c.k] = inp.value; changed(); });
          } else {
            inp = el('input', { type: 'text', placeholder: U.c[c.k] || '', value: item[c.k] || '' });
            inp.addEventListener('input', function () { item[c.k] = inp.value; changed(); });
          }
          if (c.w) inp.classList.add('c-' + c.w);
          r.append(inp);
        });
        var a = arr();
        r.append(el('div', { class: 'btns' },
          btn('↑', function () { if (i > 0) { a.splice(i - 1, 0, a.splice(i, 1)[0]); draw(); changed(); } }, 'icon small', U.up),
          btn('↓', function () { if (i < a.length - 1) { a.splice(i + 1, 0, a.splice(i, 1)[0]); draw(); changed(); } }, 'icon small', U.down),
          btn('✕', function () { a.splice(i, 1); draw(); changed(); }, 'icon small danger', U.remove)));
        wrap.append(r);
      });
      wrap.append(btn(U.add, function () {
        var o = {}; f.cols.forEach(function (c) { o[c.k] = ''; });
        if (f.def) Object.keys(f.def).forEach(function (k) { o[k] = f.def[k]; });
        arr().push(o); draw(); changed();
        var ins = wrap.querySelectorAll('.lrow'); var last = ins[ins.length - 1];
        if (last) { var fi = last.querySelector('input,textarea'); if (fi) fi.focus(); }
      }, 'small add'));
    }
    draw();
    return wrap;
  }

  function buildForm() {
    var ed = $('#editor');
    var openState = {};
    ed.querySelectorAll('details.sec').forEach(function (d) { openState[d.getAttribute('data-id')] = d.open; });
    ed.innerHTML = '';
    S.forEach(function (sec) {
      var body = el('div', { class: 'sec-body' });
      sec.fields.forEach(function (f) {
        var id = 'f-' + f.k.replace(/\./g, '-');
        var ctl = control(f);
        if (ctl.tagName === 'INPUT' || ctl.tagName === 'SELECT') ctl.id = id;
        var lab = el('label', { for: id, text: U.f[f.k] || f.k });
        var fd = el('div', { class: 'field' + (f.t === 'check' ? ' check' : ''), 'data-dep': f.dep });
        fd.append(lab, ctl);
        if (f.hint) fd.append(el('div', { class: 'hint', text: U.markupHint }));
        body.append(fd);
      });
      var d = el('details', { class: 'sec', 'data-id': sec.id }, el('summary', { text: U.s[sec.id] }), body);
      d.open = sec.id in openState ? openState[sec.id] : !!sec.open;
      ed.append(d);
    });
    ed.append(el('p', { class: 'hint', style: 'padding:6px 2px', text: U.markupHint }));
    updateDeps();
  }

  /* ---------- actions ---------- */
  function slug() { return (R.plain(state.name) || 'wikibox').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'wikibox'; }
  function download(name, data, type) {
    var blob = data instanceof Blob ? data : new Blob([data], { type: type || 'text/plain;charset=utf-8' });
    var a = el('a', { href: URL.createObjectURL(blob), download: name });
    document.body.append(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }
  function replaceState(s) {
    state = R.normalize(s);
    $('#art-toggle').checked = state.settings.showArticle !== false;
    buildForm(); render(); save();
  }

  function exportPng() {
    var box = $('#wpe-infobox');
    if (!box || !window.html2canvas) { toast(U.pngFail); return; }
    var imgs = Array.prototype.slice.call(box.querySelectorAll('img'));
    Promise.all(imgs.map(function (im) { return im.complete ? 0 : new Promise(function (r) { im.onload = im.onerror = r; }); }))
      .then(function () {
        return window.html2canvas(box, { scale: Math.max(2, window.devicePixelRatio || 1), backgroundColor: null, useCORS: true, logging: false });
      })
      .then(function (canvas) {
        canvas.toBlob(function (b) {
          if (!b) { toast(U.pngFail); return; }
          download(slug() + '-infobox.png', b); toast(U.pngDone);
        }, 'image/png');
      })
      .catch(function (e) { console.error(e); toast(U.pngFail); });
  }

  function openWikitext() {
    var m = $('#wt-modal'), ta = $('#wt-text'), sel = $('#wt-tpl');
    function gen() { ta.value = R.wikitext(state, sel.value, window.WPE_I18N[sel.value]); }
    sel.onchange = gen;
    if (!sel.dataset.init) { sel.value = LANG === 'pt' ? 'pt' : 'en'; sel.dataset.init = '1'; }
    gen(); m.classList.add('open'); ta.focus(); ta.setSelectionRange(0, 0);
  }

  function bindTop() {
    $('#t-example').textContent = U.example;
    $('#t-reset').textContent = U.reset;
    $('#t-save').textContent = U.saveJson;
    $('#t-load').textContent = U.loadJson;
    $('#t-png').textContent = U.png;
    $('#t-wiki').textContent = U.wikitext;
    $('#brand-title').textContent = U.title;
    $('#brand-tag').textContent = U.tagline;
    $('#stage-title').textContent = U.preview;
    $('#v-desktop').textContent = U.desktop;
    $('#v-mobile').textContent = U.mobile;
    $('#art-label').textContent = U.article;
    $('#foot').textContent = U.footer;
    $('#wt-title').textContent = U.wikitext;
    $('#wt-tpl-label').textContent = U.template;
    $('#wt-tpl').innerHTML = '<option value="en">' + U.tplEn + '</option><option value="pt">' + U.tplPt + '</option>';
    $('#wt-copy').textContent = U.copy;
    $('#wt-dl').textContent = U.download;
    $('#wt-close').textContent = U.close;

    $('#t-example').onclick = function () { if (confirm(U.confirmExample)) replaceState(L.example()); };
    $('#t-reset').onclick = function () { if (confirm(U.confirmReset)) replaceState(R.blank()); };
    $('#t-save').onclick = function () { download(slug() + '.wikibox.json', JSON.stringify(state, null, 2), 'application/json'); };
    var fileIn = $('#t-file');
    $('#t-load').onclick = function () { fileIn.click(); };
    fileIn.onchange = function () {
      var f = fileIn.files[0]; if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        try {
          var obj = JSON.parse(fr.result);
          if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw 0;
          replaceState(obj); toast(U.loaded);
        } catch (e) { toast(U.badJson); }
        fileIn.value = '';
      };
      fr.readAsText(f);
    };
    $('#t-png').onclick = exportPng;
    $('#t-wiki').onclick = openWikitext;

    $('#v-desktop').onclick = function () { view = 'desktop'; this.classList.add('on'); $('#v-mobile').classList.remove('on'); render(); };
    $('#v-mobile').onclick = function () { view = 'mobile'; this.classList.add('on'); $('#v-desktop').classList.remove('on'); render(); };
    var art = $('#art-toggle'); art.checked = state.settings.showArticle !== false;
    art.onchange = function () { state.settings.showArticle = art.checked; changed(); };

    var m = $('#wt-modal');
    $('#wt-close').onclick = function () { m.classList.remove('open'); };
    m.addEventListener('click', function (e) { if (e.target === m) m.classList.remove('open'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') m.classList.remove('open'); });
    $('#wt-copy').onclick = function () {
      var ta = $('#wt-text');
      (navigator.clipboard ? navigator.clipboard.writeText(ta.value) : Promise.reject())
        .catch(function () { ta.select(); document.execCommand('copy'); })
        .then(function () { toast(U.copied); });
    };
    $('#wt-dl').onclick = function () { download(slug() + '.wikitext.txt', $('#wt-text').value); };
  }

  try { localStorage.setItem('wpe:lang', LANG); } catch (e) { /* ignore */ }
  bindTop();
  buildForm();
  render();
  // refresh "age" once a day if the tab stays open
  setInterval(render, 6 * 3600 * 1000);
})();
