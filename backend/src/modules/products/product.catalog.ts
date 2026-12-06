import { ProductDetailItem, ProductSummaryItem } from '@saudi-ecommerce/shared';

export const CATALOG_PRODUCTS: ProductDetailItem[] = [
  {
    id: 'prod-1',
    slug: 'smart-watch-series-9',
    title: {
      en: 'Smart Watch Series 9',
      ar: 'ساعة ذكية الإصدار 9 المتطورة',
    },
    sku: 'TECH-WCH-009',
    description: {
      en: 'Advanced health metrics, ultra-bright OLED display, precision GPS tracking, and seamless cellular connectivity designed for active Saudi lifestyles.',
      ar: 'مؤشرات صحية متقدمة، شاشة أوليد فائقة السطوع، تتبع فائق الدقة عبر الأقمار الصناعية واتصال خلوي سلس مصمم لأسلوب الحياة العصري في المملكة.',
    },
    sellingPrice: 299.99,
    compareAtPrice: 349.99,
    discountPercentage: 14,
    images: [
      { url: '/cat_wearables.jpg', alt: 'Smart Watch Series 9 - Front View', isPrimary: true },
      { url: '/ref_prod_watch.png', alt: 'Smart Watch Series 9 - Wrist Fit' },
      { url: '/cat_smart.jpg', alt: 'Smart Watch Series 9 - Display & Sensors' },
      { url: '/cat_accessories.jpg', alt: 'Smart Watch Series 9 - Magnetic Charger' },
    ],
    category: {
      id: 'cat-wearables',
      name: { en: 'Wearables', ar: 'الأجهزة القابلة للارتداء' },
      slug: 'wearables',
    },
    rating: 4.8,
    reviewCount: 128,
    reviewsCountFormatted: '2.1k',
    inventory: {
      inStock: true,
      quantityEstimated: 35,
      badge: 'New Arrival',
    },
    serviceableCities: ['Riyadh', 'Dammam'],
    specifications: {
      'Display': '1.9" Always-On Retina OLED (2000 nits)',
      'Battery Life': 'Up to 36 hours in low power mode',
      'Water Resistance': '50 meters (WR50 certified)',
      'Connectivity': 'Bluetooth 5.3, Wi-Fi, NFC, GPS',
      'Compatibility': 'iOS 16+ & Android 10+',
    },
    features: {
      en: [
        'ECG & Blood Oxygen monitoring certified sensors',
        'Crash and fall detection with automatic emergency calling',
        'Custom workout tracking for running, cycling, swimming, and gym',
        'Fast magnetic charging to 80% in 45 minutes',
      ],
      ar: [
        'مستشعرات دقيقة لتخطيط القلب ومستوى الأكسجين بالدم',
        'ميزة اكتشاف الاصطدام والسقوط مع اتصال فوري بالطوارئ',
        'تتبع مخصص للتمارين الرياضية: الجري، السباحة، ركوب الدراجات والصالة الرياضية',
        'شحن مغناطيسي فائق السرعة يصل إلى 80% في 45 دقيقة',
      ],
    },
    variants: {
      options: [
        {
          name: 'Color',
          values: ['Midnight Black', 'Starlight Silver', 'Rose Gold'],
        },
        {
          name: 'Size',
          values: ['41mm', '45mm'],
        },
      ],
      items: [
        {
          id: 'v-101',
          attributes: { Color: 'Midnight Black', Size: '41mm' },
          price: 299.99,
          compareAtPrice: 349.99,
          inStock: true,
          quantity: 15,
        },
        {
          id: 'v-102',
          attributes: { Color: 'Midnight Black', Size: '45mm' },
          price: 329.99,
          compareAtPrice: 379.99,
          inStock: true,
          quantity: 12,
        },
        {
          id: 'v-103',
          attributes: { Color: 'Starlight Silver', Size: '41mm' },
          price: 299.99,
          compareAtPrice: 349.99,
          inStock: true,
          quantity: 8,
        },
        {
          id: 'v-104',
          attributes: { Color: 'Starlight Silver', Size: '45mm' },
          price: 329.99,
          compareAtPrice: 379.99,
          inStock: false,
          quantity: 0,
        },
        {
          id: 'v-105',
          attributes: { Color: 'Rose Gold', Size: '41mm' },
          price: 299.99,
          compareAtPrice: 349.99,
          inStock: true,
          quantity: 5,
        },
        {
          id: 'v-106',
          attributes: { Color: 'Rose Gold', Size: '45mm' },
          price: 329.99,
          compareAtPrice: 379.99,
          inStock: false,
          quantity: 0,
        },
      ],
    },
    shippingInfo: {
      freeShippingThreshold: 99,
      standardDeliveryDays: '1-2 business days in Riyadh & Dammam',
      supportedCities: ['Riyadh', 'Dammam'],
    },
    paymentInfo: {
      supportedMethods: ['MADA', 'VISA_MC', 'APPLE_PAY', 'COD'],
    },
    isActive: true,
  },
  {
    id: 'prod-2',
    slug: 'wireless-earbuds-pro',
    title: {
      en: 'Wireless Earbuds Pro',
      ar: 'سماعات لاسلكية برو الذكية',
    },
    sku: 'TECH-AUD-002',
    description: {
      en: 'Immersive sound with active noise cancellation, spatial audio, and transparency mode. Engineered for crystal-clear calls and deep rich bass.',
      ar: 'صوت غامر فائق النقاء مع عزل ضوضاء نشط وميزة الصوت المكاني والتمرير الشفاف. مصممة لمكالمات فائقة الوضوح وصوت عميق وغني.',
    },
    sellingPrice: 129.99,
    compareAtPrice: 159.99,
    discountPercentage: 19,
    images: [
      { url: '/prod_earbuds.jpg', alt: 'Wireless Earbuds Pro - Case & Buds', isPrimary: true },
      { url: '/ref_prod_earbuds.png', alt: 'Wireless Earbuds Pro - Side Angle' },
      { url: '/cat_audio.jpg', alt: 'Wireless Earbuds Pro - Lifestyle Audio' },
    ],
    category: {
      id: 'cat-audio',
      name: { en: 'Audio', ar: 'الصوتيات' },
      slug: 'audio',
    },
    rating: 4.7,
    reviewCount: 94,
    reviewsCountFormatted: '1.6k',
    inventory: {
      inStock: true,
      quantityEstimated: 40,
    },
    serviceableCities: ['Riyadh', 'Dammam'],
    specifications: {
      'ANC': 'Hybrid Active Noise Cancellation up to 35dB',
      'Battery Playtime': '8 hours (32 hours with wireless charging case)',
      'Water Resistance': 'IPX5 sweat and splash proof',
      'Codecs': 'AAC, SBC, aptX Low Latency',
    },
    features: {
      en: [
        'Dual beamforming microphones for crystal-clear calls',
        'Custom high-excursion audio drivers for punchy bass',
        'Qi-compatible wireless charging and USB-C fast charging',
        'Ultra-lightweight ergonomic fit with 3 silicone tip sizes',
      ],
      ar: [
        'ميكروفونات مزدوجة بتقنية توجيه الصوت لمكالمات بالغة النقاء',
        'مضخمات صوت عالية الأداء مخصصة لتجربة صوتية متوازنة',
        'شحن لاسلكي متوافق مع Qi وشحن سريع عبر USB-C',
        'تصميم مريح وخفيف للغاية مع 3 مقاسات من قطع السيليكون',
      ],
    },
    variants: {
      options: [
        {
          name: 'Color',
          values: ['Glossy White', 'Matte Black'],
        },
      ],
      items: [
        {
          id: 'v-201',
          attributes: { Color: 'Glossy White' },
          price: 129.99,
          compareAtPrice: 159.99,
          inStock: true,
          quantity: 25,
        },
        {
          id: 'v-202',
          attributes: { Color: 'Matte Black' },
          price: 129.99,
          compareAtPrice: 159.99,
          inStock: true,
          quantity: 15,
        },
      ],
    },
    shippingInfo: {
      freeShippingThreshold: 99,
      standardDeliveryDays: '1-2 business days in Riyadh & Dammam',
      supportedCities: ['Riyadh', 'Dammam'],
    },
    paymentInfo: {
      supportedMethods: ['MADA', 'VISA_MC', 'APPLE_PAY', 'COD'],
    },
    isActive: true,
  },
  {
    id: 'prod-3',
    slug: 'portable-bluetooth-speaker',
    title: {
      en: 'Portable Bluetooth Speaker',
      ar: 'مكبر صوت بلوتوث محمول',
    },
    sku: 'TECH-SPK-003',
    description: {
      en: 'Rugged IP67 waterproof outdoor speaker delivering 360-degree room-filling acoustic performance with up to 18 hours of continuous battery life.',
      ar: 'مكبر صوت خارجي متين ومقاوم للماء بتصنيف IP67 يوفر صوتاً محيطياً بزاوية 360 درجة مع بطارية تدوم حتى 18 ساعة من التشغيل المستمر.',
    },
    sellingPrice: 59.99,
    compareAtPrice: 79.99,
    discountPercentage: 25,
    images: [
      { url: '/prod_speaker.jpg', alt: 'Portable Bluetooth Speaker', isPrimary: true },
      { url: '/ref_prod_speaker.png', alt: 'Speaker Controls & Grille' },
      { url: '/cat_audio.jpg', alt: 'Speaker Audio Setup' },
    ],
    category: {
      id: 'cat-audio',
      name: { en: 'Audio', ar: 'الصوتيات' },
      slug: 'audio',
    },
    rating: 4.6,
    reviewCount: 68,
    reviewsCountFormatted: '1.2k',
    inventory: {
      inStock: true,
      quantityEstimated: 20,
    },
    serviceableCities: ['Riyadh', 'Dammam'],
    specifications: {
      'Output Power': '24W Stereo (Dual Passive Radiators)',
      'Battery': '5200mAh Li-ion (up to 18 hours)',
      'Protection': 'IP67 Waterproof & Dustproof',
      'Range': 'Bluetooth 5.3 up to 20 meters',
    },
    features: {
      en: [
        'True Wireless Stereo pairing: Link two speakers for dual stereo',
        'Built-in lanyard loop for outdoor travel and backpacks',
        'Fast USB-C power delivery charging',
      ],
      ar: [
        'إمكانية اقتران مكبرين معاً للحصول على صوت استيريو مضاعف',
        'حزام تعليق مدمج للرحلات الخارجية وحقائب الظهر',
        'منفذ USB-C للشحن فائق السرعة',
      ],
    },
    variants: {
      options: [
        {
          name: 'Color',
          values: ['Carbon Black', 'Army Green', 'Ocean Blue'],
        },
      ],
      items: [
        {
          id: 'v-301',
          attributes: { Color: 'Carbon Black' },
          price: 59.99,
          compareAtPrice: 79.99,
          inStock: true,
          quantity: 12,
        },
        {
          id: 'v-302',
          attributes: { Color: 'Army Green' },
          price: 59.99,
          compareAtPrice: 79.99,
          inStock: true,
          quantity: 5,
        },
        {
          id: 'v-303',
          attributes: { Color: 'Ocean Blue' },
          price: 59.99,
          compareAtPrice: 79.99,
          inStock: false,
          quantity: 0,
        },
      ],
    },
    shippingInfo: {
      freeShippingThreshold: 99,
      standardDeliveryDays: '1-2 business days in Riyadh & Dammam',
      supportedCities: ['Riyadh', 'Dammam'],
    },
    paymentInfo: {
      supportedMethods: ['MADA', 'VISA_MC', 'APPLE_PAY', 'COD'],
    },
    isActive: true,
  },
  {
    id: 'prod-4',
    slug: '3-in-1-wireless-charger',
    title: {
      en: '3-in-1 Wireless Fast Charger',
      ar: 'شاحن لاسلكي سريع 3 في 1',
    },
    sku: 'TECH-CHG-004',
    description: {
      en: 'Streamline your nightstand and desk with simultaneous 15W high-speed charging for smartphone, smartwatch, and wireless earbuds.',
      ar: 'رتب مكتبك ومساحتك الخاصة مع شحن سريع بقدرة 15 واط للهاتف الذكي والساعة الذكية وسماعات الأذن في آن واحد وبشكل أنيق.',
    },
    sellingPrice: 49.99,
    compareAtPrice: 65.00,
    discountPercentage: 23,
    images: [
      { url: '/prod_charger.jpg', alt: '3-in-1 Wireless Charger Stand', isPrimary: true },
      { url: '/ref_prod_charger.png', alt: 'Wireless Charger Multiple Device Dock' },
      { url: '/cat_accessories.jpg', alt: 'Desk Cable Organization' },
    ],
    category: {
      id: 'cat-accessories',
      name: { en: 'Accessories', ar: 'الملحقات والإكسسوارات' },
      slug: 'accessories',
    },
    rating: 4.5,
    reviewCount: 42,
    reviewsCountFormatted: '980',
    inventory: {
      inStock: true,
      quantityEstimated: 50,
    },
    serviceableCities: ['Riyadh', 'Dammam'],
    specifications: {
      'Total Output': 'Up to 25W Max (15W Phone + 5W Watch + 5W Buds)',
      'Safety': 'Foreign Object Detection, Overvoltage & Overheat Protection',
      'Input Port': 'USB Type-C (QC 3.0 / PD Adapter recommended)',
    },
    features: {
      en: [
        'Foldable space-saving design for home, office, and travel',
        'Smart LED indicator with sleep-friendly low illumination',
        'Case-friendly: charges through phone cases up to 5mm thick',
      ],
      ar: [
        'تصميم مدمج قابل للطي مناسب للمنزل والمكتب وأثناء السفر',
        'مؤشر LED ذكي خافت مناسب لغرف النوم',
        'يشحن عبر أغطية الحماية للهواتف حتى سمك 5 مم دون عناء',
      ],
    },
    shippingInfo: {
      freeShippingThreshold: 99,
      standardDeliveryDays: '1-2 business days in Riyadh & Dammam',
      supportedCities: ['Riyadh', 'Dammam'],
    },
    paymentInfo: {
      supportedMethods: ['MADA', 'VISA_MC', 'APPLE_PAY', 'COD'],
    },
    isActive: true,
  },
  {
    id: 'prod-5',
    slug: '4k-camera-drone-pro',
    title: {
      en: '4K Camera Drone Pro',
      ar: 'طائرة تصوير درون 4K برو الاحترافية',
    },
    sku: 'TECH-DRN-005',
    description: {
      en: 'Ultra-portable aerial photography drone featuring a 3-axis mechanical gimbal, 4K UHD 60fps video capture, GPS return-to-home, and intelligent obstacle sensing.',
      ar: 'طائرة درون مدمجة للتصوير الجوي الاحترافي بدقة 4K UHD بمعدل 60 إطاراً في الثانية، مع محور تثبيت ميكانيكي ثلاثي ونظام عودة تلقائي بالأقمار الصناعية.',
    },
    sellingPrice: 499.99,
    compareAtPrice: 620.00,
    discountPercentage: 19,
    images: [
      { url: '/prod_drone.jpg', alt: '4K Camera Drone Pro in Flight', isPrimary: true },
      { url: '/ref_prod_drone.png', alt: 'Drone Folded & Controller' },
      { url: '/cat_smart.jpg', alt: 'Drone Camera Sensor & Optics' },
    ],
    category: {
      id: 'cat-gadgets',
      name: { en: 'Gadgets', ar: 'الأجهزة الذكية' },
      slug: 'gadgets',
    },
    rating: 4.9,
    reviewCount: 156,
    reviewsCountFormatted: '1.8k',
    inventory: {
      inStock: true,
      quantityEstimated: 14,
      badge: 'Sale',
    },
    serviceableCities: ['Riyadh', 'Dammam'],
    specifications: {
      'Camera': '1/2-inch CMOS, 4K/60fps, 48MP Stills',
      'Transmission': '10km HD Video Transmission',
      'Flight Time': 'Up to 34 minutes per battery',
      'Weight': 'Under 249g (No civil license required for casual flying)',
    },
    features: {
      en: [
        'Tri-directional obstacle sensing for safe indoor/outdoor flight',
        'QuickShots: Dronie, Helix, Rocket, Circle, and Boomerang modes',
        'Level 5 wind resistance for stable shots even in Saudi coastal winds',
      ],
      ar: [
        'مستشعرات استشعار العوائق في 3 اتجاهات لطيران آمن وموثوق',
        'أوضاع تصوير سينمائي ذكية بضغطة زر واحدة',
        'مقاومة رياح من المستوى 5 لتصوير فائق الثبات',
      ],
    },
    variants: {
      options: [
        {
          name: 'Package',
          values: ['Standard Kit (1 Battery)', 'Fly More Combo (3 Batteries + Bag)'],
        },
      ],
      items: [
        {
          id: 'v-501',
          attributes: { Package: 'Standard Kit (1 Battery)' },
          price: 499.99,
          compareAtPrice: 620.00,
          inStock: true,
          quantity: 8,
        },
        {
          id: 'v-502',
          attributes: { Package: 'Fly More Combo (3 Batteries + Bag)' },
          price: 649.99,
          compareAtPrice: 799.00,
          inStock: true,
          quantity: 6,
        },
      ],
    },
    shippingInfo: {
      freeShippingThreshold: 99,
      standardDeliveryDays: '1-2 business days in Riyadh & Dammam',
      supportedCities: ['Riyadh', 'Dammam'],
    },
    paymentInfo: {
      supportedMethods: ['MADA', 'VISA_MC', 'APPLE_PAY', 'COD'],
    },
    isActive: true,
  },
  {
    id: 'prod-6',
    slug: 'smartphone-gimbal-stabilizer',
    title: {
      en: 'Smartphone Gimbal Stabilizer',
      ar: 'مانع اهتزاز الهواتف الذكية الاحترافي',
    },
    sku: 'TECH-GMB-006',
    description: {
      en: 'Transform your smartphone into a cinematic camera rig. Features AI facial tracking, integrated telescopic extension rod, and one-tap vertical/horizontal rotation.',
      ar: 'حوّل هاتفك الذكي إلى كاميرا سينمائية احترافية. يدعم تتبع الوجه بالذكاء الاصطناعي مع عصا تمديد مدمجة وتبديل فوري بين الوضع الأفقي والعمودي.',
    },
    sellingPrice: 89.99,
    compareAtPrice: 119.99,
    discountPercentage: 25,
    images: [
      { url: '/prod_gimbal.jpg', alt: 'Smartphone Gimbal Stabilizer', isPrimary: true },
      { url: '/ref_prod_gimbal.png', alt: 'Gimbal Grip & Controls' },
      { url: '/cat_accessories.jpg', alt: 'Gimbal Travel Case' },
    ],
    category: {
      id: 'cat-accessories',
      name: { en: 'Accessories', ar: 'الملحقات والإكسسوارات' },
      slug: 'accessories',
    },
    rating: 4.6,
    reviewCount: 52,
    reviewsCountFormatted: '760',
    inventory: {
      inStock: true,
      quantityEstimated: 18,
    },
    serviceableCities: ['Riyadh', 'Dammam'],
    specifications: {
      'Stabilization': '3-Axis Active Brushless Motors',
      'Battery Runtime': 'Up to 10 hours',
      'Extension Rod': 'Built-in 215mm telescopic extension',
      'Payload Capacity': 'Up to 290g (supports iPhone Pro Max & Galaxy Ultra)',
    },
    features: {
      en: [
        'ActiveTrack 5.0 keeps your subject centered even at full speed',
        'Foldable magnetic phone clamp for instant mounting without balancing',
        'ShotGuides automatically recognizes environment and recommends camera templates',
      ],
      ar: [
        'تقنية تتبع ذكية تحافظ على الهدف في منتصف الإطار بدقة متناهية',
        'مشبك مغناطيسي قابل للطي للتثبيت الفوري دون الحاجة لوزن الجهاز',
        'قوالب تصوير احترافية جاهزة بضغطة زر لمحتوى تيك توك وإنستغرام',
      ],
    },
    shippingInfo: {
      freeShippingThreshold: 99,
      standardDeliveryDays: '1-2 business days in Riyadh & Dammam',
      supportedCities: ['Riyadh', 'Dammam'],
    },
    paymentInfo: {
      supportedMethods: ['MADA', 'VISA_MC', 'APPLE_PAY', 'COD'],
    },
    isActive: true,
  },
];

export function getProductByIdOrSlug(idOrSlug: string): ProductDetailItem | null {
  const normalized = idOrSlug.trim().toLowerCase();
  const product = CATALOG_PRODUCTS.find(
    (p) => p.id.toLowerCase() === normalized || p.slug.toLowerCase() === normalized
  );
  return product || null;
}

export function getRelatedProducts(currentId: string, limit = 4): ProductSummaryItem[] {
  const current = CATALOG_PRODUCTS.find((p) => p.id === currentId || p.slug === currentId);
  const currentCategory = current?.category.id;

  // 1. Same category first
  const sameCategory = CATALOG_PRODUCTS.filter(
    (p) => p.id !== current?.id && p.category.id === currentCategory
  );

  // 2. Other categories
  const others = CATALOG_PRODUCTS.filter(
    (p) => p.id !== current?.id && p.category.id !== currentCategory
  );

  const combined = [...sameCategory, ...others].slice(0, limit);

  return combined.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    price: p.sellingPrice,
    compareAtPrice: p.compareAtPrice,
    image: p.images[0]?.url || '/prod_charger.jpg',
    category: p.category.name.en,
    rating: p.rating,
    reviewsCount: p.reviewsCountFormatted,
    badge: p.inventory.badge,
  }));
}
