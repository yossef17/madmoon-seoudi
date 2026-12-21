<?php
// إعدادات الاتصال بقاعدة البيانات.
// الافتراضي: XAMPP المحلي. على الاستضافة (InfinityFree مثلًا) حط قيم
// db_host / db_user / db_pass / db_name في config.local.php في نفس الفولدر
// وهيتقرأ منها تلقائيًا من غير تعديل الملف ده.
$host = 'localhost';
$user = 'root';
$pass = '';
$db   = 'madmoon_db';

$localConfigFile = __DIR__ . '/config.local.php';
if (file_exists($localConfigFile)) {
    $localConfig = include $localConfigFile;
    if (is_array($localConfig)) {
        if (!empty($localConfig['db_host'])) $host = (string) $localConfig['db_host'];
        if (!empty($localConfig['db_user'])) $user = (string) $localConfig['db_user'];
        if (isset($localConfig['db_pass'])) $pass = (string) $localConfig['db_pass'];
        if (!empty($localConfig['db_name'])) $db   = (string) $localConfig['db_name'];
    }
}

$conn = @mysqli_connect($host, $user, $pass, $db);
$db_error = null;

if (!$conn) {
    $db_error = 'تعذر الاتصال بقاعدة البيانات. تأكد من إعدادات قاعدة البيانات في config.local.php على الاستضافة، أو أن MySQL يعمل في XAMPP وأن database.sql تم استيراده محليًا.';
} else {
    mysqli_set_charset($conn, 'utf8mb4');
}
