<div dir="rtl">

# فيلورا | Velora

ثيم بأسلوب المجلات لمتاجر الأزياء والعبايات على منصة سلة.

[![MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Salla](https://img.shields.io/badge/Salla-Twilight%20React-7c3aed)
![RTL](https://img.shields.io/badge/RTL-Arabic%20first-0ea5e9)

**[شاهد العرض الحي](https://amenalseady11.github.io/salla-theme-moda/docs/)**

<!-- SCREENSHOTS -->

> العرض الحي صفحة ثابتة على GitHub Pages بمنتجات وأسعار وهمية، تعرض شكل الثيم وتجربة التصفح (البحث، التصفية، العرض السريع، المفضلة، السلة). الثيم الحقيقي يعمل داخل سلة ببيانات متجرك.

### صفحات المعاينة

| الصفحة | الرابط |
|---|---|
| الرئيسية | [index.html](https://amenalseady11.github.io/salla-theme-moda/docs/) |
| صفحة القسم مع التصفية | [category.html](https://amenalseady11.github.io/salla-theme-moda/docs/category.html) |
| صفحة المنتج | [product.html](https://amenalseady11.github.io/salla-theme-moda/docs/product.html?id=p1) |
| السلة وملخص الطلب | [cart.html](https://amenalseady11.github.io/salla-theme-moda/docs/cart.html) |
| الثيمات الخمسة | [themes.html](https://amenalseady11.github.io/salla-theme-moda/docs/themes.html) |

## ليش هذا الثيم؟

- **مصمم لمتاجر الأزياء والعبايات**: أبيض وأسود بأسلوب المجلات، زوايا حادة تمامًا، صور كبيرة، وتكبير ناعم لصورة المنتج عند المرور.
- **عنصر رئيسي خاص بالثيم** («غلاف الموسم»): غلاف بعرض الشاشة بنص فوق الصورة، وتحته شريط روابط لأقسام المتجر. يضيفه التاجر ويعدّله من محرر الثيمات في سلة بدون كود.
- **خمس مجموعات ألوان جاهزة** يختار منها التاجر: أبيض وأسود، رملي، زيتي، وردي هادئ، كحلي.
- **مبني على قالب رائد الرسمي من سلة (نسخة React)**، فيحصل على كل مزاياه: القائمة الكبيرة، الفلاتر، صفحة المنتج والخيارات، السلة، حساب العميل، المدونة، الوضع الداكن، وعناصر الصفحة الرئيسية الجاهزة.
- **عربي أولًا ومن اليمين لليسار**، ويدعم الإنجليزية من نفس الكود.

## الملفات اللي يضيفها الثيم فوق رائد

| الملف | وش فيه |
| --- | --- |
| `twilight.json` | اسم الثيم ووصفه، مجموعات الألوان، وتعريف عنصر `home.moda-hero` |
| `app/components/home/ModaHero.tsx` | مكوّن React للعنصر الرئيسي |
| `app/router.tsx` | تسجيل العنصر في الصفحة الرئيسية |
| `app/styles/06-theme/_moda.scss` | شكل الثيم: الألوان، البطاقات، العناوين، والعنصر الرئيسي |
| `app/lib/storePalette.ts` و `app/styles/01-settings/global.scss` | ألوان الثيم الافتراضية |
| `tailwind.config.cjs` | استدارة الزوايا |
| `docs/` | العرض الحي على GitHub Pages |

## التشغيل محليًا

تحتاج Node.js ‏22.22.2 أو أحدث (أو 24.15.0+) و pnpm 10، و [Salla CLI](https://docs.salla.dev/twilight/react/local-development/cli-commands).

```bash
git clone https://github.com/amenalseady11/salla-theme-moda.git
cd salla-theme-moda
pnpm install
salla theme dev
```

افتح `http://localhost:5173/ar`. بدون ربط متجر يعرض الأمر بيانات متجر سلة التجريبي.

## الرفع على سلة

1. سجّل في [بوابة شركاء سلة](https://salla.partners) واربط حسابك بـ GitHub.
2. خلّ مستودع الثيم هو الـ remote للمجلد، وسجّل الدخول: `salla login`.
3. من مجلد الثيم: `salla theme publish`. سلة تبني الثيم من آخر commit مرفوع وتراجعه قبل النشر.

يحتاج النشر أربع صور للثيم على الأقل وتصنيفًا وسعرًا، حسب [شروط سلة](https://docs.salla.dev/twilight/react/local-development/publish).

## التعديل

- الألوان: `identity.colors` في `twilight.json`. أول مجموعة لازم تطابق القيم الافتراضية في `app/lib/storePalette.ts`.
- العنصر الرئيسي: الحقول في `twilight.json` (المسار `home.moda-hero`) والشكل في `_moda.scss`.
- للتحقق بعد أي تعديل: `pnpm build` ثم `pnpm test` ثم `pnpm check:manifest`.

## الترخيص

MIT. الثيم مبني على [Raed React](https://github.com/SallaApp/theme-raed-react) من سلة (رخصة MIT، وحقوقه محفوظة في ملف `LICENSE`). هذا مشروع مستقل وليس ثيمًا رسميًا من سلة.

</div>

---

# Velora (فيلورا)

An editorial Salla theme for fashion and abaya stores.

**[Live demo](https://amenalseady11.github.io/salla-theme-moda/docs/)** — a static GitHub Pages preview with placeholder products and prices. It shows the look and the shopping flow (search, filters, quick view, wishlist, cart). The real theme runs inside Salla with your store's data.

Preview pages: [home](https://amenalseady11.github.io/salla-theme-moda/docs/) · [category](https://amenalseady11.github.io/salla-theme-moda/docs/category.html) · [product](https://amenalseady11.github.io/salla-theme-moda/docs/product.html?id=p1) · [cart](https://amenalseady11.github.io/salla-theme-moda/docs/cart.html) · [all five themes](https://amenalseady11.github.io/salla-theme-moda/docs/themes.html)

## Highlights

- **Made for fashion and abayas stores**: editorial black and white, square corners, large imagery, a gentle zoom on product photos.
- **Its own home block** ("Season cover", `home.moda-hero`): a full-width cover with text over the photo and a strip of category links under it. Merchants add and edit it in Salla's theme editor, no code.
- **Five colour schemes** for the merchant to pick from: Monochrome, Sand, Olive, Blush, Navy.
- **Built on Salla's official Raed React starter** (Twilight for React, TanStack Start), so it keeps the mega menu, filters, product options, cart, customer account, blog, dark mode and all the built-in home blocks.
- **Arabic and RTL first**, with English from the same code.

## Run it locally

Node.js 22.22.2+ (or 24.15.0+), pnpm 10 and the [Salla CLI](https://docs.salla.dev/twilight/react/local-development/cli-commands):

```bash
git clone https://github.com/amenalseady11/salla-theme-moda.git
cd salla-theme-moda
pnpm install
salla theme dev
```

Open `http://localhost:5173/ar` (or `/en`). Without a linked store it uses Salla's demo store data.

## Publish to Salla

Link your [Salla Partners](https://salla.partners) account to GitHub, make this repository the folder's remote, run `salla login`, then `salla theme publish`. Salla builds the theme from the pushed commit and reviews it. Publishing needs at least four screenshots, a category and a price ([Salla docs](https://docs.salla.dev/twilight/react/local-development/publish)).

## What this theme adds on top of Raed

`twilight.json` (name, colour schemes, the `home.moda-hero` block), `app/components/home/ModaHero.tsx`, its registration in `app/router.tsx`, `app/styles/06-theme/_moda.scss`, the default palette in `app/lib/storePalette.ts` and `global.scss`, the corner radius in `tailwind.config.cjs`, and the `docs/` demo. Check changes with `pnpm build`, `pnpm test` and `pnpm check:manifest`.

## License

MIT. Built on Salla's [Raed React](https://github.com/SallaApp/theme-raed-react) starter (MIT; its copyright notice is kept in `LICENSE`). An independent project, not an official Salla theme.
