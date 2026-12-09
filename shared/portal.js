(function () {
  'use strict';

  function loadCatalog(cb) {
    if (window.YOURTOOLS_CATALOG) return cb(window.YOURTOOLS_CATALOG);
    var s = document.createElement('script');
    s.src = '/shared/tools-catalog.js?v=20261209';
    s.onload = function () {
      if (window.YOURTOOLS_CATALOG) cb(window.YOURTOOLS_CATALOG);
    };
    document.head.appendChild(s);
  }

  function getCurrentSlug() {
    var path = window.location.pathname.replace(/\/+$/, '').replace(/\.html$/, '');
    if (!path || path === '/index') return '';
    return path.replace(/^\//, '');
  }

  function initPortal(catalog) {
    var slug = getCurrentSlug();
    var currentTool = catalog.tools.find(function (t) { return t.slug === slug; });
    var categoriesMap = {};
    catalog.categories.forEach(function (c) { categoriesMap[c.id] = c; });

    // Populate same-category quick sub-navigation strip on tool pages
    var subnavHost = document.getElementById('yt-subnav');
    if (subnavHost && currentTool) {
      var peers = catalog.tools.filter(function (t) { return t.category === currentTool.category; });
      var catTitle = categoriesMap[currentTool.category] ? categoriesMap[currentTool.category].short : '';
      subnavHost.innerHTML =
        '<div class="yt-subnav-inner">' +
          '<span class="yt-subnav-label">' + catTitle + '</span>' +
          peers.map(function (t) {
            return '<a class="yt-subnav-pill' + (t.slug === currentTool.slug ? ' yt-is-current' : '') + '" href="/' + t.slug + '">' +
              t.short +
            '</a>';
          }).join('') +
        '</div>';
    }

    // Populate related tools in footer
    var relatedHost = document.getElementById('yt-related-host');
    if (relatedHost && currentTool) {
      var related = catalog.tools.filter(function (t) {
        return t.category === currentTool.category && t.slug !== currentTool.slug;
      }).slice(0, 4);

      if (related.length > 0) {
        var catName = categoriesMap[currentTool.category] ? categoriesMap[currentTool.category].name : '추천 도구';
        relatedHost.innerHTML =
          '<div class="yt-related-block">' +
            '<h2 class="yt-related-title">' + catName + ' 관련 도구</h2>' +
            '<div class="yt-related-grid">' +
              related.map(function (t) {
                return '<a class="yt-related-card" href="/' + t.slug + '">' +
                  '<strong>' + t.name + '</strong>' +
                  '<span>' + t.badge + '</span>' +
                '</a>';
              }).join('') +
            '</div>' +
          '</div>';
      }
    }

    // Build Drawer Modal
    var backdrop = document.createElement('div');
    backdrop.className = 'yt-drawer-backdrop';
    backdrop.id = 'yt-drawer-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'YourTools 전체 도구 찾기');

    var activeCat = 'all';
    var searchTerm = '';

    backdrop.innerHTML =
      '<div class="yt-drawer-panel">' +
        '<div class="yt-drawer-head">' +
          '<input type="search" class="yt-drawer-search" id="yt-drawer-search" placeholder="도구 이름 또는 키워드 검색 (예: 연봉, 취득세, 물때표, 사주)">' +
          '<button type="button" class="yt-drawer-close" id="yt-drawer-close" aria-label="닫기">&times;</button>' +
        '</div>' +
        '<div class="yt-drawer-cats" id="yt-drawer-cats"></div>' +
        '<div class="yt-drawer-body" id="yt-drawer-body"></div>' +
      '</div>';

    document.body.appendChild(backdrop);

    var searchInput = document.getElementById('yt-drawer-search');
    var catsWrap = document.getElementById('yt-drawer-cats');
    var bodyWrap = document.getElementById('yt-drawer-body');
    var closeBtn = document.getElementById('yt-drawer-close');

    function renderCats() {
      catsWrap.innerHTML = catalog.categories.map(function (c) {
        var count = c.id === 'all'
          ? catalog.tools.length
          : catalog.tools.filter(function (t) { return t.category === c.id; }).length;
        return '<button type="button" class="yt-cat-pill' + (activeCat === c.id ? ' yt-active' : '') + '" data-cat="' + c.id + '">' +
          c.short + ' (' + count + ')' +
        '</button>';
      }).join('');

      catsWrap.querySelectorAll('.yt-cat-pill').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeCat = btn.getAttribute('data-cat');
          renderCats();
          renderTools();
        });
      });
    }

    function renderTools() {
      var q = searchTerm.trim().toLowerCase();
      var list = catalog.tools.filter(function (t) {
        var catOk = activeCat === 'all' || t.category === activeCat;
        if (!catOk) return false;
        if (!q) return true;
        var hay = (t.name + ' ' + t.desc + ' ' + t.badge + ' ' + t.keywords.join(' ')).toLowerCase();
        return hay.indexOf(q) !== -1;
      });

      if (list.length === 0) {
        bodyWrap.innerHTML = '<div style="grid-column:1/-1;padding:32px 12px;text-align:center;color:#64748b;">일치하는 도구가 없습니다. 다른 키워드로 검색해 보세요.</div>';
        return;
      }

      bodyWrap.innerHTML = list.map(function (t) {
        var catLabel = categoriesMap[t.category] ? categoriesMap[t.category].short : '';
        var isCur = t.slug === slug;
        return '<a class="yt-tool-item' + (isCur ? ' yt-current' : '') + '" href="/' + t.slug + '">' +
          '<div class="yt-tool-item-top">' +
            '<span class="yt-tool-item-name">' + t.name + '</span>' +
            '<span class="yt-tool-item-cat">' + catLabel + '</span>' +
          '</div>' +
          '<div class="yt-tool-item-desc">' + t.desc + '</div>' +
        '</a>';
      }).join('');
    }

    function openDrawer(instant) {
      if (instant) backdrop.classList.add('yt-instant');
      else backdrop.classList.remove('yt-instant');
      renderCats();
      renderTools();
      backdrop.classList.add('yt-open');
      setTimeout(function () { searchInput.focus(); }, instant ? 0 : 30);
    }

    function closeDrawer(instant) {
      if (instant) backdrop.classList.add('yt-instant');
      else backdrop.classList.remove('yt-instant');
      backdrop.classList.remove('yt-open');
    }

    document.querySelectorAll('[data-yt-open-drawer]').forEach(function (btn) {
      btn.addEventListener('click', function () { openDrawer(false); });
    });

    closeBtn.addEventListener('click', function () { closeDrawer(false); });
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeDrawer(false);
    });
    searchInput.addEventListener('input', function () {
      searchTerm = searchInput.value;
      renderTools();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && backdrop.classList.contains('yt-open')) {
        closeDrawer(true);
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (backdrop.classList.contains('yt-open')) closeDrawer(true);
        else openDrawer(true);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { loadCatalog(initPortal); });
  } else {
    loadCatalog(initPortal);
  }
})();
