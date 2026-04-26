# Najla Website

واجهة `React + Vite + Three.js` لموقع Najla' Flowers. المشروع يجمع بين محتوى أعمال واضح وتجربة بصرية خفيفة نسبيًا، مع fallback آمن عندما لا يتوفر WebGL.

## الأوامر

```bash
npm install
npm run dev
npm run lint
npm run build
npx playwright test
```

## البنية

- `src/content/site.ts`
  مصدر النصوص المؤقتة، بيانات الـSEO، بيانات التواصل، والأقسام.
- `src/experience/`
  منطق الـscroll phases وسياسة الجودة حسب الجهاز.
- `src/components/sections/`
  أقسام الصفحة النصية.
- `src/components/canvas/`
  طبقة المشهد البصري في Three.js.
- `src/stores/gardenStore.ts`
  حالة التجربة البصرية فقط: `scrollProgress`, `currentPhase`, `quality`, `reducedMotion`, `webglAvailable`.

## كيف يعمل الأداء

- المشروع يكتشف مستوى الجهاز عبر `detectQualityTier()` ويقلل:
  - عدد الزهور
  - عدد الجسيمات
  - العناصر البعيدة
  - بعض العناصر الزخرفية الثقيلة
- طبقة الـ3D تُحمّل lazy عبر `React.lazy`.
- عند غياب WebGL، يعرض الموقع نسخة محتوى خفيفة بدل كسر الصفحة.

## المحتوى

المحتوى الحالي Placeholder منظم في `src/content/site.ts`.

عند وصول المحتوى الحقيقي:

- عدّل `siteMeta`
- حدّث `sections`
- أضف الصور/الأصول لاحقًا دون الحاجة لإعادة كتابة المكونات

## التحقق

- `npm run lint`
  يفحص التوافق مع React 19 وESLint.
- `npm run build`
  يتحقق من TypeScript والإنتاج.
- `npx playwright test`
  smoke test للـrender والتنقل الأساسي وعدم وجود runtime errors.
