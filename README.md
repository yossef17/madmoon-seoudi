# 🛡️ مضمون | Madmoon — Seoudi Market

موقع تسوق عربي احترافي لفكرة **«مضمون»**: كل منتج بشارة ثقة، سعر مضمون،
ومركز تقارير برقم تذكرة حقيقي ومتابعة حالة، ومساعد تسوق ذكي (AI Chat)
يجهز لك مقادير الوصفات وطلبات الأسبوع على قد ميزانيتك.

An Arabic RTL e-commerce website built around trust: verified products,
a guaranteed price, a real report center with ticket tracking, and an AI
shopping assistant.

## المميزات | Features

- 🛒 موقع تسوق كامل متجاوب بهوية سعودي الأصلية وصور منتجات فوتوغرافية: تصنيفات، عروض اليوم بعدّاد، بحث وفلترة، سلة جانبية ومفضلة محفوظة
- 🛡️ شارة ثقة «مضمون» وخصومات واضحة على كل منتج
- 🎫 مركز تقارير حقيقي: تقرير بصورة دليل + رقم تذكرة `MD-XXXXXX` + استعلام عن الحالة
- 🤖 مساعد تسوق ذكي: مقادير وصفات، طلبات بميزانية، بحث، وإرشاد للتقارير
  (Gemini من السيرفر لو فيه مفتاح، ووضع تجريبي محلي ذكي من غير مفتاح)
- 👤 حسابات حقيقية: تسجيل ودخول بكلمات مرور مهشّرة وsessions
- 🧑‍💼 لوحة تحكم أدمن: مبيعات وطلبات، الأكثر مبيعًا، منخفض المخزون، أداء العروض، إدارة منتجات وتقارير
- ✨ مميزات ذكية: توصيات «مقترح لك»، مخطط ميزانية، قائمة تسوق ذكية، مقارنة منتجات، عرض سريع بدرجة ثقة مضمون، آخر منتجات شاهدتها، اقتراحات بحث فورية، مساعد صوتي بالعربي (Web Speech API)
- 🧾 طلبات حقيقية: إتمام طلب بدفع عند الاستلام وكود تتبع ومراحل توصيل، كوبون MADMOON10 (خصم 10%)، نقاط ولاء، إعادة طلب سابق
- 📦 كتالوج 60 منتجًا بصور فوتوغرافية ووصف ومخزون في قاعدة البيانات
- 🔒 Prepared statements في كل الاستعلامات ضد SQL Injection

## التقنيات | Tech Stack

- Frontend: HTML + CSS + JavaScript (بدون مكتبات)
- Backend: PHP + MySQL (MariaDB) على XAMPP
- AI: Google Gemini API (اختياري) + محرك ردود محلي احتياطي

## التشغيل على XAMPP | How to Run

1. ثبّت **XAMPP** وشغّل **Apache** و**MySQL** من لوحة التحكم.
2. انسخ فولدر المشروع إلى `C:\xampp\htdocs\madmoon-seoudi`
3. افتح `http://localhost/phpmyadmin` ← **استيراد (Import)** ← اختر `database.sql` ← **تنفيذ**.
   (الملف آمن لإعادة الاستيراد أكثر من مرة.)
4. افتح الموقع: `http://localhost/madmoon-seoudi/`
5. لوحة الأدمن: `http://localhost/madmoon-seoudi/Software/admins/admin_dashboard.php`

### حسابات تجريبية | Demo Accounts

| الدور | البريد | كلمة المرور |
|---|---|---|
| عميل | `test@madmoon.local` | `123456` |
| أدمن | `admin@madmoon.local` | `admin123` |

> غيّر كلمات المرور دي قبل أي استخدام حقيقي.

## تفعيل Gemini الحقيقي | Enabling Real Gemini (Optional)

1. انسخ `Software/config/config.local.example.php` باسم `config.local.php` في نفس الفولدر.
2. حط مفتاح Gemini بتاعك في `gemini_api_key`.
3. الملف ده موجود في `.gitignore` ومش بيترفع على GitHub أبدًا.
4. من غير مفتاح، المساعد بيشتغل بالوضع التجريبي المحلي وبيرد على الوصفات والميزانيات والبحث والتقارير.

## هيكل المشروع | Project Structure

```
index.html                  الواجهة الرئيسية (عربي RTL)
styles.css                  التنسيقات
app.js                      منطق الواجهة: منتجات، سلة، مفضلة، شات، حساب، تقارير
database.sql                إنشاء قاعدة البيانات والجداول والمنتجات
Software/
  router.php                API المنتجات والبروفايل (JSON)
  report.php                إنشاء التقارير والاستعلام عن التذاكر
  auth.php                  التسجيل والدخول والخروج
  ai_chat.php               مساعد التسوق الذكي (Gemini + وضع تجريبي)
  orders.php                إنشاء الطلبات وتتبعها وطلبات المستخدم
  admins/admin_dashboard.php  لوحة تحكم الأدمن
  config/config.php         إعدادات الاتصال بقاعدة البيانات
  config/config.local.example.php  مثال إعدادات مفتاح Gemini
  src/functions.php         دوال قاعدة البيانات (prepared statements)
  uploads/                  صور أدلة التقارير (محمية من تنفيذ السكريبتات)
assets/                     الشعارات والأيقونات
```

## فريق العمل | Team

- UI/UX: عمرو حمدي العليمي
- Frontend: محمود محمد محمد اسماعيل + يوسف بليغ حمدي البلتاجي (المقدمة والعرض)
- Backend: أسامة
- Diagrams: مهاب ابراهيم الهلالي
