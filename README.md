# Caffeine Sip — Salla Twilight Theme (Tailwind CSS)

ثيم سلة Twilight رسمي مبني بـ **Tailwind CSS** مقتبس ومُحوّل بالكامل من مشروع **Caffeine Sip (كافيين سيب)**.

## التشغيل والمعاينة على سلة (Salla CLI)

```bash
# 1. تثبيت أداة سلة الرسمية
npm install -g @salla.sa/cli

# 2. تسجيل الدخول بحساب شركاء سلة
salla login

# 3. تثبيت الحزم وبناء أصول Tailwind و Webpack
npm install
npm run dev

# 4. معاينة الثيم مباشرة على متجرك التجريبي
salla theme preview
```

## النشر الإنتاجي
```bash
npm run prod
salla theme publish
```

## هيكل الملفات
- `twilight.json` — إعدادات الثيم في لوحة سلة + 7 مكونات مخصصة للصفحة الرئيسية.
- `tailwind.config.js` — ألوان كافيين سيب وربط `--color-primary` وخطوط Alexandria / Caveat.
- `src/views/layouts/master.twig` — القالب الرئيسي المتكامل مع جميع Salla Hooks.
- `src/views/components/home/*.twig` — المكونات السبعة القابلة للترتيب والتخصيص من لوحة سلة.
- `src/views/pages/product/single.twig` — صفحة المنتج مع خيارات الطحن وتقسيط تمارا/تابي.
- `src/views/pages/cart.twig` — صفحة السلة وشريط الشحن المجاني وكوبون الخصم.
- `src/assets/images/` — شعارات وصور هوية كافيين سيب الرسمية.
