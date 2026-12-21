<?php
// انسخ الملف ده باسم config.local.php في نفس الفولدر وحط مفاتيحك فيه.
// ملف config.local.php مش بيترفع على GitHub أبدًا (موجود في .gitignore).
// من غير مفاتيح: مساعد التسوق بيشتغل بالوضع المحلي، وزر Google هيعرض
// رسالة واضحة إن الإعداد لسه ما اكتملش بدل ما يدّعي النجاح.
return [
    // Gemini: من https://aistudio.google.com/apikey
    'gemini_api_key' => '',
    'gemini_model'   => 'gemini-2.5-flash',

    // Google OAuth: من Google Cloud Console ← APIs & Services ← Credentials
    // ← Create OAuth client ID ← Web application
    // وحط في Authorized redirect URIs نفس قيمة google_redirect_uri بالحرف:
    // http://localhost/madmoon-seoudi/Software/google_auth.php
    'google_client_id'     => '',
    'google_client_secret' => '',
    'google_redirect_uri'  => 'http://localhost/madmoon-seoudi/Software/google_auth.php',
];
