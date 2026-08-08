# وب‌سایت مطب دکتر مهدوی

پروژه‌ی کامل وب‌سایت چندزبانه‌ی `drmahdavi-ent.com` برای یک مطب تک‌پزشک ENT و زیبایی صورت. طراحی mobile-first است و سه زبان انگلیسی، فارسی و عربی را با پشتیبانی RTL ارائه می‌کند.

> مهم: Starter Importer برای ارائه به کارفرما داده‌های Demo را با برچسب واضح وارد می‌کند. Doctor/Review/Before-After و اطلاعات تماس Demo واقعی نیستند و باید قبل از انتشار عمومی با اطلاعات تاییدشده جایگزین شوند.

## معماری

- Frontend: App Router، React، TypeScript strict، Tailwind CSS، ساختار component-based شبیه shadcn/ui
- i18n: routing و dictionary مستقل EN/FA/AR با پشتیبانی RTL؛ ترجمه خودکار وجود ندارد
- Data: محتوای دامنه‌ای مستقیماً از WordPress خوانده می‌شود و fallback به Mock وجود ندارد.
- Interactive data: TanStack Query
- Forms: React Hook Form + Zod
- CMS: Headless WordPress REST API + پلاگین اختصاصی `drmahdavi-headless-core`
- Local CMS: Docker Compose + MySQL + WordPress + WP-CLI + Adminer
- Tests: Vitest + React Testing Library + Playwright
- SEO: metadata، canonical، hreflang، sitemap، robots، Physician/Breadcrumb/FAQ/Article schema

نکته درباره نسخه Next.js: محیط میزبانی Sites که این پروژه داخل آن ساخته شده، runtime سازگار خود را با Next.js 16.2.6/Vinext pin می‌کند. ساختار App Router و APIهای پروژه با معماری درخواستی نوشته شده‌اند، ولی پایین آوردن پکیج Next به 15 در همین checkout می‌تواند runtime میزبانی را خراب کند. برای همین نسخه runtime دستکاری نشده است.

## صفحات

مسیرها در هر سه locale در دسترس هستند: `/en`، `/fa` و `/ar`.

- خانه
- پروفایل پزشک
- لیست خدمات
- صفحه جزئیات خدمت
- گالری قبل و بعد با modal و URL state (`?case=id`)
- لیست مقالات با جست‌وجوی debounce و فیلتر
- صفحه مقاله
- FAQ
- تماس
- رزرو مشاوره
- Privacy Policy
- Cookie Policy
- Medical Disclaimer
- Legal Notice
- Search Results
- 404
- Error UI

## اجرای نسخه نهایی متصل به WordPress

نیازمندی‌ها:

- Node.js 22+
- npm

فایل `.env.local.example` آماده است و به CMS اصلی متصل می‌شود. در PowerShell یک‌بار اجرا کنید:

```powershell
Copy-Item .env.local.example .env.local
```

سپس مقدار CMS این است:

```env
WORDPRESS_API_URL=https://cms.drmahdavi-ent.com
```

سپس:

```bash
npm install
npm run dev
```

برای داده‌های CMS حالت Mock وجود ندارد؛ اگر WordPress در دسترس نباشد، داده ساختگی نمایش داده نمی‌شود.

## Environment variables

فایل‌های نمونه `.env.example` و `.env.local.example` موجود هستند.

```env
NEXT_PUBLIC_SITE_URL=https://drmahdavi-ent.com
NEXT_PUBLIC_DEFAULT_LOCALE=en
WORDPRESS_API_URL=https://cms.drmahdavi-ent.com
WORDPRESS_USERNAME=
WORDPRESS_APPLICATION_PASSWORD=
NEXT_REVALIDATE_SECRET=
WORDPRESS_REVALIDATE_SECRET=
CONTACT_EMAIL=
NEXT_PUBLIC_ENABLE_CHATBOT=false
NEXT_PUBLIC_ENABLE_ANALYTICS=false
```

Secretها را commit نکنید. برای production آنها را در تنظیمات محیط Vercel/hosting قرار دهید.

## WordPress محلی با Docker

نیازمندی: Docker Desktop یا Docker Engine همراه با Docker Compose.

macOS/Linux:

```bash
npm run wp:setup
```

Windows PowerShell:

```powershell
./scripts/setup-local-wordpress.ps1
```

آدرس‌های local:

- WordPress: `http://localhost:8080`
- WordPress Admin: `http://localhost:8080/wp-admin`
- Adminer: `http://localhost:8081`
- API health: `http://localhost:8080/wp-json/drmahdavi/v1/health`

Credentialهای موجود در Docker Compose فقط برای محیط local هستند و نباید در production استفاده شوند.

### وارد کردن محتوای اولیه واقعی و قابل ویرایش

داخل `wordpress-plugin` دو ZIP وجود دارد:

1. `drmahdavi-headless-core-v2.0.1.zip`
2. `drmahdavi-starter-content-importer-v1.1.0.zip`

ابتدا Core را نصب و فعال کنید. سپس Starter Content Importer را نصب و فعال کنید و در WordPress Admin به مسیر `Tools > Dr. Mahdavi Starter Content` بروید. دکمه `Import / Update Starter Content` را یک‌بار بزنید.

Importer این موارد را وارد می‌کند: ۱۵ Service، ۱۲ FAQ، ۱۸ Site Page، ۹ مقاله، ۳ Doctor profile نمایشی، ۹ Review نمایشی، ۹ رکورد Before/After نمایشی، ۸ تصویر starter و contact settings نمایشی. داده‌های Demo واضح علامت‌گذاری شده‌اند و اطلاعات واقعی موجود را overwrite نمی‌کنند. Privacy/Cookie/Legal برای کامل بودن دمو منتشر می‌شوند اما داخل خود صفحه به‌عنوان Demo placeholder مشخص هستند و قبل از launch باید جایگزین شوند.

## اتصال Frontend به WordPress

در `.env.local`:

```env
WORDPRESS_API_URL=http://localhost:8080
WORDPRESS_USERNAME=admin
WORDPRESS_APPLICATION_PASSWORD=YOUR_APPLICATION_PASSWORD
```

خواندن محتوا و ارسال فرم‌های عمومی به password نیاز ندارد. Rate limit و validation روی endpointهای فرم فعال است. اگر بعداً endpoint مدیریتی اضافه شد، secret یا Application Password فقط باید server-side نگهداری شود.

REST namespace:

```text
/wp-json/drmahdavi/v1
```

Endpointهای اصلی:

- `/services`
- `/services/{slug}`
- `/cases`
- `/cases/{id}`
- `/faqs`
- `/doctor`
- `/reviews`
- `/posts`
- `/posts/{slug}`
- `/pages/{key}`
- `/consultations`
- `/messages`
- `/settings`
- `/seed`
- `/health`

برای محتوای زبان از `?lang=en`، `?lang=fa` یا `?lang=ar` استفاده می‌شود.

## پلاگین WordPress

مسیر پلاگین:

```text
wordpress-plugin/drmahdavi-headless-core
```

برای production این پوشه را zip کنید و از WordPress Admin > Plugins > Add Plugin > Upload Plugin نصب کنید، سپس فعالش کنید.

پلاگین این موارد را ثبت می‌کند:

- `service`
- `before_after_case`
- `faq`
- `doctor_profile`
- `consultation_request`
- `patient_review`
- `site_page`
- `contact_message`
- taxonomyهای treatment، FAQ و content language
- meta fieldهای REST-safe
- endpointهای عمومی رزرو و پیام تماس با validation و rate limit
- settings بدون expose کردن secretها
- revalidation webhook

## Revalidation

یک secret قوی و یکسان در frontend و WordPress تنظیم کنید:

```env
NEXT_REVALIDATE_SECRET=LONG_RANDOM_VALUE
WORDPRESS_REVALIDATE_SECRET=LONG_RANDOM_VALUE
```

در WordPress > Settings > General نیز `Frontend URL` و `Revalidate Secret` را وارد کنید. بعد از تغییر محتوای قابل انتشار، پلاگین درخواست revalidation را به frontend می‌فرستد.

## Loading system

سه سطح loading وجود دارد:

1. Route/page: `loading.tsx`، progress bar و feedback هنگام navigation
2. Section: skeleton، empty/error/retry و overlayهای local
3. Action/form: دکمه disabled، spinner، `aria-busy` و label مناسب

متن loading برای انگلیسی، فارسی و عربی در `messages/` وجود دارد. `prefers-reduced-motion` نیز پشتیبانی می‌شود.

## تست و کیفیت

```bash
npm run lint
npm run type-check
npm run test
npm run build
```

اجرای همه validationهای اصلی:

```bash
npm run validate
```

E2E:

```bash
npx playwright install chromium
npm run test:e2e
```

تست‌های E2E شامل locale/RTL، mobile nav، gallery modal و browser back، validation فرم و FAQ هستند.

## Deploy frontend و دامنه اصلی

این checkout روی Vinext/Vite و runtime مربوط به Sites ساخته شده است. راهنمای قدیمی Vercel برای این artifact توصیه نمی‌شود، چون scriptهای production این پروژه برای همان runtime ساخته و validate شده‌اند.

فایل `DOMAIN-DEPLOYMENT-FA.md` داخل پروژه ترتیب دقیق اتصال دامنه را توضیح می‌دهد. معماری نهایی باید این باشد:

- `https://cms.drmahdavi-ent.com` → WordPress/cPanel
- `https://drmahdavi-ent.com` → Frontend production
- `WORDPRESS_API_URL=https://cms.drmahdavi-ent.com`
- `NEXT_PUBLIC_SITE_URL=https://drmahdavi-ent.com`

رکوردهای A/CNAME دامنه Frontend باید از محیط hosting نهایی گرفته شوند؛ مقدار DNS را حدس نزنید.

## WordPress production

1. WordPress را روی HTTPS نصب کنید.
2. پلاگین اختصاصی را zip و نصب کنید.
3. CPTها و language taxonomy را بررسی کنید.
4. یک user محدود برای integration بسازید و Application Password ایجاد کنید.
5. `WORDPRESS_API_URL`، username و Application Password را فقط در server environment قرار دهید.
6. در General Settings پلاگین، frontend origin و revalidation secret را تنظیم کنید.
7. endpoint `/health` را تست کنید.
8. اطلاعات واقعی پزشک، تماس، ساعات، legal و رضایت caseهای قبل/بعد را وارد کنید.
9. فقط بعد از بازبینی پزشکی/حقوقی محتوا، production را public کنید.

## CORS و origin

در معماری فعلی write request فرم مشاوره ابتدا به API خود Next.js می‌رود و سپس server-to-server با WordPress صحبت می‌کند؛ بنابراین Application Password داخل browser expose نمی‌شود. اگر بعداً browser مستقیماً به WordPress درخواست بدهد، CORS را فقط به origin واقعی `https://drmahdavi-ent.com` محدود کنید و wildcard برای endpointهای حساس نگذارید.

## تغییر برند، رنگ و محتوا

- رنگ‌ها و design tokenها: `app/globals.css`
- ترجمه‌ها و متن‌های ثابت رابط کاربری: `lib/site-content.ts`
- ترجمه loading: `messages/`
- تصاویر اولیه قابل import: `wordpress-plugin/drmahdavi-starter-content-importer/assets/`
- contact settings: WordPress > Settings > General
- محتوای production: WordPress

## Troubleshooting

### سایت بالا می‌آید ولی محتوای WordPress نیست

`WORDPRESS_API_URL` و دسترسی HTTPS به CMS را بررسی کنید. سایت عمداً به محتوای Mock برنمی‌گردد.

### فرم مشاوره 503 می‌دهد

در حالت WordPress، `WORDPRESS_USERNAME` و `WORDPRESS_APPLICATION_PASSWORD` و endpoint `/health` را بررسی کنید.

### تغییر محتوا فوری دیده نمی‌شود

revalidation secret و Frontend URL در WordPress را بررسی کنید. مقدار دو secret باید دقیقاً یکی باشد.

### RTL درست نیست

مسیر باید با `/fa` یا `/ar` شروع شود. `dir` در locale layout تنظیم می‌شود و componentها از logical CSS propertyها مثل `margin-inline` استفاده می‌کنند.

### Docker بالا نمی‌آید

مطمئن شوید پورت‌های `8080` و `8081` آزاد هستند و Docker در حال اجرا است، سپس `docker compose logs wordpress` را بررسی کنید.

## چک‌لیست قبل از انتشار واقعی

- عکس واقعی و تاییدشده دکتر در Doctor Profile اضافه شود
- نام کامل، تخصص، مدارک، عضویت‌ها و شماره‌های حرفه‌ای verify شوند
- آدرس، تلفن، WhatsApp، ایمیل و ساعات مطب واقعی شوند
- تمام متن پزشکی توسط فرد مناسب review شود
- هیچ case قبل/بعد بدون رضایت مناسب منتشر نشود
- review ساختگی منتشر نشود
- Privacy/Cookie/Legal بر اساس وضعیت واقعی مطب و قانون محل فعالیت بازبینی شوند
- Analytics فقط با consent مناسب فعال شود
- Application Password و secretها rotate و production-safe شوند

دامنه نهایی پروژه: `https://drmahdavi-ent.com`
