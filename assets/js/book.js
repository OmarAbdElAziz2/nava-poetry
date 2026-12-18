/* NAVA — book detail. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var qty = 1;


  function render(book) {
    if (!book) {
      $('detail-host').innerHTML = '<div class="empty-state">لم يُعثر على هذا الكتاب. <a href="index.html#books">العودة إلى المتجر</a></div>';
      return;
    }
    document.title = book.title + ' | NAVA';
    $('crumb-title').textContent = book.title;
    $('detail-host').innerHTML = '' +
      '<div class="detail">' +
        '<div class="detail-cover">' + UI.cover(book) + '</div>' +
        '<div>' +
          '<h1>' + UI.esc(book.title) + '</h1>' +
          '<p class="byline">' + UI.esc(book.poetFull) + ' · ' + UI.esc(book.yearLabel) + ' · ' + UI.esc(book.binding) + '</p>' +
          '<p class="blurb">' + UI.esc(book.blurb) + '</p>' +
          '<div class="spec-table">' +
            '<div><span>عدد الصفحات</span><span>' + book.pagesLabel + '</span></div>' +
            '<div><span>سنة الطبع</span><span>' + UI.num(book.year) + '</span></div>' +
            '<div><span>نوع التجليد</span><span>' + UI.esc(book.binding) + '</span></div>' +
            '<div><span>المخزون</span><span>' + book.stockLabel + '</span></div>' +
            '<div><span>التقييم</span><span>' + UI.stars(book.rating) + ' ' + book.ratingLabel + ' من ٥</span></div>' +
            '<div><span>عدد المراجعات</span><span>' + book.reviewsLabel + ' مراجعة</span></div>' +
          '</div>' +
          '<div class="buy-box">' +
            '<span class="price">' + book.priceLabel + '</span>' +
            '<div class="qty"><button data-q="-1" aria-label="تقليل">−</button><span id="qty">١</span><button data-q="1" aria-label="زيادة">+</button></div>' +
            '<button class="btn" id="add">أضف إلى سلة الشراء</button>' +
            '<span style="font-size:11.5px;color:var(--muted)">' + UI.esc((window.NAVA_SEED.settings.shipping || {}).note || '') + '</span>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.querySelectorAll('[data-q]').forEach(function (b) {
      b.addEventListener('click', function () {
        qty = Math.max(1, Math.min(9, qty + Number(b.getAttribute('data-q'))));
        $('qty').textContent = API.num(qty);
      });
    });
    $('add').addEventListener('click', function () {
      API.addToCart(book.slug, qty);
      UI.toast('«' + book.title + '» (' + API.num(qty) + ' نسخة) أُضيف إلى السلة');
    });

    Promise.all([API.books({ poet: book.poetSlug }), API.books({ limit: 12 })]).then(function (res) {
      var list = res[0];
      var others = list.filter(function (b) { return b.slug !== book.slug; });
      if (others.length < 3) {
        res[1].forEach(function (b) {
          if (b.slug !== book.slug && others.length < 3 && !others.some(function (o) { return o.slug === b.slug; })) others.push(b);
        });
      }
      $('related-track').innerHTML = '<div class="books-page">' + others.slice(0, 3).map(function (b) {
        return '<article class="book-card">' +
          '<a href="book.html?slug=' + encodeURIComponent(b.slug) + '">' + UI.cover(b) + '</a>' +
          '<h3 class="book-title"><a href="book.html?slug=' + encodeURIComponent(b.slug) + '">' + UI.esc(b.title) + '</a></h3>' +
          '<div class="book-author">' + UI.esc(b.poetFull) + '</div>' +
          '<div class="book-buy"><span class="price">' + b.priceLabel + '</span>' +
          '<button class="add-btn" data-add="' + UI.esc(b.slug) + '">أضف إلى السلة</button></div>' +
          '</article>';
      }).join('') + '</div>';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    UI.mount('').then(function () {
      var slug = new URLSearchParams(location.search).get('slug');
      return API.book(slug);
    }).then(render);

    document.addEventListener('click', function (e) {
      var add = e.target.closest('[data-add]');
      if (!add) return;
      API.addToCart(add.getAttribute('data-add'), 1);
      UI.toast('أُضيف إلى سلة الشراء');
    });
  });
})();
