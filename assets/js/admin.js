/* NAVA — admin dashboard.
   Orders placed through the site, plus full create / edit / delete over the content
   the site is built from (books, poets, poem categories, poems) and the site settings.
   Everything writes through the data layer, so the public pages read the new data on
   their next load. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var STATUS = { pending: 'در انتظار تأیید', shipped: 'ارسال شده', delivered: 'تحویل شده', canceled: 'لغو شده' };
  var state = { tab: 'orders', filter: 'all', editing: null, deleting: null };

  var SCHEMAS = {
    books: {
      title: 'کتاب‌ها', addLabel: 'افزودن کتاب', idField: 'slug',
      columns: [
        { l: 'عنوان', fn: function (b) { return b.title; } },
        { l: 'شاعر', fn: function (b) { var p = poetName(b.poetSlug); return p; } },
        { l: 'قیمت', fn: function (b) { return API.money(b.price); } },
        { l: 'موجودی', fn: function (b) { return API.fa(b.stock || 0) + ' نسخه'; } }
      ],
      fields: [
        { k: 'title', l: 'عنوان کتاب', type: 'text', req: true },
        { k: 'poetSlug', l: 'شاعر', type: 'select', req: true, options: function () { return API.raw('poets').map(function (p) { return { v: p.slug, l: p.name }; }); } },
        { k: 'price', l: 'قیمت (تومان)', type: 'number', req: true, min: 1000 },
        { k: 'oldPrice', l: 'قیمت پیش از تخفیف', type: 'number', min: 0 },
        { k: 'pages', l: 'تعداد صفحه', type: 'number', min: 1 },
        { k: 'year', l: 'سال چاپ', type: 'number', min: 1300 },
        { k: 'binding', l: 'نوع جلد', type: 'select', options: function () { return [{ v: 'شمیز', l: 'شمیز' }, { v: 'گالینگور', l: 'گالینگور' }]; } },
        { k: 'stock', l: 'موجودی', type: 'number', min: 0 },
        { k: 'rating', l: 'امتیاز (۰ تا ۵)', type: 'number', min: 0, max: 5, step: '0.1' },
        { k: 'reviews', l: 'تعداد نظر', type: 'number', min: 0 },
        { k: 'badge', l: 'برچسب (مثلاً پرفروش)', type: 'text' },
        { k: 'image', l: 'تصویر جلد', type: 'image' },
        { k: 'blurb', l: 'توضیح', type: 'textarea', req: true }
      ]
    },
    poets: {
      title: 'شاعران', addLabel: 'افزودن شاعر', idField: 'slug',
      columns: [
        { l: 'نام', fn: function (p) { return p.name; } },
        { l: 'نام کامل', fn: function (p) { return p.full; } },
        { l: 'دوره', fn: function (p) { return p.era; } }
      ],
      fields: [
        { k: 'name', l: 'نام کوتاه', type: 'text', req: true },
        { k: 'full', l: 'نام کامل', type: 'text', req: true },
        { k: 'era', l: 'دوره', type: 'text' },
        { k: 'years', l: 'سال‌ها', type: 'text' },
        { k: 'note', l: 'لقب', type: 'text' },
        { k: 'portrait', l: 'تصویر', type: 'image' }
      ]
    },
    poemCategories: {
      title: 'دسته‌بندی اشعار', addLabel: 'افزودن دسته', idField: 'slug',
      columns: [
        { l: 'نام', fn: function (c) { return c.name; } },
        { l: 'ترتیب', fn: function (c) { return API.fa(c.order || 0); } },
        { l: 'توضیح', fn: function (c) { return c.desc || '—'; } }
      ],
      fields: [
        { k: 'name', l: 'نام دسته', type: 'text', req: true },
        { k: 'order', l: 'ترتیب نمایش', type: 'number', min: 1 },
        { k: 'desc', l: 'توضیح کوتاه', type: 'textarea' }
      ]
    },
    poems: {
      title: 'اشعار', addLabel: 'افزودن شعر', idField: 'id',
      columns: [
        { l: 'مصراع اول', fn: function (p) { return (p.lines && p.lines[0]) || '—'; } },
        { l: 'شاعر', fn: function (p) { return poetName(p.poet); } },
        { l: 'دسته', fn: function (p) { return catName(p.cat); } }
      ],
      fields: [
        { k: 'lines', l: 'مصراع‌ها (هر خط یک مصراع)', type: 'lines', req: true },
        { k: 'poet', l: 'شاعر', type: 'select', req: true, options: function () { return API.raw('poets').map(function (p) { return { v: p.slug, l: p.name }; }); } },
        { k: 'cat', l: 'دسته', type: 'select', req: true, options: function () { return API.raw('poemCategories').map(function (c) { return { v: c.slug, l: c.name }; }); } },
        { k: 'date', l: 'تاریخ (۱۴۰۳-۰۹-۱۲)', type: 'text', req: true },
        { k: 'likes', l: 'تعداد پسند', type: 'number', min: 0 }
      ]
    }
  };

  function poetName(slug) {
    var p = API.raw('poets').filter(function (x) { return x.slug === slug; })[0];
    return p ? p.name : '—';
  }
  function catName(slug) {
    var c = API.raw('poemCategories').filter(function (x) { return x.slug === slug; })[0];
    return c ? c.name : '—';
  }
  function getPath(obj, path) {
    return path.split('.').reduce(function (o, k) { return o ? o[k] : undefined; }, obj);
  }
  function setPath(obj, path, value) {
    var parts = path.split('.');
    var cur = obj;
    for (var i = 0; i < parts.length - 1; i++) { cur[parts[i]] = cur[parts[i]] || {}; cur = cur[parts[i]]; }
    cur[parts[parts.length - 1]] = value;
    return obj;
  }

  /* ---------- login ---------- */
  function loginMarkup() {
    return '' +
      '<div class="admin-login panel">' +
        '<h1 style="font-size:19px;margin:0 0 4px;color:var(--purple)">پنل مدیر نشر نوا</h1>' +
        '<p style="font-size:12px;color:var(--muted);margin:0 0 16px">برای مدیریت سفارش‌ها و محتوای سایت وارد شوید.</p>' +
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
        if (!res.ok) { $('err').hidden = false; $('err').textContent = res.error || 'ورود ناموفق بود.'; return; }
        if (res.user.role !== 'admin') { $('err').hidden = false; $('err').textContent = 'این حساب دسترسی مدیر ندارد.'; return; }
        UI.mount('');
        render();
      });
    });
  }

  /* ---------- shell ---------- */
  function tabs() {
    var items = [
      { k: 'orders', l: 'سفارش‌ها' },
      { k: 'books', l: 'کتاب‌ها' },
      { k: 'poets', l: 'شاعران' },
      { k: 'poemCategories', l: 'دسته‌بندی اشعار' },
      { k: 'poems', l: 'اشعار' },
      { k: 'settings', l: 'تنظیمات سایت' }
    ];
    return '<div class="admin-tabs">' + items.map(function (i) {
      return '<button data-tab="' + i.k + '" class="' + (state.tab === i.k ? 'on' : '') + '">' + i.l + '</button>';
    }).join('') + '</div>';
  }
  function bindTabs() {
    document.querySelectorAll('.admin-tabs [data-tab]').forEach(function (b) {
      b.addEventListener('click', function () { state.tab = b.getAttribute('data-tab'); render(); });
    });
  }

  /* ---------- orders ---------- */
  function ordersView(orders) {
    var revenue = 0, pending = 0;
    orders.forEach(function (o) { revenue += Number(o.total || 0); if (o.status === 'pending') pending++; });
    var shown = state.filter === 'all' ? orders : orders.filter(function (o) { return o.status === state.filter; });
    return '' +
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
            '<option value="all"' + (state.filter === 'all' ? ' selected' : '') + '>همهٔ وضعیت‌ها</option>' +
            Object.keys(STATUS).map(function (k) {
              return '<option value="' + k + '"' + (state.filter === k ? ' selected' : '') + '>' + STATUS[k] + '</option>';
            }).join('') +
          '</select>' +
        '</div>' +
        (shown.length ? '<div class="table-wrap"><table class="admin">' +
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
          }).join('') + '</tbody></table></div>'
          : '<div class="empty-state">سفارشی با این وضعیت نیست.</div>') +
      '</div>';
  }
  function bindOrders() {
    if ($('filter')) $('filter').addEventListener('change', function (e) { state.filter = e.target.value; render(); });
    document.querySelectorAll('[data-status]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        API.setOrderStatus(sel.getAttribute('data-status'), sel.value).then(function () {
          UI.toast('وضعیت سفارش به‌روز شد');
          render();
        });
      });
    });
  }

  /* ---------- generic CRUD ---------- */
  function crudView(entity) {
    var schema = SCHEMAS[entity];
    var rows = API.raw(entity);
    return '' +
      '<div class="panel">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap">' +
          '<h2 style="font-size:15px;margin:0;color:var(--purple)">' + schema.title + ' <span style="color:var(--muted);font-weight:400;font-size:12px">(' + API.fa(rows.length) + ')</span></h2>' +
          '<button class="btn" id="add-entity">' + schema.addLabel + '</button>' +
        '</div>' +
        (rows.length ? '<div class="table-wrap"><table class="admin">' +
          '<thead><tr>' + schema.columns.map(function (c) { return '<th>' + c.l + '</th>'; }).join('') + '<th>عملیات</th></tr></thead>' +
          '<tbody>' + rows.map(function (row, idx) {
            return '<tr>' +
              schema.columns.map(function (c) { return '<td>' + UI.esc(c.fn(row) || '') + '</td>'; }).join('') +
              '<td style="white-space:nowrap">' +
                '<button class="mini-btn" data-edit="' + idx + '">ویرایش</button>' +
                '<button class="mini-btn danger" data-del="' + idx + '">حذف</button>' +
              '</td></tr>';
          }).join('') + '</tbody></table></div>'
          : '<div class="empty-state">هنوز موردی ثبت نشده است. با دکمهٔ بالا اضافه کنید.</div>') +
      '</div>';
  }
  function bindCrud(entity) {
    var schema = SCHEMAS[entity];
    var rows = API.raw(entity);
    if ($('add-entity')) $('add-entity').addEventListener('click', function () { openForm(entity, null); });
    document.querySelectorAll('[data-edit]').forEach(function (b) {
      b.addEventListener('click', function () { openForm(entity, rows[Number(b.getAttribute('data-edit'))]); });
    });
    document.querySelectorAll('[data-del]').forEach(function (b) {
      b.addEventListener('click', function () { openConfirm(entity, rows[Number(b.getAttribute('data-del'))]); });
    });
  }

  function openForm(entity, record) {
    var schema = SCHEMAS[entity];
    var isNew = !record;
    var data = record ? JSON.parse(JSON.stringify(record)) : {};
    var overlay = document.createElement('div');
    overlay.className = 'modal-backdrop';
    overlay.innerHTML = '' +
      '<div class="modal panel" role="dialog" aria-modal="true">' +
        '<h3>' + (isNew ? schema.addLabel : 'ویرایش ' + (data.title || data.name || '')) + '</h3>' +
        '<p class="err" id="form-err" hidden></p>' +
        '<form id="entity-form" novalidate>' +
          schema.fields.map(function (f) {
            var val = data[f.k] == null ? '' : data[f.k];
            if (f.type === 'select') {
              var opts = f.options ? f.options() : [];
              return '<div class="field"><label>' + f.l + '</label><select name="' + f.k + '"' + (f.req ? ' required' : '') + '>' +
                opts.map(function (o) { return '<option value="' + UI.esc(o.v) + '"' + (String(val) === String(o.v) ? ' selected' : '') + '>' + UI.esc(o.l) + '</option>'; }).join('') +
                '</select></div>';
            }
            if (f.type === 'textarea') {
              return '<div class="field"><label>' + f.l + '</label><textarea name="' + f.k + '"' + (f.req ? ' required' : '') + '>' + UI.esc(val) + '</textarea></div>';
            }
            if (f.type === 'lines') {
              return '<div class="field"><label>' + f.l + '</label><textarea name="' + f.k + '" rows="5" required>' + UI.esc((val || []).join('\n')) + '</textarea></div>';
            }
            if (f.type === 'image') {
              var imgs = ['cover-1', 'cover-2', 'cover-3', 'cover-4', 'cover-5', 'cover-6', 'cover-7', 'cover-8', 'cover-9', 'cover-10', 'cover-11', 'cover-12',
                'poet-hafez', 'poet-saadi', 'poet-rumi', 'poet-khayyam', 'poet-attar', 'poet-nezami', 'poet-rudaki', 'poet-jami', 'poet-shams'];
              return '<div class="field"><label>' + f.l + '</label><select name="' + f.k + '">' +
                imgs.map(function (n) {
                  var path = 'assets/img/' + n + '.jpg';
                  return '<option value="' + path + '"' + (val === path ? ' selected' : '') + '>' + n + '</option>';
                }).join('') + '</select></div>';
            }
            return '<div class="field"><label>' + f.l + '</label><input name="' + f.k + '" type="' + (f.type === 'number' ? 'number' : 'text') + '"' +
              (f.type === 'number' ? ' step="' + (f.step || '1') + '"' : '') +
              (f.min != null ? ' min="' + f.min + '"' : '') + (f.max != null ? ' max="' + f.max + '"' : '') +
              (f.req ? ' required' : '') + ' value="' + UI.esc(val) + '"></div>';
          }).join('') +
          '<div style="display:flex;gap:10px;margin-top:8px">' +
            '<button class="btn" type="submit">ذخیره</button>' +
            '<button class="btn ghost" type="button" id="form-cancel">انصراف</button>' +
          '</div>' +
        '</form>' +
      '</div>';
    document.body.appendChild(overlay);
    overlay.querySelector('#form-cancel').addEventListener('click', function () { overlay.remove(); });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.remove(); });

    overlay.querySelector('#entity-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var err = overlay.querySelector('#form-err');
      var out = record ? JSON.parse(JSON.stringify(record)) : {};
      var problems = [];
      schema.fields.forEach(function (f) {
        var input = e.target.elements[f.k];
        var raw = input.value;
        if (f.type === 'lines') {
          var lines = raw.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
          if (f.req && lines.length < 1) problems.push(f.l);
          out[f.k] = lines;
          return;
        }
        if (f.type === 'number') {
          if (String(raw).trim() === '') {
            if (f.req) { problems.push(f.l); return; }
            if (record && record[f.k] != null) out[f.k] = record[f.k];
            else delete out[f.k];
            return;
          }
          var n = Number(raw);
          if (isNaN(n)) { problems.push(f.l + ' (عدد نیست)'); return; }
          if (f.min != null && n < f.min) problems.push(f.l + ' (کمتر از حد مجاز)');
          if (f.max != null && n > f.max) problems.push(f.l + ' (بیشتر از حد مجاز)');
          out[f.k] = n;
          return;
        }
        if (f.req && !String(raw).trim()) problems.push(f.l);
        out[f.k] = String(raw).trim();
      });
      if (problems.length) {
        err.hidden = false;
        err.textContent = 'این فیلدها را درست کنید: ' + problems.join('، ');
        return;
      }
      if (!out[schema.idField]) out[schema.idField] = API.slugify(out.title || out.name || out.lines && out.lines[0]);
      API.saveEntity(entity, out).then(function () {
        overlay.remove();
        UI.toast(isNew ? 'مورد جدید ذخیره شد' : 'تغییرات ذخیره شد');
        render();
      });
    });
  }

  function openConfirm(entity, record) {
    var schema = SCHEMAS[entity];
    var label = record.title || record.name || (record.lines && record.lines[0]) || record[schema.idField];
    var overlay = document.createElement('div');
    overlay.className = 'modal-backdrop';
    overlay.innerHTML = '' +
      '<div class="modal panel confirm" role="alertdialog" aria-modal="true">' +
        '<h3>حذف ' + UI.esc(label) + '</h3>' +
        '<p style="font-size:12.5px;color:var(--muted);margin:0 0 16px">این مورد برای همیشه از سایت حذف می‌شود. مطمئن هستید؟</p>' +
        '<div style="display:flex;gap:10px">' +
          '<button class="btn danger" id="do-del">بله، حذف کن</button>' +
          '<button class="btn ghost" id="cancel-del">انصراف</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);
    overlay.querySelector('#cancel-del').addEventListener('click', function () { overlay.remove(); });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.remove(); });
    overlay.querySelector('#do-del').addEventListener('click', function () {
      API.deleteEntity(entity, record[schema.idField]).then(function () {
        overlay.remove();
        UI.toast('مورد حذف شد');
        render();
      });
    });
  }

  /* ---------- settings ---------- */
  var SETTING_FIELDS = [
    { k: 'brand', l: 'نام لاتین (نشان)', req: true },
    { k: 'brandFa', l: 'نام فارسی', req: true },
    { k: 'tagline', l: 'شعار کوتاه', req: true },
    { k: 'since', l: 'سال آغاز فعالیت', req: true },
    { k: 'hero.titleTop', l: 'تیتر اصلی — خط اول', req: true },
    { k: 'hero.titleBottom', l: 'تیتر اصلی — خط دوم', req: true },
    { k: 'hero.lead', l: 'متن زیر تیتر', req: true, type: 'textarea' },
    { k: 'contact.address', l: 'نشانی', req: true, type: 'textarea' },
    { k: 'contact.phone', l: 'تلفن', req: true },
    { k: 'contact.phoneHref', l: 'تلفن برای تماس (لاتین)', req: true },
    { k: 'contact.email', l: 'ایمیل', req: true },
    { k: 'contact.hours', l: 'ساعت کاری', req: true },
    { k: 'shipping.cost', l: 'هزینهٔ ارسال (تومان)', req: true, type: 'number', min: 0 },
    { k: 'shipping.freeOver', l: 'ارسال رایگان از (تومان)', req: true, type: 'number', min: 0 },
    { k: 'shipping.note', l: 'یادداشت ارسال', req: true }
  ];
  function settingsView(settings) {
    return '<div class="panel"><h2 style="font-size:15px;margin:0 0 14px;color:var(--purple)">تنظیمات سایت</h2>' +
      '<form id="settings-form"><div class="grid-2">' +
      SETTING_FIELDS.map(function (f) {
        var val = getPath(settings, f.k);
        if (f.type === 'textarea') {
          return '<div class="field"><label>' + f.l + '</label><textarea name="' + f.k + '"' + (f.req ? ' required' : '') + '>' + UI.esc(val == null ? '' : val) + '</textarea></div>';
        }
        return '<div class="field"><label>' + f.l + '</label><input name="' + f.k + '" type="' + (f.type === 'number' ? 'number' : 'text') + '"' +
          (f.req ? ' required' : '') + ' value="' + UI.esc(val == null ? '' : val) + '"></div>';
      }).join('') +
      '</div><div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap">' +
        '<button class="btn" type="submit">ذخیرهٔ تنظیمات</button>' +
        '<button class="btn ghost" type="button" id="reset-content">بازگردانی داده‌های اولیه</button>' +
      '</div><p class="err" id="set-err" hidden></p></form></div>';
  }
  function bindSettings(settings) {
    $('settings-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var err = $('set-err');
      var patch = {};
      var problems = [];
      SETTING_FIELDS.forEach(function (f) {
        var raw = e.target.elements[f.k].value;
        if (f.req && !String(raw).trim()) problems.push(f.l);
        if (f.type === 'number') {
          var n = Number(raw);
          if (isNaN(n) || n < 0) problems.push(f.l);
          setPath(patch, f.k, isNaN(n) ? 0 : n);
        } else {
          setPath(patch, f.k, String(raw).trim());
        }
      });
      if (problems.length) { err.hidden = false; err.textContent = 'این فیلدها را درست کنید: ' + problems.join('، '); return; }
      err.hidden = true;
      var merged = Object.assign({}, settings);
      SETTING_FIELDS.forEach(function (f) {
        var value = getPath(patch, f.k);
        setPath(merged, f.k, value);
      });
      API.saveSettings(merged).then(function () {
        UI.mount('');
        UI.toast('تنظیمات ذخیره شد');
        render();
      });
    });
    $('reset-content').addEventListener('click', function () {
      if (!window.confirm('همهٔ تغییرات محتوا به حالت اولیه برمی‌گردد. ادامه می‌دهید؟')) return;
      API.resetContent().then(function () {
        UI.mount('');
        UI.toast('داده‌های اولیه بازگردانده شد');
        render();
      });
    });
  }

  /* ---------- render ---------- */
  function render() {
    var session = API.session();
    var host = $('admin-host');
    if (!session || !session.user || session.user.role !== 'admin') {
      host.innerHTML = loginMarkup();
      bindLogin();
      return;
    }
    API.orders().then(function (orders) {
      if (state.tab === 'orders') {
        host.innerHTML = shellHead(session) + tabs() + ordersView(orders);
        bindTabs(); bindOrders();
      } else if (state.tab === 'settings') {
        API.settings().then(function (settings) {
          host.innerHTML = shellHead(session) + tabs() + settingsView(settings);
          bindTabs(); bindSettings(settings);
        });
      } else {
        host.innerHTML = shellHead(session) + tabs() + crudView(state.tab);
        bindTabs(); bindCrud(state.tab);
      }
    });
  }
  function shellHead(session) {
    return '<div class="admin-top">' +
      '<div><h1 style="font-size:21px;margin:0;color:var(--purple)">پنل مدیریت نشر نوا</h1>' +
      '<p style="font-size:12px;color:var(--muted);margin:2px 0 0">خوش آمدید، ' + UI.esc(session.user.name) + ' — داده‌ها از ' +
        (window.NAVA_CONFIG && window.NAVA_CONFIG.API_BASE ? 'API زندهٔ نوا' : 'حافظهٔ همین مرورگر (نسخهٔ نمایشی)') + '</p></div>' +
      '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
        '<a class="btn ghost" href="index.html">مشاهدهٔ سایت</a>' +
        '<button class="btn ghost" id="refresh">به‌روزرسانی</button>' +
        '<button class="btn ghost" id="logout">خروج</button>' +
      '</div></div>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    UI.mount('').then(function () {
      render();
      document.addEventListener('click', function (e) {
        if (e.target.id === 'logout') { API.logout(); UI.mount(''); render(); }
        if (e.target.id === 'refresh') render();
      });
    });
  });
})();
