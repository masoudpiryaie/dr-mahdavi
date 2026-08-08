# اتصال سایت به دامنه اصلی drmahdavi-ent.com

## معماری درست

دو بخش سایت باید جدا بمانند:

- WordPress/CMS: `https://cms.drmahdavi-ent.com`
- Frontend: `https://drmahdavi-ent.com`

دامنه `cms` را به Frontend منتقل نکنید. WordPress و REST API باید همچنان از همان subdomain در دسترس باشند.

## قبل از اتصال دامنه

1. پلاگین `drmahdavi-headless-core-v2.0.1.zip` را در WordPress نصب و فعال کنید.
2. پلاگین `drmahdavi-starter-content-importer-v1.1.0.zip` را نصب و فعال کنید.
3. در `Tools > Dr. Mahdavi Starter Content` روی `Import / Update Starter Content` بزنید.
4. در `Settings > General` اطلاعات واقعی Phone، WhatsApp، Email، Address و Hours را وارد کنید.
5. endpoint زیر باید پاسخ `status: ok` بدهد:

   `https://cms.drmahdavi-ent.com/wp-json/drmahdavi/v1/health`

## Environment تولید Frontend

این مقدارها را در محیط production تنظیم کنید:

```env
NEXT_PUBLIC_SITE_URL=https://drmahdavi-ent.com
NEXT_PUBLIC_DEFAULT_LOCALE=en
WORDPRESS_API_URL=https://cms.drmahdavi-ent.com
NEXT_PUBLIC_ENABLE_CHATBOT=false
NEXT_PUBLIC_ENABLE_ANALYTICS=false
```

برای revalidation یک secret قوی تولید کنید و همان مقدار را هم در `NEXT_REVALIDATE_SECRET` در Frontend و هم در WordPress > Settings > General > Dr. Mahdavi — Revalidate Secret قرار دهید. Frontend URL در WordPress باید `https://drmahdavi-ent.com` باشد.

## DNS

بعد از اینکه Frontend در Sites منتشر شد، دامنه `drmahdavi-ent.com` را به همان Site به عنوان Custom Domain اضافه کنید. سیستم مقدارهای DNS دقیق را برمی‌گرداند.

برای دامنه اصلی (apex) معمولاً رکوردهای A اختصاصی همان deployment داده می‌شوند. برای `www` معمولاً CNAME داده می‌شود. علاوه بر آن ممکن است validation record برای تأیید مالکیت و SSL داده شود. فقط مقدارهایی را وارد کنید که همان صفحه Custom Domain برای پروژه شما نشان می‌دهد؛ IP یا CNAME را از پروژه دیگر کپی نکنید.

در DNS provider:

1. رکوردهای قدیمی و متناقض `@` را که به Frontend قبلی اشاره می‌کنند بررسی کنید.
2. رکوردهای A/validation اعلام‌شده برای `drmahdavi-ent.com` را وارد کنید.
3. در صورت نیاز `www.drmahdavi-ent.com` را جدا اضافه و CNAME اعلام‌شده را تنظیم کنید.
4. رکورد `cms` را دست نزنید، چون WordPress روی آن قرار دارد.
5. صبر کنید وضعیت Custom Domain و SSL به Active برسد.

## تست بعد از اتصال

این مسیرها را باز کنید:

- `https://drmahdavi-ent.com/en`
- `https://drmahdavi-ent.com/fa`
- `https://drmahdavi-ent.com/ar`
- `https://drmahdavi-ent.com/en/services`
- `https://drmahdavi-ent.com/en/blog`
- `https://drmahdavi-ent.com/en/book-consultation`
- `https://drmahdavi-ent.com/sitemap.xml`
- `https://drmahdavi-ent.com/robots.txt`

فرم Contact و Consultation را هم یک‌بار با داده آزمایشی ارسال کنید و بررسی کنید رکورد در WordPress Admin ذخیره شده باشد.

## نکته‌های قبل از public launch

Importer برای ارائه پروژه، Doctor/Review/Before-After، contact settings و Privacy/Cookie/Legal نمایشی ایجاد می‌کند و آن‌ها را واضح به‌عنوان Demo مشخص می‌کند. قبل از انتشار عمومی، همه این موارد باید با پروفایل و عکس واقعی پزشک، اطلاعات تماس واقعی، Reviewهای تاییدشده، Before/Afterهای دارای مجوز و متن حقوقی نهایی جایگزین شوند.
