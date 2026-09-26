# خطة إنشاء فرونت ITI بالكامل

**الحالة:** جاهزة للتنفيذ — لم تُنفَّذ بعد  
**المصدر:** موافقة محمد على نطاق كل الصفحات + اتجاه بصري افتراضي

## القرار المتفق عليه

- **النطاق:** كل الصفحات — Welcome، Auth، Home، Create/List/Show/Edit، Trashed
- **الاستاك:** الإبقاء على Blade + Bootstrap 5 + Sass + Vite (بدون React/SPA)
- **الاتجاه البصري:** سطح فاتح بارد، أزرق حبر عميق + أكسنت سيان هادئ (إحساس ITI، بدون بنفسجي/كريمي AI)، خط عرض مميز عبر Bunny Fonts + خط نص واضح؛ خلفية بطبقة خفيفة (gradient/pattern) مش لون مسطح واحد
- **الباك:** قراءة فقط — لا تعديل على `app/`, `routes/`, … حسب [`.cursor/rules/frontend-only-workflow.mdc`](../.cursor/rules/frontend-only-workflow.mdc)

## اتجاه الصفحات

```mermaid
flowchart TB
  Welcome["welcome - هبوط ITI"] --> Auth["login / register / passwords"]
  Auth --> Home["home - لوحة سريعة"]
  Home --> List["list - كل المنشورات"]
  List --> Create["index - إنشاء"]
  List --> Show["show - تفاصيل"]
  List --> Edit["edit - تعديل"]
  List --> Trashed["trashed - المحذوفات"]
```

## 1) نظام التصميم (Sass)

ملفات: `resources/sass/_variables.scss`، `resources/sass/app.scss` — وإضافة partials مثل `_layout.scss`, `_components.scss`, `_pages.scss`.

- CSS variables للألوان، المسافات، نصف القطر، الظل الخفيف
- تخصيص Bootstrap عبر متغيرات Sass (`$primary`, `$body-bg`, fonts) بدل ستايل عشوائي
- خط عرض + خط نص من Bunny Fonts (استبدال الاعتماد الوحيد على Nunito)
- utilities بسيطة: page shell، flash alerts، جداول متجاوبة، أزرار actions، معاينة صورة
- عدم الاعتماد على `resources/css/app.css` الفارغ في Vite

## 2) Layout موحّد

ملف محوري: `resources/views/layouts/app.blade.php`

- `<title>@yield('title', 'ITI') — ITI</title>`
- `@yield('heading')` كعنوان صفحة داخل الـ main عند وجوده
- Navbar مرتب ومتجاوب: علامة **ITI** كإشارة براند واضحة، روابط All Posts / Create / Trashed داخل الـ collapse، Auth/User على اليمين
- منطقة flash عامة: `session('success')`, `session('error')`
- `@stack('scripts')` لسكربتات الصفحات
- **layout واحد** مع إظهار روابط Posts فقط لـ `@auth`

## 3) Welcome (أول viewport)

ملف: `resources/views/welcome.blade.php`

- إزالة قالب Laravel الافتراضي والـ inline CSS الطويل
- تكوين واحد: براند ITI، headline واحد، جملة دعم قصيرة، مجموعة CTA (Login / Register أو Home إن كان مسجلاً)، خلفية بصرية full-bleed (بدون كروت في الـ hero)
- حركتان خفيفتان على الأقل (ظهور النص / CTA)

## 4) Auth + Home

ملفات: `resources/views/auth/*.blade.php`, `passwords/*`, `home.blade.php`

- إعادة تنسيق قوالب laravel/ui لتتماشى مع الهوية
- نماذج نظيفة؛ تركيز على الفورم
- `home`: ملخص قصير + أزرار سريعة إلى List / Create / Trashed

## 5) صفحات Posts

| الصفحة | ملف | العمل |
|--------|-----|--------|
| إنشاء | `index.blade.php` | فورم منظم + `old()` + أخطاء حقل + معاينة صورة |
| قائمة | `list.blade.php` | جدول متجاوب؛ صور مصغرة؛ أزرار أوضح |
| تفاصيل | `show.blade.php` | صورة أكبر، slug، مؤلف، تاريخ |
| تعديل | `edit.blade.php` | إصلاح HTML؛ `old()`؛ معاينة الصورة |
| محذوفات | `trashed.blade.php` | تنظيف debug؛ colspan صحيح؛ أزرار واضحة |

المسارات والـ `route()` الحالية تبقى كما هي — لا تغيير باك.

## 6) JavaScript خفيف

ملفات: `resources/js/app.js`, `resources/js/bootstrap.js`

- معاينة صورة قبل الرفع (create/edit)
- تأكيد حذف موحّد
- لا مكتبات ثقيلة جديدة في هذه المرحلة

## 7) ما لن يُفعل

- لا تعديل Controllers / Routes / Models / Migrations / Validation
- لا API جديد ولا SPA
- لا ترقية كبرى لـ Bootstrap/Vite إلا إذا لزم إصلاح بناء موجود

## ترتيب التنفيذ

1. Sass tokens + partials
2. `layouts/app.blade.php`
3. Welcome
4. Auth + Home
5. Posts (list → create → edit → show → trashed)
6. JS (preview + confirm)

## معيار الانتهاء

- كل الصفحات تظهر بهوية بصرية واحدة ومتجاوبة موبايل/ديسكتوب
- title / heading / flash تعمل من الـ layout
- CRUD البصري كامل بدون كسر المسارات الحالية
- `npm run build` ينجح بعد التغييرات
