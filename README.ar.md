<div dir="rtl">

# dz-form-components

[![CI](https://github.com/HassanMak29/dz-form-components/actions/workflows/ci.yml/badge.svg)](https://github.com/HassanMak29/dz-form-components/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

> 🇩🇿 مكوّنات نماذج React + TypeScript بأسلوب shadcn للمدخلات الجزائرية.
> _[English](./README.md)_

عناصر تحكّم للنماذج، متاحة وثلاثية اللغة (عربية / فرنسية / إنجليزية)، مع البيانات
وقواعد التحقّق مدمجة:

| المكوّن              | الوظيفة                                                       |
| -------------------- | ------------------------------------------------------------- |
| `WilayaSelect`       | قائمة منسدلة بـ **58 ولاية**، بأسماء ثلاثية اللغة.            |
| `CommuneSelect`      | قائمة بلديات **تابعة** للولاية المختارة.                      |
| `AlgerianPhoneInput` | حقل هاتف ببادئة ثابتة **`213+`** مع تحقّق فوري.               |
| `RCInput`            | حقل السجل التجاري (`YY/WW-SSSSSSS[ L]`) مع التحقّق.           |
| `NIFInput`           | حقل رقم التعريف الجبائي (NIF) المكوّن من 15 رقمًا مع التحقّق. |

- ✅ **58 ولاية و1541 بلدية** مدمجة (ثلاثية اللغة + رموز بريدية).
- ✅ مبنية على عناصر **[Radix UI](https://www.radix-ui.com/)** — متاحة افتراضيًا.
- ✅ تنسيق **Tailwind v4** ومتوافقة مع رموز تصميم **shadcn** (ترث سِمتك).
- ✅ دعم كامل للكتابة من اليمين إلى اليسار (RTL) للعربية.
- ✅ ESM + CJS، أنواع TypeScript، تدعم React 18 و19.

## التثبيت

```bash
npm install dz-form-components
# الاعتماديات النظيرة (غالبًا لديك مسبقًا)
npm install react react-dom
```

## التنسيق

تستخدم المكوّنات رموز تصميم بأسلوب shadcn (`--background`، `--input`،
`--ring`…). أمامك خياران:

**1. تستخدم shadcn/ui مسبقًا؟** استورد ملف الأنماط للأدوات المدمجة فقط — وسترث
المكوّنات سِمتك الحالية تلقائيًا:

```ts
import "dz-form-components/styles.css";
```

**2. لا تستخدم Tailwind/shadcn؟** نفس الاستيراد يوفّر قيمًا افتراضية فاتحة/داكنة
جاهزة (دون أي إعداد لـ Tailwind). أضف صنف `dark` إلى عنصر أب للتبديل إلى الوضع
الداكن.

> ملف CSS المرفق يحتوي **فقط على الأدوات التي تستعملها هذه المكوّنات** ولا يتضمّن
> إعادة ضبط شاملة (reset)، لذا لن يُفسد أنماط تطبيقك الأساسية.

## الاستخدام

### الولاية والبلدية (قوائم تابعة)

```tsx
import { useState } from "react";
import { WilayaSelect, CommuneSelect } from "dz-form-components";
import type { WilayaValue, CommuneValue } from "dz-form-components";
import "dz-form-components/styles.css";

export function AddressForm() {
  const [wilaya, setWilaya] = useState<WilayaValue | null>(null);
  const [commune, setCommune] = useState<CommuneValue | null>(null);

  return (
    <div className="space-y-3">
      <WilayaSelect lang="ar" value={wilaya?.code} onChange={setWilaya} />

      <CommuneSelect
        lang="ar"
        wilayaCode={wilaya?.code}
        value={commune?.name.fr}
        onChange={setCommune}
        showPostCode
      />

      {commune && <p>الرمز البريدي: {commune.postCode ?? "—"}</p>}
    </div>
  );
}
```

تبقى `CommuneSelect` **معطّلة حتى تُختار الولاية**، وتُعيد ضبط نفسها كلما تغيّرت
الولاية الأمّ.

### الهاتف الجزائري

```tsx
import { AlgerianPhoneInput } from "dz-form-components";

<AlgerianPhoneInput
  onChange={({ nsn, e164, validation }) => {
    // nsn: "661234567"، e164: "+213661234567"، validation.valid: true
  }}
/>;
```

يُدخل المستخدم الرقم الوطني فقط، والبادئة `213+` ثابتة. يُقبل كلٌّ من الجوّال
(`5x/6x/7x`) والثابت (`2x/3x/4x`).

### السجل التجاري ورقم التعريف الجبائي

```tsx
import { RCInput, NIFInput } from "dz-form-components";

<RCInput
  onChange={({ value, normalized, validation }) => {
    // normalized: "16/16-0123456 B" عند الصحّة
  }}
/>

<NIFInput
  onChange={({ value, validation }) => {
    // القيمة أرقام فقط، بحد أقصى 15
  }}
/>
```

تتحقّق الحقول عند فقدان التركيز افتراضيًا (مرّر `validateOnBlur={false}` للتحقّق
الفوري)، وتوفّر `invalid` لتنسيق الأخطاء المُتحكَّم به.

## اللغات و RTL

كل مكوّن يقبل خاصية `lang` (`"ar" | "fr" | "en"`، الافتراضي `"fr"`). تمرير
`"ar"` يحوّل التسميات إلى العربية ويضبط `dir="rtl"` على عنصر التحكّم.

```tsx
<WilayaSelect lang="ar" />
```

## مساعِدات البيانات والتحقّق

تُصدَّر نفس البيانات والقواعد التي تشغّل المكوّنات لاستعمالك الخاص:

```ts
import {
  getWilayas, // () => Wilaya[]  (كل الـ 58)
  getWilaya, // (code) => Wilaya | undefined
  getCommunes, // (wilayaCode) => Commune[]
  validateRC,
  validateNIF,
  validateNIS,
  validatePhone,
  formatPhoneNational,
  localized, // (name, lang) => string
} from "dz-form-components";

getWilaya("16")?.name.ar; // "الجزائر"
getCommunes("16").length; // 57
validatePhone("0661234567").valid; // true
formatPhoneNational("+213661234567"); // "0661 23 45 67"
```

> تحتاج واجهة API مُستضافة أو أدوات تحقّق صرفة؟
> راجع [`dz-wilaya-api`](https://github.com/HassanMak29/dz-wilaya-api) و
> [`dz-id-validator`](https://github.com/HassanMak29/dz-id-validator).

## مرجع المكوّنات

### `WilayaSelect`

| الخاصية       | النوع                              | الافتراضي | ملاحظات                          |
| ------------- | ---------------------------------- | --------- | -------------------------------- |
| `value`       | `string`                           | —         | رمز الولاية المُتحكَّم (`"16"`). |
| `onChange`    | `(v: WilayaValue \| null) => void` | —         | يُطلَق مع كائن الولاية الكامل.   |
| `lang`        | `"ar" \| "fr" \| "en"`             | `"fr"`    | لغة التسميات والاتجاه.           |
| `showCode`    | `boolean`                          | `true`    | إضافة رمز الولاية أمام الخيار.   |
| `placeholder` | `string`                           | مُترجَم   | —                                |
| `disabled`    | `boolean`                          | `false`   | —                                |

### `CommuneSelect`

| الخاصية               | النوع                               | الافتراضي | ملاحظات                          |
| --------------------- | ----------------------------------- | --------- | -------------------------------- |
| `wilayaCode`          | `string`                            | —         | الولاية الأمّ؛ مطلوبة للتعبئة.   |
| `value`               | `string`                            | —         | البلدية المُتحكَّمة (اسم فرنسي). |
| `onChange`            | `(v: CommuneValue \| null) => void` | —         | يُطلَق مع كائن البلدية الكامل.   |
| `lang`                | `"ar" \| "fr" \| "en"`              | `"fr"`    | —                                |
| `showPostCode`        | `boolean`                           | `false`   | إضافة الرمز البريدي للخيارات.    |
| `disabledPlaceholder` | `string`                            | مُترجَم   | يظهر قبل اختيار الولاية.         |

### `AlgerianPhoneInput`

| الخاصية          | النوع                                 | الافتراضي | ملاحظات                           |
| ---------------- | ------------------------------------- | --------- | --------------------------------- |
| `value`          | `string`                              | —         | الرقم الوطني (أرقام، دون `213+`). |
| `onChange`       | `({ nsn, e164, validation }) => void` | —         | `e164` يكون `null` عند الخطأ.     |
| `validateOnBlur` | `boolean`                             | `true`    | إظهار الأخطاء بعد فقدان التركيز.  |
| `invalid`        | `boolean`                             | —         | فرض تنسيق الخطأ.                  |

### `RCInput` / `NIFInput`

| الخاصية          | النوع                                         | الافتراضي | ملاحظات                        |
| ---------------- | --------------------------------------------- | --------- | ------------------------------ |
| `value`          | `string`                                      | —         | القيمة المُتحكَّمة.            |
| `onChange`       | `({ value, normalized, validation }) => void` | —         | `normalized` يُضبط عند الصحّة. |
| `validateOnBlur` | `boolean`                                     | `true`    | —                              |
| `invalid`        | `boolean`                                     | —         | فرض تنسيق الخطأ.               |

كما تُمرَّر جميع خصائص input/select الأصلية و`className`.

## التطوير

```bash
npm install
npm run build:data   # إعادة توليد src/data/wilayas.ts من dz-wilaya-api
npm run typecheck
npm test
npm run build        # tsup (JS+الأنواع) + Tailwind (styles.css)
```

تُولَّد البيانات المدمجة من
[`dz-wilaya-api`](https://github.com/HassanMak29/dz-wilaya-api). ضع ذلك المستودع
بجوار هذا المستودع ثم نفّذ `npm run build:data` لتحديثها.

## الرخصة

[MIT](./LICENSE) © HassanMak29

---

جزء من منظومة المطوّر الجزائري:
[`dz-id-validator`](https://github.com/HassanMak29/dz-id-validator) ·
[`dz-wilaya-api`](https://github.com/HassanMak29/dz-wilaya-api) ·
**`dz-form-components`**

</div>
