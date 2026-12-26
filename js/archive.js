/*
 * Archive filters: category + tag (URL query sync)
 * Based on jekyll-TeXt-theme's archive filter script.
 */
(function () {
  function getQuery() {
    var obj = {};
    var qs = window.location.search.replace(/^\?/, '');
    if (!qs) return obj;
    qs.split('&').forEach(function (pair) {
      var p = pair.split('=');
      if (p[0]) obj[decodeURIComponent(p[0])] = p[1] || '';
    });
    return obj;
  }

  function setQuery(state) {
    var params = [];
    // state values are already url_encode'd to match data-encode attributes
    if (state.category) params.push('category=' + state.category);
    if (state.tag) params.push('tag=' + state.tag);
    var base = window.location.href.split('?')[0].split('#')[0];
    window.history.replaceState(null, '', base + (params.length ? '?' + params.join('&') : ''));
  }

  $(function () {
    var $catGroup = $('.js-categories');
    var $tagGroup = $('.js-tags');
    var $result = $('.js-result');
    var $sections = $result.find('section');
    var query = getQuery();
    var state = { category: query.category || '', tag: query.tag || '' };

    function matches($item, key, value) {
      if (!value) return true;
      var vals = ($item.attr('data-' + key) || '').split(',');
      return vals.indexOf(value) !== -1;
    }

    function render() {
      var total = 0;
      $sections.each(function () {
        var $sec = $(this);
        var visible = 0;
        $sec.find('.item').each(function () {
          var $item = $(this);
          var show = matches($item, 'categories', state.category) && matches($item, 'tags', state.tag);
          $item.toggleClass('d-none', !show);
          if (show) visible++;
        });
        $sec.toggleClass('d-none', visible === 0);
        total += visible;
      });
      $result.removeClass('d-none');
      $('.archive-empty').toggleClass('d-none', total > 0);
      setQuery(state);

      $catGroup.find('a').each(function () {
        $(this).toggleClass('focus', ($(this).attr('data-encode') || '') === state.category);
      });
      $tagGroup.find('a').each(function () {
        $(this).toggleClass('focus', ($(this).attr('data-encode') || '') === state.tag);
      });
    }

    $catGroup.on('click', 'a', function (e) {
      e.preventDefault();
      state.category = $(this).attr('data-encode') || '';
      render();
    });
    $tagGroup.on('click', 'a', function (e) {
      e.preventDefault();
      state.tag = $(this).attr('data-encode') || '';
      render();
    });

    render();
  });
})();
