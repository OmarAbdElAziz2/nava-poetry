/* NAVA — home page. Everything below is rendered from the data layer. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var state = { poet: '', slide: 0, bookPage: 0, perPage: 3, books: [] };


  function bookCard(book) {
    return '' +
      '<article class="book-card">' +
        '<a href="book.html?slug=' + encodeURIComponent(book.slug) + '" aria-label="' + UI.esc(book.title) + '">' + UI.cover(book) + '</a>' +
        '<h3 class="book-title"><a href="book.html?slug=' + encodeURIComponent(book.slug) + '">' + UI.esc(book.title) + '</a></h3>' +
        '<div class="book-author">' + UI.esc(book.poetFull) + '</div>' +
        '<div class="book-meta">' +
          '<span>' + UI.stars(book.rating) + ' <span class="rating-num">' + book.ratingLabel + '</span></span>' +
          '<span>' + book.pagesLabel + '</span>' +
        '</div>' +
        '<div class="book-buy">' +
          '<span class="price">' + book.priceLabel + (book.oldPrice ? ' <del>' + book.oldPriceLabel + '</del>' : '') + '</span>' +
          '<button class="add-btn" data-add="' + UI.esc(book.slug) + '">أضف إلى السلة</button>' +
        '</div>' +
      '</article>';
  }

  /* ---------- hero ---------- */
  function renderSlides(slides) {
    var host = $('hero-carousel');
    host.innerHTML = slides.map(function (s, i) {
      return '' +
        '<div class="slide' + (i === 0 ? ' on' : '') + '" data-slide="' + i + '">' +
          '<div class="slide-img" style="background-image:url(\'' + s.image + '\')"></div>' +
          '<div class="slide-inner">' +
            '<a class="slide-cover" href="' + UI.esc(s.href) + '" aria-label="' + UI.esc(s.title) + '">' +
              UI.cover({ title: s.title, poetName: '', image: s.cover || s.art, badge: '' }) +
            '</a>' +
            '<div class="slide-copy">' +
              '<span class="slide-kicker">' + UI.esc(s.kicker) + '</span>' +
              '<h2 class="slide-title">' + UI.esc(s.title) + '</h2>' +
              '<p class="slide-sub">' + UI.esc(s.subtitle) + '</p>' +
              '<a class="slide-cta" href="' + UI.esc(s.href) + '">اطّلع واشترِ · ' + API.money(s.price) + '</a>' +
            '</div>' +
            '<a class="slide-art" href="' + UI.esc(s.artHref || s.href) + '" aria-label="' + UI.esc(s.artTitle || s.title) + '">' +
              UI.cover({ title: s.artTitle || s.title, poetName: '', image: s.art, badge: '' }) +
            '</a>' +
          '</div>' +
        '</div>';
    }).join('') +
      '<button class="carousel-nav prev" data-slide-prev aria-label="السابق">' + UI.icon('chevron') + '</button>' +
      '<button class="carousel-nav next" data-slide-next aria-label="التالي">' + UI.icon('chevron') + '</button>';

    $('hero-dots').innerHTML = slides.map(function (s, i) {
      return '<button class="' + (i === 0 ? 'on' : '') + '" data-slide-go="' + i + '" aria-label="الشريحة ' + (i + 1) + '"></button>';
    }).join('');

    host.querySelector('[data-slide-prev]').addEventListener('click', function () { goSlide(state.slide - 1, slides.length); });
    host.querySelector('[data-slide-next]').addEventListener('click', function () { goSlide(state.slide + 1, slides.length); });
    $('hero-dots').addEventListener('click', function (e) {
      var b = e.target.closest('[data-slide-go]');
      if (b) goSlide(Number(b.getAttribute('data-slide-go')), slides.length);
    });
    var timer = setInterval(function () { goSlide(state.slide + 1, slides.length); }, 6500);
    host.addEventListener('mouseenter', function () { clearInterval(timer); });
  }
  function goSlide(i, total) {
    var slides = document.querySelectorAll('#hero-carousel .slide');
    if (!slides.length) return;
    state.slide = (i + total) % total;
    for (var k = 0; k < slides.length; k++) slides[k].classList.toggle('on', k === state.slide);
    var dots = document.querySelectorAll('#hero-dots button');
    for (var j = 0; j < dots.length; j++) dots[j].classList.toggle('on', j === state.slide);
  }

  /* ---------- poets ---------- */
  function renderPoets(poets) {
    var host = $('poet-chips');
    host.innerHTML = '<button class="chip on" data-poet="">كل الشعراء</button>' +
      poets.map(function (p) {
        return '<button class="chip" data-poet="' + UI.esc(p.slug) + '">' + UI.esc(p.name) + '</button>';
      }).join('');
    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-poet]');
      if (!b) return;
      state.poet = b.getAttribute('data-poet');
      var chips = host.querySelectorAll('.chip');
      for (var i = 0; i < chips.length; i++) chips[i].classList.toggle('on', chips[i] === b);
      loadBooks();
    });
  }

  /* ---------- books ---------- */
  function loadBooks() {
    var params = new URLSearchParams(location.search);
    var q = params.get('q') || '';
    var query = { limit: 12 };
    if (state.poet) query.poet = state.poet;
    if (q) query.q = q;
    return API.books(query).then(function (books) {
      state.books = books;
      state.bookPage = 0;
      renderBooks();
      var sub = $('books-sub');
      if (q) sub.textContent = 'نتائج البحث عن «' + q + '» — ' + API.num(books.length) + ' كتاب';
      else if (state.poet) {
        var chip = document.querySelector('.chip.on');
        sub.textContent = 'كتب ' + (chip ? chip.textContent : '') + ' — ' + API.num(books.length) + ' عنواناً';
      } else sub.textContent = 'أحدث طبعات دار نوا، بتصحيح معتمد وورق تحرير';
      return books;
    });
  }
  function renderBooks() {
    var track = $('books-track');
    var per = window.innerWidth <= 820 ? 2 : 3;
    state.perPage = per;
    var pages = Math.max(1, Math.ceil(state.books.length / per));
    if (state.bookPage >= pages) state.bookPage = 0;
    var html = '';
    for (var p = 0; p < pages; p++) {
      var slice = state.books.slice(p * per, p * per + per);
      html += '<div class="books-page">' + slice.map(bookCard).join('') + '</div>';
    }
    track.innerHTML = html || '<div class="empty-state">لا يوجد كتاب يطابق هذا الاختيار.</div>';
    track.style.transform = 'translateX(' + (state.bookPage * 100) + '%)';
    $('books-dots').innerHTML = pages > 1 ? Array.apply(null, Array(pages)).map(function (_, i) {
      return '<button class="' + (i === state.bookPage ? 'on' : '') + '" data-book-page="' + i + '"></button>';
    }).join('') : '';
  }
  function bindBooks() {
    $('books-dots').addEventListener('click', function (e) {
      var b = e.target.closest('[data-book-page]');
      if (!b) return;
      state.bookPage = Number(b.getAttribute('data-book-page'));
      renderBooks();
    });
    document.addEventListener('click', function (e) {
      var add = e.target.closest('[data-add]');
      if (!add) return;
      var slug = add.getAttribute('data-add');
      API.addToCart(slug, 1);
      var book = state.books.filter(function (b) { return b.slug === slug; })[0];
      UI.toast('«' + (book ? book.title : 'الكتاب') + '» أُضيف إلى سلة الشراء');
    });
    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(renderBooks, 180);
    });
  }

  /* ---------- categories ---------- */
  function renderCategories(cats) {
    $('cat-grid').innerHTML = cats.slice(0, 3).map(function (c) {
      return '' +
        '<article class="cat-card">' +
          '<div class="cat-head">' +
            '<span class="cat-tab">' + UI.esc(c.name) + '</span>' +
            '<span class="cat-title">' + UI.num(c.count) + ' بيتاً</span>' +
          '</div>' +
          '<ul class="cat-list">' +
            c.poems.slice(0, 9).map(function (p) {
              return '<li><span class="line">' + UI.esc(p.lines[0]) + '</span><span class="poet">' + UI.esc(p.poetName) + '</span></li>';
            }).join('') +
          '</ul>' +
          '<a class="cat-more" href="poems.html?cat=' + encodeURIComponent(c.slug) + '">اطّلع على كل ' + UI.esc(c.name) + '</a>' +
        '</article>';
    }).join('');
  }

  /* ---------- poems ---------- */
  function renderPoems(poems) {
    var likes = API.likes();
    var cards = poems.slice(0, 7).map(function (p) {
      return '' +
        '<article class="poem-card">' +
          '<div class="poet-pill">' +
            '<img class="poet-avatar" src="' + p.poetPortrait + '" alt="' + UI.esc(p.poetName) + '" loading="lazy">' +
            '<span class="poet-name">' + UI.esc(p.poetName) + '</span>' +
          '</div>' +
          '<p class="poem-lines">' + p.lines.map(function (l) { return '<span>' + UI.esc(l) + '</span>'; }).join('') + '</p>' +
          '<div class="poem-foot">' +
            '<button class="poem-like' + (likes[p.id] ? ' on' : '') + '" data-like="' + p.id + '">' + UI.icon('heart') + '<span>' + UI.num(p.likes + (likes[p.id] ? 1 : 0)) + '</span></button>' +
            '<span>ترجمة · ' + UI.esc(poetEra(p.poetSlug)) + '</span>' +
          '</div>' +
        '</article>';
    }).join('');
    $('poem-grid').innerHTML = cards +
      '<article class="poem-card more">' +
        '<span class="quote">' + UI.icon('quote') + '</span>' +
        '<h3>أكثر من ألف بيت</h3>' +
        '<p>غزل ورباعي ومثنوي وقصيدة من كبار شعراء الفارسية</p>' +
        '<a href="poems.html">ادخل إلى خزانة الأشعار</a>' +
      '</article>';
    $('poem-grid').addEventListener('click', function (e) {
      var b = e.target.closest('[data-like]');
      if (!b) return;
      var on = API.toggleLike(b.getAttribute('data-like'));
      b.classList.toggle('on', on);
      var base = 0;
      for (var i = 0; i < poems.length; i++) if (poems[i].id === b.getAttribute('data-like')) base = poems[i].likes;
      b.querySelector('span').textContent = API.num(base + (on ? 1 : 0));
    });
  }
  var eraCache = {};
  function poetEra(slug) {
    var p = eraCache[slug];
    return p ? p.era : '';
  }

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    UI.mount('home').then(function (settings) {
      $('hero-title').innerHTML = '<span>' + UI.esc(settings.hero.titleTop) + '</span><span>' + UI.esc(settings.hero.titleBottom) + '</span>';
      $('hero-lead').textContent = settings.hero.lead;
      $('t-poets').textContent = settings.sections.poets;
      $('t-books').textContent = settings.sections.books;
      $('t-categories').textContent = settings.sections.categories;
      $('t-poems').textContent = settings.sections.poems;

      return Promise.all([API.slides(), API.poets(), API.poemCategories(), API.poems({ limit: 8 })]);
    }).then(function (res) {
      res[1].forEach(function (p) { eraCache[p.slug] = p; });
      renderSlides(res[0]);
      renderPoets(res[1]);
      renderCategories(res[2]);
      renderPoems(res[3]);
      bindBooks();
      loadBooks();
    });
  });
})();
