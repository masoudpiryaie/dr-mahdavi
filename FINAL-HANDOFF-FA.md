# تحویل نهایی اتصال WordPress

این نسخه برای `drmahdavi-ent.com` مستقیماً به WordPress متصل است و `.env.local` از قبل به `https://cms.drmahdavi-ent.com` اشاره می‌کند. fallback محتوایی Mock حذف شده است.

## بخش‌های متصل

- Services: لیست و صفحه جزئیات
- Blog: لیست، جست‌وجو/فیلتر و صفحه مقاله
- FAQ
- Doctor Profile
- Before & After: فقط caseهای دارای `Consent Status = approved`
- Patient Reviews
- Home: Services، FAQ، Doctor، Gallery، Reviews و Blog از WordPress
- Search: جست‌وجو روی Service و Blog واقعی WordPress
- Contact: اطلاعات مطب از WordPress Settings و فرم پیام به Contact Messages
- Book Consultation: لیست درمان‌ها از WordPress و ذخیره درخواست در Consultation Requests
- Footer و mobile contact actions: از WordPress Settings
- Sitemap: slugهای واقعی Services و Blog از WordPress
- Legal/Page content: از Site Pages با Page Key

## Site Page Keyها

برای Site Pages این keyها پشتیبانی می‌شوند: `home`، `contact`، `privacy`، `cookie-policy`، `medical-disclaimer` و `legal`.

برای هر محتوای چندزبانه، Content Languages باید روی `en`، `fa` یا `ar` تنظیم شود. اگر محتوای یک زبان وجود نداشته باشد، Frontend محتوای زبان دیگری یا Mock را جایگزین نمی‌کند.

## پلاگین

نسخه `2.0.0` پلاگین داخل پوشه `wordpress-plugin` قرار دارد. این نسخه مشکل taxonomy زبان برای Blog، lookup زبان در detail routeها، Site Pages، Contact Messages، categoryها، referenceها و تصویرهای Before/After را پوشش می‌دهد.

## Validation انجام‌شده

- TypeScript type-check: pass
- ESLint: pass
- Vitest: 8/8 pass
- Vinext/Vite production build: pass
