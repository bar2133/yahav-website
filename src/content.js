// כל התוכן של האתר במקום אחד – מחליפים כאן את הטקסטים, המחירים ומספר הוואטסאפ.
// All site content lives here. Everything below is placeholder copy.

export const site = {
  brand: 'YAHAV',
  brandHe: 'יהב',
  tagline: 'אימון אישי · תוכניות כושר',
  announcement: 'שיחת היכרות ראשונה – ללא עלות וללא התחייבות',
  // International format, digits only, no "+" or leading 0 (e.g. 972501234567)
  whatsappNumber: '972528808862',
  whatsappDefaultMessage: 'היי, הגעתי מהאתר ואשמח לשמוע פרטים על האימונים 💪',
  // Leave empty to hide Instagram from the footer; set the profile URL to show it
  instagram: '',
  email: 'yahavbar21333@gmail.com',
}

export const nav = [
  { id: 'home', label: 'בית' },
  { id: 'about', label: 'אודות' },
  { id: 'plans', label: 'תוכניות' },
]

export const home = {
  hero: {
    eyebrow: 'עונה חדשה. גוף חדש.',
    title: 'חזקים יותר\nמכל תירוץ',
    text: 'תוכניות אימון מותאמות אישית, הכוונה תזונתית, ליווי צמוד ותוצאות שנשארות לאורך זמן.',
    primaryCta: 'לתוכניות',
    secondaryCta: 'שיחת היכרות',
    // Background photo (dark, subject on the left). See prompts/site-photos.md #1 / #1b
    image: 'images/hero.jpg',
    imageMobile: 'images/hero-mobile.jpg',
  },
  pillars: [
    { title: 'מותאם אישית', text: 'כל תוכנית נבנית לפי המטרה, הזמן והציוד שיש לכם.' },
    { title: 'ליווי צמוד', text: 'מעקב שבועי, התאמות ומענה בוואטסאפ לאורך כל הדרך.' },
    { title: 'תוצאות מדידות', text: 'מדדים ברורים מההתחלה – רואים את ההתקדמות בעיניים.' },
  ],
  // Words in the scrolling band
  marquee: ['כוח', 'חיטוב', 'הכוונה תזונתית', 'ליווי אישי', 'התמדה', 'תוצאות'],
  featuredTitle: 'התוכניות',
  testimonialsTitle: 'מה אומרים המתאמנים',
  testimonials: [
    {
      name: 'נועה, 29',
      // Optional face photo, e.g. 'images/testimonial-noa.jpg'. Empty shows the first letter instead.
      photo: '',
      // Big figure at the top of the card: number, unit, and a short line under it
      stat: '8',
      unit: 'ק״ג',
      result: 'ירידה ב-12 שבועות',
      quote: 'בפעם הראשונה הרגשתי שיש תוכנית שבאמת מתאימה לחיים שלי. לא ויתרתי אף שבוע.',
    },
    {
      name: 'אורי, 35',
      photo: '',
      stat: '40',
      unit: 'ק״ג',
      result: 'תוספת בסקוואט',
      quote: 'הליווי השבועי עשה את כל ההבדל. כל שאלה קיבלה תשובה, וכל שבוע ידעתי בדיוק מה לעשות.',
    },
    {
      name: 'מיכל, 42',
      photo: '',
      stat: '12',
      unit: 'שבועות',
      result: 'מפציעה חזרה לריצה',
      quote: 'בניית כוח הדרגתית וסבלנית. היום אני חזקה יותר משהייתי לפני הפציעה.',
    },
  ],
  faqPreviewTitle: 'שאלות נפוצות',
  faqPreviewCount: 2,
  faqPreviewLink: 'לכל השאלות',
  cta: {
    title: 'מוכנים להתחיל?',
    text: 'שיחת היכרות קצרה, בלי התחייבות – נבין יחד מה המטרה ואיזו תוכנית מתאימה.',
  },
  // Form at the bottom of the home page. It only builds a WhatsApp message.
  contactForm: {
    title: 'מוכנים להתחיל?',
    text: 'ממלאים שלושה פרטים, והודעה מסודרת נפתחת אצלכם בוואטסאפ. שיחת ההיכרות ללא עלות וללא התחייבות.',
    nameLabel: 'שם פרטי',
    goalLabel: 'מה המטרה?',
    goals: ['ירידה במשקל', 'חיטוב', 'בניית שריר', 'כושר כללי'],
    planLabel: 'מסלול שמעניין אתכם',
    planUnsure: 'עוד לא החלטתי',
    noteLabel: 'משהו שחשוב שאדע? (לא חובה)',
    submit: 'פתיחת הודעה בוואטסאפ',
    hint: 'הפרטים לא נשמרים באתר – הם נכנסים רק להודעת הוואטסאפ שלכם.',
  },
}

// Shared label for the WhatsApp button in the closing band of every page
export const ctaButton = 'דברו איתי בוואטסאפ'

export const about = {
  hero: {
    eyebrow: 'נעים להכיר',
    title: 'יהב',
    subtitle: 'מאמן כושר אישי ומלווה תהליכים',
    // Portrait for the About section, 4:5. Put the file in public/images/ and set e.g. 'images/about-portrait.jpg'
    image: 'images/about-portrait.jpg',
    imageAlt: 'יהב – מאמן כושר אישי',
  },
  bio: [
    'כבר יותר מ-5 שנים שהאימון הוא חלק בלתי נפרד מהחיים שלי. התחלתי כספורטאי תחרותי, ובמהלך השנים הבנתי שמה שבאמת מעניין אותי זה לעזור לאחרים להגיע לגרסה החזקה ביותר שלהם.',
    'ליוויתי עשרות מתאמנים – מאנשים שמעולם לא נכנסו לחדר כושר ועד ספורטאים שמתכוננים לתחרויות. הגישה שלי פשוטה: תוכנית ברורה, הרגלים שאפשר לעמוד בהם, והרבה תמיכה בדרך.',
  ],
  stats: [
    { value: '5+', label: 'שנות ניסיון' },
    { value: '30+', label: 'מתאמנים' },
    { value: '3', label: 'הסמכות מקצועיות' },
  ],
  credentialsTitle: 'הסמכות',
  credentials: [
    'מאמן כושר מוסמך – וינגייט',
    'הסמכה בתזונת ספורט',
    'מאמן כוח ומרכיבי כושר',
  ],
  cta: {
    title: 'רוצים להתאמן איתי?',
    text: 'שלחו הודעה, נכיר בשיחה קצרה ונראה איך אני יכול לעזור לכם להגיע למטרה.',
  },
  // Optional second photo (wide, about 21:9), shown under the intro. Empty hides it.
  secondImage: '',
  secondImageAlt: 'יהב מדריך מתאמנת במהלך אימון',
  // Sample week. type: 'train' | 'rest' | 'checkin'
  week: {
    title: 'איך נראה שבוע איתי',
    note: 'שבוע לדוגמה במסלול ליווי מלא. התוכנית בפועל נבנית אישית לפי הלו״ז שלכם.',
    types: { train: 'אימון', rest: 'מנוחה', checkin: 'צ׳ק-אין' },
    days: [
      { day: 'ראשון', type: 'train', text: 'כוח – פלג גוף עליון' },
      { day: 'שני', type: 'rest', text: 'הליכה או מנוחה פעילה' },
      { day: 'שלישי', type: 'train', text: 'כוח – פלג גוף תחתון' },
      { day: 'רביעי', type: 'rest', text: 'התאוששות' },
      { day: 'חמישי', type: 'train', text: 'כוח – גוף מלא' },
      { day: 'שישי', type: 'checkin', text: 'מדדים, משוב ועדכון התוכנית' },
      { day: 'שבת', type: 'rest', text: 'מנוחה מלאה' },
    ],
  },
  approachTitle: 'איך זה עובד',
  approach: [
    { step: '01', title: 'שיחת היכרות', text: 'מדברים על המטרות, הניסיון, הלו״ז והמגבלות.' },
    { step: '02', title: 'בניית תוכנית', text: 'תוכנית אימונים אישית והכוונה תזונתית. בניית תפריט אישי – בתוספת תשלום.' },
    { step: '03', title: 'ליווי ומעקב', text: 'צ׳ק-אין שבועי, התאמות שוטפות וזמינות בוואטסאפ.' },
    { step: '04', title: 'תוצאות', text: 'מודדים, חוגגים התקדמות – וממשיכים לשלב הבא.' },
  ],
}

export const plans = {
  hero: {
    eyebrow: 'בוחרים מסלול',
    title: 'התוכניות',
    text: 'שלושה מסלולים, מטרה אחת: להפוך אתכם לחזקים, בריאים ובטוחים יותר.',
  },
  items: [
    {
      id: 'online',
      image: 'images/plan-online.jpg',
      name: 'אונליין',
      price: 700,
      period: 'לחודש',
      tagline: 'לאימון עצמאי עם תוכנית מקצועית',
      features: [
        'תוכנית אימונים אישית',
        'סרטוני הדרכה לכל תרגיל',
        'עדכון תוכנית פעם בחודש',
        'מענה בוואטסאפ בימי חול',
      ],
    },
    {
      id: 'coaching',
      image: 'images/plan-coaching.jpg',
      name: 'ליווי מלא',
      price: 1000,
      period: 'לחודש',
      tagline: 'אימון + הכוונה תזונתית + ליווי צמוד',
      featured: true,
      features: [
        'תוכנית אימונים אישית והכוונה תזונתית',
        'צ׳ק-אין שבועי ומעקב מדדים',
        'התאמות שוטפות לתוכנית',
        'זמינות מלאה בוואטסאפ',
        'שיחת וידאו חודשית',
      ],
    },
    {
      id: 'personal',
      image: 'images/plan-personal.jpg',
      name: 'אימון פרונטלי',
      price: 300,
      period: 'ל-2 אימונים',
      tagline: 'אימונים אחד על אחד בסטודיו',
      features: [
        '2 אימונים אישיים, אחד על אחד',
        'אימון מותאם לרמה ולמטרה שלכם',
        'ניתוח טכניקה צמוד',
        'תיאום מועדים גמיש',
        'ללא התחייבות',
      ],
    },
  ],
  chooseCta: 'אני רוצה את המסלול הזה',
  // Shown under the plan cards
  note: 'בניית תפריט תזונה אישי אינה כלולה במסלולים וניתנת בתוספת תשלום.',
  cta: {
    title: 'לא בטוחים איזה מסלול?',
    text: 'שלחו הודעה ונבחר יחד את המסלול שמתאים למטרה, ללו״ז ולתקציב שלכם.',
  },
  faqHelp: 'לא מצאתם תשובה? שלחו הודעה',
  // Short quiz that recommends a plan. Each answer gives points to plan ids; most points wins.
  quiz: {
    eyebrow: 'שאלון קצר',
    title: 'איזה מסלול מתאים לי?',
    text: 'שלוש שאלות, חצי דקה – ותקבלו המלצה.',
    resultTitle: 'המסלול שמתאים לכם',
    resultCta: 'דברו איתי על המסלול הזה',
    restart: 'להתחיל מחדש',
    questions: [
      {
        id: 'goal',
        q: 'מה המטרה העיקרית שלכם?',
        options: [
          { label: 'ירידה במשקל וחיטוב', scores: { coaching: 1 } },
          { label: 'בניית שריר וכוח', scores: { personal: 1 } },
          { label: 'כושר ובריאות כללית', scores: { online: 1 } },
        ],
      },
      {
        id: 'experience',
        q: 'כמה ניסיון יש לכם באימונים?',
        options: [
          { label: 'מתחילים לגמרי', scores: { coaching: 1, personal: 1 } },
          { label: 'מתאמנים מדי פעם', scores: { coaching: 1 } },
          { label: 'מתאמנים באופן קבוע', scores: { online: 1 } },
        ],
      },
      {
        id: 'style',
        q: 'איך הכי נוח לכם להתאמן?',
        options: [
          { label: 'לבד, עם תוכנית מסודרת', scores: { online: 3 } },
          { label: 'לבד, אבל עם ליווי צמוד מרחוק', scores: { coaching: 3 } },
          { label: 'פנים אל פנים עם מאמן', scores: { personal: 3 } },
        ],
      },
    ],
  },
  faqTitle: 'שאלות נפוצות',
  faq: [
    {
      q: 'אני מתחיל/ה לגמרי מאפס. זה מתאים לי?',
      a: 'בהחלט. כל תוכנית נבנית לפי הרמה הנוכחית שלכם, ומתקדמים בהדרגה ובבטחה.',
    },
    {
      q: 'צריך מנוי לחדר כושר?',
      a: 'לא חייבים. אפשר לבנות תוכנית לבית, לחדר כושר או לשילוב של שניהם – לפי הציוד שיש לכם.',
    },
    {
      q: 'יש התחייבות?',
      a: 'אין התחייבות. ממליץ על לפחות 3 חודשים כדי לראות תוצאות משמעותיות, אבל אפשר להפסיק בכל חודש.',
    },
    {
      q: 'איך מתחילים?',
      a: 'שולחים הודעה בוואטסאפ, קובעים שיחת היכרות קצרה – ומשם בונים את התוכנית.',
    },
  ],
}

// Accessibility statement (הצהרת נגישות). Structure: level, adjustments, exceptions,
// training venue, contact person. Update the date whenever the site changes.
export const accessibility = {
  title: 'הצהרת נגישות',
  updated: 'עודכן לאחרונה: דצמבר 2026',
  intro:
    'אנחנו רואים חשיבות רבה במתן שירות שוויוני לכלל הגולשים, ופועלים כדי שהאתר יהיה נגיש ונוח לשימוש גם לאנשים עם מוגבלות.',
  sections: [
    {
      title: 'רמת הנגישות באתר',
      text: 'האתר הותאם לדרישות תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג-2013, ולהנחיות WCAG ברמה AA. האתר מותאם לדפדפנים הנפוצים – כרום, ספארי, פיירפוקס ואדג׳ – ולשימוש במחשב, בטאבלט ובטלפון נייד.',
    },
    {
      title: 'התאמות הנגישות באתר',
      items: [
        'ניווט פשוט וברור, עם מבנה קבוע בכל העמודים',
        'אפשרות לניווט מלא באמצעות המקלדת, כולל קישור "דילוג לתוכן"',
        'תוכן כתוב בשפה פשוטה, עם כותרות מסודרות בצורה היררכית',
        'טקסט חלופי (alt) לתמונות',
        'ניגודיות צבעים מספקת בין הטקסט לרקע',
        'התאמה למגוון מסכים ורזולוציות',
        'אפשרות להגדיל את הטקסט באמצעות הגדלת התצוגה בדפדפן (Ctrl וגלגלת העכבר)',
        'האנימציות באתר קצרות, ונעצרות אצל מי שהגדיר במכשיר "הפחתת תנועה"',
      ],
    },
    {
      title: 'החרגות',
      text: 'למרות המאמצים להנגיש את כל עמודי האתר, ייתכן שיתגלו חלקים שטרם הונגשו במלואם. קישורי הוואטסאפ נפתחים בחלון חדש באפליקציה חיצונית שאינה בשליטתנו.',
    },
    {
      title: 'נגישות מקום האימון',
      text: 'האימונים הפרונטליים מתקיימים בסטודיו ובחדרי כושר חיצוניים שאינם בבעלותנו, ולכן הסדרי הנגישות הפיזיים (חניה, כניסה, שירותים) הם של המקום המארח. לפני אימון ראשון נתאם איתכם מראש ונוודא שהמקום מתאים לצרכים שלכם.',
    },
  ],
  // Accessibility contact shown at the bottom of the statement
  contactTitle: 'פרטי רכז הנגישות',
  contactText: 'נתקלתם בבעיית נגישות או שיש לכם הצעה לשיפור? פנו אלינו ונטפל בכך בהקדם.',
  contactName: 'יהב',
  contactPhone: '052-880-8862',
}

export const whatsappLink = (message = site.whatsappDefaultMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
