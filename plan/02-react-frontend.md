# فرونت React منفصل + API صغيرة

**الحالة:** اتنفذت  
**الموافقة:** طبقة API في الباك عشان React يشتغل على الداتا الحقيقية. صفحات Blade الحالية تفضل زي ما هي.

الهوية البصرية: نفس اتجاه [01-frontend-rebuild.md](./01-frontend-rebuild.md) — سطح فاتح بارد، أزرق حبر، أكسنت سيان. الاستاك: Vite + React + React Router داخل `frontend/`، وCSS عادي من غير مكتبة UI.

الدخول: Sanctum **Bearer token**. [config/cors.php](../config/cors.php) سامح بـ `api/*` من غير credentials، فمش محتاجين نغيّر CORS.

تحديث الصورة من المتصفح يستخدم `POST /api/posts/{id}` لأن PHP ما بيقرأش ملفات `multipart` على `PUT`. مسار `PUT` موجود لنفس الأكشن.

## الميزات

- هبوط، تسجيل دخول، تسجيل حساب، نسيت كلمة السر، إعادة التعيين (رابط الإيميل يفتح فرونت React؛ لو الـ mailer على `log` الرابط في `storage/logs`)
- لوحة بعد الدخول: اختصارات للقائمة / الإنشاء / المحذوفات
- قائمة منشورات مع ترقيم صفحات، صورة، مؤلف، تاريخ
- إنشاء وتعديل مع معاينة الصورة قبل الرفع
- عرض منشور (عنوان، وصف، slug، صورة، مؤلف، تاريخ)
- حذف مؤقت، سلة المحذوفات، استرجاع، حذف نهائي مع تأكيد
- المؤلف عند الإنشاء = المستخدم المسجّل
- أي مستخدم مسجّل يقدر يعدّل أي منشور، زي Blade — من غير Policy جديدة

## الباك

جديدة:

- `routes/api.php`
- `app/Http/Controllers/Api/AuthController.php`
- `app/Http/Controllers/Api/PostController.php`
- `app/Http/Requests/Api/StorePostRequest.php`
- `app/Http/Requests/Api/UpdatePostRequest.php`
- `app/Http/Resources/PostResource.php`
- `database/migrations/*_align_posts_table.php`

تعديل موجود:

- `app/Models/Post.php`: حذف ملف الصورة على `forceDeleted` فقط

مش هيتلمس: `routes/web.php`، `PostController`، `resources/views`، `PostRequest` بتاع Blade، `composer.json`.

## الفرونت

مجلد `frontend/` بكل الصفحات المذكورة في خطة التنفيذ، والتوكن في `localStorage`. أي `401` يمسح التوكن ويرجّع لصفحة الدخول.

## التشغيل

التطبيق واحد. افتح `http://127.0.0.1:8000` — Laravel يرجّع صفحة `spa` وReact يرسم الشاشات. كود الواجهة يفضل في `frontend/`.

```bash
php artisan serve
```

أول مرة، أو بعد تغيير الواجهة للتشغيل من غير Vite:

```bash
npm run build
```

للتحديث السريع أثناء التطوير، مع الإبقاء على نفس العنوان 8000:

```bash
npm run dev
```
