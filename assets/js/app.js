/* Top Incenses storefront — "Evening Boutique" */
(function () {
  'use strict';

  /* ---------------- config ---------------- */
  var CFG = {
    wa: '971562214460',
    phone: '+971562214460',
    phoneLabel: '+971 56 221 4460',
    email: 'info@topincenses.com',
    instagram: 'https://www.instagram.com/top_incenses/',
    facebook: 'https://www.facebook.com/toptoobsudan',
    youtube: 'https://www.youtube.com/', // TODO: replace with the brand's channel URL ('' hides the icon)
    cur: 'د.إ'
  };
  // window.TI_IMG exists only in the single-file preview build (embedded photos)
  var SRC = function (path) { return (window.TI_IMG && window.TI_IMG[path]) || path; };
  var IMG = function (f) { return SRC('assets/img/p/' + f + '.jpg'); };
  var CATS = [
    { id: 204, slug: 'perfumes', n: 'العطور والخُمرة', img: '1000384177', desc: 'خُمرة سودانية أصيلة وعطور ومرشّات فاخرة بثبات يدوم.' },
    { id: 203, slug: 'incense', n: 'البخور', img: '20251026_131000', desc: 'صندل، شاف، مبثوث وعنفر — بخور سوداني مُعتّق من خامات طبيعية.' },
    { id: 202, slug: 'care', n: 'العناية بالبشرة والشعر', img: '1000409022', desc: 'دلكة وصابونيات وكريمات وحنّة لعناية متكاملة على الطريقة السودانية.' },
    { id: 258, slug: 'offers', n: 'عروض الشهر', img: '1000470230', hot: true, desc: 'خصومات حصرية لفترة محدودة على مختارات من منتجاتنا.' },
    { id: 226, slug: 'under-50', n: 'أقل من ٥٠ درهم', img: 'Untitled-design-2', desc: 'لمسات فاخرة بأسعار في المتناول — مثالية للتجربة والإهداء.' }
  ];
  var POLICIES = { terms: 'الشروط والأحكام', privacy: 'سياسة الخصوصية', refund: 'سياسة الإرجاع والاسترداد', shipping: 'سياسة الشحن والتوصيل' };
  var COUNTRIES = ['الإمارات العربية المتحدة', 'السعودية', 'قطر', 'الكويت', 'البحرين', 'عُمان', 'السودان', 'مصر', 'المملكة المتحدة', 'الولايات المتحدة', 'دولة أخرى'];
  var TERMS = ['خمرة', 'صندل', 'شاف العرائس', 'دلكة', 'مستكة', 'عنفر', 'صابونية', 'مرش'];
  var BRIDAL = [12870, 12698, 11002, 12697, 12695, 13109];
  var FINDER = [
    { key: 'occ', q: 'ما المناسبة؟', opts: [['bride', 'تجهيز عروس', 'خُمرة وشاف ودلكة لريحة العروس'], ['home', 'ريحة البيت', 'بخور ومبثوث يعطّر المكان'], ['daily', 'إطلالة يومية', 'عطور ومرشّات وعناية'], ['gift', 'هدية', 'بوكسات ومجموعات جاهزة']] },
    { key: 'fam', q: 'أي ريحة تشبهك؟', opts: [['woody', 'خشبية دافئة', 'صندل وعنفر'], ['musk', 'مسكية ناعمة', 'مسك وروائح نظيفة'], ['floral', 'زهرية منعشة', 'ورد وبرتقال ومحلب'], ['smoky', 'بخورية عميقة', 'شاف ولبان ومستكة']] },
    { key: 'bud', q: 'كم ميزانيتك؟', opts: [['0-50', 'أقل من ٥٠ د.إ', 'للتجربة والإهداء'], ['50-150', '٥٠ – ١٥٠ د.إ', 'الأكثر اختياراً'], ['150-500', '١٥٠ – ٥٠٠ د.إ', 'أحجام أكبر وباقات'], ['', 'مفتوحة', 'أرني الأفضل']] }
  ];
  var KW = {
    bride: ['عروس', 'عرائس', 'عرايس', 'خمرة', 'دلكة', 'شهر العسل', 'حنة', 'ضفرة'],
    home: ['بخور', 'مبخر', 'مبثوث', 'شاف', 'عنفر'],
    daily: ['عطر', 'مرش', 'صابون', 'كريم', 'زيت', 'مسك'],
    gift: ['بوكس', 'box', 'مجموعة', 'أنواع', 'باقة', 'mix'],
    woody: ['صندل', 'عنفر', 'فليكس'],
    musk: ['مسك', 'باريس'],
    floral: ['ورد', 'برتقال', 'محلب', 'ضفرة', 'نورا', 'عكر', 'bubble'],
    smoky: ['لبان', 'شاف', 'مستكة', 'عود', 'مبثوث']
  };
  var OCC_CATS = { home: [203], daily: [204, 202] };
  var FAQ = [
    ['كم تستغرق مدة التوصيل؟', 'داخل الإمارات (دبي، أبوظبي، العين، الإمارات الشمالية والمنطقة الغربية) يُجهَّز طلبك خلال ٢–٥ أيام عمل بعد تأكيده. <a href="#/policy/shipping">سياسة الشحن والتوصيل</a>'],
    ['هل تشحنون خارج الإمارات؟', 'نعم، نشحن لجميع دول العالم وتُحتسب رسوم الشحن عند تأكيد الطلب. قد تُفرض رسوم جمركية حسب أنظمة بلد الاستلام، ويمكنك إلغاء الطلب الدولي واسترداد المبلغ كاملاً قبل شحنه من الإمارات.'],
    ['ما طرق الدفع المتاحة؟', 'بطاقات Visa وMastercard، أو قسّم المبلغ على ٤ دفعات بدون فوائد مع tabby وtamara. بعد إرسال طلبك يتواصل معك فريقنا عبر واتساب لتأكيده وإرسال رابط دفع آمن.'],
    ['هل يمكنني إرجاع المنتج؟', 'يمكنك طلب الإرجاع خلال ٧ أيام من استلام طلبك، بشرط أن يكون المنتج غير مستخدم وبحالته الأصلية مع الفاتورة. <a href="#/policy/refund">سياسة الإرجاع والاسترداد</a>'],
    ['هل تجهّزون ريحة العروس؟', 'نعم، نحن أول علامة سودانية متخصصة في تجهيز ريحة العروس، ونقدّم تصميمات عطور خاصة بكل عروس. اختاري قطعك من «جهّزي ريحتك» أو تواصلي معنا عبر واتساب لتنسيق تجهيزتك.'],
    ['ما الفرق بين الخُمرة والدلكة والبخور؟', 'الخُمرة عطر زيتي سوداني تقليدي للجسم والشعر، والدلكة خليط عطري يُدلك به الجسم لتنعيم البشرة وتعطيرها، أما البخور كالشاف والصندل والمبثوث فيُحرق لتعطير الجسم والمكان.']
  ];

  /* ---------------- data ---------------- */
  var D = window.TI_DATA || { products: [], popular: [], reviews: [], pages: {} };
  var PRODUCTS = D.products;
  var byId = new Map(PRODUCTS.map(function (p) { return [p.id, p]; }));
  var catById = new Map(CATS.map(function (c) { return [c.id, c]; }));
  var catBySlug = new Map(CATS.map(function (c) { return [c.slug, c]; }));
  var rankMap = new Map(D.popular.map(function (id, i) { return [id, i]; }));

  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[ً-ٰـ]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); })
      .replace(/\s+/g, ' ').trim();
  }
  Object.keys(KW).forEach(function (k) { KW[k] = KW[k].map(norm); });

  PRODUCTS.forEach(function (p) {
    p.rank = rankMap.has(p.id) ? rankMap.get(p.id) : 999;
    p.i = (p.i && p.i.length) ? p.i.map(SRC) : [IMG('Untitled-design-2')];
    p.n = p.n.replace(/([؀-ۿ])([A-Za-z])/g, '$1 $2');
    p._n = norm(p.n);
    p._s = norm(p.n + ' ' + p.d + ' ' + p.c.map(function (c) { return catById.has(c) ? catById.get(c).n : ''; }).join(' '));
  });

  var hasVars = function (p) { return p.v && p.v.length > 0; };
  function priceOf(p) {
    if (hasVars(p)) {
      var ps = p.v.map(function (v) { return v.p; });
      var min = Math.min.apply(null, ps), max = Math.max.apply(null, ps);
      if (p.v.length === 1) return { min: min, max: max, reg: p.v[0].r > p.v[0].p ? p.v[0].r : 0 };
      return { min: min, max: max, reg: 0 };
    }
    return { min: p.p, max: p.p, reg: p.r > p.p ? p.r : 0 };
  }
  function inStock(p) { return hasVars(p) ? p.v.some(function (v) { return v.s; }) : !!p.s; }
  function discount(p) {
    if (hasVars(p)) return Math.max.apply(null, [0].concat(p.v.map(function (v) { return v.r > v.p ? Math.round((1 - v.p / v.r) * 100) : 0; })));
    return p.r > p.p ? Math.round((1 - p.p / p.r) * 100) : 0;
  }
  function primaryCat(p) {
    var main = p.c.filter(function (c) { return c === 204 || c === 203 || c === 202; })[0];
    return catById.get(main || p.c[0]) || CATS[0];
  }
  function firstVar(p) { return hasVars(p) ? (p.v.filter(function (v) { return v.s; })[0] || p.v[0]) : null; }
  function sizesOf(p) {
    if (hasVars(p)) return p.v.map(function (v) { return { o: v.o, s: v.s }; }).filter(function (x) { return x.o; });
    return p.sz ? [{ o: p.sz, s: !!p.s }] : [];
  }
  function noteOf(p) { return String(p.sd || p.d || '').replace(/\s+/g, ' ').trim().slice(0, 170); }
  function leadOf(p) {
    var t = String(p.sd || p.d || '').replace(/\s+/g, ' ').trim();
    var m = t.match(/^(.{30,230}?[.!؟])(\s|$)/);
    return m ? m[1] : (t.length > 220 ? t.slice(0, 220) + '…' : t);
  }

  /* ---------------- utils ---------------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(n) { return Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 }); }
  function money(n) { return '<bdi>' + num(n) + '<span class="cur">' + CFG.cur + '</span></bdi>'; }
  function moneyT(n) { return num(n) + ' ' + CFG.cur; }
  var ICON = function (id) { return '<svg aria-hidden="true"><use href="#i-' + id + '"/></svg>'; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };
  function waLink(text) { return 'https://wa.me/' + CFG.wa + '?text=' + encodeURIComponent(text); }
  function fmtDate(iso) { try { return new Date(iso).toLocaleDateString('ar-AE', { year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) { return String(iso).slice(0, 10); } }
  function linkify(s) { return esc(s).replace(/info@topincenses\.com/g, '<a href="mailto:info@topincenses.com" class="ltr">info@topincenses.com</a>'); }
  function countTxt(n) { return n === 0 ? 'لا توجد منتجات' : n === 1 ? 'منتج واحد' : n === 2 ? 'منتجان' : n <= 10 ? n + ' منتجات' : n + ' منتجاً'; }
  function pieces(n) { return n === 1 ? 'قطعة واحدة' : n === 2 ? 'قطعتان' : n <= 10 ? n + ' قطع' : n + ' قطعة'; }
  var catCount = function (id) { return PRODUCTS.filter(function (p) { return p.c.indexOf(id) > -1; }).length; };

  var snackTimer;
  function snack(msg, img, action) {
    var s = $('#snack');
    s.innerHTML = (img ? '<img src="' + img + '" alt="">' : '') + '<span>' + esc(msg) + '</span>' + (action || '');
    s.classList.add('show');
    clearTimeout(snackTimer); snackTimer = setTimeout(function () { s.classList.remove('show'); }, 3400);
  }
  var CART_ACTION = '<button type="button" data-open="cart">عرض السلة</button>';

  /* ---------------- state ---------------- */
  var cart = store.get('ti_cart', []).filter(function (it) { return it && byId.has(it.pid); });
  var wish = new Set(store.get('ti_wish', []).filter(function (id) { return byId.has(id); }));
  var orders = store.get('ti_orders', []);
  var profile = store.get('ti_profile', {});

  function resolve(it) {
    var p = byId.get(it.pid); if (!p) return null;
    var v = it.vid ? (p.v || []).filter(function (x) { return x.id === it.vid; })[0] : null;
    if (it.vid && !v) return null;
    return { p: p, v: v, price: v ? v.p : p.p, qty: it.qty, key: it.pid + ':' + (it.vid || 0), opt: v ? v.o : (p.sz || '') };
  }
  function cartLines() { return cart.map(resolve).filter(Boolean); }
  function subtotal() { return cartLines().reduce(function (s, l) { return s + l.price * l.qty; }, 0); }
  function cartCount() { return cart.reduce(function (s, it) { return s + it.qty; }, 0); }

  function saveCart() {
    store.set('ti_cart', cart); updateCounts(); renderCartDrawer();
    if (currentRoute === 'cart') rerenderSoft();
  }
  function addToCart(pid, vid, qty, silent) {
    qty = Math.max(1, Math.min(99, qty || 1)); vid = vid || 0;
    var ex = cart.filter(function (x) { return x.pid === pid && (x.vid || 0) === vid; })[0];
    if (ex) ex.qty = Math.min(99, ex.qty + qty); else cart.push({ pid: pid, vid: vid, qty: qty });
    saveCart();
    var b = $('.cart-btn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    if (!silent) { var p = byId.get(pid); snack('أُضيف إلى سلتك: ' + p.n, p.i[0], CART_ACTION); }
  }
  function setQty(key, q) {
    var parts = key.split(':'), pid = +parts[0], vid = +parts[1];
    var it = cart.filter(function (x) { return x.pid === pid && (x.vid || 0) === vid; })[0];
    if (!it) return;
    q = parseInt(q, 10);
    if (!q || q < 1) { removeItem(key); return; }
    it.qty = Math.min(99, q); saveCart();
  }
  function removeItem(key) {
    var parts = key.split(':'), pid = +parts[0], vid = +parts[1];
    cart = cart.filter(function (x) { return !(x.pid === pid && (x.vid || 0) === vid); });
    saveCart();
  }
  function toggleWish(id) {
    var p = byId.get(id);
    if (wish.has(id)) { wish.delete(id); snack('أُزيل من المفضلة'); } else { wish.add(id); snack('حُفظ في المفضلة', p && p.i[0], '<button type="button" onclick="location.hash=\'#/wishlist\'">المفضلة</button>'); }
    store.set('ti_wish', Array.from(wish)); updateCounts();
    $$('[data-wish="' + id + '"]').forEach(function (b) { b.setAttribute('aria-pressed', wish.has(id)); });
    if (currentRoute === 'wishlist') rerenderSoft();
  }
  function updateCounts() {
    var c = cartCount(), w = wish.size;
    $$('[data-count="cart"]').forEach(function (el) { el.textContent = c; el.hidden = !c; });
    $$('[data-count="wish"]').forEach(function (el) { el.textContent = w; el.hidden = !w; });
    $$('[data-subtotal]').forEach(function (el) { el.innerHTML = c ? money(subtotal()) : 'السلة'; });
  }

  /* ---------------- shared fragments ---------------- */
  function stars(r, n) {
    if (!r) return '';
    var s = ''; for (var i = 0; i < Math.round(r); i++) s += ICON('star');
    return '<span class="stars" aria-label="التقييم ' + (Math.round(r * 10) / 10) + ' من 5">' + s + (n ? '<small>(' + n + ')</small>' : '') + '</span>';
  }
  function priceBlock(p) {
    var pr = priceOf(p);
    if (pr.min !== pr.max) return '<div class="price"><span class="from">يبدأ من</span><span class="now">' + money(pr.min) + '</span></div>';
    return '<div class="price">' + (pr.reg ? '<del>' + money(pr.reg) + '</del>' : '') + '<span class="now' + (pr.reg ? ' sale' : '') + '">' + money(pr.min) + '</span></div>';
  }
  function wishBtn(id, cls, text) {
    return '<button type="button" class="' + cls + '" data-wish="' + id + '" aria-pressed="' + wish.has(id) + '" aria-label="حفظ في المفضلة">' + ICON('heart') + (text ? 'المفضلة' : '') + '</button>';
  }
  function card(p) {
    var d = discount(p), st = inStock(p), b = '', sz = sizesOf(p), multi = hasVars(p) && p.v.length > 1;
    if (!st) b += '<span class="badge b-out">نفدت الكمية</span>';
    else if (d) b += '<span class="badge b-sale">-' + d + '%</span>';
    if (p.f && st) b += '<span class="badge b-feat">مميز</span>';
    return '<article class="pcard">' +
      '<a class="pc-media" href="#/product/' + p.id + '" tabindex="-1" aria-hidden="true"><img src="' + p.i[0] + '" alt="" loading="lazy" decoding="async"><div class="pc-badges">' + b + '</div></a>' +
      wishBtn(p.id, 'pc-wish') +
      '<div class="pc-body"><a class="pc-title" href="#/product/' + p.id + '">' + esc(p.n) + '</a>' +
      '<p class="pc-note">' + esc(noteOf(p)) + '</p>' +
      (sz.length ? '<div class="pc-sizes">' + sz.slice(0, 4).map(function (s) { return '<span' + (s.s ? '' : ' class="x"') + '>' + esc(s.o) + '</span>'; }).join('') + (sz.length > 4 ? '<span>+' + (sz.length - 4) + '</span>' : '') + '</div>' : '') +
      '<div class="pc-foot">' + priceBlock(p) +
      '<button class="pc-add" type="button" data-quick="' + p.id + '"' + (st ? '' : ' disabled') + ' aria-label="' + (st ? (multi ? 'اختر الحجم وأضف: ' : 'أضف إلى السلة: ') + esc(p.n) : 'نفدت الكمية') + '">' + ICON('plus') + '</button></div>' +
      '</div></article>';
  }
  function cards(list) { return list.map(card).join(''); }
  function crumbs(items) {
    return '<nav class="crumbs" aria-label="مسار التنقل"><a href="#/">الرئيسية</a>' + items.map(function (it) {
      return ICON('chev') + (it[1] ? '<a href="' + it[1] + '">' + esc(it[0]) + '</a>' : '<span aria-current="page">' + esc(it[0]) + '</span>');
    }).join('') + '</nav>';
  }
  function pageHead(title, sub, trail) {
    return '<section class="wrap phead">' + crumbs(trail || [[title]]) + '<h1>' + esc(title) + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</section>';
  }
  function qtyHTML(key, q, sm) {
    return '<div class="qty' + (sm ? ' sm' : '') + '" data-qty="' + key + '"><button type="button" data-step="1" aria-label="زيادة الكمية">' + ICON('plus') + '</button>' +
      '<input type="number" min="1" max="99" value="' + q + '" aria-label="الكمية" inputmode="numeric">' +
      '<button type="button" data-step="-1" aria-label="إنقاص الكمية">' + ICON('minus') + '</button></div>';
  }
  function lineItem(l, compact) {
    return '<div class="li">' +
      '<a class="li-img" href="#/product/' + l.p.id + '"><img src="' + l.p.i[0] + '" alt="" loading="lazy"></a>' +
      '<div><div class="li-top"><div><a href="#/product/' + l.p.id + '">' + esc(l.p.n) + '</a>' + (l.opt ? '<div class="li-opt">' + esc(l.opt) + '</div>' : '') + '</div>' +
      (compact ? '' : '<button type="button" class="li-rm" data-remove="' + l.key + '" aria-label="حذف ' + esc(l.p.n) + '">' + ICON('trash') + '</button>') + '</div>' +
      '<div class="li-bot">' + (compact ? '<span class="li-opt">الكمية: ' + l.qty + '</span>' : qtyHTML(l.key, l.qty, true)) +
      '<span class="li-price">' + money(l.price * l.qty) + '</span></div></div></div>';
  }
  function emptyState(icon, title, text, cta) {
    return '<div class="empty">' + ICON(icon) + '<h3>' + title + '</h3><p>' + text + '</p>' + (cta == null ? '<a class="btn btn-gold" href="#/shop">تسوّق الآن</a>' : cta) + '</div>';
  }
  function arrows(id) {
    return '<div class="arrows"><button type="button" class="prev" data-sc="' + id + '" data-dir="1" aria-label="السابق">' + ICON('arrow') + '</button>' +
      '<button type="button" class="next" data-sc="' + id + '" data-dir="-1" aria-label="التالي">' + ICON('arrow') + '</button></div>';
  }
  function shelf(id, list) { return '<div class="shelf" id="' + id + '">' + cards(list) + '</div>'; }
  function socialsHTML() {
    var s = [['ig', CFG.instagram, 'إنستغرام'], ['fb', CFG.facebook, 'فيسبوك'], ['yt', CFG.youtube, 'يوتيوب'], ['wa', 'https://wa.me/' + CFG.wa, 'واتساب']];
    return s.filter(function (x) { return x[1]; }).map(function (x) { return '<a href="' + x[1] + '" target="_blank" rel="noopener" aria-label="' + x[2] + '">' + ICON(x[0]) + '</a>'; }).join('');
  }

  /* ---------------- filtering ---------------- */
  function filterProducts(st) {
    var list = PRODUCTS.filter(function (p) { return !st.cat || p.c.indexOf(st.cat) > -1; });
    if (st.q) {
      var toks = norm(st.q).split(' ').filter(Boolean);
      list = list.filter(function (p) { return toks.every(function (t) { return p._s.indexOf(t) > -1; }); });
    }
    if (st.sale) list = list.filter(function (p) { return discount(p) > 0; });
    if (st.stock) list = list.filter(inStock);
    if (st.price) list = list.filter(inBudget(st.price));
    var S = {
      popular: function (x, y) { return (inStock(y) - inStock(x)) || (x.rank - y.rank); },
      'new': function (x, y) { return y.id - x.id; },
      'price-asc': function (x, y) { return priceOf(x).min - priceOf(y).min; },
      'price-desc': function (x, y) { return priceOf(y).min - priceOf(x).min; },
      rating: function (x, y) { return (y.rt - x.rt) || (y.rc - x.rc) || (x.rank - y.rank); },
      discount: function (x, y) { return discount(y) - discount(x); }
    };
    return list.sort(S[st.sort] || S.popular);
  }
  function inBudget(range) {
    var r = String(range || '').split('-'), a = +r[0] || 0, b = +r[1] || 0;
    return function (p) { if (!range) return true; var m = priceOf(p).min; return m >= a && (!b || m <= b); };
  }
  function topBy(list, n) { return list.slice().sort(function (a, b) { return (inStock(b) - inStock(a)) || (a.rank - b.rank); }).slice(0, n); }
  var SHELVES = {
    best: function () { return topBy(PRODUCTS, 12); },
    'new': function () { return PRODUCTS.slice().sort(function (a, b) { return (inStock(b) - inStock(a)) || (b.id - a.id); }).slice(0, 12); },
    featured: function () { return topBy(PRODUCTS.filter(function (p) { return p.f; }), 12); },
    offers: function () { return topBy(PRODUCTS.filter(function (p) { return p.c.indexOf(258) > -1; }), 12); }
  };

  /* ---------------- scent finder ---------------- */
  function finderResults(a, limit) {
    var occK = KW[a.occ] || [], famK = KW[a.fam] || [], oc = OCC_CATS[a.occ] || [];
    var scored = PRODUCTS.filter(inStock).map(function (p) {
      var s = 0;
      occK.forEach(function (k) { if (p._n.indexOf(k) > -1) s += 4; else if (p._s.indexOf(k) > -1) s += 1; });
      famK.forEach(function (k) { if (p._n.indexOf(k) > -1) s += 5; else if (p._s.indexOf(k) > -1) s += 1.5; });
      if (oc.some(function (c) { return p.c.indexOf(c) > -1; })) s += 3;
      s += Math.max(0, 2 - p.rank / 15);
      return { p: p, s: s };
    }).sort(function (x, y) { return y.s - x.s; }).map(function (x) { return x.p; });
    var seen = {};
    scored = scored.filter(function (p) { if (seen[p._n]) return false; seen[p._n] = 1; return true; });
    var fit = inBudget(a.bud), out = scored.filter(fit);
    if (out.length < limit) out = out.concat(scored.filter(function (p) { return out.indexOf(p) < 0; }));
    return out.slice(0, limit);
  }
  function mountFinder() {
    var root = $('#finder'); if (!root) return;
    var limit = +root.getAttribute('data-limit') || 4, ans = {}, step = 0, busy = false;
    function label(i) { var Q = FINDER[i]; var o = Q.opts.filter(function (x) { return x[0] === ans[Q.key]; })[0]; return o ? o[1] : ''; }
    function draw() {
      var done = step >= FINDER.length;
      var html = '<div class="finder-top"><div><span class="kicker">اكتشف ريحتك</span><h2>' + (done ? 'اقتراحاتنا لك' : 'ثلاثة أسئلة… ونرشّح لك الأنسب') + '</h2>' +
        '<p>' + (done ? esc([0, 1, 2].map(label).join(' · ')) : 'ضغطة واحدة لكل سؤال، ونرشّح لك منتجات تناسب مناسبتك وذوقك وميزانيتك.') + '</p></div>' +
        '<div class="steps" aria-hidden="true">' + FINDER.map(function (_, i) { return '<i' + (i <= step ? ' class="on"' : '') + '></i>'; }).join('') + '</div></div>';
      if (!done) {
        var Q = FINDER[step];
        html += '<div class="f-q"><h3>' + (step + 1) + ' / ' + FINDER.length + ' — ' + Q.q + '</h3><div class="f-opts">' + Q.opts.map(function (o) {
          return '<button type="button" class="f-opt" data-fo="' + o[0] + '" aria-pressed="' + (ans[Q.key] === o[0]) + '"><b>' + o[1] + '</b><span>' + o[2] + '</span></button>';
        }).join('') + '</div>' + (step ? '<div class="f-nav"><button type="button" class="btn btn-sm" data-fback>رجوع</button></div>' : '') + '</div>';
      } else {
        html += '<div class="f-res"><div class="f-res-head"><p>رشّحنا لك ' + countTxt(limit) + ' من مجموعتنا</p><div class="f-nav" style="margin:0"><button type="button" class="btn btn-sm" data-freset>ابدأ من جديد</button><a class="btn btn-sm btn-light" href="#/shop">تصفح كل المنتجات</a></div></div>' +
          '<div class="pgrid">' + cards(finderResults(ans, limit)) + '</div></div>';
      }
      root.innerHTML = html;
    }
    root.addEventListener('click', function (e) {
      var o = e.target.closest('[data-fo]');
      if (o && !busy) {
        busy = true; ans[FINDER[step].key] = o.getAttribute('data-fo');
        $$('[data-fo]', root).forEach(function (x) { x.setAttribute('aria-pressed', x === o); });
        setTimeout(function () { step++; busy = false; draw(); var f = $('[data-fo]', root); if (f) f.focus({ preventScroll: true }); }, 180);
        return;
      }
      if (e.target.closest('[data-fback]')) { step = Math.max(0, step - 1); draw(); return; }
      if (e.target.closest('[data-freset]')) { ans = {}; step = 0; draw(); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
    draw();
  }

  /* ---------------- bridal builder ---------------- */
  function bridalHTML() {
    var items = BRIDAL.map(function (id) { return byId.get(id); }).filter(function (p) { return p && inStock(p); });
    if (items.length < 2) return '';
    var honey = byId.get(13464);
    return '<section class="sec" id="bridal"><div class="wrap bridal">' +
      '<div class="bridal-media reveal"><img src="' + IMG('DSC_5442-scaled') + '" alt="تجهيزة ريحة العروس من توب إنسنسز" loading="lazy">' +
      (honey ? '<a class="cap" href="#/product/' + honey.id + '"><div><b>' + esc(honey.n) + '</b><span>الباقة الكاملة جاهزة للإهداء</span></div><span class="link">' + money(priceOf(honey).min) + ICON('arrow') + '</span></a>' : '') + '</div>' +
      '<div class="reveal"><span class="kicker">ريحة العروس</span><h2>جهّزي ريحتك بنفسك</h2>' +
      '<p class="lead">اختاري القطع التي تحتاجينها والحجم المناسب لكل منها، ونضيفها إلى سلتك دفعة واحدة — من أول علامة سودانية متخصصة في تجهيز ريحة العروس.</p>' +
      '<div class="b-list" id="bList">' + items.map(function (p) {
        var vs = hasVars(p) ? p.v : null, sel = firstVar(p);
        return '<label class="b-row on" data-bp="' + p.id + '"><input type="checkbox" checked aria-label="' + esc(p.n) + '"><img src="' + p.i[0] + '" alt="" loading="lazy"><div><b>' + esc(p.n) + '</b>' +
          (vs && vs.length > 1 ? '<select aria-label="حجم ' + esc(p.n) + '">' + vs.map(function (v) { return '<option value="' + v.id + '"' + (v === sel ? ' selected' : '') + (v.s ? '' : ' disabled') + '>' + esc(v.o) + ' — ' + num(v.p) + ' ' + CFG.cur + '</option>'; }).join('') + '</select>'
            : '<small>' + esc(sel && sel.o ? sel.o : (p.sz || primaryCat(p).n)) + '</small>') +
          '</div><span class="p" data-bprice></span></label>';
      }).join('') + '</div>' +
      '<div class="b-sum"><div><b id="bTotal"></b><span id="bCount"></span></div><button class="btn btn-gold" type="button" id="bAdd">' + ICON('bag') + 'أضف التجهيزة إلى السلة</button></div>' +
      '</div></div></section>';
  }
  function mountBridal() {
    var list = $('#bList'); if (!list) return;
    function pick(row) {
      var p = byId.get(+row.getAttribute('data-bp')), s = $('select', row);
      var v = hasVars(p) ? (s ? p.v.filter(function (x) { return x.id === +s.value; })[0] : firstVar(p)) : null;
      return { p: p, v: v, price: v ? v.p : p.p };
    }
    function sync() {
      var tot = 0, n = 0;
      $$('.b-row', list).forEach(function (row) {
        var on = $('input', row).checked, x = pick(row);
        row.classList.toggle('on', on); $('[data-bprice]', row).innerHTML = money(x.price);
        if (on) { tot += x.price; n++; }
      });
      $('#bTotal').innerHTML = money(tot);
      $('#bCount').textContent = n ? pieces(n) + ' في تجهيزتك' : 'اختاري قطعة واحدة على الأقل';
      $('#bAdd').disabled = !n;
    }
    list.addEventListener('change', sync);
    $('#bAdd').addEventListener('click', function () {
      var n = 0;
      $$('.b-row', list).forEach(function (row) { if ($('input', row).checked) { var x = pick(row); addToCart(x.p.id, x.v ? x.v.id : 0, 1, true); n++; } });
      if (n) snack('أُضيفت ' + pieces(n) + ' إلى سلتك', IMG('DSC_5442-scaled'), CART_ACTION);
    });
    sync();
  }

  /* ================= views ================= */
  function viewHome() {
    var offers = PRODUCTS.filter(function (p) { return p.c.indexOf(258) > -1; });
    var maxOff = Math.max.apply(null, [0].concat(offers.map(discount)));
    var tabs = [['best', 'الأكثر مبيعاً'], ['new', 'وصل حديثاً'], ['featured', 'المميزة'], ['offers', 'عروض الشهر']];
    var rs = D.reviews.filter(function (r) { return byId.has(r.pid) && r.text; });
    var avg = rs.length ? rs.reduce(function (s, r) { return s + r.rating; }, 0) / rs.length : 0;
    function tile(id, tag) {
      var c = catById.get(id);
      return '<a class="b-tile" href="#/shop/' + c.slug + '"><img src="' + IMG(c.img) + '" alt="" loading="lazy">' + (tag ? '<span class="tag">' + tag + '</span>' : '') +
        '<h3>' + c.n + '</h3><span>' + countTxt(catCount(id)) + ICON('arrow') + '</span></a>';
    }
    function perk(icon, t, s) { return '<div class="perk">' + ICON(icon) + '<div><b>' + t + '</b><span>' + s + '</span></div></div>'; }
    function catShelf(id, kicker) {
      var c = catById.get(id), list = topBy(PRODUCTS.filter(function (p) { return p.c.indexOf(id) > -1; }), 10);
      return '<section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head reveal"><div><span class="kicker">' + kicker + '</span><h2>' + c.n + '</h2><p>' + c.desc + '</p></div>' +
        '<div style="display:flex;gap:14px;align-items:center"><a class="link" href="#/shop/' + c.slug + '">عرض الكل ' + ICON('arrow') + '</a>' + arrows('sh' + id) + '</div></div>' + shelf('sh' + id, list) + '</div></section>';
    }

    var html = '' +
      '<section class="wrap bento">' +
      '<div class="b-main"><div class="bg" style="background-image:url(\'' + IMG('DSC_3523-2-scaled') + '\')"></div>' +
      '<span class="kicker">بخور · خُمرة · دلكة · عطور</span>' +
      '<h1>أصالة سودانية<br><em>وفخامة تستحقها</em></h1>' +
      '<p>خُمرة وبخور ودلكة وعطور من أجود الخامات الطبيعية، تُحضّر في دبي وتُشحن لجميع دول العالم.</p>' +
      '<form class="hero-search" id="heroSearch" role="search">' + ICON('search') + '<input name="q" type="search" placeholder="ابحث عن منتج… مثال: خمرة صندل" aria-label="ابحث في المتجر" autocomplete="off"><button class="btn btn-gold" type="submit" aria-label="ابحث"><span>ابحث</span>' + ICON('arrow') + '</button></form>' +
      '<div class="quick"><span>الأكثر بحثاً:</span>' + TERMS.slice(0, 5).map(function (t) { return '<button type="button" data-go="' + t + '">' + t + '</button>'; }).join('') + '</div>' +
      '</div>' +
      tile(204) + tile(203) + tile(202) + tile(258, maxOff ? 'خصم حتى ' + maxOff + '%' : '') +
      '</section>' +

      '<section class="wrap perks">' +
      perk('truck', 'شحن لجميع دول العالم', 'داخل الإمارات خلال ٢–٥ أيام عمل') +
      perk('card', 'قسّم على ٤ دفعات', 'بدون فوائد مع tabby وtamara') +
      perk('box', 'تغليف آمن وفاخر', 'يصل طلبك كما يليق به') +
      perk('clock', 'دعم على مدار الساعة', 'فريقنا على واتساب ٢٤/٧') +
      '</section>' +

      '<section class="sec"><div class="wrap"><div class="sec-head"><div><span class="kicker">تسوّق الآن</span><h2>اختيارات توب</h2></div>' +
      '<div class="tabs" role="tablist" id="homeTabs">' + tabs.map(function (t, i) { return '<button class="tab" type="button" role="tab" aria-selected="' + (i === 0) + '" data-key="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div></div>' +
      shelf('homeShelf', SHELVES.best()) + '</div></section>' +

      '<section class="sec" style="padding-top:0"><div class="wrap"><div class="finder reveal" id="finder" data-limit="4"></div></div></section>' +

      bridalHTML() +
      catShelf(204, 'الأقرب لقلوب العرائس') +
      catShelf(203, 'يعطّر البيت والمجلس') +
      catShelf(202, 'عناية على الطريقة السودانية') +

      (rs.length ? '<section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head reveal"><div><span class="kicker">آراء عملائنا</span><h2>ثقة نعتز بها</h2></div>' + arrows('rvTrack') + '</div>' +
        '<div class="rv-wrap"><div class="rv-score"><div><b class="ltr">' + avg.toFixed(1) + '</b>' + stars(avg) + '</div><p>متوسط تقييم عملائنا من ' + rs.length + ' تقييمات موثّقة على المتجر</p></div>' +
        '<div class="rv-track" id="rvTrack">' + rs.map(function (r) {
          var p = byId.get(r.pid);
          return '<figure class="rv" style="margin:0">' + stars(r.rating) + '<p>' + esc(r.text) + '</p><a href="#/product/' + p.id + '"><img src="' + p.i[0] + '" alt="" loading="lazy"><div><b>' + esc(r.name) + '</b><span>' + esc(p.n) + '</span></div></a></figure>';
        }).join('') + '</div></div></div></section>' : '') +

      '<section class="sec" style="padding-top:0"><div class="wrap faq"><div class="faq-l reveal"><span class="kicker">أسئلة شائعة</span><h2>كل ما تحتاج معرفته</h2><p>لم تجد إجابتك؟ فريقنا يرد عليك مباشرة على واتساب.</p><a class="btn btn-wa" href="' + waLink('مرحباً توب إنسنسز، عندي استفسار') + '" target="_blank" rel="noopener">' + ICON('wa') + 'اسألنا على واتساب</a></div>' +
      '<div>' + FAQ.map(function (f, i) { return '<details class="qa"' + (i === 0 ? ' open' : '') + '><summary>' + f[0] + ICON('plus') + '</summary><div>' + f[1] + '</div></details>'; }).join('') + '</div></div></section>' +

      '<section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head reveal"><div><span class="kicker ltr">@top_incenses</span><h2>يومياتنا على إنستغرام</h2></div><a class="link" href="' + CFG.instagram + '" target="_blank" rel="noopener">تابعنا ' + ICON('arrow') + '</a></div>' +
      '<div class="insta">' + ['DSC_3190-scaled', 'DSC_3328-scaled', 'BANNERS-3', '1000409007', 'DSC_5668-scaled', '20251026_131030'].map(function (f) {
        return '<a href="' + CFG.instagram + '" target="_blank" rel="noopener" aria-label="حساب توب إنسنسز على إنستغرام"><img src="' + IMG(f) + '" alt="" loading="lazy"></a>';
      }).join('') + '</div></div></section>';

    return {
      html: html, title: '',
      mount: function () {
        $('#heroSearch').addEventListener('submit', function (e) {
          e.preventDefault(); var q = e.target.elements.q.value.trim();
          location.hash = q ? '#/shop?q=' + encodeURIComponent(q) : '#/shop';
        });
        var tabsEl = $('#homeTabs'), sh = $('#homeShelf');
        tabsEl.addEventListener('click', function (e) {
          var b = e.target.closest('.tab'); if (!b) return;
          $$('.tab', tabsEl).forEach(function (x) { x.setAttribute('aria-selected', x === b); });
          sh.innerHTML = cards(SHELVES[b.getAttribute('data-key')]()); sh.scrollLeft = 0;
        });
        mountFinder(); mountBridal();
      }
    };
  }

  /* ---------- finder page ---------- */
  function viewFinder() {
    var html = pageHead('اكتشف ريحتك', 'محتار بين أكثر من ٥٠ منتجاً؟ أجب عن ثلاثة أسئلة سريعة ونرشّح لك ما يناسبك.', [['اكتشف ريحتك']]) +
      '<section class="wrap" style="padding-bottom:30px"><div class="finder" id="finder" data-limit="8"></div></section>' +
      '<section class="sec" style="padding-top:30px"><div class="wrap"><div class="sec-head"><div><span class="kicker">أو ابدأ من هنا</span><h2>الأكثر مبيعاً</h2></div>' + arrows('fBest') + '</div>' + shelf('fBest', SHELVES.best()) + '</div></section>';
    return { html: html, title: 'اكتشف ريحتك', mount: mountFinder };
  }

  /* ---------- shop ---------- */
  function viewShop(slug, q) {
    var cat = slug ? catBySlug.get(slug) : null;
    if (slug && !cat) return null;
    var st = { cat: cat ? cat.id : 0, q: q.get('q') || '', sort: q.get('sort') || 'popular', sale: q.get('sale') === '1', stock: q.get('stock') === '1', price: q.get('price') || '' };
    var view = store.get('ti_view', 'grid');
    var title = cat ? cat.n : (st.q ? 'نتائج البحث' : 'جميع المنتجات');
    var sub = cat ? cat.desc : (st.q ? '' : 'بخور وخُمرة وعطور ومنتجات عناية — ' + countTxt(PRODUCTS.length) + ' بلمسة سودانية أصيلة.');
    var sorts = [['popular', 'الأكثر مبيعاً'], ['new', 'الأحدث'], ['price-asc', 'السعر: من الأقل'], ['price-desc', 'السعر: من الأعلى'], ['discount', 'أعلى خصم'], ['rating', 'الأعلى تقييماً']];
    var prices = [['0-50', 'أقل من ٥٠ د.إ'], ['50-150', '٥٠ – ١٥٠ د.إ'], ['150-500', '١٥٠ – ٥٠٠ د.إ'], ['500-', 'أكثر من ٥٠٠ د.إ']];
    var html = pageHead(title, sub, cat ? [['المتجر', '#/shop'], [cat.n]] : [['المتجر']]) +
      '<div class="toolbar"><div class="wrap tb-row">' +
      '<div class="fchips" role="group" aria-label="تصفية المنتجات"><button type="button" class="fchip" data-f="stock">المتوفر فقط</button><button type="button" class="fchip" data-f="sale">عليه خصم</button>' +
      prices.map(function (p) { return '<button type="button" class="fchip" data-fp="' + p[0] + '">' + p[1] + '</button>'; }).join('') + '</div>' +
      '<input class="shop-q" id="shopQ" type="search" placeholder="ابحث في ' + (cat ? esc(cat.n) : 'المتجر') + '…" aria-label="ابحث في المنتجات" value="' + esc(st.q) + '">' +
      '<select class="sel" id="sortSel" aria-label="ترتيب المنتجات">' + sorts.map(function (s) { return '<option value="' + s[0] + '"' + (st.sort === s[0] ? ' selected' : '') + '>' + s[1] + '</option>'; }).join('') + '</select>' +
      '<div class="views" role="group" aria-label="طريقة العرض"><button type="button" data-view="grid" aria-label="عرض شبكي">' + ICON('grid') + '</button><button type="button" data-view="list" aria-label="عرض قائمة">' + ICON('list') + '</button></div>' +
      '</div></div>' +
      '<div class="wrap" style="padding-bottom:70px"><div class="res-line"><span id="resCount" aria-live="polite"></span><div class="actf" id="actf"></div></div><div class="pgrid" id="shopGrid"></div></div>';

    return {
      html: html, title: title,
      mount: function () {
        var grid = $('#shopGrid');
        function sync() {
          var list = filterProducts(st);
          grid.className = 'pgrid' + (view === 'list' ? ' list' : '');
          grid.innerHTML = list.length ? cards(list) : '<div style="grid-column:1/-1">' + emptyState('search', 'لا توجد منتجات مطابقة', 'جرّب كلمات أخرى أو امسح التصفية لعرض جميع المنتجات.', '<button class="btn" type="button" data-rm="all">مسح التصفية</button>') + '</div>';
          $('#resCount').textContent = countTxt(list.length);
          $$('[data-f]').forEach(function (b) { b.setAttribute('aria-pressed', !!st[b.getAttribute('data-f')]); });
          $$('[data-fp]').forEach(function (b) { b.setAttribute('aria-pressed', st.price === b.getAttribute('data-fp')); });
          $$('[data-view]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-view') === view); });
          var act = [];
          if (st.q) act.push(['q', 'بحث: ' + st.q]);
          if (st.stock) act.push(['stock', 'المتوفر فقط']);
          if (st.sale) act.push(['sale', 'عليه خصم']);
          if (st.price) act.push(['price', prices.filter(function (p) { return p[0] === st.price; })[0][1]]);
          $('#actf').innerHTML = act.map(function (a) { return '<button type="button" data-rm="' + a[0] + '" aria-label="إزالة ' + esc(a[1]) + '">' + esc(a[1]) + ICON('close') + '</button>'; }).join('') +
            (act.length > 1 ? '<button type="button" data-rm="all">مسح الكل</button>' : '');
          var qs = new URLSearchParams();
          if (st.q) qs.set('q', st.q); if (st.sort !== 'popular') qs.set('sort', st.sort);
          if (st.sale) qs.set('sale', '1'); if (st.stock) qs.set('stock', '1'); if (st.price) qs.set('price', st.price);
          var h = '#/shop' + (cat ? '/' + cat.slug : '') + (qs.toString() ? '?' + qs.toString() : '');
          if (location.hash !== h) history.replaceState(null, '', h);
        }
        main.addEventListener('click', onShopClick);
        cleanup.push(function () { main.removeEventListener('click', onShopClick); });
        function onShopClick(e) {
          var f = e.target.closest('[data-f]'); if (f) { var k = f.getAttribute('data-f'); st[k] = !st[k]; sync(); return; }
          var fp = e.target.closest('[data-fp]'); if (fp) { var v = fp.getAttribute('data-fp'); st.price = st.price === v ? '' : v; sync(); return; }
          var vw = e.target.closest('[data-view]'); if (vw) { view = vw.getAttribute('data-view'); store.set('ti_view', view); sync(); return; }
          var rm = e.target.closest('[data-rm]');
          if (rm) {
            var r = rm.getAttribute('data-rm');
            if (r === 'all' || r === 'q') { st.q = ''; $('#shopQ').value = ''; }
            if (r === 'all') { st.sale = st.stock = false; st.price = ''; } else if (r !== 'q') st[r] = r === 'price' ? '' : false;
            sync();
          }
        }
        $('#sortSel').addEventListener('change', function (e) { st.sort = e.target.value; sync(); });
        var qt; $('#shopQ').addEventListener('input', function (e) { clearTimeout(qt); qt = setTimeout(function () { st.q = e.target.value.trim(); sync(); }, 220); });
        sync();
      }
    };
  }

  /* ---------- product ---------- */
  function viewProduct(id) {
    var p = byId.get(id);
    if (!p) return null;
    var c = primaryCat(p), multi = hasVars(p) && p.v.length > 1, sel = firstVar(p);
    var revs = D.reviews.filter(function (r) { return r.pid === p.id; });
    var ravg = revs.length ? revs.reduce(function (s, r) { return s + r.rating; }, 0) / revs.length : 0;
    var related = topBy(PRODUCTS.filter(function (x) { return x.id !== p.id && x.c.some(function (cc) { return p.c.indexOf(cc) > -1; }); }), 10);
    var catLinks = p.c.filter(function (x) { return catById.has(x); }).map(function (x) { var cc = catById.get(x); return '<a href="#/shop/' + cc.slug + '">' + cc.n + '</a>'; }).join('، ');
    var tabs = [
      ['الوصف', esc(p.d || 'منتج فاخر من توب إنسنسز.') + (p.sz ? '\n\nالحجم / الوزن: ' + esc(p.sz) : '') + '\n\nالفئات: ' + catLinks],
      ['الشحن', 'داخل الإمارات (دبي، أبوظبي، العين، الإمارات الشمالية والمنطقة الغربية): يُجهَّز الطلب خلال ٢–٥ أيام عمل بعد تأكيده.\nالشحن الدولي متاح لجميع دول العالم، وتُحتسب رسومه عند تأكيد الطلب. قد تُفرض رسوم جمركية حسب أنظمة بلد الاستلام.\n<a href="#/policy/shipping">سياسة الشحن الكاملة</a>'],
      ['الإرجاع', 'يمكنك طلب الإرجاع خلال ٧ أيام من استلام طلبك، بشرط أن يكون المنتج غير مستخدم وبحالته الأصلية مع الفاتورة.\n<a href="#/policy/refund">سياسة الإرجاع الكاملة</a>'],
      ['التقييمات (' + revs.length + ')', (revs.length ? revs.map(function (r) { return '<div class="rmini">' + stars(r.rating) + '<b>' + esc(r.name) + '</b><p>' + esc(r.text) + '</p></div>'; }).join('') : 'لا توجد تقييمات بعد — كن أول من يشاركنا رأيه.') +
        '\n<a href="' + waLink('أود مشاركة تقييمي لمنتج: ' + p.n) + '" target="_blank" rel="noopener">شاركنا تقييمك عبر واتساب</a>']
    ];

    var html = '<div class="wrap" style="padding-top:18px">' + crumbs([['المتجر', '#/shop'], [c.n, '#/shop/' + c.slug], [p.n]]) + '</div>' +
      '<div class="wrap pd"><div>' +
      '<div class="pd-gal' + (p.i.length < 2 ? ' one' : '') + '" id="pdGal" tabindex="0" aria-label="صور المنتج">' + p.i.map(function (src, i) { return '<img src="' + src + '" alt="' + esc(p.n) + (i ? ' — صورة ' + (i + 1) : '') + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + '>'; }).join('') + '</div>' +
      (p.i.length > 1 ? '<div class="pd-dots" aria-hidden="true">' + p.i.map(function (_, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '</div>' : '') +
      '</div>' +
      '<div class="pd-panel">' +
      '<div class="pd-meta"><a class="cat" href="#/shop/' + c.slug + '">' + c.n + '</a>' + (revs.length ? '<button type="button" data-ptjump style="display:inline-flex;gap:6px;align-items:center;color:inherit">' + stars(ravg) + revs.length + ' تقييم</button>' : '') + '</div>' +
      '<h1>' + esc(p.n) + '</h1>' +
      (leadOf(p) ? '<p class="pd-note">' + esc(leadOf(p)) + '</p>' : '') +
      '<div class="pd-price" id="pdPrice"></div><div class="bnpl" id="bnpl"></div>' +
      (multi ? '<div class="lbl">اختر الحجم <span id="optName"></span></div><div class="sizes" role="radiogroup" aria-label="اختر الحجم">' + p.v.map(function (v) {
        return '<button type="button" class="size" role="radio" data-v="' + v.id + '" aria-checked="' + (v === sel) + '"' + (v.s ? '' : ' disabled') + '><b>' + esc(v.o) + '</b><small>' + (v.s ? num(v.p) + ' ' + CFG.cur : 'نفدت') + '</small></button>';
      }).join('') + '</div>'
        : ((p.sz || (sel && sel.o)) ? '<div class="lbl">الحجم <span>' + esc(p.sz || sel.o) + '</span></div>' : '')) +
      '<div class="stock" id="stock"></div>' +
      '<div class="buy">' + qtyHTML('pdp', 1) + '<button class="btn btn-gold btn-add" type="button" id="addBtn"></button></div>' +
      '<div class="pd-acts">' + wishBtn(p.id, '', true) + '<a class="wa" id="waBtn" target="_blank" rel="noopener">' + ICON('wa') + 'اطلب واتساب</a><button type="button" id="shareBtn">' + ICON('share') + 'مشاركة</button></div>' +
      '<div class="ship-box"><div>' + ICON('truck') + 'داخل الإمارات خلال ٢–٥ أيام عمل · شحن لجميع دول العالم</div><div>' + ICON('box') + 'تغليف آمن وفاخر يليق بالإهداء</div><div>' + ICON('return') + 'إرجاع خلال ٧ أيام للمنتجات غير المستخدمة</div></div>' +
      '<div class="ptabs" id="ptabs"><div class="ptabs-h" role="tablist">' + tabs.map(function (t, i) { return '<button type="button" role="tab" id="pt' + i + '" aria-controls="pp' + i + '" aria-selected="' + (i === 0) + '" data-pt="' + i + '">' + t[0] + '</button>'; }).join('') + '</div>' +
      tabs.map(function (t, i) { return '<div class="ptab" role="tabpanel" id="pp' + i + '" aria-labelledby="pt' + i + '"' + (i ? ' hidden' : '') + '>' + t[1] + '</div>'; }).join('') + '</div>' +
      '</div></div>' +
      (related.length ? '<section class="sec" style="padding-top:20px"><div class="wrap"><div class="sec-head"><div><span class="kicker">قد يعجبك أيضاً</span><h2>من نفس المجموعة</h2></div><div style="display:flex;gap:14px;align-items:center"><a class="link" href="#/shop/' + c.slug + '">عرض الكل ' + ICON('arrow') + '</a>' + arrows('relShelf') + '</div></div>' + shelf('relShelf', related) + '</div></section>' : '') +
      '<div class="mbuy"><div class="p"><b id="mbPrice"></b><span id="mbOpt"></span></div><button class="btn btn-gold" type="button" id="mbAdd"></button></div>';

    return {
      html: html, title: p.n,
      mount: function () {
        var qIn = $('[data-qty="pdp"] input');
        function cur() { return sel ? { p: sel.p, r: sel.r, s: sel.s, o: sel.o } : { p: p.p, r: p.r, s: p.s, o: p.sz }; }
        function q() { return Math.max(1, Math.min(99, parseInt(qIn.value, 10) || 1)); }
        function refresh() {
          var x = cur(), sale = x.r > x.p;
          $('#pdPrice').innerHTML = '<span class="now' + (sale ? ' sale' : '') + '">' + money(x.p) + '</span>' + (sale ? '<del>' + money(x.r) + '</del><span class="save">وفّر ' + money(x.r - x.p) + '</span>' : '');
          $('#bnpl').innerHTML = 'أو ٤ دفعات × ' + money(Math.round(x.p / 4 * 100) / 100) + ' بدون فوائد مع <span class="pill tabby">tabby</span><span class="pill tamara">tamara</span>';
          var s = $('#stock'); s.className = 'stock' + (x.s ? '' : ' out');
          s.innerHTML = '<i></i>' + (x.s ? 'متوفر — جاهز للشحن' : 'نفدت الكمية حالياً — اطلبه مسبقاً عبر واتساب');
          var ab = $('#addBtn'); ab.disabled = !x.s; ab.innerHTML = x.s ? ICON('bag') + 'أضف إلى السلة · ' + money(x.p * q()) : 'نفدت الكمية';
          var mb = $('#mbAdd'); mb.disabled = !x.s; mb.textContent = x.s ? 'أضف إلى السلة' : 'نفدت الكمية';
          $('#mbPrice').innerHTML = money(x.p * q());
          $('#mbOpt').textContent = (x.o ? x.o + ' · ' : '') + 'الكمية ' + q();
          if ($('#optName')) $('#optName').textContent = x.o || '';
          $('#waBtn').href = waLink('مرحباً توب إنسنسز، أود طلب:\n' + p.n + (x.o ? ' (' + x.o + ')' : '') + ' × ' + q() + '\nالسعر: ' + moneyT(x.p * q()) + '\n' + location.href);
        }
        $$('.size[data-v]').forEach(function (b) {
          b.addEventListener('click', function () {
            if (b.disabled) return;
            sel = p.v.filter(function (v) { return v.id === +b.getAttribute('data-v'); })[0];
            $$('.size[data-v]').forEach(function (x) { x.setAttribute('aria-checked', x === b); });
            refresh();
          });
        });
        $('[data-qty="pdp"]').addEventListener('click', function (e) {
          var b = e.target.closest('[data-step]'); if (!b) return;
          qIn.value = Math.max(1, Math.min(99, q() + +b.getAttribute('data-step'))); refresh();
        });
        qIn.addEventListener('change', function () { qIn.value = q(); refresh(); });
        function add() { if (cur().s) addToCart(p.id, sel ? sel.id : 0, q()); }
        $('#addBtn').addEventListener('click', add);
        $('#mbAdd').addEventListener('click', add);
        $('#shareBtn').addEventListener('click', function () {
          var url = location.href;
          if (navigator.share) { navigator.share({ title: p.n, url: url }).catch(function () {}); return; }
          if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { snack('تم نسخ رابط المنتج'); }, function () { snack(url); });
          else snack(url);
        });
        var pt = $('#ptabs');
        function showTab(i) {
          $$('[data-pt]', pt).forEach(function (b) { b.setAttribute('aria-selected', +b.getAttribute('data-pt') === i); });
          $$('.ptab', pt).forEach(function (x, k) { x.hidden = k !== i; });
        }
        pt.addEventListener('click', function (e) { var b = e.target.closest('[data-pt]'); if (b) showTab(+b.getAttribute('data-pt')); });
        var jump = $('[data-ptjump]');
        if (jump) jump.addEventListener('click', function () { showTab(3); pt.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
        var gal = $('#pdGal'), dots = $$('.pd-dots i'), gt;
        if (dots.length) gal.addEventListener('scroll', function () {
          clearTimeout(gt); gt = setTimeout(function () { var i = Math.round(Math.abs(gal.scrollLeft) / gal.clientWidth); dots.forEach(function (d, k) { d.classList.toggle('on', k === i); }); }, 50);
        }, { passive: true });
        refresh();
      }
    };
  }

  /* ---------- cart page ---------- */
  function viewCart() {
    var lines = cartLines();
    var html = pageHead('سلة التسوق', lines.length ? pieces(cartCount()) + ' في سلتك' : '', [['سلة التسوق']]);
    if (!lines.length) html += '<div class="wrap">' + emptyState('bag', 'سلتك فارغة', 'اكتشف مجموعتنا من البخور والخُمرة والعطور الفاخرة.') + '</div>';
    else html += '<div class="wrap two"><div class="box">' + lines.map(function (l) { return lineItem(l); }).join('') + '</div>' +
      '<aside class="summary"><h3>ملخص الطلب</h3>' +
      '<div class="srow"><span>المجموع الفرعي</span><b>' + money(subtotal()) + '</b></div>' +
      '<div class="srow"><span>الشحن</span><span class="snote">يُحتسب عند تأكيد الطلب</span></div>' +
      '<div class="srow total"><span>الإجمالي</span><span>' + money(subtotal()) + '</span></div>' +
      '<a class="btn btn-gold btn-block" href="#/checkout">إتمام الطلب ' + ICON('arrow') + '</a>' +
      '<a class="btn btn-block" href="#/shop">متابعة التسوق</a>' +
      '<p class="note">ادفع بأمان عبر Visa وMastercard، أو قسّم المبلغ على ٤ دفعات مع tabby وtamara.</p></aside></div>';
    return { html: html, title: 'سلة التسوق' };
  }

  /* ---------- checkout ---------- */
  function viewCheckout() {
    var lines = cartLines();
    if (!lines.length) return { html: pageHead('إتمام الطلب', '', [['إتمام الطلب']]) + '<div class="wrap">' + emptyState('bag', 'سلتك فارغة', 'أضف منتجات إلى السلة لإتمام الطلب.') + '</div>', title: 'إتمام الطلب' };
    var pr = profile;
    function field(id, label, req, type, val, full, extra) {
      return '<div class="field' + (full ? ' full' : '') + '"><label for="' + id + '">' + label + (req ? ' <i>*</i>' : '') + '</label>' +
        (type === 'textarea' ? '<textarea id="' + id + '" name="' + id + '"' + (extra || '') + '>' + esc(val || '') + '</textarea>'
          : '<input id="' + id + '" name="' + id + '" type="' + type + '" value="' + esc(val || '') + '"' + (req ? ' required' : '') + (extra || '') + '>') +
        '<span class="err">' + (req ? 'هذا الحقل مطلوب' : 'القيمة غير صحيحة') + '</span></div>';
    }
    var html = pageHead('إتمام الطلب', 'خطوة أخيرة — أكمل بياناتك وسنؤكد طلبك معك عبر واتساب.', [['سلة التسوق', '#/cart'], ['إتمام الطلب']]) +
      '<form class="wrap two" id="coForm" novalidate><div>' +
      '<div class="box"><h3><span class="n">1</span>بيانات التواصل</h3><div class="fgrid">' +
      field('name', 'الاسم الكامل', true, 'text', pr.name, true, ' autocomplete="name"') +
      field('phone', 'رقم الهاتف (واتساب)', true, 'tel', pr.phone, false, ' autocomplete="tel" dir="ltr" placeholder="+971 5X XXX XXXX"') +
      field('email', 'البريد الإلكتروني', false, 'email', pr.email, false, ' autocomplete="email" dir="ltr"') +
      '</div></div>' +
      '<div class="box"><h3><span class="n">2</span>عنوان التوصيل</h3><div class="fgrid">' +
      '<div class="field"><label for="country">الدولة <i>*</i></label><select id="country" name="country" required>' + COUNTRIES.map(function (c) { return '<option' + ((pr.country || COUNTRIES[0]) === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select><span class="err">هذا الحقل مطلوب</span></div>' +
      field('city', 'المدينة / الإمارة', true, 'text', pr.city, false, ' autocomplete="address-level2"') +
      field('address', 'العنوان بالتفصيل (المنطقة، الشارع، رقم المبنى/الفيلا)', true, 'text', pr.address, true, ' autocomplete="street-address"') +
      field('notes', 'ملاحظات الطلب (اختياري)', false, 'textarea', '', true, ' placeholder="مثال: الطلب هدية، يرجى التغليف…"') +
      '</div></div>' +
      '<div class="box"><h3><span class="n">3</span>طريقة الدفع المفضّلة</h3><div class="rcards">' +
      ['بطاقة Visa / Mastercard', 'tabby — ٤ دفعات', 'tamara — ٤ دفعات'].map(function (m, i) { return '<label class="rcard' + (i === 0 ? ' on' : '') + '"><input type="radio" name="pay" value="' + m + '"' + (i === 0 ? ' checked' : '') + '>' + m + '</label>'; }).join('') + '</div>' +
      '<p class="note" style="margin-top:14px">بعد إرسال الطلب يتواصل معك فريقنا عبر واتساب لتأكيد التفاصيل ورسوم الشحن، ويرسل لك رابط دفع آمن بالدرهم الإماراتي.</p>' +
      '<div class="field" id="termsField" style="margin-top:18px"><label style="display:flex;gap:10px;align-items:flex-start;font-weight:400"><input type="checkbox" id="terms" style="width:18px;height:18px;flex:none;margin-top:4px;accent-color:var(--gold)"><span>قرأت وأوافق على <a href="#/policy/terms" style="color:var(--gold);text-decoration:underline">الشروط والأحكام</a> و<a href="#/policy/refund" style="color:var(--gold);text-decoration:underline">سياسة الإرجاع</a>.</span></label><span class="err">يرجى الموافقة على الشروط للمتابعة</span></div>' +
      '</div></div>' +
      '<aside class="summary"><h3>طلبك</h3>' + lines.map(function (l) { return lineItem(l, true); }).join('') +
      '<div class="srow"><span>المجموع الفرعي</span><b>' + money(subtotal()) + '</b></div>' +
      '<div class="srow"><span>الشحن</span><span class="snote">يُحدد عند التأكيد</span></div>' +
      '<div class="srow total"><span>الإجمالي</span><span>' + money(subtotal()) + '</span></div>' +
      '<button class="btn btn-wa btn-block" type="submit">' + ICON('wa') + 'تأكيد الطلب عبر واتساب</button>' +
      '<p class="note">بالضغط على تأكيد الطلب يُفتح واتساب برسالة فيها تفاصيل طلبك جاهزة للإرسال.</p>' +
      '</aside></form>';

    return {
      html: html, title: 'إتمام الطلب',
      mount: function () {
        var form = $('#coForm');
        form.addEventListener('change', function (e) {
          if (e.target.name === 'pay') $$('.rcard', form).forEach(function (r) { r.classList.toggle('on', $('input', r).checked); });
          if (e.target.id === 'terms') $('#termsField').classList.remove('invalid');
        });
        form.addEventListener('input', function (e) { var f = e.target.closest('.field'); if (f) f.classList.remove('invalid'); });
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var v = function (id) { return (form.elements[id].value || '').trim(); };
          var ok = true;
          function check(id, cond) { var f = form.elements[id].closest('.field'); f.classList.toggle('invalid', !cond); if (!cond && ok) { ok = false; form.elements[id].focus(); } }
          check('name', v('name').length >= 2);
          check('phone', v('phone').replace(/[^\d]/g, '').length >= 7);
          check('email', !v('email') || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')));
          check('city', v('city').length >= 2);
          check('address', v('address').length >= 4);
          var t = $('#terms'); $('#termsField').classList.toggle('invalid', !t.checked); if (!t.checked && ok) { ok = false; t.focus(); }
          if (!ok) { snack('يرجى استكمال الحقول المطلوبة'); return; }
          var ls = cartLines();
          var order = {
            no: 'TI-' + Date.now().toString(36).toUpperCase().slice(-6),
            date: new Date().toISOString(),
            items: ls.map(function (l) { return { pid: l.p.id, n: l.p.n, opt: l.opt, qty: l.qty, price: l.price }; }),
            total: subtotal(),
            customer: { name: v('name'), phone: v('phone'), email: v('email'), country: v('country'), city: v('city'), address: v('address'), notes: v('notes') },
            pay: (form.querySelector('input[name="pay"]:checked') || {}).value || ''
          };
          profile = { name: order.customer.name, phone: order.customer.phone, email: order.customer.email, country: order.customer.country, city: order.customer.city, address: order.customer.address };
          store.set('ti_profile', profile);
          orders.unshift(order); store.set('ti_orders', orders.slice(0, 50));
          cart = []; saveCart();
          window.open(waLink(orderMessage(order)), '_blank', 'noopener');
          location.hash = '#/order/' + order.no;
        });
      }
    };
  }
  function orderMessage(o) {
    var c = o.customer;
    return 'طلب جديد من الموقع — رقم ' + o.no + '\n' +
      '———————————\n' +
      o.items.map(function (it) { return '• ' + it.n + (it.opt ? ' (' + it.opt + ')' : '') + ' × ' + it.qty + ' = ' + moneyT(it.price * it.qty); }).join('\n') + '\n' +
      '———————————\n' +
      'المجموع: ' + moneyT(o.total) + ' (غير شامل الشحن)\n' +
      'طريقة الدفع: ' + o.pay + '\n\n' +
      'الاسم: ' + c.name + '\nالهاتف: ' + c.phone + (c.email ? '\nالبريد: ' + c.email : '') +
      '\nالعنوان: ' + c.country + ' — ' + c.city + '، ' + c.address + (c.notes ? '\nملاحظات: ' + c.notes : '');
  }
  function viewOrder(no) {
    var o = orders.filter(function (x) { return x.no === no; })[0];
    if (!o) return null;
    var msg = orderMessage(o);
    var html = '<div class="wrap ok"><div class="tick">' + ICON('check') + '</div>' +
      '<h1>شكراً لك، طلبك جاهز للإرسال</h1><div class="no">' + esc(o.no) + '</div>' +
      '<p>أرسل رسالة الطلب عبر واتساب ليتواصل معك فريقنا لتأكيد الطلب ورسوم الشحن وإرسال رابط الدفع. إذا لم يُفتح واتساب تلقائياً، استخدم الزر أدناه.</p>' +
      '<div class="box">' + o.items.map(function (it) { return '<div class="srow" style="padding:6px 0"><span>' + esc(it.n) + (it.opt ? ' — ' + esc(it.opt) : '') + ' × ' + it.qty + '</span><b>' + money(it.price * it.qty) + '</b></div>'; }).join('') +
      '<div class="srow total" style="margin-top:8px"><span>الإجمالي (غير شامل الشحن)</span><span>' + money(o.total) + '</span></div></div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:8px"><a class="btn btn-wa" href="' + waLink(msg) + '" target="_blank" rel="noopener">' + ICON('wa') + 'إرسال الطلب عبر واتساب</a>' +
      '<a class="btn" href="mailto:' + CFG.email + '?subject=' + encodeURIComponent('طلب جديد ' + o.no) + '&body=' + encodeURIComponent(msg) + '">' + ICON('mail') + 'إرسال عبر البريد</a></div>' +
      '<a class="link" href="#/shop" style="margin-top:12px">متابعة التسوق ' + ICON('arrow') + '</a></div>';
    return { html: html, title: 'تم تجهيز الطلب' };
  }

  /* ---------- wishlist ---------- */
  function viewWishlist() {
    var list = Array.from(wish).map(function (id) { return byId.get(id); }).filter(Boolean);
    var html = pageHead('المفضلة', list.length ? countTxt(list.length) + ' في قائمتك' : '', [['المفضلة']]) + '<div class="wrap" style="padding-block:10px 80px">' +
      (list.length ? '<div class="pgrid">' + cards(list) + '</div>' : emptyState('heart', 'قائمة المفضلة فارغة', 'اضغط على رمز القلب في أي منتج لحفظه هنا والعودة إليه لاحقاً.')) + '</div>';
    return { html: html, title: 'المفضلة' };
  }

  /* ---------- account ---------- */
  function viewAccount(tab) {
    tab = tab === 'details' ? 'details' : 'orders';
    var pr = profile, body;
    if (tab === 'orders') {
      body = orders.length ? orders.map(function (o) {
        return '<div class="ocard"><div><b>' + esc(o.no) + '</b><br><span>' + fmtDate(o.date) + ' · ' + pieces(o.items.reduce(function (s, i) { return s + i.qty; }, 0)) + ' · بانتظار التأكيد عبر واتساب</span></div>' +
          '<div style="text-align:end"><b>' + money(o.total) + '</b><br><a href="#/order/' + encodeURIComponent(o.no) + '">تفاصيل الطلب</a></div></div>';
      }).join('') : emptyState('box', 'لا توجد طلبات بعد', 'ستظهر طلباتك هنا بعد إتمام أول طلب من هذا الجهاز.');
    } else {
      body = '<form class="box" id="profForm" style="max-width:760px"><div class="fgrid">' +
        ['name|الاسم الكامل|text', 'phone|رقم الهاتف (واتساب)|tel', 'email|البريد الإلكتروني|email', 'city|المدينة / الإمارة|text', 'address|العنوان بالتفصيل|text'].map(function (f) {
          var a = f.split('|'); return '<div class="field' + (a[0] === 'address' ? ' full' : '') + '"><label for="pf-' + a[0] + '">' + a[1] + '</label><input id="pf-' + a[0] + '" name="' + a[0] + '" type="' + a[2] + '" value="' + esc(pr[a[0]] || '') + '"' + (a[2] !== 'text' ? ' dir="ltr"' : '') + '></div>';
        }).join('') +
        '<div class="field"><label for="pf-country">الدولة</label><select id="pf-country" name="country">' + COUNTRIES.map(function (c) { return '<option' + ((pr.country || COUNTRIES[0]) === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></div>' +
        '</div><button class="btn btn-gold" type="submit" style="margin-top:20px">حفظ البيانات</button>' +
        '<p class="note" style="margin-top:12px">تُحفظ بياناتك على هذا الجهاز فقط، وتُستخدم لتعبئة نموذج الطلب تلقائياً في المرات القادمة.</p></form>';
    }
    var html = pageHead('حسابي', pr.name ? 'أهلاً ' + esc(pr.name) + '، يسعدنا وجودك.' : 'تابع طلباتك واحفظ بياناتك لطلب أسرع.', [['حسابي']]) +
      '<div class="wrap" style="padding-bottom:80px"><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between">' +
      '<nav class="seg" aria-label="أقسام الحساب"><a href="#/account"' + (tab === 'orders' ? ' aria-current="page"' : '') + '>طلباتي</a><a href="#/account/details"' + (tab === 'details' ? ' aria-current="page"' : '') + '>بياناتي</a><a href="#/wishlist">المفضلة</a></nav>' +
      '<a class="btn btn-sm btn-wa" style="margin-bottom:18px" href="' + waLink('مرحباً، أحتاج مساعدة بخصوص طلبي') + '" target="_blank" rel="noopener">' + ICON('wa') + 'مساعدة في طلب</a></div>' + body + '</div>';
    return {
      html: html, title: 'حسابي',
      mount: function () {
        var f = $('#profForm'); if (!f) return;
        f.addEventListener('submit', function (e) {
          e.preventDefault();
          ['name', 'phone', 'email', 'city', 'address', 'country'].forEach(function (k) { profile[k] = f.elements[k].value.trim(); });
          store.set('ti_profile', profile); snack('تم حفظ بياناتك');
        });
      }
    };
  }

  /* ---------- about ---------- */
  function viewAbout() {
    var vals = [
      ['المنتجات', 'مجموعة متنوعة من العطور والبخور المصنوعة من أجود الخامات الطبيعية، مع التركيز على روائح فريدة ومميزة.'],
      ['الجودة', 'نحرص على استخدام أفضل المكونات الطبيعية لضمان جودة عالية وثبات طويل الأمد.'],
      ['التوزيع', 'منتجاتنا متوفرة في معظم دول العالم، ما يعكس انتشارنا الواسع وثقة عملائنا.'],
      ['التصميم', 'نقدم تصميمات عطور خاصة بكل عروس، تعبّر عن شخصيتها وتضيف لمسة فريدة ليومها المميز.'],
      ['التقاليد', 'نُبرز التقاليد السودانية العريقة في تجهيز ريحة العروس، بلمسات عصرية تعكس روح التجديد.'],
      ['الابتكار', 'نسعى دائماً لتقديم كل ما هو جديد وفريد في عالم العطور والبخور، تصميماً وجودة.']
    ];
    var html = '<section class="wrap about-hero"><div class="ah-txt"><span class="kicker">من نحن · منذ ٢٠٢٢</span><h1>توب إنسنسز… أصالة سودانية بروح عصرية</h1>' +
      '<p>علامة تجارية رائدة في تصنيع العطور والبخور السوداني الأصيل، ملتزمة بأعلى معايير الجودة وأفضل الخامات المتاحة. نسعى دائماً لتقديم منتجات تلبي أذواق عشاق التميز، مع إضفاء لمستنا الفريدة والخاصة.</p>' +
      '<p>نلبي احتياجات المرأة السودانية بلمسات عصرية تعكس روح الأصالة والتجديد. تأسست توب إنسنسز عام ٢٠٢٢ في دولة الإمارات العربية المتحدة، ومنذ ذلك الحين انتشرت منتجاتنا في معظم دول العالم.</p>' +
      '<p>نفخر بكوننا أول علامة تجارية سودانية متخصصة في إبراز تقاليدنا العريقة في تجهيز ريحة العروس بأجمل وأبهى صورة، مع توفير تصميمات عطور خاصة بكل عروس لتكون مميزة بتصميم فريد يعبر عن شخصيتها.</p>' +
      '</div><div class="ah-img"><img src="' + IMG('DSC_5389-scaled') + '" alt="ريحة العروس من توب إنسنسز"></div></section>' +
      '<section class="sec" style="padding-top:30px"><div class="wrap"><div class="sec-head reveal"><div><span class="kicker">لماذا نحن</span><h2>ما يميّز توب إنسنسز</h2></div></div>' +
      '<div class="vals">' + vals.map(function (v, i) { return '<div class="reveal"><b class="ltr">0' + (i + 1) + '</b><h3>' + v[0] + '</h3><p>' + v[1] + '</p></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec" style="padding-top:0"><div class="wrap two duo" style="padding-block:0">' +
      '<div class="box reveal"><span class="kicker">قيمنا</span><h3 style="margin-top:6px">التزامنا بالجودة</h3><p class="note" style="font-size:15px;color:var(--tx2)"><b style="color:var(--tx)">المكونات: </b>نستخدم أفضل المكونات الطبيعية لضمان جودة عالية وثبات طويل الأمد.</p><p class="note" style="font-size:15px;color:var(--tx2);margin-top:10px"><b style="color:var(--tx)">التصنيع: </b>نتبع أحدث التقنيات في تصنيع العطور والبخور، مع الحفاظ على الأساليب التقليدية التي تميز منتجاتنا.</p><a class="btn btn-gold" style="margin-top:18px" href="#/shop">تسوّق المجموعة ' + ICON('arrow') + '</a></div>' +
      '<div class="ah-img reveal" style="min-height:300px"><img src="' + IMG('DSC_3328-scaled') + '" alt="" loading="lazy"></div></div></section>' +
      '<section class="sec" style="padding-top:0"><div class="wrap vm reveal"><div><span class="kicker" style="color:inherit;opacity:.75">رؤيتنا</span><h3>الريادة عالمياً</h3><p>أن نكون الرواد في صناعة العطور والبخور السوداني على مستوى العالم، مع الحفاظ على تراثنا وتقاليدنا العريقة.</p></div>' +
      '<div><span class="kicker">مهمتنا</span><h3>جودة تلبي التطلعات</h3><p>تقديم منتجات عالية الجودة تلبي احتياجات وتطلعات عملائنا، مع التركيز على الابتكار والتجديد في تصميم العطور والبخور.</p></div></div></section>';
    return { html: html, title: 'من نحن' };
  }

  /* ---------- contact ---------- */
  function viewContact() {
    var html = pageHead('اتصل بنا', 'فريقنا متاح على مدار الساعة للإجابة عن استفساراتك ومساعدتك في اختيار ما يناسبك.', [['اتصل بنا']]) +
      '<div class="wrap" style="padding-block:10px 80px"><div class="ccards">' +
      '<a class="ccard" href="' + waLink('مرحباً توب إنسنسز') + '" target="_blank" rel="noopener">' + ICON('wa') + '<b>واتساب / هاتف</b><span class="ltr">' + CFG.phoneLabel + '</span></a>' +
      '<a class="ccard" href="mailto:' + CFG.email + '">' + ICON('mail') + '<b>البريد الإلكتروني</b><span class="ltr">' + CFG.email + '</span></a>' +
      '<div class="ccard">' + ICON('pin') + '<b>الموقع</b><span>الإمارات العربية المتحدة – دبي</span></div></div>' +
      '<div class="two" style="padding:0"><form class="box" id="contactForm" novalidate><h3>أرسل لنا رسالة</h3><div class="fgrid">' +
      '<div class="field"><label for="c-name">الاسم <i>*</i></label><input id="c-name" name="name" type="text" value="' + esc(profile.name || '') + '" required><span class="err">هذا الحقل مطلوب</span></div>' +
      '<div class="field"><label for="c-phone">رقم الهاتف</label><input id="c-phone" name="phone" type="tel" dir="ltr" value="' + esc(profile.phone || '') + '"></div>' +
      '<div class="field full"><label for="c-msg">رسالتك <i>*</i></label><textarea id="c-msg" name="msg" required></textarea><span class="err">يرجى كتابة رسالتك</span></div>' +
      '</div><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><button class="btn btn-wa" type="submit" data-via="wa">' + ICON('wa') + 'إرسال عبر واتساب</button><button class="btn" type="submit" data-via="mail">' + ICON('mail') + 'إرسال عبر البريد</button></div></form>' +
      '<aside class="summary"><h3>تابعنا</h3><p class="note">جديد المنتجات وتجهيزات العرائس وآراء عملائنا يومياً على حساباتنا.</p><div class="socials">' + socialsHTML() + '</div>' +
      '<div class="srow" style="margin-top:8px"><span>خدمة العملاء</span><b>٢٤/٧</b></div><div class="srow"><span>تجهيز الطلبات داخل الإمارات</span><b>٢–٥ أيام عمل</b></div></aside></div></div>';
    return {
      html: html, title: 'اتصل بنا',
      mount: function () {
        var f = $('#contactForm'), via = 'wa';
        $$('[data-via]', f).forEach(function (b) { b.addEventListener('click', function () { via = b.getAttribute('data-via'); }); });
        f.addEventListener('input', function (e) { var x = e.target.closest('.field'); if (x) x.classList.remove('invalid'); });
        f.addEventListener('submit', function (e) {
          e.preventDefault();
          var name = f.elements.name.value.trim(), msg = f.elements.msg.value.trim(), phone = f.elements.phone.value.trim();
          f.elements.name.closest('.field').classList.toggle('invalid', !name);
          f.elements.msg.closest('.field').classList.toggle('invalid', !msg);
          if (!name || !msg) return;
          var text = 'الاسم: ' + name + (phone ? '\nالهاتف: ' + phone : '') + '\n\n' + msg;
          if (via === 'mail') location.href = 'mailto:' + CFG.email + '?subject=' + encodeURIComponent('استفسار من الموقع — ' + name) + '&body=' + encodeURIComponent(text);
          else window.open(waLink(text), '_blank', 'noopener');
          snack('شكراً لتواصلك معنا');
        });
      }
    };
  }

  /* ---------- policies ---------- */
  function viewPolicy(key) {
    if (!POLICIES[key]) return null;
    var text = (D.pages && D.pages[key]) || '';
    if (key === 'shipping') {
      text += '\nالشحن الدولي\nنوفّر الشحن إلى جميع دول العالم، وتُحتسب رسوم الشحن وتُعرض عليك عند تأكيد الطلب.\nوفقاً لقوانين وأنظمة بلد الاستلام، قد تُفرض ضرائب ورسوم جمركية عند وصول الشحنة إلى وجهتها النهائية، وتُحصَّل بالكامل من قبل الجهات الحكومية في بلدك ولا تتحمل الشركة أي مسؤولية عنها.\nإلغاء الطلبات الدولية\nيمكن للعميل إلغاء الطلب قبل شحن الطرد من دولة الإمارات العربية المتحدة والحصول على استرداد كامل للمبلغ.';
    }
    var lines = text.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
    if (lines[0] && lines[0].indexOf('## ') === 0) lines.shift();
    var out = '', inList = false;
    lines.forEach(function (l) {
      if (l.indexOf('- ') === 0) { if (!inList) { out += '<ul>'; inList = true; } out += '<li>' + linkify(l.slice(2)) + '</li>'; return; }
      if (inList) { out += '</ul>'; inList = false; }
      if (l.indexOf('## ') === 0) out += '<h2>' + esc(l.slice(3)) + '</h2>';
      else if (l.length < 60 && !/[.。]$/.test(l) && (/:\s*$/.test(l) || l.length < 48)) out += '<h3>' + esc(l.replace(/\s*:\s*$/, '')) + '</h3>';
      else out += '<p>' + linkify(l) + '</p>';
    });
    if (inList) out += '</ul>';
    var html = pageHead(POLICIES[key], 'توب إنسنسز لخلط العطور وتعبئتها', [[POLICIES[key]]]) +
      '<div class="wrap pol"><nav class="pol-nav" aria-label="السياسات">' + Object.keys(POLICIES).map(function (k) { return '<a href="#/policy/' + k + '"' + (k === key ? ' class="active" aria-current="page"' : '') + '>' + POLICIES[k] + '</a>'; }).join('') + '<a href="#/contact">اتصل بنا</a></nav>' +
      '<article class="prose">' + out + '<p style="margin-top:28px">لأي استفسار، تواصل معنا على <a href="mailto:' + CFG.email + '" class="ltr">' + CFG.email + '</a> أو عبر واتساب <a class="ltr" href="' + waLink('مرحباً') + '" target="_blank" rel="noopener">' + CFG.phoneLabel + '</a>.</p></article></div>';
    return { html: html, title: POLICIES[key] };
  }

  function viewNotFound() {
    return { html: '<div class="wrap">' + emptyState('search', 'الصفحة غير موجودة', 'ربما تم نقل هذه الصفحة أو أن الرابط غير صحيح.', '<a class="btn btn-gold" href="#/">العودة للرئيسية</a>') + '</div>', title: 'الصفحة غير موجودة' };
  }

  /* ================= chrome: drawers, sheet, search, menu ================= */
  var scrim = $('#scrim'), cartDrawer = $('#cartDrawer'), menuDrawer = $('#menuDrawer'), searchPanel = $('#searchPanel'), sheet = $('#sheet'), sheetIn = $('#sheetIn');
  var timers = new Map(), lastFocus = null, SH = null;
  function showEl(el) { clearTimeout(timers.get(el)); el.hidden = false; void el.offsetWidth; el.classList.add('open'); }
  function hideEl(el) {
    if (el.hidden) return;
    el.classList.remove('open');
    timers.set(el, setTimeout(function () { el.hidden = true; }, 420));
  }
  function showScrim() { showEl(scrim); document.documentElement.style.overflow = 'hidden'; }
  function openPanel(which) {
    closeAll(true);
    var el = which === 'cart' ? cartDrawer : which === 'menu' ? menuDrawer : searchPanel;
    if (which === 'cart') renderCartDrawer();
    if (which === 'menu') renderMenu();
    if (which === 'search') renderSearch();
    lastFocus = document.activeElement;
    showEl(el); showScrim();
    setTimeout(function () { (which === 'search' ? $('#searchInput') : $('[data-close]', el)).focus(); }, 80);
  }
  function closeAll(keepFocus) {
    var wasOpen = false;
    [cartDrawer, menuDrawer, searchPanel, sheet].forEach(function (el) { if (!el.hidden) wasOpen = true; hideEl(el); });
    hideEl(scrim);
    document.documentElement.style.overflow = '';
    if (wasOpen && keepFocus !== true && lastFocus && document.contains(lastFocus)) { try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }

  function drawSheet() {
    var p = SH.p, v = SH.v, q = SH.q;
    sheetIn.innerHTML = '<div class="sh-top"><img src="' + p.i[0] + '" alt=""><div><h3>' + esc(p.n) + '</h3><p>' + esc(primaryCat(p).n) + '</p><div class="price" style="margin-top:6px"><span class="now">' + money(v.p) + '</span></div></div>' +
      '<button class="ibtn" type="button" data-close aria-label="إغلاق">' + ICON('close') + '</button></div>' +
      '<div class="lbl">اختر الحجم <span>' + esc(v.o) + '</span></div>' +
      '<div class="sizes" role="radiogroup" aria-label="اختر الحجم">' + p.v.map(function (x) {
        return '<button type="button" class="size" role="radio" data-sv="' + x.id + '" aria-checked="' + (x === v) + '"' + (x.s ? '' : ' disabled') + '><b>' + esc(x.o) + '</b><small>' + (x.s ? num(x.p) + ' ' + CFG.cur : 'نفدت') + '</small></button>';
      }).join('') + '</div>' +
      '<div class="sh-foot">' + qtyHTML('sheet', q) + '<button class="btn btn-gold" type="button" data-sheet-add>' + ICON('bag') + 'أضف · ' + money(v.p * q) + '</button></div>' +
      '<a class="sh-link" href="#/product/' + p.id + '">عرض كل تفاصيل المنتج</a>';
  }
  function openSheet(p) {
    closeAll(true);
    lastFocus = document.activeElement;
    SH = { p: p, v: firstVar(p), q: 1 };
    drawSheet(); showEl(sheet); showScrim();
    setTimeout(function () { var b = $('.size[aria-checked="true"]', sheetIn); if (b) b.focus(); }, 80);
  }
  sheetIn.addEventListener('click', function (e) {
    if (!SH) return;
    var sv = e.target.closest('[data-sv]');
    if (sv && !sv.disabled) { var id = +sv.getAttribute('data-sv'); SH.v = SH.p.v.filter(function (x) { return x.id === id; })[0]; drawSheet(); $('[data-sv="' + id + '"]', sheetIn).focus(); return; }
    var st = e.target.closest('[data-step]');
    if (st) { SH.q = Math.max(1, Math.min(99, SH.q + +st.getAttribute('data-step'))); drawSheet(); return; }
    if (e.target.closest('[data-sheet-add]')) { var x = SH; closeAll(); addToCart(x.p.id, x.v.id, x.q); }
  });
  sheetIn.addEventListener('change', function (e) {
    if (SH && e.target.closest('[data-qty="sheet"]')) { SH.q = Math.max(1, Math.min(99, parseInt(e.target.value, 10) || 1)); drawSheet(); }
  });

  function renderCartDrawer() {
    var lines = cartLines(), body = $('#cartDrawerBody'), foot = $('#cartDrawerFoot');
    if (!lines.length) {
      body.innerHTML = emptyState('bag', 'سلتك فارغة', 'ابدأ باكتشاف أجمل روائحنا.', '<a class="btn btn-gold" href="#/shop">تسوّق الآن</a><a class="link" href="#/finder">أو اكتشف ريحتك ' + ICON('arrow') + '</a>');
      foot.hidden = true; foot.innerHTML = ''; return;
    }
    body.innerHTML = lines.map(function (l) { return lineItem(l); }).join('');
    foot.hidden = false;
    foot.innerHTML = '<div class="srow"><span>المجموع الفرعي · ' + pieces(cartCount()) + '</span><b>' + money(subtotal()) + '</b></div>' +
      '<p class="snote">الشحن يُحتسب عند تأكيد الطلب · أو قسّم المبلغ على ٤ دفعات مع tabby وtamara</p>' +
      '<a class="btn btn-gold btn-block" href="#/checkout">إتمام الطلب ' + ICON('arrow') + '</a>' +
      '<button type="button" class="btn btn-block" data-close>متابعة التسوق</button>';
  }
  function renderMenu() {
    var chev = ICON('chev');
    $('#menuDrawerBody').innerHTML = '<nav class="mlinks"><a href="#/">الرئيسية' + chev + '</a><a href="#/shop">جميع المنتجات <small>' + PRODUCTS.length + '</small></a><a href="#/finder">اكتشف ريحتك' + chev + '</a></nav>' +
      '<div class="msub">المجموعات</div><nav class="mlinks">' + CATS.map(function (c) { return '<a href="#/shop/' + c.slug + '">' + c.n + ' <small>' + catCount(c.id) + '</small></a>'; }).join('') + '</nav>' +
      '<div class="msub">حسابك</div><nav class="mlinks"><a href="#/account">حسابي وطلباتي' + chev + '</a><a href="#/wishlist">المفضلة <small>' + wish.size + '</small></a><a href="#/cart">سلة التسوق <small>' + cartCount() + '</small></a></nav>' +
      '<div class="msub">عن المتجر</div><nav class="mlinks"><a href="#/about">من نحن' + chev + '</a><a href="#/contact">اتصل بنا' + chev + '</a>' + Object.keys(POLICIES).map(function (k) { return '<a href="#/policy/' + k + '">' + POLICIES[k] + chev + '</a>'; }).join('') + '</nav>' +
      '<div class="mcontact"><a href="tel:' + CFG.phone + '">' + ICON('phone') + '<span class="ltr">' + CFG.phoneLabel + '</span></a><a href="mailto:' + CFG.email + '">' + ICON('mail') + '<span class="ltr">' + CFG.email + '</span></a></div>' +
      '<div class="socials" style="margin-bottom:24px">' + socialsHTML() + '</div>';
  }

  var searchCat = 0;
  function renderSearch() {
    var q = $('#searchInput').value.trim();
    $('#searchCats').innerHTML = '<button type="button" class="fchip" data-scat="0" aria-pressed="' + !searchCat + '">الكل</button>' +
      CATS.map(function (c) { return '<button type="button" class="fchip" data-scat="' + c.id + '" aria-pressed="' + (searchCat === c.id) + '">' + c.n + '</button>'; }).join('');
    var res = $('#searchResults');
    if (!q) {
      var pop = filterProducts({ cat: searchCat, sort: 'popular' }).slice(0, 4);
      res.innerHTML = '<div class="s-hint">عمليات بحث شائعة:<div class="fchips">' + TERMS.map(function (t) { return '<button type="button" class="fchip" data-term="' + t + '">' + t + '</button>'; }).join('') + '</div></div>' +
        '<div class="s-hint" style="margin-top:8px">الأكثر طلباً</div>' + pop.map(sItem).join('');
      return;
    }
    var list = filterProducts({ cat: searchCat, q: q, sort: 'popular' });
    res.innerHTML = list.length ? list.slice(0, 8).map(sItem).join('') + '<div class="s-foot"><a class="link" href="' + searchHref(q) + '">عرض كل النتائج (' + list.length + ') ' + ICON('arrow') + '</a></div>'
      : '<div class="s-hint">لا توجد نتائج لـ «' + esc(q) + '». جرّب كلمة أخرى مثل: خمرة، صندل، بخور.</div>';
  }
  function sItem(p) { var pr = priceOf(p); return '<a class="s-item" href="#/product/' + p.id + '"><img src="' + p.i[0] + '" alt="" loading="lazy"><div><b>' + esc(p.n) + '</b><span>' + (pr.min !== pr.max ? 'من ' : '') + money(pr.min) + '</span></div></a>'; }
  function searchHref(q) { var c = catById.get(searchCat); return '#/shop' + (c ? '/' + c.slug : '') + '?q=' + encodeURIComponent(q); }

  /* ================= router ================= */
  var main = $('#main'), currentRoute = '', cleanup = [];
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 }) : null;
  function observeReveal(root) {
    $$('.reveal:not(.in)', root || main).forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });
  }
  function parseHash() {
    var h = location.hash.replace(/^#/, '') || '/';
    var i = h.indexOf('?'), path = i > -1 ? h.slice(0, i) : h, qs = i > -1 ? h.slice(i + 1) : '';
    return { parts: path.split('/').filter(Boolean).map(function (s) { try { return decodeURIComponent(s); } catch (e) { return s; } }), q: new URLSearchParams(qs) };
  }
  function setActiveNav(name, sub) {
    var key = name === 'shop' ? (sub || 'shop') : name;
    $$('.colnav a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-nav') === key); });
    $$('.tabbar a').forEach(function (a) { var k = a.getAttribute('data-nav'); a.classList.toggle('active', k === name || (k === 'shop' && name === 'product')); });
  }
  function render(soft) {
    cleanup.forEach(function (f) { f(); }); cleanup = [];
    var r = parseHash(), name = r.parts[0] || 'home', view = null;
    if (!soft) closeAll(true);
    switch (name) {
      case 'home': view = viewHome(); break;
      case 'shop': view = viewShop(r.parts[1], r.q); break;
      case 'product': view = viewProduct(+r.parts[1]); break;
      case 'finder': view = viewFinder(); break;
      case 'cart': view = viewCart(); break;
      case 'checkout': view = viewCheckout(); break;
      case 'order': view = viewOrder(r.parts[1]); break;
      case 'wishlist': view = viewWishlist(); break;
      case 'account': view = viewAccount(r.parts[1]); break;
      case 'about': view = viewAbout(); break;
      case 'contact': view = viewContact(); break;
      case 'policy': view = viewPolicy(r.parts[1]); break;
    }
    if (!view) { view = viewNotFound(); name = 'notfound'; }
    currentRoute = name;
    document.body.className = 'route-' + name;
    main.innerHTML = view.html;
    document.title = view.title ? view.title + ' | توب إنسنسز' : 'توب إنسنسز | بخور وخمرة سودانية وعطور فاخرة';
    setActiveNav(name, r.parts[1]);
    if (view.mount) view.mount();
    observeReveal(main);
    if (!soft) { window.scrollTo(0, 0); main.classList.remove('view-in'); void main.offsetWidth; main.classList.add('view-in'); }
  }
  function rerenderSoft() { var y = window.scrollY; render(true); window.scrollTo(0, y); }

  /* ================= global events ================= */
  document.addEventListener('click', function (e) {
    var t = e.target;
    var op = t.closest('[data-open]'); if (op) { e.preventDefault(); openPanel(op.getAttribute('data-open')); return; }
    if (t.closest('[data-close]') || t === scrim) { closeAll(); return; }
    var qk = t.closest('[data-quick]');
    if (qk) {
      var p = byId.get(+qk.getAttribute('data-quick'));
      if (!p || !inStock(p)) return;
      if (hasVars(p) && p.v.length > 1) openSheet(p);
      else { var v = firstVar(p); addToCart(p.id, v ? v.id : 0, 1); }
      return;
    }
    var w = t.closest('[data-wish]'); if (w) { e.preventDefault(); toggleWish(+w.getAttribute('data-wish')); return; }
    var rm = t.closest('[data-remove]'); if (rm) { removeItem(rm.getAttribute('data-remove')); return; }
    var step = t.closest('[data-qty] [data-step]');
    if (step) {
      var box = step.closest('[data-qty]'), key = box.getAttribute('data-qty');
      if (key.indexOf(':') > -1) { var inp = $('input', box); setQty(key, (parseInt(inp.value, 10) || 1) + +step.getAttribute('data-step')); }
      return;
    }
    var sc = t.closest('[data-sc]');
    if (sc) { var el = document.getElementById(sc.getAttribute('data-sc')); if (el) el.scrollBy({ left: +sc.getAttribute('data-dir') * el.clientWidth * 0.85, behavior: 'smooth' }); return; }
    var go = t.closest('[data-go]'); if (go) { location.hash = '#/shop?q=' + encodeURIComponent(go.getAttribute('data-go')); return; }
    var scat = t.closest('[data-scat]'); if (scat) { searchCat = +scat.getAttribute('data-scat'); renderSearch(); $('#searchInput').focus(); return; }
    var term = t.closest('[data-term]'); if (term) { $('#searchInput').value = term.getAttribute('data-term'); renderSearch(); $('#searchInput').focus(); return; }
    var link = t.closest('a[href^="#/"]');
    if (link && link.closest('.drawer, .search-panel, .sheet') && link.getAttribute('href') === location.hash) { e.preventDefault(); closeAll(); }
  });
  document.addEventListener('change', function (e) {
    var box = e.target.closest('[data-qty]');
    if (box && box.getAttribute('data-qty').indexOf(':') > -1) setQty(box.getAttribute('data-qty'), e.target.value);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeAll(); return; }
    if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); openPanel('search'); }
  });
  $('#searchInput').addEventListener('input', renderSearch);
  $('#searchInput').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { var q = e.target.value.trim(); if (q) { location.hash = searchHref(q); closeAll(true); } }
  });
  $('.skip').addEventListener('click', function (e) { e.preventDefault(); main.focus(); });

  // header height drives the sticky shop toolbar offset
  var hdr = $('#hdr');
  function setHH() { document.documentElement.style.setProperty('--hh', hdr.offsetHeight + 'px'); }
  window.addEventListener('resize', setHH);

  // announcement rotation (small screens)
  var ann = $$('.topline span'), ai = 0;
  if (ann.length) {
    ann[0].classList.add('on');
    setInterval(function () { ann[ai].classList.remove('on'); ai = (ai + 1) % ann.length; ann[ai].classList.add('on'); }, 4200);
  }

  $('#colnav').innerHTML = '<a href="#/shop" data-nav="shop">جميع المنتجات <small>' + PRODUCTS.length + '</small></a>' +
    CATS.map(function (c) { return '<a href="#/shop/' + c.slug + '" data-nav="' + c.slug + '"' + (c.hot ? ' class="hot"' : '') + '>' + c.n + ' <small>' + catCount(c.id) + '</small></a>'; }).join('') +
    '<a href="#/finder" data-nav="finder">' + ICON('spark') + 'اكتشف ريحتك</a>';
  $('#ftrCats').innerHTML = '<a href="#/shop">جميع المنتجات</a>' + CATS.map(function (c) { return '<a href="#/shop/' + c.slug + '">' + c.n + '</a>'; }).join('') + '<a href="#/finder">اكتشف ريحتك</a>';
  $('#ftrSocials').innerHTML = socialsHTML();
  $('#ftrWa').href = waLink('مرحباً توب إنسنسز، أحتاج مساعدة في اختيار منتج');
  $('#waFloat').href = waLink('مرحباً توب إنسنسز، أحتاج مساعدة…');
  $('#year').textContent = new Date().getFullYear();

  window.addEventListener('hashchange', function () { render(); });
  window.addEventListener('storage', function (e) {
    if (e.key === 'ti_cart') { cart = store.get('ti_cart', []).filter(function (it) { return it && byId.has(it.pid); }); updateCounts(); renderCartDrawer(); }
    if (e.key === 'ti_wish') { wish = new Set(store.get('ti_wish', []).filter(function (id) { return byId.has(id); })); updateCounts(); }
  });
  setHH();
  updateCounts();
  render();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setHH);
})();
