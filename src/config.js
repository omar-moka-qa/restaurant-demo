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
    phone: '0100 000 0000',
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
      nameAr: 'الفرع الرئيسي (عينة)',
      nameEn: 'Main branch (sample)',
      areaAr: 'المعادي',
      areaEn: 'Maadi',
      addressAr: 'شارع 9، المعادي، القاهرة',
      addressEn: 'Street 9, Maadi, Cairo',
      phone: '0100 000 0001',
      eta: 30,
      open: true,
      lat: 29.9602,
      lng: 31.2569,
      areas: ['المعادي', 'دار السلام', 'الزهراء', 'المقطم']
    },
    {
      id: 'br-second',
      nameAr: 'فرع تاني (عينة)',
      nameEn: 'Second branch (sample)',
      areaAr: 'مدينة نصر',
      areaEn: 'Nasr City',
      addressAr: 'عباس العقاد، مدينة نصر، القاهرة',
      addressEn: 'Abbas El Akkad, Nasr City, Cairo',
      phone: '0100 000 0002',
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
    { id: 'it1', cat: 'mezze', ar: 'طبق مقبلات (عينة)', en: 'Sample starter', dar: 'صنف عينة — عدّله أو امسحه من لوحة التحكم', den: 'Sample item — edit or delete it from the admin', price: 45, weight: '250 جم', tag: 'popular', sample: true, hidden: false },
    { id: 'it2', cat: 'mezze', ar: 'سلطة البيت (عينة)', en: 'House salad (sample)', dar: 'صنف عينة — بدّل الاسم والوصف والسعر', den: 'Sample item — replace name, description and price', price: 35, weight: '300 جم', tag: 'light', sample: true, hidden: false },
    { id: 'it3', cat: 'mains', ar: 'طبق رئيسي (عينة)', en: 'Sample main', dar: 'صنف عينة — حط أصنافك الحقيقية هنا', den: 'Sample item — put your real dishes here', price: 90, weight: '450 جم', tag: 'popular', sample: true, hidden: false },
    { id: 'it4', cat: 'mains', ar: 'طبق دجاج (عينة)', en: 'Chicken plate (sample)', dar: 'صنف عينة — السعر والوصف بيتغيّروا من لوحة التحكم', den: 'Sample item — price and description are editable', price: 110, weight: '500 جم', sample: true, hidden: false },
    { id: 'it5', cat: 'mains', ar: 'طبق لحمة (عينة)', en: 'Beef plate (sample)', dar: 'صنف عينة — ممكن تخفيه بدل ما تمسحه', den: 'Sample item — hide it instead of deleting', price: 140, weight: '400 جم', tag: 'new', sample: true, hidden: false },
    { id: 'it6', cat: 'desserts', ar: 'حلوى (عينة)', en: 'Dessert (sample)', dar: 'صنف عينة', den: 'Sample item', price: 40, weight: '180 جم', sample: true, hidden: false },
    { id: 'it7', cat: 'drinks', ar: 'مشروب ساخن (عينة)', en: 'Hot drink (sample)', dar: 'صنف عينة', den: 'Sample item', price: 25, weight: '200 مل', sample: true, hidden: false },
    { id: 'it8', cat: 'drinks', ar: 'مشروب بارد (عينة)', en: 'Cold drink (sample)', dar: 'صنف عينة', den: 'Sample item', price: 30, weight: '400 مل', sample: true, hidden: false }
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
