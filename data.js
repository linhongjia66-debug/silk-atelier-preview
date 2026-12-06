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
    name: 'Sericavow',
    email: 'hello@sericavow.com',
    deviceSeries: ['iPhone 16', 'iPhone 17', 'iPhone 18']
  };

  var commerce = {
    currency: 'USD',
    freeShippingThreshold: 100,
    standardShippingUsd: 8,
    paymentMethods: ['Apple Pay', 'Shop Pay', 'Visa', 'Mastercard', 'Amex', 'PayPal']
  };

  var BAG_STORAGE_KEY = 'sericavow_bag_v1';
  var bagOpen = false;
  var checkoutOpen = false;
  var selectedPayRail = 'shopify_payments';

  var fallbackProducts = [
    {
      slug: 'sac-01',
      code: 'SAC-01',
      name: { en: 'Ink Floral', zh: '墨韵暗花' },
      priceUsd: 58,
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
        en: 'Worldwide shipping · Complimentary over $100 · Shopify Payments & PayPal preview.',
        zh: '支持全球直邮 · 满 $100 免邮 · 预览版含购物袋与 Shopify / PayPal 收款演示。'
      },
      bag: { en: 'Bag', zh: '购物袋' }
    },
    commerce: {
      bagTitle: { en: 'Shopping Bag', zh: '购物袋' },
      bagEmpty: { en: 'Your shopping bag is currently empty.', zh: '您的购物袋目前为空。' },
      bagEmptyCta: { en: 'Explore collection', zh: '浏览全系列' },
      freeUnlocked: {
        en: 'Complimentary worldwide shipping unlocked',
        zh: '已享全球免邮礼遇'
      },
      freeRemainingPrefix: { en: 'Add ', zh: '再加 ' },
      freeRemainingSuffix: {
        en: ' more for complimentary worldwide shipping',
        zh: ' 即可享全球免邮'
      },
      subtotal: { en: 'Subtotal', zh: '商品小计' },
      shipping: { en: 'Estimated shipping', zh: '预估全球运费' },
      shippingFree: { en: 'Complimentary', zh: '免邮' },
      total: { en: 'Estimated total', zh: '预估合计' },
      checkoutBtn: { en: 'Proceed to Checkout', zh: '前往结账' },
      remove: { en: 'Remove', zh: '移除' },
      bagFootNote: {
        en: 'Illustrative USD pricing · US DDP & international taxes calculated at Shopify checkout.',
        zh: '参考美元定价 · 运费与美国 DDP/国际税费于 Shopify 结账页按收货地核算。'
      },
      checkoutTitle: { en: 'Checkout & Payment Preview', zh: '结账与支付渠道预览' },
      checkoutNotice: {
        en: 'Preview mode — no charge will be made. Once migrated to Shopify with our confirmed corporate account, this flow connects directly to encrypted Shopify Payments & PayPal checkout.',
        zh: '当前为结账演示模式，不会发生任何真实扣款。迁入 Shopify 正式站并完成主体收款审核后，此处将直接跳转加密结账并启用真实收款。'
      },
      orderSummary: { en: 'Order summary', zh: '订单明细' },
      paymentMethodsTitle: { en: 'Planned international payment methods', zh: '拟接入的国际主流支付方式' },
      railShopifyTitle: { en: 'Cards & Express Wallets (Shopify Payments)', zh: '国际信用卡与快捷钱包（Shopify Payments）' },
      railShopifyDesc: {
        en: 'Visa, Mastercard, American Express, Apple Pay & Shop Pay — low processing fee via HK corporate entity.',
        zh: '直连 Visa、Mastercard、Amex、Apple Pay 与 Shop Pay（香港主体官方通道，支持一键快捷付款）。'
      },
      railPaypalTitle: { en: 'PayPal Express Checkout', zh: 'PayPal 国际钱包' },
      railPaypalDesc: {
        en: 'Widely trusted by US & EU buyers with buyer protection and multi-currency settlement.',
        zh: '欧美买家高信任度钱包通道，与信用卡收单互补提升结账转化率。'
      },
      shippingPreviewTitle: { en: 'Shipping & duties', zh: '国际物流与税费说明' },
      shippingPreviewDesc: {
        en: 'Standard tracked delivery $8 USD (complimentary over $100 USD). US DDP duties-included option & EU HS-code compliant shipping configured in Shopify.',
        zh: '全球可追踪直邮 $8 USD（满 $100 USD 免邮）；正式站于 Shopify 后台配置美国 DDP 包税方案及欧盟 HS 编码合规清关。'
      },
      copyOrderBtn: { en: 'Copy order summary', zh: '复制订单摘要' },
      copiedOrderOk: { en: 'Order summary copied', zh: '已复制订单摘要' },
      continueBtn: { en: 'Continue browsing', zh: '继续浏览' }
    },
    footer: {
      copy: {
        en: 'Garment-grade Xiangyunsha silk, double-weft Shu brocade, and sculptural hand pleating tailored onto protective phone shells. Pre-launch storefront preview with USD reference pricing.',
        zh: '将香云纱、双纬蜀锦与手工立体压褶等高定成衣面料，延展至随身手机配饰。海外独立站预演版，正式上线由 Shopify 提供全球结算与履约支持。'
      },
      colArchive: { en: 'Archive', zh: '款式档案' },
      allSamples: { en: 'Full catalog', zh: '浏览全部款式' },
      colAtelier: { en: 'Atelier', zh: '工艺与联系' },
      linkCraft: { en: 'Textile & five-step craft', zh: '面料体系与五步工艺' },
      linkAbout: { en: 'About the textile team', zh: '关于面料团队' },
      linkFit: { en: 'Device fit inquiry', zh: '机型适配询问' },
      linkTrade: { en: 'Studio & wholesale inquiries', zh: '买手店与批量合作' },
      bottomLeft: {
        en: 'Sericavow — Pre-launch storefront preview · Worldwide shipping & Shopify checkout ready.',
        zh: 'Sericavow — 海外独立站预演版 · 支持全球直邮与国际主流支付方式预览。'
      },
      bottomRight: {
        en: 'Private studio fit inquiries — prepare summary on Atelier page',
        zh: '定制与买手合作可于「关于与适配」页生成询问单'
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
        priceUsd: baseObj.priceUsd || 68,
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

  function formatPrice(usd, shortMode) {
    var n = Number(usd || 0);
    var formatted = n % 1 === 0 ? String(n) : n.toFixed(2);
    return shortMode ? '$' + formatted : '$' + formatted + ' USD';
  }

  function renderPaymentBadges(theme) {
    var cls = theme === 'dark' ? 'payment-badges is-dark' : 'payment-badges';
    return (
      '<div class="' + cls + '" aria-label="Supported payment methods">' +
      commerce.paymentMethods
        .map(function (m) {
          return '<span class="pay-badge">' + escapeHtml(m) + '</span>';
        })
        .join('') +
      '</div>'
    );
  }

  function getBag() {
    try {
      var raw = global.localStorage.getItem(BAG_STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveBag(items) {
    try {
      global.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {}
  }

  function getBagCount() {
    var items = getBag();
    var count = 0;
    for (var i = 0; i < items.length; i++) {
      count += Math.max(1, Number(items[i].qty || 1));
    }
    return count;
  }

  function getBagTotals() {
    var items = getBag();
    var count = 0;
    var subtotal = 0;
    for (var i = 0; i < items.length; i++) {
      var p = getProduct(items[i].slug);
      var q = Math.max(1, Number(items[i].qty || 1));
      count += q;
      subtotal += Number(p.priceUsd || 68) * q;
    }
    var isFree = subtotal >= commerce.freeShippingThreshold || count === 0;
    var shipping = count === 0 || isFree ? 0 : commerce.standardShippingUsd;
    var remaining = Math.max(0, commerce.freeShippingThreshold - subtotal);
    return {
      count: count,
      subtotal: subtotal,
      shipping: shipping,
      total: subtotal + shipping,
      isFreeShipping: isFree,
      remainingForFree: remaining
    };
  }

  function syncBodyScrollLock() {
    var mobDrawer = global.document.getElementById('mobile-drawer');
    var mobOpen = !!(mobDrawer && !mobDrawer.hidden);
    global.document.body.style.overflow = (mobOpen || bagOpen || checkoutOpen) ? 'hidden' : '';
  }

  function updateHeaderBagCounters() {
    var count = getBagCount();
    global.document.querySelectorAll('[data-bag-count]').forEach(function (el) {
      el.textContent = String(count);
    });
  }

  function ensureCommerceHost() {
    var host = global.document.getElementById('commerce-overlay-host');
    if (!host) {
      host = global.document.createElement('div');
      host.id = 'commerce-overlay-host';
      global.document.body.appendChild(host);
    }
    return host;
  }

  function buildOrderSummaryText() {
    var items = getBag();
    var totals = getBagTotals();
    var isZh = currentLang === 'zh';
    var lines = [isZh ? 'Sericavow — 订单预览摘要' : 'Sericavow — Order Preview Summary'];
    items.forEach(function (it) {
      var p = getProduct(it.slug);
      var linePrice = Number(p.priceUsd || 68) * it.qty;
      lines.push(
        '- ' + p.code + ' ' + t(p.name) + ' (' + it.model + ') x ' + it.qty + ' — ' + formatPrice(linePrice)
      );
    });
    lines.push((isZh ? '预估运费：' : 'Estimated shipping: ') + (totals.shipping === 0 ? t(ui.commerce.shippingFree) : formatPrice(totals.shipping)));
    lines.push((isZh ? '预估合计：' : 'Estimated total: ') + formatPrice(totals.total));
    lines.push((isZh ? '拟选支付通道：' : 'Preferred payment rail: ') + (selectedPayRail === 'paypal' ? 'PayPal Express' : 'Shopify Payments (Cards / Apple Pay / Shop Pay)'));
    return lines.join('\n');
  }

  function renderCommerceOverlays() {
    var host = ensureCommerceHost();
    var items = getBag();
    var totals = getBagTotals();
    var pct = Math.min(100, Math.round((totals.subtotal / commerce.freeShippingThreshold) * 100));

    var progressText = totals.isFreeShipping && totals.count > 0
      ? t(ui.commerce.freeUnlocked)
      : t(ui.commerce.freeRemainingPrefix) + formatPrice(totals.remainingForFree, true) + t(ui.commerce.freeRemainingSuffix);

    var bagBodyHtml = '';
    if (items.length === 0) {
      bagBodyHtml =
        '<div class="bag-empty">' +
        '  <p class="lede" style="margin-inline:auto;">' + escapeHtml(t(ui.commerce.bagEmpty)) + '</p>' +
        '  <div style="margin-top:22px;"><a class="btn-outline-dark" href="collection.html">' + escapeHtml(t(ui.commerce.bagEmptyCta)) + '</a></div>' +
        '</div>';
    } else {
      bagBodyHtml =
        '<div class="bag-items">' +
        items.map(function (it, idx) {
          var p = getProduct(it.slug);
          var unit = Number(p.priceUsd || 68);
          return (
            '<div class="bag-item">' +
            '  <a class="bag-thumb" href="product.html?sku=' + p.slug + '">' +
            '    <img src="' + p.studioImg + '" alt="' + escapeHtml(t(p.altStudio)) + '" />' +
            '  </a>' +
            '  <div class="bag-item-info">' +
            '    <div class="bag-item-head">' +
            '      <a class="bag-item-name" href="product.html?sku=' + p.slug + '">' + escapeHtml(t(p.name)) + '</a>' +
            '      <span class="bag-item-price">' + escapeHtml(formatPrice(unit * it.qty, true)) + '</span>' +
            '    </div>' +
            '    <p class="bag-item-meta">' + escapeHtml(p.code + ' · ' + it.model) + '</p>' +
            '    <div class="bag-item-actions">' +
            '      <div class="qty-stepper">' +
            '        <button type="button" data-bag-dec="' + idx + '" aria-label="Decrease quantity">−</button>' +
            '        <span>' + it.qty + '</span>' +
            '        <button type="button" data-bag-inc="' + idx + '" aria-label="Increase quantity">+</button>' +
            '      </div>' +
            '      <button type="button" class="bag-remove-btn" data-bag-remove="' + idx + '">' + escapeHtml(t(ui.commerce.remove)) + '</button>' +
            '    </div>' +
            '  </div>' +
            '</div>'
          );
        }).join('') +
        '</div>';
    }

    var bagFooterHtml = items.length === 0 ? '' : (
      '<div class="bag-foot">' +
      '  <div class="bag-summary-row"><span>' + escapeHtml(t(ui.commerce.subtotal)) + '</span><span>' + escapeHtml(formatPrice(totals.subtotal)) + '</span></div>' +
      '  <div class="bag-summary-row"><span>' + escapeHtml(t(ui.commerce.shipping)) + '</span><span>' + escapeHtml(totals.shipping === 0 ? t(ui.commerce.shippingFree) : formatPrice(totals.shipping)) + '</span></div>' +
      '  <div class="bag-summary-row is-total"><span>' + escapeHtml(t(ui.commerce.total)) + '</span><span>' + escapeHtml(formatPrice(totals.total)) + '</span></div>' +
      '  <button type="button" id="bag-checkout-btn" class="btn-dark" style="width:100%; margin-top:16px;">' + escapeHtml(t(ui.commerce.checkoutBtn)) + '</button>' +
      '  <div style="margin-top:14px;">' + renderPaymentBadges('light') + '</div>' +
      '  <p class="bag-foot-note">' + escapeHtml(t(ui.commerce.bagFootNote)) + '</p>' +
      '</div>'
    );

    var checkoutItemsHtml = items.map(function (it) {
      var p = getProduct(it.slug);
      var lineTotal = Number(p.priceUsd || 68) * it.qty;
      return (
        '<div class="checkout-line">' +
        '  <span>' + escapeHtml(t(p.name) + ' · ' + it.model + ' × ' + it.qty) + '</span>' +
        '  <strong>' + escapeHtml(formatPrice(lineTotal)) + '</strong>' +
        '</div>'
      );
    }).join('');

    host.innerHTML =
      '<div id="bag-drawer" class="bag-backdrop"' + (bagOpen ? '' : ' hidden') + '>' +
      '  <aside class="bag-panel" role="dialog" aria-modal="true" aria-label="Shopping Bag">' +
      '    <div class="bag-head">' +
      '      <h2 class="bag-title">' + escapeHtml(t(ui.commerce.bagTitle)) + ' <span>(' + totals.count + ')</span></h2>' +
      '      <button type="button" class="bag-close-btn" data-close-bag>' + escapeHtml(t(ui.nav.close)) + '</button>' +
      '    </div>' +
      '    <div class="bag-shipping-bar">' +
      '      <p class="bag-shipping-text">' + escapeHtml(progressText) + '</p>' +
      '      <div class="bag-progress-track"><span style="width:' + pct + '%;"></span></div>' +
      '    </div>' +
      '    <div class="bag-scroll">' + bagBodyHtml + '</div>' +
      bagFooterHtml +
      '  </aside>' +
      '</div>' +
      '<div id="checkout-modal" class="checkout-backdrop"' + (checkoutOpen ? '' : ' hidden') + '>' +
      '  <div class="checkout-card" role="dialog" aria-modal="true" aria-label="Checkout Preview">' +
      '    <div class="checkout-head">' +
      '      <div>' +
      '        <p class="checkout-kicker">SERICAVOW · SHOPIFY CHECKOUT</p>' +
      '        <h2 class="sub-title">' + escapeHtml(t(ui.commerce.checkoutTitle)) + '</h2>' +
      '      </div>' +
      '      <button type="button" class="bag-close-btn" data-close-checkout>' + escapeHtml(t(ui.nav.close)) + '</button>' +
      '    </div>' +
      '    <div class="checkout-notice">' + escapeHtml(t(ui.commerce.checkoutNotice)) + '</div>' +
      '    <div class="checkout-section">' +
      '      <p class="checkout-label">' + escapeHtml(t(ui.commerce.orderSummary)) + '</p>' +
      checkoutItemsHtml +
      '      <div class="checkout-line is-muted"><span>' + escapeHtml(t(ui.commerce.shipping)) + '</span><span>' + escapeHtml(totals.shipping === 0 ? t(ui.commerce.shippingFree) : formatPrice(totals.shipping)) + '</span></div>' +
      '      <div class="checkout-line is-total"><span>' + escapeHtml(t(ui.commerce.total)) + '</span><strong>' + escapeHtml(formatPrice(totals.total)) + '</strong></div>' +
      '    </div>' +
      '    <div class="checkout-section">' +
      '      <p class="checkout-label">' + escapeHtml(t(ui.commerce.paymentMethodsTitle)) + '</p>' +
      '      <div class="pay-rail-grid">' +
      '        <button type="button" class="pay-rail-option' + (selectedPayRail === 'shopify_payments' ? ' is-selected' : '') + '" data-pay-rail="shopify_payments">' +
      '          <strong>' + escapeHtml(t(ui.commerce.railShopifyTitle)) + '</strong>' +
      '          <span>' + escapeHtml(t(ui.commerce.railShopifyDesc)) + '</span>' +
      '        </button>' +
      '        <button type="button" class="pay-rail-option' + (selectedPayRail === 'paypal' ? ' is-selected' : '') + '" data-pay-rail="paypal">' +
      '          <strong>' + escapeHtml(t(ui.commerce.railPaypalTitle)) + '</strong>' +
      '          <span>' + escapeHtml(t(ui.commerce.railPaypalDesc)) + '</span>' +
      '        </button>' +
      '      </div>' +
      '      <div style="margin-top:12px;">' + renderPaymentBadges('light') + '</div>' +
      '    </div>' +
      '    <div class="checkout-section">' +
      '      <p class="checkout-label">' + escapeHtml(t(ui.commerce.shippingPreviewTitle)) + '</p>' +
      '      <p class="checkout-ship-desc">' + escapeHtml(t(ui.commerce.shippingPreviewDesc)) + '</p>' +
      '    </div>' +
      '    <div class="checkout-actions">' +
      '      <button type="button" id="checkout-copy-btn" class="btn-dark">' + escapeHtml(t(ui.commerce.copyOrderBtn)) + '</button>' +
      '      <button type="button" class="btn-outline-dark" data-close-checkout>' + escapeHtml(t(ui.commerce.continueBtn)) + '</button>' +
      '      <span id="checkout-copy-status" class="meta-note" aria-live="polite"></span>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    var bagBackdrop = host.querySelector('#bag-drawer');
    if (bagBackdrop) {
      bagBackdrop.addEventListener('click', function (e) {
        if (e.target === bagBackdrop) closeBag();
      });
    }
    host.querySelectorAll('[data-close-bag]').forEach(function (btn) {
      btn.addEventListener('click', closeBag);
    });
    host.querySelectorAll('[data-bag-dec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateBagQty(Number(btn.getAttribute('data-bag-dec')), -1);
      });
    });
    host.querySelectorAll('[data-bag-inc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateBagQty(Number(btn.getAttribute('data-bag-inc')), 1);
      });
    });
    host.querySelectorAll('[data-bag-remove]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        removeFromBag(Number(btn.getAttribute('data-bag-remove')));
      });
    });
    var checkoutTrigger = host.querySelector('#bag-checkout-btn');
    if (checkoutTrigger) {
      checkoutTrigger.addEventListener('click', openCheckoutPreview);
    }

    var chkBackdrop = host.querySelector('#checkout-modal');
    if (chkBackdrop) {
      chkBackdrop.addEventListener('click', function (e) {
        if (e.target === chkBackdrop) closeCheckoutPreview();
      });
    }
    host.querySelectorAll('[data-close-checkout]').forEach(function (btn) {
      btn.addEventListener('click', closeCheckoutPreview);
    });
    host.querySelectorAll('[data-pay-rail]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedPayRail = btn.getAttribute('data-pay-rail');
        renderCommerceOverlays();
      });
    });
    var copyOrderBtn = host.querySelector('#checkout-copy-btn');
    var copyOrderStatus = host.querySelector('#checkout-copy-status');
    if (copyOrderBtn) {
      copyOrderBtn.addEventListener('click', function () {
        var text = buildOrderSummaryText();
        var done = function () {
          if (copyOrderStatus) copyOrderStatus.textContent = t(ui.commerce.copiedOrderOk);
        };
        if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
          global.navigator.clipboard.writeText(text).then(done, fallback);
        } else {
          fallback();
        }
        function fallback() {
          var ta = global.document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          global.document.body.appendChild(ta);
          ta.select();
          try { global.document.execCommand('copy'); done(); } catch (err) {}
          global.document.body.removeChild(ta);
        }
      });
    }

    updateHeaderBagCounters();
    syncBodyScrollLock();
  }

  function addToBag(slug, model, qty) {
    var items = getBag();
    var m = model || 'iPhone 17 Pro';
    var q = Math.max(1, Number(qty || 1));
    var found = false;
    for (var i = 0; i < items.length; i++) {
      if (items[i].slug === slug && items[i].model === m) {
        items[i].qty = Number(items[i].qty || 1) + q;
        found = true;
        break;
      }
    }
    if (!found) {
      items.push({ slug: slug, model: m, qty: q });
    }
    saveBag(items);
    bagOpen = true;
    checkoutOpen = false;
    renderCommerceOverlays();
  }

  function updateBagQty(index, delta) {
    var items = getBag();
    if (!items[index]) return;
    items[index].qty = Number(items[index].qty || 1) + delta;
    if (items[index].qty <= 0) {
      items.splice(index, 1);
    }
    saveBag(items);
    renderCommerceOverlays();
  }

  function removeFromBag(index) {
    var items = getBag();
    if (!items[index]) return;
    items.splice(index, 1);
    saveBag(items);
    renderCommerceOverlays();
  }

  function openBag() {
    bagOpen = true;
    checkoutOpen = false;
    renderCommerceOverlays();
  }

  function closeBag() {
    bagOpen = false;
    renderCommerceOverlays();
  }

  function openCheckoutPreview() {
    if (getBagCount() === 0) return;
    bagOpen = false;
    checkoutOpen = true;
    renderCommerceOverlays();
  }

  function closeCheckoutPreview() {
    checkoutOpen = false;
    renderCommerceOverlays();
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

    var bagCount = getBagCount();
    var bagBtnHtml =
      '<button type="button" class="header-bag-btn" data-open-bag aria-label="' + escapeHtml(t(ui.nav.bag)) + '">' +
      '  <svg class="bag-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
      '    <path d="M6 8h12l1 12H5L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" />' +
      '  </svg>' +
      '  <span class="bag-label">' + escapeHtml(t(ui.nav.bag)) + '</span>' +
      '  <span class="bag-count-pill">(<span data-bag-count>' + bagCount + '</span>)</span>' +
      '</button>';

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
      '    <a class="brand-wordmark" href="index.html">Sericavow</a>' +
      '    <div class="header-actions">' +
      langSwitchHtml +
      bagBtnHtml +
      '    </div>' +
      '  </div>' +
      '</header>' +
      '<div id="mobile-drawer" class="mobile-drawer" hidden>' +
      '  <div class="mobile-drawer-inner">' +
      '    <div class="mobile-drawer-top">' +
      '      <span class="brand-wordmark">Sericavow</span>' +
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

      host.querySelectorAll('[data-open-bag]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          openBag();
        });
      });

      var openBtn = host.querySelector('.menu-toggle');
      var drawer = global.document.getElementById('mobile-drawer');
      var closeBtn = host.querySelector('.drawer-close');

      function setOpen(state) {
        if (!drawer || !openBtn) return;
        drawer.hidden = !state;
        openBtn.setAttribute('aria-expanded', state ? 'true' : 'false');
        syncBodyScrollLock();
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
        if (e.key !== 'Escape') return;
        if (checkoutOpen) {
          closeCheckoutPreview();
        } else if (bagOpen) {
          closeBag();
        } else if (drawer && !drawer.hidden) {
          setOpen(false);
          if (openBtn) openBtn.focus();
        }
      };
      global.document.addEventListener('keydown', global.__silkEscHandler);

      if (wasDrawerOpen) {
        setOpen(true);
      }
      renderCommerceOverlays();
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
      '      <a class="brand-wordmark" href="index.html">Sericavow</a>' +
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
      renderPaymentBadges('dark') +
      '  </div>' +
      '</footer>';

    var host = global.document.getElementById('site-footer-host');
    if (host) host.innerHTML = html;
  }

  global.SILK_ATELIER = {
    brand: brand,
    commerce: commerce,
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
    formatPrice: formatPrice,
    renderPaymentBadges: renderPaymentBadges,
    getBag: getBag,
    getBagCount: getBagCount,
    getBagTotals: getBagTotals,
    addToBag: addToBag,
    openBag: openBag,
    closeBag: closeBag,
    openCheckoutPreview: openCheckoutPreview,
    closeCheckoutPreview: closeCheckoutPreview,
    escapeHtml: escapeHtml,
    renderHeader: renderHeader,
    renderFooter: renderFooter
  };
})(window);
