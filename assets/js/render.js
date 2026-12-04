/* Wikibox Person Emulator — infobox renderer + wikitext generator
 * Pure functions: state in, HTML / wikitext out. Powered by Patheon Team */
(function () {
  'use strict';

  var PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="220" height="275" viewBox="0 0 220 275">' +
    '<rect width="220" height="275" fill="#c8ccd1"/>' +
    '<circle cx="110" cy="105" r="48" fill="#eaecf0"/>' +
    '<path d="M22 275c4-62 42-98 88-98s84 36 88 98z" fill="#eaecf0"/></svg>');

  function blank() {
    return {
      v: 1,
      settings: { listStyle: 'plainlist', aboveColor: '', headerColor: '', width: 22, showAge: true, showArticle: true },
      honorificPrefix: '', name: '', honorificSuffix: '',
      image: { src: '', width: 220, alt: '' }, caption: '',
      fullName: '',
      birth: { name: '', day: '', month: '', year: '', text: '', place: '' },
      death: { enabled: false, day: '', month: '', year: '', text: '', place: '', cause: '' },
      restingPlace: '', otherNames: [], nicknames: [], nationality: '', citizenship: '',
      education: [], almaMater: [], occupations: [], yearsActive: '', employer: '',
      knownFor: [], notableWorks: [], height: '', party: '',
      spouses: [], partners: [], children: [], parents: [], relatives: [], awards: [],
      custom: [], signature: { src: '', width: 150, alt: '' }, websites: []
    };
  }

  /* Fill any missing keys of `obj` from `base` (used when loading older / partial JSON). */
  function normalize(obj) {
    var base = blank();
    (function fill(b, o) {
      Object.keys(b).forEach(function (k) {
        if (o[k] === undefined || o[k] === null || typeof o[k] !== typeof b[k] || Array.isArray(b[k]) !== Array.isArray(o[k])) o[k] = b[k];
        else if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k])) fill(b[k], o[k]);
      });
    })(base, obj);
    return obj;
  }

  /* ---------- text helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function escAttr(s) { return esc(s).replace(/'/g, '&#39;'); }

  /* Minimal wiki markup → HTML */
  function markup(s) {
    if (s == null) return '';
    s = String(s).trim();
    if (!s) return '';
    var h = esc(s);
    h = h.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, function (m, a, b) {
      return '<a class="ib-link" title="' + a.replace(/'/g, '&#39;') + '">' + (b || a) + '</a>';
    });
    h = h.replace(/\[(https?:\/\/[^\s\]]+)(?:\s+([^\]]+))?\]/g, function (m, u, t) {
      return '<a class="ib-ext" href="' + u + '" target="_blank" rel="noopener">' + (t || u) + '</a>';
    });
    h = h.replace(/'''(.+?)'''/g, '<b>$1</b>').replace(/''(.+?)''/g, '<i>$1</i>');
    return h.replace(/\r?\n/g, '<br>');
  }
  function plain(s) {
    return String(s || '').replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, '$1')
      .replace(/\[https?:\/\/\S+\s+([^\]]+)\]/g, '$1').replace(/'{2,3}/g, '').trim();
  }
  function vals(arr, key) {
    return (arr || []).map(function (x) { return (x && x[key || 'v'] || '').trim(); }).filter(Boolean);
  }
  function pick(label, n) { return Array.isArray(label) ? label[n > 1 ? 1 : 0] : label; }

  /* ---------- dates ---------- */
  function mk(y, m, d) { var x = new Date(2000, 0, 1); x.setFullYear(y, m, d); x.setHours(0, 0, 0, 0); return x; }
  function parts(o) {
    var y = parseInt(o.year, 10), m = parseInt(o.month, 10), d = parseInt(o.day, 10);
    y = isNaN(y) ? null : y;
    m = (y !== null && m >= 1 && m <= 12) ? m : null;
    d = (m !== null && d >= 1 && d <= mk(y, m, 0).getDate()) ? d : null;
    return { y: y, m: m, d: d };
  }
  function fmtDate(p, L) {
    if (p.y === null) return '';
    if (p.m && p.d) return L.fmt.full(p.d, L.months[p.m - 1], p.y);
    if (p.m) return L.fmt.my(L.months[p.m - 1], p.y);
    return String(p.y);
  }
  function bounds(p) {
    var lo = mk(p.y, (p.m || 1) - 1, p.d || 1);
    var hm = p.m || 12, hd = p.d || mk(p.y, hm, 0).getDate();
    return [lo, mk(p.y, hm - 1, hd)];
  }
  function ageAt(b, r) {
    var a = r.getFullYear() - b.getFullYear();
    if (r.getMonth() < b.getMonth() || (r.getMonth() === b.getMonth() && r.getDate() < b.getDate())) a--;
    return a;
  }
  /* Age (or range "75–76") between birth parts and ref parts (null = today) */
  function ageStr(bp, rp) {
    if (bp.y === null) return null;
    var b = bounds(bp), r;
    if (rp) { if (rp.y === null) return null; r = bounds(rp); } else { var t = new Date(); t.setHours(0, 0, 0, 0); r = [t, t]; }
    var min = ageAt(b[1], r[0]), max = ageAt(b[0], r[1]);
    if (min < 0 || max > 150) return null;
    return min === max ? String(min) : min + '–' + max;
  }

  /* ---------- infobox HTML ---------- */
  function row(label, html) {
    return html ? '<tr><th scope="row" class="infobox-label">' + label + '</th><td class="infobox-data">' + html + '</td></tr>' : '';
  }
  function list(items, style) {
    items = items.filter(Boolean);
    if (!items.length) return '';
    if (items.length === 1) return items[0];
    var lis = items.map(function (i) { return '<li>' + i + '</li>'; }).join('');
    return '<div class="' + (style === 'hlist' ? 'hlist' : 'plainlist') + '"><ul>' + lis + '</ul></div>';
  }
  function safeColor(c) { return /^#[0-9a-f]{3,8}$/i.test(c || '') || /^[a-z]{3,20}$/i.test(c || '') ? c : ''; }
  function safeUrl(u) {
    u = String(u || '').trim();
    if (!u) return '';
    if (/^data:image\//i.test(u) || /^https?:\/\//i.test(u) || /^(\.{0,2}\/|[\w-]+\.(png|jpe?g|gif|svg|webp)$)/i.test(u)) return u;
    if (/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(u)) return 'https://' + u;
    return '';
  }

  function spouseText(s, L, partner) {
    var name = markup(s.name);
    if (!name) return '';
    var st = (s.start || '').trim(), en = (s.end || '').trim(), bits = [];
    if (partner) {
      if (st) return name + ' <span class="nowrap">(' + esc(st) + '–' + (en ? esc(en) : L.fmt.present) + ')</span>';
      return name;
    }
    if (st) bits.push(L.fmt.married + '&nbsp;' + esc(st));
    if (en) bits.push((s.reason && L.fmt.reasons[s.reason] ? L.fmt.reasons[s.reason] : (st ? '' : L.fmt.married)) + '&nbsp;' + esc(en));
    else if (s.reason && L.fmt.reasons[s.reason]) bits.push(L.fmt.reasons[s.reason]);
    return bits.length ? name + ' <span class="nowrap">(' + bits.join('; ').replace(/^&nbsp;/, '') + ')</span>' : name;
  }

  function infobox(s, L) {
    var ib = L.ib, set = s.settings || {}, out = [];
    var width = Math.min(40, Math.max(14, parseFloat(set.width) || 22));
    var hc = safeColor(set.headerColor), ac = safeColor(set.aboveColor);

    // Above (name)
    var above = '';
    if (s.honorificPrefix) above += '<div class="honorific-prefix">' + markup(s.honorificPrefix) + '</div>';
    above += '<div class="fn">' + (markup(s.name) || '&nbsp;') + '</div>';
    if (s.honorificSuffix) above += '<div class="honorific-suffix">' + markup(s.honorificSuffix) + '</div>';
    out.push('<tr><th colspan="2" class="infobox-above"' + (ac ? ' style="background-color:' + ac + '"' : '') + '>' + above + '</th></tr>');

    // Image
    var img = safeUrl(s.image && s.image.src) || PLACEHOLDER;
    var iw = Math.min(400, Math.max(60, parseInt(s.image && s.image.width, 10) || 220));
    out.push('<tr><td colspan="2" class="infobox-image"><span class="ib-img"><img src="' + escAttr(img) + '" alt="' + escAttr(s.image && s.image.alt) +
      '" style="width:' + iw + 'px" crossorigin="anonymous"></span>' +
      (s.caption ? '<div class="infobox-caption">' + markup(s.caption) + '</div>' : '') + '</td></tr>');

    // Born / Died
    var dead = !!(s.death && s.death.enabled);
    var bp = parts(s.birth), dp = dead ? parts(s.death) : null;
    var bdate = s.birth.text ? markup(s.birth.text) : fmtDate(bp, L);
    if (!s.birth.text && !dead && set.showAge && bp.y !== null) {
      var a = ageStr(bp, null);
      if (a !== null) bdate += ' <span class="noprint nowrap">(' + L.fmt.age(a) + ')</span>';
    }
    var born = [s.birth.name ? '<div class="nickname">' + markup(s.birth.name) + '</div>' : '', bdate, markup(s.birth.place)].filter(Boolean);
    // birth name is a block div: avoid double break after it
    out.push(row(ib.born, born.join('<br>').replace('</div><br>', '</div>')));

    if (dead) {
      var ddate = s.death.text ? markup(s.death.text) : fmtDate(dp, L);
      if (!s.death.text && !s.birth.text && set.showAge && dp.y !== null) {
        var ad = ageStr(bp, dp);
        if (ad !== null) ddate += ' <span class="nowrap">(' + L.fmt.aged(ad) + ')</span>';
      }
      out.push(row(ib.died, [ddate, markup(s.death.place)].filter(Boolean).join('<br>')));
      out.push(row(ib.deathCause, markup(s.death.cause)));
      out.push(row(ib.restingPlace, markup(s.restingPlace)));
    }

    out.push(row(ib.fullName, markup(s.fullName)));
    var on = vals(s.otherNames).map(markup);
    out.push(row(ib.otherNames, list(on)));
    var nn = vals(s.nicknames).map(markup);
    out.push(row(pick(ib.nicknames, nn.length), list(nn)));
    out.push(row(ib.nationality, markup(s.nationality)));
    out.push(row(ib.citizenship, markup(s.citizenship)));

    var edu = (s.education || []).map(function (e) {
      var inst = markup(e.institution);
      var extra = [e.degree, e.year].map(function (x) { return (x || '').trim(); }).filter(Boolean).map(markup).join(', ');
      return inst ? inst + (extra ? ' (' + extra + ')' : '') : '';
    });
    out.push(row(ib.education, list(edu)));
    out.push(row(ib.almaMater, list(vals(s.almaMater).map(markup))));

    var occ = vals(s.occupations).map(markup);
    out.push(row(pick(ib.occupations, occ.length), list(occ, set.listStyle)));
    out.push(row(ib.yearsActive, markup(s.yearsActive)));
    out.push(row(ib.employer, markup(s.employer)));
    out.push(row(ib.knownFor, list(vals(s.knownFor).map(markup), set.listStyle)));
    var nw = vals(s.notableWorks).map(markup);
    out.push(row(pick(ib.notableWorks, nw.length), list(nw)));
    out.push(row(ib.height, markup(s.height)));
    out.push(row(ib.party, markup(s.party)));

    var sp = (s.spouses || []).map(function (x) { return spouseText(x, L, false); }).filter(Boolean);
    out.push(row(pick(ib.spouses, sp.length), list(sp)));
    var pa = (s.partners || []).map(function (x) { return spouseText(x, L, true); }).filter(Boolean);
    out.push(row(pick(ib.partners, pa.length), list(pa)));
    out.push(row(ib.children, list(vals(s.children).map(markup))));
    var par = vals(s.parents).map(markup);
    out.push(row(pick(ib.parents, par.length), list(par)));
    var rel = (s.relatives || []).map(function (r) {
      var n = markup(r.name);
      return n ? n + (r.relation && r.relation.trim() ? ' (' + markup(r.relation) + ')' : '') : '';
    });
    out.push(row(ib.relatives, list(rel)));
    var aw = (s.awards || []).map(function (r) {
      var n = markup(r.name);
      return n ? n + (r.year && r.year.trim() ? ' (' + markup(r.year) + ')' : '') : '';
    });
    out.push(row(ib.awards, list(aw)));

    var web = (s.websites || []).map(function (w) {
      var u = safeUrl(w.url);
      if (!u || /^data:/i.test(u)) return '';
      var t = (w.label || '').trim() || u.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
      return '<span class="url"><a class="ib-ext" href="' + escAttr(u) + '" target="_blank" rel="noopener">' + esc(t) + '</a></span>';
    });
    out.push(row(ib.website, list(web)));

    // Custom rows / sections
    (s.custom || []).forEach(function (c) {
      if (c.type === 'header') {
        if ((c.label || '').trim()) out.push('<tr><th colspan="2" class="infobox-header"' + (hc ? ' style="background-color:' + hc + '"' : '') + '>' + markup(c.label) + '</th></tr>');
      } else if ((c.label || '').trim() && (c.value || '').trim()) {
        out.push(row(markup(c.label), markup(c.value)));
      } else if ((c.value || '').trim()) {
        out.push('<tr><td colspan="2" class="infobox-full-data">' + markup(c.value) + '</td></tr>');
      }
    });

    // Signature
    var sig = safeUrl(s.signature && s.signature.src);
    if (sig) {
      var sw = Math.min(300, Math.max(40, parseInt(s.signature.width, 10) || 150));
      out.push('<tr><th colspan="2" class="infobox-header"' + (hc ? ' style="background-color:' + hc + '"' : '') + '>' + ib.signature + '</th></tr>');
      out.push('<tr><td colspan="2" class="infobox-full-data"><img class="ib-sig" src="' + escAttr(sig) + '" alt="' + escAttr(s.signature.alt) + '" style="width:' + sw + 'px" crossorigin="anonymous"></td></tr>');
    }

    return '<table id="wpe-infobox" class="infobox biography vcard" style="width:' + width + 'em"><tbody>' + out.join('') + '</tbody></table>';
  }

  function article(s, L) {
    var dead = !!(s.death && s.death.enabled);
    var bd = s.birth.text ? plain(s.birth.text) : fmtDate(parts(s.birth), L);
    var dd = dead ? (s.death.text ? plain(s.death.text) : fmtDate(parts(s.death), L)) : '';
    var occ = vals(s.occupations).map(plain);
    var joinWord = L === window.WPE_I18N.pt ? ' e ' : ' and ';
    var occStr = occ.length > 1 ? occ.slice(0, -1).join(', ') + joinWord + occ[occ.length - 1] : (occ[0] || '');
    var nat = plain(s.nationality);
    var desc = L === window.WPE_I18N.pt ? [occStr.charAt(0).toLowerCase() + occStr.slice(1), nat.toLowerCase()].filter(Boolean).join(' ')
                                        : [nat, occStr ? occStr.charAt(0).toLowerCase() + occStr.slice(1) : ''].filter(Boolean).join(' ');
    var name = esc(plain(s.name)) || '…';
    var lead = L.article.lead({ name: name, bd: esc(bd), dd: esc(dd), dead: dead, desc: esc(desc) }).replace(/\s+/g, ' ').replace(' .', '.');
    return '<h1 class="wpe-title">' + name + '</h1><div class="wpe-body">' + infobox(s, L) +
      '<p>' + lead + ' ' + esc(L.article.p) + '</p><p>' + esc(L.article.p) + '</p>' +
      '<h2 class="wpe-h2">' + esc(L.article.h2) + '</h2><p>' + esc(L.article.p) + '</p><p>' + esc(L.article.p) + '</p><p>' + esc(L.article.p) + '</p></div>';
  }

  /* ---------- wikitext ---------- */
  function pipes(s) {
    return String(s || '').split(/(\[\[[^\]]*\]\]|\{\{[^}]*\}\})/).map(function (p, i) {
      return i % 2 ? p : p.replace(/\|/g, '{{!}}');
    }).join('').replace(/\r?\n/g, '<br />').trim();
  }
  function fileName(src) {
    if (!src) return '';
    if (/^data:/i.test(src)) return '';
    try {
      var f = decodeURIComponent(new URL(src, 'https://x.invalid/').pathname.split('/').pop() || '');
      return f.replace(/^\d+px-/, '').replace(/\.(png|jpe?g|gif|svg|webp)\.png$/i, '.$1');
    } catch (e) { return src; }
  }
  function wList(items, style, tpl) {
    items = items.filter(Boolean);
    if (!items.length) return '';
    if (items.length === 1) return items[0];
    if (tpl === 'pt') return items.join('<br />');
    if (style === 'hlist') return '{{hlist|' + items.join('|') + '}}';
    return '{{plainlist|\n* ' + items.join('\n* ') + '\n}}';
  }

  function wikitext(s, tpl, L) {
    var pt = tpl === 'pt', P = [], extra = [];
    var set = s.settings || {};
    function add(k, v) { if (v !== undefined && v !== null && String(v).trim() !== '') P.push([k, String(v)]); }
    var dead = !!(s.death && s.death.enabled);
    var bp = parts(s.birth), dp = dead ? parts(s.death) : { y: null };
    var occStyle = set.listStyle;

    add(pt ? 'nome' : 'name', pipes(s.name));
    if (!pt) { add('honorific_prefix', pipes(s.honorificPrefix)); add('honorific_suffix', pipes(s.honorificSuffix)); }
    var src = s.image && s.image.src;
    var fn = fileName(src);
    if (src && !fn) fn = (pt ? 'Exemplo.jpg' : 'Example.jpg') + ' <!-- ' + (pt ? 'imagem enviada localmente: carregue o arquivo e substitua o nome' : 'locally uploaded image: upload the file and replace this name') + ' -->';
    add(pt ? 'imagem' : 'image', fn);
    if (s.image && parseInt(s.image.width, 10) && parseInt(s.image.width, 10) !== 220) add(pt ? 'imagem_tamanho' : 'image_size', parseInt(s.image.width, 10) + 'px');
    if (!pt) add('alt', pipes(s.image && s.image.alt));
    add(pt ? 'legenda' : 'caption', pipes(s.caption));
    if (pt) add('nome_completo', pipes(s.fullName));
    add(pt ? 'nome_nascimento' : 'birth_name', pipes(s.birth.name));

    // birth date
    var bd = '';
    if (s.birth.text) bd = pipes(s.birth.text);
    else if (bp.y !== null) {
      if (pt) {
        if (bp.d && !dead) bd = '{{dni|' + bp.d + '|' + bp.m + '|' + bp.y + '|si}}';
        else bd = fmtDate(bp, L);
      } else if (!dead) {
        if (bp.d) bd = '{{birth date and age|' + bp.y + '|' + bp.m + '|' + bp.d + '}}';
        else bd = '{{birth year and age|' + bp.y + (bp.m ? '|' + bp.m : '') + '}}';
      } else {
        bd = bp.d ? '{{birth date|' + bp.y + '|' + bp.m + '|' + bp.d + '}}' : fmtDate(bp, L);
      }
    }
    add(pt ? 'nascimento_data' : 'birth_date', bd);
    add(pt ? 'nascimento_local' : 'birth_place', pipes(s.birth.place));

    if (dead) {
      var dd = '';
      if (s.death.text) dd = pipes(s.death.text);
      else if (dp.y !== null) {
        if (pt) dd = (dp.d && bp.d) ? '{{morte|' + dp.d + '|' + dp.m + '|' + dp.y + '|' + bp.d + '|' + bp.m + '|' + bp.y + '}}' : fmtDate(dp, L);
        else if (dp.d && bp.d) dd = '{{death date and age|' + dp.y + '|' + dp.m + '|' + dp.d + '|' + bp.y + '|' + bp.m + '|' + bp.d + '}}';
        else if (bp.y !== null && !s.birth.text) dd = '{{death year and age|' + dp.y + '|' + bp.y + (dp.m ? '|' + dp.m : '') + '}}';
        else dd = fmtDate(dp, L);
      }
      add(pt ? 'morte_data' : 'death_date', dd);
      add(pt ? 'morte_local' : 'death_place', pipes(s.death.place));
      add(pt ? 'causa_morte' : 'death_cause', pipes(s.death.cause));
      add(pt ? 'sepultamento' : 'resting_place', pipes(s.restingPlace));
    }

    var other = vals(s.otherNames).map(pipes);
    if (pt) other = other.concat(vals(s.nicknames).map(pipes));
    add(pt ? 'outros_nomes' : 'other_names', wList(other, 'plainlist', tpl));
    add(pt ? 'nacionalidade' : 'nationality', pipes(s.nationality));
    add(pt ? 'cidadania' : 'citizenship', pipes(s.citizenship));
    var edu = (s.education || []).map(function (e) {
      var inst = pipes(e.institution);
      var x = [e.degree, e.year].map(function (v) { return (v || '').trim(); }).filter(Boolean).map(pipes).join(', ');
      return inst ? inst + (x ? ' (' + x + ')' : '') : '';
    });
    add(pt ? 'educação' : 'education', wList(edu, 'plainlist', tpl));
    add('alma_mater', wList(vals(s.almaMater).map(pipes), 'plainlist', tpl));
    add(pt ? 'ocupação' : 'occupation', wList(vals(s.occupations).map(pipes), occStyle, tpl));
    add(pt ? 'período_atividade' : 'years_active', pipes(s.yearsActive));
    add(pt ? 'empregador' : 'employer', pipes(s.employer));
    add(pt ? 'conhecido_por' : 'known_for', wList(vals(s.knownFor).map(pipes), occStyle, tpl));
    add(pt ? 'principais_trabalhos' : 'notable_works', wList(vals(s.notableWorks).map(pipes), 'plainlist', tpl));
    add(pt ? 'altura' : 'height', pipes(s.height));
    add(pt ? 'partido' : 'party', pipes(s.party));

    var endMap = { div: 'div.', died: 'died', sep: 'sep.', ann: 'annulled' };
    var sp = (s.spouses || []).map(function (x) {
      var n = pipes(x.name);
      if (!n) return '';
      if (pt) {
        var b = [x.start ? 'c. ' + x.start : '', x.end ? ((L.fmt.reasons[x.reason] || (x.start ? '' : 'c.')) + ' ' + x.end).trim() : ''].filter(Boolean);
        return b.length ? n + ' (' + b.join('; ') + ')' : n;
      }
      if (!x.start && !x.end) return n;
      return '{{marriage|' + n + '|' + (x.start || '') + (x.end ? '|' + x.end : '') + (x.reason && endMap[x.reason] ? '|end=' + endMap[x.reason] : '') + '}}';
    });
    add(pt ? 'cônjuge' : 'spouse', wList(sp, 'plainlist', tpl));
    var pa = (s.partners || []).map(function (x) {
      var n = pipes(x.name);
      return n ? n + (x.start ? ' (' + x.start + '–' + (x.end || L.fmt.present) + ')' : '') : '';
    });
    add(pt ? 'companheiro' : 'partner', wList(pa, 'plainlist', tpl));
    add(pt ? 'filhos' : 'children', wList(vals(s.children).map(pipes), 'plainlist', tpl));
    add(pt ? 'progenitores' : 'parents', wList(vals(s.parents).map(pipes), 'plainlist', tpl));
    var rel = (s.relatives || []).map(function (r) { var n = pipes(r.name); return n ? n + (r.relation ? ' (' + pipes(r.relation) + ')' : '') : ''; });
    add(pt ? 'parentesco' : 'relatives', wList(rel, 'plainlist', tpl));
    var aw = (s.awards || []).map(function (r) { var n = pipes(r.name); return n ? n + (r.year ? ' (' + pipes(r.year) + ')' : '') : ''; });
    add(pt ? 'prêmios' : 'awards', wList(aw, 'plainlist', tpl));

    var sig = s.signature && s.signature.src;
    if (sig) {
      var sf = fileName(sig) || (pt ? 'Assinatura.svg' : 'Signature.svg') + ' <!-- ' + (pt ? 'carregue o arquivo e substitua o nome' : 'upload the file and replace this name') + ' -->';
      add(pt ? 'assinatura' : 'signature', sf);
      if (!pt) add('signature_alt', pipes(s.signature.alt));
    }
    var web = (s.websites || []).map(function (w) {
      var u = safeUrl(w.url);
      if (!u || /^data:/i.test(u)) return '';
      return pt ? (w.label ? '[' + u + ' ' + w.label + ']' : '[' + u + ']') : (w.label ? '{{URL|' + u + '|' + pipes(w.label) + '}}' : '{{URL|' + u + '}}');
    });
    add(pt ? 'website' : 'website', wList(web, 'plainlist', tpl));

    // Fields without a native parameter
    if (!pt) {
      var n = 0;
      if (s.fullName) { n++; extra.push('| label' + n + ' = ' + L.ib.fullName, '| data' + n + '  = ' + pipes(s.fullName)); }
      var nk = vals(s.nicknames).map(pipes);
      if (nk.length) { n++; extra.push('| label' + n + ' = ' + pick(L.ib.nicknames, nk.length), '| data' + n + '  = ' + wList(nk, 'plainlist', tpl)); }
      (s.custom || []).forEach(function (c) {
        if (c.type === 'header' && c.label) { n++; extra.push('| header' + n + ' = ' + pipes(c.label)); }
        else if (c.type !== 'header' && c.value) { n++; if (c.label) extra.push('| label' + n + ' = ' + pipes(c.label)); extra.push('| data' + n + '  = ' + pipes(c.value)); }
      });
      if (n) add('module', '{{Infobox\n| child = yes\n' + extra.join('\n') + '\n}}');
    } else {
      (s.custom || []).forEach(function (c) {
        if (c.type === 'header' && c.label) extra.push('== ' + plain(c.label) + ' ==');
        else if (c.value) extra.push((c.label ? plain(c.label) + ': ' : '') + pipes(c.value));
      });
    }

    var w = P.reduce(function (m, p) { return Math.max(m, p[0].length); }, 0);
    var body = P.map(function (p) { return '| ' + p[0] + new Array(w - p[0].length + 1).join(' ') + ' = ' + p[1]; }).join('\n');
    var txt = '{{' + (pt ? 'Info/Biografia' : 'Infobox person') + '\n' + body + '\n}}';
    if (pt && extra.length) txt += '\n<!-- Campos personalizados (sem parâmetro equivalente):\n' + extra.join('\n') + '\n-->';
    return txt;
  }

  window.WPE_RENDER = {
    blank: blank, normalize: normalize, infobox: infobox, article: article, wikitext: wikitext,
    markup: markup, plain: plain, PLACEHOLDER: PLACEHOLDER
  };
})();
