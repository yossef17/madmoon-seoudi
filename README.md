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

## إعداد المفاتيح المحلية | Local Keys Setup (Gemini + Google)

كل المفاتيح بتتحط في ملف واحد محلي مش بيترفع على GitHub أبدًا:

1. انسخ `Software/config/config.local.example.php` باسم `config.local.php` في نفس الفولدر (`Software/config/`).
2. افتح `config.local.php` واملأ القيم اللي تحت، واحفظ.

### Gemini (مساعد التسوق الذكي)

1. ادخل https://aistudio.google.com/apikey وسجّل بحساب Google.
2. دوس **Create API key** وانسخ المفتاح.
3. الصقه في `gemini_api_key` جوه `config.local.php`.
4. من غير مفتاح، المساعد بيشتغل بالوضع المحلي الذكي (وصفات، ميزانية، سعر ومخزون من الداتابيز، حالة طلب بالكود، عروض وتقارير). بالمفتاح بيرد Gemini بسياق الكتالوج الحقيقي.

### تسجيل الدخول بـGoogle (OAuth)

1. ادخل https://console.cloud.google.com واعمل مشروع جديد (أو اختر مشروع موجود).
2. من **APIs & Services ← OAuth consent screen**: اختر External، واملأ اسم التطبيق وبريدك، واحفظ. وضيف بريدك في **Test users** لو التطبيق لسه في وضع Testing.
3. من **APIs & Services ← Credentials ← Create Credentials ← OAuth client ID** اختر **Web application**.
4. في **Authorized redirect URIs** ضيف بالحرف:
   `http://localhost/madmoon-seoudi/Software/google_auth.php`
5. انسخ **Client ID** و**Client Secret** وحطهم في `google_client_id` و`google_client_secret` جوه `config.local.php`، واتأكد إن `google_redirect_uri` نفس الرابط اللي فوق بالحرف.
6. جرّب من الموقع: تسجيل الدخول ← **الدخول باستخدام Google**. أول مرة هيتعمل حسابك تلقائيًا أو هيتربط بحسابك لو بريدك مسجل قبل كده.
7. لو الإعدادات ناقصة أو غلط، الموقع هيعرض رسالة واضحة بالمشكلة بدل ما يدّعي نجاح الدخول.

> ⚠️ ما تحطش أي مفتاح أو Secret في الكود أو على GitHub. مكانه الوحيد `config.local.php` المحلي.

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
  ai_chat.php               مساعد التسوق الذكي (Gemini + وضع محلي)
  google_auth.php           تسجيل الدخول بـGoogle (OAuth 2.0)
  orders.php                إنشاء الطلبات وتتبعها وطلبات المستخدم
  admins/admin_dashboard.php  لوحة تحكم الأدمن
  config/config.php         إعدادات الاتصال بقاعدة البيانات
  config/config.local.example.php  مثال إعدادات مفاتيح Gemini وGoogle
  src/functions.php         دوال قاعدة البيانات (prepared statements)
  uploads/                  صور أدلة التقارير (محمية من تنفيذ السكريبتات)
assets/                     الشعارات والأيقونات
```

## فريق العمل | Team

- UI/UX: عمرو حمدي العليمي
- Frontend: محمود محمد محمد اسماعيل + يوسف بليغ حمدي البلتاجي (المقدمة والعرض)
- Backend: أسامة
- Diagrams: مهاب ابراهيم الهلالي
