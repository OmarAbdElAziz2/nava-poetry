/* NAVA — shared chrome: header, nav, footer, toasts, small view helpers. */
(function () {
  'use strict';

  var ICONS = {
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18"/></svg>',
    behance: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.3 6.5c1.9 0 3.2.9 3.2 2.6 0 1-.5 1.7-1.3 2.1 1.1.4 1.8 1.2 1.8 2.6 0 2-1.5 3-3.6 3H3V6.5h5.3Zm-.3 4.1c.9 0 1.4-.4 1.4-1.1s-.5-1.1-1.4-1.1H5.4v2.2H8Zm.2 4.4c1 0 1.6-.4 1.6-1.3s-.6-1.3-1.6-1.3H5.4v2.6H8.2ZM18 8.6h-4.6V7H18v1.6Zm1.9 4.9c0-2.3-1.4-3.8-3.7-3.8-2.4 0-3.9 1.6-3.9 4.1s1.5 4 4 4c2 0 3.2-.9 3.5-2.5h-2c-.2.6-.7.9-1.5.9-1 0-1.6-.6-1.7-1.6h5.3v-1.1Zm-5.3-.6c.1-.9.7-1.5 1.6-1.5.9 0 1.5.5 1.6 1.5h-3.2Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.4 4.7 5.6V21h-4v-5.9c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9V9Z"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 4.3 2.9 11.5c-1 .4-1 1 .1 1.3l4.7 1.5 1.8 5.4c.2.6.4.7 1 .3l2.6-1.9 4.7 3.5c.9.5 1.5.2 1.7-.8l3-14c.2-1-.4-1.5-1.9-1.1ZM9.9 14.1l8.4-5.3c.4-.2.7-.1.4.2l-6.9 6.3-.3 3-1.6-4.2Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1.2" fill="currentColor" stroke="none"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8.5" r="3.7"/><path d="M4.8 20c.7-3.6 3.6-5.5 7.2-5.5s6.5 1.9 7.2 5.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 3C19.5 15.4 12 20 12 20Z"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s6.5-6.1 6.5-11a6.5 6.5 0 1 0-13 0C5.5 14.9 12 21 12 21Z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
    quote: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.5 5C6.5 6.4 5 9 5 12.4V19h6.4v-6.6H8.2c0-2.2.8-3.6 2.6-4.4L9.5 5Zm9 0C15.5 6.4 14 9 14 12.4V19h6.4v-6.6h-3.2c0-2.2.8-3.6 2.6-4.4L18.5 5Z"/></svg>'
  };

  function icon(name, cls) {
    return '<span class="ico ' + (cls || '') + '">' + (ICONS[name] || '') + '</span>';
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function toast(message) {
    var host = document.getElementById('toast-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'toast-host';
      document.body.appendChild(host);
    }
    var t = document.createElement('div');
    t.className = 'toast';
    t.textContent = message;
    host.appendChild(t);
    setTimeout(function () { t.classList.add('show'); }, 20);
    setTimeout(function () {
      t.classList.remove('show');
      setTimeout(function () { t.remove(); }, 300);
    }, 2600);
  }
  function stars(rating) {
    var out = '<span class="stars" aria-label="التقييم ' + rating + ' من ٥">';
    for (var i = 1; i <= 5; i++) out += '<i class="' + (i <= Math.round(rating) ? 'on' : '') + '">' + ICONS.star + '</i>';
    return out + '</span>';
  }
  function cartCount() { return API.cartTotals().count; }

  /* One book-cover renderer for every page: real photograph underneath, the
     title set in an Arabic Naskh face over a scrim, gold rule, author, imprint. */
  function cover(book, extra) {
    return '<div class="cover ' + (extra || '') + '" style="background-image:url(\'' + book.image + '\')">' +
      '<span class="cover-spine"></span>' +
      '<span class="cover-frame"></span>' +
      (book.badge ? '<span class="cover-badge">' + esc(book.badge) + '</span>' : '') +
      '<span class="cover-inner">' +
        '<span class="cover-title">' + esc(book.title) + '</span>' +
        '<span class="cover-foot">' +
          '<span class="cover-rule"></span>' +
          '<span class="cover-author">' + esc(book.poetName || '') + '</span>' +
          '<span class="cover-pub">' + esc((window.NAVA_SEED.settings.brand) || 'NAVA') + '</span>' +
        '</span>' +
      '</span>' +
    '</div>';
  }

  function header(settings, active) {
    var socials = (settings.socials || []).map(function (s) {
      return '<a class="social" href="' + esc(s.href) + '" title="' + esc(s.name) + '" aria-label="' + esc(s.name) + '">' + icon(s.icon) + '</a>';
    }).join('');
    var nav = (settings.nav || []).map(function (n, i) {
      return '<a class="nav-link' + (i === 0 && active === 'home' ? ' active' : '') + '" href="' + esc(n.href) + '">' + esc(n.label) + '</a>';
    }).join('');
    var session = API.session();
    var account = session && session.user
      ? '<a class="login-btn logged" href="' + (session.user.role === 'admin' ? 'admin.html' : 'login.html') + '">' + icon('user') + '<span>' + esc(session.user.name.split(' ')[0]) + '</span></a>'
      : '<a class="login-btn" href="login.html">دخول / تسجيل</a>';
    var count = cartCount();

    return '' +
      '<div class="topbar">' +
        '<div class="socials">' + socials + '</div>' +
        '<a class="wordmark" href="index.html">' + esc(settings.brand) + '</a>' +
        '<div class="topbar-sub">' + esc(settings.brandAr) + ' · منذ عام ' + esc(settings.since) + '</div>' +
      '</div>' +
      '<div class="header-main">' +
        '<div class="wrap header-row">' +
          '<a class="brand" href="index.html">' +
            '<img class="brand-img" src="assets/brand/mark.svg" alt="" width="40" height="40" />' +
            '<span class="brand-mark">' + esc(settings.brand) + '</span>' +
            '<span class="brand-tag">' + esc(settings.tagline) + '</span>' +
          '</a>' +
          '<form class="search" role="search" action="index.html" method="get">' +
            '<span class="search-hint">بحث</span>' +
            '<input type="search" name="q" placeholder="كتاب أو شاعر أو غزل…" aria-label="بحث">' +
            '<button type="submit" aria-label="بحث">' + icon('search') + '</button>' +
          '</form>' +
          '<div class="header-actions">' +
            '<a class="cart-btn" href="cart.html" aria-label="سلة الشراء">' + icon('bag') +
              '<span class="cart-count' + (count ? '' : ' empty') + '">' + API.num(count) + '</span>' +
            '</a>' +
            account +
          '</div>' +
        '</div>' +
        '<nav class="nav wrap">' + nav + '</nav>' +
      '</div>';
  }

  function footer(settings) {
    var c = settings.contact || {};
    var socials = (settings.socials || []).map(function (s) {
      return '<a class="social" href="' + esc(s.href) + '" aria-label="' + esc(s.name) + '">' + icon(s.icon) + '</a>';
    }).join('');
    return '' +
      '<div class="wrap footer-grid">' +
        '<div class="footer-brand">' +
          '<img class="brand-img brand-img--light" src="assets/brand/mark.svg" alt="" width="30" height="30" />' +
          '<span class="brand-mark light">' + esc(settings.brand) + '</span>' +
          '<p>منذ عام ' + esc(settings.since) + ' في طهران، ننشر كتب الشعر والأدب الفارسي بتصحيح معتمد وطباعة أنيقة.</p>' +
          '<div class="socials footer-socials">' + socials + '</div>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>المتجر</h4>' +
          '<a href="index.html#books">أحدث الكتب</a>' +
          '<a href="index.html#categories">أقسام الشعر</a>' +
          '<a href="index.html#poems">أحدث الأبيات</a>' +
          '<a href="cart.html">سلة الشراء</a>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>' + esc(settings.brandAr) + '</h4>' +
          '<a href="index.html#poets">الشعراء</a>' +
          '<a href="login.html">حساب المستخدم</a>' +
          '<a href="admin.html">دخول المدير</a>' +
          '<a href="credits.html">مصادر الصور</a>' +
        '</div>' +
        '<div class="footer-col contact">' +
          '<h4>اتصل بنا</h4>' +
          '<p>' + icon('pin') + '<span>' + esc(c.address) + '</span></p>' +
          '<p>' + icon('phone') + '<a href="tel:' + esc(c.phoneHref) + '" dir="ltr">' + esc(c.phone) + '</a></p>' +
          '<p>' + icon('mail') + '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></p>' +
          '<p class="hours">' + esc(c.hours) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="wrap footer-bottom">' +
        '<div class="footer-bottom-row">' +
          '<span>© ' + esc(settings.brandAr) + ' — جميع الحقوق محفوظة.</span>' +
          '<span>' + esc(settings.shipping.note) + '</span>' +
        '</div>' +
        '<div class="footer-credit">تصميم وتطوير <a href="https://github.com/OmarAbdElAziz2" target="_blank" rel="noopener">عمر عبدالعزيز</a></div>' +
      '</div>';
  }

  function mount(active) {
    var settingsPromise = API.settings();
    var headerEl = document.getElementById('site-header');
    var footerEl = document.getElementById('site-footer');
    return settingsPromise.then(function (settings) {
      if (headerEl) {
        headerEl.innerHTML = header(settings, active);
        var form = headerEl.querySelector('.search');
        if (form) {
          var params = new URLSearchParams(location.search);
          var q = params.get('q');
          if (q) form.querySelector('input').value = q;
        }
      }
      if (footerEl) footerEl.innerHTML = footer(settings);
      document.dispatchEvent(new CustomEvent('nava:chrome'));
      return settings;
    });
  }

  document.addEventListener('nava:cart', function () {
    var el = document.querySelector('.cart-count');
    if (el) {
      var n = cartCount();
      el.textContent = API.num(n);
      el.classList.toggle('empty', n === 0);
    }
  });

  window.UI = {
    icon: icon, esc: esc, toast: toast, stars: stars, mount: mount, cover: cover,
    num: function (n) { return API.num(n); },
    money: function (n) { return API.money(n); }
  };
})();
