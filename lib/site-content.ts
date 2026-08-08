export const locales = ["en", "fa", "ar"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export const rtlLocales: Locale[] = ["fa", "ar"];

export type Service = {
  slug: string;
  title: string;
  short: string;
  overview: string;
};

type Copy = {
  nav: Record<string, string>;
  hero: { badge: string; title: string; text: string; book: string; gallery: string };
  trust: [string, string][];
  labels: Record<string, string>;
  why: { title: string; text: string }[];
};

const en: Copy = {
  nav: { home: "Home", doctor: "Doctor", services: "Services", gallery: "Before & After", blog: "Blog", faq: "FAQ", contact: "Contact", book: "Book Consultation" },
  hero: {
    badge: "ENT & Facial Aesthetic Care",
    title: "Specialist care, with function and confidence in balance.",
    text: "A calm, personal approach to ENT and facial aesthetic consultation — built around clear information, careful assessment and realistic expectations.",
    book: "Book a consultation",
    gallery: "View before & after",
  },
  trust: [["Specialist", "ENT focus"], ["Personal", "One-doctor care"], ["Clear", "Recovery guidance"], ["Safety-first", "Responsible advice"]],
  labels: { featured: "Featured treatments", featuredText: "Explore common areas of ENT and facial care. Every treatment starts with an individual assessment.", why: "Why choose Dr. Mahdavi", whyText: "Clinical decisions should feel understandable, personal and measured.", doctor: "Meet your doctor", readProfile: "View full profile", results: "Before & after", resultsText: "Only cases approved for publication are shown in this gallery.", viewGallery: "View gallery", faq: "Common questions", faqText: "Simple answers before you decide whether to book.", allFaq: "See all FAQs", journal: "Patient education", journalText: "Clear medical reading for better prepared consultations.", contactTitle: "Ready to talk with the practice?", contactText: "Send a consultation request or contact the practice directly. No sensitive medical history is requested here.", learn: "Learn more", sample: "Image", before: "Before", after: "After" },
  why: [
    { title: "Specialist expertise", text: "ENT-led assessment keeps medical function at the center of decision making." },
    { title: "Personalized care", text: "One-doctor practice with a direct, individual consultation pathway." },
    { title: "Modern techniques", text: "Treatment planning based on current clinical methods and appropriate technology." },
    { title: "Function + aesthetics", text: "Where relevant, both breathing/function and appearance are considered together." },
    { title: "Clear recovery guidance", text: "Practical explanations of stages, uncertainty and follow-up expectations." },
    { title: "Ongoing support", text: "Follow-up is treated as part of care, not an afterthought." },
  ],
};

const fa: Copy = {
  ...en,
  nav: { home: "خانه", doctor: "درباره پزشک", services: "خدمات", gallery: "قبل و بعد", blog: "مقالات", faq: "سوالات متداول", contact: "تماس", book: "رزرو مشاوره" },
  hero: { badge: "گوش، حلق، بینی و زیبایی صورت", title: "مراقبت تخصصی، با توجه همزمان به عملکرد و نتیجه.", text: "رویکردی آرام و شخصی برای مشاوره ENT و زیبایی صورت؛ بر پایه اطلاعات روشن، ارزیابی دقیق و انتظارهای واقع‌بینانه.", book: "رزرو مشاوره", gallery: "مشاهده قبل و بعد" },
  trust: [["تخصصی", "تمرکز بر ENT"], ["شخصی", "مطب تک‌پزشک"], ["شفاف", "راهنمایی ریکاوری"], ["ایمنی", "توصیه مسئولانه"]],
  labels: { featured: "درمان‌های منتخب", featuredText: "زمینه‌های رایج درمانی را ببینید. هر درمان با ارزیابی فردی شروع می‌شود.", why: "چرا دکتر مهدوی", whyText: "تصمیم پزشکی باید قابل فهم، شخصی و سنجیده باشد.", doctor: "آشنایی با پزشک", readProfile: "مشاهده پروفایل کامل", results: "قبل و بعد", resultsText: "فقط پرونده‌هایی نمایش داده می‌شوند که برای انتشار تأیید شده باشند.", viewGallery: "مشاهده گالری", faq: "سوال‌های رایج", faqText: "پاسخ‌های ساده قبل از تصمیم برای رزرو.", allFaq: "همه سوال‌ها", journal: "آموزش بیمار", journalText: "مطالب پزشکی روشن برای یک مشاوره آماده‌تر.", contactTitle: "می‌خواهید با مطب صحبت کنید؟", contactText: "درخواست مشاوره بفرستید یا مستقیم تماس بگیرید. در این فرم سابقه پزشکی حساس درخواست نمی‌شود.", learn: "بیشتر بخوانید", sample: "تصویر", before: "قبل", after: "بعد" },
  why: [
    { title: "تخصص پزشکی", text: "ارزیابی ENT باعث می‌شود عملکرد پزشکی در مرکز تصمیم‌گیری بماند." }, { title: "مراقبت شخصی", text: "مطب تک‌پزشک با مسیر مشاوره مستقیم و فردی." }, { title: "روش‌های مدرن", text: "برنامه درمان بر اساس روش‌های بالینی و تکنولوژی مناسب." }, { title: "عملکرد و زیبایی", text: "در صورت نیاز، تنفس و عملکرد همراه با ظاهر بررسی می‌شود." }, { title: "توضیح روشن ریکاوری", text: "مراحل بهبودی و محدودیت‌های احتمالی با زبان روشن توضیح داده می‌شوند." }, { title: "پیگیری درمان", text: "پیگیری بخشی از فرایند درمان در نظر گرفته می‌شود." }
  ],
};

const ar: Copy = {
  ...en,
  nav: { home: "الرئيسية", doctor: "الطبيب", services: "الخدمات", gallery: "قبل وبعد", blog: "المقالات", faq: "الأسئلة الشائعة", contact: "اتصل بنا", book: "احجز استشارة" },
  hero: { badge: "الأنف والأذن والحنجرة وتجميل الوجه", title: "رعاية متخصصة توازن بين الوظيفة والنتيجة.", text: "نهج هادئ وشخصي للاستشارة، قائم على معلومات واضحة وتقييم دقيق وتوقعات واقعية.", book: "احجز استشارة", gallery: "شاهد قبل وبعد" },
  trust: [["متخصص", "تركيز ENT"], ["شخصي", "طبيب واحد"], ["واضح", "إرشاد التعافي"], ["السلامة", "نصيحة مسؤولة"]],
  labels: { featured: "العلاجات المختارة", featuredText: "استكشف مجالات الرعاية الشائعة. كل علاج يبدأ بتقييم فردي.", why: "لماذا د. مهدوي", whyText: "يجب أن تكون القرارات الطبية واضحة وشخصية ومتوازنة.", doctor: "تعرف على الطبيب", readProfile: "الملف الكامل", results: "قبل وبعد", resultsText: "يتم عرض الحالات المعتمدة للنشر فقط.", viewGallery: "عرض المعرض", faq: "أسئلة شائعة", faqText: "إجابات بسيطة قبل حجز الاستشارة.", allFaq: "كل الأسئلة", journal: "تثقيف المريض", journalText: "معلومات طبية واضحة لاستشارة أفضل.", contactTitle: "هل تريد التواصل مع العيادة؟", contactText: "أرسل طلب استشارة أو تواصل مباشرة. لا نطلب تاريخاً طبياً حساساً هنا.", learn: "اعرف المزيد", sample: "صورة", before: "قبل", after: "بعد" },
  why: [ { title: "خبرة متخصصة", text: "يبقي تقييم ENT الوظيفة الطبية في صميم القرار." }, { title: "رعاية شخصية", text: "عيادة بطبيب واحد ومسار استشارة مباشر." }, { title: "تقنيات حديثة", text: "تخطيط العلاج وفق الطرق السريرية المناسبة." }, { title: "الوظيفة والمظهر", text: "عند الحاجة، تُراعى الوظيفة والمظهر معاً." }, { title: "إرشاد واضح للتعافي", text: "شرح عملي للمراحل والتوقعات والمتابعة." }, { title: "دعم مستمر", text: "المتابعة جزء من الرعاية وليست خطوة ثانوية." } ],
};

export const copyByLocale: Record<Locale, Copy> = { en, fa, ar };
