/* NAVA — admin: orders placed through the site, behind an admin login. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var STATUS = { pending: 'در انتظار تأیید', shipped: 'ارسال شده', delivered: 'تحویل شده', canceled: 'لغو شده' };
  var filter = 'all';

  function loginMarkup() {
    return '' +
      '<div class="admin-login panel">' +
        '<h1 style="font-size:19px;margin:0 0 4px;color:var(--purple)">پنل مدیر نشر نوا</h1>' +
        '<p style="font-size:12px;color:var(--muted);margin:0 0 16px">برای دیدن سفارش‌ها وارد شوید.</p>' +
        '<form id="admin-login" novalidate>' +
          '<p class="err" id="err" hidden></p>' +
          '<div class="field"><label for="email">ایمیل مدیر</label><input id="email" type="email" dir="ltr" required value="admin@nava-pub.ir"></div>' +
          '<div class="field"><label for="pass">گذرواژه</label><input id="pass" type="password" dir="ltr" required></div>' +
          '<button class="btn wide" type="submit">ورود به پنل</button>' +
        '</form>' +
        '<div class="hint-box">حساب مدیر نمونه:<br><code>admin@nava-pub.ir</code> / <code>Nava@1403</code></div>' +
      '</div>';
  }

  function bindLogin() {
    $('admin-login').addEventListener('submit', function (e) {
      e.preventDefault();
      API.login($('email').value.trim(), $('pass').value).then(function (res) {
        if (!res.ok) {
          $('err').hidden = false;
          $('err').textContent = res.error || 'ورود ناموفق بود.';
          return;
        }
        if (res.user.role !== 'admin') {
          $('err').hidden = false;
          $('err').textContent = 'این حساب دسترسی مدیر ندارد.';
          return;
        }
        UI.mount('');
        render();
      });
    });
  }

  function render() {
    var session = API.session();
    var host = $('admin-host');
    if (!session || !session.user || session.user.role !== 'admin') {
      host.innerHTML = loginMarkup();
      bindLogin();
      return;
    }
    API.orders().then(function (orders) {
      var revenue = 0, pending = 0;
      orders.forEach(function (o) {
        revenue += Number(o.total || 0);
        if (o.status === 'pending') pending++;
      });
      var shown = filter === 'all' ? orders : orders.filter(function (o) { return o.status === filter; });

      host.innerHTML = '' +
        '<div class="admin-top">' +
          '<div><h1 style="font-size:21px;margin:0;color:var(--purple)">سفارش‌های فروشگاه</h1>' +
          '<p style="font-size:12px;color:var(--muted);margin:2px 0 0">خوش آمدید، ' + UI.esc(session.user.name) + ' — داده‌ها از ' +
            (window.NAVA_CONFIG && window.NAVA_CONFIG.API_BASE ? 'API زندهٔ نوا' : 'حافظهٔ همین مرورگر (نسخهٔ نمایشی)') + '</p></div>' +
          '<div style="display:flex;gap:8px;align-items:center">' +
            '<button class="btn ghost" id="refresh">به‌روزرسانی</button>' +
            '<button class="btn ghost" id="logout">خروج</button>' +
          '</div>' +
        '</div>' +
        '<div class="stats">' +
          '<div class="stat"><b>' + API.fa(orders.length) + '</b><span>کل سفارش‌ها</span></div>' +
          '<div class="stat"><b>' + API.money(revenue) + '</b><span>مجموع فروش</span></div>' +
          '<div class="stat"><b>' + API.fa(pending) + '</b><span>در انتظار تأیید</span></div>' +
          '<div class="stat"><b>' + API.fa(orders.filter(function (o) { return o.status === 'delivered'; }).length) + '</b><span>تحویل شده</span></div>' +
        '</div>' +
        '<div class="panel">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;flex-wrap:wrap">' +
            '<h2 style="font-size:15px;margin:0;color:var(--purple)">فهرست سفارش‌ها</h2>' +
            '<select class="mini-select" id="filter" style="padding:6px 10px;font-size:12px">' +
              '<option value="all"' + (filter === 'all' ? ' selected' : '') + '>همهٔ وضعیت‌ها</option>' +
              Object.keys(STATUS).map(function (k) {
                return '<option value="' + k + '"' + (filter === k ? ' selected' : '') + '>' + STATUS[k] + '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          (shown.length ? '' +
          '<div class="table-wrap"><table class="admin">' +
            '<thead><tr><th>کد</th><th>تاریخ</th><th>مشتری</th><th>اقلام</th><th>مبلغ</th><th>پرداخت</th><th>وضعیت</th></tr></thead>' +
            '<tbody>' + shown.map(function (o) {
              var d = new Date(o.createdAt);
              var date = isNaN(d) ? '' : d.toLocaleDateString('fa-IR', { year: 'numeric', month: '2-digit', day: '2-digit' });
              return '<tr>' +
                '<td style="font-family:ui-monospace,monospace;font-size:11px" dir="ltr">' + UI.esc(o.code) + '</td>' +
                '<td style="white-space:nowrap">' + UI.esc(date) + '</td>' +
                '<td><b style="font-size:12px">' + UI.esc(o.customer.name) + '</b><br>' +
                  '<span style="font-size:11px;color:var(--muted)" dir="ltr">' + UI.esc(o.customer.phone) + '</span><br>' +
                  '<span style="font-size:11px;color:var(--muted)">' + UI.esc(o.customer.city) + ' — ' + UI.esc(o.customer.address) + '</span></td>' +
                '<td class="order-items">' + o.items.map(function (i) { return UI.esc(i.title) + ' × ' + API.fa(i.qty); }).join('<br>') + '</td>' +
                '<td style="white-space:nowrap;font-weight:700">' + API.money(o.total) + '</td>' +
                '<td style="white-space:nowrap;font-size:11px">' + UI.esc(o.payment) + '<br><span style="color:var(--muted)">' + UI.esc(o.delivery) + '</span></td>' +
                '<td><span class="status-pill status-' + UI.esc(o.status) + '">' + (STATUS[o.status] || o.status) + '</span><br>' +
                  '<select class="mini-select" data-status="' + UI.esc(o.code) + '" style="margin-top:6px">' +
                    Object.keys(STATUS).map(function (k) {
                      return '<option value="' + k + '"' + (o.status === k ? ' selected' : '') + '>' + STATUS[k] + '</option>';
                    }).join('') +
                  '</select></td>' +
              '</tr>';
            }).join('') + '</tbody>' +
          '</table></div>'
          : '<div class="empty-state">سفارشی با این وضعیت نیست.</div>') +
        '</div>';

      $('logout').addEventListener('click', function () {
        API.logout();
        UI.mount('');
        render();
      });
      $('refresh').addEventListener('click', render);
      $('filter').addEventListener('change', function (e) {
        filter = e.target.value;
        render();
      });
      document.querySelectorAll('[data-status]').forEach(function (sel) {
        sel.addEventListener('change', function () {
          API.setOrderStatus(sel.getAttribute('data-status'), sel.value).then(function () {
            UI.toast('وضعیت سفارش به‌روز شد');
            render();
          });
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    UI.mount('').then(render);
  });
})();
