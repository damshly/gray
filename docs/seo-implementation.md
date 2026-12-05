# تنفيذ إصلاحات SEO — سجل التنفيذ

**الموقع:** https://mkreinigungrottweil.de
**التاريخ:** 2026-11-05
**مرجع التدقيق:** [docs/seo-audit.md](seo-audit.md)
**الحالة:** منفّذ ومُتحقَّق منه بالبناء والقياس

---

## 1. الخلاصة

نُفِّذت كل بنود التدقيق التي يمكن تنفيذها داخل المستودع دون اختلاق بيانات عميل. أهم تغيير: **الموقع صار قابلًا للفهرسة بالكامل** — كل المسارات الثمانية عشر ترجع `200` بعد أن كانت سبعة عشر منها ترجع `403`.

| المؤشر | قبل | بعد | الأداة |
|---|---|---|---|
| مسارات ترجع 200 | 1 / 18 | **18 / 18** | `curl` |
| LCP الصفحة الرئيسية (موبايل مُقيَّد فعليًا) | 7,884 مللي ث | **1,289 مللي ث** | Chrome CDP |
| LCP الرئيسية (Lighthouse محاكاة) | 17,107 مللي ث | **3,224 مللي ث** | Lighthouse 12 |
| LCP صفحات الخدمات (Lighthouse) | 7,500–11,200 مللي ث | **1,869–2,156 مللي ث** | Lighthouse 12 |
| Performance (رئيسية / داخلية) | 69 / 74 | **87 / 96–99** | Lighthouse 12 |
| Accessibility | 98 | **100** | Lighthouse 12 |
| وزن الصفحة | 3,766 KiB | **472 KiB** | Lighthouse 12 |
| حجم ما يُنشر | 44 MB | **14 MB** | `du` |
| صفحات فيها canonical | 0 / 18 | **18 / 18** | فحص آلي |
| صفحات فيها JSON-LD | 0 / 18 | **18 / 18** | فحص آلي |
| sitemap / robots | 404 | **200، 18 URL** | `curl` |

---

## 2. البنود المنفَّذة

### P0-1 — خطأ 403 على كل الصفحات الفرعية ✅

- `next.config.ts` أصبح يحتوي `trailingSlash: true`.
- النتيجة: كل مسار يُبنى كـ `route/index.html`، وهو ما يتوقعه خادم LiteSpeed.
- **تحقق:** كل المسارات الثمانية عشر + `robots.txt` + `sitemap.xml` ترجع `200` على خادم يحاكي تحليل المجلدات؛ والروابط الداخلية صارت موحّدة بصيغة `/kontakt/`.

### P0-2 — LCP بسبب إخفاء المحتوى عبر JavaScript ✅

- `components/ui/reveal.tsx`: لم يبقَ أي عنصر مخفيًا افتراضيًا. الإخفاء يُطبَّق فقط بعد hydration، وفقط على العناصر التي تبدأ **أسفل** الشاشة الأولى.
- `app/globals.css`: الحالة المخفية صارت مشروطة بـ `[data-pending="true"]` بدل `[data-reveal]` العام.
- **تحسين إضافي:** كل عمليات `Reveal` تُنسَّق عبر `requestAnimationFrame` واحد و`IntersectionObserver` واحد مشترك، بدل ~60 مراقبًا و60 قراءة تخطيط.
- **قياس مضبوط (نفس الشبكة والمعالج):** 7,884 → 1,289 مللي ث.

### P0-3 — حجب Googlebot/Bingbot على مستوى CDN ⚠️ خارج المستودع

- لا يمكن تنفيذه من الكود. يحتاج إعدادات hPanel (CDN → Security).
- **تحقق مطلوب من العميل:** Search Console → URL Inspection → Test live URL.
- تفاصيل التشخيص في [seo-audit.md](seo-audit.md#p0-3--googlebot-و-bingbot-يحصلان-على-403-من-الـ-cdn).

### P0-4 — robots.txt و sitemap.xml ✅

- `app/robots.ts` و`app/sitemap.ts` مع `export const dynamic = "force-static"` (بدونهما يفشل البناء مع `output: "export"`).
- sitemap: 18 عنوانًا، كلها بصيغة `/path/` مطابقة للـ canonical.
- **تحقق:** `node scripts/check-seo.mjs` يتأكد أن كل عنوان في sitemap له صفحة مبنية فعلًا.

### P1-1 — canonical ✅

- `config/seo.ts → pageMetadata()` يضبط canonical وOpen Graph وTwitter لكل صفحة من مصدر واحد.
- الصفحة الرئيسية تستخدم `absoluteTitle` لأن قالب العنوان لا ينطبق على نفس الـ segment.

### P1-2 — Impressum و Datenschutz فارغتان ⛔ يحتاج العميل

- لم يُختلَق أي نص قانوني. الصفحتان ما زالتا تقولان "Inhalt folgt in Kürze."، وهذا صادق.
- **مطلوب:** النص القانوني المعتمد (اسم قانوني، عنوان، سجل تجاري، ضريبة، مسؤول حماية البيانات).

### P1-3 — البيانات المنظمة ✅

- `lib/schema.ts`: `LocalBusiness` + `WebSite` في الجذر، و`BreadcrumbList` + `Service` لكل صفحة خدمة.
- `components/seo/json-ld.tsx` يهرّب `<` إلى `\u003c` كما توصي وثائق Next 16.
- **لم تُضف** `aggregateRating` أو `review` أو `openingHours` أو `priceRange` — لا توجد بيانات حقيقية لها.

### P1-4 — Open Graph ✅

- صورة 1200×630 لكل صفحة، مولّدة من صور الموقع نفسها عبر `scripts/build-social-images.mjs`.
- `og:type`, `og:locale=de_DE`, `twitter:card=summary_large_image` في كل الصفحات.

### P1-5 — القياس ✅ (جاهز، بانتظار المعرّفات)

- `components/analytics/google-analytics.tsx` يحمّل GA4 فقط عند وجود `NEXT_PUBLIC_GA_ID`.
- أحداث: `generate_lead` (نجاح النموذج)، `phone_click`, `email_click` (تفويض على كل الروابط).
- وسوم تحقق Search Console وBing عبر متغيرات البيئة.
- **مطلوب:** معرّف GA4 ورمز التحقق من العميل.

### P1-6 — أصول غير مستخدمة ومستندات مكشوفة ✅

- حُذف من `public/`: `trello/` و`sa/` و`services-1..3.jpg` و`logo1.png` و`logo21.png` و`MK.jpeg` (28.6 MB).
- مستندات العميل الثلاثة نُقلت إلى `docs/client-sources/` — محفوظة في المستودع، وغير منشورة.
- نسخة كاملة من كل ما حُذف محفوظة خارج المستودع في `/home/damshly/client-sources/mk-reinigung/archive-public/`.

### P1-7 — صور متجاوبة ✅

- `scripts/build-images.mjs` يولّد 45 نسخة WebP + `lib/image-manifest.json`.
- `components/ui/responsive-image.tsx` يستبدل `next/image` ويصدر `<picture>` مع `srcset`/`sizes`.
- أُعيد ضغط المصادر نفسها: `hero.jpg` 741 KB → 352 KB، `services/*` 6.8 MB → 1.6 MB، `about-team.png` 1.9 MB → 209 KB (JPEG).

### P1-8 — انحراف بين المنشور والمستودع ✅

- الأصول في المستودع صارت هي المُحسّنة، فالنشر القادم لن يُعيد التضخّم.
- ملاحظة: الصور الحيّة الآن مختلفة عن المستودع؛ بعد النشر تصبح النسخة المعتمدة هي نسخة المستودع.

### P2 — إصلاحات متوسطة ✅

| البند | الإجراء |
|---|---|
| تسلسل العناوين | عناوين التذييل `h4` → `h2`؛ تكرار `h3` في صفحة Leistungen → فقرة؛ بطاقات الخدمات `h4` → `h3` |
| صفحة 404 | `app/not-found.tsx` ألمانية كاملة، عنوان واحد، `noindex`، و`ErrorDocument 404` في `.htaccess` |
| favicon | `app/icon.png` 192×192 و`apple-icon.png` 180×180 و`favicon.ico` حقيقي متعدد المقاسات؛ حُذف الـ PNG المسمّى `.ico` |
| الكاش | `.htaccess`: سنة `immutable` للأصول المُبصّمة، 30 يومًا للصور، `must-revalidate` لـ HTML |
| ترويسات الأمان | HSTS، `X-Content-Type-Options`، `Referrer-Policy`، `Permissions-Policy`، `X-Frame-Options`, `Cross-Origin-Opener-Policy` |
| `.txt` المكرّرة | `Disallow: /*.txt$` في robots — **لم تُحجب في .htaccess** لأن Next 16 يستخدمها في prefetch التنقل |
| تنافس الكلمات | `glas-fassadenreinigung` → "Glas- & Fassadenreinigung", `grund-spezialreinigung` → "Grund- & Spezialreinigung" |
| الروابط الداخلية | الخدمات التسع مرتبطة مباشرة من قسم الخدمات في الرئيسية |

---

## 3. العناوين وفق معايير Ahrefs

طُبِّق دليل [Ahrefs — Title Tags](https://ahrefs.com/blog/title-tag-seo/): الكلمة المفتاحية أولًا، عرض أقل من 600 بكسل، طول 50–60 حرفًا، فريد لكل صفحة، وصيغة موحّدة (`–` داخل العنوان، ` | ` قبل العلامة).

**قياس فعلي بأبعاد Arial 20px (نفس ما يستخدمه Google في SERP):**

| الصفحة | العنوان | حروف | بكسل |
|---|---|---:|---:|
| الرئيسية | Reinigungsfirma Rottweil – Gebäudereinigung \| MK Reinigung | 58 | 553 |
| Leistungen | Reinigungsleistungen Rottweil – alle Bereiche \| MK Reinigung | 60 | 551 |
| Kontakt | Kontakt & unverbindliche Anfrage Rottweil \| MK Reinigung | 56 | 518 |
| Über uns | Über uns – Reinigungsfirma in Rottweil \| MK Reinigung | 53 | 491 |
| Unterhaltsreinigung | Unterhalts- & Gebäudereinigung Rottweil \| MK Reinigung | 54 | 509 |
| Treppenhaus | Treppenhausreinigung Rottweil – für Gewerbe \| MK Reinigung | 58 | 554 |
| Impressum | Impressum & Anbieterangaben – Rottweil \| MK Reinigung | 53 | 513 |
| Datenschutz | Datenschutzerklärung & Ihre Rechte – Rottweil \| MK Reinigung | 60 | 561 |

**لا يوجد عنوان واحد يتجاوز 600 بكسل** (أطولها 576)، ولا تكرار بين 18 عنوانًا.

**ما لم يُطبَّق عن قصد:** كلمات "Power Words" الدعائية (Proven/Garantiert/Exklusiv). سياسة العلامة في `PRODUCT.md` تمنع المبالغة، ولم يُثبت أي منها. عوّضنا ذلك بكلمات صادقة قابلة للتحقق: "unverbindlich"، "für Gewerbe"، "alle Bereiche".

---

## 4. الملفات

**جديدة:** `app/robots.ts`, `app/sitemap.ts`, `app/not-found.tsx`, `app/icon.png`, `app/apple-icon.png`,
`config/seo.ts`, `lib/schema.ts`, `lib/analytics.ts`, `lib/image-manifest.json`,
`components/seo/json-ld.tsx`, `components/analytics/google-analytics.tsx`,
`components/ui/responsive-image.tsx`, `public/.htaccess`, `public/favicon.ico`, `public/img/`,
`scripts/build-images.mjs`, `scripts/build-social-images.mjs`, `scripts/check-seo.mjs`,
`docs/client-sources/`, `.env.example`, `docs/seo-audit.md`

**معدّلة:** `next.config.ts`, `app/layout.tsx`, كل صفحات `app/**`, `app/globals.css`,
`components/{hero,navbar,footer,services,about,contact,ui}`, `config/{site,services}.ts`,
`types/index.ts`, `package.json`, `README.md`, `AGENTS.md`, `PRODUCT.md`, `.gitignore`

**محذوفة من `public/`:** 28.6 MB أصول غير مستخدمة + `app/favicon.ico` المعطوب

---

## 4.1 التحقق بعد النشر (2026-11-05)

نُشر البناء وتم فحص الإنتاج فعليًا:

| البند | النتيجة |
|---|---|
| كل المسارات الـ18 | **PASS** — `301` إلى صيغة الشرطة المائلة ثم `200` |
| `robots.txt` | **PASS** — 200 `text/plain` مع إشارة إلى sitemap |
| `sitemap.xml` | **PASS** — 200، 18 عنوانًا بصيغة `/path/` |
| `www` → النطاق الأساسي | **PASS** — 301 |
| `http` → `https` | **PASS** — 301 |
| صفحة 404 | **PASS** — ألمانية، رمز 404 صحيح، وكل المسارات الفرعية ترجعها |
| HSTS + ترويسات الأمان | **PASS** — مطبَّقة على 200 و404 معًا |
| `Cache-Control` للـ HTML | **PASS** — `public, max-age=0, must-revalidate` |
| canonical / OG / Twitter / JSON-LD | **PASS** — على كل صفحة مفحوصة |
| صور `srcset` وWebP | **PASS** — `hero` بثلاثة أحجام، والـ CDN يحوّل إلى WebP |
| `/api/.env` | **PASS** — 403 |
| نموذج التواصل | **PASS** — 405 على GET و400 على POST فارغ |
| الأصول المبنية | **PASS** — كل ملفات `_next` ترجع 200 |
| LCP في الإنتاج (Chrome حقيقي، 1.6 Mbps، 4x CPU) | **1.70 ث** — كان 7.88 ث |
| حجم النقل | **356 KiB** — كان 2,344 KiB |

**ملاحظة على Googlebot:** الطلبات التي تدّعي أنها Googlebot من شبكة عادية ترجع `403`. هذا سلوك متوقع: Hostinger يتحقق من محركات البحث عبر نطاقات IP وrDNS، والطلب المزوّر يفشل في التحقق. لا يمكن تأكيد وصول Googlebot الحقيقي من خارج Search Console — يُراجع في **GSC → Settings → Crawl stats** خلال 24–72 ساعة.

**ملاحظة على النطاق القديم:** `mkreinigungrottwei.com` (بدون `l` الأخير) ما زال مُدرجًا في فهرس Google بمحتوى قديم، ويظهر قبل النطاق الحالي في نتائج البحث عن الاسم. النطاق الآن **موقوف (parked)** عند Hostinger وبلا شهادة TLS. إن كان يملكه العميل، فالأفضل تحويله بـ 301 إلى `mkreinigungrottweil.de` لنقل إشارات العلامة.

---

## 5. ما يبقى خارج المستودع

| # | البند | المسؤول | كيف يُتحقق |
|---|---|---|---|
| 1 | حجب Googlebot/Bingbot في Hostinger CDN | العميل (hPanel) | GSC → URL Inspection → Test live URL |
| 2 | نص Impressum و Datenschutz القانوني | العميل / محامٍ | مراجعة قانونية قبل النشر |
| 3 | معرّف GA4 + رموز التحقق | العميل | بناء بـ `NEXT_PUBLIC_GA_ID` |
| 4 | Google Business Profile + مراجعات | العميل | ظهور في Local Pack |
| 5 | تأكيد العنوان `Neckarstraße 02` والهاتف والبريد | العميل | مطابقة NAP بين الموقع وGBP |
| 6 | سياسة أمان محتوى كاملة (CSP) | لاحقًا | تحتاج جرد السكربتات الخارجية أولًا |
| 7 | نقل `api/.env` خارج `public_html` | العميل | الخطوات أدناه |

### ملاحظة أمنية: ملف `api/.env`

ملف بيانات SMTP الحقيقي موجود في `public/api/.env`، أي أنه **يُنسخ داخل حزمة النشر**. هو محمي حاليًا بستجابة `403` (تحقق: `curl -I /api/.env` → 403) عبر `public/api/.htaccess`، لكن الأفضل ألا يسافر السر مع الحزمة أصلًا.

عُدِّل `public/api/config.php` ليقرأ `.env` من **خارج مجلد الموقع** أولًا:

```
/home/<account>/.env          ← يُفضَّل
/home/<account>/public_html/api/.env   ← لا يزال مدعومًا (احتياط)
```

الترقية الآمنة (بدون توقف النموذج):

1. أنشئ `.env` في المجلد الأعلى من `public_html` بنفس القيم.
2. تحقق أن النموذج ما زال يرسل.
3. عندها فقط احذف `public_html/api/.env`.
4. احذف الملف محليًا من `public/api/.env` حتى لا يدخل حزمة النشر التالية.

---

## 6. قائمة تحقق بعد النشر

```bash
# 1) كل المسارات
for p in / /leistungen/ /kontakt/ /ueber-uns/ /impressum/ /datenschutz/ \
         /leistungen/unterhalts-gebaeudereinigung/; do
  curl -s -o /dev/null -w "%{http_code} $p\n" "https://mkreinigungrottweil.de$p"
done

# 2) ملفات SEO
curl -s -o /dev/null -w "robots %{http_code} %{content_type}\n" https://mkreinigungrottweil.de/robots.txt
curl -s -o /dev/null -w "sitemap %{http_code}\n" https://mkreinigungrottweil.de/sitemap.xml

# 3) 404 ألمانية
curl -s https://mkreinigungrottweil.de/gibt-es-nicht | grep -o "<title>[^<]*</title>"

# 4) www → غير www
curl -sI https://www.mkreinigungrottweil.de/ | grep -iE "^HTTP|location"

# 5) Googlebot
curl -s -o /dev/null -w "%{http_code}\n" \
  -A "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" \
  https://mkreinigungrottweil.de/
```

**محليًا قبل النشر:**

```bash
pnpm verify        # next build + scripts/check-seo.mjs
pnpm lint
pnpm exec tsc --noEmit
```

---

## 7. الفحوص التي أُجريت

| الفحص | الأمر | النتيجة |
|---|---|---|
| بناء نظيف | `rm -rf .next out && pnpm build` | **PASS** — 24 مسارًا |
| بوابة SEO | `node scripts/check-seo.mjs` | **PASS** — 21 ملفًا، 18 عنوانًا فريدًا |
| ESLint | `npx eslint` | **PASS** — 0 أخطاء، 0 تحذيرات |
| TypeScript | `npx tsc --noEmit` | **PASS** |
| كل المسارات | `curl` × 20 | **PASS** — 200 |
| Lighthouse | 4 أنواع صفحات | **PASS** — a11y/bp/seo = 100 |
| روابط داخلية | بوابة SEO | **PASS** — 0 رابط مكسور |
| JSON-LD | بوابة SEO | **PASS** — صالح في كل صفحة |
| صور | Puppeteer + فحص `alt` | **PASS** — 0 صورة بلا `alt`، 0 صورة مكسورة |

**لم يُختبر:** سلوك `.htaccess` على LiteSpeed فعليًا (لا خادم Apache محلي). الملف مكتوب داخل `<IfModule>` بالكامل، ويستخدم فقط توجيهات مدعومة في LiteSpeed، لكن التحقق النهائي يكون بعد النشر عبر قائمة القسم 6.
