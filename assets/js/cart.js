/* NAVA — cart, checkout and order confirmation. The order is written through
   the data layer (POST /api/nava/orders when live, localStorage on the demo) and
   then shows up in the admin view. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var settings = null;

  function lineCover(l) {
    return '<div class="cover" style="background-image:url(\'' + l.image + '\')">' +
      '<div class="cover-inner"><div class="cover-title">' + UI.esc(l.title) + '</div></div></div>';
  }

  function render() {
    var lines = API.cart();
    var t = API.cartTotals();
    var host = $('cart-host');

    if (!lines.length) {
      host.innerHTML = '<div class="panel empty-state" style="padding:56px 20px">' +
        '<p style="font-size:14px;color:var(--ink);margin:0 0 6px">سبد خرید شما خالی است.</p>' +
        '<p style="margin:0 0 18px">از میان تازه‌ترین کتاب‌های شعر و ادب پارسی انتخاب کنید.</p>' +
        '<a class="btn" href="index.html#books">رفتن به فروشگاه</a></div>';
      return;
    }

    var session = API.session();
    var user = session && session.user ? session.user : null;

    host.innerHTML = '' +
      '<div class="cart-layout">' +
        '<div>' +
          '<div class="panel" style="margin-bottom:18px">' +
            '<h3 style="margin:0 0 6px;font-size:15px;color:var(--purple)">اقلام سبد</h3>' +
            lines.map(function (l) {
              return '<div class="cart-line">' +
                lineCover(l) +
                '<div><h4>' + UI.esc(l.title) + '</h4><span class="unit">' + API.money(l.price) + ' × ' + API.fa(l.qty) + '</span></div>' +
                '<div class="qty">' +
                  '<button data-minus="' + UI.esc(l.slug) + '" aria-label="کاهش">−</button>' +
                  '<span>' + API.fa(l.qty) + '</span>' +
                  '<button data-plus="' + UI.esc(l.slug) + '" aria-label="افزایش">+</button>' +
                '</div>' +
                '<button class="mini-select" data-remove="' + UI.esc(l.slug) + '">حذف</button>' +
              '</div>';
            }).join('') +
          '</div>' +

          '<form class="panel" id="checkout" novalidate>' +
            '<h3 style="margin:0 0 14px;font-size:15px;color:var(--purple)">اطلاعات ارسال</h3>' +
            '<p class="err" id="err" hidden></p>' +
            '<div class="grid-2">' +
              '<div class="field"><label for="name">نام و نام خانوادگی</label><input id="name" name="name" required value="' + (user ? UI.esc(user.name) : '') + '"></div>' +
              '<div class="field"><label for="phone">شمارهٔ موبایل</label><input id="phone" name="phone" inputmode="tel" placeholder="۰۹۱۲۳۴۵۶۷۸۹" required value="' + (user && user.phone ? UI.esc(user.phone) : '') + '"></div>' +
              '<div class="field"><label for="email">ایمیل</label><input id="email" name="email" type="email" required value="' + (user ? UI.esc(user.email) : '') + '"></div>' +
              '<div class="field"><label for="city">شهر</label><input id="city" name="city" required placeholder="تهران"></div>' +
            '</div>' +
            '<div class="field"><label for="address">نشانی کامل</label><textarea id="address" name="address" required placeholder="خیابان، کوچه، پلاک، واحد"></textarea></div>' +
            '<div class="grid-2">' +
              '<div class="field"><label for="postal">کد پستی</label><input id="postal" name="postal" inputmode="numeric" required></div>' +
              '<div class="field"><label for="delivery">روش ارسال</label><select id="delivery" name="delivery"><option>پست پیشتاز</option><option>پیک تهران</option><option>تحویل حضوری در فروشگاه</option></select></div>' +
            '</div>' +
            '<div class="field"><label for="note">یادداشت برای ما (اختیاری)</label><textarea id="note" name="note" placeholder="مثلاً: با کاغذ کادو بپیچید"></textarea></div>' +
            '<h3 style="margin:14px 0 10px;font-size:14px;color:var(--purple)">روش پرداخت</h3>' +
            '<div class="pay-methods">' +
              '<label class="pay-opt"><input type="radio" name="payment" value="پرداخت در محل" checked> پرداخت در محل هنگام تحویل</label>' +
              '<label class="pay-opt"><input type="radio" name="payment" value="کارت به کارت"> کارت به کارت (شمارهٔ کارت پس از ثبت سفارش پیامک می‌شود)</label>' +
            '</div>' +
            '<button class="btn wide" type="submit" style="margin-top:18px">ثبت سفارش</button>' +
          '</form>' +
        '</div>' +

        '<aside class="panel">' +
          '<h3 style="margin:0 0 12px;font-size:15px;color:var(--purple)">خلاصهٔ سفارش</h3>' +
          '<div class="summary-row"><span>جمع کالاها (' + API.fa(t.count) + ' نسخه)</span><span>' + t.subtotalLabel + '</span></div>' +
          '<div class="summary-row"><span>هزینهٔ ارسال</span><span>' + t.shippingLabel + '</span></div>' +
          '<div class="summary-row total"><span>مبلغ قابل پرداخت</span><span>' + t.totalLabel + '</span></div>' +
          '<p style="font-size:11px;color:var(--muted);margin:12px 0 0">' + UI.esc(settings.shipping.note) + ' — سفارش‌های بالای ' + t.freeOverLabel + ' بدون هزینهٔ ارسال.</p>' +
        '</aside>' +
      '</div>';

    document.querySelectorAll('[data-plus]').forEach(function (b) {
      b.addEventListener('click', function () {
        var slug = b.getAttribute('data-plus');
        var l = API.cart().filter(function (x) { return x.slug === slug; })[0];
        API.setQty(slug, l.qty + 1);
        render();
      });
    });
    document.querySelectorAll('[data-minus]').forEach(function (b) {
      b.addEventListener('click', function () {
        var slug = b.getAttribute('data-minus');
        var l = API.cart().filter(function (x) { return x.slug === slug; })[0];
        API.setQty(slug, l.qty - 1);
        render();
      });
    });
    document.querySelectorAll('[data-remove]').forEach(function (b) {
      b.addEventListener('click', function () {
        API.removeFromCart(b.getAttribute('data-remove'));
        UI.toast('کتاب از سبد حذف شد');
        render();
      });
    });
    $('checkout').addEventListener('submit', submit);
  }

  /* Persian/Arabic-Indic digits typed by the customer count as numbers. */
  function asciiDigits(str) {
    return String(str || '')
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 1776); })
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); });
  }

  function submit(e) {
    e.preventDefault();
    var f = e.target;
    var err = $('err');
    var data = {
      name: f.name.value.trim(),
      phone: f.phone.value.trim(),
      email: f.email.value.trim(),
      city: f.city.value.trim(),
      address: f.address.value.trim(),
      postal: f.postal.value.trim(),
      note: f.note.value.trim(),
      payment: (f.querySelector('input[name="payment"]:checked') || {}).value || 'پرداخت در محل',
      delivery: f.delivery.value
    };
    var problems = [];
    if (data.name.length < 3) problems.push('نام و نام خانوادگی');
    if (asciiDigits(data.phone).replace(/\D/g, '').length < 10) problems.push('شمارهٔ موبایل');
    if (data.email.indexOf('@') < 1) problems.push('ایمیل');
    if (!data.city) problems.push('شهر');
    if (data.address.length < 8) problems.push('نشانی');
    if (asciiDigits(data.postal).replace(/\D/g, '').length < 10) problems.push('کد پستی');
    if (problems.length) {
      err.hidden = false;
      err.textContent = 'این بخش‌ها را کامل کنید: ' + problems.join('، ');
      return;
    }
    err.hidden = true;
    var btn = f.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'در حال ثبت…';

    API.createOrder({ customer: data, note: data.note, payment: data.payment, delivery: data.delivery })
      .then(function (order) {
        $('cart-host').innerHTML = '' +
          '<div class="panel success">' +
            '<div class="tick">✓</div>' +
            '<h2>سفارش شما ثبت شد</h2>' +
            '<p style="font-size:13px;color:var(--muted);margin:0">کد پیگیری سفارش</p>' +
            '<div class="code">' + UI.esc(order.code) + '</div>' +
            '<p style="font-size:12.5px;color:#4c4668;max-width:460px;margin:0 auto 18px">' +
              'مبلغ ' + API.money(order.total) + ' — ' + UI.esc(order.payment) + '. سفارش برای بررسی به واحد فروش ارسال شد؛ پس از تأیید، برای هماهنگی ارسال با شما تماس می‌گیریم.' +
            '</p>' +
            '<a class="btn" href="index.html#books">ادامهٔ خرید</a>' +
            ' <a class="btn ghost" href="admin.html">دیدن سفارش در پنل مدیر</a>' +
          '</div>';
        document.dispatchEvent(new CustomEvent('nava:cart'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
  }

  document.addEventListener('DOMContentLoaded', function () {
    UI.mount('').then(function (s) {
      settings = s;
      render();
    });
  });
})();
