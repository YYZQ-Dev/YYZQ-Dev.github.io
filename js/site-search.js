(function () {
  'use strict';

  var input = document.getElementById('search-input');
  var results = document.getElementById('search-results');
  if (!input || !results) return;

  var cfg = window.SITE_SEARCH || {};
  var dataUrl = cfg.url || '/search.json';
  var noResultsText = cfg.noResultsText || '没有找到相关文章';
  var errorText = cfg.errorText || '搜索索引加载失败，请稍后重试';
  var limit = cfg.limit || 50;

  var docs = [];
  var loading = false;
  var failed = false;

  // Decode HTML entities (e.g. &quot;) into plain text without parsing tags.
  function decodeEntities(value) {
    var box = document.createElement('textarea');
    box.innerHTML = String(value == null ? '' : value);
    return box.value;
  }

  // Strip whitespace and punctuation so "Git入门" matches "Git 入门笔记".
  function normalize(value) {
    return String(value == null ? '' : value)
      .toLowerCase()
      .replace(/[\s\u3000]+/g, '')
      .replace(/[，。！？、；：""''（）()【】\[\],.!?;:'"~`@#$%^&*+=|\\/<>《》—\-_]/g, '');
  }

  function termsOf(query) {
    return String(query || '')
      .trim()
      .toLowerCase()
      .split(/[\s\u3000,，、;；/|]+/)
      .map(normalize)
      .filter(Boolean);
  }

  function score(doc, terms, compact) {
    if (!terms.length) return -1;
    for (var i = 0; i < terms.length; i++) {
      if (doc.norm.indexOf(terms[i]) === -1) return -1;
    }
    var s = 0;
    if (doc.normTitle.indexOf(compact) !== -1) s += 100;
    else if (doc.normTitle.indexOf(terms[0]) !== -1) s += 60;
    if (doc.normMeta.indexOf(compact) !== -1) s += 30;
    if (doc.normContent.indexOf(compact) !== -1) s += 10;
    return s || 1;
  }

  function render(items) {
    results.textContent = '';
    if (!items.length) {
      results.textContent = failed ? errorText : noResultsText;
      return;
    }
    var frag = document.createDocumentFragment();
    items.slice(0, limit).forEach(function (doc) {
      var wrap = document.createElement('div');
      wrap.className = 'post-preview item';

      var link = document.createElement('a');
      link.href = doc.url;

      var title = document.createElement('h2');
      title.className = 'post-title';
      title.textContent = doc.title;

      var subtitle = document.createElement('h3');
      subtitle.className = 'post-subtitle';
      subtitle.textContent = doc.subtitle;

      var excerpt = document.createElement('div');
      excerpt.className = 'post-content-preview';
      excerpt.textContent = doc.excerpt;

      var time = document.createElement('time');
      time.className = 'search-date';
      time.textContent = doc.date_short;

      var hr = document.createElement('hr');

      link.appendChild(title);
      link.appendChild(subtitle);
      link.appendChild(excerpt);
      link.appendChild(time);
      link.appendChild(hr);
      wrap.appendChild(link);
      frag.appendChild(wrap);
    });
    results.appendChild(frag);
  }

  function search() {
    var query = input.value || '';
    if (!query.trim()) {
      results.textContent = '';
      return;
    }
    if (failed) {
      render([]);
      return;
    }
    if (!docs.length) {
      load();
      return;
    }
    var terms = termsOf(query);
    var compact = normalize(query);
    var hits = [];
    for (var i = 0; i < docs.length; i++) {
      var s = score(docs[i], terms, compact);
      if (s >= 0) hits.push({ doc: docs[i], score: s, index: i });
    }
    hits.sort(function (a, b) {
      return b.score - a.score || a.index - b.index;
    });
    render(hits.map(function (h) { return h.doc; }));
  }

  function buildDocs(list) {
    return (list || []).map(function (d) {
      var title = decodeEntities(d.title);
      var subtitle = decodeEntities(d.subtitle);
      var tags = decodeEntities(d.tags);
      var content = String(d.content || '');
      var meta = subtitle + ' ' + tags + ' ' + (d.date_short || '');
      return {
        title: title,
        subtitle: subtitle,
        excerpt: decodeEntities(d.excerpt),
        url: d.url || '#',
        date_short: d.date_short || '',
        normTitle: normalize(title),
        normMeta: normalize(meta),
        normContent: normalize(content),
        norm: normalize(title + ' ' + meta + ' ' + content)
      };
    });
  }

  function load() {
    if (loading || docs.length || failed) return;
    loading = true;
    var done = function (raw) {
      loading = false;
      try {
        docs = buildDocs(typeof raw === 'string' ? JSON.parse(raw) : raw);
      } catch (e) {
        failed = true;
      }
      search();
    };
    var fail = function () {
      loading = false;
      failed = true;
      search();
    };
    if (typeof window.fetch === 'function') {
      window.fetch(dataUrl).then(function (resp) {
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        return resp.text();
      }).then(done)['catch'](fail);
    } else {
      var xhr = new XMLHttpRequest();
      xhr.open('GET', dataUrl, true);
      xhr.onreadystatechange = function () {
        if (xhr.readyState !== 4) return;
        if (xhr.status >= 200 && xhr.status < 300) done(xhr.responseText);
        else fail();
      };
      xhr.onerror = fail;
      xhr.send();
    }
  }

  input.addEventListener('input', search);
  input.addEventListener('search', search);
  input.addEventListener('compositionend', search);
  input.addEventListener('focus', load);
})();
