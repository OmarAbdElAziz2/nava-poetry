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
        '<p style="font-size:14px;color:var(--ink);margin:0 0 6px">سلة الشراء فارغة.</p>' +
        '<p style="margin:0 0 18px">اختر من أحدث كتب الشعر والأدب الفارسي.</p>' +
        '<a class="btn" href="index.html#books">الذهاب إلى المتجر</a></div>';
      return;
    }

    var session = API.session();
    var user = session && session.user ? session.user : null;

    host.innerHTML = '' +
      '<div class="cart-layout">' +
        '<div>' +
          '<div class="panel" style="margin-bottom:18px">' +
            '<h3 style="margin:0 0 6px;font-size:15px;color:var(--purple)">عناصر السلة</h3>' +
            lines.map(function (l) {
              return '<div class="cart-line">' +
                lineCover(l) +
                '<div><h4>' + UI.esc(l.title) + '</h4><span class="unit">' + API.money(l.price) + ' × ' + API.num(l.qty) + '</span></div>' +
                '<div class="qty">' +
                  '<button data-minus="' + UI.esc(l.slug) + '" aria-label="تقليل">−</button>' +
                  '<span>' + API.num(l.qty) + '</span>' +
                  '<button data-plus="' + UI.esc(l.slug) + '" aria-label="زيادة">+</button>' +
                '</div>' +
                '<button class="mini-select" data-remove="' + UI.esc(l.slug) + '">حذف</button>' +
              '</div>';
            }).join('') +
          '</div>' +

          '<form class="panel" id="checkout" novalidate>' +
            '<h3 style="margin:0 0 14px;font-size:15px;color:var(--purple)">بيانات التوصيل</h3>' +
            '<p class="err" id="err" hidden></p>' +
            '<div class="grid-2">' +
              '<div class="field"><label for="name">الاسم الكامل</label><input id="name" name="name" required value="' + (user ? UI.esc(user.name) : '') + '"></div>' +
              '<div class="field"><label for="phone">رقم الهاتف</label><input id="phone" name="phone" inputmode="tel" placeholder="٠١٠١٢٣٤٥٦٧٨" required value="' + (user && user.phone ? UI.esc(user.phone) : '') + '"></div>' +
              '<div class="field"><label for="email">البريد الإلكتروني</label><input id="email" name="email" type="email" required value="' + (user ? UI.esc(user.email) : '') + '"></div>' +
              '<div class="field"><label for="city">المدينة</label><input id="city" name="city" required placeholder="طهران"></div>' +
            '</div>' +
            '<div class="field"><label for="address">العنوان الكامل</label><textarea id="address" name="address" required placeholder="الشارع، الزقاق، الرقم، الوحدة"></textarea></div>' +
            '<div class="grid-2">' +
              '<div class="field"><label for="postal">الرمز البريدي</label><input id="postal" name="postal" inputmode="numeric" required></div>' +
              '<div class="field"><label for="delivery">طريقة التوصيل</label><select id="delivery" name="delivery"><option>بريد سريع</option><option>مندوب طهران</option><option>الاستلام من المتجر</option></select></div>' +
            '</div>' +
            '<div class="field"><label for="note">ملاحظة لنا (اختياري)</label><textarea id="note" name="note" placeholder="مثلاً: غلّفوه بورق هدايا"></textarea></div>' +
            '<h3 style="margin:14px 0 10px;font-size:14px;color:var(--purple)">طريقة الدفع</h3>' +
            '<div class="pay-methods">' +
              '<label class="pay-opt"><input type="radio" name="payment" value="الدفع عند الاستلام" checked> الدفع عند الاستلام</label>' +
              '<label class="pay-opt"><input type="radio" name="payment" value="حوالة على الحساب"> حوالة على الحساب (نرسل بيانات الحساب برسالة بعد تسجيل الطلب)</label>' +
            '</div>' +
            '<button class="btn wide" type="submit" style="margin-top:18px">تسجيل الطلب</button>' +
          '</form>' +
        '</div>' +

        '<aside class="panel">' +
          '<h3 style="margin:0 0 12px;font-size:15px;color:var(--purple)">ملخّص الطلب</h3>' +
          '<div class="summary-row"><span>مجموع العناصر (' + API.num(t.count) + ' نسخة)</span><span>' + t.subtotalLabel + '</span></div>' +
          '<div class="summary-row"><span>كلفة التوصيل</span><span>' + t.shippingLabel + '</span></div>' +
          '<div class="summary-row total"><span>المبلغ المستحق</span><span>' + t.totalLabel + '</span></div>' +
          '<p style="font-size:11px;color:var(--muted);margin:12px 0 0">' + UI.esc(settings.shipping.note) + ' — التوصيل مجاني للطلبات فوق ' + t.freeOverLabel + '.</p>' +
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
        UI.toast('أُزيل الكتاب من السلة');
        render();
      });
    });
    $('checkout').addEventListener('submit', submit);
  }

  /* Arabic-Indic digits typed by the customer count as numbers. */
  function asciiDigits(str) {
    return String(str || '')
      .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 1776); })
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
      payment: (f.querySelector('input[name="payment"]:checked') || {}).value || 'الدفع عند الاستلام',
      delivery: f.delivery.value
    };
    var problems = [];
    if (data.name.length < 3) problems.push('الاسم الكامل');
    if (asciiDigits(data.phone).replace(/\D/g, '').length < 10) problems.push('رقم الهاتف');
    if (data.email.indexOf('@') < 1) problems.push('البريد الإلكتروني');
    if (!data.city) problems.push('المدينة');
    if (data.address.length < 8) problems.push('العنوان');
    if (asciiDigits(data.postal).replace(/\D/g, '').length < 10) problems.push('الرمز البريدي');
    if (problems.length) {
      err.hidden = false;
      err.textContent = 'أكمل هذه الحقول: ' + problems.join('، ');
      return;
    }
    err.hidden = true;
    var btn = f.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'جارٍ التسجيل…';

    API.createOrder({ customer: data, note: data.note, payment: data.payment, delivery: data.delivery })
      .then(function (order) {
        $('cart-host').innerHTML = '' +
          '<div class="panel success">' +
            '<div class="tick">✓</div>' +
            '<h2>تم تسجيل طلبك</h2>' +
            '<p style="font-size:13px;color:var(--muted);margin:0">رقم تتبّع الطلب</p>' +
            '<div class="code">' + UI.esc(order.code) + '</div>' +
            '<p style="font-size:12.5px;color:#4c4668;max-width:460px;margin:0 auto 18px">' +
              'المبلغ ' + API.money(order.total) + ' — ' + UI.esc(order.payment) + '. أُرسل الطلب إلى قسم المبيعات للمراجعة، وسنتصل بك بعد التأكيد للتنسيق على التوصيل.' +
            '</p>' +
            '<a class="btn" href="index.html#books">متابعة الشراء</a>' +
            ' <a class="btn ghost" href="admin.html">عرض الطلب في لوحة الإدارة</a>' +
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
