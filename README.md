# Madmoon — Seoudi Market | مضمون

منصة تسوق إلكتروني عربية متكاملة مبنية على فكرة **الثقة**: كل منتج يحمل شارة «مضمون»، مع مركز تقارير برقم تذكرة ومتابعة حالة، ومساعد تسوق ذكي يعمل بـ Google Gemini ويجيب من بيانات المتجر الحقيقية.

**الموقع المباشر:** <https://madmoon-seoudi.freehosting.dev/>

An Arabic RTL e-commerce platform built around trust: verified products with a «Madmoon» trust badge, a real report center with ticket tracking, and a Gemini-powered shopping assistant grounded in the store's live catalog.

## فريق العمل | Team

| الاسم | الدور |
| --- | --- |
| عمرو حمدي العليمي | UI/UX |
| محمود محمد محمد اسماعيل | Frontend |
| يوسف بليغ حمدي البلتاجى | Frontend والمقدمة |
| أسامة علاء عبد العزيز | Backend |
| مهاب ابراهيم الهلالي | Diagrams |

## المميزات | Features

- كتالوج 60 منتجًا بصور فوتوغرافية ووصف ووزن ومخزون، في 6 تصنيفات
- بحث فوري باقتراحات، وفلترة وترتيب حسب السعر والتقييم والخصم
- عروض اليوم بعدّاد، وشارة ثقة «مضمون» وخصم واضح على كل منتج
- سلة شراء كاملة: كميات، كوبون خصم، توصيل مجاني فوق 300 ج.م، وإلغاء الحذف
- طلبات حقيقية محفوظة في قاعدة البيانات مع كود تتبع ومراحل توصيل ونقاط ولاء وإعادة طلب
- مركز تقارير: بلاغ بصورة دليل ورقم تذكرة واستعلام عن الحالة
- مساعد تسوق ذكي بالعربية والإنجليزية (Gemini): أسعار ومخزون وعروض وحالة طلب ووصفات وميزانية، من بيانات حقيقية دون اختلاق
- مميزات ذكية: توصيات شخصية، مخطط ميزانية، قائمة تسوق، مقارنة منتجات، عرض سريع بدرجة ثقة، وآخر منتجات تمت مشاهدتها
- حسابات حقيقية: تسجيل ودخول بالبريد أو رقم الهاتف، ودخول بـ Google (OAuth)
- لوحة تحكم أدمن: إحصائيات مبيعات وطلبات، الأكثر مبيعًا، تنبيه مخزون منخفض، إدارة منتجات وتقارير، وملخص جرد بالذكاء الاصطناعي
- واجهة عربية RTL وإنجليزية LTR، ووضع ليلي، وتصميم متجاوب، وتطبيق ويب تقدمي (PWA)

## التقنيات | Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: PHP, MySQL (MariaDB)
- AI: Google Gemini API
- Authentication: Sessions, hashed passwords, Google OAuth 2.0
- Security: Prepared statements against SQL injection, HttpOnly session cookies

## هيكل المشروع | Project Structure

```text
index.html                  الواجهة الرئيسية
app.js                      منطق الواجهة والتفاعلات
styles.css                  التنسيقات والهوية البصرية
manifest.json / sw.js       تطبيق ويب تقدمي (PWA)
database.sql                إنشاء قاعدة البيانات والبيانات الأولية
Software/
  router.php                جلب المنتجات والملف الشخصي
  auth.php                  التسجيل والدخول
  google_auth.php           الدخول بـ Google
  orders.php                إنشاء الطلبات وتتبعها
  report.php                تقارير المنتجات
  assistant.php             مساعد التسوق الذكي
  admins/admin_dashboard.php  لوحة تحكم الأدمن
  config/                   إعدادات الاتصال والمفاتيح المحلية
```

## التشغيل محليًا | Run Locally

1. شغّل Apache وMySQL من XAMPP، وانسخ المشروع إلى `C:\xampp\htdocs\madmoon-seoudi`.
2. من `http://localhost/phpmyadmin` استورد ملف `database.sql`.
3. افتح الموقع: `http://localhost/madmoon-seoudi/`
4. لوحة الأدمن: `http://localhost/madmoon-seoudi/Software/admins/admin_dashboard.php`

## إعداد المفاتيح | Keys Setup

المفاتيح توضع في `Software/config/config.local.php` فقط، وهو ملف محلي لا يُرفع إلى GitHub. انسخ `config.local.example.php` بنفس الاسم واملأ القيم:

- `gemini_api_key`: مفتاح Gemini من Google AI Studio لتشغيل المساعد الذكي
- `google_client_id` و`google_client_secret`: بيانات Google OAuth من Google Cloud Console
- `google_redirect_uri`: رابط الرجوع بعد تسجيل الدخول بـ Google

لا تضع أي مفتاح أو سر داخل الكود أو في المستودع.
