# فهرس مشروع MK Reinigung

محتوى موقع شركة **MK Reinigung** (خدمات تنظيف في Rottweil والمناطق المحيطة) — نسخة محلية من Google Drive، مفهرسة كمرجع للمحتوى أثناء بناء الموقع في هذا المستودع.

|  |  |
| --- | --- |
| المصدر | [مجلد «MK reinigung» في Google Drive](https://drive.google.com/drive/folders/1CI2QHBJW7CLxN--45vsJgIssQesLxwME) |
| تاريخ السحب | 2026-10-20 |
| المستندات | 3 مستندات Google Docs (أحدث ثلاثة) |
| مسارات الموقع | 12 مسارًا (3 صفحات أم + 9 صفحات فرعية) |
| الحجم | 36,198 بايت · 697 سطرًا · 129 عنوانًا |
| الصيغة | `text/markdown` كما صدّرها Google Docs (بدون تعديل يدوي) |
| الفهرس الآلي | [`index.json`](./index.json) — كل عنوان مع رقم السطر |

> المرجع للتحرير يبقى في Google Drive. هذه نسخة قراءة داخل المشروع؛ بعد أي تعديل في Drive أعد التصدير إلى `docs/` ثم شغّل `node mk/tools/build-index.mjs`.

## 1. الملفات ومستندات Drive المقابلة

| # | الملف المحلي | مستند Drive | آخر تعديل | بايت | أسطر |
| --- | --- | --- | --- | --- | --- |
| 01 | [`docs/01-unterhalts-gebaeudereinigung.md`](./docs/01-unterhalts-gebaeudereinigung.md) | [New Service/1](https://docs.google.com/document/d/1N-LdD0A5NrIefL_iQVQb52oSqdEUyb9CkpPAIzD0FQM/edit) | 2026-10-19 22:04 | 13,102 | 255 |
| 02 | [`docs/02-glas-fassadenreinigung.md`](./docs/02-glas-fassadenreinigung.md) | [New Service-2](https://docs.google.com/document/d/1_z_WGIfi7-66e9nfQ1cHhNIS1CqihPG9VXBma67BtTM/edit) | 2026-10-19 22:07 | 10,821 | 216 |
| 03 | [`docs/03-grund-spezialreinigung.md`](./docs/03-grund-spezialreinigung.md) | [New Service-3](https://docs.google.com/document/d/14KpT-NsItqHO-FZzcwL_bVcVS-_qKpD9Ax18Rubyw0M/edit) | 2026-10-19 22:09 | 12,275 | 226 |

> المستندان `STARTSEITE` (2026-10-06) و`الخدمات` (2026-10-05) لم يُدرجا في هذه النسخة بطلب من صاحب المشروع؛ ما زالا موجودين في Drive.

## 2. خريطة الموقع المستخرجة من المستندات

```text
/unterhalts-gebaeudereinigung         الخدمة الرئيسية 1   01-… (سطر 3)
├── /buero-praxisreinigung            1.1 Büro- & Praxisreinigung        (سطر 122)
├── /treppenhausreinigung             1.2 Treppenhaus- & Gemeinschaft     (سطر 166)
└── /gewerbe-objektreinigung          1.3 Gewerbe- & Objektpflege         (سطر 212)
/glas-fassadenreinigung               الخدمة الرئيسية 2   02-… (سطر 3)
├── /fenster-glasreinigung            2.1 Fenster- & Glasreinigung        (سطر 97)
├── /schaufenster-glasfassadenreinigung 2.2 Schaufenster- & Glasfassaden (سطر 137)
└── /wintergarten-rahmenreinigung     2.3 Wintergarten- & Rahmen          (سطر 177)
/grund-spezialreinigung               الخدمة الرئيسية 3   03-… (سطر 3)
├── /bauendreinigung                  3.1 Bau- & Bauendreinigung          (سطر 89)
├── /grund-bodenreinigung             3.2 Grund- & Bodenreinigung         (سطر 135)
└── /sonder-intensivreinigung         3.3 Sonder- & Intensivreinigung     (سطر 179)
```

ملاحظة: `/` و`/leistungen` غير ممثَّلين محليًا لأن مستنديهما غير مُدرجين في هذه النسخة؛ و`/impressum` و`/datenschutz` لا نص لهما في أي مستند — موجودتان فقط كصفحتين في `app/`.

## 3. بيانات SEO المتوفرة

| المسار | SEO-Titel (عدد الأحرف) | Meta-Description (عدد الأحرف) | H1 |
| --- | --- | --- | --- |
| `/unterhalts-gebaeudereinigung` | Unterhaltsreinigung Rottweil \| MK Reinigung (43) | «Professionelle Unterhalts- und Gebäudereinigung in Rottweil und Umgebung …» (149) | Unterhalts- & Gebäudereinigung in Rottweil |
| `/glas-fassadenreinigung` | Glas- & Fensterreinigung Rottweil \| MK Reinigung (48) | «Glas-, Fenster- und vereinbarte Fassadenreinigung in Rottweil und Umgebung …» (142) | Glas- & Fassadenreinigung in Rottweil |
| `/grund-spezialreinigung` | Grundreinigung & Baureinigung Rottweil \| MK Reinigung (53) | «Grundreinigung, Bodenreinigung und Bauendreinigung in Rottweil und Umgebung …» (132) | Grund- & Spezialreinigung in Rottweil |

النصوص الكاملة في رأس كل مستند: عنوان SEO في السطر 11 ووصف Meta في السطر 15.

**ناقص:** الصفحات الفرعية التسع لا تحتوي SEO-Titel ولا Meta-Description ولا حتى H1 مستقل لبعضها — الكتّاب لم يضعوا إلا `URL` + عنوان الصفحة. يجب توليدها قبل النشر.

## 4. محتوى كل مستند

### 01 — Unterhalts- & Gebäudereinigung (255 سطرًا)
الصفحة الأم (سطر 17): التعريف، نطاق الأعمال، المزايا، خطوات العمل، FAQ، CTA. ثم 1.1 Büro- & Praxisreinigung (122)، 1.2 Treppenhaus- & Gemeinschaftsreinigung (166)، 1.3 Gewerbe- & Objektpflege (212) — كل واحدة بـ H1 وFAQ وCTA خاص.

### 02 — Glas- & Fassadenreinigung (216 سطرًا)
الصفحة الأم (17): تنظيف الزجاج والواجهات، ما يشمله النطاق، حدود الوصول للارتفاعات، FAQ، CTA. ثم 2.1 (97)، 2.2 (137)، 2.3 Wintergarten- & Rahmenreinigung (177).

### 03 — Grund- & Spezialreinigung (226 سطرًا)
الصفحة الأم (17): الفرق عن التنظيف الدوري، أنواع البقع والتخطيط، FAQ، CTA. ثم 3.1 Bau- & Bauendreinigung (89)، 3.2 Grund- & Bodenreinigung (135)، 3.3 Sonder- & Intensivreinigung (179).

## 5. ملاحظات وفجوات يجب حلها قبل النشر

1. **تكرار حقيقي داخل المستند 02:** القسمان 2.1 (`/fenster-glasreinigung`) و2.2 (`/schaufenster-glasfassadenreinigung`) متطابقان حرفيًا (الأسطر 101–135 مقابل 141–175) وعنوان H1 فيهما واحد: «Schaufenster- & Glasfassadenreinigung in Rottweil». صفحة تنظيف النوافذ تحتاج نصًا مستقلًا، وإلا حصل تكرار محتوى (Duplicate Content) بين مسارين.
2. **SEO مفقود:** الصفحات الفرعية التسع بلا Title/Meta، وبعضها بلا H1 مستقل.
3. **أسطر تعليمية عربية داخل النص الألماني** يجب ألا تُنشر: `الخدمات الفرعيه<` في 01 (سطر 120)، `الخدمه الرئيسيه 3 مع الخدمات الفرعيه` في 03 (سطر 1).
4. **آثار تصدير Google Docs:** الشرطات المائلة قبل النقاط (`0\.`)، والتشديد الزائد (`**`)، والأسطر الفارغة بين كل سطرين — تُنظَّف عند تحويل النص إلى مكوّنات الموقع.
5. **لا وسائط:** لا صور ولا شعار ولا ألوان هوية في أي مستند؛ النصوص تصف فقط المحتوى المطلوب.
6. **ناقص محليًا:** لا نصوص للصفحة الرئيسية `/` ولا لصفحة `/leistungen` ولا بيانات تواصل (هاتف/بريد/عنوان) ولا `Impressum`/`Datenschutz` — كانت في المستندين غير المُدرجين.

## 6. إعادة المزامنة / توليد الفهرس

```bash
# 1) صدّر كل مستند من Drive: File → Download → Markdown (.md)
# 2) استبدل الملف المقابل داخل mk/docs/ (حافظ على أسماء الملفات)
# 3) أعد توليد الفهرس الآلي
node mk/tools/build-index.mjs
```

`tools/build-index.mjs` يقرأ `docs/*.md` ويكتب `index.json` (العناوين + أرقام الأسطر + المسارات المعلنة + معرّفات Drive من جدول `SOURCES`). أضف أي مستند جديد إلى `SOURCES` ليظهر بمعرّف Drive صحيح.

