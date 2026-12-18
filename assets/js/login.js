/* NAVA — customer / admin sign-in and account view. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var tab = 'customer';

  function formMarkup() {
    return '' +
      '<div class="panel">' +
        '<h2 style="margin:0 0 4px;font-size:19px;color:var(--purple)">تسجيل الدخول</h2>' +
        '<p style="font-size:12px;color:var(--muted);margin:0 0 16px">سجّل الدخول لمتابعة طلباتك ولإتمام الشراء بسرعة.</p>' +
        '<div class="auth-tabs">' +
          '<button data-tab="customer" class="' + (tab === 'customer' ? 'on' : '') + '">عميل</button>' +
          '<button data-tab="admin" class="' + (tab === 'admin' ? 'on' : '') + '">مدير المتجر</button>' +
        '</div>' +
        '<form id="login-form" novalidate>' +
          '<p class="err" id="err" hidden></p>' +
          '<div class="field"><label for="email">البريد الإلكتروني</label><input id="email" type="email" dir="ltr" required placeholder="you@example.com"></div>' +
          '<div class="field"><label for="pass">كلمة المرور</label><input id="pass" type="password" dir="ltr" required placeholder="••••••••"></div>' +
          '<button class="btn wide" type="submit">دخول</button>' +
        '</form>' +
        (tab === 'admin'
          ? '<div class="hint-box">حساب المدير التجريبي:<br><code>admin@nava-pub.ir</code> / <code>Nava@1403</code></div>'
          : '<div class="hint-box">حساب العميل التجريبي:<br><code>demo@nava-pub.ir</code> / <code>Demo@1403</code></div>') +
      '</div>';
  }

  function accountMarkup(user) {
    return '' +
      '<div class="panel">' +
        '<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">' +
          '<span style="width:42px;height:42px;border-radius:50%;background:var(--purple-tint);color:var(--purple);display:flex;align-items:center;justify-content:center;font-weight:700">' + UI.esc(user.name.charAt(0)) + '</span>' +
          '<div><b style="color:var(--purple);font-size:15px">' + UI.esc(user.name) + '</b>' +
          '<div style="font-size:11.5px;color:var(--muted)" dir="ltr">' + UI.esc(user.email) + '</div></div>' +
        '</div>' +
        (user.role === 'admin'
          ? '<a class="btn wide" href="admin.html">الذهاب إلى لوحة الإدارة</a>'
          : '<h3 style="font-size:14px;color:var(--purple);margin:6px 0 8px">طلباتي</h3><div id="my-orders"><div class="empty-state" style="padding:16px">جارٍ التحميل…</div></div>') +
        '<button class="btn ghost wide" id="logout" style="margin-top:14px">خروج از حساب</button>' +
      '</div>';
  }

  function render() {
    var session = API.session();
    var host = $('auth-host');
    if (session && session.user) {
      host.innerHTML = accountMarkup(session.user);
      $('logout').addEventListener('click', function () {
        API.logout();
        UI.mount('');
        render();
        UI.toast('تم تسجيل الخروج');
      });
      if (session.user.role !== 'admin') {
        API.myOrders().then(function (orders) {
          var el = $('my-orders');
          if (!el) return;
          if (!orders.length) {
            el.innerHTML = '<div class="empty-state" style="padding:16px">لم تسجّل أي طلب بعد.</div>';
            return;
          }
          el.innerHTML = orders.map(function (o) {
            return '<div class="summary-row" style="border-bottom:1px solid var(--line);padding:9px 0">' +
              '<span><b style="font-size:12px">' + UI.esc(o.code) + '</b><br><span style="font-size:11px;color:var(--muted)">' +
              o.items.map(function (i) { return UI.esc(i.title); }).join('، ') + '</span></span>' +
              '<span style="font-size:12px">' + API.money(o.total) + '</span></div>';
          }).join('');
        });
      }
      return;
    }
    host.innerHTML = formMarkup();
    host.querySelectorAll('[data-tab]').forEach(function (b) {
      b.addEventListener('click', function () {
        tab = b.getAttribute('data-tab');
        render();
      });
    });
    $('login-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var email = $('email').value.trim();
      var pass = $('pass').value;
      var err = $('err');
      API.login(email, pass).then(function (res) {
        if (!res.ok) {
          err.hidden = false;
          err.textContent = res.error || 'تعذّر تسجيل الدخول.';
          return;
        }
        if (res.user.role === 'admin') {
          location.href = 'admin.html';
          return;
        }
        UI.mount('');
        render();
        UI.toast('أهلاً بك، ' + res.user.name);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    UI.mount('').then(render);
  });
})();
