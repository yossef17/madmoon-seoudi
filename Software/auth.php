<?php
// الحسابات: تسجيل / دخول / خروج / بياناتي — كلمات مرور مهشّرة وsessions
header('Content-Type: application/json; charset=utf-8');
session_start(['cookie_httponly' => true, 'cookie_samesite' => 'Lax']);

require_once __DIR__ . '/config/config.php';

function json_response($data, $status = 200)
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

if (!$conn) {
    json_response(['ok' => false, 'error' => $db_error], 503);
}

// التأكد من وجود أعمدة الدور وتاريخ الإنشاء
@mysqli_query($conn, "ALTER TABLE users ADD COLUMN IF NOT EXISTS role VARCHAR(20) NOT NULL DEFAULT 'customer'");
@mysqli_query($conn, "ALTER TABLE users ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP");
@mysqli_query($conn, "ALTER TABLE users ADD COLUMN IF NOT EXISTS phone VARCHAR(20) NULL");
@mysqli_query($conn, "ALTER TABLE users ADD COLUMN IF NOT EXISTS google_id VARCHAR(64) NULL");

$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) {
    $input = $_POST;
}
$action = $input['action'] ?? ($_GET['action'] ?? '');

function public_user($row)
{
    return [
        'id' => (int) $row['id'],
        'name' => $row['name'],
        'email' => $row['email'],
        'role' => $row['role'] ?? 'customer',
        'phone' => $row['phone'] ?? null,
    ];
}

if ($action === 'register') {
    $name = trim((string) ($input['name'] ?? ''));
    $email = trim((string) ($input['email'] ?? ''));
    $password = (string) ($input['password'] ?? '');
    $phone = trim((string) ($input['phone'] ?? ''));

    if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        json_response(['ok' => false, 'error' => 'اكتب اسمك وبريد إلكتروني صحيح'], 422);
    }
    if (strlen($password) < 6) {
        json_response(['ok' => false, 'error' => 'كلمة المرور لازم تكون 6 حروف على الأقل'], 422);
    }

    $stmt = mysqli_prepare($conn, "SELECT id FROM users WHERE email = ? LIMIT 1");
    mysqli_stmt_bind_param($stmt, "s", $email);
    mysqli_stmt_execute($stmt);
    mysqli_stmt_store_result($stmt);
    $exists = mysqli_stmt_num_rows($stmt) > 0;
    mysqli_stmt_close($stmt);
    if ($exists) {
        json_response(['ok' => false, 'error' => 'البريد ده مسجل قبل كده، سجّل دخول بدل إنشاء حساب'], 409);
    }

    $hash = password_hash($password, PASSWORD_DEFAULT);
    $stmt = mysqli_prepare($conn, "INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)");
    $phoneValue = $phone !== '' ? $phone : null;
    mysqli_stmt_bind_param($stmt, "ssss", $name, $email, $hash, $phoneValue);
    if (!mysqli_stmt_execute($stmt)) {
        mysqli_stmt_close($stmt);
        json_response(['ok' => false, 'error' => 'ما قدرناش نعمل الحساب دلوقتي، جرّب تاني'], 500);
    }
    $userId = mysqli_insert_id($conn);
    mysqli_stmt_close($stmt);

    $_SESSION['user_id'] = (int) $userId;
    $_SESSION['user_name'] = $name;
    $_SESSION['user_role'] = 'customer';
    json_response(['ok' => true, 'user' => ['id' => (int) $userId, 'name' => $name, 'email' => $email, 'role' => 'customer', 'phone' => $phone !== '' ? $phone : null]]);
}

if ($action === 'login') {
    $email = trim((string) ($input['email'] ?? ($input['identifier'] ?? '')));
    $password = (string) ($input['password'] ?? '');

    $stmt = mysqli_prepare($conn, "SELECT id, name, email, password, role, phone FROM users WHERE email = ? OR phone = ? LIMIT 1");
    mysqli_stmt_bind_param($stmt, "ss", $email, $email);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $row = $result ? mysqli_fetch_assoc($result) : null;
    mysqli_stmt_close($stmt);

    $valid = false;
    if ($row) {
        if (password_get_info($row['password'])['algo']) {
            $valid = password_verify($password, $row['password']);
        } elseif (hash_equals($row['password'], $password)) {
            // كلمة مرور قديمة غير مهشّرة: نقبلها مرة ونرقّيها لهاش آمن
            $valid = true;
            $hash = password_hash($password, PASSWORD_DEFAULT);
            $upd = mysqli_prepare($conn, "UPDATE users SET password = ? WHERE id = ?");
            mysqli_stmt_bind_param($upd, "si", $hash, $row['id']);
            mysqli_stmt_execute($upd);
            mysqli_stmt_close($upd);
        }
    }

    if (!$valid) {
        json_response(['ok' => false, 'error' => 'البريد أو كلمة المرور غلط، اتأكد وحاول تاني'], 401);
    }

    $_SESSION['user_id'] = (int) $row['id'];
    $_SESSION['user_name'] = $row['name'];
    $_SESSION['user_role'] = $row['role'] ?? 'customer';
    json_response(['ok' => true, 'user' => public_user($row)]);
}

if ($action === 'logout') {
    $_SESSION = [];
    session_destroy();
    json_response(['ok' => true]);
}

if ($action === 'me') {
    if (empty($_SESSION['user_id'])) {
        json_response(['ok' => false, 'error' => 'مش مسجل دخول'], 401);
    }
    $stmt = mysqli_prepare($conn, "SELECT id, name, email, role, phone FROM users WHERE id = ? LIMIT 1");
    mysqli_stmt_bind_param($stmt, "i", $_SESSION['user_id']);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $row = $result ? mysqli_fetch_assoc($result) : null;
    mysqli_stmt_close($stmt);
    if (!$row) {
        json_response(['ok' => false, 'error' => 'المستخدم غير موجود'], 404);
    }
    json_response(['ok' => true, 'user' => public_user($row)]);
}

json_response(['ok' => false, 'error' => 'إجراء غير معروف'], 400);
