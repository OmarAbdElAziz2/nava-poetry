/* NAVA — admin dashboard.
   Orders placed through the site, plus full create / edit / delete over the content
   the site is built from (books, poets, poem categories, poems) and the site settings.
   Everything writes through the data layer, so the public pages read the new data on
   their next load. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var STATUS = { pending: 'بانتظار التأكيد', shipped: 'تم الإرسال', delivered: 'تم التسليم', canceled: 'ملغى' };
  var state = { tab: 'orders', filter: 'all', editing: null, deleting: null };

  var SCHEMAS = {
    books: {
      title: 'الكتب', addLabel: 'إضافة كتاب', idField: 'slug',
      columns: [
        { l: 'العنوان', fn: function (b) { return b.title; } },
        { l: 'الشاعر', fn: function (b) { var p = poetName(b.poetSlug); return p; } },
        { l: 'السعر', fn: function (b) { return API.money(b.price); } },
        { l: 'المخزون', fn: function (b) { return API.num(b.stock || 0) + ' نسخة'; } }
      ],
      fields: [
        { k: 'title', l: 'عنوان الكتاب', type: 'text', req: true },
        { k: 'poetSlug', l: 'الشاعر', type: 'select', req: true, options: function () { return API.raw('poets').map(function (p) { return { v: p.slug, l: p.name }; }); } },
        { k: 'price', l: 'السعر (تومان)', type: 'number', req: true, min: 1000 },
        { k: 'oldPrice', l: 'السعر قبل الخصم', type: 'number', min: 0 },
        { k: 'pages', l: 'عدد الصفحات', type: 'number', min: 1 },
        { k: 'year', l: 'سنة الطبع', type: 'number', min: 1900 },
        { k: 'binding', l: 'نوع التجليد', type: 'select', options: function () { return [{ v: 'غلاف عادي', l: 'غلاف عادي' }, { v: 'مقوى', l: 'مقوى' }]; } },
        { k: 'stock', l: 'المخزون', type: 'number', min: 0 },
        { k: 'rating', l: 'التقييم (٠ إلى ٥)', type: 'number', min: 0, max: 5, step: '0.1' },
        { k: 'reviews', l: 'عدد المراجعات', type: 'number', min: 0 },
        { k: 'badge', l: 'الشارة (مثلاً الأكثر مبيعاً)', type: 'text' },
        { k: 'image', l: 'صورة الغلاف', type: 'image' },
        { k: 'blurb', l: 'الوصف', type: 'textarea', req: true }
      ]
    },
    poets: {
      title: 'الشعراء', addLabel: 'إضافة شاعر', idField: 'slug',
      columns: [
        { l: 'الاسم', fn: function (p) { return p.name; } },
        { l: 'الاسم الكامل', fn: function (p) { return p.full; } },
        { l: 'الحقبة', fn: function (p) { return p.era; } }
      ],
      fields: [
        { k: 'name', l: 'الاسم المختصر', type: 'text', req: true },
        { k: 'full', l: 'الاسم الكامل', type: 'text', req: true },
        { k: 'era', l: 'الحقبة', type: 'text' },
        { k: 'years', l: 'السنوات', type: 'text' },
        { k: 'note', l: 'اللقب', type: 'text' },
        { k: 'portrait', l: 'الصورة', type: 'image' }
      ]
    },
    poemCategories: {
      title: 'أقسام الشعر', addLabel: 'إضافة قسم', idField: 'slug',
      columns: [
        { l: 'الاسم', fn: function (c) { return c.name; } },
        { l: 'الترتيب', fn: function (c) { return API.num(c.order || 0); } },
        { l: 'الوصف', fn: function (c) { return c.desc || '—'; } }
      ],
      fields: [
        { k: 'name', l: 'اسم القسم', type: 'text', req: true },
        { k: 'order', l: 'ترتيب العرض', type: 'number', min: 1 },
        { k: 'desc', l: 'وصف قصير', type: 'textarea' }
      ]
    },
    poems: {
      title: 'الأبيات', addLabel: 'إضافة بيت', idField: 'id',
      columns: [
        { l: 'الشطر الأول', fn: function (p) { return (p.lines && p.lines[0]) || '—'; } },
        { l: 'الشاعر', fn: function (p) { return poetName(p.poet); } },
        { l: 'القسم', fn: function (p) { return catName(p.cat); } }
      ],
      fields: [
        { k: 'lines', l: 'الأشطر (كل سطر شطر)', type: 'lines', req: true },
        { k: 'poet', l: 'الشاعر', type: 'select', req: true, options: function () { return API.raw('poets').map(function (p) { return { v: p.slug, l: p.name }; }); } },
        { k: 'cat', l: 'القسم', type: 'select', req: true, options: function () { return API.raw('poemCategories').map(function (c) { return { v: c.slug, l: c.name }; }); } },
        { k: 'date', l: 'التاريخ (2024-12-12)', type: 'text', req: true },
        { k: 'likes', l: 'عدد الإعجابات', type: 'number', min: 0 }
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
        '<h1 style="font-size:19px;margin:0 0 4px;color:var(--purple)">لوحة إدارة دار نوا</h1>' +
        '<p style="font-size:12px;color:var(--muted);margin:0 0 16px">سجّل الدخول لإدارة الطلبات ومحتوى الموقع.</p>' +
        '<form id="admin-login" novalidate>' +
          '<p class="err" id="err" hidden></p>' +
          '<div class="field"><label for="email">بريد المدير</label><input id="email" type="email" dir="ltr" required value="admin@nava-pub.ir"></div>' +
          '<div class="field"><label for="pass">كلمة المرور</label><input id="pass" type="password" dir="ltr" required></div>' +
          '<button class="btn wide" type="submit">دخول اللوحة</button>' +
        '</form>' +
        '<div class="hint-box">حساب المدير التجريبي:<br><code>admin@nava-pub.ir</code> / <code>Nava@1403</code></div>' +
      '</div>';
  }
  function bindLogin() {
    $('admin-login').addEventListener('submit', function (e) {
      e.preventDefault();
      API.login($('email').value.trim(), $('pass').value).then(function (res) {
        if (!res.ok) { $('err').hidden = false; $('err').textContent = res.error || 'تعذّر تسجيل الدخول.'; return; }
        if (res.user.role !== 'admin') { $('err').hidden = false; $('err').textContent = 'هذا الحساب لا يملك صلاحية الإدارة.'; return; }
        UI.mount('');
        render();
      });
    });
  }

  /* ---------- shell ---------- */
  function tabs() {
    var items = [
      { k: 'orders', l: 'الطلبات' },
      { k: 'books', l: 'الكتب' },
      { k: 'poets', l: 'الشعراء' },
      { k: 'poemCategories', l: 'أقسام الشعر' },
      { k: 'poems', l: 'الأبيات' },
      { k: 'settings', l: 'إعدادات الموقع' }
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
        '<div class="stat"><b>' + API.num(orders.length) + '</b><span>كل الطلبات</span></div>' +
        '<div class="stat"><b>' + API.money(revenue) + '</b><span>إجمالي المبيعات</span></div>' +
        '<div class="stat"><b>' + API.num(pending) + '</b><span>بانتظار التأكيد</span></div>' +
        '<div class="stat"><b>' + API.num(orders.filter(function (o) { return o.status === 'delivered'; }).length) + '</b><span>تم التسليم</span></div>' +
      '</div>' +
      '<div class="panel">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;flex-wrap:wrap">' +
          '<h2 style="font-size:15px;margin:0;color:var(--purple)">قائمة الطلبات</h2>' +
          '<select class="mini-select" id="filter" style="padding:6px 10px;font-size:12px">' +
            '<option value="all"' + (state.filter === 'all' ? ' selected' : '') + '>كل الحالات</option>' +
            Object.keys(STATUS).map(function (k) {
              return '<option value="' + k + '"' + (state.filter === k ? ' selected' : '') + '>' + STATUS[k] + '</option>';
            }).join('') +
          '</select>' +
        '</div>' +
        (shown.length ? '<div class="table-wrap"><table class="admin">' +
          '<thead><tr><th>الرمز</th><th>التاريخ</th><th>العميل</th><th>العناصر</th><th>المبلغ</th><th>الدفع</th><th>الحالة</th></tr></thead>' +
          '<tbody>' + shown.map(function (o) {
            var d = new Date(o.createdAt);
            var date = isNaN(d) ? '' : d.toLocaleDateString('ar-EG', { year: 'numeric', month: '2-digit', day: '2-digit' });
            return '<tr>' +
              '<td style="font-family:ui-monospace,monospace;font-size:11px" dir="ltr">' + UI.esc(o.code) + '</td>' +
              '<td style="white-space:nowrap">' + UI.esc(date) + '</td>' +
              '<td><b style="font-size:12px">' + UI.esc(o.customer.name) + '</b><br>' +
                '<span style="font-size:11px;color:var(--muted)" dir="ltr">' + UI.esc(o.customer.phone) + '</span><br>' +
                '<span style="font-size:11px;color:var(--muted)">' + UI.esc(o.customer.city) + ' — ' + UI.esc(o.customer.address) + '</span></td>' +
              '<td class="order-items">' + o.items.map(function (i) { return UI.esc(i.title) + ' × ' + API.num(i.qty); }).join('<br>') + '</td>' +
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
          : '<div class="empty-state">لا يوجد طلب بهذه الحالة.</div>') +
      '</div>';
  }
  function bindOrders() {
    if ($('filter')) $('filter').addEventListener('change', function (e) { state.filter = e.target.value; render(); });
    document.querySelectorAll('[data-status]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        API.setOrderStatus(sel.getAttribute('data-status'), sel.value).then(function () {
          UI.toast('تم تحديث حالة الطلب');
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
          '<h2 style="font-size:15px;margin:0;color:var(--purple)">' + schema.title + ' <span style="color:var(--muted);font-weight:400;font-size:12px">(' + API.num(rows.length) + ')</span></h2>' +
          '<button class="btn" id="add-entity">' + schema.addLabel + '</button>' +
        '</div>' +
        (rows.length ? '<div class="table-wrap"><table class="admin">' +
          '<thead><tr>' + schema.columns.map(function (c) { return '<th>' + c.l + '</th>'; }).join('') + '<th>إجراءات</th></tr></thead>' +
          '<tbody>' + rows.map(function (row, idx) {
            return '<tr>' +
              schema.columns.map(function (c) { return '<td>' + UI.esc(c.fn(row) || '') + '</td>'; }).join('') +
              '<td style="white-space:nowrap">' +
                '<button class="mini-btn" data-edit="' + idx + '">تعديل</button>' +
                '<button class="mini-btn danger" data-del="' + idx + '">حذف</button>' +
              '</td></tr>';
          }).join('') + '</tbody></table></div>'
          : '<div class="empty-state">لم يُضف أي عنصر بعد. استخدم الزر أعلاه.</div>') +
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
        '<h3>' + (isNew ? schema.addLabel : 'تعديل ' + (data.title || data.name || '')) + '</h3>' +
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
            '<button class="btn" type="submit">حفظ</button>' +
            '<button class="btn ghost" type="button" id="form-cancel">إلغاء</button>' +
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
          if (isNaN(n)) { problems.push(f.l + ' (ليس رقماً)'); return; }
          if (f.min != null && n < f.min) problems.push(f.l + ' (أقل من الحد الأدنى)');
          if (f.max != null && n > f.max) problems.push(f.l + ' (أكثر من الحد الأقصى)');
          out[f.k] = n;
          return;
        }
        if (f.req && !String(raw).trim()) problems.push(f.l);
        out[f.k] = String(raw).trim();
      });
      if (problems.length) {
        err.hidden = false;
        err.textContent = 'صحّح هذه الحقول: ' + problems.join('، ');
        return;
      }
      if (!out[schema.idField]) out[schema.idField] = API.slugify(out.title || out.name || out.lines && out.lines[0]);
      API.saveEntity(entity, out).then(function () {
        overlay.remove();
        UI.toast(isNew ? 'حُفظ العنصر الجديد' : 'حُفظت التعديلات');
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
        '<p style="font-size:12.5px;color:var(--muted);margin:0 0 16px">سيُحذف هذا العنصر من الموقع نهائياً. هل أنت متأكد؟</p>' +
        '<div style="display:flex;gap:10px">' +
          '<button class="btn danger" id="do-del">نعم، احذفه</button>' +
          '<button class="btn ghost" id="cancel-del">إلغاء</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);
    overlay.querySelector('#cancel-del').addEventListener('click', function () { overlay.remove(); });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.remove(); });
    overlay.querySelector('#do-del').addEventListener('click', function () {
      API.deleteEntity(entity, record[schema.idField]).then(function () {
        overlay.remove();
        UI.toast('حُذف العنصر');
        render();
      });
    });
  }

  /* ---------- settings ---------- */
  var SETTING_FIELDS = [
    { k: 'brand', l: 'الاسم اللاتيني (الشعار)', req: true },
    { k: 'brandAr', l: 'الاسم العربي', req: true },
    { k: 'tagline', l: 'العبارة التعريفية', req: true },
    { k: 'since', l: 'سنة التأسيس', req: true },
    { k: 'hero.titleTop', l: 'العنوان الرئيسي — السطر الأول', req: true },
    { k: 'hero.titleBottom', l: 'العنوان الرئيسي — السطر الثاني', req: true },
    { k: 'hero.lead', l: 'النص تحت العنوان', req: true, type: 'textarea' },
    { k: 'contact.address', l: 'العنوان', req: true, type: 'textarea' },
    { k: 'contact.phone', l: 'الهاتف', req: true },
    { k: 'contact.phoneHref', l: 'الهاتف للاتصال (أرقام لاتينية)', req: true },
    { k: 'contact.email', l: 'البريد الإلكتروني', req: true },
    { k: 'contact.hours', l: 'ساعات العمل', req: true },
    { k: 'shipping.cost', l: 'كلفة التوصيل (تومان)', req: true, type: 'number', min: 0 },
    { k: 'shipping.freeOver', l: 'توصيل مجاني فوق (تومان)', req: true, type: 'number', min: 0 },
    { k: 'shipping.note', l: 'ملاحظة التوصيل', req: true }
  ];
  function settingsView(settings) {
    return '<div class="panel"><h2 style="font-size:15px;margin:0 0 14px;color:var(--purple)">إعدادات الموقع</h2>' +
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
        '<button class="btn" type="submit">حفظ الإعدادات</button>' +
        '<button class="btn ghost" type="button" id="reset-content">استعادة البيانات الأصلية</button>' +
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
      if (problems.length) { err.hidden = false; err.textContent = 'صحّح هذه الحقول: ' + problems.join('، '); return; }
      err.hidden = true;
      var merged = Object.assign({}, settings);
      SETTING_FIELDS.forEach(function (f) {
        var value = getPath(patch, f.k);
        setPath(merged, f.k, value);
      });
      API.saveSettings(merged).then(function () {
        UI.mount('');
        UI.toast('حُفظت الإعدادات');
        render();
      });
    });
    $('reset-content').addEventListener('click', function () {
      if (!window.confirm('ستعود كل تغييرات المحتوى إلى حالتها الأولى. هل تريد المتابعة؟')) return;
      API.resetContent().then(function () {
        UI.mount('');
        UI.toast('أُعيدت البيانات الأصلية');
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
      '<div><h1 style="font-size:21px;margin:0;color:var(--purple)">لوحة إدارة دار نوا</h1>' +
      '<p style="font-size:12px;color:var(--muted);margin:2px 0 0">أهلاً بك، ' + UI.esc(session.user.name) + ' — البيانات من ' +
        (window.NAVA_CONFIG && window.NAVA_CONFIG.API_BASE ? 'واجهة نوا الحيّة' : 'ذاكرة هذا المتصفح (نسخة عرض)') + '</p></div>' +
      '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
        '<a class="btn ghost" href="index.html">عرض الموقع</a>' +
        '<button class="btn ghost" id="refresh">تحديث</button>' +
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
