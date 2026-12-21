<?php
// إعدادات الاتصال بقاعدة البيانات على XAMPP المحلي
$host = 'localhost';
$user = 'root';
$pass = '';
$db   = 'madmoon_db';

$conn = @mysqli_connect($host, $user, $pass, $db);
$db_error = null;

if (!$conn) {
    $db_error = 'تعذر الاتصال بقاعدة البيانات. تأكد أن MySQL يعمل في XAMPP وأن database.sql تم استيراده.';
} else {
    mysqli_set_charset($conn, 'utf8mb4');
}
