<?php
// الطلبات: إنشاء طلب من السلة + تتبع بالكود + طلباتي للمستخدم المسجل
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

ensure_orders_tables();
@mysqli_query($conn, "ALTER TABLE product ADD COLUMN IF NOT EXISTS stock INT NOT NULL DEFAULT 50");
@mysqli_query($conn, "ALTER TABLE orders ADD COLUMN IF NOT EXISTS request_id VARCHAR(64) NULL");
@mysqli_query($conn, "ALTER TABLE orders ADD UNIQUE INDEX IF NOT EXISTS uq_orders_request_id (request_id)");

$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) {
    $input = $_POST;
}
$action = $input['action'] ?? ($_GET['action'] ?? '');

function order_payload($conn, $order)
{
    $items = [];
    $stmt = mysqli_prepare($conn,
        "SELECT product_id, product_name, unit_price, qty FROM order_items WHERE order_id = ? ORDER BY id ASC");
    mysqli_stmt_bind_param($stmt, "i", $order['id']);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    if ($result) {
        while ($row = mysqli_fetch_assoc($result)) {
            $items[] = [
                'product_id' => (int) $row['product_id'],
                'name' => $row['product_name'],
                'price' => (float) $row['unit_price'],
                'qty' => (int) $row['qty'],
            ];
        }
    }
    mysqli_stmt_close($stmt);
    return [
        'order_code' => $order['order_code'],
        'customer_name' => $order['customer_name'],
        'status' => $order['status'],
        'subtotal' => (float) $order['subtotal'],
        'discount' => (float) $order['discount'],
        'delivery_fee' => (float) $order['delivery_fee'],
        'total' => (float) $order['total'],
        'coupon_code' => $order['coupon_code'],
        'points_earned' => (int) $order['points_earned'],
        'created_at' => $order['created_at'],
        'items' => $items,
    ];
}

if ($action === 'create') {
    $name = trim((string) ($input['customer_name'] ?? ''));
    $phone = trim((string) ($input['customer_phone'] ?? ''));
    $address = trim((string) ($input['address'] ?? ''));
    $coupon = strtoupper(trim((string) ($input['coupon_code'] ?? '')));
    $requestId = preg_replace('/[^A-Za-z0-9_-]/', '', (string) ($input['request_id'] ?? ''));
    $requestId = $requestId !== '' ? substr($requestId, 0, 64) : null;
    $itemsInput = $input['items'] ?? [];

    /* منع تكرار الطلب: نفس request_id يرجع نفس الطلب من غير خصم مخزون تاني */
    if ($requestId !== null) {
        $stmt = mysqli_prepare($conn, "SELECT * FROM orders WHERE request_id = ? LIMIT 1");
        mysqli_stmt_bind_param($stmt, "s", $requestId);
        mysqli_stmt_execute($stmt);
        $result = mysqli_stmt_get_result($stmt);
        $existing = $result ? mysqli_fetch_assoc($result) : null;
        mysqli_stmt_close($stmt);
        if ($existing) {
            json_response(['ok' => true, 'duplicate' => true, 'order' => order_payload($conn, $existing)]);
        }
    }

    if ($name === '' || $phone === '' || $address === '') {
        json_response(['ok' => false, 'error' => 'اكتب الاسم ورقم الموبايل والعنوان عشان نكمل الطلب'], 422);
    }
    if (!is_array($itemsInput) || !$itemsInput) {
        json_response(['ok' => false, 'error' => 'السلة فاضية، ضيف منتجات الأول'], 422);
    }

    // الأسعار والمخزون من قاعدة البيانات، مش من الواجهة
    $mergedItems = [];
    foreach ($itemsInput as $item) {
        $pid = (int) ($item['product_id'] ?? ($item['id'] ?? 0));
        if ($pid <= 0) continue;
        $mergedItems[$pid] = min(50, ($mergedItems[$pid] ?? 0) + max(1, (int) ($item['qty'] ?? 1)));
    }
    $lines = [];
    $subtotal = 0.0;
    foreach ($mergedItems as $productId => $qty) {
        if ($productId <= 0) continue;
        $stmt = mysqli_prepare($conn, "SELECT id, name, price, stock FROM product WHERE id = ? LIMIT 1");
        mysqli_stmt_bind_param($stmt, "i", $productId);
        mysqli_stmt_execute($stmt);
        $result = mysqli_stmt_get_result($stmt);
        $product = $result ? mysqli_fetch_assoc($result) : null;
        mysqli_stmt_close($stmt);
        if (!$product) continue;
        if ((int) $product['stock'] < $qty) {
            json_response(['ok' => false, 'error' => 'المخزون مش كفاية لمنتج: ' . $product['name']], 409);
        }
        $lines[] = ['id' => (int) $product['id'], 'name' => $product['name'],
                    'price' => (float) $product['price'], 'qty' => $qty];
        $subtotal += (float) $product['price'] * $qty;
    }
    if (!$lines) {
        json_response(['ok' => false, 'error' => 'المنتجات دي مش موجودة في الكتالوج'], 422);
    }

    $discount = 0.0;
    $appliedCoupon = null;
    if ($coupon === 'MADMOON10') {
        $discount = round($subtotal * 0.10, 2);
        $appliedCoupon = $coupon;
    } elseif ($coupon !== '') {
        json_response(['ok' => false, 'error' => 'كوبون الخصم ده مش صحيح'], 422);
    }
    $delivery = ($subtotal - $discount) >= 300 ? 0.0 : 25.0;
    $total = $subtotal - $discount + $delivery;
    $points = (int) floor($total / 10);
    $orderCode = 'ORD-' . strtoupper(substr(bin2hex(random_bytes(4)), 0, 6));
    $userId = !empty($_SESSION['user_id']) ? (int) $_SESSION['user_id'] : null;

    mysqli_begin_transaction($conn);
    try {
        $stmt = mysqli_prepare($conn,
            "INSERT INTO orders (order_code, request_id, user_id, customer_name, customer_phone, address,
                                 payment_method, subtotal, discount, delivery_fee, total,
                                 coupon_code, points_earned, status)
             VALUES (?, ?, ?, ?, ?, ?, 'cash', ?, ?, ?, ?, ?, ?, 'received')");
        mysqli_stmt_bind_param($stmt, "ssisssddddsi",
            $orderCode, $requestId, $userId, $name, $phone, $address,
            $subtotal, $discount, $delivery, $total, $appliedCoupon, $points);
        if (!mysqli_stmt_execute($stmt)) throw new Exception('order insert');
        $orderId = mysqli_insert_id($conn);
        mysqli_stmt_close($stmt);

        foreach ($lines as $line) {
            $stmt = mysqli_prepare($conn,
                "INSERT INTO order_items (order_id, product_id, product_name, unit_price, qty)
                 VALUES (?, ?, ?, ?, ?)");
            mysqli_stmt_bind_param($stmt, "iisdi", $orderId, $line['id'], $line['name'], $line['price'], $line['qty']);
            if (!mysqli_stmt_execute($stmt)) throw new Exception('item insert');
            mysqli_stmt_close($stmt);

            $stmt = mysqli_prepare($conn, "UPDATE product SET stock = stock - ? WHERE id = ? AND stock >= ?");
            mysqli_stmt_bind_param($stmt, "iii", $line['qty'], $line['id'], $line['qty']);
            if (!mysqli_stmt_execute($stmt) || mysqli_stmt_affected_rows($stmt) < 1) throw new Exception('stock');
            mysqli_stmt_close($stmt);
        }
        mysqli_commit($conn);
    } catch (Throwable $e) {
        mysqli_rollback($conn);
        json_response(['ok' => false, 'error' => 'ما قدرناش نأكد الطلب دلوقتي، جرّب تاني'], 500);
    }

    json_response(['ok' => true, 'order' => [
        'order_code' => $orderCode, 'status' => 'received',
        'subtotal' => $subtotal, 'discount' => $discount,
        'delivery_fee' => $delivery, 'total' => $total,
        'coupon_code' => $appliedCoupon, 'points_earned' => $points,
        'items' => array_map(fn($l) => ['product_id' => $l['id'], 'name' => $l['name'],
                                        'price' => $l['price'], 'qty' => $l['qty']], $lines),
    ]]);
}

if ($action === 'track') {
    $code = strtoupper(trim((string) ($_GET['code'] ?? ($input['code'] ?? ''))));
    if ($code === '') {
        json_response(['ok' => false, 'error' => 'اكتب كود الطلب الأول'], 422);
    }
    $stmt = mysqli_prepare($conn, "SELECT * FROM orders WHERE order_code = ? LIMIT 1");
    mysqli_stmt_bind_param($stmt, "s", $code);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $order = $result ? mysqli_fetch_assoc($result) : null;
    mysqli_stmt_close($stmt);
    if (!$order) {
        json_response(['ok' => false, 'error' => 'كود الطلب ده مش موجود، اتأكد منه وحاول تاني'], 404);
    }
    json_response(['ok' => true, 'order' => order_payload($conn, $order)]);
}

if ($action === 'my_orders') {
    if (empty($_SESSION['user_id'])) {
        json_response(['ok' => false, 'error' => 'سجّل دخول الأول عشان تشوف طلباتك'], 401);
    }
    $orders = [];
    $stmt = mysqli_prepare($conn,
        "SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 20");
    mysqli_stmt_bind_param($stmt, "i", $_SESSION['user_id']);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    if ($result) {
        while ($row = mysqli_fetch_assoc($result)) {
            $orders[] = order_payload($conn, $row);
        }
    }
    mysqli_stmt_close($stmt);
    json_response(['ok' => true, 'orders' => $orders]);
}

json_response(['ok' => false, 'error' => 'إجراء غير معروف'], 400);
