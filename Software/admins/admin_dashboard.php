<?php
// لوحة تحكم الأدمن: إضافة منتجات + مراجعة التقارير وتغيير حالتها
session_start(['cookie_httponly' => true, 'cookie_samesite' => 'Lax']);
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../src/functions.php';

$message = '';
$error = '';

if (!$conn) {
    $error = $db_error;
} else {
    ensure_reports_table();
    ensure_orders_tables();
    @mysqli_query($conn, "ALTER TABLE product ADD COLUMN IF NOT EXISTS description VARCHAR(255) NOT NULL DEFAULT ''");
    @mysqli_query($conn, "ALTER TABLE product ADD COLUMN IF NOT EXISTS stock INT NOT NULL DEFAULT 50");
    @mysqli_query($conn, "ALTER TABLE users ADD COLUMN IF NOT EXISTS role VARCHAR(20) NOT NULL DEFAULT 'customer'");
}

/* تسجيل دخول الأدمن */
if ($conn && $_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'admin_login') {
    $email = trim((string) ($_POST['email'] ?? ''));
    $password = (string) ($_POST['password'] ?? '');
    $stmt = mysqli_prepare($conn, "SELECT id, name, password, role FROM users WHERE email = ? LIMIT 1");
    mysqli_stmt_bind_param($stmt, "s", $email);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $row = $result ? mysqli_fetch_assoc($result) : null;
    mysqli_stmt_close($stmt);

    $valid = false;
    if ($row && ($row['role'] ?? '') === 'admin') {
        if (password_get_info($row['password'])['algo']) {
            $valid = password_verify($password, $row['password']);
        } elseif (hash_equals($row['password'], $password)) {
            $valid = true;
            $hash = password_hash($password, PASSWORD_DEFAULT);
            $upd = mysqli_prepare($conn, "UPDATE users SET password = ? WHERE id = ?");
            mysqli_stmt_bind_param($upd, "si", $hash, $row['id']);
            mysqli_stmt_execute($upd);
            mysqli_stmt_close($upd);
        }
    }
    if ($valid) {
        $_SESSION['user_id'] = (int) $row['id'];
        $_SESSION['user_name'] = $row['name'];
        $_SESSION['user_role'] = 'admin';
        header('Location: admin_dashboard.php');
        exit;
    }
    $error = 'بيانات دخول الأدمن غلط';
}

if (($_GET['action'] ?? '') === 'logout') {
    $_SESSION = [];
    session_destroy();
    header('Location: admin_dashboard.php');
    exit;
}

$isAdmin = ($_SESSION['user_role'] ?? '') === 'admin';

/* إضافة منتج */
if ($conn && $isAdmin && $_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'add_product') {
    $name = trim((string) ($_POST['product_name'] ?? ''));
    $price = (float) ($_POST['product_price'] ?? 0);
    $oldPrice = (float) ($_POST['product_old_price'] ?? 0);
    $category = trim((string) ($_POST['product_category'] ?? 'produce'));
    $unit = trim((string) ($_POST['product_unit'] ?? ''));
    $emoji = trim((string) ($_POST['product_emoji'] ?? '🛒')) ?: '🛒';
    $imageUrl = trim((string) ($_POST['product_image_url'] ?? ''));
    $description = trim((string) ($_POST['product_description'] ?? ''));
    $stock = max(0, (int) ($_POST['product_stock'] ?? 50));
    $allowedCategories = ['dairy', 'bakery', 'meat', 'produce', 'drinks', 'cleaning'];
    if (!in_array($category, $allowedCategories, true)) {
        $category = 'produce';
    }
    if ($name === '' || $price <= 0) {
        $error = 'اكتب اسم المنتج وسعر صحيح';
    } else {
        $id = (int) (time() % 2000000000);
        $stmt = mysqli_prepare($conn,
            "INSERT INTO product (id, name, price, old_price, category, unit, emoji, rating, image_url, description, stock)
             VALUES (?, ?, ?, ?, ?, ?, ?, 4.7, ?, ?, ?)");
        mysqli_stmt_bind_param($stmt, "isddsssssi", $id, $name, $price, $oldPrice, $category, $unit, $emoji, $imageUrl, $description, $stock);
        if (mysqli_stmt_execute($stmt)) {
            $message = 'تمت إضافة المنتج بنجاح ✅';
        } else {
            $error = 'ما قدرناش نضيف المنتج، جرّب تاني';
        }
        mysqli_stmt_close($stmt);
    }
}

/* تغيير حالة تقرير */
if ($conn && $isAdmin && $_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'report_status') {
    $reportId = (int) ($_POST['report_id'] ?? 0);
    $status = (string) ($_POST['status'] ?? '');
    $allowedStatuses = ['Under Review', 'Approved', 'Rejected', 'Resolved'];
    if ($reportId > 0 && in_array($status, $allowedStatuses, true)) {
        $stmt = mysqli_prepare($conn, "UPDATE reports SET status = ? WHERE id = ?");
        mysqli_stmt_bind_param($stmt, "si", $status, $reportId);
        if (mysqli_stmt_execute($stmt)) {
            $message = 'تم تحديث حالة التقرير ✅';
        } else {
            $error = 'ما قدرناش نحدّث حالة التقرير';
        }
        mysqli_stmt_close($stmt);
    }
}

/* تغيير حالة طلب */
if ($conn && $isAdmin && $_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'order_status') {
    $orderId = (int) ($_POST['order_id'] ?? 0);
    $status = (string) ($_POST['status'] ?? '');
    $allowedOrderStatuses = ['received', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'];
    if ($orderId > 0 && in_array($status, $allowedOrderStatuses, true)) {
        $stmt = mysqli_prepare($conn, "UPDATE orders SET status = ? WHERE id = ?");
        mysqli_stmt_bind_param($stmt, "si", $status, $orderId);
        if (mysqli_stmt_execute($stmt)) {
            $message = 'تم تحديث حالة الطلب ✅';
        } else {
            $error = 'ما قدرناش نحدّث حالة الطلب';
        }
        mysqli_stmt_close($stmt);
    }
}


/* إعادة طلب مخزون سريعة */
if ($conn && $isAdmin && $_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'restock') {
    $pid = (int) ($_POST['product_id'] ?? 0);
    $qty = max(1, min(10000, (int) ($_POST['qty'] ?? 50)));
    if ($pid > 0) {
        $stmt = mysqli_prepare($conn, "UPDATE product SET stock = stock + ? WHERE id = ?");
        mysqli_stmt_bind_param($stmt, "ii", $qty, $pid);
        $message = mysqli_stmt_execute($stmt) ? "تمت إضافة {$qty} قطعة للمخزون ✅" : '';
        if (!$message) $error = 'ما قدرناش نحدّث المخزون';
        mysqli_stmt_close($stmt);
    }
}

/* تصدير CSV */
if ($conn && $isAdmin && ($_GET['action'] ?? '') === 'export') {
    $kind = ($_GET['kind'] ?? 'products') === 'orders' ? 'orders' : 'products';
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="madmoon-' . $kind . '.csv"');
    echo "\xEF\xBB\xBF";
    $out = fopen('php://output', 'w');
    if ($kind === 'products') {
        fputcsv($out, ['id','name','price','old_price','category','unit','stock','rating']);
        $r = mysqli_query($conn, "SELECT id,name,price,old_price,category,unit,stock,rating FROM product ORDER BY id");
        if ($r) while ($row = mysqli_fetch_assoc($r)) fputcsv($out, $row);
    } else {
        fputcsv($out, ['order_code','customer_name','customer_phone','address','total','discount','coupon_code','status','created_at']);
        $r = mysqli_query($conn, "SELECT order_code,customer_name,customer_phone,address,total,discount,coupon_code,status,created_at FROM orders ORDER BY created_at DESC");
        if ($r) while ($row = mysqli_fetch_assoc($r)) fputcsv($out, $row);
    }
    fclose($out);
    exit;
}

/* ملخص الجرد والمخزون بالذكاء: أرقام حقيقية من الداتابيز + Gemini لو فيه مفتاح */
$aiSummary = '';
$aiMode = '';
if ($conn && $isAdmin && $_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'ai_inventory') {
    $inv = ['units'=>0,'value'=>0.0,'out'=>[],'low'=>[],'cats'=>[]];
    $r = mysqli_query($conn, "SELECT COALESCE(SUM(stock),0) u, COALESCE(SUM(price*stock),0) v FROM product");
    if ($r && ($row = mysqli_fetch_assoc($r))) { $inv['units']=(int)$row['u']; $inv['value']=(float)$row['v']; }
    $r = mysqli_query($conn, "SELECT name, stock FROM product WHERE stock <= 20 ORDER BY stock ASC LIMIT 15");
    if ($r) while ($row = mysqli_fetch_assoc($r)) { if ((int)$row['stock'] <= 0) $inv['out'][] = $row['name']; else $inv['low'][] = $row['name'] . ' (' . (int)$row['stock'] . ')'; }
    $r = mysqli_query($conn, "SELECT category, SUM(stock) u, SUM(price*stock) v FROM product GROUP BY category ORDER BY v DESC");
    if ($r) while ($row = mysqli_fetch_assoc($r)) $inv['cats'][] = $row;
    $top = [];
    $r = mysqli_query($conn, "SELECT product_name, SUM(qty) sold FROM order_items GROUP BY product_name ORDER BY sold DESC LIMIT 5");
    if ($r) while ($row = mysqli_fetch_assoc($r)) $top[] = $row['product_name'] . ' (' . (int)$row['sold'] . ')';
    $catNames = ['dairy'=>'ألبان وبيض','bakery'=>'مخبوزات','meat'=>'لحوم ودواجن','produce'=>'خضار وفاكهة','drinks'=>'مشروبات','cleaning'=>'منظفات وعناية'];
    $facts = "إجمالي وحدات المخزون: {$inv['units']} قطعة\nقيمة المخزون بسعر البيع: " . number_format($inv['value'],0) . " ج.م\n"
        . "منتجات نافدة: " . ($inv['out'] ? implode('، ', $inv['out']) : 'لا يوجد') . "\n"
        . "منتجات منخفضة (20 أو أقل): " . ($inv['low'] ? implode('، ', $inv['low']) : 'لا يوجد') . "\n"
        . "الأكثر مبيعًا: " . ($top ? implode('، ', $top) : 'لا مبيعات مسجلة بعد') . "\n"
        . "المخزون حسب التصنيف:\n";
    foreach ($inv['cats'] as $c) $facts .= '- ' . ($catNames[$c['category']] ?? $c['category']) . ': ' . (int)$c['u'] . ' قطعة، قيمتها ' . number_format((float)$c['v'],0) . " ج.م\n";
    $localSummary = "📦 ملخص الجرد من بيانات المتجر الحقيقية:\n" . $facts
        . "\n✅ توصيات إعادة الطلب: "
        . ($inv['out'] ? 'اطلب فورًا المنتجات النافدة (' . implode('، ', $inv['out']) . '). ' : '')
        . ($inv['low'] ? 'راجع كميات المنتجات المنخفضة قبل نفادها: ' . implode('، ', $inv['low']) . '.' : 'المخزون مستقر، لا إعادة طلب عاجلة.');
    $aiSummary = $localSummary;
    $aiMode = 'ملخص محلي من بيانات الداتابيز';
    $localConfigFile = __DIR__ . '/../config/config.local.php';
    if (file_exists($localConfigFile) && function_exists('curl_init')) {
        $cfg = include $localConfigFile;
        $apiKey = is_array($cfg) ? trim((string)($cfg['gemini_api_key'] ?? '')) : '';
        $configuredModel = is_array($cfg) && !empty($cfg['gemini_model']) ? (string)$cfg['gemini_model'] : 'gemini-3.8-flash';
        if ($apiKey !== '') {
            $prompt = "أنت مساعد إدارة مخزون لمتجر «مضمون». لخّص الجرد التالي بالعربية البسيطة في نقاط قصيرة، واذكر أهم المخاطر وتوصيات إعادة طلب عملية. استخدم الأرقام دي بس وما تخترعش أي رقم:\n" . $facts;
            /* أحدث Flash أولًا، ثم الأخف، ثم المضبوط محليًا لو مختلف */
            $models = array_values(array_unique(array_filter([
                'gemini-3.8-flash', 'gemini-3.5-flash-lite', $configuredModel,
            ])));
            foreach ($models as $model) {
                $ch = curl_init('https://generativelanguage.googleapis.com/v1beta/models/' . rawurlencode($model) . ':generateContent');
                curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER=>true, CURLOPT_POST=>true,
                    CURLOPT_POSTFIELDS=>json_encode(['contents'=>[['parts'=>[['text'=>$prompt]]]],'generationConfig'=>['temperature'=>0.4,'maxOutputTokens'=>600]], JSON_UNESCAPED_UNICODE),
                    CURLOPT_HTTPHEADER=>['Content-Type: application/json','x-goog-api-key: '.$apiKey], CURLOPT_TIMEOUT=>25]);
                $resp = curl_exec($ch);
                $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
                curl_close($ch);
                if ($resp !== false && $code >= 200 && $code < 300) {
                    $data = json_decode($resp, true);
                    $text = trim((string)($data['candidates'][0]['content']['parts'][0]['text'] ?? ''));
                    if ($text !== '') {
                        $aiSummary = $text . "\n\n— الأرقام الأساسية:\n" . $facts;
                        $aiMode = 'ملخص Gemini من بيانات الداتابيز الحقيقية';
                        break;
                    }
                }
                /* مفتاح غلط/صلاحية: تجربة باقي النماذج مش هتفيد */
                $decoded = json_decode((string)$resp, true);
                $apiMessage = (string)($decoded['error']['message'] ?? '');
                if (in_array($code, [400, 401, 403], true) && stripos($apiMessage, 'API key') !== false) break;
            }
        }
    }
}

/* بيانات العرض */
$stats = ['products' => 0, 'reports' => 0, 'open_reports' => 0, 'users' => 0, 'orders' => 0, 'sales' => 0, 'discounted' => 0, 'avg_discount' => 0];
$orders = [];
$topProducts = [];
$lowStock = [];
$reports = [];
if ($conn && $isAdmin) {
    foreach (['products' => "SELECT COUNT(*) c FROM product",
              'reports' => "SELECT COUNT(*) c FROM reports",
              'open_reports' => "SELECT COUNT(*) c FROM reports WHERE status = 'Under Review'",
              'users' => "SELECT COUNT(*) c FROM users",
              'orders' => "SELECT COUNT(*) c FROM orders WHERE status <> 'cancelled'"] as $key => $sql) {
        $r = mysqli_query($conn, $sql);
        if ($r && ($row = mysqli_fetch_assoc($r))) {
            $stats[$key] = (int) $row['c'];
        }
    }
    $r = mysqli_query($conn, "SELECT COALESCE(SUM(total),0) s FROM orders WHERE status <> 'cancelled'");
    if ($r && ($row = mysqli_fetch_assoc($r))) $stats['sales'] = (float) $row['s'];
    $r = mysqli_query($conn, "SELECT COUNT(*) c, COALESCE(AVG((old_price-price)/old_price*100),0) a FROM product WHERE old_price > price");
    if ($r && ($row = mysqli_fetch_assoc($r))) { $stats['discounted'] = (int) $row['c']; $stats['avg_discount'] = round((float) $row['a']); }
    $r = mysqli_query($conn, "SELECT id, order_code, customer_name, customer_phone, address, total, discount, coupon_code, status, created_at FROM orders ORDER BY created_at DESC LIMIT 50");
    if ($r) { while ($row = mysqli_fetch_assoc($r)) $orders[] = $row; }
    $r = mysqli_query($conn, "SELECT product_name, SUM(qty) sold, SUM(qty*unit_price) revenue FROM order_items GROUP BY product_name ORDER BY sold DESC LIMIT 8");
    if ($r) { while ($row = mysqli_fetch_assoc($r)) $topProducts[] = $row; }
    $r = mysqli_query($conn, "SELECT id, name, stock FROM product WHERE stock <= 20 ORDER BY stock ASC LIMIT 12");
    if ($r) { while ($row = mysqli_fetch_assoc($r)) $lowStock[] = $row; }
    $r = mysqli_query($conn,
        "SELECT id, ticket_code, customer_name, customer_phone, product_name, description,
                evidence_path, status, created_at
         FROM reports ORDER BY created_at DESC LIMIT 100");
    if ($r) {
        while ($row = mysqli_fetch_assoc($r)) {
            $reports[] = $row;
        }
    }
}

$statusLabels = [
    'Under Review' => 'قيد المراجعة',
    'Approved' => 'تم القبول',
    'Rejected' => 'تم الرفض',
    'Resolved' => 'تم الحل',
];
$orderStatusLabels = ['received' => 'تم الاستلام', 'preparing' => 'قيد التجهيز', 'out_for_delivery' => 'خرج للتوصيل', 'delivered' => 'تم التوصيل', 'cancelled' => 'ملغي'];
function e($value) { return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8'); }
?>
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>لوحة تحكم الأدمن | مضمون</title>
  <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap" rel="stylesheet" />
  <style>
    body{font-family:"Tajawal",sans-serif;background:#f4f7f4;color:#17251f;margin:0;padding:26px clamp(14px,4vw,44px)}
    h1{color:#0b462c} h2{color:#0b462c;margin-top:34px}
    .card{background:#fff;border:1px solid #e3eae3;border-radius:18px;padding:22px;margin-bottom:20px;box-shadow:0 10px 26px rgba(7,59,42,.08)}
    .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px}
    .stat{background:#0b462c;color:#fff;border-radius:16px;padding:18px;text-align:center}
    .stat strong{display:block;font-size:1.9rem;color:#43a047}
    label{display:block;font-weight:800;color:#0b462c;margin-bottom:13px}
    input,select,textarea{width:100%;margin-top:6px;border:1.5px solid #e3eae3;border-radius:11px;padding:11px 13px;font-family:inherit;font-size:1rem;background:#ffffff;box-sizing:border-box}
    .row{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px}
    button{background:#0b462c;color:#fff;border:0;border-radius:999px;padding:12px 28px;font-weight:900;font-family:inherit;font-size:1rem;cursor:pointer}
    button:hover{background:#27733a}
    table{width:100%;border-collapse:collapse;background:#fff}
    th,td{border-bottom:1px solid #e3eae3;padding:11px;text-align:right;vertical-align:top}
    th{background:#0b462c;color:#fff}
    .pill{background:#e6f2e8;color:#0b462c;;border-radius:999px;padding:3px 13px;font-weight:900;white-space:nowrap}
    .msg{background:#e6f4ea;border:1px solid #43a047;color:#0b462c;border-radius:13px;padding:13px 17px;font-weight:800}
    .err{background:#fdecea;border:1px solid #b3261e;color:#b3261e;border-radius:13px;padding:13px 17px;font-weight:800}
    .top{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap}
    .logout{color:#b3261e;font-weight:900;text-decoration:none}
    .status-form{display:flex;gap:8px}.status-form select{margin:0}.status-form button{padding:9px 18px}
    .login-wrap{max-width:430px;margin:8vh auto}
    img.evidence{max-width:110px;border-radius:10px}
    .login-shell{max-width:920px;margin:6vh auto;display:grid;grid-template-columns:1fr 1fr;background:#fff;border:1px solid #e3eae3;border-radius:24px;overflow:hidden;box-shadow:0 24px 60px rgba(7,59,42,.16)}
    .login-side{background:linear-gradient(160deg,#0b462c,#27733a);color:#eaf5ec;padding:38px 34px}
    .login-side img{width:92px;height:92px;object-fit:contain;background:#fff;border-radius:20px;padding:8px}
    .login-side h1{color:#fff;margin:18px 0 8px}
    .login-side ul{padding-inline-start:20px;line-height:2}
    .login-form{padding:38px 34px}
    .muted-note{color:#5c6f63}
    .ai-card{background:linear-gradient(150deg,#0b462c,#14532d);color:#eaf5ec;border-radius:20px;padding:24px;margin:20px 0;box-shadow:0 16px 40px rgba(7,59,42,.22)}
    .ai-card h2{color:#fff;margin-top:0}
    .ai-summary{white-space:pre-wrap;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:16px;line-height:1.9;font-family:inherit}
    .ai-btn{background:#fff;color:#0b462c}
    .ai-btn:hover{background:#e6f2e8}
    .export-links a{display:inline-block;margin-inline-end:10px;background:#e6f2e8;color:#0b462c;font-weight:900;text-decoration:none;border-radius:999px;padding:9px 18px}
    @media(max-width:760px){.login-shell{grid-template-columns:1fr;margin:3vh auto}.login-side{padding:26px}.login-form{padding:26px}}
  </style>
</head>
<body>
<?php if (!$isAdmin): ?>
  <div class="login-shell">
    <div class="login-side">
      <img src="../../assets/logo-splash.png" alt="مضمون — سعودي" />
      <h1>لوحة تحكم مضمون</h1>
      <p>إدارة المنتجات والطلبات والتقارير والمخزون من مكان واحد، بملخص ذكي للجرد.</p>
      <ul><li>متابعة الطلبات وحالتها لحظة بلحظة</li><li>تنبيهات مخزون وإعادة طلب سريعة</li><li>ملخص جرد بالذكاء من بيانات حقيقية</li></ul>
    </div>
    <div class="login-form">
      <h2 style="margin-top:0">دخول الأدمن</h2>
      <p class="muted-note">سجّل دخول بحساب الأدمن للمتابعة.</p>
      <?php if ($error): ?><p class="err"><?= e($error) ?></p><?php endif; ?>
      <form method="POST">
        <input type="hidden" name="action" value="admin_login" />
        <label>البريد الإلكتروني <input type="email" name="email" required placeholder="admin@madmoon.local" autocomplete="username" /></label>
        <label>كلمة المرور <input type="password" name="password" required autocomplete="current-password" /></label>
        <button type="submit" style="width:100%">دخول لوحة التحكم</button>
      </form>
      <p class="muted-note" style="margin-top:16px"><a href="../../index.html">← الرجوع للمتجر</a></p>
    </div>
  </div>
<?php else: ?>
  <div class="top">
    <h1>🛡️ لوحة تحكم الأدمن — مضمون</h1>
    <div>أهلًا يا <?= e($_SESSION['user_name'] ?? 'أدمن') ?> &nbsp;•&nbsp; <a class="logout" href="?action=logout">تسجيل الخروج</a></div>
  </div>

  <?php if ($message): ?><p class="msg"><?= e($message) ?></p><?php endif; ?>
  <?php if ($error): ?><p class="err"><?= e($error) ?></p><?php endif; ?>

  <div class="stats">
    <div class="stat"><strong><?= $stats['products'] ?></strong>منتج</div>
    <div class="stat"><strong><?= $stats['reports'] ?></strong>تقرير</div>
    <div class="stat"><strong><?= $stats['open_reports'] ?></strong>تقرير قيد المراجعة</div>
    <div class="stat"><strong><?= $stats['users'] ?></strong>مستخدم</div>
    <div class="stat"><strong><?= $stats['orders'] ?></strong>طلب</div>
    <div class="stat"><strong><?= number_format($stats['sales'], 0) ?> ج.م</strong>إجمالي المبيعات</div>
    <div class="stat"><strong><?= $stats['discounted'] ?></strong>منتج بعرض (متوسط خصم <?= $stats['avg_discount'] ?>%)</div>
  </div>

  <div class="ai-card">
    <h2>✦ ملخص الجرد والمخزون بالذكاء</h2>
    <p>ملخص فوري من بيانات الداتابيز الحقيقية: قيمة المخزون، النافد والمنخفض، الأكثر مبيعًا، وتوصيات إعادة الطلب. لو مفتاح Gemini موجود بيصيغه بذكاء، وإلا ملخص محلي دقيق.</p>
    <form method="POST"><input type="hidden" name="action" value="ai_inventory" /><button class="ai-btn" type="submit">لخّص الجرد دلوقتي</button></form>
    <?php if ($aiSummary): ?><p><strong><?= e($aiMode) ?></strong></p><div class="ai-summary"><?= e($aiSummary) ?></div><?php endif; ?>
  </div>
  <p class="export-links"><a href="?action=export&kind=products">⬇ تصدير المنتجات CSV</a><a href="?action=export&kind=orders">⬇ تصدير الطلبات CSV</a></p>

  <h2>➕ إضافة منتج جديد</h2>
  <div class="card">
    <form method="POST">
      <input type="hidden" name="action" value="add_product" />
      <div class="row">
        <label>اسم المنتج <input type="text" name="product_name" required placeholder="مثال: جبنة رومي" /></label>
        <label>السعر (ج.م) <input type="number" name="product_price" required min="0.5" step="0.5" /></label>
        <label>السعر قبل الخصم <input type="number" name="product_old_price" min="0" step="0.5" placeholder="اختياري" /></label>
      </div>
      <div class="row">
        <label>التصنيف
          <select name="product_category">
            <option value="dairy">ألبان وبيض</option>
            <option value="bakery">مخبوزات</option>
            <option value="meat">لحوم ودواجن</option>
            <option value="produce">خضار وفاكهة</option>
            <option value="drinks">مشروبات</option>
            <option value="cleaning">منظفات وعناية</option>
          </select>
        </label>
        <label>الوحدة <input type="text" name="product_unit" placeholder="مثال: 500 جم" /></label>
        <label>رابط صورة المنتج <input type="url" name="product_image_url" placeholder="https://…" maxlength="500" /></label>
        <label>أيقونة احتياطية (إيموجي) <input type="text" name="product_emoji" placeholder="🛒" maxlength="8" /></label>
      </div>
      <div class="row">
        <label>وصف مختصر <input type="text" name="product_description" placeholder="وصف المنتج" maxlength="255" /></label>
        <label>المخزون <input type="number" name="product_stock" min="0" value="50" /></label>
      </div>
      <button type="submit">إضافة المنتج</button>
    </form>
  </div>

  <h2>🧾 الطلبات ومتابعتها</h2>
  <div class="card" style="overflow-x:auto">
    <?php if (!$orders): ?><p>مفيش طلبات لسه. أول طلب من الموقع هيظهر هنا.</p><?php else: ?>
    <table><thead><tr><th>كود الطلب</th><th>العميل</th><th>العنوان</th><th>الإجمالي</th><th>التاريخ</th><th>الحالة</th><th>تغيير الحالة</th></tr></thead><tbody>
    <?php foreach ($orders as $order): ?>
      <tr><td><strong><?= e($order['order_code']) ?></strong><?php if ($order['coupon_code']): ?><br /><small>كوبون <?= e($order['coupon_code']) ?> (-<?= e($order['discount']) ?>)</small><?php endif; ?></td>
      <td><?= e($order['customer_name']) ?><br /><small><?= e($order['customer_phone']) ?></small></td>
      <td><?= e($order['address']) ?></td><td><?= e($order['total']) ?> ج.م</td><td><?= e($order['created_at']) ?></td>
      <td><span class="pill"><?= e($orderStatusLabels[$order['status']] ?? $order['status']) ?></span></td>
      <td><form class="status-form" method="POST"><input type="hidden" name="action" value="order_status" /><input type="hidden" name="order_id" value="<?= (int) $order['id'] ?>" />
      <select name="status"><?php foreach ($orderStatusLabels as $value => $label): ?><option value="<?= e($value) ?>" <?= $order['status'] === $value ? 'selected' : '' ?>><?= e($label) ?></option><?php endforeach; ?></select>
      <button type="submit">حفظ</button></form></td></tr>
    <?php endforeach; ?></tbody></table><?php endif; ?>
  </div>

  <div class="row">
    <div class="card"><h2 style="margin-top:0">🏆 الأكثر مبيعًا</h2>
      <?php if (!$topProducts): ?><p>لسه مفيش مبيعات مسجلة.</p><?php else: ?><table><thead><tr><th>المنتج</th><th>اتباع</th><th>الإيراد</th></tr></thead><tbody>
      <?php foreach ($topProducts as $tp): ?><tr><td><?= e($tp['product_name']) ?></td><td><?= e($tp['sold']) ?></td><td><?= e($tp['revenue']) ?> ج.م</td></tr><?php endforeach; ?>
      </tbody></table><?php endif; ?></div>
    <div class="card"><h2 style="margin-top:0">⚠️ منخفض المخزون</h2>
      <?php if (!$lowStock): ?><p>المخزون كله فوق 20 قطعة، تمام.</p><?php else: ?><table><thead><tr><th>المنتج</th><th>المتبقي</th><th>إعادة طلب</th></tr></thead><tbody>
      <?php foreach ($lowStock as $ls): ?><tr><td><?= e($ls['name']) ?></td><td><span class="pill"><?= e($ls['stock']) ?></span></td><td><form class="status-form" method="POST"><input type="hidden" name="action" value="restock" /><input type="hidden" name="product_id" value="<?= (int) $ls['id'] ?>" /><input type="number" name="qty" value="50" min="1" style="width:76px" aria-label="الكمية" /><button type="submit">+ مخزون</button></form></td></tr><?php endforeach; ?>
      </tbody></table><?php endif; ?></div>
  </div>

  <h2>🎫 تقارير العملاء</h2>
  <div class="card" style="overflow-x:auto">
    <?php if (!$reports): ?>
      <p>مفيش تقارير لسه. أول ما عميل يعمل تقرير هيظهر هنا.</p>
    <?php else: ?>
    <table>
      <thead>
        <tr><th>التذكرة</th><th>العميل</th><th>المنتج والمشكلة</th><th>الدليل</th><th>التاريخ</th><th>الحالة</th><th>تغيير الحالة</th></tr>
      </thead>
      <tbody>
      <?php foreach ($reports as $report): ?>
        <tr>
          <td><strong><?= e($report['ticket_code']) ?></strong></td>
          <td><?= e($report['customer_name'] ?: '—') ?><br /><small><?= e($report['customer_phone'] ?: '') ?></small></td>
          <td><strong><?= e($report['product_name']) ?></strong><br /><?= e($report['description']) ?></td>
          <td>
            <?php if ($report['evidence_path']): ?>
              <a href="../<?= e($report['evidence_path']) ?>" target="_blank" rel="noopener">
                <img class="evidence" src="../<?= e($report['evidence_path']) ?>" alt="صورة الدليل" />
              </a>
            <?php else: ?>—<?php endif; ?>
          </td>
          <td><?= e($report['created_at']) ?></td>
          <td><span class="pill"><?= e($statusLabels[$report['status']] ?? $report['status']) ?></span></td>
          <td>
            <form class="status-form" method="POST">
              <input type="hidden" name="action" value="report_status" />
              <input type="hidden" name="report_id" value="<?= (int) $report['id'] ?>" />
              <select name="status">
                <?php foreach ($statusLabels as $value => $label): ?>
                  <option value="<?= e($value) ?>" <?= $report['status'] === $value ? 'selected' : '' ?>><?= e($label) ?></option>
                <?php endforeach; ?>
              </select>
              <button type="submit">حفظ</button>
            </form>
          </td>
        </tr>
      <?php endforeach; ?>
      </tbody>
    </table>
    <?php endif; ?>
  </div>
<?php endif; ?>
</body>
</html>
