(function (global) {
  'use strict';

  var STORAGE_KEY = 'silk_atelier_lang';
  var listeners = [];
  var currentLang = 'en';

  function readInitialLang() {
    try {
      var params = new URLSearchParams(global.location.search);
      var q = params.get('lang');
      if (q === 'zh' || q === 'en') {
        try { global.localStorage.setItem(STORAGE_KEY, q); } catch (e) {}
        return q;
      }
    } catch (e) {}
    try {
      var saved = global.localStorage.getItem(STORAGE_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}
    return 'en';
  }

  function applyLangToDom(lang) {
    var htmlEl = global.document && global.document.documentElement;
    if (!htmlEl) return;
    htmlEl.lang = lang === 'zh' ? 'zh-CN' : 'en';
    htmlEl.classList.toggle('is-zh', lang === 'zh');
  }

  currentLang = readInitialLang();
  applyLangToDom(currentLang);

  function getLang() {
    return currentLang;
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'zh') return;
    if (lang === currentLang) return;
    currentLang = lang;
    try { global.localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    applyLangToDom(lang);
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](lang); } catch (e) {}
    }
  }

  function onLangChange(cb) {
    if (typeof cb === 'function') listeners.push(cb);
  }

  function t(val) {
    if (val && typeof val === 'object' && ('en' in val || 'zh' in val)) {
      return val[currentLang] || val.en || '';
    }
    return val == null ? '' : String(val);
  }

  var brand = {
    name: 'Silk Atelier',
    email: 'atelier@example.com',
    deviceSeries: ['iPhone 16', 'iPhone 17', 'iPhone 18']
  };

  var fallbackProducts = [
    {
      slug: 'sac-01',
      code: 'SAC-01',
      name: { en: 'Ink Floral', zh: '墨韵暗花' },
      craftGroup: 'xiangyunsha',
      craftGroupLabel: { en: 'Xiangyunsha Silk', zh: '香云纱' },
      craftLabel: { en: 'Xiangyunsha silk', zh: '香云纱（莨绸）' },
      colorFamily: 'ink',
      colorHex: '#242220',
      colorLabel: { en: 'Ink', zh: '墨黑' },
      featuredHome: true,
      shortLine: { en: 'Tonal floral & butterfly silk motif on matte charcoal.', zh: '墨黑莨绸底上若隐若现的暗纹蝶花。' },
      description: { en: 'Cut from custom-finished Xiangyunsha silk.', zh: '裁自定制香云纱（莨绸）面料。' },
      surfaceNote: { en: 'Sun-cured Xiangyunsha silk laminated onto a protective frame.', zh: '天然晒染香云纱贴合壳体并手工修边。' },
      careNote: { en: 'Treat as fine silk tailoring.', zh: '如真丝成衣般日常轻柔呵护。' },
      studioImg: 'assets/sac-01-studio-1280.jpg',
      wardrobeImg: null,
      wardrobeCaption: { en: '', zh: '' },
      altStudio: { en: 'Ink Floral', zh: '墨韵暗花' },
      altWardrobe: { en: '', zh: '' }
    }
  ];

  var rawCatalog = global.SILK_ATELIER_CATALOG;
  var products = Array.isArray(rawCatalog) && rawCatalog.length > 0 ? rawCatalog : fallbackProducts;

  var crafts = [
    {
      id: 'xiangyunsha',
      theme: 'rice',
      title: {
        en: 'Xiangyunsha silk & micro-sequin embroidery',
        zh: '香云纱（莨绸）与微珠片绣'
      },
      summary: {
        en: 'Sun-cured silk prized in quiet garment ateliers for its matte depth, dry drape, and organic surface character—shown plain-woven across Ink Floral (SAC-01) and Umber Texture (SAC-02), and enriched with tonal micro-sequin embroidery on Indigo Botanical (SAC-04).',
        zh: '香云纱在高端女装与东方成衣工坊中备受推崇，独具干爽挺括的手感与沉稳哑光色泽。既有纯粹素织暗纹的墨韵暗花（SAC-01）与赭棕肌理（SAC-02），亦在靛蓝珠绣（SAC-04）上叠加了细腻内敛的同色微珠片绣。'
      },
      skus: ['sac-01', 'sac-02', 'sac-04'],
      primaryImg: 'assets/sac-wardrobe-indigo-revised.jpg',
      primaryAlt: {
        en: 'Styling illustration of Indigo Botanical micro-sequin Xiangyunsha case with indigo denim',
        zh: '靛蓝珠绣香云纱配原色丹宁穿搭示意'
      },
      secondaryImg: 'assets/sac-04-studio-1280.jpg',
      secondaryAlt: {
        en: 'Studio view of Indigo Botanical Xiangyunsha silk with micro-sequin embroidery',
        zh: '靛蓝珠绣香云纱表面纹理棚拍视图'
      },
      macroSecondary: true
    },
    {
      id: 'brocade',
      theme: 'cinnabar',
      title: {
        en: 'Double-weft Shu brocade',
        zh: '蜀锦 · 经纬双线织造'
      },
      summary: {
        en: 'A dense double-weft silk weaving discipline (SAC-05) where intersecting cinnabar and pale gold threads catch ambient light at shifting angles—bringing sculptural movement without loud plastic gloss.',
        zh: '朱砂织锦（SAC-05）采用双纬交织工艺，深底之中交错朱砂红与浅金丝线。不同角度下经纬受光各异，带来自然灵动的织物光影，而非廉价塑料亮面。'
      },
      skus: ['sac-05'],
      primaryImg: 'assets/sac-wardrobe-cinnabar.jpg',
      primaryAlt: {
        en: 'Styling illustration of Cinnabar Motif Shu brocade case with charcoal wool tailoring',
        zh: '朱砂织锦配炭黑羊毛西装穿搭示意'
      },
      secondaryImg: 'assets/sac-05-studio-1280.jpg',
      secondaryAlt: {
        en: 'Macro crop of double-weft Shu brocade weave on Cinnabar Motif',
        zh: '朱砂织锦经纬双线结构微距特写'
      },
      macroSecondary: true
    },
    {
      id: 'pleated',
      theme: 'mineral',
      title: {
        en: 'Hand-pressed sculptural pleating',
        zh: '手工立体压褶工艺'
      },
      summary: {
        en: 'Garment pleating formed by hand into crisp intersecting diamond ridges (SAC-03). Each raised fold casts genuine shadow and lends tactile grip inside a restrained dark rim.',
        zh: '银灰菱褶（SAC-03）借由手工压褶技法将织物塑出立体菱格骨架。每道褶痕自带真实投影与立面折光，在极简深色外框内兼具掌间握持感。'
      },
      skus: ['sac-03'],
      primaryImg: 'assets/sac-03-studio-1280.jpg',
      primaryAlt: {
        en: 'Studio view of Silver Lattice three-dimensional hand-pressed pleats',
        zh: '银灰菱褶手工立体压褶手机壳整壳视图'
      },
      secondaryImg: 'assets/sac-03-studio-1280.jpg',
      secondaryAlt: {
        en: 'Macro crop showing depth along each diamond pleat on Silver Lattice',
        zh: '银灰菱褶三维立体褶痕微距特写'
      },
      macroSecondary: true
    }
  ];

  var makingSteps = [
    {
      step: 1,
      title: { en: 'Motif & weave development', zh: '纹样比例重构' },
      detail: {
        en: 'Our apparel textile team designs each motif scale specifically for handheld proportions rather than shrinking coat yardage blindly.',
        zh: '由专业成衣面料团队针对掌心尺寸重新推敲纹样尺度与排布，而非简单裁用成衣大布。'
      }
    },
    {
      step: 2,
      title: { en: 'Textile preparation', zh: '定制成衣面料' },
      detail: {
        en: 'Custom-dyed Xiangyunsha silk, micro-sequin yardage, double-weft Shu brocade, or hand-pleated fabric is inspected for tension and weave consistency.',
        zh: '精选定制香云纱、微珠片绣布、双纬蜀锦或立体压褶布料，逐匹检验张力与织面匀度。'
      }
    },
    {
      step: 3,
      title: { en: 'Shell lamination', zh: '曲面贴合壳体' },
      detail: {
        en: 'Each fabric cut is bonded cleanly onto a structured inner frame so the woven or pleated surface follows every curve without air pockets.',
        zh: '将织物精准贴合至定型壳体，使丝织纹样或立体褶痕平顺伏贴于弧面与转角。'
      }
    },
    {
      step: 4,
      title: { en: 'Hand edge trimming & lining', zh: '手工修边与内衬装配' },
      detail: {
        en: 'Edges are trimmed by hand and paired with a tailored interior lining so the finish remains disciplined inside and out.',
        zh: '人工细修织物包边并装配贴合内衬，确保壳体由外至内收口利落、不毛边。'
      }
    },
    {
      step: 5,
      title: { en: 'Button, bezel & cutout check', zh: '按键与开孔质检' },
      detail: {
        en: 'Every piece undergoes manual inspection around the camera bezel, side buttons, and lower speaker openings before archive approval.',
        zh: '出库前逐件核验镜头框、侧键手感及底部声学开孔边缘，确认贴合度后方成样品。'
      }
    }
  ];

  var heroLooks = [
    {
      sku: 'sac-05',
      code: 'SAC-05',
      label: { en: '01 · Shu Brocade / Wool', zh: '01 · 朱砂蜀锦 × 羊毛大衣' },
      title: { en: 'Cinnabar Motif', zh: '朱砂织锦' },
      material: { en: 'Double-weft Shu brocade', zh: '蜀锦 · 经纬双线织' },
      outfit: { en: 'Charcoal wool tailoring', zh: '炭黑精纺羊毛西装' },
      image: 'assets/sac-wardrobe-cinnabar.jpg',
      alt: {
        en: 'Styling illustration of Cinnabar Motif Shu brocade case with charcoal tailoring',
        zh: '炭黑羊毛西装手持朱砂织锦手机壳穿搭示意'
      }
    },
    {
      sku: 'sac-02',
      code: 'SAC-02',
      label: { en: '02 · Xiangyunsha / Camel', zh: '02 · 赭棕香云纱 × 驼色大衣' },
      title: { en: 'Umber Texture', zh: '赭棕肌理' },
      material: { en: 'Xiangyunsha silk', zh: '香云纱（莨绸）' },
      outfit: { en: 'Camel wool coat & knitwear', zh: '驼色羊毛大衣与针织' },
      image: 'assets/sac-wardrobe-umber-hand-fix.jpg',
      alt: {
        en: 'Styling illustration of Umber Texture Xiangyunsha silk case with a camel coat',
        zh: '驼色羊毛大衣手持赭棕肌理手机壳穿搭示意'
      }
    },
    {
      sku: 'sac-04',
      code: 'SAC-04',
      label: { en: '03 · Sequin Silk / Denim', zh: '03 · 靛蓝珠绣 × 原色丹宁' },
      title: { en: 'Indigo Botanical', zh: '靛蓝珠绣' },
      material: { en: 'Xiangyunsha silk & micro-sequin', zh: '香云纱 · 微珠片绣' },
      outfit: { en: 'Raw indigo denim', zh: '原色靛蓝丹宁夹克' },
      image: 'assets/sac-wardrobe-indigo-revised.jpg',
      alt: {
        en: 'Styling illustration of Indigo Botanical silk and micro-sequin case with indigo denim',
        zh: '深靛蓝丹宁夹克手持靛蓝珠绣手机壳穿搭示意'
      }
    }
  ];

  var ui = {
    nav: {
      home: { en: 'Home', zh: '首页' },
      homeMeta: { en: 'Editorial cover', zh: '画册封面' },
      collection: { en: 'Collection', zh: '全系列' },
      collectionMeta: { en: 'Textile archive', zh: '织物样板馆' },
      craft: { en: 'Craft', zh: '面料与工艺' },
      craftMeta: { en: 'Silk, brocade & pleats', zh: '香云纱 · 蜀锦 · 压褶' },
      about: { en: 'Atelier', zh: '关于与适配' },
      aboutMeta: { en: 'Origin & device fit', zh: '团队背景与机型咨询' },
      inquire: { en: 'Inquire', zh: '适配询问' },
      inquireMeta: { en: 'iPhone 16 / 17 / 18', zh: 'iPhone 16 / 17 / 18 系列' },
      close: { en: 'Close', zh: '关闭' },
      quickIndex: { en: 'Featured samples', zh: '精选款式直达' },
      viewAllChip: { en: 'All', zh: '全部' },
      drawerNote: {
        en: 'Showcase archive — iPhone 16, 17 & 18 fit inquiries open. No online checkout.',
        zh: '当前为展示站样板 — 开放 iPhone 16 / 17 / 18 机型适配询问，暂不开放线上结算。'
      }
    },
    footer: {
      copy: {
        en: 'Garment-grade Xiangyunsha silk, double-weft Shu brocade, and sculptural hand pleating tailored onto protective phone shells. Showcase edition — no online checkout.',
        zh: '将香云纱、双纬蜀锦与手工立体压褶等高定成衣面料，延展至随身手机配饰。当前为展示站样板，不开放线上交易。'
      },
      colArchive: { en: 'Archive', zh: '款式档案' },
      allSamples: { en: 'Full catalog', zh: '浏览全部款式' },
      colAtelier: { en: 'Atelier', zh: '工艺与联系' },
      linkCraft: { en: 'Textile & five-step craft', zh: '面料体系与五步工艺' },
      linkAbout: { en: 'About the textile team', zh: '关于面料团队' },
      linkFit: { en: 'Device fit inquiry', zh: '机型适配询问' },
      linkTrade: { en: 'Studio & wholesale inquiries', zh: '买手店与批量合作' },
      bottomLeft: {
        en: 'Silk Atelier — Showcase archive for iPhone 16, 17 & 18 fit review.',
        zh: 'Silk Atelier — 展示站样板，支持 iPhone 16 / 17 / 18 机型适配确认。'
      },
      bottomRight: {
        en: 'Private studio fit inquiries — prepare summary on Atelier page',
        zh: '展示站样板 · 可于「关于与适配」页生成适配询问单'
      }
    }
  };

  function getProduct(slug) {
    for (var i = 0; i < products.length; i++) {
      if (products[i].slug === slug) return products[i];
    }
    return products[0];
  }

  function getFeaturedProducts(limit) {
    var cap = limit || 5;
    var featured = products.filter(function (p) { return p.featuredHome; });
    if (featured.length === 0) featured = products.slice(0, cap);
    return featured.slice(0, cap);
  }

  function getCraftFacets(list) {
    var map = {};
    var order = [];
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (!map[p.craftGroup]) {
        map[p.craftGroup] = {
          key: p.craftGroup,
          label: p.craftGroupLabel || p.craftLabel,
          count: 0
        };
        order.push(p.craftGroup);
      }
      map[p.craftGroup].count += 1;
    }
    return order.map(function (k) { return map[k]; });
  }

  function getColorFacets(list) {
    var map = {};
    var order = [];
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (!p.colorFamily) continue;
      if (!map[p.colorFamily]) {
        map[p.colorFamily] = {
          key: p.colorFamily,
          hex: p.colorHex || '#444444',
          label: p.colorLabel || { en: p.colorFamily, zh: p.colorFamily },
          count: 0
        };
        order.push(p.colorFamily);
      }
      map[p.colorFamily].count += 1;
    }
    return order.map(function (k) { return map[k]; });
  }

  function getRelatedProducts(slug, limit) {
    var cap = limit || 4;
    var current = getProduct(slug);
    var others = products.filter(function (p) { return p.slug !== current.slug; });
    others.sort(function (a, b) {
      var scoreA = (a.craftGroup === current.craftGroup ? 2 : 0) + (a.colorFamily === current.colorFamily ? 1 : 0);
      var scoreB = (b.craftGroup === current.craftGroup ? 2 : 0) + (b.colorFamily === current.colorFamily ? 1 : 0);
      return scoreB - scoreA;
    });
    return others.slice(0, cap);
  }

  function getProductsByCraft(craftId) {
    var matched = products.filter(function (p) { return p.craftGroup === craftId; });
    if (matched.length > 0) return matched;
    for (var i = 0; i < crafts.length; i++) {
      if (crafts[i].id === craftId && Array.isArray(crafts[i].skus)) {
        return crafts[i].skus.map(getProduct);
      }
    }
    return [];
  }

  function getDemoProducts(count) {
    var total = Math.max(6, Math.min(30, count || 18));
    var templates = [
      { base: 'sac-01', nameEn: 'Nocturne Silk', nameZh: '夜影香云纱', group: 'xiangyunsha', groupEn: 'Xiangyunsha Silk', groupZh: '香云纱', craftEn: 'Xiangyunsha silk', craftZh: '香云纱（莨绸）', color: 'ink', hex: '#242220', cEn: 'Ink', cZh: '墨黑' },
      { base: 'sac-04', nameEn: 'Midnight Suzhou Stitch', nameZh: '暗夜苏绣珠丝', group: 'embroidery', groupEn: 'Silk Embroidery', groupZh: '真丝刺绣', craftEn: 'Hand silk embroidery', craftZh: '真丝手工刺绣', color: 'indigo', hex: '#23304A', cEn: 'Indigo', cZh: '靛蓝' },
      { base: 'sac-05', nameEn: 'Cloud Horse Brocade', nameZh: '天马云锦纹', group: 'song_brocade', groupEn: 'Song Brocade', groupZh: '宋锦', craftEn: 'Song brocade jacquard', craftZh: '宋锦提花织造', color: 'cinnabar', hex: '#7A2D28', cEn: 'Cinnabar', cZh: '朱砂红' },
      { base: 'sac-02', nameEn: 'Roasted Earth Silk', nameZh: '焦糖莨绸肌理', group: 'xiangyunsha', groupEn: 'Xiangyunsha Silk', groupZh: '香云纱', craftEn: 'Xiangyunsha silk', craftZh: '香云纱（莨绸）', color: 'umber', hex: '#4A3529', cEn: 'Umber', cZh: '赭棕' },
      { base: 'sac-03', nameEn: 'Architectural Fold II', nameZh: '建筑叠褶二号', group: 'pleated', groupEn: 'Sculptural Pleats', groupZh: '立体压褶', craftEn: 'Hand-pressed sculptural pleating', craftZh: '手工立体压褶工艺', color: 'silver', hex: '#A9ADB2', cEn: 'Silver', cZh: '银灰' }
    ];
    var list = products.slice();
    for (var i = products.length; i < total; i++) {
      var tpl = templates[(i - products.length) % templates.length];
      var baseObj = getProduct(tpl.base);
      var num = i + 1;
      var codeStr = 'SAC-' + (num < 10 ? '0' + num : num);
      list.push({
        slug: tpl.base, // links cleanly to an existing sample dossier in preview mode
        code: codeStr,
        name: { en: tpl.nameEn + ' · Study ' + num, zh: tpl.nameZh + ' · 样板' + num },
        craftGroup: tpl.group,
        craftGroupLabel: { en: tpl.groupEn, zh: tpl.groupZh },
        craftLabel: { en: tpl.craftEn + ' (Layout preview)', zh: tpl.craftZh + '（扩品预览）' },
        colorFamily: tpl.color,
        colorHex: tpl.hex,
        colorLabel: { en: tpl.cEn, zh: tpl.cZh },
        featuredHome: false,
        shortLine: baseObj.shortLine,
        description: baseObj.description,
        surfaceNote: baseObj.surfaceNote,
        careNote: baseObj.careNote,
        studioImg: baseObj.studioImg,
        wardrobeImg: null,
        wardrobeCaption: { en: '', zh: '' },
        altStudio: baseObj.altStudio,
        altWardrobe: { en: '', zh: '' }
      });
    }
    return list;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderHeader(activePage, variant) {
    var mode = variant === 'overlay' ? 'is-overlay' : 'is-solid';
    var navItems = [
      { id: 'collection', label: t(ui.nav.collection), href: 'collection.html' },
      { id: 'craft', label: t(ui.nav.craft), href: 'craft.html' },
      { id: 'about', label: t(ui.nav.about), href: 'about.html' }
    ];

    var leftLinks = navItems
      .map(function (item) {
        var cls = item.id === activePage ? 'nav-link is-active' : 'nav-link';
        return '<a class="' + cls + '" href="' + item.href + '">' + escapeHtml(item.label) + '</a>';
      })
      .join('');

    var drawerItems = [
      { id: 'index', label: t(ui.nav.home), meta: t(ui.nav.homeMeta), href: 'index.html' },
      { id: 'collection', label: t(ui.nav.collection), meta: t(ui.nav.collectionMeta) + ' (' + products.length + ')', href: 'collection.html' },
      { id: 'craft', label: t(ui.nav.craft), meta: t(ui.nav.craftMeta), href: 'craft.html' },
      { id: 'about', label: t(ui.nav.about), meta: t(ui.nav.aboutMeta), href: 'about.html' },
      { id: 'inquire', label: t(ui.nav.inquire), meta: t(ui.nav.inquireMeta), href: 'about.html#inquire' }
    ];

    var mobileLinks = drawerItems
      .map(function (item) {
        return (
          '<a class="mobile-link' +
          (activePage === item.id ? ' is-active' : '') +
          '" href="' +
          item.href +
          '">' +
          '<span class="mobile-link-title">' +
          escapeHtml(item.label) +
          '</span>' +
          '<span class="mobile-link-meta">' +
          escapeHtml(item.meta) +
          '</span>' +
          '</a>'
        );
      })
      .join('');

    var featuredChips = getFeaturedProducts(5)
      .map(function (p) {
        return '<a class="drawer-sku-chip" href="product.html?sku=' + p.slug + '">' + escapeHtml(p.code) + '</a>';
      })
      .join('');
    var quickSkuLinks = featuredChips + '<a class="drawer-sku-chip" href="collection.html">' + escapeHtml(t(ui.nav.viewAllChip)) + ' (' + products.length + ')</a>';

    var langSwitchHtml =
      '<div class="lang-switch" role="group" aria-label="Language">' +
      '  <button type="button" class="lang-opt' + (currentLang === 'en' ? ' is-active' : '') + '" data-set-lang="en">EN</button>' +
      '  <span class="lang-sep" aria-hidden="true">/</span>' +
      '  <button type="button" class="lang-opt' + (currentLang === 'zh' ? ' is-active' : '') + '" data-set-lang="zh">中文</button>' +
      '</div>';

    var html =
      '<header class="site-header ' +
      mode +
      '" id="site-header">' +
      '  <div class="header-inner">' +
      '    <nav class="header-nav" aria-label="Primary">' +
      leftLinks +
      '    </nav>' +
      '    <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Open menu">' +
      '      <span></span><span></span>' +
      '    </button>' +
      '    <a class="brand-wordmark" href="index.html">Silk Atelier</a>' +
      '    <div class="header-actions">' +
      langSwitchHtml +
      '      <a class="nav-link header-inquire-link' +
      (activePage === 'inquire' ? ' is-active' : '') +
      '" href="about.html#inquire">' +
      escapeHtml(t(ui.nav.inquire)) +
      '</a>' +
      '    </div>' +
      '  </div>' +
      '</header>' +
      '<div id="mobile-drawer" class="mobile-drawer" hidden>' +
      '  <div class="mobile-drawer-inner">' +
      '    <div class="mobile-drawer-top">' +
      '      <span class="brand-wordmark">Silk Atelier</span>' +
      '      <div style="display:flex; align-items:center; gap:16px;">' +
      langSwitchHtml +
      '        <button type="button" class="drawer-close" aria-label="Close menu">' +
      escapeHtml(t(ui.nav.close)) +
      '</button>' +
      '      </div>' +
      '    </div>' +
      '    <nav class="mobile-drawer-nav" aria-label="Mobile">' +
      mobileLinks +
      '    </nav>' +
      '    <div class="mobile-drawer-foot">' +
      '      <p class="mobile-drawer-kicker">' +
      escapeHtml(t(ui.nav.quickIndex)) +
      '</p>' +
      '      <div class="drawer-sku-row">' +
      quickSkuLinks +
      '      </div>' +
      '      <p class="mobile-drawer-note">' +
      escapeHtml(t(ui.nav.drawerNote)) +
      '</p>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    var host = global.document.getElementById('site-header-host');
    if (host) {
      var existingDrawer = global.document.getElementById('mobile-drawer');
      var wasDrawerOpen = !!(existingDrawer && !existingDrawer.hidden);

      host.innerHTML = html;
      global.document.body.style.overflow = '';

      var header = global.document.getElementById('site-header');
      if (variant === 'overlay' && header) {
        var onScroll = function () {
          header.classList.toggle('is-scrolled', global.scrollY > 40);
        };
        global.removeEventListener('scroll', global.__silkScrollHandler);
        global.__silkScrollHandler = onScroll;
        global.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
      }

      host.querySelectorAll('[data-set-lang]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          setLang(btn.getAttribute('data-set-lang'));
        });
      });

      var openBtn = host.querySelector('.menu-toggle');
      var drawer = global.document.getElementById('mobile-drawer');
      var closeBtn = host.querySelector('.drawer-close');

      function setOpen(state) {
        if (!drawer || !openBtn) return;
        drawer.hidden = !state;
        openBtn.setAttribute('aria-expanded', state ? 'true' : 'false');
        global.document.body.style.overflow = state ? 'hidden' : '';
      }

      if (openBtn) {
        openBtn.addEventListener('click', function () {
          setOpen(drawer.hidden);
        });
      }
      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          setOpen(false);
        });
      }
      if (drawer) {
        drawer.addEventListener('click', function (e) {
          if (e.target === drawer) setOpen(false);
        });
      }

      if (global.__silkEscHandler) {
        global.document.removeEventListener('keydown', global.__silkEscHandler);
      }
      global.__silkEscHandler = function (e) {
        if (e.key === 'Escape' && drawer && !drawer.hidden) {
          setOpen(false);
          if (openBtn) openBtn.focus();
        }
      };
      global.document.addEventListener('keydown', global.__silkEscHandler);

      if (wasDrawerOpen) {
        setOpen(true);
      }
    }
  }

  function renderFooter() {
    var facets = getCraftFacets(products).slice(0, 4);
    var facetLinks = facets
      .map(function (f) {
        return '<a href="collection.html?craft=' + encodeURIComponent(f.key) + '">' + escapeHtml(t(f.label)) + '</a>';
      })
      .join('');

    var html =
      '<footer class="site-footer">' +
      '  <div class="wrap footer-grid">' +
      '    <div class="footer-brand">' +
      '      <a class="brand-wordmark" href="index.html">Silk Atelier</a>' +
      '      <p class="footer-copy">' +
      escapeHtml(t(ui.footer.copy)) +
      '</p>' +
      '    </div>' +
      '    <div class="footer-col">' +
      '      <p class="footer-heading">' +
      escapeHtml(t(ui.footer.colArchive)) +
      '</p>' +
      '      <a href="collection.html">' +
      escapeHtml(t(ui.footer.allSamples) + ' (' + products.length + ')') +
      '</a>' +
      facetLinks +
      '    </div>' +
      '    <div class="footer-col">' +
      '      <p class="footer-heading">' +
      escapeHtml(t(ui.footer.colAtelier)) +
      '</p>' +
      '      <a href="craft.html">' +
      escapeHtml(t(ui.footer.linkCraft)) +
      '</a>' +
      '      <a href="about.html">' +
      escapeHtml(t(ui.footer.linkAbout)) +
      '</a>' +
      '      <a href="about.html#inquire">' +
      escapeHtml(t(ui.footer.linkFit)) +
      '</a>' +
      '      <a href="about.html#trade">' +
      escapeHtml(t(ui.footer.linkTrade)) +
      '</a>' +
      '    </div>' +
      '  </div>' +
      '  <div class="wrap footer-bottom">' +
      '    <span>' +
      escapeHtml(t(ui.footer.bottomLeft)) +
      '</span>' +
      '    <span>' +
      escapeHtml(t(ui.footer.bottomRight)) +
      '</span>' +
      '  </div>' +
      '</footer>';

    var host = global.document.getElementById('site-footer-host');
    if (host) host.innerHTML = html;
  }

  global.SILK_ATELIER = {
    brand: brand,
    products: products,
    crafts: crafts,
    makingSteps: makingSteps,
    heroLooks: heroLooks,
    getLang: getLang,
    setLang: setLang,
    onLangChange: onLangChange,
    t: t,
    getProduct: getProduct,
    getFeaturedProducts: getFeaturedProducts,
    getCraftFacets: getCraftFacets,
    getColorFacets: getColorFacets,
    getRelatedProducts: getRelatedProducts,
    getProductsByCraft: getProductsByCraft,
    getDemoProducts: getDemoProducts,
    escapeHtml: escapeHtml,
    renderHeader: renderHeader,
    renderFooter: renderFooter
  };
})(window);
