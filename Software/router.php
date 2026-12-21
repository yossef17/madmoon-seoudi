<?php
// نقطة دخول المنتجات والبروفايل — كل الردود JSON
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

if (isset($_GET['product'])) {
    $product = trim((string) $_GET['product']);

    if ($product === 'all' || $product === '') {
        json_response(['ok' => true, 'products' => get_all_products()]);
    }

    $details = get_product_details($product);
    if ($details) {
        $details['id'] = (int) $details['id'];
        $details['price'] = (float) $details['price'];
        $details['old_price'] = (float) ($details['old_price'] ?? 0);
        json_response(['ok' => true, 'product' => $details]);
    }

    $found = search_products($product);
    if ($found) {
        json_response(['ok' => true, 'products' => $found]);
    }

    json_response(['ok' => false, 'error' => 'المنتج غير موجود'], 404);
}

if (isset($_GET['search'])) {
    json_response(['ok' => true, 'products' => search_products(trim((string) $_GET['search']))]);
}

if (isset($_GET['profile'])) {
    $requestedId = (int) $_GET['profile'];
    $isOwner = !empty($_SESSION['user_id']) && (int) $_SESSION['user_id'] === $requestedId;
    $isAdmin = ($_SESSION['user_role'] ?? '') === 'admin';
    if (!$isOwner && !$isAdmin) {
        json_response(['ok' => false, 'error' => 'غير مصرح بعرض هذا البروفايل'], 403);
    }
    $profile = get_profile_details($requestedId);
    if ($profile) {
        $profile['id'] = (int) $profile['id'];
        json_response(['ok' => true, 'profile' => $profile]);
    }
    json_response(['ok' => false, 'error' => 'المستخدم غير موجود'], 404);
}

json_response(['ok' => true, 'message' => 'Madmoon API يعمل. استخدم ?product=all لجلب المنتجات.']);
