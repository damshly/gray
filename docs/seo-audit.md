# تدقيق SEO شامل — MK Reinigung Rottweil

> **حالة التنفيذ (2026-11-05):** جميع البنود القابلة للتنفيذ داخل المستودع نُفِّذت
> وتحقّقت بالبناء والقياس — انظر [docs/seo-implementation.md](seo-implementation.md).
> ما تبقّى خارج الكود: إعدادات CDN في Hostinger (P0-3)، النصوص القانونية (P1-2)،
> معرّفات GA4/GSC، وتأكيد بيانات الاتصال من العميل.
>
> هذا التقرير يبقى كما كُتب لحظة الفحص، كسجل لما كان عليه الموقع قبل الإصلاح.

**الموقع:** https://mkreinigungrottweil.de
**نوع التدقيق:** Technical SEO + On-Page + Performance + Local SEO + Data/Measurement
**تاريخ الفحص:** 2026-11-05
**الفرع:** `feature/next-php-mailer-contact` (شجرة العمل نظيفة قبل الفحص)
**نوع المهمة وقت الفحص:** تدقيق فقط (Report-only) — لم يُعدَّل أي كود منتج

---

## 1. الملخص التنفيذي

الموقع كان **غير قابل للفهرسة فعليًا** في وضعه وقت الفحص. السبب ليس مشكلة محتوى أو كلمات مفتاحية، بل أن **17 مسارًا من أصل 18 ترجع استجابة `403 Forbidden`**، بما فيها كل صفحات الخدمات والتواصل ومن نحن والصفحات القانونية. الصفحة الرئيسية هي الوحيدة التي تعمل.

النتيجة العملية: أي زائر يضغط على أي رابط في القائمة الرئيسية يصل إلى صفحة خطأ، وGoogle لا يستطيع الوصول إلى أي صفحة خدمة — أي أن الاستثمار في المحتوى والتصميم لا يصل إلى العميل إطلاقًا.

بالإضافة إلى ذلك، الموقع يفتقد الأساسيات التي تعتمدها الشركات العالمية كخط أساس: `robots.txt`، `sitemap.xml`، وسوم `canonical`، البيانات المنظمة (JSON-LD)، صور Open Graph، وأي أداة قياس.

### بطاقة التقييم

| المحور | الوزن | الدرجة | الملاحظة المختصرة |
|---|---:|---:|---|
| Technical SEO / قابلية الزحف | 30% | **2 / 10** | 403 على كل الصفحات الفرعية، لا robots، لا sitemap، لا canonical |
| المحتوى و On-Page | 20% | **6 / 10** | عناوين وأوصاف فريدة وجيدة، لكن استهداف الكلمات ضعيف وتعاني بعض الصفحات من التنافس الداخلي |
| الأداء و Core Web Vitals | 20% | **3 / 10** | LCP يصل إلى 17.1 ثانية على الموبايل بسبب إخفاء المحتوى عبر JS + صور ثقيلة |
| البيانات المنظمة | 10% | **0 / 10** | صفر بلوك JSON-LD في 19 صفحة |
| SEO المحلي | 10% | **3 / 10** | NAP موجود على الموقع، لكن لا LocalBusiness ولا ربط GBP ولا صفحات مناطق خدمة |
| الثقة والامتثال (E-E-A-T / Legal) | 5% | **2 / 10** | Impressum و Datenschutz فارغتان تمامًا |
| القياس والتحليلات | 5% | **0 / 10** | لا GA4 ولا Search Console ولا Bing |
| **الإجمالي المرجّح** | **100%** | **2.8 / 10** | **غير جاهز للإطلاق من ناحية SEO** |

### أهم ثلاث نتائج

1. **الصفحات الفرعية كلها 403** — عطل كامل يمنع الفهرسة ويحجب الزوار (P0).
2. **LCP = 17.1 ثانية على الموبايل** — المحتوى الأساسي مخفي حتى ينتهي تحميل JavaScript (P0).
3. **لا توجد بنية SEO أساسية** — robots، sitemap، canonical، JSON-LD، OG images، قياس (P0/P1).

---

## 2. نطاق الفحص والمنهجية

### ما تم التحقق منه فعليًا

| الطريقة | الأداة | ما قاسته |
|---|---|---|
| فحص الاستجابات الحية | `curl` مع 6 User-Agents مختلفة | أكواد HTTP، التحويلات، الترويسات، robots، sitemap |
| فحص البناء | Lighthouse 12.8.2 (Chrome headless) | الأداء، الوصولية، الممارسات، SEO التقني |
| قياس مباشر | Puppeteer + CDP مع شبكة مُقيَّدة (1.6 Mbps / 4x CPU) | LCP، FCP، TTFB، حجم النقل، الطلبات |
| تحليل ثابت | سكربتات Python على `out/` | 19 صفحة: العناوين، الأوصاف، H1، alt، الروابط الداخلية، الأصول |
| تحليل السجل | `curl` + مقارنة MD5 والأبعاد | تباين ما هو منشور عمّا في المستودع |
| تحليل مُنافسين | بحث SearXNG (Brave / Google CSE) | تكوين SERP لـ "Reinigungsfirma Rottweil" |

### قيود يجب توضيحها

- **Google Search Console غير متاح** — لا يمكن تأكيد عدد الصفحات المفهرسة، ولا فحص "Live Test" لحالة Googlebot.
- **بيانات CrUX الميدانية غير متاحة** — الموقع لا يملك حركة كافية، لذلك كل أرقام Core Web Vitals هنا **مخبرية (Lab)** وليست من مستخدمين حقيقيين.
- **لا وصول لأدوات الروابط الخلفية** (Ahrefs/Semrush) — تحليل السلطة النطاقية وBacklinks غير مشمول.
- **قياس الأداء أُجري على بناء محلي مطابق للمستودع**، لأن الصفحات الفرعية في الإنتاج ترجع 403. الصفحة الرئيسية قيست في الإنتاج أيضًا.
- نتائج Lighthouse على بيئة محلية قد تختلف قليلًا عن الإنتاج بسبب CDN (انظر القسم 6.3).

---

## 3. النتائج الحرجة (P0 — تمنع تحقيق الهدف)

### P0-1 — جميع الصفحات الفرعية ترجع 403 Forbidden

**الدليل (إنتاج مباشر):**

```
/kontakt                                              → 301 → /kontakt/        → 403
/leistungen                                           → 301 → /leistungen/     → 403
/leistungen/unterhalts-gebaeudereinigung              → 301 → …/             → 403
/leistungen/…/buero-praxisreinigung                   → 301 → …/             → 403
/ueber-uns, /impressum, /datenschutz                  → 301 → …/             → 403
/                                                     → 200 (تعمل)
```

تم اختبار `/leistungen/` بأربعة User-Agents (curl، Chrome، Googlebot، Bingbot) — **403 في جميعها**. هذا ليس حجبًا لبوتات، بل عطل بنيوي يصيب كل زائر.

**السبب الجذري (مُتحقَّق منه):**

- `next.config.ts:4` يستخدم `output: "export"` بدون `trailingSlash`.
- Next.js يُنتج `out/leistungen.html` (ملف مسطّح)، ويُنشئ في الوقت نفسه مجلد `out/leistungen/` لأن Next 16 يكتب بداخله ملفات `__next.*.txt`.
- المجلد موجود (`dir_exists=yes`) لكن بدون `index.html` → خادم LiteSpeed على Hostinger يحوّل `/leistungen` إلى `/leistungen/` لأن المجلد قائم، ثم يرفض سرد المجلد فيُرجع 403.
- التحقق: كل المجلدات (`kontakt`, `leistungen`, `ueber-uns`, `impressum`, `datenschutz`) موجودة، و**لا يحتوي أي منها على `index.html`**.

**الأثر:** 17 من 18 مسارًا غير قابلة للوصول (الصفحة الرئيسية وحدها تعمل). لا فهرسة، لا تحويلات، لا صفحات خدمات.

**الحل — تم التحقق منه عمليًا:**

إضافة `trailingSlash: true` إلى `next.config.ts`. أُعيد البناء في بيئة معزولة وتم التأكد من الناتج:

```
out/kontakt/index.html                                  ✅
out/leistungen/index.html                               ✅
out/leistungen/unterhalts-gebaeudereinigung/index.html   ✅
out/leistungen/…/buero-praxisreinigung/index.html        ✅
```

وجميع المسارات ترجع `200` لمّا خُدم البناء على خادم يحاكي تحليل المجلدات. كما أن الروابط الداخلية تصبح متسقة تلقائيًا (`/kontakt/`, `/leistungen/`) بدلًا من اختلاط الأشكال.

**معيار القبول:** `curl -I` على المسارات الـ18 كلها يرجع `200` بعد النشر، وGoogle Search Console Live Test ينجح لصفحة خدمة واحدة على الأقل.

---

### P0-2 — المحتوى الأساسي (Above the Fold) مخفي حتى ينتهي JavaScript

**الدليل المخبري:**

Lighthouse موبايل على الصفحة الرئيسية:

| المقياس | القيمة | الحد الموصى به |
|---|---:|---|
| **LCP** | **17.1 ث** | ≤ 2.5 ث |
| TTI | 17.6 ث | — |
| Performance Score | 69 | ≥ 90 |
| TBT | 200 مللي ث | ≤ 200 |
| CLS | 0 | ≤ 0.1 |
| وزن الصفحة | 3,766 KiB | < 1,600 KiB |

**تجربة مضبوطة (A/B) لإثبات السبب:** أُعيد قياس الصفحة نفسها بشبكة حقيقية مقيّدة (1.6 Mbps، 4x CPU)، بتغيير واحد فقط: تعطيل إخفاء عناصر `Reveal`.

| الحالة | LCP | FCP |
|---|---:|---:|
| الوضع الحالي | **7,884 مللي ث** | 2,480 مللي ث |
| بعد تعطيل `Reveal` | **2,752 مللي ث** | 2,476 مللي ث |
| **التحسّن** | **−65%** | — |

**السبب الجذري:**

- `app/globals.css:118` — `html[data-motion="on"] [data-reveal] { opacity: 0; ... }`
- `components/ui/reveal.tsx:42-51` — `data-revealed="true"` لا يُضبط إلا بعد hydration عبر `useEffect` + `IntersectionObserver`.

النتيجة: عنوان `H1` — وهو عنصر LCP نفسه (مؤكد من تقرير Lighthouse: `page-0-H1`) — يبقى شفافًا حتى ينتهي تحميل وتنفيذ JavaScript. أي أن **العنوان الرئيسي غير مرئي في أول 2.5 ثانية**، ثم يظهر متأخرًا.

**الأثر المزدوج:** (أ) Core Web Vitals سيئة؛ (ب) المحتوى الأساسي معتمد على JS — وهو ما تعتبره Google "محتوى غير معروض فورًا" وقد يؤثر على التقييم.

**الحلول المقترحة (بالترتيب):**

1. **الأفضل والأبسط:** لا تُخفِ عناصر Above the Fold إطلاقًا. طبّق `Reveal` فقط على الأقسام أسفل الشاشة الأولى (`IntersectionObserver` مع تجاهل أول شاشة).
2. إن أردت الاحتفاظ بالحركة: استخدم CSS خالصًا (`@keyframes` + `animation-fill-mode: both`) بحيث تعمل الحركة عند الرسم الأول دون انتظار hydration.
3. بديل آمن: `opacity` تبدأ من `1` ويُحرَّك `transform` فقط.

**معيار القبول:** LCP ≤ 2.5 ث على موبايل مُقيَّد (Slow 4G / 4x CPU)، و`H1` مرئي في HTML/CSS دون JS.

---

### P0-3 — Googlebot و Bingbot يحصلان على 403 من الـ CDN

**الدليل:**

| User-Agent | النتيجة |
|---|---|
| `Googlebot/2.1` | **403** |
| `Googlebot-Mobile` (Nexus 5X) | **403** |
| `Bingbot/2.0` | **403** |
| `YandexBot/3.0` | 200 |
| `AhrefsBot/7.0` | 200 |
| Chrome عادي | 200 |
| بدون User-Agent | 200 |

استجابة 403 تحمل ترويسة `x-hcdn-request-id` → الحجب يحدث في طبقة **Hostinger CDN**، لا في الموقع.

**تفسير مهم يجب عدم إغفاله:** Hostinger يتحقق تلقائيًا من نطاقات IP الخاصة بمحركات البحث. طلب Googlebot من شبكة عادية (غير Google) غالبًا يُرفض لأنه **غير موثَّق**، وليس لأن Googlebot الحقيقي محجوب. القرينة المؤيدة: الصفحة الرئيسية **مفهرسة فعلًا** في Google (ظهرت في بحث `site:mkreinigungrottweil.de`).

**لذلك التصنيف: خطر مرتفع يحتاج تأكيدًا، وليس تأكيدًا نهائيًا.**

**الإجراء المطلوب الآن:**

1. في Google Search Console → **URL Inspection** → أدخل الصفحة الرئيسية → **Test live URL**. إذا ظهر 403 → عطل حرج مؤكد.
2. راجع في hPanel: **Website → Performance → CDN → Security**:
   - حالة **Under Attack mode** (يجب أن تكون مُطفأة إلا أثناء هجوم فعلي).
   - قواعد **Bot blocking** — تأكد أن Googlebot/Bingbot غير محجوبين صراحة.
   - **Country blocking** — حجب الولايات المتحدة يحجب Googlebot فعليًا.
3. أعد الاختبار عبر Bing Webmaster Tools → URL Inspection.

**مرجع الحل:** Hostinger — *CDN: Search engine crawlers and SEO*.

---

### P0-4 — لا يوجد `robots.txt` ولا `sitemap.xml`

**الدليل:**

```
/robots.txt    → 404 (يرجع صفحة HTML من Hostinger، بنوع text/html وليس text/plain)
/sitemap.xml   → 404
/sitemap_index.xml → 404
/manifest.webmanifest → 404
```

**الأثر:** اكتشاف الصفحات يعتمد كليًا على الروابط الداخلية؛ ولا توجد وسيلة لإبلاغ Google بالصفحات المهمة أو بأولوية الزحف. كما أن 404 على `robots.txt` يجعل حالة الزحف "غير معروفة" لدى Googlebot.

**الحل — تم اختباره عمليًا في هذا الإصدار من Next:**

استخدام اصطلاحات App Router المدمجة (`app/robots.ts` و`app/sitemap.ts`) يعمل، **لكن بشروط اكتُشفت أثناء التجربة** ويجب الالتزام بها:

1. **يجب إضافة `export const dynamic = "force-static";`** في كلا الملفين. بدونه يفشل البناء بالكامل مع `output: "export"` بالرسالة:
   ```
   Error: export const dynamic = "force-static"/export const revalidate not configured
   on route "/sitemap.xml" with "output: export".
   ```
2. **يجب إضافة `/` في نهاية كل عنوان داخل sitemap** عند استخدام `trailingSlash: true`، وإلا أعلن الملف عن عناوين بلا شرطة مائلة تُحوَّل بـ 301 — أي إشارات متناقضة.
3. `robots.ts` يجب أن يستثني `/api/` و`/trello/` و`/sa/`.

النتيجة المتحققة بعد البناء:

```
out/robots.txt   → 163 bytes, User-Agent: *, Sitemap + Host
out/sitemap.xml  → 18 <url>, XML صالح
```

**معيار القبول:** `/robots.txt` يرجع `200` و`text/plain` (لا HTML)، و`/sitemap.xml` يرجع `200` مع 18 `<url>` كلها بصيغة `/path/` ومنتهية بشرطة مائلة.

---

## 4. النتائج العالية (P1)

### P1-1 — لا يوجد وسم `canonical` في أي صفحة

**الدليل:** فحص كل صفحات `out/` — عدد وسوم `rel="canonical"` = **صفر**.

النتيجة أن كل صفحة متاحة بأشكال متعددة:

```
/leistungen          → 301 → /leistungen/   → 403
/leistungen.html     → 200
/leistungen.txt      → 200   (Next 16 يُنتج نسخة نصية لكل صفحة)
/__next._full.txt    → 200
/index.txt           → 200
```

بدون canonical، وأيضًا مع وجود `www` و`non-www` يخدمان محتوى متطابقًا (MD5 متطابق: `c7c43eff…`)، هناك **6 أشكال URL لنفس المحتوى**. هذا تشتيت لإشارات الترتيب وارتفاع خطر المحتوى المكرر.

**الحل:** ضبط `alternates.canonical` في `metadata` لكل صفحة (والأفضل عبر `title.template` + canonical مركزي في `layout.tsx` مع تجاوز عند الحاجة)، بالإضافة إلى تحويل 301 من `www` إلى النطاق الأساسي (أو العكس) عبر `.htaccess`.

---

### P1-2 — صفحات Impressum و Datenschutz فارغة

**الدليل:**

```
app/impressum/page.tsx:62     → "Inhalt folgt in Kürze."
app/datenschutz/page.tsx:62   → "Inhalt folgt in Kürze."
```

عدد الكلمات في كل صفحة: **91 كلمة** (معظمها تنقّل وتذييل).

**الأثر — ثلاثي:**

1. **قانوني:** Impressum إلزامي في ألمانيا (DDG §5) وDatenschutz إلزامي وفق GDPR. غيابهما مخاطرة قانونية حقيقية على العميل.
2. **الثقة (E-E-A-T):** Google وتقييم المستخدم لأي شركة خدمات محلية يعتمدان على وجود هوية قانونية واضحة.
3. **وظيفي:** نموذج التواصل يطلب موافقة على "Datenschutzerklärung" غير موجودة — الموافقة بلا أساس.

**الحل:** الحصول على النص القانوني المعتمد من العميل (اسم الشركة القانوني، العنوان، الهاتف، البريد، رقم السجل التجاري، الضريبة، مسؤول حماية البيانات). لا يجوز صياغة هذه البيانات تخمينًا.

---

### P1-3 — صفر بيانات منظمة (JSON-LD)

**الدليل:** فحص 19 صفحة → `application/ld+json` = **0**.

الموقع يفتقد الحد الأدنى الذي تتوقعه Google لفهم نشاط محلي:

| النوع | الصفحة | الغرض |
|---|---|---|
| `LocalBusiness` | الرئيسية (أو كل الصفحات) | الاسم، العنوان، الهاتف، `areaServed`، `openingHours`, `priceRange` |
| `BreadcrumbList` | كل صفحة داخلية | مسار التنقل في نتائج البحث بدل رابط خام |
| `Service` | صفحات الخدمات التسع + الثلاث | وصف الخدمة و`provider` و`areaServed` |
| `WebSite` | الرئيسية | `name` + `url` (و`potentialAction` عند توفر بحث) |
| `Organization` | الرئيسية | الشعار، `sameAs` (ملفات التواصل الاجتماعي إن وُجدت) |

**ملاحظة دقيقة:** لا يوجد نوع في schema.org اسمه `CleaningService` — استخدامه يُنتج بيانات غير صالحة. النوع الصحيح هو `LocalBusiness` (أو `ProfessionalService`).

**تحذير:** لا تُضاف `aggregateRating` أو `review` إلا إذا كانت تقييمات حقيقية ظاهرة على الصفحة — وإلا فهي مخالفة صريحة لإرشادات Google وقد تُسبب إجراءً يدويًا.

---

### P1-4 — صور Open Graph ناقصة أو غير صالحة

**الدليل:**

| الصفحة | og:image | og:type | og:locale | twitter:card |
|---|---|---|---|---|
| الرئيسية | ❌ | ❌ | ❌ | ❌ (لا شيء) |
| Leistungen | ❌ | ❌ | ❌ | `summary` |
| Kontakt | ❌ | ❌ | ❌ | `summary` |
| Über uns | ❌ | ❌ | ❌ | `summary` |
| Impressum / Datenschutz | ❌ | ❌ | ❌ | ❌ |
| صفحات الخدمات | ✅ | ❌ | ❌ | `summary_large_image` |

وحتى حيث توجد `og:image`، فهي تشير إلى صور بأبعاد **~1100×980** — أقل من العرض الموصى به (1200px) وبأبعاد غير مناسبة (1.12:1 بدل 1.91:1 لـ `summary_large_image`).

**الأثر:** أي مشاركة للموقع على WhatsApp أو LinkedIn أو Facebook — وهي قنوات رئيسية للشركات المحلية — تظهر بلا صورة أو بصورة مقصوصة سيئة.

**الحل:** صورة OG واحدة مُحضّرة بـ 1200×630 لكل صفحة رئيسية (أو صورة العلامة الافتراضية + صورة خاصة لكل خدمة)، مع `og:type=website`, `og:locale=de_DE`.

---

### P1-5 — لا يوجد أي قياس (No Analytics / No Search Console)

**الدليل:** لا يوجد أي أثر لـ `gtag`, `googletagmanager`, Plausible, Matomo, Clarity، ولا وسوم تحقق `google-site-verification` أو `msvalidate.01`.

**الأثر:** لا يمكن معرفة عدد الزوار، ولا الصفحات التي تحوّل، ولا الكلمات التي تجلب زيارات، ولا اكتشاف انحدار الفهرسة. أي تحسين بعد اليوم سيكون بلا قياس — وهذا يخالف أبسط معايير إدارة SEO المؤسسي.

**الحل:** GA4 + Google Search Console + Bing Webmaster Tools، مع تفعيل أحداث التحويل (إرسال النموذج، النقر على الهاتف، النقر على البريد).

---

### P1-6 — 28.6 MB من أصول غير مستخدمة منشورة علنًا (بما فيها مستندات العميل)

**الدليل (إنتاج مباشر):**

| الأصل | الحجم | مستخدم؟ |
|---|---:|---|
| `public/trello/` | 14.0 MB | ❌ (سكرينشوتات ومسودات) |
| `public/sa/` | 7.8 MB | ❌ |
| `services-1.jpg` + `services-2.jpg` + `services-3.jpg` | 6.0 MB | ❌ |
| `logo1.png`, `logo21.png`, `MK.jpeg` | 1.2 MB | ❌ |

**والأهم — ملفات العميل الأصلية متاحة للتحميل العام:**

```
/trello/New%20Service_1.docx  → 200, 307 KB
/trello/New%20Service-2.docx  → 200, 222 KB
/trello/New%20Service-3.docx  → 200, 223 KB
```

هذه مسودات محتوى العميل الداخلية — تسريب غير مقصود، وأيضًا محتوى مكرر محتمل في نظر محركات البحث.

**بالإضافة:** كل أصول `public/` تُنسخ إلى جذر الموقع عند `output: export`. الحجم الكلي المنشور **44 MB**، منه ~28.6 MB لا يخدم أي صفحة.

**الحل:** نقل الأصول غير المستخدمة خارج `public/`، وحذف مجلدات `trello` و`sa` من النشر، وإضافة `.htaccess` يحجب `*.docx` و`/trello/` و`/sa/`.

---

### P1-7 — الصور لا تستفيد من `next/image` إطلاقًا

**الدليل:**

- `next.config.ts` يضبط `images.unoptimized: true` (ضروري مع `output: export`).
- عدد مرات ظهور `srcset` في HTML المبني: **0**.
- النتيجة: كل `sizes` في الكود بلا أثر، ويُحمَّل ملف واحد بأقصى أبعاد لكل الأجهزة.

أحجام المصدر في المستودع:

| الملف | الأبعاد | الحجم |
|---|---|---:|
| `hero.jpg` | 4592 × 3056 | 741 KB |
| `about-team.png` | 1536 × 1024 | 1,902 KB |
| `services-1.jpg` | — | 2,082 KB |
| `services/*.jpeg` (12 صورة) | ~1100 × 976 | 514–663 KB لكل صورة |
| `logo.png` | 764 × 327 | 115 KB |

**تخفيف جزئي موجود:** CDN الخاص بـ Hostinger يحوّل تلقائيًا إلى WebP عند الطلب:

| الأصل | JPEG/PNG | WebP عبر CDN |
|---|---:|---:|
| `hero.jpg` | 199 KB | 112 KB |
| `logo.png` | 99 KB | 37 KB |
| `services/…jpeg` | 125 KB | 66 KB |
| `about-team.png` | 1,807 KB | 117 KB |

هذا جيد، لكنه **لا يعوّض غياب `srcset`**: الصورة نفسها تُرسل بكامل أبعادها لكل جهاز.

**الحل:** توليد نسخ مُحسّنة مسبقًا (WebP/AVIF بأحجام 640/1024/1600) وربطها عبر `srcset`/`sizes` يدويًا، أو استخدام مكوّن صورة بسيط يدعم `srcset` مع `output: export`.

---

### P1-8 — انحراف بين ما هو منشور وما في المستودع

**الدليل:** HTML الموقع المنشور مطابق بايت-ببايت لبناء المستودع (MD5: `c7c43eff…`)، لكن **الصور مختلفة تمامًا**:

| الملف | الإنتاج | المستودع | الفرق |
|---|---:|---:|---:|
| `hero.jpg` | 199 KB (1600×1065) | 758 KB (4592×3056) | 3.8× |
| `services-1.jpg` | 190 KB | 2,082 KB | **11×** |
| `services/Unterhalts-Gebäudereinigung.jpeg` | 125 KB | 537 KB | 4.3× |
| `about-team.png` | 1,807 KB | 1,947 KB | 1.08× |
| `logo.png` | 99 KB | 118 KB | 1.2× |

**الأثر:** النشر القادم من هذا المستودع سيضخّم وزن الصفحة بشكل كبير ويُعيد تدهور LCP. ما هو حي الآن أفضل مما سيُنشر غدًا — وهذا خطر تشغيلي حقيقي.

**الحل:** اعتماد أصول البناء كنسخة وحيدة من الحقيقة (إمّا بإدخال الصور المُحسّنة إلى المستودع، أو بإضافة خطوة تحسين صور آلية في سكربت النشر)، وتوثيق ذلك.

---

## 5. النتائج المتوسطة (P2)

### P2-1 — تسلسل العناوين غير صحيح (Heading Order)

كل الصفحات تُخفّق في تدقيق `heading-order` (Accessibility = 98 وليس 100):

- `components/footer/index.tsx:53,73,93` — عناوين `h4` ("Navigation"، "Leistungen"، "Kontakt") تأتي بعد `h2` مباشرة، وتقفز فوق `h3`.
- صفحة Kontakt: التسلسل `h1 → h2 → h3 → h2 → h4` (قفزة من h2 إلى h4).
- صفحة Leistungen: عنوان `h3` مكرر ثلاث مرات بنفس النص "Leistungen im Überblick".
- صفحة الخدمات: `h2` واحد داخل `aside` (Hauptleistung) يسبق محتوى الصفحة الرئيسي — ترتيب دلالي غير مثالي.

**الحل:** تحويل عناوين التذييل إلى `h2` (أو `p` مع `role`) لأنها عناوين تنقّل لا محتوى؛ وتصحيح تسلسل Kontakt؛ وتفريد نصوص العناوين المكررة.

### P2-2 — صفحة 404 غير صالحة وغير مستخدمة

- `out/404.html` يحتوي **وسمي `<title>`** في آن واحد: `"404: This page could not be found."` ثم `"Reinigungsfirma Rottweil | MK Reinigung"`.
- النص إنجليزي في موقع ألماني بالكامل.
- فعليًا، Hostinger **لا يقدّم** صفحة 404 الخاصة بالموقع: أي رابط غير موجود يرجع صفحة Hostinger الإنجليزية `"This Page Does Not Exist"` (4511 بايت).

**الحل:** إنشاء `app/not-found.tsx` مخصّص بالألمانية، وإضافة `.htaccess` بـ `ErrorDocument 404 /404.html`.

### P2-3 — الأيقونة (favicon) غير صالحة تقنيًا

`app/favicon.ico` ليس ملف ICO بل **PNG بعرض 764×327** — أي شعار أفقي وليس أيقونة مربعة. والحجم 86 KB. والمتصفح يستلمه بوسم `sizes="764x327"`.

**الأثر:** Google يعرض الأيقونة في نتائج البحث على الموبايل؛ الشعار العريض سيظهر مشوّهًا أو مقصوصًا. كذلك لا يوجد `apple-touch-icon`.

**الحل:** توليد `icon.png` مربّع 512×512 و`apple-icon.png` 180×180 و`favicon.ico` حقيقي متعدد الأحجام.

### P2-4 — سياسة تخزين مؤقت ضعيفة

| النوع | الترويسة الحالية | المطلوب |
|---|---|---|
| أصول مُبصّمة (`/_next/static/*`) | `public, max-age=604800` (7 أيام) | `public, max-age=31536000, immutable` |
| HTML | **لا توجد `Cache-Control` إطلاقًا** | `public, max-age=0, must-revalidate` |
| الصور | `public, max-age=604800` | سنة واحدة للأصول الثابتة |

### P2-5 — ترويسات أمان ناقصة

الموجود: `content-security-policy: upgrade-insecure-requests` فقط.

المفقود: `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`.

هذه ليست ترويسات SEO مباشرة، لكنها جزء من تقييم الثقة والجودة الذي تعتمده تدقيقات المؤسسات، وHSTS تحديدًا يمنع هجمات downgrade.

### P2-6 — نسخ `.txt` من كل صفحة منشورة علنًا

Next 16 يُنشئ لكل مسار ملفات `index.txt` و`__next._full.txt` و`__next._tree.txt`، وهي متاحة للعامة:

```
/index.txt                 → 200, text/plain, 117,841 bytes
/leistungen.txt            → 200, text/plain,  79,629 bytes
/__next._full.txt          → 200
/__next._tree.txt          → 200
```

هذه نسخ نصية كاملة من المحتوى — محتوى مكرر في نظر الزاحف، وليست ملفات `robots.txt`/`sitemap` قياسية.

**الحل:** حجبها في `.htaccess`:
```apache
RewriteRule ^(.*)\.txt$ - [R=404,L]
RewriteRule ^__next\. - [R=404,L]
```
(مع استثناء `robots.txt`.)

### P2-7 — استراتيجية الكلمات المفتاحية والتنافس الداخلي

العناوين والأوصاف **فريدة وضمن الطول المناسب** (31–61 حرفًا للعناوين، 47–164 للأوصاف في الصفحات الفعلية) — وهذا جيد. لكن:

| الصفحة | Title | H1 | الملاحظة |
|---|---|---|---|
| `/leistungen` | Reinigungsleistungen Rottweil | "Unsere Leistungen im Überblick" | H1 بلا كلمة مفتاحية ولا "Rottweil" |
| `/leistungen/glas-fassadenreinigung` | **Glas- & Fensterreinigung** Rottweil | Glas- & Fassadenreinigung in Rottweil | تنافس مع الابن |
| `/leistungen/glas-fassadenreinigung/fenster-glasreinigung` | **Fenster- & Glasreinigung** Rottweil | Fenster- & Glasreinigung in Rottweil | نفس الكلمتين بترتيب مختلف |
| `/leistungen/grund-spezialreinigung` | **Grundreinigung & Baureinigung** Rottweil | Grund- & Spezialreinigung in Rottweil | تنافس مع الابن |
| `/leistungen/grund-spezialreinigung/bauendreinigung` | **Bau- & Bauendreinigung** Rottweil | Bau- & Bauendreinigung in Rottweil | تداخل مباشر |

**الأثر:** صفحتان تستهدفان نفس النية بنفس الكلمات → Google يختار واحدة ويُهمل الأخرى، وتتشتت الإشارات.

**الحل:** إعادة توزيع النية:
- صفحة الفئة `glas-fassadenreinigung` → "Glas- & Fassadenreinigung Rottweil" (الفئة).
- الابن → "Fensterreinigung Rottweil" (الخدمة المحددة).
- الفئة `grund-spezialreinigung` → "Grund- & Spezialreinigung Rottweil".
- الابن → "Baureinigung Rottweil" أو "Bauendreinigung Rottweil".

### P2-8 — التوزيع الداخلي للروابط

| الصفحة | عدد الروابط الواردة |
|---|---:|
| `/kontakt` | 89 |
| `/leistungen` | 59 |
| `/` | 55 |
| `/ueber-uns` | 38 |
| صفحات الفئات الثلاث | 33 لكل |
| **صفحات الخدمات التسع** | **5 فقط لكل** |

صفحات الخدمات التسع — وهي التي تستهدف النية الشرائية الأدق — تقع على عمق 3 نقرات ولها أقل عدد روابط واردة. لا يوجد رابط مباشر من الصفحة الرئيسية إلى أي خدمة فرعية.

**الحل:** إضافة قسم على الرئيسية يعرض الخدمات التسع مباشرة (أو على الأقل 6 منها)، وتقوية الروابط السياقية من صفحات الفئات.

### P2-9 — واجهة PHP مكشوفة داخل موقع ثابت

`public/api/send-email.php` يُرجع `405` على `GET` و`400` على `POST` بمحتوى JSON — أي أنه **يعمل فعليًا** على الاستضافة. الملفات الحساسة محمية جيدًا (`.env` و`config.php` يرجعان 403 بفضل `public/api/.htaccess`)، لكن:

- نهاية نقطة بريد حيّة على موقع ثابت تزيد سطح الهجوم (سبام، استغلال).
- لا يوجد تحقق CAPTCHA أو حدّ للمعدل ظاهر.
- لا توجد أي إشارة إلى معالجة GDPR في مسار البريد.

**الحل:** حدّد معدل الطلبات، وفعّل CAPTCHA خفيفًا، ووثّق مسار البيانات في Datenschutz.

---

## 6. الأداء و Core Web Vitals — التفصيل

### 6.1 النتائج المخبرية (بناء المستودع)

| الصفحة | Perf | A11y | BP | SEO | LCP | CLS | TBT | الوزن |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| الرئيسية (موبايل) | 69 | 98 | 100 | 100 | **17.1 ث** | 0 | 200 مللي | 3,766 KiB |
| الخدمات (موبايل) | 74 | 98 | 100 | 100 | **7.5 ث** | 0 | 80 مللي | 1,201 KiB |
| صفحة خدمة (موبايل) | 74 | 98 | 100 | 100 | **11.2 ث** | 0 | 70 مللي | 3,454 KiB |
| التواصل (موبايل) | 76 | 98 | 100 | 100 | **6.9 ث** | 0 | 70 مللي | 1,457 KiB |
| الرئيسية (ديسكتوب) | 83 | 98 | 100 | 100 | 3.0 ث | 0 | 60 مللي | 3,809 KiB |

> **تنبيه مهم:** درجة `SEO = 100` في Lighthouse **لا تعني أن الموقع سليم من SEO**. Lighthouse يفحص فقط: title، meta description، قابلية الزحف الأساسية، أحجام الخطوط، lang، ونص الروابط. **لا يفحص** canonical، sitemap، robots، JSON-LD، hreflang، أو المحتوى. الدرجة 100 هنا مضلّلة تمامًا أمام 403 وغياب sitemap.

### 6.2 أكبر فرص التوفير (Lighthouse)

| الفرصة | التوفير المقدّر |
|---|---:|
| صيغ صور حديثة | 1,825 KiB |
| تحسين ترميز الصور | 1,126 KiB |
| تحجيم الصور حسب العرض | 1,387 KiB |
| JavaScript غير مستخدم | 158 KiB |
| JavaScript قديم (legacy) | 43 KiB |
| حجم DOM | 1,287 عنصرًا (الحد الموصى < 800) |

### 6.3 فرق الإنتاج مقابل البناء المحلي

قياس مباشر على الصفحة الرئيسية في الإنتاج (نفس السكربت والشروط):

| المقياس | الإنتاج | البناء المحلي |
|---|---:|---:|
| TTFB | 776 مللي | 3 مللي |
| FCP | 2,016 مللي | 2,480 مللي |
| LCP | 3,772 مللي | 7,884 مللي |
| إجمالي النقل | 400 KB | 2,344 KB |

الإنتاج أخف بفضل تحويل CDN التلقائي إلى WebP. **لكن** هذا لا يحل مشكلة P0-2: عنصر LCP لا يزال `H1` ويظهر متأخرًا بعد JS (2,308 مللي للأيقونة → 3,772 مللي للعنوان).

### 6.4 ما يجب استهدافه

| المقياس | الحالي | الهدف |
|---|---:|---:|
| LCP (موبايل) | 17.1 ث | **≤ 2.5 ث** |
| INP | غير متاح | ≤ 200 مللي |
| CLS | 0 ✅ | ≤ 0.1 |
| TTFB | 776 مللي | ≤ 800 مللي ✅ |
| وزن الصفحة | 3,766 KiB | ≤ 1,600 KiB |
| Performance Score | 69 | **≥ 90** |

---

## 7. SEO المحلي (Local SEO)

### الموجود ✅
- `lang="de"` صحيح، المحتوى ألماني بالكامل.
- NAP ظاهر في التذييل وصفحة التواصل (اسم، عنوان، هاتف، بريد).
- خريطة OpenStreetMap مضمّنة في صفحة التواصل.
- ذكر "Rottweil" في title وH1 ومعظم العناوين.

### المفقود ❌

| العنصر | الحالة | الأثر |
|---|---|---|
| `LocalBusiness` JSON-LD | غائب | Google لا يعرف الكيان التجاري بشكل مؤكد |
| Google Business Profile مربوط | غير مؤكد | أهم قناة للظهور في Local Pack |
| صفحات مناطق خدمة | غائبة | لا ظهور لـ "Reinigung [بلدة مجاورة]" |
| ساعات عمل | نص حر "Nach Vereinbarung" | لا `openingHoursSpecification` |
| `sameAs` (ملفات اجتماعية) | غائب | لا ربط بين الكيانات |
| مراجعات حقيقية | غائبة | لا E-E-A-T اجتماعي |

### ملاحظات على البيانات الحالية (تحتاج تأكيد العميل)

- **العنوان:** `Neckarstraße 02, 78628 Rottweil` — الرقم "02" بصيغة غير معتادة في ألمانيا (عادة "2"). يجب التحقق من الشكل الرسمي، لأن تطابق NAP حرفيًا بين الموقع وGBP والمجمعات التجارية شرط أساسي للـ Local SEO.
- **الهاتف:** `+49 171 5137159` رقم محمول. مناسب للتواصل، لكن Google Business Profile يفضّل رقمًا أرضيًا محليًا للتحقق ولإشارات الموقع.
- **البريد والنطاق:** تم تصحيحهما في `431b27b`، لكنهما لم يُؤكَّدا من العميل بعد.

### المشهد التنافسي (SERP فعلي لـ "Reinigungsfirma Rottweil")

المنافسون الظاهرون: `reinigungsfirma-rottweil.de` (نطاق مطابق تمامًا للكلمة)، `putz-service-agentur.de` (منذ 2006)، `lfcleanteam.de`، `beka-clean.de`، `tiptopservice-reinigung.de`، `aqua-profi-team.de`.

الأنماط المشتركة عندهم: صفحة رئيسية + صفحات خدمة منفصلة + صفحات مدن (`/standorte/rottweil`) + إشارات GBP ومراجعات. منافس واحد على الأقل يملك نطاقًا مطابقًا للكلمة المفتاحية، وهو ميزة يصعب تجاوزها بالمحتوى وحده.

**الخلاصة:** المنافسة محلية وسريعة، والموقع الحالي لا يستطيع المنافسة إطلاقًا لأن صفحاته لا تُفتح.

---

## 8. خطة البيانات المنظمة (JSON-LD) المقترحة

تُنفَّذ كسكربت في `layout.tsx` (عام) مع تجاوز لكل صفحة، مع تهريب `<` إلى `\u003c` كما توصي وثائق Next 16.

### 8.1 `LocalBusiness` — الصفحة الرئيسية

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://mkreinigungrottweil.de/#business",
  "name": "MK Reinigung Rottweil",
  "url": "https://mkreinigungrottweil.de/",
  "telephone": "+491715137159",
  "email": "info@mkreinigungrottweil.de",
  "image": "https://mkreinigungrottweil.de/og/default.jpg",
  "logo": "https://mkreinigungrottweil.de/logo.png",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Neckarstraße 2",
    "postalCode": "78628",
    "addressLocality": "Rottweil",
    "addressRegion": "Baden-Württemberg",
    "addressCountry": "DE"
  },
  "areaServed": [
    { "@type": "City", "name": "Rottweil" },
    { "@type": "AdministrativeArea", "name": "Landkreis Rottweil" }
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
      "opens": "07:00",
      "closes": "18:00"
    }
  ],
  "priceRange": "€€",
  "description": "Reinigungsfirma in Rottweil für Unterhalts-, Glas- und Spezialreinigung."
}
```

> ⚠️ لا تُنشر `streetAddress` أو `openingHours` أو `priceRange` قبل تأكيد العميل. الوضع الحالي للعنوان قد يحتاج تصحيحًا ("02" → "2").

### 8.2 `BreadcrumbList` — كل صفحة داخلية

مطابق للـ breadcrumb المرئي أصلًا في كل صفحة (ميزة موجودة بالفعل، تحتاج فقط تأكيدًا مهيكلًا).

### 8.3 `Service` — صفحات الخدمات

```json
{
  "@type": "Service",
  "name": "Büro- & Praxisreinigung Rottweil",
  "serviceType": "Büro- & Praxisreinigung",
  "provider": { "@id": "https://mkreinigungrottweil.de/#business" },
  "areaServed": { "@type": "City", "name": "Rottweil" },
  "url": "https://mkreinigungrottweil.de/leistungen/unterhalts-gebaeudereinigung/buero-praxisreinigung/"
}
```

**لا** تُضاف: `aggregateRating`, `review`, `award` — لا توجد بيانات حقيقية لها.

---

## 9. مصفوفة الصفحات

| # | المسار | كلمات | صور | JSON-LD | Canonical | OG Image | الحالة |
|---:|---|---:|---:|---|---|---|---|
| 1 | `/` | 975 | 6 | ❌ | ❌ | ❌ | 200 ✅ |
| 2 | `/leistungen` | 692 | 11 | ❌ | ❌ | ❌ | **403** |
| 3 | `/leistungen/unterhalts-gebaeudereinigung` | 734 | 6 | ❌ | ❌ | ✅ | **403** |
| 4 | `…/buero-praxisreinigung` | 393 | 3 | ❌ | ❌ | ✅ | **403** |
| 5 | `…/treppenhausreinigung` | 401 | 3 | ❌ | ❌ | ✅ | **403** |
| 6 | `…/gewerbe-objektreinigung` | 383 | 3 | ❌ | ❌ | ✅ | **403** |
| 7 | `/leistungen/glas-fassadenreinigung` | 588 | 6 | ❌ | ❌ | ✅ | **403** |
| 8 | `…/fenster-glasreinigung` | 430 | 3 | ❌ | ❌ | ✅ | **403** |
| 9 | `…/schaufenster-glasfassadenreinigung` | 359 | 3 | ❌ | ❌ | ✅ | **403** |
| 10 | `…/wintergarten-rahmenreinigung` | 353 | 3 | ❌ | ❌ | ✅ | **403** |
| 11 | `/leistungen/grund-spezialreinigung` | 631 | 6 | ❌ | ❌ | ✅ | **403** |
| 12 | `…/bauendreinigung` | 418 | 3 | ❌ | ❌ | ✅ | **403** |
| 13 | `…/grund-bodenreinigung` | 394 | 3 | ❌ | ❌ | ✅ | **403** |
| 14 | `…/sonder-intensivreinigung` | 432 | 3 | ❌ | ❌ | ✅ | **403** |
| 15 | `/ueber-uns` | 443 | 3 | ❌ | ❌ | ❌ | **403** |
| 16 | `/kontakt` | 248 | 2 | ❌ | ❌ | ❌ | **403** |
| 17 | `/impressum` | 91 | 2 | ❌ | ❌ | ❌ | **403** |
| 18 | `/datenschutz` | 91 | 2 | ❌ | ❌ | ❌ | **403** |
| 19 | `/404` | 77 | 2 | ❌ | ❌ | ❌ | 404 (مخصّصة غير مستخدمة) |

**صفر صور بدون `alt`** في كل الصفحات ✅ (جودة الوصف مقبولة، لكنها عامة).

---

## 10. خارطة الطريق

### المرحلة 1 — إيقاف النزيف (أول 48 ساعة)

| # | الإجراء | الملف | معيار القبول |
|---:|---|---|---|
| 1 | `trailingSlash: true` + إعادة بناء ونشر | `next.config.ts` | كل المسارات الـ18 ترجع 200 |
| 2 | مراجعة إعدادات CDN (bot blocking / Under Attack / country) | hPanel | GSC Live Test ناجح |
| 3 | `app/robots.ts` + `app/sitemap.ts` (مع `dynamic = "force-static"`) | جديد | 200 + 18 URL في sitemap |
| 4 | canonical + `title.template` | `app/layout.tsx` + الصفحات | 18 صفحة تحمل canonical صحيحًا |
| 5 | إعادة توجيه www → non-www | `.htaccess` | 301 واحد فقط |
| 6 | `ErrorDocument 404` + `app/not-found.tsx` | `.htaccess` + جديد | 404 ألمانية مخصّصة |
| 7 | إزالة `public/trello`, `public/sa`, الأصول غير المستخدمة | `public/` | حجم النشر < 8 MB |
| 8 | حجب `.docx` و`.txt` الزائدة | `.htaccess` | 404 على `/trello/*.docx` |

**بعد هذه المرحلة:** الموقع قابل للفهرسة بالكامل، ومتوافق مع minimum viable SEO.

### المرحلة 2 — الأساس المتين (أسبوع 1–2)

| # | الإجراء | معيار القبول |
|---:|---|---|
| 9 | إصلاح إخفاء Above-the-fold | LCP ≤ 2.5 ث موبايل |
| 10 | صور `srcset` + تحسين المصادر | وزن < 1.6 MB |
| 11 | `LocalBusiness` + `BreadcrumbList` + `Service` | 0 أخطاء في Rich Results Test |
| 12 | صور OG 1200×630 لكل صفحة | معاينة صحيحة على LinkedIn/WhatsApp |
| 13 | favicon مربّع + apple-touch-icon | أيقونة صحيحة في SERP |
| 14 | GA4 + GSC + Bing + أحداث تحويل | بيانات تصل فعليًا |
| 15 | ترويسات الأمان + كاش سنة للأصول | تقرير securityheaders = A |
| 16 | إصلاح تسلسل العناوين | a11y = 100 |

### المرحلة 3 — النمو (أسبوع 3–6)

| # | الإجراء | معيار القبول |
|---:|---|---|
| 17 | إعادة توزيع الكلمات المفتاحية وإزالة التنافس الداخلي | صفحة واحدة = نية واحدة |
| 18 | ربط الخدمات التسع من الرئيسية | عمق ≤ 2 نقرات |
| 19 | Google Business Profile + استراتيجية مراجعات | ظهور في Local Pack |
| 20 | صفحات مناطق خدمة (Rottweil, Villingen-Schwenningen, Balingen) | بدون محتوى مُكرَّر |
| 21 | محتوى E-E-A-T: الفريق، الشهادات، قبل/بعد | عناصر ثقة حقيقية |
| 22 | النصوص القانونية المعتمدة | Impressum + Datenschutz كاملتان |

---

## 11. مؤشرات المتابعة (KPIs)

| المؤشر | الأساس الحالي | هدف 90 يومًا |
|---|---|---|
| صفحات مفهرسة في GSC | غير معروف (≤ 1) | **18** |
| صفحات ترجع 200 | 1 / 18 | **18 / 18** |
| LCP موبايل (صفحة رئيسية) | 17.1 ث | **≤ 2.5 ث** |
| Performance Score موبايل | 69 | **≥ 90** |
| CWV "Good" (GSC) | غير متاح | ≥ 75% من الزيارات |
| ظهور Search Console (impressions) | غير متاح | نمو شهري متصل |
| تحويلات النموذج/الهاتف | غير مقاسة | مُقاسة ومُتتبَّعة |
| أخطاء Structured Data | 0 موجودة | 0 بعد الإضافة |

---

## 12. الملحق — الأوامر والأدلة

### أوامر التحقق المستخدمة

```bash
# 1) حالة المسارات في الإنتاج
for p in / /leistungen /leistungen/ /kontakt /kontakt/ /ueber-uns /impressum /datenschutz; do
  curl -sS -o /dev/null -w "%{http_code} %{redirect_url}\n" "https://mkreinigungrottweil.de$p"
done

# 2) الوصول حسب User-Agent
curl -sS -o /dev/null -w "%{http_code}\n" \
  -A "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" \
  https://mkreinigungrottweil.de/

# 3) ملفات SEO القياسية
curl -sS -o /dev/null -w "%{http_code} %{content_type}\n" https://mkreinigungrottweil.de/robots.txt
curl -sS -o /dev/null -w "%{http_code} %{content_type}\n" https://mkreinigungrottweil.de/sitemap.xml

# 4) Lighthouse
npx lighthouse http://127.0.0.1:4173/ \
  --chrome-flags="--headless=new --no-sandbox" \
  --output=json --output-path=./lh-home-mobile.json \
  --only-categories=performance,accessibility,best-practices,seo

# 5) تجربة A/B لـ LCP (تعطيل Reveal)
# نسخ out/ مع استبدال علم الحركة بـ 'off' ثم القياس بنفس ظروف الشبكة
```

### الملفات المرجعية داخل المستودع

| الملف | الدور |
|---|---|
| `next.config.ts:4` | `output: "export"` — سبب مشكلة `trailingSlash` |
| `app/layout.tsx:18-22` | metadata الجذر — لا canonical، لا OG، لا JSON-LD |
| `app/globals.css:116-152` | قواعد `[data-reveal]` المخفية — سبب LCP |
| `components/ui/reveal.tsx:38-61` | منطق الإظهار المعتمد على hydration |
| `components/footer/index.tsx:53,73,93` | `h4` بدون `h3` — خلل تسلسل العناوين |
| `app/impressum/page.tsx:62` | "Inhalt folgt in Kürze." |
| `app/datenschutz/page.tsx:62` | "Inhalt folgt in Kürze." |
| `config/site.ts:9-16` | بيانات الاتصال (تحتاج تأكيد العميل) |
| `app/favicon.ico` | PNG 764×327 وليس ICO |
| `public/api/.htaccess` | حماية `.env` و`config.php` — تعمل ✅ |

### تحقق من الحل المقترح (P0-1)

تم بناء المشروع في بيئة معزولة مع `trailingSlash: true`، والنتيجة:

```
out/kontakt/index.html                                  ✅
out/leistungen/index.html                               ✅
out/leistungen/unterhalts-gebaeudereinigung/index.html   ✅
out/leistungen/…/buero-praxisreinigung/index.html        ✅
```

وجميع المسارات الثمانية المختبرة ترجع `200` عند خِدمة البناء على خادم يحاكي تحليل المجلدات كما يفعل LiteSpeed.

---

## 13. ما لم يُفحص (وتعريفه الصريح)

| العنصر | السبب |
|---|---|
| Backlinks وDomain Authority | لا وصول لأدوات Ahrefs/Semrush |
| بيانات CrUX الميدانية | لا حركة كافية على الموقع |
| حالة الفهرسة الدقيقة | لا وصول لـ Search Console |
| Google Business Profile | لا وصول لحساب العميل |
| الترتيب الفعلي مقابل 3 كلمات مفتاحية | يمكن تقديره فقط من SERP العام |
| صحة النصوص القانونية | تحتاج مراجعة محامٍ ألماني |
| تحويل النموذج end-to-end | يحتاج بريدًا حقيقيًا واختبار إرسال |
