# ARABIC_REVIEW.md — Arabic copy for native-speaker review

All Arabic strings on agec.ae are listed here so a native speaker can check them.
Nothing was invented: every string is a translation of existing English copy, or a
figure (32 projects, 32 reviews, 5.0, licence 1221573, prices) taken from the shared
constants in `src/lib/company.ts`. Arabic is Modern Standard, aimed to be Gulf‑neutral.

**How to review:** read each string below in context (open the file listed), note any
wording you'd change, and send the edits back — we'll apply them. Mark anything that
reads awkwardly, is too formal/informal, or where a UAE‑specific term is preferred.

Phone numbers, email, licence number, brand names (Google Nest, ecobee, VRF, ASHRAE,
SMACNA, CIBSE, DEWA/ديوا) and the roman company name (AGEC) are intentionally kept LTR.

---

## 1. Shared chrome — `src/components/ArabicChrome.tsx`

Header nav: الرئيسية · الخدمات · صيانة المكيفات · إصلاح المكيفات · تنظيف المجاري ·
عقود الصيانة · من نحن · اتصل بنا
Header buttons: English (switch) · عرض سعر (quote CTA)
Footer tagline: «التاهر غبون للمقاولات الهندسية (AGEC) — تصميم وتركيب وصيانة أنظمة
التكييف والتهوية في دبي والإمارات.»
Footer note: «متاحون على الهاتف والواتساب على مدار الساعة — نرد خلال ساعة واحدة.»
Footer legal: «© {year} AGEC Technical Services L.L.C. · رخصة تجارية دبي رقم 1221573.
جميع الحقوق محفوظة.»
Mobile bar: اتصل · واتساب · aria: «اتصل بـ AGEC» / «تواصل مع AGEC على واتساب»

> (The old company name "Altaher Ghabboun Engineering Contracting" was removed from the site, English and Arabic, at the owner's request.)

## 2. Forms (shared, bilingual)

### Contact form — `src/components/ContactForm.tsx`
Labels: الاسم · البريد الإلكتروني · الهاتف · الموضوع · الرسالة
Helpers: (اختياري) · * (required)
Validation: «الاسم مطلوب» · «يرجى إدخال بريد إلكتروني صحيح» · «رقم الهاتف مطلوب» ·
«الرسالة مطلوبة»
Button: «إرسال الرسالة» / «جارٍ الإرسال...»
Success: «تم إرسال الرسالة» — «سنعاود التواصل معك قريباً.»

### Quote form — `src/components/QuoteForm.tsx`
Request types: «طارئ — المكيف متوقف الآن» · «خدمة أو إصلاح أو صيانة مكيف» ·
«تركيب جديد أو عرض سعر لمشروع» · «استفسار آخر»
Emirates: دبي · أبوظبي · الشارقة · عجمان · رأس الخيمة · الفجيرة · أم القيوين
Labels: «ما الذي تحتاجه؟» · الاسم الكامل · الهاتف · البريد الإلكتروني · الإمارة / المنطقة ·
«اختر الإمارة» · «أخبرنا بما تحتاجه»
Details placeholder: «مثال: 3 وحدات سبليت في فيلا تحتاج صيانة، أو عرض سعر VRF لتجهيز مكتب جديد.»
Button: «احصل على عرض سعر» / «جارٍ الإرسال...»
Validation: «يرجى اختيار ما تحتاجه» · «الاسم الكامل مطلوب» · «رقم الهاتف مطلوب» ·
«يرجى إدخال بريد إلكتروني صحيح»
Success: «شكراً — تم استلام طلبك» — «استلمنا تفاصيلك وسنتواصل معك قريباً.»

### Form assurance note — `src/lib/company.ts` (FORM_*_NOTE_AR)
«نرد عبر الهاتف والواتساب على مدار الساعة.» ·
«تُستخدم بياناتك للرد على استفسارك فقط — لا تُشارك ولا تُباع أبداً.»

## 3. Service-page template chrome — `src/components/ServiceDetailLayout.tsx` (lang="ar")
Breadcrumb: الخدمات · Eyebrow: خدمة
Headings: «ما هي {العنوان}؟» · «متى تحتاج هذه الخدمة» · «ماذا تقدّم AGEC» ·
«لماذا AGEC لـ {العنوان}» · «أسئلة شائعة»
CTA: «احصل على عرض سعر» · «أو اتصل على +971 58 557 5987» · «هل أنت مستعد لمناقشة مشروع {العنوان}؟»
Inline form: «احصل على عرض سعر لـ {العنوان}» — «أرسل تفاصيلك وسيعاود فريقنا الهندسي التواصل معك.»

## 4. Coverage sentence — `src/lib/company.ts` (COVERAGE_SENTENCE_AR)
«نخدم دبي والشارقة وعجمان وأبوظبي، مع توفّر الخدمة في جميع أنحاء الإمارات عند الطلب.»

## 5. WhatsApp prefilled messages — `src/lib/contact.ts`
`/ar`, `/ar/ac-repair-dubai`, `/ar/ac-amc-dubai`, `/ar/ac-maintenance-dubai`,
`/ar/ac-duct-cleaning-dubai` — short Arabic prefills (see file).

---

## 6. Pages — titles, descriptions, headings, FAQ questions

> The full body prose of each page is in the file listed. The key discrete strings
> are below; read the file for the paragraphs.

### Home — `src/app/(ar)/ar/page.tsx` (pre-existing; verified wording)
Coverage card: «نخدم دبي والشارقة وعجمان وأبوظبي، مع توفّر الخدمة في جميع أنحاء الإمارات عند الطلب.»
Projects card: «32 مشروعاً» (matches the English "32 projects")

### Services hub — `src/app/(ar)/ar/services/page.tsx`
Title: «خدمات التكييف في دبي والإمارات | AGEC»
Desc: «تصميم وتركيب واختبار وتشغيل تجريبي وصيانة أنظمة التكييف للفلل والمكاتب والمباني التجارية عبر الإمارات.»
H1: «خدمات تكييف متكاملة لكل أنواع المشاريع»
Service names: أنظمة VRF / VRV · تركيب أنظمة التكييف · التشيلر · صيانة التشيلر · وحدات DX ·
تركيب الثرموستات الذكي · التهوية والهواء النقي · تصميم التكييف والاستشارات ·
الاختبار والتشغيل التجريبي · الاختبار والضبط والموازنة (TAB) · صيانة وإصلاح المكيفات ·
عقود الصيانة السنوية (AMC)
Process steps: الاستشارة · التصميم والعرض · التوريد · التركيب · التشغيل والتسليم

### Quote — `src/app/(ar)/ar/quote/page.tsx`
Title: «احصل على عرض سعر أو احجز خدمة في دبي | AGEC»
H1: «احصل على عرض سعر أو احجز خدمة»
Emergency line: «مكيّفك متوقّف الآن؟ اتصل بـ +971 58 557 5987»
Rating line: «مقيّمون 5.0★ من 32 مراجعة على Google»

### Contact — `src/app/(ar)/ar/contact/page.tsx`
Title: «اتصل بـ AGEC | خدمات التكييف في دبي»
H1: «تواصل معنا» — «أخبرنا عن مشروعك أو أرسل لنا سؤالاً.»
Info labels: الهاتف · واتساب · البريد الإلكتروني · الموقع · التوفّر
Address: «مبنى المصرف، شارع الشيخ زايد، دبي، الإمارات»
Availability: «اتصل أو راسلنا على واتساب في أي وقت، 24/7. نرد خلال ساعة.»
Review button: «اترك تقييماً على Google» · Map heading: «زورونا»

### About — `src/app/(ar)/ar/about/page.tsx`
Title: «من نحن | AGEC مقاول تكييف في دبي»
H1: «مقاولات تكييف يقودها المهندسون في دبي»
Section headings: «مبنيّة على الهندسة لا على الطرق المختصرة» · «ما الذي يحرّكنا» ·
«ما الذي نقدّمه» · «المهندس وراء العمل»
Values: صرامة هندسية · التزام بمواصفات المصنّع · دعم 24/7 · سجلّ مُثبَت
Engineer role: «المؤسّس وكبير مهندسي التكييف»
Facts kept from English: تأسست 2022 · 32 مشروعاً · 240 طن · 8.75 مليون درهم ·
ASHRAE 111 / SMACNA / CIBSE · رخصة 1221573 · إكسبو 2020 (Parcels)

### HVAC Installation — `src/app/(ar)/ar/services/hvac-installation-dubai/page.tsx`
Title: «تركيب أنظمة التكييف في دبي | من التصميم للتسليم | AGEC»
H1: «تركيب أنظمة التكييف»
FAQ Qs: «هل تركّبون أنظمة صمّمها طرف آخر؟» · «ما أنواع التكييف التي تركّبونها؟» ·
«ماذا أستلم عند التسليم؟» · «هل يمكنكم العمل مع المقاول الرئيسي لدينا؟» ·
«هل تتولّون الصيانة بعد ذلك؟»

### TAB — `src/app/(ar)/ar/services/tab-testing-adjusting-balancing-dubai/page.tsx`
Title: «موازنة واختبار وضبط أنظمة التكييف (TAB) في دبي | AGEC»
H1: «اختبار وضبط وموازنة الأنظمة (TAB)»
FAQ Qs: «ما الفرق بين TAB والتشغيل التجريبي؟» · «ماذا أستلم في النهاية؟» ·
«غرفي تبرد بتفاوت — هل هذه مشكلة موازنة؟» · «هل توازنون أنظمة الهواء والماء معاً؟» ·
«هل تقرير الموازنة مطلوب للتسليم؟»

### Chiller Maintenance — `src/app/(ar)/ar/services/chiller-maintenance-dubai/page.tsx`
Title: «صيانة التشيلر في دبي | صيانة محطات التبريد | AGEC»
H1: «صيانة التشيلر»
FAQ Qs: «كم مرة ينبغي صيانة التشيلر؟» · «هل تصونون التشيلرات المبرّدة بالهواء والماء معاً؟» ·
«هل يمكنكم تولّي عقد صيانة قائم؟» · «ماذا نستلم بعد كل زيارة؟» ·
«هل تُصلحون التشيلرات وتركّبونها أيضاً؟»

### Ventilation & Fresh Air — `src/app/(ar)/ar/services/ventilation-fresh-air/page.tsx`
Title: «تهوية الهواء النقي وفحص ثاني أكسيد الكربون في دبي | AGEC»
H1: «تهوية الهواء النقي وفحص ثاني أكسيد الكربون»
FAQ Qs: «لماذا يرتفع ثاني أكسيد الكربون في مكتبي؟» · «ما سبب ضعف دوران الهواء النقي؟» ·
«كيف تقيسون الهواء النقي وثاني أكسيد الكربون؟» · «ماذا يتضمّن تقرير تقييم الهواء النقي؟»
(Kept figures: ASHRAE 62.1 / بلدية دبي / الدفاع المدني / «حتى 40%» لاسترجاع الطاقة)

### Smart Thermostat — `src/app/(ar)/ar/smart-thermostat-installation-dubai/page.tsx`
Title: «تركيب ثرموستات Nest و ecobee الذكي في دبي | AGEC»
H1: «تركيب الثرموستات الذكي (Nest و ecobee)»
12 FAQ questions translated (compatibility, 220V interface module, C-wire, cost, savings
«حتى 26%», Nest vs ecobee, same-day, warranty, villas, phone control, warranty void, booking).

### Air Balancing — `src/app/(ar)/ar/air-balancing-airflow-testing-dubai/page.tsx`
Title: «موازنة الهواء واختبار التدفّق في دبي | AGEC»
H1: «موازنة الهواء واختبار تدفّق التكييف»
FAQ Qs: «ما هي موازنة الهواء؟» · «كم تستغرق؟» · «هل تعملون وفق تصميم الاستشاري؟» ·
«هل توازنون المباني القائمة لا الجديدة فقط؟» · «ما المعيار الذي تتّبعونه؟» · «هل تغطّون إمارتي؟»

### Added in the content-gaps pass (2026-11-14) — please review these first

All of these are translations of the English page of the same name; no new claims. Technical
terms kept in Latin script: VRF, VRV, DX, TR, FAHU, BMS, SMACNA, ASHRAE, CIBSE, PIR, GI, NOC.

**Live now (indexable, hreflang-paired, in the sitemap):**

- **VRF / VRV** — `src/app/(ar)/ar/services/vrf-vrv-systems/page.tsx`
  Title: «تركيب وصيانة أنظمة VRF وVRV في دبي | AGEC» · H1: «أنظمة VRF / VRV»
- **DX units** — `src/app/(ar)/ar/services/dx-units/page.tsx`
  Title: «وحدات DX وتركيب مكيفات سبليت مجاري في دبي | AGEC» · H1: «وحدات DX وأنظمة السبليت»
  (links to the Arabic smart-thermostat page)
- **HVAC design** — `src/app/(ar)/ar/services/hvac-design/page.tsx`
  Title: «تصميم أنظمة التكييف وحساب الحمل الحراري في دبي | AGEC» · H1: «تصميم أنظمة التكييف والاستشارات»
  (Wording to check: «نظام السعفة» for Dubai's Al Sa'fat green-building rating; «هندسة القيمة» for
  value engineering; «حزم التصميم» for design packages.)

**Indoor-air-quality section added to the Arabic ventilation page** (parity with English) —
`src/components/IaqSection.tsx` (Arabic copy), shown on `/ar/services/ventilation-fresh-air`
H2: «فحص جودة الهواء الداخلي» · H3s: «ماذا نقيس» / «ما الذي يعالج المشكلة عادةً»
Terms to check: «ثاني أكسيد الكربون (CO₂)», «الجسيمات PM2.5 وPM10», «الرطوبة النسبية»,
«نقطة الندى», «وحدة FAHU», «قيم إرشادية ومرجعية». Reference values are worded as guidance, not
legal limits, with sources named: WHO Global Air Quality Guidelines 2021 (PM2.5: 15 µg/m³ 24-hour,
5 µg/m³ annual); ASHRAE 62.1 (no CO₂ limit; ~1,000 ppm is only a rule of thumb; humidity by dew
point 60 °F, earlier editions 65% RH; 40–60% RH comfort target is a rule of thumb) and the ASHRAE
position document on indoor CO₂.

**Drafts — NOT published yet (noindex, out of the sitemap, unlinked, no hreflang).** They
follow their English twin's switch in `src/data/new-pages.ts`; review the Arabic now so it is
ready when the English facts are confirmed. Each page keeps the English `[TO CONFIRM: …]`
markers on purpose (they are the same open questions as in `docs/open-questions.md`).

- **Ducting** — `src/data/long-services-ar.ts` (`DUCTING_AR`), route `src/app/(ar)/ar/ac-ducting-installation-dubai/page.tsx`
  Title: «تركيب مجاري التكييف وتصنيع المجاري في دبي | AGEC» · H1: «تركيب مجاري التكييف وتصنيعها في دبي»
  Terms to check: «المجاري المعزولة مسبقاً (PIR)», «التقوية», «الدرزات», «البلينوم», «دامبرات الحريق»,
  «فراغ السقف», «مخططات الورشة».
- **HVAC for MEP projects** — `src/data/long-services-ar.ts` (`MEP_AR`), route `src/app/(ar)/ar/mep-contractors-dubai/page.tsx`
  Title: «مقاول تكييف لمشاريع MEP في دبي | AGEC» · H1: «مقاول تكييف لمشاريع MEP في دبي»
  HVAC scope only (matches the trade licence): other trades are described as coordinated, not delivered.
  Terms to check: «نقاط التماس», «مخططات الورشة», «موافقات الجهات المختصة», «مقاول تكييف لمشاريع MEP».
  Both draft pages return 404 on the live site until their publish switch is on.

**Update (owner answers written in):** the two draft Arabic pages now carry confirmed facts, please
re-read these sentences:
- Ducting (`DUCTING_AR`): fabrication «جزئياً في ورشتنا الخاصة وجزئياً عبر شريك تصنيع»; leakage testing
  per «SMACNA HVAC Air Duct Leakage Test Manual» with the acceptance class set by the project
  specification and a test report at handover; reference «SMACNA HVAC Duct Construction Standards —
  Metal and Flexible» 4th edition (2020).
- HVAC for MEP projects (`MEP_AR`): «يقدّم الاستشاري طلبات موافقات الجهات المختصة وشهادات عدم الممانعة (NOC)؛
  وتعدّ AGEC وتوفّر مخططات التكييف والحسابات والمستندات اللازمة للتقديم.»
- Ducting (`DUCTING_AR`): pre-insulated panels are described generically («من موردين معتمدين… وفق مواصفات المشروع»); no brands or fire ratings are named. The ducting pages (EN + AR) are now published.
- The kitchen exhaust cleaning page is published in English only; there is no Arabic version yet.
- The HVAC-for-MEP pages (EN + AR) stay off until the owner has reviewed them on the preview URL.

### Existing Arabic landing pages (already live; included for completeness)
`src/app/(ar)/ar/ac-maintenance-dubai/page.tsx`, `/ar/ac-repair-dubai`, `/ar/ac-amc-dubai`,
`/ar/ac-duct-cleaning-dubai` — hero, why cards, steps and FAQs in Arabic (see files).

---

## Open questions for the reviewer
1. «التاهر» vs «الطاهر» for the founder/company surname rendering in Arabic.
2. Prefer «عرض سعر» or «طلب عرض أسعار» for the quote CTA?
3. «التشيلر» (loanword) vs «المبرّدات» for chillers — which reads better for UAE trade?
4. Any technical term you'd localise differently (e.g. التشغيل التجريبي for commissioning,
   الموازنة for balancing, المجاري for ducts).
5. «سبليت مجاري» (ducted split) vs «سبليت دكت» — which is the usual trade wording in the UAE?
6. «الخليج التجاري» for Business Bay in the VRF page's image caption — correct for your audience?

---

## Added in the speed-and-conversions pass (2026-11-14)

**Mid-page "Talk to an engineer" block** (`src/components/MidPageCta.tsx`, `MidPageForm.tsx`) on every
Arabic service, AMC, repair, duct-cleaning, maintenance and thermostat page:
- Headline: «تحدّث مع مهندس بخصوص {الخدمة}»
- Fields: «الاسم الكامل» · «الهاتف» · «نوع العقار» (placeholder «اختر نوع العقار»; options فيلا · شقة · مكتب · مطعم · أخرى)
- Button: «اطلب اتصالاً» / «جارٍ الإرسال...» · errors «الاسم الكامل مطلوب» · «رقم الهاتف مطلوب»
- Success: «شكراً — تم استلام طلبك» + «سيتصل بك مهندس قريباً. للرد الأسرع اتصل بنا أو راسلنا على واتساب.»
- Buttons: «واتساب» · «اتصل {الرقم}»

**Per-page WhatsApp message** (`src/data/whatsapp-pages.ts`, Arabic template):
«مرحباً AGEC، أنا في صفحة {اسم الصفحة} — أحتاج مساعدة بخصوص {نوع العقار} في {المنطقة}.»
Default property type «عقاري», default area «دبي». Arabic page names: الرئيسية · من نحن · الخدمات ·
صيانة المكيفات · إصلاح المكيفات · عقود الصيانة السنوية · تنظيف مجاري التكييف · تركيب الثرموستات الذكي ·
تركيب أنظمة التكييف · الاختبار والضبط والموازنة · صيانة التشيلر · أنظمة VRF / VRV · وحدات DX ·
التهوية والهواء النقي · تصميم أنظمة التكييف · تركيب المجاري وتصنيعها · تكييف لمشاريع MEP · اتصل بنا · طلب عرض سعر.
Please check «أنا في صفحة …» reads naturally as a WhatsApp opener.

**HVAC-for-MEP Arabic page, wording fixes** (`MEP_AR` in `src/data/long-services-ar.ts`): the interface
paragraph («نحن نورّد ونوصّل معدّات التكييف الخاصة بنا فقط…»), the authority-approvals paragraph (fire
and life-safety systems are «يصمّمها ويعتمدها مصمّم ومقاول الحماية من الحريق، وليس نحن»), the interface
bullet «…وإنذار الحريق، مع مسؤول عن كل منها», and the draft-banner text. Still gated (404 on the live site).

---

## `/ar/ac-amc-dubai` — Arabic brought in line with the English page (2026-11-15) — IN PR #63, AWAITING OWNER OK

The Arabic AMC page now has every section the English page has. Written as natural Gulf business Arabic, not
word for word. Owner-confirmed facts used: SLA tiers emergency 4 hours · urgent same day · routine 48 hours;
service report with photos after every visit; FCU / indoor-unit filter cleaning quarterly; no CAFM; one
visit-frequency wording («كل 3 أشهر (4 زيارات سنوياً)» / "every 3 months (4 visits a year)").
Owner-chosen terms: «صيانة دورية» for planned (PPM) maintenance, «اعتيادي» for the routine SLA tier.
Order on the page: hero · who it suits · what the contract covers · plans · mid-page CTA · exclusions ·
commercial & building · how it works · switching · FAQs · CTA.

### 0. Title and meta description (aligned with the H1)
**Title (45 characters):** «عقد صيانة المكيفات السنوي (AMC) في دبي | AGEC»
**Meta description (152 characters):** «عقد صيانة المكيفات السنوي (AMC) في دبي للفلل والشقق والمكاتب والمباني: زيارات مجدولة، وتقرير خدمة مع صور بعد كل زيارة، وأولوية في الاستجابة عند الأعطال.»

### 1. Hero
**H1 (was «عقود صيانة المكيفات السنوية في دبي»):** «عقد صيانة المكيفات السنوي (AMC) في دبي»
**Intro:** «عقد صيانة المكيفات السنوي (AMC) في دبي يُبقي مكيفك تحت صيانة مجدولة: مهندس مخصّص، وتقرير خدمة مع صور بعد كل زيارة، وأولوية في الاستجابة عند أي عطل. تبدأ خدمة الوحدة لمرة واحدة من 350 درهماً (بحد أدنى 3 وحدات).»
(The price sentence at the end is the existing one, unchanged.)

### 2. Who the contract suits (new)
**Eyebrow:** «لمن يناسب العقد»
**H2:** «لمن يناسب عقد الصيانة السنوي»
**Text:** «ملّاك الفلل وملّاك العقارات ومديرو العقارات، والمكاتب والمحلات التجارية. مقاول واحد يتولّى كل وحدة وفق جدول ثابت، فتُكتشف الأعطال قبل ذروة الصيف لا في أثنائها.»

### 3. What the contract covers (new)
**Eyebrow:** «ما يشمله العقد»
**H2:** «ماذا يشمل عقد الصيانة السنوي للمكيفات (AMC) في دبي؟»
- «زيارات مجدولة — زيارتان أو 4 أو 6 زيارات في السنة حسب الخطة؛ والموصى به كل 3 أشهر (4 زيارات سنوياً)»
- «تنظيف الفلاتر والملفات»
- «تنظيف خط التصريف»
- «فحص ضغط الفريون»
- «فحص الأجزاء الكهربائية والتحكم»
- «اختبار الأداء»
- «تقرير خدمة مع صور بعد كل زيارة»

### 4. Plans — two existing strings changed (photo reports)
- Lead-in: «الأسعار لكل وحدة لكل زيارة. جميع الخطط تشمل تقرير خدمة مع صور بعد كل زيارة.»
- Tick on each plan card: «تقرير خدمة مع صور لكل زيارة»

### 5. Commercial & building section (new)
**Eyebrow:** «للمباني والمنشآت»
**H2:** «عقد الصيانة للمباني والمنشآت التجارية (صيانة التكييف والتهوية HVAC)»
**Intro:** «العقد نفسه يتّسع من فيلا واحدة إلى مبنى كامل. في المكاتب والمحلات التجارية والمطاعم والفنادق والمجمّعات المُدارة، نضع كامل منظومة التكييف والتهوية لديكم تحت عقد صيانة واحد — سبليت ومجاري، وVRF/VRV، وتشيلرات، ووحدات مناولة الهواء (AHU)، ووحدات ملف المروحة (FCU)، والتهوية — فيكون فريق هندسي واحد مسؤولاً عن كل شيء، بدلاً من زيارات متفرقة من جهات مختلفة.»
**Two ticks:**
- «كل المعدات تحت عقد واحد — سبليت، ومجاري، وVRF/VRV، وتشيلرات، ووحدات مناولة الهواء، ووحدات ملف المروحة، والتهوية»
- «تسعير شفاف — الزيارات المجدولة بسعر ثابت، وقطع الغيار والأعمال الكبرى تُسعَّر كتابةً قبل التنفيذ»

**H3:** «جدول الصيانة الدورية (PPM)» — «زيارات الصيانة الدورية حسب نوع المعدات.»

| المعدات | زيارات الصيانة الدورية |
|---|---|
| وحدات السبليت والمجاري | زيارتان أو 4 أو 6 زيارات في السنة حسب الخطة؛ والموصى به كل 3 أشهر (4 زيارات سنوياً). في كل زيارة: تنظيف الفلاتر والملفات، وتنظيف خط التصريف، وفحص ضغط الفريون، وفحص الأجزاء الكهربائية والتحكم، واختبار الأداء، وتقرير خدمة مع صور. |
| VRF/VRV، ووحدات مناولة الهواء، ووحدات ملف المروحة، والتهوية | تنظيف فلاتر وحدات ملف المروحة والوحدات الداخلية: كل 3 أشهر. باقي الزيارات تُحدَّد لكل موقع بعد المعاينة، بحسب عدد المعدات وأنواعها. |
| التشيلرات (link to `/ar/services/chiller-maintenance-dubai`) | جدول مخصّص — راجع صيانة التشيلر. |

**H3:** «مستويات الاستجابة (SLA)»

| المستوى | زمن الاستجابة |
|---|---|
| طارئ | خلال 4 ساعات |
| عاجل | في نفس اليوم |
| اعتيادي | خلال 48 ساعة |

«نربط مستوى الاستجابة بمدى أهمية كل نظام، ويكون المستوى الذي تحتاجونه جزءاً من عرض السعر بعد معاينة الموقع.»

**H3:** «التقارير لفرق إدارة المرافق»
«تقرير خدمة مع صور بعد كل زيارة — هو السجل الذي يحتاجه مديرو المرافق للتدقيق وإعداد الميزانيات.»

**Closing line:** «يُسعَّر عقد المباني بعد معاينة الموقع، بحسب عدد الوحدات وأنواعها ومستوى الاستجابة الذي تحتاجونه.»

### 6. How it works (new)
**Eyebrow:** «كيف يعمل»
**H2:** «كيف يعمل العقد»
1. «معاينة الموقع وفحص مرجعي للمنظومة الحالية.»
2. «عرض مكتوب.»
3. «توقيع العقد.»
4. «زيارات مجدولة.»
5. «تقرير خدمة مع صور بعد كل زيارة.»

### 7. Switching contractor (new)
**Eyebrow:** «الانتقال»
**H2:** «الانتقال من مقاولكم الحالي»
**Text:** «يمكننا استلام الصيانة من مقاولكم الحالي، ونبدأ بفحص مرجعي لوحداتكم.»

### 8. FAQs (11 in total, same as English; the FAQPage schema is built from the same list)
1. **CHANGED** **س:** «كم مرة يجب صيانة مكيف الفيلا في دبي؟»
   **ج:** «نوصي بزيارة كل 3 أشهر (4 زيارات سنوياً)، مع أعلى استخدام بين مايو وأكتوبر.»
2. (unchanged) **س:** «ما الفرق بين عقد الصيانة والخدمة لمرة واحدة؟»
   **ج:** «الخدمة لمرة واحدة تعالج مشكلة اليوم. أما العقد السنوي فيجدول زيارات السنة، ويمنحك مهندساً مخصّصاً وتقارير، ويضع إصلاحاتك في مقدمة الأولوية.»
3. (unchanged) **س:** «هل قطع الغيار والغاز مشمولة؟»
   **ج:** «الصيانة الدورية مشمولة في سعر الزيارة. قطع الغيار وتعبئة الفريون غير مشمولة، لكننا نسعّرها كتابةً قبل أي عمل، ويحصل عملاء العقود على خصم على القطع حسب الخطة.»
4. (unchanged) **س:** «هل تستلمون الصيانة من مقاول حالي؟»
   **ج:** «نعم. نبدأ بفحص مرجعي لوحداتكم، ثم نتفق على النطاق كتابةً.»
5. **NEW** **س:** «هل يمكنني إلغاء العقد أو تعديل نطاقه؟»
   **ج:** «مدة العقد 12 شهراً. يمكنكم إضافة وحدات أو إزالتها كتابةً في أي وقت، ويحق لأي من الطرفين إنهاء العقد بإشعار كتابي مدته 30 يوماً. وتُحتسب الزيارات المنفَّذة فعلاً بسعر الخطة.»
6. **NEW** **س:** «هل يمكنكم تغطية مبنى كامل أو عدة وحدات بعقد واحد؟»
   **ج:** «نعم. في المكاتب والمحلات التجارية والفنادق والمجمّعات المُدارة نضع كامل منظومة التكييف والتهوية لديكم — سبليت ومجاري، وVRF/VRV، وتشيلرات، ووحدات مناولة الهواء (AHU)، ووحدات ملف المروحة (FCU)، والتهوية — تحت عقد صيانة واحد، مع مستويات استجابة محدّدة (SLA) وتقارير موثّقة لفريق إدارة المرافق.»
7. **NEW** **س:** «كيف يُسعَّر عقد الصيانة التجاري؟»
   **ج:** «تبدأ الخطط السكنية من 250 درهماً للوحدة في الزيارة الواحدة. أما التغطية التجارية وتغطية المباني فتُسعَّر بعد معاينة الموقع، بحسب عدد الوحدات وأنواعها ومستوى الاستجابة الذي تحتاجونه — الزيارات المجدولة بسعر ثابت، وقطع الغيار والأعمال الكبرى تُسعَّر كتابةً قبل التنفيذ.»
8. **NEW** **س:** «ماذا يستلم مدير المبنى بعد كل زيارة؟»
   **ج:** «تقرير خدمة مع صور بعد كل زيارة، موثّق لفريق إدارة المرافق. وهو السجل الذي يحتاجه مدير المرافق للتدقيق وإعداد الميزانيات.»
9. **NEW** **س:** «بمن نتصل إذا تعطّلت إحدى الوحدات في المبنى؟»
   **ج:** «يمكنكم التواصل معنا على مدار الساعة (24/7) بالاتصال أو عبر واتساب. مستويات الاستجابة في عقود المباني: الطارئ خلال 4 ساعات، والعاجل في نفس اليوم، والاعتيادي خلال 48 ساعة.»
10. **NEW** **س:** «هل تعاينون المبنى قبل تسعير عقد الصيانة التجاري؟»
   **ج:** «نعم. نبدأ بمعاينة الموقع وفحص مرجعي للمنظومة الحالية، ثم نرسل عرضاً مكتوباً. يُسعَّر العقد بحسب عدد الوحدات وأنواعها ومستوى الاستجابة الذي تحتاجونه.»
11. (unchanged) **س:** «هل تغطّون إمارتي؟»
   **ج:** «نفّذنا مشاريع في دبي والشارقة وعجمان وأبوظبي، ونخدم جميع أنحاء الإمارات. اتصل أو راسلنا على واتساب على الرقم +971 58 557 5987.»

### Changes on the English page made at the same time
- Visit frequency reads "every 3 months (4 visits a year)" in all three places on `/ac-amc-dubai`.
- PPM table, split & ducted row, and the hero: "a written report" → "a service report with photos".

### Wording choices (settled by the owner)
«صيانة دورية» for planned/PPM maintenance; «اعتيادي» for the routine tier; «عاجل» urgent; «طارئ» emergency.
«وحدات ملف المروحة (FCU)», «وحدات مناولة الهواء (AHU)», «تقرير خدمة», «معاينة الموقع», «الفريون» match the rest of the site.
PPM, SLA, AHU, FCU, VRF/VRV, HVAC stay in Latin letters as trade terms.
Plural-polite («لديكم / تحتاجونه / يمكنكم») in the new text, as in the existing FAQs.

### Not changed (owner decision)
"Every 3–4 months" stays on `/ac-maintenance-dubai`, `/ar/ac-maintenance-dubai` and the blog posts: general servicing advice, not the AMC recommendation.
The Arabic chiller page («زيارات وقائية مخطّطة») still uses the older wording; not part of this PR.

## `/ar/ac-maintenance-dubai` and `/ar/ac-duct-cleaning-dubai` — keyword pass (2026-11-15)

Written for search terms «صيانة مكيفات دبي» and «تنظيف دكت المكيف», not translated from the English. No new claims. «دكت» is the word people search with in the Gulf, so it leads the duct page's title, H1 and first paragraph; the existing «مجاري التكييف» wording stays elsewhere on the page and appears once in the first paragraph as a gloss.

### `/ar/ac-maintenance-dubai`
- **Title (54):** «صيانة مكيفات دبي — بإشراف مهندسين وفي نفس اليوم | AGEC» (was «صيانة مكيفات في دبي | خدمة وإصلاح وعقود | AGEC»)
- **Meta (149):** «صيانة مكيفات في دبي من مهندسين مرخّصين: خدمة وإصلاح وتنظيف وتعبئة غاز وعقود سنوية. الخدمة لمرة واحدة من 350 درهماً للوحدة. اتصل أو راسلنا على واتساب.» The old «استجابة خلال ساعة» was dropped: the English maintenance page makes no one-hour claim (the repair page does).
- **H1:** «صيانة مكيفات في دبي — خدمة وإصلاح وعقود سنوية» (was «صيانة المكيفات في دبي — خدمة، إصلاح، وعقود»; the definite article was dropped so the phrase matches what people search)
- **First paragraph (owner-approved; opening question dropped):** «يتولّى مهندسو AGEC المرخّصون صيانة مكيفات في دبي: الخدمة والإصلاح وتنظيف المبادلات والمجاري وتعبئة الغاز وعقود الصيانة السنوية، ليبقى مكيفك يبرّد بكفاءة ويستهلك كهرباء أقل — في الفلل والشقق والمكاتب.» The phrase is kept inside the sentence so it stays in the first 100 words.
- **H2:** «صيانة مكيفات في دبي بإشراف مهندسين مرخّصين» (was «صيانة هندسية موثوقة»)

### `/ar/ac-duct-cleaning-dubai`
- **Title (43):** «تنظيف دكت المكيف في دبي | فلل ومكاتب | AGEC» (was «تنظيف مجاري التكييف في دبي | فلل ومكاتب | AGEC»)
- **Meta (149):** «تنظيف دكت المكيف في دبي: تنظيف الدكت والمبادلات وصينية التصريف مع التعقيم وتقرير إنجاز مكتوب للفلل والشقق والمكاتب. اطلب عرض سعر أو أرسل صور الفتحات.»
- **H1:** «تنظيف دكت المكيف في دبي مع تقرير إنجاز»
- **First paragraph:** «تنظيف دكت المكيف (مجاري التكييف) يشمل الدكت والمبادلات والتصريف مع التعقيم، ثم نسلّمك تقريراً مكتوباً بما نظّفناه وما وجدناه. للفلل والشقق والمكاتب في جميع أنحاء الإمارات.»
- **H2:** «باقات تنظيف دكت المكيف في دبي» (was «اختر التنظيف المناسب لنظامك»)

Not changed: FAQs, Service/FAQ schema, «كل 3 إلى 4 أشهر» on the maintenance page.

## `/ar/services/chiller-maintenance-dubai` — new PPM checklist section (2026-11-15)

Mirrors the English "PPM checklist for chiller maintenance in Dubai" after the owner confirmed the planned-visit tasks. New text, for owner review. «صيانة دورية» is used for planned/PPM maintenance. The existing «زيارات وقائية مخطّطة» wording elsewhere on this page is unchanged.

**H2:** «قائمة الصيانة الدورية للتشيلر في دبي»

**Intro:** «ما تغطّيه كل زيارة صيانة دورية مخطّطة. تُصان التشيلرات المركزية في مناخ دبي عادةً وفق جدول فصلي، مع اهتمام إضافي قبل ذروة الصيف؛ ونحدّد التواتر حسب المحطة ونضمّنه العقد.»

**«جميع التشيلرات»**
1. فحص الضواغط والكهرباء وأنظمة الأمان
2. تحليل الفريون وفحص شحنته *(refrigerant analysis)*
3. أخذ عيّنات من الزيت وفحص حالته *(oil sampling)*
4. تنظيف أنابيب المكثّف والمبخّر *(tube cleaning)*
5. استبدال الفلاتر *(filter replacement)*
6. قياس معدّلات التدفّق وفروق درجات الحرارة مقابل قيم تصميم المحطة
7. التحقّق من التحكّم والتسلسل وضبط القيم والتعشيقات وقواطع الأمان
8. تسجيل القراءات وتتبّع اتجاه الأداء من زيارة إلى أخرى، وإصدار تقرير بعد كل زيارة *(performance trending)*

**«المحطات المبرّدة بالماء، إضافةً إلى ما سبق»**
1. مراجعة حالة مياه المكثّف ومعالجتها للتحكّم في الترسّب والاتّساخ والتآكل
2. فحص حالة حوض برج التبريد ودائرة مياه المكثّف

Per-item frequencies are not stated (hidden TODO). Only the existing general quarterly schedule is repeated.

## `/ar/ac-ducting-installation-dubai` and `/ar/services/hvac-installation-dubai` (2026-11-15) — merged with the SEO batch, for your review after the fact

Changes, so you can review them. The Arabic ducting page has no keyword of its own in `keyword-map.json`; it follows the English «ducting contractors dubai» using «دكت», the Gulf search word.

- **Ducting title (52):** «مقاول دكت تكييف في دبي | تركيب وتصنيع المجاري | AGEC»
- **Ducting H1:** «مقاول دكت تكييف في دبي — تركيب وتصنيع المجاري»
- **Ducting meta (145):** «مقاول دكت تكييف في دبي: تركيب المجاري وتصنيعها وتعديلها من الحديد المجلفن أو الألواح المعزولة مسبقاً، مع اختبار التسرّب وفق SMACNA. اطلب عرض سعر.»
- **Ducting first paragraph (new):** «AGEC مقاول دكت تكييف في دبي: نركّب مجاري الهواء ونصنّعها ونعدّلها، من الحديد المجلفن (GI) والألواح المعزولة مسبقاً، للفلل والمكاتب والمحلات والمباني التجارية في أنحاء الإمارات.» The second paragraph now starts «نعمل من منطلق هندسي:» so the "who we are" sentence is not repeated.
- **Ducting H2:** «مقاول دكت تكييف في دبي: ما نركّبه ونصنّعه» (was «ما الذي نركّبه ونصنّعه»)
- **Installation meta (147):** trimmed from 157 by dropping «التنفيذية» from «المخططات التنفيذية»; no other change.

## Phase 1 claim wording and 240 TR (2026-11-15) — Arabic changes for your review

The brief bans "licensed HVAC engineers" and similar claims, so the Arabic equivalents («مهندسون مرخّصون» etc.) were replaced with «بإشراف مهندسين» / «بإشراف فريق هندسي» (engineer-led).

**`/ar/ac-maintenance-dubai`**
- Meta (145): «صيانة مكيفات في دبي بإشراف مهندسين: خدمة وإصلاح وتنظيف وتعبئة غاز وعقود سنوية. الخدمة لمرة واحدة من 350 درهماً للوحدة. اتصل أو راسلنا على واتساب.»
- First paragraph now opens «يتولّى مهندسو AGEC صيانة مكيفات في دبي: …» (word «المرخّصون» removed).
- H2: «صيانة مكيفات في دبي بإشراف مهندسين»; card title «إشراف هندسي» (was «مهندسون مرخّصون»).

**`/ar/smart-thermostat-installation-dubai`**
- Meta (124) and intro: «…وتركيب سلك C بإشراف فريق هندسي.» (was «على يد مهندسي تكييف مرخّصين»).
- Body: «دع فريقنا الهندسي يتولّى كل شيء»; card name «تركيب بإشراف هندسي»; FAQ «يمدّ فنيّونا سلك C مناسباً…» (word «المرخّصون» removed).

**`/ar/services/vrf-vrv-systems`** (why-AGEC bullet): «… — بما في ذلك نظام VRF بسعة 224 TR في باسل مول بعجمان» replaces «وتم تنفيذ سعات تصل إلى 240 TR في مشروع واحد». 224 TR is the VRF system in the published Basil Mall case study; the owner's 240 TR project is not described as VRF.

**`/ar/services/dx-units`, `/ar/about`:** unchanged text; the 240 figure now comes from the one constant `LARGEST_PROJECT_TR`.

## Photo replacements (2026-11-15): Arabic alt text for review

The photos that showed the old JMR name were replaced (see PR "Replace JMR-branded photos"). New Arabic alt texts:
- `/ar/ac-duct-cleaning-dubai` hero (grille cleaning photo): «فني AGEC يفكّ شبكة تكييف لتنظيفها مع حماية الأرضية»
- `/ar/about` panel (duct cleaning equipment photo): «فنّي AGEC يجهّز معدات تنظيف مجاري التكييف في شقة بدبي»

## Phase 2: `/ar/ac-installation-dubai` (new, 2026-11-15) — Arabic for your review

New Arabic twin of `/ac-installation-dubai`, written from the owner's confirmed facts. Source: `src/app/(ar)/ar/ac-installation-dubai/page.tsx`. Please review these points:
- **Title (≈45):** «تركيب مكيفات في دبي | توريد وتركيب | AGEC»
- **H1:** «تركيب مكيفات في دبي: الوحدة الجديدة مشمولة والسعر بالطن»
- **Warranty, exact wording:** «تمنح الشركة المصنّعة ضماناً لمدة 5 سنوات على الكمبروسر. وتمنح AGEC ضماناً لمدة سنة واحدة على الوحدة الداخلية وعلى أعمال التركيب.» (never a 5-year AGEC warranty)
- **Unit names:** «مكيف سبليت», «مكيف كاسيت», «سبليت مجاري (دكت)», «نظام VRF للمنازل». The ducted split term is the open question in section 5 above («سبليت مجاري» vs «سبليت دكت»).
- **Brands line:** «العلامات التي نركّبها ونصلحها» (not «وكيل» / «معتمد» / «مركز خدمة»).
- **WhatsApp button:** «أرسل لنا صورة الغرفة على واتساب»; page name in the WhatsApp pre-fill: «تركيب المكيفات».
- **Prices** are read from `src/data/prices.ts`, not typed into the Arabic copy.
- The Arabic page has the MidPageCta form; the English page has the inline form (the inline form is English-only).

## Phase 2: `/ar/ac-repair-dubai`, `/ar/ac-maintenance-dubai` — NOT changed

The English pages gained prices and six symptom sections. The Arabic twins were left as they are (no call-out fee, no symptom sections), so they now trail the English pages. Say if you want the Arabic updated next.

## Phase 2b (2026-11-15): no Arabic changes

The new Mira Oasis, Al Wasl and Sustainable City area pages and the photo additions are English only. Nothing in `/ar/*` changed in this step.

## Old company name removed (2026-11-15) — Arabic changes for your review

Removed «التاهر غبون للمقاولات الهندسية» from:
- `/ar` hero: «شركة AGEC تقدّم حلول التكييف والتهوية…»
- `/ar/about` meta: «AGEC مقاول تكييف وكهروميكانيك وصيانة في دبي…»
- `/ar/about` intro: «تأسّست في دبي عام 2022 على يد {FOUNDER}، وAGEC شركة مقاولات تكييف…»


---

## Repair FAQs added Nov 2026 — `src/data/prices-ar.ts`, `src/app/(ar)/ar/ac-repair-dubai/page.tsx`

**Status: REVIEWED AND APPROVED by the supervisor on the preview (call-out fee, parts and compressor answers).**

Translations of the owner's English answers (call-out fee AED 100 excl. VAT / AED 105 incl. VAT, deducted from the
repair bill; parts carried on the van; parts and compressor lead times). Numbers are read from `repairRows`.
Reviewed terms: capacitor (مكثّف التشغيل), contactor (كونتاكتور), PCB fuse (فيوز اللوحة الإلكترونية), compressor
(كمبروسر) and «سيارتنا» for "on the van".


---

## Owner answers, services (PR B, Nov 2026)

**Status: REVIEWED AND APPROVED by the supervisor (22 Nov 2026), with the ducted wording below applied.** Translations of the English owner answers. The English is the source of truth; every fact below appears in both languages.

### `/ar/ac-repair-dubai`: 90-day repair warranty (translated from the English FAQ that went live in #89)

- FAQ «هل تقدّمون ضماناً على الإصلاحات؟» and the one-line note under the steps («كل إصلاح يأتي مع ضمان على الصنعة لمدة 90 يوماً…», linking to `#faqs`).
- Approved terms: ضمان على الصنعة (workmanship warranty), ضمان الشركة المصنّعة (manufacturer's warranty), ارتفاع الجهد الكهربائي المفاجئ (power surge).

### Other Arabic changes in this PR

- Ducted wording follows `prices-ar.ts` («وحدة مخفية (دكت)»): «سبليت ومخفي (دكت) – DX» (AMC table), «وحدة مخفية (دكت)» and «فيلا بنظام الدكت» (installation durations), «أنظمة الدكت وVRF» (pressure-test line).
- `/ar/ac-installation-dubai`: included list (pressure test with nitrogen, vacuum below 500 microns, commissioning sheet, handover), the "test and hand over" step, duration FAQ (split same day; ducted villa 2–4 weeks, VRF villa 3–6 weeks, excluding approvals), included-in-price FAQ, new NOC FAQ.
- `/ar/ac-amc-dubai`: building PPM schedule table (eight plant types). Terms: وحدات مناولة الهواء (AHU), الهواء الطازج (FAHU), الوحدات المجمّعة (Package), مضخات المياه المثلجة (chilled-water pumps).
- `/ar/ac-maintenance-dubai`: FAQ on what a full AC overhaul includes.
- `/ar/ac-duct-cleaning-dubai`: report FAQ now mentions before and after photos.
- `/ar/services/tab-testing-adjusting-balancing-dubai`: "what do I receive" FAQ (PDF format, photos, calibrated instruments) and a new report-timing FAQ (draft 3–5 working days, final within 2 days of comments).
- `/ar/services/hvac-installation-dubai`: handover FAQ (walk-through, controller operation, warranty documents, commissioning sheet).

---

## Smart thermostat: video, photo, price table, H2 (keyword-plan PR, Nov 2026)

**Status: REVIEWED AND APPROVED by the supervisor (22 Nov 2026).** `/ar/smart-thermostat-installation-dubai` gained a Google Nest section (`id="google-nest"`).

- **H2:** «تركيب منظم حرارة Google Nest في دبي»
- **Photo alt:** «منظم حرارة Google Nest Learning مع حساس الحرارة، توريد وتركيب AGEC في دبي»
- **Video:** the owner's YouTube Short (the video's own title stays in English: "Google Nest Thermostat Installation in Dubai – Stop Cooling an Empty Home").
  - Thumbnail alt: «معاينة فيديو عن تركيب ثرموستات Google Nest في دبي»
  - Play button label: «تشغيل الفيديو: تركيب ثرموستات Google Nest في دبي»
  - VideoObject description (Arabic): «كيف يستخدم ثرموستات Google Nest الذي تركّبه AGEC في دبي روتين المنزل والخروج وتحديد الموقع حتى لا تبرّد منزلاً فارغاً.»
- **Price table** (numbers read from `src/lib/pricing.ts`, not typed): heading «أسعار الثرموستات الذكي»; rows «Google Nest: توريد الجهاز فقط», «ecobee: توريد الجهاز فقط», «التركيب لكل ثرموستات», «محوّل Drop-air (لأنظمة VRF/VRV أو حيثما يلزم)», «Google Nest: توريد وتركيب», «ecobee: توريد وتركيب» («من» before the two bundles).
- **Price notes:** «يؤكَّد السعر النهائي بعد فحص توافق مجاني. يُضاف محوّل Drop-air (750 درهماً) فقط حيثما يحتاجه نظامك، مثل VRF/VRV.» and the VAT line «جميع الأسعار لا تشمل ضريبة القيمة المضافة 5%.»

There is no Arabic twin of `/vrf-maintenance-dubai`, so the VRF price (AED 250 per indoor unit, per visit) has no Arabic text yet.


---

## HVAC-for-MEP approvals wording (`fix/ar-mep-approvals`, 22 Nov 2026)

**Status: WRITTEN AND APPROVED by the supervisor.** Owner decision: AGEC prepares the drawings and submits and follows up the approvals. This replaces the earlier «يقدّم الاستشاري طلبات موافقات الجهات المختصة…» wording on `/ar/mep-contractors-dubai` (`MEP_AR` in `src/data/long-services-ar.ts`).

- **Section «موافقات الجهات المختصة», last paragraph:** «نُعِدّ المخططات ونقدّم طلبات الموافقات ونتابعها نيابةً عنك.»
- **FAQ «هل تتولّون موافقات الجهات المختصة؟», answer:** «نعم. نُعِدّ المخططات ونقدّم طلبات الموافقات ونتابعها نيابةً عنك.»
- Matches the English MEP page: "We prepare the drawings and submit and follow up on approvals for you."


---

## TAB page: real sample report, real result, instruments (`claude/tab-proof`, 22 Nov 2026)

**Status: WRITTEN AND APPROVED by the supervisor.** `/ar/services/tab-testing-adjusting-balancing-dubai` gained a section (`extraSection`) with three strings. The PDF behind the link is the English sample report.

- **Sample link:** «نموذج تقرير اختبار وموازنة (TAB) من مشروع حقيقي، بعد إزالة بيانات العميل — PDF»
- **Real result:** «نتيجة حقيقية: وحدة ملف مروحة (FCU) بقدرة 5 طن مع 3 فتحات تغذية. التدفق التصميمي 2,074 CFM والمقاس 1,972 CFM، أي 96% من التصميم وضمن حدود التفاوت.»
- **Instruments line:** «نمتلك 27 جهاز قياس لأعمال الاختبار والموازنة، جميعها معايَرة لدى مختبر معتمد بشهادات قابلة للتتبّع، وتُقدَّم الشهادات مع بيان طريقة العمل والتقرير النهائي.»

Not translated (English only): the 27-row instruments table and the consultant FAQ.

### Standards wording softened (`claude/tab-proof`, 22 Nov 2026) — REVIEWED AND APPROVED by the supervisor

Written to match the English change («where the specification refers to them»); the three changes below are approved.

- **Overview paragraph:** «— وفق مواصفات المشروع، وحيثما تشير إليها نتبع دليل ASHRAE Guideline 0 وكود CIBSE للتشغيل التجريبي.» (was «— وفق دليل ASHRAE Guideline 0 وكود CIBSE للتشغيل التجريبي.»)
- **Why-AGEC bullet:** «منهجية وفق مواصفات المشروع، تتبع ASHRAE 111 وSMACNA وكود CIBSE للتشغيل التجريبي / ASHRAE Guideline 0 حيثما تُحدَّد، مع توثيق منهجي» (was «منهجية وفق ASHRAE 111 وSMACNA وكود CIBSE للتشغيل التجريبي / ASHRAE Guideline 0 مع توثيق منهجي»)
- **FAQ «ما المعايير التي تتبعونها؟»:** now starts «نعمل وفق مواصفات المشروع أولاً. وحيثما تشير إليها المواصفات، تتبع منهجيتنا…» (was «تتبع منهجيتنا…»)

---

## HVAC-for-MEP page: standards wording softened (`fix/mep-standards-softening`, 22 Nov 2026) — AWAITING SUPERVISOR REVIEW

Same softening as the TAB page, written with the approved phrasing «نعمل وفق مواصفات المشروع أولاً، وحيثما تشير إليها…» (`MEP_AR` in `src/data/long-services-ar.ts`). English: "We work to the project specification first. Where it refers to them, we follow ASHRAE 111, SMACNA and CIBSE…".

- **Testing and commissioning paragraph:** «…وتُسجَّل النتائج. نعمل وفق مواصفات المشروع أولاً، وحيثما تشير إليها نتّبع إرشادات ASHRAE 111 وSMACNA وCIBSE ونسلّم القيم المقاسة، لا شهادة إنجاز فقط.» (was «…وتُسجَّل النتائج. نتّبع إرشادات ASHRAE 111 وSMACNA وCIBSE ونسلّم…»)
- **FAQ «هل تقدّمون وثائق التشغيل التجريبي والتسليم؟» (commissioning and handover), answer:** «نعم. تُختبر أنظمة التكييف وتُوازن وتُشغَّل تجريبياً، وتُسجَّل قيم التدفّق والإعدادات المقاسة وتُسلَّم. نعمل وفق مواصفات المشروع أولاً، وحيثما تشير إليها نتّبع إرشادات ASHRAE 111 وSMACNA وCIBSE.» (was «…وتُسلَّم، وفق إرشادات ASHRAE 111 وSMACNA وCIBSE.»)

---

## T-08 phase 2: cross-link lines on the paired pages (`seo/t08-intent-pairs`, 9 Dec 2026) — AWAITING REVIEW

Each Arabic twin now has a "Looking for X instead?" line under its opening paragraph, mirroring the new English lines. The linked words are the anchor. Two targets have no Arabic page yet, so those lines link to the English page and say «(بالإنجليزية)».

- **`/ar/ac-installation-dubai`** (`src/app/(ar)/ar/ac-installation-dubai/page.tsx`) → `/ar/services/hvac-installation-dubai`
  «تركّب أنظمة تكييف لمبنى أو تجهيزات داخلية أو مشروع تجاري؟ اطّلع على **تركيب أنظمة التكييف للمشاريع** ←»
  English: "Installing HVAC for a building, fit-out or commercial project instead? See HVAC installation for projects →"
- **`/ar/services/hvac-installation-dubai`** → `/ar/ac-installation-dubai`
  «تركّب مكيفات في فيلا أو شقة؟ اطّلع على **تركيب مكيفات في دبي** ←»
  English: "Installing AC in a villa or apartment instead? See AC installation in Dubai →"
- **`/ar/services/vrf-vrv-systems`** → `/vrf-maintenance-dubai` (English page)
  «لديك نظام VRF قائم يحتاج إلى صيانة أو إصلاح؟ اطّلع على **صيانة أنظمة VRF** (بالإنجليزية) ←»
  English: "Already have a VRF system that needs servicing or repair? See VRF maintenance →"
- **`/ar/services/tab-testing-adjusting-balancing-dubai`** → `/air-balancing-dubai` (English page)
  «غرف في فيلتك أو شقتك حارّة جداً أو باردة جداً؟ اطّلع على **موازنة الهواء للمنازل** (بالإنجليزية) ←»
  English: "Rooms in your villa or apartment too hot or too cold? See air balancing for homes →"

The Arabic opening paragraphs were not changed.

## Review request kit (`seo/days-8-30`, 9 Dec 2026) — APPROVED

**Status: REVIEWED AND APPROVED by the supervisor (9 Dec 2026): card, contact-form line and WhatsApp messages.**

**Printed card** (`public/downloads/agec-review-card-a6.pdf` / `.png`, generated by `scripts/generate-review-card.mjs`):
- «هل أنت راضٍ عن عملنا؟» — English: "Happy with our work?"
- «امسح الرمز واترك تقييماً على Google.» — English: "Scan the code to leave us a Google review."
- «شكراً لاختيارك AGEC.» — English: "Thank you for choosing AGEC."

**Contact form, "Message sent" box** (`src/components/ContactForm.tsx`, Arabic contact page):
- «هل أنت راضٍ عن عملنا؟ **اترك تقييماً على Google**» — English: "Happy with our work? Leave a review on Google" ("اترك تقييماً على Google" is the wording already used on the site)

**WhatsApp messages for technicians** (`docs/review-requests.md`, not on the site):
- After the job: «مرحباً {اسم العميل}، شكراً لاختيارك AGEC اليوم. إذا كنت راضياً عن العمل، هل يمكنك ترك تقييم قصير لنا على Google؟ لن يستغرق أكثر من دقيقة: {الرابط} شكراً لك، {اسم الفني}، فريق AGEC»
  English: "Hi {name}, thank you for choosing AGEC today. If you're happy with the work, would you leave us a short Google review? It takes about a minute: {link} Thank you, {technician}, AGEC"
- Reminder: «مرحباً {اسم العميل}، تذكير بسيط: إذا كان لديك دقيقة، يسعدنا تقييمك لعملنا على Google: {الرابط} شكراً لك، فريق AGEC»
  English: "Hi {name}, a quick reminder: if you have a minute, we'd appreciate your review of our work on Google: {link} Thank you, AGEC"

## Near-page-1 FAQs (`seo/near-page-1`, 13 Dec 2026)

**Status: PENDING REVIEW.** Three new FAQ entries (visible on the page and in the FAQPage schema). Every price comes from the data files (`src/data/prices.ts`, `src/lib/pricing.ts`); facts are the same as the English pages.

- **`src/app/(ar)/ar/ac-amc-dubai/page.tsx`** (`/ar/ac-amc-dubai`)
  - Q: «ماذا يشمل عقد صيانة المباني في دبي؟» — English: "What does a building AMC in Dubai cover?"
  - A: «كامل منظومة التكييف والتهوية في المبنى تحت عقد واحد: وحدات السبليت والمخفي (دكت)، وVRF/VRV، والتشيلرات، ووحدات مناولة الهواء (AHU) ووحدات الهواء الطازج (FAHU)، ووحدات ملف المروحة (FCU)، والتهوية. تتبع زيارات الصيانة الوقائية المخطّطة نوع المعدّة، مثلاً كل 3 أشهر لوحدات السبليت والمخفي DX، وشهرياً لوحدات AHU وFAHU، وشهرياً مع صيانة كبرى سنوية للتشيلرات. وتُعالَج الأعطال وفق مستويات الاستجابة (SLA): الطارئ خلال 4 ساعات، والعاجل في نفس اليوم، والاعتيادي خلال 48 ساعة، وتستلمون تقرير خدمة مع صور بعد كل زيارة.»
    English: "All the HVAC plant in the building under one contract: split and ducted units, VRF/VRV, chillers, AHUs and FAHUs, FCUs and ventilation. Planned preventive maintenance visits follow the plant type, for example quarterly for split and ducted DX units, monthly for AHUs and FAHUs, and monthly plus an annual major service for chillers. Breakdowns follow the SLA tiers (emergency within 4 hours, urgent the same day, routine within 48 hours), and you receive a service report with photos after every visit."
- **`src/app/(ar)/ar/smart-thermostat-installation-dubai/page.tsx`** (`/ar/smart-thermostat-installation-dubai`)
  - Q: «هل يمكنكم استبدال ثرموستات المكيّف القديم في دبي؟» — English: "Can you replace my old AC thermostat in Dubai?"
  - A: «نعم. نبدأ بفحص توافق مجاني، ونمدّ سلك C عند الحاجة، ثم نركّب الثرموستات الذكي الجديد ونختبره ونضبط التطبيق. Google Nest مع التوريد والتركيب من {1,150} درهم، وecobee من {1,020} درهم، والتركيب فقط {300} درهم، ومحوّل Drop-air {750} درهم فقط حيثما يلزم. جميع الأسعار لا تشمل ضريبة القيمة المضافة 5%.»
    English: "Yes. We start with a free compatibility check, run a C-wire where needed, then fit, test and set up the new smart thermostat and its app. Google Nest supplied and installed from AED 1,150, ecobee from AED 1,020, installation only AED 300, and the Drop-air adaptor AED 750 only where needed. All prices exclude 5% VAT."
- **`src/app/(ar)/ar/ac-duct-cleaning-dubai/page.tsx`** (`/ar/ac-duct-cleaning-dubai`)
  - Q: «كم سعر تنظيف مجاري المكيف في دبي؟» — English: "How much is AC duct cleaning in Dubai?"
  - A: «{300} درهم لكل جهاز. يشمل السعر حماية المكان، وفك فتحات التغذية والراجع وتنظيفها، وتنظيف المجاري وتعقيمها، وتنظيف الملفات والمروحة، وغسل صينية التصريف وأنبوبها، وتقرير الإنجاز المكتوب. يُؤكَّد الإجمالي في عرض سعر مكتوب بحسب عدد الأجهزة. جميع الأسعار لا تشمل ضريبة القيمة المضافة 5%.»
    English: "AED 300 per machine. The price covers area protection, supply and return grilles dismantled and cleaned, ducts cleaned and disinfected, coils and blower cleaned, drain tray and pipe flushed, and the written completion report. The total is confirmed in a written quote by number of machines. All prices exclude 5% VAT."
    Note: this is the first price shown on the Arabic duct-cleaning page (same AED 300 per machine as the English page).

## FAHU maintenance section (`seo/fahu-maintenance`, 13 Dec 2026)

**Status: PENDING REVIEW.** New section on `/ar/services/ventilation-fresh-air` (`src/components/FahuMaintenanceSection.tsx`). The facts come only from the commercial AMC maintenance table on `/ar/ac-amc-dubai` (AHU/FAHU row: monthly; filters, belts, bearings, coils, dampers, drain). The terms reuse that page's wording.

- H2: «صيانة وحدات الهواء الطازج (FAHU) في دبي» — English: "FAHU maintenance in Dubai"
- «صيانة وحدات الهواء الطازج (FAHU) جزء من **عقد الصيانة للمباني والمنشآت التجارية**: تحصل الوحدات على زيارة صيانة وقائية مخطّطة شهرياً، تشمل كل زيارة:» (link → `/ar/ac-amc-dubai#commercial-amc`)
  English: "FAHU maintenance is part of our commercial building AMC: fresh air handling units get a monthly planned preventive maintenance visit. Each visit covers:"
- List: «الفلاتر» / «السيور» / «المحامل» / «الملفات» / «الدامبرات» / «التصريف» — English: Filters / Belts / Bearings / Coils / Dampers / Drain

## Service pages strengthened (`seo/strengthen-services`, 27 Dec 2026)

**Status: PENDING REVIEW.** New Arabic copy on six service pages and the thermostat page. Every fact is taken from the matching English page or from existing site content (the owner-confirmed installation timeline and handover FAQ on `/services/hvac-installation-dubai`, the Basil Mall case study in `src/data/projects.ts`, the existing design and chiller copy, and the AMC terms on `/ac-amc-dubai`). No new claims.

- **`src/app/(ar)/ar/services/vrf-vrv-systems/page.tsx`** (`/ar/services/vrf-vrv-systems`)
  - Intro: «تصميم وتركيب أنظمة VRF وVRV الجديدة للفلل والمكاتب والمباني: … هذه الصفحة للأنظمة الجديدة؛ أما النظام المركّب مسبقاً فتغطّيه صيانة أنظمة VRF.» — English: "VRF and VRV design and installation for new systems in villas, offices and buildings: … This page is for new systems; a system that is already installed is covered by VRF maintenance."
  - H2 «مراحل تركيب نظام VRF» — "How a VRF installation runs": 8 steps with durations, copied from the English page (survey and heat load 1–2 days; design and quote 2–5 working days; approvals 1–4 weeks; first fix 2–3 weeks; second fix 2–5 days; pressure test and vacuum 1–2 days incl. 24-hour hold; commissioning 1–2 days; handover same day). Note: «تستغرق فيلا بنظام VRF عادةً من 3 إلى 6 أسابيع إجمالاً، دون احتساب الموافقات.» — "A VRF villa typically takes 3 to 6 weeks in total, excluding approvals."
  - H2 «ما تستلمه عند التسليم» — "What you receive at handover": 5 items (commissioned system; walk-through and controllers; warranty documents; commissioning sheet; equipment and as-built information).
  - FAQ (4): «هل هذه الصفحة عن صيانة أنظمة VRF؟» — "Is this page about VRF maintenance?"; «كم يستغرق تركيب نظام VRF؟» — "How long does a VRF installation take?"; «كيف تختبرون مواسير غاز التبريد؟» — "How do you test the refrigerant piping?"; «هل يمكن أن تتجاوز سعة الوحدات الداخلية سعة الوحدات الخارجية؟» — "Can the indoor units add up to more than the outdoor capacity?" (Basil Mall: 224 TR on approx. 166 TR, 135%, signed off by LG).
- **`src/app/(ar)/ar/services/hvac-design/page.tsx`** (`/ar/services/hvac-design`)
  - Intro: «تصميم أنظمة التكييف في دبي: حسابات الحمل الحراري، واختيار النظام، … أما تنفيذ النظام في الموقع فخدمة منفصلة: تركيب أنظمة التكييف للمشاريع.» — "HVAC design in Dubai: heat load calculations, system selection, … Installing the system on site is a separate service, HVAC installation for projects."
  - Cross-link: «تحتاج أيضاً إلى تركيب النظام المصمَّم وتشغيله تجريبياً؟ اطّلع على تركيب أنظمة التكييف للمشاريع ←» — "Need the designed system installed and commissioned as well? See HVAC installation for projects →"
  - H2 «مراحل تصميم نظام التكييف» — "How an HVAC design runs": 6 steps (brief and drawings; heat load; system selection; duct and piping design; MEP coordination; documentation).
  - H2 «ما تستلمه» — "What you receive": 5 items (load calculations; duct and piping layouts; manufacturer-neutral schedules; construction drawings and specifications; check against ASHRAE, project spec and green-building requirements).
  - FAQ (4): design vs installation; designing for another contractor; how the heat load is calculated; reviewing an existing design.
- **`src/app/(ar)/ar/services/chiller-maintenance-dubai/page.tsx`** (`/ar/services/chiller-maintenance-dubai`)
  - Title: «صيانة التشيلر في دبي | الإصلاح والتركيب | AGEC» — "Chiller Maintenance Dubai | Repair & Installation | AGEC"
  - H1: «صيانة التشيلر في دبي: إصلاح وتركيب محطات التبريد بالهواء والماء» — "Chiller Maintenance in Dubai: Repair and Installation of Air- and Water-Cooled Plant"
  - Intro addition: «تغطّي هذه الصفحة محطة التشيلر نفسها؛ ولضمّ كل وحدات المبنى في عقد واحد، اطّلع على عقد صيانة المباني التجارية.» — "This page covers the chiller plant itself; to put every unit in a building under one contract, see the commercial building AMC."
  - Cross-link → `/ar/ac-amc-dubai#commercial-amc`: «تريد التشيلرات ووحدات مناولة الهواء ووحدات FCU والسبليت في عقد واحد للمبنى؟» — "Want chillers, AHUs, FCUs and split units under one building contract?"
  - FAQ: «هل صيانة التشيلر هي نفسها عقد صيانة المبنى؟» — "Is chiller maintenance the same as a building AMC?"
- **`src/app/(ar)/ar/services/hvac-installation-dubai/page.tsx`** — intro now says «للمباني والمشاريع: المباني الجديدة والتجهيزات الداخلية ومشاريع الفلل المتعددة … أما فيلا واحدة أو شقة بسعر لكل طن فتغطّيها صفحة تركيب مكيفات في دبي.» — "for buildings and projects: new builds, fit-outs and multi-villa developments … A single villa or apartment priced per ton is covered by AC installation in Dubai."
- **`src/app/(ar)/ar/services/tab-testing-adjusting-balancing-dubai/page.tsx`** — intro addition: «هذه الخدمة للمشاريع والاستشاريين والمقاولين؛ أما الغرف الحارّة أو الباردة في فيلا أو شقة واحدة فتغطّيها موازنة الهواء للمنازل.» — "This service is for projects, consultants and contractors; rooms too hot or too cold in a single villa or apartment are covered by air balancing for homes."
- **`src/app/(ar)/ar/services/page.tsx`** (`/ar/services`)
  - H2 «ما الخدمة التي تحتاجها؟» — "Which service do you need?": 5 rows pairing similar pages (installation homes vs projects; VRF installation vs maintenance; one-off service vs AMC; chiller vs building AMC; design vs installation).
  - FAQ (3): «هل تعملون في المنازل وكذلك في المشاريع التجارية؟» — "Do you work on homes as well as commercial projects?"; «هل يمكن لـ AGEC تصميم النظام نفسه وتركيبه وصيانته؟» — "Can AGEC design, install and maintain the same system?"; «ما الإمارات التي تغطّونها؟» — "Which emirates do you cover?"
- **`src/app/(ar)/ar/smart-thermostat-installation-dubai/page.tsx`** — new FAQ «هل يعتمد التوافق على ماركة المكيّف؟» — "Does compatibility depend on the AC brand?" (control system, not the logo; the same brand list already shown on the English page).

## Search texts (`seo/geo-texts-dec-2026`, 29 Dec 2026)

**Status: PENDING REVIEW.** Published on the owner's approval; a native speaker has not read it yet. «تصليح» is the word used in Arabic searches, so it leads the repair title and H1. Prices come from `src/data/prices.ts`; no new claims.

- **`/ar/ac-repair-dubai`**: title, description, H1, first paragraph and 4 new FAQs (price, night visits, what to do while waiting, areas).
- **`/ar/ac-duct-cleaning-dubai`**: title, description, first paragraph and the answer to «كم تستغرق الفيلا؟» (about 1 hour per machine).
- **`/ar/ac-maintenance-dubai`**: title, first paragraph and the electricity-bill answer (the 20–30% figure had no source and was removed).
- **`/ar/ac-service-prices-dubai`** (new page): price list and «كيف تقارن بين عرضَي سعر». English twin: `/blog/ac-service-prices-dubai`.
- **`/ar`**: «AGEC في سطور» and 4 FAQs.
