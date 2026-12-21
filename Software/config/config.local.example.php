<?php
// انسخ الملف ده باسم config.local.php في نفس الفولدر وحط مفاتيحك فيه.
// ملف config.local.php مش بيترفع على GitHub أبدًا (موجود في .gitignore)،
// وعلى الاستضافة بيترفع لوحده على السيرفر بس ومش بيبقى جوه حزمة النشر.
// من غير مفاتيح: مساعد التسوق بيشتغل بالوضع المحلي، وزر Google هيعرض
// رسالة واضحة إن الإعداد لسه ما اكتملش بدل ما يدّعي النجاح.
return [
    // قاعدة البيانات: سيبها فاضية على XAMPP المحلي (الافتراضي localhost/root/madmoon_db).
    // على InfinityFree: اعمل قاعدة من لوحة التحكم ← MySQL Databases،
    // وحط هنا القيم اللي اللوحة تعرضها بالحرف (الـ Host بيبقى بصيغة sqlXXX.infinityfree.com).
    'db_host' => '',
    'db_user' => '',
    'db_pass' => '',
    'db_name' => '',

    // Gemini: من https://aistudio.google.com/apikey
    'gemini_api_key' => '',
    // أحدث Flash مستقر؛ لو بقى غير متاح الكود بيجرب gemini-3.5-flash-lite تلقائيًا.
    'gemini_model'   => 'gemini-3.8-flash',

    // Google OAuth: من Google Cloud Console ← APIs & Services ← Credentials
    // ← Create OAuth client ID ← Web application
    // وحط في Authorized redirect URIs نفس قيمة google_redirect_uri بالحرف.
    // محليًا:
    // http://localhost/madmoon-seoudi/Software/google_auth.php
    // على InfinityFree (الدومين الحالي):
    // https://madmoon-seoudi.freehosting.dev/Software/google_auth.php
    'google_client_id'     => '',
    'google_client_secret' => '',
    'google_redirect_uri'  => 'http://localhost/madmoon-seoudi/Software/google_auth.php',
];
