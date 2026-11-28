# كافيين سيب — Caffeine Sip — Caffeine Sip Specialty Roastery (Salla React Twilight Theme)

قالب سلة **React Twilight** رسمي (`"type": "react"`) مبني بمحرك `@salla.sa/twilight-theme-engine` و **React 19** و **Vite 8** و **Tailwind CSS** لمتجر **كافيين سيب** (`caffeinesip.store`).

## 1. رفع القالب إلى GitHub واستيراده في بوابة شركاء سلة

```powershell
git init
git add .
git commit -m "Caffeine Sip Salla React Twilight theme"
git branch -M main
git remote add origin https://github.com/YusifElghanem/salla-theme-caffeine-sip.git
git push -u origin main --force
```

بعد الرفع، افتح [بوابة شركاء سلة](https://portal.salla.partners) ← **ثيماتي** ← **استيراد قالب** ← اختر المستودع `YusifElghanem/salla-theme-caffeine-sip`.

## 2. التشغيل والمعاينة المحلية عبر Salla CLI

```powershell
pnpm install
pnpm check:manifest
salla theme dev
```

## 3. البناء الإنتاجي والنشر

```powershell
pnpm build
pnpm typecheck
salla theme publish
```

## هيكل الملفات
- `twilight.json` — تعريف القالب (`"type": "react"`) + إعدادات الثيم + 7 مكونات مخصصة للصفحة الرئيسية.
- `vite.config.ts` — محرك `twilightReact({ localesDir: './locales' })` لتوليد المسارات و SSR تلقائياً.
- `app/router.tsx` — تسجيل مكونات كافيين سيب السبعة مع `DefaultHomeComponents`.
- `app/components/layout/` — `ThemeLayout.tsx`, `Header.tsx`, `Footer.tsx`.
- `app/components/home/` — المكونات السبعة القابلة للتخصيص والترتيب من محرر سلة.
- `locales/{ar,en}.json` — ملفات الترجمة الثنائية (RTL/LTR).
- `public/images/` — شعارات وصور هوية كافيين سيب الرسمية.
