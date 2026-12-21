<?php
// مركز التقارير: إنشاء تقرير حقيقي برقم تذكرة + الاستعلام عن الحالة
header('Content-Type: application/json; charset=utf-8');
session_start(['cookie_httponly' => true, 'cookie_samesite' => 'Lax']);

require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/src/functions.php';

function json_response($data, $status = 200)
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

if (!$conn) {
    json_response(['ok' => false, 'error' => $db_error], 503);
}

ensure_reports_table();

/* ---- الاستعلام عن حالة تذكرة ---- */
if (($_GET['action'] ?? '') === 'status') {
    $ticket = strtoupper(trim((string) ($_GET['ticket'] ?? '')));
    if ($ticket === '') {
        json_response(['ok' => false, 'error' => 'اكتب رقم التذكرة الأول'], 422);
    }
    $stmt = mysqli_prepare($conn,
        "SELECT ticket_code, product_name, status, created_at FROM reports WHERE ticket_code = ? LIMIT 1");
    mysqli_stmt_bind_param($stmt, "s", $ticket);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $row = $result ? mysqli_fetch_assoc($result) : null;
    mysqli_stmt_close($stmt);

    if (!$row) {
        json_response(['ok' => false, 'error' => 'مفيش تذكرة بالرقم ده. اتأكد من الرقم وحاول تاني.'], 404);
    }
    json_response([
        'ok' => true,
        'ticket' => $row['ticket_code'],
        'product_name' => $row['product_name'],
        'status' => $row['status'],
        'created_at' => $row['created_at'],
    ]);
}

/* ---- إنشاء تقرير جديد ---- */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['ok' => false, 'error' => 'طريقة طلب غير صحيحة'], 405);
}

$productName = trim((string) ($_POST['product_name'] ?? ''));
$description = trim((string) ($_POST['description'] ?? ''));
$customerName = trim((string) ($_POST['customer_name'] ?? ''));
$customerPhone = trim((string) ($_POST['customer_phone'] ?? ''));
$userId = isset($_SESSION['user_id']) ? (int) $_SESSION['user_id'] : null;

if ($productName === '' || $description === '') {
    json_response(['ok' => false, 'error' => 'اكتب اسم المنتج ووصف المشكلة الأول'], 422);
}
if (mb_strlen($productName) > 150 || mb_strlen($description) > 2000) {
    json_response(['ok' => false, 'error' => 'النص طويل زيادة عن اللازم'], 422);
}

/* رفع صورة الدليل (اختيارية) مع فحص النوع والحجم */
$evidencePath = null;
if (!empty($_FILES['evidence']) && $_FILES['evidence']['error'] !== UPLOAD_ERR_NO_FILE) {
    $file = $_FILES['evidence'];
    if ($file['error'] !== UPLOAD_ERR_OK) {
        json_response(['ok' => false, 'error' => 'حصلت مشكلة في رفع الصورة، جرّب تاني'], 422);
    }
    if ($file['size'] > 5 * 1024 * 1024) {
        json_response(['ok' => false, 'error' => 'الصورة أكبر من 5 ميجا، اختار صورة أصغر'], 422);
    }
    $allowed = [
        'image/jpeg' => 'jpg',
        'image/png'  => 'png',
        'image/webp' => 'webp',
        'image/gif'  => 'gif',
    ];
    $mime = mime_content_type($file['tmp_name']);
    if (!isset($allowed[$mime])) {
        json_response(['ok' => false, 'error' => 'نوع الملف مش مدعوم. ارفع صورة JPG أو PNG أو WebP'], 422);
    }
    $uploadDir = __DIR__ . '/uploads';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0775, true);
    }
    $fileName = 'evidence_' . date('Ymd_His') . '_' . bin2hex(random_bytes(6)) . '.' . $allowed[$mime];
    if (!move_uploaded_file($file['tmp_name'], $uploadDir . '/' . $fileName)) {
        json_response(['ok' => false, 'error' => 'ما قدرناش نحفظ الصورة، جرّب تاني'], 500);
    }
    $evidencePath = 'uploads/' . $fileName;
}

/* حفظ التقرير برقم تذكرة حقيقي */
$ticket = 'MD-' . strtoupper(bin2hex(random_bytes(3)));
$stmt = mysqli_prepare($conn,
    "INSERT INTO reports (ticket_code, user_id, customer_name, customer_phone, product_name, description, evidence_path, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'Under Review')");
mysqli_stmt_bind_param($stmt, "sisssss",
    $ticket, $userId, $customerName, $customerPhone, $productName, $description, $evidencePath);

if (!mysqli_stmt_execute($stmt)) {
    mysqli_stmt_close($stmt);
    json_response(['ok' => false, 'error' => 'ما قدرناش نحفظ التقرير دلوقتي، جرّب تاني'], 500);
}
$reportId = mysqli_insert_id($conn);
mysqli_stmt_close($stmt);

json_response([
    'ok' => true,
    'id' => (int) $reportId,
    'ticket' => $ticket,
    'status' => 'Under Review',
    'message' => 'تم استلام تقريرك وجارٍ مراجعته من فريق الجودة',
]);
