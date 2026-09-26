# تحليل مشروع ITI — ملف بملف

**تاريخ التحليل:** 2026-09-26  
**النوع:** Laravel 9 + laravel/ui (Bootstrap 5) + Vite  
**الغرض الوظيفي:** تطبيق CRUD للمنشورات (Posts) مع Auth، Soft Delete، صور، وSlug  
**نطاق التعديل المتفق عليه:** فرونت حر · باك قراءة فقط · سؤال قبل المحوري

---

## 1. نظرة عامة على النظام

```mermaid
flowchart LR
  Browser --> ViteAssets
  Browser --> BladeViews
  BladeViews --> WebRoutes
  WebRoutes --> AuthMiddleware
  AuthMiddleware --> PostController
  PostController --> PostModel
  PostController --> PostRequest
  PostModel --> UsersTable
  PostModel --> PostsTable
  PostModel --> StoragePublic
```

| الطبقة | التقنية | ملاحظة |
|--------|---------|--------|
| Backend | Laravel 9, PHP ^8.0.2 | Controllers + Eloquent + FormRequest |
| Auth | laravel/ui ^4.6 | Login / Register / Reset / Verify |
| Frontend | Blade + Bootstrap 5 + Sass + Vite | أغلب الواجهة server-rendered |
| Packages | eloquent-sluggable, sanctum | slug من العنوان؛ API شبه فارغ |
| DB | migrations + softDeletes | جدول `posts` + `users` |

### تدفق الصفحات الرئيسية

| المسار | الاسم | الحماية | الـ View |
|--------|-------|---------|----------|
| `/` | — | عام | `welcome` |
| `/login`, `/register`, … | Auth::routes | عام | `auth/*` |
| `/home` | `home` | auth | `home` |
| `/posts` GET | `posts.index` | auth | `index` (إنشاء) |
| `/posts` POST | `posts.store` | auth | redirect → list |
| `/posts/list` | `posts.list` | auth | `list` |
| `/posts/{id}` | `posts.show` | auth | `show` |
| `/posts/{id}/edit` | `posts.edit` | auth | `edit` |
| `/posts/{id}` PUT | `posts.update` | auth | redirect → list |
| `/posts/{id}` DELETE | `posts.destroy` | auth | soft delete |
| `/posts/list/trashed` | `posts.trashed` | auth | `trashed` |
| `/posts/{id}/restore` PUT | `posts.restore` | auth | — |
| `/posts/{id}/force-delete` DELETE | `posts.forceDelete` | auth | — |

---

## 2. الجذر والإعدادات

| الملف | الدور | حالة / ملاحظة |
|-------|-------|----------------|
| `artisan` | CLI Laravel | قياسي |
| `composer.json` / `composer.lock` | اعتمادات PHP | Laravel 9، ui، sluggable، sanctum |
| `package.json` / `package-lock.json` | اعتمادات JS | vite، bootstrap 5، sass، axios، lodash |
| `vite.config.js` | بناء الأصول | مدخلات: `resources/sass/app.scss`, `resources/js/app.js` |
| `phpunit.xml` | إعداد الاختبارات | قياسي |
| `.env` / `.env.example` | بيئة | **لا تُعدَّل ولا تُرفع أسرار** |
| `.editorconfig` / `.gitattributes` / `.gitignore` | أدوات مشروع | قياسي Laravel |
| `README.md` | وثائق افتراضية Laravel | لم يُخصص للمشروع |

---

## 3. Backend — قراءة فقط (تحليل)

### 3.1 المسارات `routes/`

| الملف | التحليل |
|-------|---------|
| `web.php` | مسارات الـ Posts داخل `auth`؛ `Auth::routes()`؛ `/home`. ملاحظة ترتيب: `list` و`trashed` معرّفة بشكل لا يتعارض مع `{id}` في المسارات الحالية. |
| `api.php` | مسار واحد فقط: `GET /api/user` مع sanctum — لا API للمنشورات. |
| `channels.php` | بث افتراضي Laravel |
| `console.php` | أوامر console افتراضية |

### 3.2 Controllers `app/Http/Controllers/`

| الملف | التحليل |
|-------|---------|
| `Controller.php` | القاعدة المشتركة |
| `HomeController.php` | داشبورد بعد الدخول → view `home` + middleware auth |
| `PostController.php` | قلب التطبيق: index/store/update/list/show/edit/destroy/restore/trashed/forceDelete. رفع صورة على disk `public` تحت `posts/`. |
| `Auth/*` (6 ملفات) | Controllers laravel/ui القياسية (Login, Register, Reset, Confirm, Forgot, Verification) |

**ملاحظات على `PostController` (مراقبة فقط):**
- `index` يجلب `withTrashed` مع مستخدمين — مستخدم أساساً لصفحة الإنشاء.
- `destroy` = soft delete؛ `forceDelete` = حذف نهائي.
- لا يبدو أن هناك authorization per-post (أي مستخدم مسجّل يقدر يعدل/يحذف أي بوست) — قرار باك.

### 3.3 Requests / Middleware / Kernel

| الملف | التحليل |
|-------|---------|
| `PostRequest.php` | تحقق: title (required, min3, unique), description (min10), user_id exists. **خلل منطقي:** بعد `return [...]` مباشرة يوجد كود لصورة الـ POST لن يُنفَّذ أبداً — قواعد الصورة معلّقة فعلياً. |
| `Http/Kernel.php` | مجموعات middleware قياسية |
| `Middleware/*` | Authenticate, CSRF, EncryptCookies, TrustProxies, … قياسي Laravel |

### 3.4 Models `app/Models/`

| الملف | التحليل |
|-------|---------|
| `Post.php` | fillable: title, slug, image, description, user_id. SoftDeletes + Sluggable (من title). Accessors: `human_readable_date`, `image_url`. عند deleting يحذف ملف الصورة من storage (مسار يعتمد على basename). علاقة `belongsTo` User. |
| `User.php` | Authenticatable + Sanctum. علاقة `hasMany` posts. fillable: name, email, password. |

### 3.5 Providers / Console / Exceptions

| الملف | التحليل |
|-------|---------|
| `Providers/AppServiceProvider.php` | قياسي |
| `Providers/AuthServiceProvider.php` | قياسي (لا policies ظاهرة للمنشورات) |
| `Providers/BroadcastServiceProvider.php` | قياسي |
| `Providers/EventServiceProvider.php` | قياسي |
| `Providers/RouteServiceProvider.php` | تحميل routes |
| `Console/Kernel.php` | جدولة أوامر |
| `Exceptions/Handler.php` | معالج أخطاء |

### 3.6 Database

| الملف | التحليل |
|-------|---------|
| `migrations/..._create_users_table.php` | مستخدمين Laravel قياسي |
| `migrations/..._password_resets_table.php` | إعادة كلمة المرور |
| `migrations/..._failed_jobs_table.php` | طوابير فاشلة |
| `migrations/..._personal_access_tokens_table.php` | Sanctum |
| `migrations/2025_02_08_..._create_posts_table.php` | ينشئ: title, description, **creator (string)** — بينما الموديل/الفرونت يستخدمان **user_id**. احتمال عدم تطابق schema مع الكود إن لم تُعدَّل القاعدة يدوياً. |
| `migrations/2025_02_13_..._add_deleted_at` | softDeletes |
| `migrations/2025_02_14_..._add_slug` | slug unique |
| `migrations/2025_02_14_..._add_image` | image nullable |
| `factories/UserFactory.php` | بيانات تجريبية مستخدمين |
| `factories/PostFactory.php` | title/description/user_id عشوائي |
| `seeders/DatabaseSeeder.php` | نقطة تشغيل الـ seed |
| `seeders/PostSeeder.php` | ينشئ 10 posts عبر Factory |

### 3.7 Config / Bootstrap / Lang / Tests / Public entry

| المجلد/الملف | التحليل |
|--------------|---------|
| `config/*` | إعدادات Laravel القياسية (app, auth, database, filesystems, sanctum, session, …) |
| `bootstrap/app.php` | إقلاع التطبيق |
| `lang/en/*` | رسائل auth/validation/pagination/passwords بالإنجليزية |
| `tests/Feature/ExampleTest.php` | مثال افتراضي |
| `tests/Unit/ExampleTest.php` | مثال افتراضي |
| `public/index.php` | نقطة الدخول |
| `public/.htaccess` | إعادة كتابة Apache |
| `public/robots.txt` / `favicon.ico` | أصول عامة |
| `storage/app/public/posts/*` | صور منشورات مرفوعة (3 ملفات حالياً) |

---

## 4. Frontend — النطاق المسموح تعديله

### 4.1 Assets JS / CSS / Sass

| الملف | التحليل | إمكانيات فرونت |
|-------|---------|----------------|
| `resources/js/app.js` | يستورد `bootstrap.js` فقط — لا منطق تطبيق | إضافة تفاعلات، confirm أفضل، معاينة صورة، … |
| `resources/js/bootstrap.js` | يحمّل Bootstrap JS + axios + CSRF header | توسيع axios/Echo إن لزم (بدون باك جديد إلا بموافقة) |
| `resources/sass/app.scss` | Nunito + variables + Bootstrap SCSS كامل | ثيم، تخصيص Bootstrap، ستايل صفحات |
| `resources/sass/_variables.scss` | `$body-bg`, خط Nunito، أحجام خط | هوية بصرية سريعة |
| `resources/css/app.css` | **فارغ** وغير مستخدم في Vite حالياً | يمكن تجاهله أو دمجه لاحقاً |
| `vite.config.js` | مدخلات sass+js | إضافة مداخل CSS/JS جديدة إن احتجنا |
| `package.json` | سكربتات `dev` / `build` | إضافة مكتبات UI (بعد سؤال إن كانت ترقية جوهرية) |

### 4.2 Layout

| الملف | التحليل | ملاحظات UI |
|-------|---------|------------|
| `layouts/app.blade.php` | Navbar: علامة ITI، روابط All Posts + Trashed، Login/Register أو قائمة المستخدم. `@vite` لـ scss+js. `@yield('content')`. **لا يوجد `@yield('title')` في `<title>`** رغم أن الصفحات تعرّف `@section('title')` — العنوان في التبويب غير مفعّل. أقسام `heading` معرّفة في الصفحات وغير مستهلكة في الـ layout. هيكل الـ navbar غير مرتب (حاويات متداخلة، روابط خارج collapse). | تحسين تنقل، عنوان صفحة، استجابة موبايل، رسائل flash عالمية |

### 4.3 صفحات Posts

| الملف | الدور | عناصر UI الحالية | ملاحظات |
|-------|-------|------------------|---------|
| `index.blade.php` | إنشاء منشور | فورم: title, description, image, اختيار user_id، زر Create، رابط للقائمة، عرض أخطاء | اسم الملف مضلل (index = create). لا old() للقيم عند فشل التحقق. |
| `list.blade.php` | قائمة المنشورات | جدول: id, title, slug, image, posted by, date, View/Edit/Delete + pagination + confirm JS | لا عرض لرسالة `success` من الـ session. صورة بعرض ثابت 100. |
| `show.blade.php` | تفاصيل منشور | title, description, author, image, human date, Back | بسيط جداً؛ لا slug ظاهر |
| `edit.blade.php` | تعديل | نفس حقول الإنشاء + صورة حالية + Update/Cancel | وسم HTML زائد `</div>`؛ مسافة ناقصة في `method="POST"enctype=...` |
| `trashed.blade.php` | المحذوفات | جدول + Restore + Force Delete + pagination | colspan في empty = 4 بينما الأعمدة 5؛ تعليق debug متبقٍ |

### 4.4 Auth + Home + Welcome

| الملف | الدور | ملاحظة |
|-------|-------|--------|
| `auth/login.blade.php` | تسجيل دخول | قالب laravel/ui + Bootstrap |
| `auth/register.blade.php` | تسجيل | قالب ui |
| `auth/verify.blade.php` | تحقق إيميل | قالب ui |
| `auth/passwords/email.blade.php` | طلب رابط إعادة تعيين | قالب ui |
| `auth/passwords/reset.blade.php` | إعادة تعيين | قالب ui |
| `auth/passwords/confirm.blade.php` | تأكيد كلمة المرور | قالب ui |
| `home.blade.php` | داشبورد "You are logged in!" | كارت بسيط؛ يمكن ربطه بقائمة البوستات |
| `welcome.blade.php` | هبوط Laravel الافتراضي | ستايل inline + روابط Login/Register؛ منفصل عن هوية ITI في الـ layout |

---

## 5. ملخص حالة الفرونت (نقاط قوة / فجوات)

**موجود ويعمل كنموذج تدريبي:**
- CRUD كامل عبر Blade
- Soft delete UI (trashed / restore / force delete)
- رفع وعرض صورة
- Auth UI جاهز من laravel/ui
- Bootstrap + Vite جاهزان

**فجوات UI واضحة (مرشحة لخطط فرونت لاحقاً — بعد موافقة إن كانت محورية):**
1. لا تصميم موحّد / هوية ITI حقيقية (welcome منفصلة، layout بسيط)
2. `@section('title')` و`heading` غير مربوطين في layout
3. رسائل `session('success'|'error')` غير معروضة في list/layout
4. لا `old()` في فورم الإنشاء بعد فشل validation
5. جداول غير متجاوبة على الموبايل
6. JS التأكيد بدائي (`confirm`) ومكرر جزئياً
7. لا معاينة صورة قبل الرفع
8. `resources/css/app.css` فارغ وميت
9. مشاكل HTML بسيطة في `edit` و`trashed`

**ملاحظات باك مرصودة (لا تُلمس بدون موافقة):**
- `PostRequest`: كود تحقق الصورة بعد `return` ميت
- migration الأولى تستخدم `creator` بينما الكود يستخدم `user_id`
- لا policies لملكية المنشور
- API للمنشورات غير موجود

---

## 6. خريطة ملفات سريعة (مرجع)

```
iti/
├── .cursor/rules/frontend-only-workflow.mdc   # قواعد العمل مع الوكيل
├── plan/                                      # هذا المجلد: تحليل + خطط
├── app/                                       # باك — ممنوع تعديل
├── bootstrap/ config/ database/ routes/       # باك — ممنوع تعديل
├── resources/
│   ├── js/          # فرونت ✅
│   ├── sass/        # فرونت ✅
│   ├── css/         # فرونت ✅ (فارغ حالياً)
│   └── views/       # فرونت ✅ Blade
├── public/          # أصول عامة ✅ (بحذر)
├── vite.config.js   # فرونت ✅
├── package.json     # فرونت ✅
└── tests/ vendor/ storage/ …                  # باك/بنية — لا تعديل محوري بدون سؤال
```

---

## 7. كيف نستخدم هذا المجلد بعد كده

1. أي خطة تنفيذ جديدة تُكتب هنا كملف منفصل، مثال:
   - `plan/01-layout-polish.md`
   - `plan/02-posts-ui-refresh.md`
2. نراجع الخطة مع محمد قبل التنفيذ إن كانت **محورية**.
3. التنفيذ يكون على ملفات الفرونت فقط ما لم يوافق محمد على لمس الباك.
