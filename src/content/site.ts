export type Locale = 'en' | 'ar'

export interface LocalizedText {
  en: string
  ar: string
}

export interface ServiceItem {
  id: string
  icon: string
  title: LocalizedText
  desc: LocalizedText
  cta: LocalizedText
  gradient: string
}

export interface PortfolioItem {
  id: string
  category: LocalizedText
  title: LocalizedText
  image: string
}

export interface PartnerItem {
  name: string
  nameAr: string
}

export const contact = {
  whatsappNumber: '966501015011',
  phone: '+966 50 101 5011',
  email: 'hello@najlaflowers.com',
  instagram: 'https://instagram.com/najlaflowers',
  address: {
    en: 'Riyadh, Al-Nahdah District — Al-Hakam Al-Mustansir St.',
    ar: 'الرياض، حي النهضة — شارع الحكم المستنصر بالله',
  },
}

const IMGS = [
  'https://plus.unsplash.com/premium_photo-1676475964992-6404b8db0b53?q=80&w=900&auto=format&fit=crop',
  'https://plus.unsplash.com/premium_photo-1677005708723-c0dabb815e4b?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1565695951564-007d8f297e48?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1622658641558-235f26dd270b?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1497276236755-0f85ba99a126?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1603178455924-ef33372953bb?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1592309487290-2cf1e17b4623?q=80&w=900&auto=format&fit=crop',
  'https://plus.unsplash.com/premium_photo-1664304118366-216dbb7c76cf?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1473973916745-60839aebf06b?q=80&w=900&auto=format&fit=crop',
  'https://plus.unsplash.com/premium_photo-1676068242447-d92989be7e3c?q=80&w=900&auto=format&fit=crop',
]

export const assets = {
  logo:    '/assets/najla-logo.png',
  about1:  IMGS[0],
  about2:  IMGS[1],
  marquee: [IMGS[2], IMGS[3], IMGS[4], IMGS[5], IMGS[6], IMGS[7], IMGS[8], IMGS[9]],
}

export const locales = {
  en: {
    nav: {
      about:    'Our Story',
      services: 'Services',
      work:     'Portfolio',
      contact:  'Contact',
    },
    seo: {
      title:       'Najla Flowers | Luxury Floral Studio — Riyadh',
      description: 'Najla Flowers is Riyadh\'s premier luxury floral studio — crafting bespoke bouquets, wedding florals, corporate installations, and curated gift arrangements that transform moments into lasting memories.',
    },
    hero: {
      eyebrow:      '',
      headline1:    'ورد نجلاء',
      headline2:    'Najla Flowers',
      subheadline:  'Where artistry meets emotion. Bespoke floral creations for weddings, private celebrations, corporate spaces, and every moment worth remembering.',
      primaryCta:   'Order on WhatsApp',
      secondaryCta: 'View our work',
    },
    about: {
      eyebrow: 'Our story',
      title:   'Every stem carries a story worth telling.',
      body:    'Najla Flowers was born from a deep belief that beauty is not a luxury — it is a language. Founded in Riyadh, our studio has spent years perfecting the art of floral design alongside Saudi families, five-star hotels, and luxury brands. Each arrangement begins with listening: to your vision, your occasion, and the emotion you wish to convey. What follows is a creation that carries meaning long after the petals fade.',
      value1:  { num: '500+', label: 'Arrangements delivered' },
      value2:  { num: '8+',   label: 'Years of craft' },
      value3:  { num: '100%', label: 'Client satisfaction' },
      cta:     'Start a conversation',
    },
    services: {
      eyebrow: 'What we do',
      title:   'Four ways Najla can serve you.',
    },
    portfolio: {
      eyebrow: 'Selected work',
      title:   'Moments we helped create.',
      cta:     'Inquire about your occasion',
    },
    partners: {
      eyebrow: 'Trusted by',
      title:   'Brands and venues that choose Najla.',
    },
    contact: {
      eyebrow:  'Get in touch',
      title:    'Let\'s make your moment extraordinary.',
      subtitle: 'Share the details of your occasion and our creative team will respond within 24 hours with a fully personalised proposal.',
      form: {
        name:       'Full name',
        namePh:     'Your name',
        occasion:   'Occasion type',
        occasionPh: 'Wedding, corporate event, gift, private dinner…',
        budget:     'Approximate budget',
        budgetPh:   'e.g. SAR 1,000 – 5,000',
        phone:      'WhatsApp number',
        phonePh:    '+966 5X XXX XXXX',
        notes:      'Notes or special requests',
        notesPh:    'Share any details that matter to you…',
        submit:     'Send inquiry via WhatsApp',
      },
      or:  'Or reach us directly',
      map: 'Find us in Riyadh',
    },
    footer: {
      tagline:      'Art in every stem.',
      navTitle:     'Navigation',
      contactTitle: 'Contact',
      copyright:    '© 2025 ورد نجلاء – Najla Flowers. All rights reserved.',
    },
  },
  ar: {
    nav: {
      about:    'قصتنا',
      services: 'خدماتنا',
      work:     'أعمالنا',
      contact:  'تواصل',
    },
    seo: {
      title:       'ورد نجلاء – Najla Flowers | استوديو أزهار فاخر — الرياض',
      description: 'ورد نجلاء — الوجهة الأولى للأزهار الفاخرة في الرياض. باقات مصممة بحرفية عالية للأعراس، المناسبات الخاصة، المؤسسات الراقية، وهدايا تُترجم المشاعر قبل الكلمات.',
    },
    hero: {
      eyebrow:      '',
      headline1:    'ورد نجلاء',
      headline2:    'Najla Flowers',
      subheadline:  'حيث الفن يلتقي بالمشاعر. تنسيقات زهرية مصممة بحرفية لأعراسكم، احتفالاتكم الخاصة، مساحاتكم المؤسسية، وكل لحظة تستحق أن تُخلَّد.',
      primaryCta:   'اطلب عبر واتساب',
      secondaryCta: 'استعرض أعمالنا',
    },
    about: {
      eyebrow: 'قصتنا',
      title:   'كل زهرة تحمل قصة تستحق أن تُحكى.',
      body:    'ورد نجلاء وُلد من قناعة راسخة: أن الجمال ليس رفاهية — بل هو لغة. تأسّس استوديونا في الرياض ليكون المرجع الأول لفن تنسيق الأزهار الفاخرة، ولسنوات طويلة رافقنا العائلات السعودية الراقية وفنادق الخمس نجوم والعلامات التجارية الفاخرة في أجمل لحظاتهم. كل تنسيق يبدأ بالإنصات — لرؤيتك ومناسبتك والمشاعر التي تريد إيصالها — وينتهي بتحفة تبقى في الذاكرة بعد أن تذبل البتلات.',
      value1:  { num: '+500', label: 'تنسيق مكتمل' },
      value2:  { num: '+8',   label: 'سنوات من الإتقان' },
      value3:  { num: '100%', label: 'رضا العملاء' },
      cta:     'ابدأ محادثة',
    },
    services: {
      eyebrow: 'ما نقدمه',
      title:   'أربع طرق لنكون جزءًا من لحظتك.',
    },
    portfolio: {
      eyebrow: 'من أعمالنا',
      title:   'لحظات أسهمنا في صنعها.',
      cta:     'استفسر عن مناسبتك',
    },
    partners: {
      eyebrow: 'يثقون بنا',
      title:   'علامات ومواقع راقية تختار ورد نجلاء.',
    },
    contact: {
      eyebrow:  'تواصل معنا',
      title:    'لنجعل لحظتك استثنائية.',
      subtitle: 'شاركنا تفاصيل مناسبتك وسيتواصل معك فريقنا الإبداعي خلال 24 ساعة بعرض مخصص بالكامل لك.',
      form: {
        name:       'الاسم الكامل',
        namePh:     'اسمك الكريم',
        occasion:   'نوع المناسبة',
        occasionPh: 'عرس، حفل خاص، هدية مؤسسية، عشاء…',
        budget:     'الميزانية التقريبية',
        budgetPh:   'مثال: 1,000 – 5,000 ريال',
        phone:      'رقم الواتساب',
        phonePh:    '+966 5X XXX XXXX',
        notes:      'ملاحظات أو طلبات خاصة',
        notesPh:    'شاركنا أي تفاصيل تهمك…',
        submit:     'أرسل الاستفسار عبر واتساب',
      },
      or:  'أو تواصل معنا مباشرةً',
      map: 'موقعنا في الرياض',
    },
    footer: {
      tagline:      'فن في كل زهرة.',
      navTitle:     'التنقل',
      contactTitle: 'تواصل',
      copyright:    '© 2025 ورد نجلاء – Najla Flowers. جميع الحقوق محفوظة.',
    },
  },
} as const

export const services: ServiceItem[] = [
  {
    id: 'weddings',
    icon: 'arch',
    title: { en: 'Weddings & Events', ar: 'الأعراس والمناسبات' },
    desc: {
      en: 'From the bridal bouquet to the grand ballroom — we design complete floral narratives. Every centrepiece, arch, and installation is crafted to complement your venue, colour palette, and personal vision.',
      ar: 'من باقة العروس حتى قاعة الاحتفال الكبرى — نصمم قصصاً زهرية متكاملة. كل تنسيق وقوس وتركيب يُبنى بعناية ليتناغم مع مكانك وألوانك ورؤيتك الشخصية.',
    },
    cta: { en: 'Plan your celebration', ar: 'خطط لحفلتك' },
    gradient: 'linear-gradient(135deg, #5C1B5E 0%, #9B59A0 100%)',
  },
  {
    id: 'corporate',
    icon: 'building',
    title: { en: 'Corporate Subscriptions', ar: 'الاشتراكات المؤسسية' },
    desc: {
      en: 'Elevate your business environment with curated weekly or bi-weekly floral installations. Trusted by Riyadh\'s leading hotels and corporate headquarters — we handle everything from sourcing to setup.',
      ar: 'ارفع من مستوى بيئة عملك بتنسيقات أسبوعية أو نصف أسبوعية منتقاة بعناية. تثق بنا كبرى فنادق الرياض والمؤسسات الراقية — نتولى كل شيء من التوريد حتى التركيب.',
    },
    cta: { en: 'Request a proposal', ar: 'اطلب عرضًا' },
    gradient: 'linear-gradient(135deg, #7E4B82 0%, #AB78AE 100%)',
  },
  {
    id: 'gifts',
    icon: 'gift',
    title: { en: 'Luxury Gift Arrangements', ar: 'هدايا الأزهار الفاخرة' },
    desc: {
      en: 'Curated gift experiences that speak before words do. Premium bouquets paired with luxury fragrances, artisan chocolates, or bespoke keepsakes — delivered same day in signature packaging.',
      ar: 'تجارب هدايا منتقاة تتحدث قبل الكلمات. باقات فاخرة مع عطور راقية أو شوكولاتة من الدرجة الأولى أو تذكارات مخصصة — توصيل في نفس اليوم بتغليف حصري.',
    },
    cta: { en: 'Order a gift', ar: 'اطلب هديتك' },
    gradient: 'linear-gradient(135deg, #4A154B 0%, #7E4B82 100%)',
  },
  {
    id: 'consultation',
    icon: 'palette',
    title: { en: 'Design Consultations', ar: 'جلسات التصميم الخاصة' },
    desc: {
      en: 'A private session dedicated entirely to your vision. Our lead designer works with you to develop a floral language that expresses your personality and the emotion you wish to convey.',
      ar: 'جلسة خاصة مكرّسة كلياً لرؤيتك. يعمل كبير مصممينا معك لبناء لغة زهرية تعبّر بدقة عن شخصيتك والمشاعر التي تودّ إيصالها.',
    },
    cta: { en: 'Book a session', ar: 'احجز جلستك' },
    gradient: 'linear-gradient(135deg, #6B2A72 0%, #9B59A0 100%)',
  },
]

export const portfolio: PortfolioItem[] = [
  {
    id: 'p1',
    category: { en: 'Wedding', ar: 'عرس' },
    title: { en: 'Blush ceremony — Al Faisaliah, Riyadh', ar: 'حفل زفاف وردي — برج الفيصلية، الرياض' },
    image: IMGS[0],
  },
  {
    id: 'p2',
    category: { en: 'Corporate', ar: 'مؤسسي' },
    title: { en: 'Four Seasons — weekly lobby installation', ar: 'فور سيزونز — تنسيق أسبوعي للبهو' },
    image: IMGS[3],
  },
  {
    id: 'p3',
    category: { en: 'Gift', ar: 'هدية' },
    title: { en: 'Luxury gift edit — 50 bespoke boxes', ar: 'كوليكشن هدايا فاخرة — 50 صندوق' },
    image: IMGS[5],
  },
  {
    id: 'p4',
    category: { en: 'Private Event', ar: 'مناسبة خاصة' },
    title: { en: 'Intimate dinner — private villa, Riyadh', ar: 'عشاء خاص — فيلا خاصة، الرياض' },
    image: IMGS[7],
  },
  {
    id: 'p5',
    category: { en: 'Wedding', ar: 'عرس' },
    title: { en: 'Garden ceremony — outdoor wedding', ar: 'مراسم الحديقة — عرس في الهواء الطلق' },
    image: IMGS[8],
  },
  {
    id: 'p6',
    category: { en: 'Brand Event', ar: 'إطلاق براند' },
    title: { en: 'Brand activation — signature floral wall', ar: 'إطلاق علامة تجارية — جدار أزهار حصري' },
    image: IMGS[9],
  },
]

export const partners: PartnerItem[] = [
  { name: 'Four Seasons',      nameAr: 'فور سيزونز'       },
  { name: 'Rosewood Hotels',   nameAr: 'روزوود للفنادق'   },
  { name: 'Chopard',           nameAr: 'شوبار'            },
  { name: 'Ladurée',           nameAr: 'لادوريه'          },
  { name: 'Valentino',         nameAr: 'فالنتينو'         },
  { name: 'Louis Vuitton',     nameAr: 'لويس فيتون'       },
  { name: 'Bulgari',           nameAr: 'بولغاري'          },
  { name: 'Mandarin Oriental', nameAr: 'ماندرين أورينتال' },
]

export function whatsappUrl(message: string) {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`
}
