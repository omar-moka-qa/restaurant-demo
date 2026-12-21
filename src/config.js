// -----------------------------------------------------------------------------
// ملف الإعدادات — كل حاجة خاصة بالبراند هنا.
// نسخة العميل = تغيير القيم دي (أو من شاشة الإعدادات في الأدمن + "تنزيل الإعدادات").
// -----------------------------------------------------------------------------

export const defaultConfig = {
  version: 2,
  brand: {
    nameAr: 'مطعمك',
    nameEn: 'Your Brand',
    monogram: 'م',
    logoUrl: '',
    taglineAr: 'نموذج عرض تجريبي',
    taglineEn: 'Demo template',
    primary: '#7d1410',
    primaryLight: '#8b1a12',
    primaryDark: '#4a0a06',
    gold: '#f6bd4b',
    accent: '#f6bd4b',
    phone: '0100 123 4567',
    currencyAr: 'ج.م',
    currencyEn: 'EGP',
    demo: true
  },
  settings: {
    deliveryFee: 25,
    minOrder: 80,
    prepMinutes: 25,
    openHour: '10:00 ص',
    closeHour: '02:00 ص'
  },
  branches: [
    {
      id: 'br-main',
      nameAr: 'فرع المعادي',
      nameEn: 'Maadi branch',
      areaAr: 'المعادي',
      areaEn: 'Maadi',
      addressAr: 'شارع 9، المعادي، القاهرة',
      addressEn: 'Street 9, Maadi, Cairo',
      phone: '0100 000 1001',
      eta: 30,
      open: true,
      lat: 29.9602,
      lng: 31.2569,
      areas: ['المعادي', 'دار السلام', 'الزهراء', 'المقطم']
    },
    {
      id: 'br-second',
      nameAr: 'فرع مدينة نصر',
      nameEn: 'Nasr City branch',
      areaAr: 'مدينة نصر',
      areaEn: 'Nasr City',
      addressAr: 'عباس العقاد، مدينة نصر، القاهرة',
      addressEn: 'Abbas El Akkad, Nasr City, Cairo',
      phone: '0100 000 1002',
      eta: 40,
      open: true,
      lat: 30.0561,
      lng: 31.3300,
      areas: ['مدينة نصر', 'مصر الجديدة', 'هليوبوليس', 'العباسية']
    }
  ],
  categories: [
    { id: 'mezze', nameAr: 'مقبلات', nameEn: 'Starters', icon: 'salad' },
    { id: 'mains', nameAr: 'أطباق رئيسية', nameEn: 'Mains', icon: 'utensils' },
    { id: 'desserts', nameAr: 'حلويات', nameEn: 'Desserts', icon: 'cake' },
    { id: 'drinks', nameAr: 'مشروبات', nameEn: 'Drinks', icon: 'cup' }
  ],
  items: [
    { id: 'it1', cat: 'mezze', ar: 'طحينة وسلطة بلدي', en: 'Tahini & baladi salad', dar: 'طحينة بالليمون مع سلطة بلدي طازة', den: 'Lemon tahini with a fresh baladi salad', price: 30, weight: '250 جم', tag: 'light', hidden: false },
    { id: 'it2', cat: 'mezze', ar: 'بابا غنوج', en: 'Baba ghanoush', dar: 'باذنجان مشوي على الفحم مع طحينة', den: 'Charcoal-grilled aubergine with tahini', price: 35, weight: '250 جم', hidden: false },
    { id: 'it3', cat: 'mezze', ar: 'كبة مقلية (4 قطع)', en: 'Fried kibbeh (4 pcs)', dar: 'كبة برغل محشية لحمة مفرومة وصنوبر', den: 'Bulgur kibbeh stuffed with minced beef and pine nuts', price: 55, weight: '4 قطع', tag: 'popular', hidden: false },
    { id: 'it4', cat: 'mezze', ar: 'ورق عنب', en: 'Stuffed vine leaves', dar: 'ورق عنب محشي رز وخضار بزيت الزيتون', den: 'Vine leaves stuffed with rice and vegetables in olive oil', price: 60, weight: '6 قطع', hidden: false },
    { id: 'it5', cat: 'mains', ar: 'وجبة شاورما لحم', en: 'Beef shawarma meal', dar: 'شاورما لحم مع عيش بلدي، بطاطس، وطحينة', den: 'Beef shawarma with baladi bread, fries and tahini', price: 120, weight: '450 جم', tag: 'popular', hidden: false },
    { id: 'it6', cat: 'mains', ar: 'وجبة شيش طاووق', en: 'Shish tawook meal', dar: 'أسياخ دجاج متبلة على الفحم مع رز وأرز بالشعرية', den: 'Charcoal-grilled marinated chicken skewers with rice', price: 110, weight: '500 جم', hidden: false },
    { id: 'it7', cat: 'mains', ar: 'وجبة كفتة مشوية', en: 'Grilled kofta meal', dar: 'كفتة لحمة على الفحم مع سلطة وطحينة', den: 'Charcoal-grilled beef kofta with salad and tahini', price: 115, weight: '480 جم', tag: 'spicy', hidden: false },
    { id: 'it8', cat: 'mains', ar: 'ربع فرخة مشوية', en: 'Quarter grilled chicken', dar: 'فرخة مشوية على الفحم مع رز أو بطاطس', den: 'Charcoal-grilled chicken with rice or fries', price: 95, weight: '400 جم', hidden: false },
    { id: 'it9', cat: 'mains', ar: 'مكرونة بشاميل', en: 'Bechamel pasta', dar: 'مكرونة بالبشاميل واللحمة المفرومة في طاجن', den: 'Baked pasta with bechamel and minced beef', price: 85, weight: '450 جم', tag: 'popular', hidden: false },
    { id: 'it10', cat: 'mains', ar: 'برجر لحمة دوبل', en: 'Double beef burger', dar: 'قطعتين لحمة مع جبنة شيدر وصوص خاص', den: 'Two beef patties with cheddar and house sauce', price: 130, weight: '380 جم', tag: 'new', hidden: false },
    { id: 'it11', cat: 'desserts', ar: 'أم علي', en: 'Om Ali', dar: 'أم علي باللبن والمكسرات', den: 'Om Ali with milk and nuts', price: 45, weight: '300 جم', hidden: false },
    { id: 'it12', cat: 'desserts', ar: 'رز بلبن', en: 'Rice pudding', dar: 'رز بلبن بالقشطة', den: 'Rice pudding with cream', price: 30, weight: '220 جم', hidden: false },
    { id: 'it13', cat: 'drinks', ar: 'مشروب غازي', en: 'Soft drink', dar: 'كولا أو سفن أو سبرايت', den: 'Cola, 7Up or Sprite', price: 20, weight: '330 مل', hidden: false },
    { id: 'it14', cat: 'drinks', ar: 'عصير برتقال فريش', en: 'Fresh orange juice', dar: 'برتقال معصور طازة', den: 'Freshly squeezed orange', price: 35, weight: '400 مل', hidden: false },
    { id: 'it15', cat: 'drinks', ar: 'شاي', en: 'Tea', dar: 'شاي مصري', den: 'Egyptian tea', price: 12, weight: '200 مل', hidden: false }
  ]
}

export const extraOptions = [
  { id: 'opt-cheese', ar: 'جبنة إضافية', en: 'Extra cheese', price: 10 },
  { id: 'opt-spicy', ar: 'صوص حار', en: 'Hot sauce', price: 5 },
  { id: 'opt-extra-bread', ar: 'عيش زيادة', en: 'Extra bread', price: 5 }
]

export const statusOrder = ['new', 'preparing', 'onway', 'done']
export const statusMeta = {
  new: { ar: 'جديد', en: 'New', tone: 'accent' },
  preparing: { ar: 'قيد التحضير', en: 'Preparing', tone: 'blue' },
  onway: { ar: 'في الطريق', en: 'On the way', tone: 'terra' },
  done: { ar: 'تم التسليم', en: 'Delivered', tone: 'sage' },
  canceled: { ar: 'ملغي', en: 'Canceled', tone: 'red' }
}
