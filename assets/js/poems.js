/* NAVA — poem archive with category filter. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cat = new URLSearchParams(location.search).get('cat') || '';

  function card(p, likes) {
    return '<article class="poem-card">' +
      '<div class="poet-pill">' +
        '<img class="poet-avatar" src="' + p.poetPortrait + '" alt="' + UI.esc(p.poetName) + '" loading="lazy">' +
        '<span class="poet-name">' + UI.esc(p.poetName) + '</span>' +
      '</div>' +
      '<p class="poem-lines">' + p.lines.map(function (l) { return '<span>' + UI.esc(l) + '</span>'; }).join('') + '</p>' +
      '<div class="poem-foot">' +
        '<button class="poem-like' + (likes[p.id] ? ' on' : '') + '" data-like="' + p.id + '" data-base="' + p.likes + '">' +
          UI.icon('heart') + '<span>' + UI.fa(p.likes + (likes[p.id] ? 1 : 0)) + '</span></button>' +
        '<span>' + UI.esc(p.catName || '') + '</span>' +
      '</div>' +
    '</article>';
  }

  function load(cats) {
    API.poems({ cat: cat || undefined }).then(function (poems) {
      var likes = API.likes();
      var names = {};
      cats.forEach(function (c) { names[c.slug] = c.name; });
      poems.forEach(function (p) { p.catName = names[p.cat] || ''; });
      $('poem-grid').innerHTML = poems.length ? poems.map(function (p) { return card(p, likes); }).join('')
        : '<div class="empty-state">شعری در این دسته ثبت نشده است.</div>';
      if (cat) {
        $('title').textContent = 'اشعار ' + (names[cat] || '');
        $('sub').textContent = API.fa(poems.length) + ' شعر در این دسته';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    UI.mount('').then(function () {
      return API.poemCategories();
    }).then(function (cats) {
      $('cat-chips').innerHTML = '<a class="chip' + (!cat ? ' on' : '') + '" href="poems.html">همه</a>' +
        cats.map(function (c) {
          return '<a class="chip' + (cat === c.slug ? ' on' : '') + '" href="poems.html?cat=' + encodeURIComponent(c.slug) + '">' + UI.esc(c.name) + '</a>';
        }).join('');
      load(cats);
      $('poem-grid').addEventListener('click', function (e) {
        var b = e.target.closest('[data-like]');
        if (!b) return;
        var on = API.toggleLike(b.getAttribute('data-like'));
        b.classList.toggle('on', on);
        b.querySelector('span').textContent = API.fa(Number(b.getAttribute('data-base')) + (on ? 1 : 0));
      });
    });
  });
})();
