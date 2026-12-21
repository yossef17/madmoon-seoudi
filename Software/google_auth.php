<?php
// تسجيل الدخول باستخدام Google — OAuth 2.0 كامل من السيرفر
// الإعدادات (client_id / client_secret / redirect_uri) من config.local.php فقط،
// والملف ده مش بيترفع على GitHub (.gitignore). من غير إعدادات بنرجع برسالة واضحة.
session_start(['cookie_httponly' => true, 'cookie_samesite' => 'Lax']);

require_once __DIR__ . '/config/config.php';

function back_to_site($params)
{
    $query = http_build_query($params);
    header('Location: ../index.html' . ($query !== '' ? '?' . $query : ''));
    exit;
}

function local_settings()
{
    $file = __DIR__ . '/config/config.local.php';
    if (!file_exists($file)) {
        return [];
    }
    $settings = include $file;
    return is_array($settings) ? $settings : [];
}

$settings = local_settings();
$clientId = trim((string) ($settings['google_client_id'] ?? ''));
$clientSecret = trim((string) ($settings['google_client_secret'] ?? ''));
$redirectUri = trim((string) ($settings['google_redirect_uri'] ?? ''));
if ($redirectUri === '') {
    $redirectUri = 'http://localhost/madmoon-seoudi/Software/google_auth.php';
}

if ($clientId === '' || $clientSecret === '') {
    back_to_site(['auth_error' => 'تسجيل الدخول بـGoogle لسه ما اكتملش إعداده على السيرفر. صاحب الموقع محتاج يضيف Google Client ID وSecret في ملف config.local.php — تقدر تسجل دخول بالبريد أو الهاتف دلوقتي.']);
}

if (!$conn) {
    back_to_site(['auth_error' => 'تعذر الاتصال بقاعدة البيانات. تأكد أن MySQL يعمل في XAMPP وأن database.sql تم استيراده.']);
}

@mysqli_query($conn, "ALTER TABLE users ADD COLUMN IF NOT EXISTS google_id VARCHAR(64) NULL");
@mysqli_query($conn, "ALTER TABLE users ADD COLUMN IF NOT EXISTS phone VARCHAR(20) NULL");
@mysqli_query($conn, "ALTER TABLE users ADD COLUMN IF NOT EXISTS role VARCHAR(20) NOT NULL DEFAULT 'customer'");

// خطوة 1: تحويل المستخدم لصفحة موافقة Google
if (empty($_GET['code']) && empty($_GET['error'])) {
    $state = bin2hex(random_bytes(16));
    $_SESSION['google_oauth_state'] = $state;
    $authUrl = 'https://accounts.google.com/o/oauth2/v2/auth?' . http_build_query([
        'client_id' => $clientId,
        'redirect_uri' => $redirectUri,
        'response_type' => 'code',
        'scope' => 'openid email profile',
        'state' => $state,
        'prompt' => 'select_account',
    ]);
    header('Location: ' . $authUrl);
    exit;
}

if (!empty($_GET['error'])) {
    back_to_site(['auth_error' => 'اتلغى تسجيل الدخول بـGoogle، تقدر تحاول تاني أو تدخل بالبريد والهاتف.']);
}

// التحقق من state ضد CSRF
$state = (string) ($_GET['state'] ?? '');
if ($state === '' || empty($_SESSION['google_oauth_state'])
    || !hash_equals($_SESSION['google_oauth_state'], $state)) {
    back_to_site(['auth_error' => 'طلب تسجيل الدخول بـGoogle غير صالح، حاول تاني من زر Google.']);
}
unset($_SESSION['google_oauth_state']);

if (!function_exists('curl_init')) {
    back_to_site(['auth_error' => 'امتداد cURL مش مفعّل في PHP على السيرفر، فعّله من php.ini عشان دخول Google يشتغل.']);
}

// خطوة 2: تبديل الكود بـ access token
$ch = curl_init('https://oauth2.googleapis.com/token');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => http_build_query([
        'code' => (string) $_GET['code'],
        'client_id' => $clientId,
        'client_secret' => $clientSecret,
        'redirect_uri' => $redirectUri,
        'grant_type' => 'authorization_code',
    ]),
    CURLOPT_HTTPHEADER => ['Content-Type: application/x-www-form-urlencoded'],
    CURLOPT_TIMEOUT => 25,
]);
$tokenResponse = curl_exec($ch);
$tokenStatus = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);
$tokenData = $tokenResponse !== false ? json_decode($tokenResponse, true) : null;
$accessToken = is_array($tokenData) ? ($tokenData['access_token'] ?? '') : '';
if ($tokenStatus < 200 || $tokenStatus >= 300 || $accessToken === '') {
    back_to_site(['auth_error' => 'Google رفض إكمال تسجيل الدخول. اتأكد إن Client ID وSecret وRedirect URI في config.local.php مطابقين لإعدادات Google Cloud بالحرف.']);
}

// خطوة 3: جلب بيانات المستخدم من Google
$ch = curl_init('https://openidconnect.googleapis.com/v1/userinfo');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $accessToken],
    CURLOPT_TIMEOUT => 25,
]);
$userResponse = curl_exec($ch);
$userStatus = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);
$profile = $userResponse !== false ? json_decode($userResponse, true) : null;
if ($userStatus < 200 || $userStatus >= 300 || !is_array($profile)
    || empty($profile['sub']) || empty($profile['email'])) {
    back_to_site(['auth_error' => 'ما قدرناش نجيب بيانات حسابك من Google، حاول تاني.']);
}
if (isset($profile['email_verified']) && !$profile['email_verified']) {
    back_to_site(['auth_error' => 'بريد حساب Google ده مش موثّق، وثّقه عند Google الأول أو سجّل بالبريد وكلمة المرور.']);
}

$googleId = (string) $profile['sub'];
$email = trim((string) $profile['email']);
$name = trim((string) ($profile['name'] ?? ''));
if ($name === '') {
    $name = explode('@', $email)[0];
}

// خطوة 4: ربط أو إنشاء الحساب في users
$user = null;
$stmt = mysqli_prepare($conn, "SELECT id, name, email, role FROM users WHERE google_id = ? LIMIT 1");
mysqli_stmt_bind_param($stmt, "s", $googleId);
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);
if ($result) {
    $user = mysqli_fetch_assoc($result);
}
mysqli_stmt_close($stmt);

if (!$user) {
    $stmt = mysqli_prepare($conn, "SELECT id, name, email, role FROM users WHERE email = ? LIMIT 1");
    mysqli_stmt_bind_param($stmt, "s", $email);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    if ($result) {
        $user = mysqli_fetch_assoc($result);
    }
    mysqli_stmt_close($stmt);
}

if ($user) {
    $stmt = mysqli_prepare($conn, "UPDATE users SET google_id = ? WHERE id = ?");
    mysqli_stmt_bind_param($stmt, "si", $googleId, $user['id']);
    mysqli_stmt_execute($stmt);
    mysqli_stmt_close($stmt);
} else {
    // كلمة مرور عشوائية مهشّرة: الدخول بـGoogle بس، ويقدر يضيف كلمة مرور بعدين
    $randomHash = password_hash(bin2hex(random_bytes(24)), PASSWORD_DEFAULT);
    $stmt = mysqli_prepare($conn,
        "INSERT INTO users (name, email, password, google_id, role) VALUES (?, ?, ?, ?, 'customer')");
    mysqli_stmt_bind_param($stmt, "ssss", $name, $email, $randomHash, $googleId);
    if (!mysqli_stmt_execute($stmt)) {
        mysqli_stmt_close($stmt);
        back_to_site(['auth_error' => 'ما قدرناش نعمل حسابك من Google دلوقتي، جرّب تاني.']);
    }
    $user = ['id' => mysqli_insert_id($conn), 'name' => $name, 'email' => $email, 'role' => 'customer'];
    mysqli_stmt_close($stmt);
}

session_regenerate_id(true);
$_SESSION['user_id'] = (int) $user['id'];
$_SESSION['user_name'] = $user['name'];
$_SESSION['user_role'] = $user['role'] ?? 'customer';

back_to_site(['google' => 'success']);
