import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'uz' | 'ru' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  uz: {
    // Navigation
    'nav.home': 'Bosh sahifa',
    'nav.products': 'Mahsulotlar',
    'nav.about': 'Biz haqimizda',
    'nav.contact': 'Aloqa',
    'nav.faq': 'FAQ',
    'nav.cart': 'Savatcha',

    // Hero
    'hero.title': 'Hilola Atelier',
    'hero.subtitle': 'Nafis kechki liboslar va sarpo',
    'hero.description': '14 yillik tajriba bilan sizning eng go\'zal onlaringizni yaratamiz',
    'hero.cta': 'Mahsulotlarni ko\'rish',

    // Stats
    'stats.experience': 'Yillik tajriba',
    'stats.clients': 'Mamnun mijozlar',
    'stats.employees': 'Malakali tikuvchilar',
    'stats.brands': 'Brend hamkorlar',

    // Products
    'products.title': 'Mahsulotlar',
    'products.featured': 'Tanlangan mahsulotlar',
    'products.viewAll': 'Barcha mahsulotlarni ko\'rish',
    'products.viewDetails': 'Batafsil',
    'products.search': 'Mahsulot qidirish...',
    'products.all': 'Barcha mahsulotlar',
    'products.addToCart': 'Savatga qo\'shish',
    'products.quantity': 'Miqdori',
    'products.total': 'Jami',
    'products.material': 'Material',
    'products.description': 'Tavsif',
    'products.price': 'Narxi',

    // Cart
    'cart.title': 'Savatcha',
    'cart.empty': 'Savatcha bo\'sh',
    'cart.total': 'Jami summa',
    'cart.placeOrder': 'Buyurtma berish',
    'cart.remove': 'O\'chirish',

    // Order
    'order.title': 'Buyurtma berish',
    'order.fullName': 'To\'liq ism',
    'order.phone': 'Telefon raqam',
    'order.address': 'Manzil',
    'order.terms': 'Men oferta shartlariga roziman',
    'order.confirm': 'Buyurtmani tasdiqlash',
    'order.success': 'Buyurtmangiz qabul qilindi!',
    'order.oferta': 'Buyurtma berishdan oldin oferta shartlari bilan tanishib chiqing. Buyurtma tasdiqlangandan so\'ng, biz siz bilan 24 soat ichida bog\'lanamiz.',

    // About
    'about.title': 'Biz haqimizda',
    'about.story': 'Bizning tarix',
    'about.description': 'Hilola Atelier 2012 yildan beri nafis kechki liboslar va an\'anaviy sarpo tikish sohasida faoliyat yuritib kelmoqda. 14 yillik tajribamiz davomida 10,000 dan ortiq mijozlarimizga xizmat ko\'rsatdik.',
    'about.team': 'Bizning jamoa',
    'about.teamDescription': 'Jamoamiz 4 nafar malakali tikuvchi va 4 nafar shogirddan iborat. Biz 3 ta taniqli brend bilan hamkorlik qilamiz.',
    'about.mission': 'Bizning maqsadimiz',
    'about.missionDescription': 'Har bir ayolning eng go\'zal kunlarini yanada yorqinroq qilish uchun sifatli va zamonaviy liboslar tikish.',

    // Contact
    'contact.title': 'Biz bilan bog\'laning',
    'contact.address': 'Manzil',
    'contact.addressValue': 'Chirchiq shahri, Alisher Navoiy ko\'chasi 222-224',
    'contact.hours': 'Ish vaqti',
    'contact.hoursValue': '09:00 - 18:00',
    'contact.phone': 'Telefon',
    'contact.message': 'Xabar',
    'contact.messagePlaceholder': 'Xabaringizni yozing...',
    'contact.send': 'Yuborish',
    'contact.success': 'Xabaringiz yuborildi!',

    // FAQ
    'faq.title': 'Ko\'p so\'raladigan savollar',
    'faq.q1': 'Buyurtma qanday beriladi?',
    'faq.a1': 'Mahsulotni tanlang, savatga qo\'shing va buyurtma berish tugmasini bosing. So\'ngra kontakt ma\'lumotlaringizni to\'ldiring.',
    'faq.q2': 'Yetkazib berish qancha vaqt oladi?',
    'faq.a2': 'Tayyor mahsulotlar 2-3 kun ichida, buyurtma asosida tikiladigan liboslar 7-14 kun ichida yetkaziladi.',
    'faq.q3': 'To\'lov qanday amalga oshiriladi?',
    'faq.a3': 'Naqd pul, plastik karta yoki bank o\'tkazmasi orqali to\'lashingiz mumkin.',
    'faq.q4': 'O\'lchov olish xizmati bormi?',
    'faq.a4': 'Ha, biz uyingizga kelib o\'lchov olishimiz mumkin. Bu xizmat bepul.',
    'faq.q5': 'Libosni almashtirish mumkinmi?',
    'faq.a5': 'Ha, 3 kun ichida almashtirishingiz mumkin, agar libos kiyilmagan bo\'lsa.',
    'faq.q6': 'Chegirmalar bormi?',
    'faq.a6': 'Doimiy mijozlarimiz uchun 10-15% chegirma mavjud. Bayram kunlarida maxsus aksiyalar bo\'ladi.',
    'faq.q7': 'Material sifati qanday?',
    'faq.a7': 'Biz faqat yuqori sifatli import materiallardan foydalanamiz: ipak, atlas, shoyi va boshqalar.',
    'faq.q8': 'Shaxsiy dizayn buyurtma qilsa bo\'ladimi?',
    'faq.a8': 'Albatta! Biz sizning istaklaringiz asosida individual dizayn ishlab chiqamiz.',
    'faq.q9': 'Kafolat beriladi?',
    'faq.a9': 'Barcha mahsulotlarimizga 6 oylik kafolat beramiz.',
    'faq.q10': 'Guruh buyurtmalari uchun chegirma bormi?',
    'faq.a10': 'Ha, 5 va undan ortiq libos buyurtma qilsangiz 20% chegirma beramiz.',

    // Footer
    'footer.description': 'Nafis kechki liboslar va an\'anaviy sarpo tikish ustaxonasi',
    'footer.quickLinks': 'Tezkor havolalar',
    'footer.workingHours': 'Ish vaqti',
    'footer.followUs': 'Ijtimoiy tarmoqlar',
    'footer.rights': 'Barcha huquqlar himoyalangan',

    // Theme
    'theme.light': 'Yorug\'',
    'theme.dark': 'Qorong\'u',

    // Common
    'common.loading': 'Yuklanmoqda...',
    'common.error': 'Xatolik yuz berdi',
    'common.close': 'Yopish',
    'common.sum': 'so\'m',
  },
  ru: {
    // Navigation
    'nav.home': 'Главная',
    'nav.products': 'Товары',
    'nav.about': 'О нас',
    'nav.contact': 'Контакты',
    'nav.faq': 'FAQ',
    'nav.cart': 'Корзина',

    // Hero
    'hero.title': 'Hilola Atelier',
    'hero.subtitle': 'Изысканные вечерние платья и сарпо',
    'hero.description': 'С 14-летним опытом мы создаём ваши самые красивые моменты',
    'hero.cta': 'Смотреть товары',

    // Stats
    'stats.experience': 'Лет опыта',
    'stats.clients': 'Довольных клиентов',
    'stats.employees': 'Квалифицированных мастеров',
    'stats.brands': 'Партнёрских брендов',

    // Products
    'products.title': 'Товары',
    'products.featured': 'Избранные товары',
    'products.viewAll': 'Смотреть все товары',
    'products.viewDetails': 'Подробнее',
    'products.search': 'Поиск товаров...',
    'products.all': 'Все товары',
    'products.addToCart': 'В корзину',
    'products.quantity': 'Количество',
    'products.total': 'Итого',
    'products.material': 'Материал',
    'products.description': 'Описание',
    'products.price': 'Цена',

    // Cart
    'cart.title': 'Корзина',
    'cart.empty': 'Корзина пуста',
    'cart.total': 'Общая сумма',
    'cart.placeOrder': 'Оформить заказ',
    'cart.remove': 'Удалить',

    // Order
    'order.title': 'Оформление заказа',
    'order.fullName': 'Полное имя',
    'order.phone': 'Номер телефона',
    'order.address': 'Адрес',
    'order.terms': 'Я согласен с условиями оферты',
    'order.confirm': 'Подтвердить заказ',
    'order.success': 'Ваш заказ принят!',
    'order.oferta': 'Перед оформлением заказа ознакомьтесь с условиями оферты. После подтверждения заказа мы свяжемся с вами в течение 24 часов.',

    // About
    'about.title': 'О нас',
    'about.story': 'Наша история',
    'about.description': 'Hilola Atelier работает с 2012 года, специализируясь на пошиве изысканных вечерних платьев и традиционного сарпо. За 14 лет мы обслужили более 10 000 клиентов.',
    'about.team': 'Наша команда',
    'about.teamDescription': 'Наша команда состоит из 4 квалифицированных швей и 4 учеников. Мы сотрудничаем с 3 известными брендами.',
    'about.mission': 'Наша миссия',
    'about.missionDescription': 'Создавать качественную и современную одежду, чтобы сделать самые красивые дни каждой женщины ещё ярче.',

    // Contact
    'contact.title': 'Свяжитесь с нами',
    'contact.address': 'Адрес',
    'contact.addressValue': 'г. Чирчик, улица Алишера Навои 222-224',
    'contact.hours': 'Часы работы',
    'contact.hoursValue': '09:00 - 18:00',
    'contact.phone': 'Телефон',
    'contact.message': 'Сообщение',
    'contact.messagePlaceholder': 'Напишите ваше сообщение...',
    'contact.send': 'Отправить',
    'contact.success': 'Ваше сообщение отправлено!',

    // FAQ
    'faq.title': 'Часто задаваемые вопросы',
    'faq.q1': 'Как сделать заказ?',
    'faq.a1': 'Выберите товар, добавьте в корзину и нажмите кнопку заказа. Затем заполните контактные данные.',
    'faq.q2': 'Сколько времени занимает доставка?',
    'faq.a2': 'Готовые изделия доставляются за 2-3 дня, изделия на заказ — за 7-14 дней.',
    'faq.q3': 'Как производится оплата?',
    'faq.a3': 'Вы можете оплатить наличными, картой или банковским переводом.',
    'faq.q4': 'Есть ли услуга снятия мерок?',
    'faq.a4': 'Да, мы можем приехать к вам домой для снятия мерок. Эта услуга бесплатная.',
    'faq.q5': 'Можно ли обменять изделие?',
    'faq.a5': 'Да, вы можете обменять его в течение 3 дней, если изделие не было ношено.',
    'faq.q6': 'Есть ли скидки?',
    'faq.a6': 'Для постоянных клиентов скидка 10-15%. В праздники проводим специальные акции.',
    'faq.q7': 'Какое качество материалов?',
    'faq.a7': 'Мы используем только качественные импортные материалы: шёлк, атлас, тафту и другие.',
    'faq.q8': 'Можно ли заказать индивидуальный дизайн?',
    'faq.a8': 'Конечно! Мы разработаем индивидуальный дизайн по вашим пожеланиям.',
    'faq.q9': 'Предоставляется ли гарантия?',
    'faq.a9': 'На все наши изделия предоставляется гарантия 6 месяцев.',
    'faq.q10': 'Есть ли скидка на групповые заказы?',
    'faq.a10': 'Да, при заказе от 5 изделий предоставляем скидку 20%.',

    // Footer
    'footer.description': 'Ателье по пошиву изысканных вечерних платьев и традиционного сарпо',
    'footer.quickLinks': 'Быстрые ссылки',
    'footer.workingHours': 'Часы работы',
    'footer.followUs': 'Социальные сети',
    'footer.rights': 'Все права защищены',

    // Theme
    'theme.light': 'Светлая',
    'theme.dark': 'Тёмная',

    // Common
    'common.loading': 'Загрузка...',
    'common.error': 'Произошла ошибка',
    'common.close': 'Закрыть',
    'common.sum': 'сум',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.products': 'Products',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.faq': 'FAQ',
    'nav.cart': 'Cart',

    // Hero
    'hero.title': 'Hilola Atelier',
    'hero.subtitle': 'Exquisite Evening Dresses & Sarpo',
    'hero.description': 'With 14 years of experience, we create your most beautiful moments',
    'hero.cta': 'View Products',

    // Stats
    'stats.experience': 'Years of Experience',
    'stats.clients': 'Happy Clients',
    'stats.employees': 'Skilled Tailors',
    'stats.brands': 'Partner Brands',

    // Products
    'products.title': 'Products',
    'products.featured': 'Featured Products',
    'products.viewAll': 'View All Products',
    'products.viewDetails': 'View Details',
    'products.search': 'Search products...',
    'products.all': 'All Products',
    'products.addToCart': 'Add to Cart',
    'products.quantity': 'Quantity',
    'products.total': 'Total',
    'products.material': 'Material',
    'products.description': 'Description',
    'products.price': 'Price',

    // Cart
    'cart.title': 'Shopping Cart',
    'cart.empty': 'Your cart is empty',
    'cart.total': 'Total Amount',
    'cart.placeOrder': 'Place Order',
    'cart.remove': 'Remove',

    // Order
    'order.title': 'Place Order',
    'order.fullName': 'Full Name',
    'order.phone': 'Phone Number',
    'order.address': 'Address',
    'order.terms': 'I agree to the terms and conditions',
    'order.confirm': 'Confirm Order',
    'order.success': 'Your order has been placed!',
    'order.oferta': 'Please read the terms and conditions before placing your order. After confirmation, we will contact you within 24 hours.',

    // About
    'about.title': 'About Us',
    'about.story': 'Our Story',
    'about.description': 'Hilola Atelier has been operating since 2012, specializing in tailoring exquisite evening dresses and traditional sarpo. Over 14 years, we have served more than 10,000 clients.',
    'about.team': 'Our Team',
    'about.teamDescription': 'Our team consists of 4 skilled tailors and 4 apprentices. We collaborate with 3 renowned brands.',
    'about.mission': 'Our Mission',
    'about.missionDescription': 'To create quality and modern clothing that makes every woman\'s most beautiful days even brighter.',

    // Contact
    'contact.title': 'Contact Us',
    'contact.address': 'Address',
    'contact.addressValue': 'Chirchik City, Alisher Navoi Street 222-224',
    'contact.hours': 'Working Hours',
    'contact.hoursValue': '09:00 - 18:00',
    'contact.phone': 'Phone',
    'contact.message': 'Message',
    'contact.messagePlaceholder': 'Write your message...',
    'contact.send': 'Send',
    'contact.success': 'Your message has been sent!',

    // FAQ
    'faq.title': 'Frequently Asked Questions',
    'faq.q1': 'How do I place an order?',
    'faq.a1': 'Select the product, add it to cart, and click the order button. Then fill in your contact details.',
    'faq.q2': 'How long does delivery take?',
    'faq.a2': 'Ready-made items are delivered in 2-3 days, custom orders in 7-14 days.',
    'faq.q3': 'How is payment made?',
    'faq.a3': 'You can pay by cash, card, or bank transfer.',
    'faq.q4': 'Is there a measurement service?',
    'faq.a4': 'Yes, we can come to your home for measurements. This service is free.',
    'faq.q5': 'Can I exchange the item?',
    'faq.a5': 'Yes, you can exchange it within 3 days if the item has not been worn.',
    'faq.q6': 'Are there discounts?',
    'faq.a6': 'Regular customers get 10-15% discount. We have special promotions during holidays.',
    'faq.q7': 'What is the material quality?',
    'faq.a7': 'We use only high-quality imported materials: silk, satin, taffeta, and more.',
    'faq.q8': 'Can I order a custom design?',
    'faq.a8': 'Absolutely! We will develop an individual design based on your preferences.',
    'faq.q9': 'Is there a warranty?',
    'faq.a9': 'All our products come with a 6-month warranty.',
    'faq.q10': 'Is there a discount for group orders?',
    'faq.a10': 'Yes, we offer a 20% discount for orders of 5 or more items.',

    // Footer
    'footer.description': 'Atelier specializing in exquisite evening dresses and traditional sarpo',
    'footer.quickLinks': 'Quick Links',
    'footer.workingHours': 'Working Hours',
    'footer.followUs': 'Follow Us',
    'footer.rights': 'All rights reserved',

    // Theme
    'theme.light': 'Light',
    'theme.dark': 'Dark',

    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.close': 'Close',
    'common.sum': 'sum',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('uz');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
