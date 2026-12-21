<?php
// مساعد التسوق الذكي: Gemini لو فيه مفتاح محلي، وإلا وضع تجريبي ذكي محلي
header('Content-Type: application/json; charset=utf-8');

function json_response($data, $status = 200)
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

/* كتالوج المنتجات المستخدم في الوضع التجريبي واقتراحات المساعد */
function catalogue()
{
    return [
        ['id' => 101, 'name' => 'لبن بلدي كامل الدسم', 'price' => 42,  'emoji' => '🥛', 'keywords' => ['لبن', 'حليب']],
        ['id' => 102, 'name' => 'بيض أحمر',             'price' => 75,  'emoji' => '🥚', 'keywords' => ['بيض']],
        ['id' => 103, 'name' => 'جبنة قريش',            'price' => 68,  'emoji' => '🧀', 'keywords' => ['جبنة', 'جبن', 'قريش']],
        ['id' => 104, 'name' => 'زبادي بلدي',           'price' => 14,  'emoji' => '🍶', 'keywords' => ['زبادي']],
        ['id' => 105, 'name' => 'عيش بلدي',             'price' => 25,  'emoji' => '🍞', 'keywords' => ['عيش', 'خبز']],
        ['id' => 106, 'name' => 'كرواسون بالزبدة',      'price' => 38,  'emoji' => '🥐', 'keywords' => ['كرواسون']],
        ['id' => 107, 'name' => 'بقسماط سمسم',          'price' => 32,  'emoji' => '🥖', 'keywords' => ['بقسماط']],
        ['id' => 108, 'name' => 'لحم بقري بلدي',        'price' => 420, 'emoji' => '🥩', 'keywords' => ['لحم', 'لحمة', 'بقري']],
        ['id' => 109, 'name' => 'صدور دجاج طازجة',      'price' => 185, 'emoji' => '🍗', 'keywords' => ['فراخ', 'دجاج', 'صدور']],
        ['id' => 110, 'name' => 'كفتة جاهزة للشوي',     'price' => 260, 'emoji' => '🍢', 'keywords' => ['كفتة']],
        ['id' => 111, 'name' => 'طماطم بلدي',           'price' => 28,  'emoji' => '🍅', 'keywords' => ['طماطم']],
        ['id' => 112, 'name' => 'بطاطس تحمير',          'price' => 24,  'emoji' => '🥔', 'keywords' => ['بطاطس']],
        ['id' => 113, 'name' => 'برتقال بصرة',          'price' => 36,  'emoji' => '🍊', 'keywords' => ['برتقال']],
        ['id' => 114, 'name' => 'موز بلدي',             'price' => 48,  'emoji' => '🍌', 'keywords' => ['موز']],
        ['id' => 115, 'name' => 'عصير برتقال طبيعي',    'price' => 55,  'emoji' => '🧃', 'keywords' => ['عصير']],
        ['id' => 116, 'name' => 'مياه معدنية',          'price' => 60,  'emoji' => '💧', 'keywords' => ['مياه', 'ماء', 'ميه']],
        ['id' => 117, 'name' => 'قهوة عربي مطحونة',     'price' => 145, 'emoji' => '☕', 'keywords' => ['قهوة', 'بن']],
        ['id' => 118, 'name' => 'مسحوق غسيل',           'price' => 215, 'emoji' => '🧺', 'keywords' => ['غسيل', 'مسحوق']],
        ['id' => 119, 'name' => 'صابون سائل للأطباق',   'price' => 58,  'emoji' => '🧴', 'keywords' => ['صابون']],
        ['id' => 120, 'name' => 'مناديل ورقية',         'price' => 85,  'emoji' => '🧻', 'keywords' => ['مناديل']],
        ['id' => 121, 'name' => 'مكرونة قلم',           'price' => 34,  'emoji' => '🍝', 'keywords' => ['مكرونة', 'بشاميل']],
        ['id' => 122, 'name' => 'دقيق أبيض فاخر',       'price' => 46,  'emoji' => '🌾', 'keywords' => ['دقيق']],
        ['id' => 123, 'name' => 'سمن بلدي',             'price' => 310, 'emoji' => '🧈', 'keywords' => ['سمن', 'زبدة']],
        ['id' => 124, 'name' => 'أرز مصري فاخر',        'price' => 124, 'emoji' => '🍚', 'keywords' => ['أرز', 'رز']],
        ['id' => 125, 'name' => 'جبنة رومي معتقة', 'price' => 95, 'emoji' => '🧀', 'keywords' => ['جبنة', 'رومي', 'معتقة']],
        ['id' => 126, 'name' => 'جبنة موزاريلا مبشورة', 'price' => 78, 'emoji' => '🧀', 'keywords' => ['جبنة', 'موزاريلا', 'مبشورة']],
        ['id' => 127, 'name' => 'لبن رايب', 'price' => 38, 'emoji' => '🥛', 'keywords' => ['لبن', 'رايب']],
        ['id' => 128, 'name' => 'كريمة طبخ', 'price' => 64, 'emoji' => '🍶', 'keywords' => ['كريمة', 'طبخ']],
        ['id' => 129, 'name' => 'زبدة بلدي', 'price' => 165, 'emoji' => '🧈', 'keywords' => ['زبدة', 'بلدي']],
        ['id' => 130, 'name' => 'بيض بلدي', 'price' => 52, 'emoji' => '🥚', 'keywords' => ['بيض', 'بلدي']],
        ['id' => 131, 'name' => 'عيش فينو', 'price' => 30, 'emoji' => '🥖', 'keywords' => ['عيش', 'فينو']],
        ['id' => 132, 'name' => 'توست أبيض', 'price' => 28, 'emoji' => '🍞', 'keywords' => ['توست', 'أبيض']],
        ['id' => 133, 'name' => 'باتيه بالجبنة', 'price' => 42, 'emoji' => '🥐', 'keywords' => ['باتيه', 'بالجبنة']],
        ['id' => 134, 'name' => 'كيك فانيليا', 'price' => 75, 'emoji' => '🍰', 'keywords' => ['كيك', 'فانيليا']],
        ['id' => 135, 'name' => 'بسكويت شاي', 'price' => 36, 'emoji' => '🍪', 'keywords' => ['بسكويت', 'شاي']],
        ['id' => 136, 'name' => 'سكر أبيض', 'price' => 38, 'emoji' => '🍚', 'keywords' => ['سكر', 'أبيض']],
        ['id' => 137, 'name' => 'لحم مفروم بلدي', 'price' => 230, 'emoji' => '🥩', 'keywords' => ['لحم', 'مفروم', 'بلدي']],
        ['id' => 138, 'name' => 'دجاجة كاملة طازجة', 'price' => 168, 'emoji' => '🍗', 'keywords' => ['دجاجة', 'كاملة', 'طازجة']],
        ['id' => 139, 'name' => 'أوراك دجاج', 'price' => 145, 'emoji' => '🍗', 'keywords' => ['أوراك', 'دجاج']],
        ['id' => 140, 'name' => 'سجق بلدي', 'price' => 175, 'emoji' => '🌭', 'keywords' => ['سجق', 'بلدي']],
        ['id' => 141, 'name' => 'كبدة بقري', 'price' => 190, 'emoji' => '🥩', 'keywords' => ['كبدة', 'بقري']],
        ['id' => 142, 'name' => 'برجر لحم بقري', 'price' => 210, 'emoji' => '🍔', 'keywords' => ['برجر', 'لحم', 'بقري']],
        ['id' => 143, 'name' => 'ريش ضاني', 'price' => 520, 'emoji' => '🍖', 'keywords' => ['ريش', 'ضاني']],
        ['id' => 144, 'name' => 'خيار بلدي', 'price' => 22, 'emoji' => '🥒', 'keywords' => ['خيار', 'بلدي']],
        ['id' => 145, 'name' => 'بصل أصفر', 'price' => 20, 'emoji' => '🧅', 'keywords' => ['بصل', 'أصفر']],
        ['id' => 146, 'name' => 'ثوم بلدي', 'price' => 55, 'emoji' => '🧄', 'keywords' => ['ثوم', 'بلدي']],
        ['id' => 147, 'name' => 'تفاح أحمر', 'price' => 85, 'emoji' => '🍎', 'keywords' => ['تفاح', 'أحمر']],
        ['id' => 148, 'name' => 'عنب بناتي', 'price' => 65, 'emoji' => '🍇', 'keywords' => ['عنب', 'بناتي']],
        ['id' => 149, 'name' => 'مانجو عويس', 'price' => 95, 'emoji' => '🥭', 'keywords' => ['مانجو', 'عويس']],
        ['id' => 150, 'name' => 'ليمون بلدي', 'price' => 30, 'emoji' => '🍋', 'keywords' => ['ليمون', 'بلدي']],
        ['id' => 151, 'name' => 'جزر بلدي', 'price' => 18, 'emoji' => '🥕', 'keywords' => ['جزر', 'بلدي']],
        ['id' => 152, 'name' => 'عصير مانجو طبيعي', 'price' => 58, 'emoji' => '🧃', 'keywords' => ['عصير', 'مانجو', 'طبيعي']],
        ['id' => 153, 'name' => 'شاي أسود فاخر', 'price' => 72, 'emoji' => '🍵', 'keywords' => ['شاي', 'أسود', 'فاخر']],
        ['id' => 154, 'name' => 'قهوة سريعة الذوبان', 'price' => 115, 'emoji' => '☕', 'keywords' => ['قهوة', 'سريعة', 'الذوبان']],
        ['id' => 155, 'name' => 'مشروب غازي كولا', 'price' => 32, 'emoji' => '🥤', 'keywords' => ['مشروب', 'غازي', 'كولا']],
        ['id' => 156, 'name' => 'لبن بالشوكولاتة', 'price' => 48, 'emoji' => '🍫', 'keywords' => ['لبن', 'بالشوكولاتة']],
        ['id' => 157, 'name' => 'كلور مركز', 'price' => 28, 'emoji' => '🧴', 'keywords' => ['كلور', 'مركز']],
        ['id' => 158, 'name' => 'مطهر أرضيات', 'price' => 45, 'emoji' => '🧹', 'keywords' => ['مطهر', 'أرضيات']],
        ['id' => 159, 'name' => 'شامبو للشعر', 'price' => 88, 'emoji' => '🧴', 'keywords' => ['شامبو', 'للشعر']],
        ['id' => 160, 'name' => 'معجون أسنان', 'price' => 42, 'emoji' => '🪥', 'keywords' => ['معجون', 'أسنان']],
    ];
}

/* كتالوج حقيقي من قاعدة البيانات لو متاحة (سعر ومخزون ووصف فعليين) */
function db_catalogue()
{
    static $cache = null;
    if ($cache !== null) return $cache;
    $cache = [];
    $configFile = __DIR__ . '/config/config.php';
    if (!file_exists($configFile)) return $cache;
    // config.php بيعرّف $conn و$db_error في النطاق الحالي
    include $configFile;
    if (empty($conn)) return $cache;
    $result = @mysqli_query($conn,
        "SELECT id, name, price, old_price, category, unit, emoji, description, stock
         FROM product WHERE id > 6 ORDER BY id ASC");
    if (!$result) return $cache;
    $fallbackKeywords = [];
    foreach (catalogue() as $item) $fallbackKeywords[$item['id']] = $item['keywords'];
    while ($row = mysqli_fetch_assoc($result)) {
        $id = (int) $row['id'];
        $cache[] = [
            'id' => $id,
            'name' => $row['name'],
            'price' => (float) $row['price'],
            'old_price' => (float) ($row['old_price'] ?? 0),
            'category' => $row['category'] ?? '',
            'unit' => $row['unit'] ?? '',
            'emoji' => $row['emoji'] ?? '🛒',
            'description' => $row['description'] ?? '',
            'stock' => isset($row['stock']) ? (int) $row['stock'] : null,
            'keywords' => $fallbackKeywords[$id] ?? [$row['name']],
        ];
    }
    return $cache;
}

function live_catalogue()
{
    $db = db_catalogue();
    return $db ?: catalogue();
}

function order_context($message)
{
    if (!preg_match('/ORD-[A-Z0-9]{4,}/i', $message, $m)) return null;
    $code = strtoupper($m[0]);
    $configFile = __DIR__ . '/config/config.php';
    if (!file_exists($configFile)) return ['code' => $code, 'found' => false];
    include $configFile;
    if (empty($conn)) return ['code' => $code, 'found' => false];
    $stmt = @mysqli_prepare($conn,
        "SELECT order_code, status, total FROM orders WHERE order_code = ? LIMIT 1");
    if (!$stmt) return ['code' => $code, 'found' => false];
    mysqli_stmt_bind_param($stmt, "s", $code);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $row = $result ? mysqli_fetch_assoc($result) : null;
    mysqli_stmt_close($stmt);
    if (!$row) return ['code' => $code, 'found' => false];
    $statusAr = ['received' => 'تم الاستلام', 'preparing' => 'قيد التجهيز',
                 'out_for_delivery' => 'خرج للتوصيل', 'delivered' => 'تم التوصيل',
                 'cancelled' => 'ملغي'];
    return ['code' => $code, 'found' => true,
            'status' => $statusAr[$row['status']] ?? $row['status'],
            'total' => (float) $row['total']];
}

function find_by_keywords($text, $limit = 4)
{
    $found = [];
    foreach (live_catalogue() as $product) {
        foreach ($product['keywords'] as $keyword) {
            if (mb_strpos($text, $keyword) !== false) {
                $found[] = ['id' => $product['id'], 'name' => $product['name'],
                            'price' => $product['price'], 'emoji' => $product['emoji']];
                break;
            }
        }
        if (count($found) >= $limit) break;
    }
    return $found;
}

function pick_by_ids($ids)
{
    $out = [];
    foreach (live_catalogue() as $product) {
        if (in_array($product['id'], $ids, true)) {
            $out[] = ['id' => $product['id'], 'name' => $product['name'],
                      'price' => $product['price'], 'emoji' => $product['emoji']];
        }
    }
    // الحفاظ على ترتيب الطلب
    usort($out, fn($a, $b) => array_search($a['id'], $ids, true) <=> array_search($b['id'], $ids, true));
    return $out;
}

function total_of($products)
{
    return array_sum(array_column($products, 'price'));
}

/* الرد المحلي الذكي (وضع تجريبي من غير مفتاح) */
function local_reply($message)
{
    $text = mb_strtolower($message);

    $order = order_context($message);
    if ($order) {
        if ($order['found']) {
            return ['reply' => "طلبك {$order['code']} حالته دلوقتي: {$order['status']}، وإجماليه {$order['total']} ج.م دفع عند الاستلام. تقدر تتابع مراحله من قسم «تتبع طلبك» في الصفحة.",
                    'products' => []];
        }
        return ['reply' => "مش لاقي طلب بالكود {$order['code']} في النظام. اتأكد من الكود زي ما وصلك بعد تأكيد الشراء، أو تابع من قسم «تتبع طلبك».",
                'products' => []];
    }

    $mentioned = find_by_keywords($text, 1);
    if ($mentioned && preg_match('/سعر|بكام|تمن|كام/u', $text)) {
        $p = $mentioned[0];
        $stockText = isset($p['stock']) && $p['stock'] !== null
            ? ($p['stock'] > 20 ? 'ومتوفر في المخزون' : "وباقي منه {$p['stock']} بس") : '';
        return ['reply' => "{$p['name']} سعره {$p['price']} ج.م {$stockText}.", 'products' => $mentioned];
    }
    if ($mentioned && preg_match('/مخزون|متوفر|موجود|خلص/u', $text)) {
        $p = $mentioned[0];
        $reply = isset($p['stock']) && $p['stock'] !== null
            ? ($p['stock'] > 0
                ? "أيوه، {$p['name']} متوفر دلوقتي" . ($p['stock'] <= 20 ? " بس باقي {$p['stock']} بس" : '') . " وسعره {$p['price']} ج.م."
                : "{$p['name']} خلص من المخزون حاليًا، وهنوفره قريب.")
            : "{$p['name']} موجود في كتالوجنا بسعره {$p['price']} ج.م، والمخزون اللحظي بيبان على كارت المنتج في الموقع.";
        return ['reply' => $reply, 'products' => $mentioned];
    }
    if (preg_match('/توصيل|شحن|بيوصل/u', $text)) {
        return ['reply' => 'التوصيل مجاني للطلبات اللي فوق 300 ج.م بعد الخصم، وغير كده رسوم التوصيل 25 ج.م، والدفع عند الاستلام. بنوصل يوميًا من 8 صباحًا لحد 12 منتصف الليل.',
                'products' => []];
    }
    if (preg_match('/كوبون|نقاط|ولاء/u', $text)) {
        return ['reply' => 'عندك كوبون MADMOON10 بيديك خصم 10% في السلة، ونقاط الولاء بتتحسب نقطة لكل 10 ج.م في طلبك وبتتسجل مع كل طلب.',
                'products' => []];
    }
    if (preg_match('/جديد|الجديد|وصل جديد|أحدث/u', $text)) {
        $items = pick_by_ids([149, 148, 147, 143, 126, 128]);
        return ['reply' => 'أحدث تشكيلتنا دلوقتي: مانجو عويس، عنب بناتي، تفاح أحمر، ريش ضاني، موزاريلا مبشورة، وكريمة طبخ — وكلها بشارة مضمون. تحب أرتب لك منها سلة؟',
                'products' => $items];
    }
    if (preg_match('/شكرا|تسلم/u', $text)) {
        return ['reply' => 'العفو، ده واجبنا في مضمون. لو محتاج أي حاجة تانية في طلباتك أنا موجود.', 'products' => []];
    }

    if (mb_strpos($text, 'بشاميل') !== false || mb_strpos($text, 'مكرونة') !== false) {
        $items = pick_by_ids([121, 101, 122, 123, 103, 109]);
        return [
            'reply' => "تمام يا بطل 🍝 دي مقادير المكرونة بالبشاميل من منتجات مضمون:\n"
                     . "مكرونة قلم، لبن بلدي، دقيق للبشاميل، سمن بلدي، جبنة قريش للوش، وصدور دجاج لو عايزها بالفراخ.\n"
                     . "الإجمالي حوالي " . total_of($items) . " ج.م، وتقدر تضيفها كلها للسلة بضغطة واحدة 👇",
            'products' => $items,
        ];
    }

    if (mb_strpos($text, 'مشكلة') !== false || mb_strpos($text, 'تقرير') !== false
        || mb_strpos($text, 'بايظ') !== false || mb_strpos($text, 'بلغ') !== false
        || mb_strpos($text, 'أبلغ') !== false || mb_strpos($text, 'صلاحية') !== false) {
        return [
            'reply' => "حقك مضمون معانا 🛡️ روح لمركز التقارير في الصفحة، اكتب اسم المنتج ووصف المشكلة وارفع صورة كدليل، "
                     . "وهتاخد رقم تذكرة فورًا تقدر تتابع بيه حالة المراجعة لحد الاستبدال أو رد القيمة.",
            'products' => [],
        ];
    }

    if (preg_match('/(\d{2,5})/u', $text, $m)
        && (mb_strpos($text, 'جنيه') !== false || mb_strpos($text, 'ميزانية') !== false
            || mb_strpos($text, 'معايا') !== false || mb_strpos($text, 'طلبات') !== false)) {
        $budget = (int) $m[1];
        $essentials = pick_by_ids([105, 102, 101, 103, 111, 112, 124, 109, 113, 116]);
        $items = [];
        $total = 0;
        foreach ($essentials as $item) {
            if ($total + $item['price'] <= $budget) {
                $items[] = $item;
                $total += $item['price'];
            }
        }
        if (!$items) {
            return ['reply' => "الميزانية دي صغيرة شوية على طلبات أسبوع، جرّب تزودها حبة وأنا أرتب لك الأساسيات 💰", 'products' => []];
        }
        return [
            'reply' => "رتبت لك طلبات الأسبوع الأساسية بحوالي {$total} ج.م من ميزانية {$budget} ج.م، وكلها بشارة مضمون 👇",
            'products' => $items,
        ];
    }

    if (mb_strpos($text, 'عرض') !== false || mb_strpos($text, 'خصم') !== false || mb_strpos($text, 'تخفيض') !== false) {
        $items = pick_by_ids([102, 108, 118, 124]);
        return [
            'reply' => "أقوى عروض اليوم عندنا 🔥 بيض أحمر، لحم بقري بلدي، مسحوق غسيل، وأرز مصري فاخر، وكلها بسعر مضمون لحد نهاية اليوم 👇",
            'products' => $items,
        ];
    }

    $found = find_by_keywords($text);
    if ($found) {
        return [
            'reply' => "لقيت لك المنتجات دي بشارة ثقة مضمون 🛡️ تقدر تضيف أي واحد للسلة على طول 👇",
            'products' => $found,
        ];
    }

    if (mb_strpos($text, 'سلام') !== false || mb_strpos($text, 'اهلا') !== false || mb_strpos($text, 'أهلا') !== false) {
        return [
            'reply' => "أهلًا بيك في مضمون 👋 قولّي عايز تطبخ إيه، أو ميزانيتك كام، أو بتدور على منتج معين، وأنا أجهز لك الطلب.",
            'products' => [],
        ];
    }

    if (preg_match('/تخزين|اخزن|صلاحية|فريزر|تلاجة|ثلاجة/u', $text)) {
        return ['reply' => 'الخضار الورقي في التلاجة ملفوف في فوطة نضيفة، اللحوم والدواجن في الفريزر لو مش هتتطبخ النهارده، والألبان والبيض في أبرد رف بعيد عن باب التلاجة. وكل منتج عندنا مفحوص الصلاحية قبل العرض.', 'products' => []];
    }
    if (preg_match('/صحي|دايت|رجيم|سعرات|بروتين|تغذية/u', $text)) {
        return ['reply' => 'لأكل أخف وأصح ركّز على الخضار والفاكهة الطازجة والبروتين الخفيف والألبان قليلة الدسم، وقلل المقليات والسكريات. اسألني عن منتج معين وأقولك سعره ومخزونه.', 'products' => []];
    }
    if (preg_match('/حساب|اسجل|تسجيل|اشترك/u', $text)) {
        return ['reply' => 'تقدر تعمل حسابك بإيميلك في ثواني من زر تسجيل الدخول فوق، ورقم الموبايل اختياري. الحساب بيخليك تتابع طلباتك ومفضلتك ونقاط الولاء.', 'products' => []];
    }
    if (preg_match('/اطبخ|وصفة|أكلة|عشا|غدا/u', $text)) {
        return ['reply' => 'قولّي اسم الأكلة اللي في دماغك، زي كشري أو مكرونة بشاميل أو محشي، وأجهز لك مقاديرها من منتجات مضمون.', 'products' => []];
    }
    if (preg_match('/صباح|مساء|ازيك|عامل ايه/u', $text)) {
        return ['reply' => 'أهلًا بيك في مضمون. قولّي طلبات بيتك النهارده وأنا أرتبها لك، أو اسألني عن سعر أو وصفة أو حالة طلب.', 'products' => []];
    }

    return [
        'reply' => "الطلب ده مش واضح عندي في كتالوج مضمون الحالي، ومش هخترع معلومة مش عندي. أقدر أساعدك في مقادير وصفة، ترتيب طلبات على قد ميزانية، سعر ومخزون منتج، حالة طلب بكوده، عروض وكوبونات، أو الإبلاغ عن مشكلة. جرّب صيغة تانية أو اختار من الاقتراحات 👇",
        'products' => [],
    ];
}

/* Gemini الحقيقي من الباك إند فقط، بسياق محادثة ونماذج بديلة وخطأ واضح */
function gemini_attempt($message, $history, $cartContext, $apiKey, $model)
{
    $catalogueText = '';
    foreach (live_catalogue() as $p) {
        $stock = isset($p['stock']) && $p['stock'] !== null ? "، المخزون {$p['stock']}" : '';
        $unit = !empty($p['unit']) ? " ({$p['unit']})" : '';
        $cat = !empty($p['category']) ? " [{$p['category']}]" : '';
        $catalogueText .= "- {$p['name']}{$unit}{$cat}: {$p['price']} ج.م{$stock}\n";
    }
    $order = order_context($message);
    $orderText = '';
    if ($order) {
        $orderText = $order['found']
            ? "\nبيانات طلب العميل من النظام: الكود {$order['code']}، الحالة {$order['status']}، الإجمالي {$order['total']} ج.م. جاوب بناءً عليها بس.\n"
            : "\nالعميل ذكر كود طلب {$order['code']} وهو غير موجود في النظام، قوله يتأكد من الكود.\n";
    }
    $cartText = '';
    if ($cartContext) {
        $cartText = "\nسلة العميل الحالية:\n";
        foreach ($cartContext as $line) {
            $cartText .= "- {$line['name']} × {$line['qty']} ({$line['price']} ج.م للوحدة)\n";
        }
    }
    $system = "أنت مساعد تسوق ذكي في متجر «مضمون» من سعودي ماركت في مصر. رد بنفس لغة العميل (عربي أو إنجليزي)، بالعامية المصرية الطبيعية لو بيكلم عربي، وبأسلوب ودود واضح. تقدر تجاوب عن أي سؤال عام مناسب، وتربطه بالتسوق لما ينفع.\n"
            . "بيانات المنتجات الحقيقية الحالية (الاسم والوزن والتصنيف والسعر والمخزون):\n"
            . $catalogueText
            . "قواعد صارمة: لا تخترع منتجات أو أسعار أو مخزون أو حالات طلبات غير اللي في البيانات. لو سأل عن منتج مش موجود قوله إنه غير متوفر حاليًا وهيتوفر قريب واقترح بديلًا قريبًا من القائمة. اذكر أسماء المنتجات زي ما هي بالظبط لما تقترحها. ما تدّعيش إنك نفذت شراء أو عدّلت طلب أو سلة؛ العميل بيضيف ويدفع بنفسه من الموقع.\n"
            . "معلومات المتجر: التوصيل مجاني فوق 300 ج.م بعد الخصم وإلا 25 ج.م، الدفع عند الاستلام، كوبون MADMOON10 خصم 10%، نقاط ولاء نقطة لكل 10 ج.م، والدعم والتقارير من داخل الموقع برقم تذكرة.\n"
            . $cartText . $orderText
            . "لو العميل بيشتكي من مشكلة في منتج، وجهه لمركز التقارير في الصفحة لعمل تقرير برقم تذكرة. نظم الرد بقوائم أو جدول لما يناسب، وخليه مختصرًا من غير إطالة.";

    $contents = [];
    foreach ($history as $turn) {
        $contents[] = ['role' => $turn['role'], 'parts' => [['text' => $turn['text']]]];
    }
    $contents[] = ['role' => 'user', 'parts' => [['text' => $message]]];

    $url = 'https://generativelanguage.googleapis.com/v1beta/models/'
         . rawurlencode($model) . ':generateContent';
    $payload = json_encode([
        'systemInstruction' => ['parts' => [['text' => $system]]],
        'contents' => $contents,
        'generationConfig' => ['temperature' => 0.6, 'maxOutputTokens' => 900],
    ], JSON_UNESCAPED_UNICODE);

    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => $payload,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'x-goog-api-key: ' . $apiKey],
        CURLOPT_TIMEOUT => 30,
    ]);
    $response = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlError = curl_error($ch);
    curl_close($ch);

    if ($response === false || $status < 200 || $status >= 300) {
        $apiMessage = '';
        $decoded = json_decode((string) $response, true);
        if (!empty($decoded['error']['message'])) $apiMessage = (string) $decoded['error']['message'];
        return ['ok' => false, 'status' => $status, 'error' => $apiMessage ?: $curlError];
    }
    $data = json_decode($response, true);
    $text = '';
    foreach (($data['candidates'][0]['content']['parts'] ?? []) as $part) {
        if (!empty($part['text'])) $text .= $part['text'];
    }
    $text = trim($text);
    if ($text === '') {
        $reason = $data['candidates'][0]['finishReason'] ?? 'empty';
        return ['ok' => false, 'status' => $status, 'error' => 'empty response: ' . $reason];
    }
    return [
        'ok' => true,
        'reply' => $text,
        'products' => find_by_keywords(mb_strtolower($text), 6),
        'model' => $model,
    ];
}

function gemini_reply($message, $history, $cartContext, $apiKey, $configuredModel)
{
    /* أحدث Flash مستقر أولًا، وبعده البديل الأخف، ثم المضبوط محليًا لو مختلف.
       كده أي نموذج قديم غير متاح في config.local.php مش هيوقف المساعد. */
    $models = array_values(array_unique(array_filter([
        'gemini-3.8-flash', 'gemini-3.5-flash-lite', $configuredModel,
    ])));
    $last = ['ok' => false, 'status' => 0, 'error' => ''];
    foreach ($models as $model) {
        $result = gemini_attempt($message, $history, $cartContext, $apiKey, $model);
        if (!empty($result['ok'])) return $result;
        $last = $result;
        /* مفتاح غلط/صلاحية: مفيش فايدة من تجربة باقي النماذج */
        if (in_array($result['status'], [400, 401, 403], true)
            && stripos($result['error'], 'API key') !== false) {
            break;
        }
    }
    return $last;
}

/* ---- تنفيذ الطلب ---- */
$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) $input = $_POST;
$message = trim((string) ($input['m'] ?? $input['message'] ?? ($_GET['q'] ?? '')));
if (str_starts_with($message, 'b64_')) {
    $decoded = base64_decode(strtr(substr($message, 4), '-_', '+/'), true);
    if ($decoded !== false) $message = trim($decoded);
}

if (isset($_GET['ping'])) {
    $cfgFile = __DIR__ . '/config/config.local.php';
    $cfg = file_exists($cfgFile) ? include $cfgFile : [];
    json_response(['ok' => true, 'ping' => true,
        'has_key' => is_array($cfg) && !empty($cfg['gemini_api_key']),
        'model' => is_array($cfg) ? ($cfg['gemini_model'] ?? null) : null,
        'curl' => function_exists('curl_init'),
        'db_products' => count(db_catalogue())]);
}

if ($message === '') {
    json_response(['ok' => false, 'error' => 'اكتب رسالتك الأول'], 422);
}
if (mb_strlen($message) > 2000) {
    $message = mb_substr($message, 0, 2000);
}

/* سياق المحادثة: آخر 12 رسالة، بأدوار صحيحة ونصوص محدودة */
$history = [];
foreach ((array) ($input['h'] ?? $input['history'] ?? []) as $turn) {
    $role = ($turn['role'] ?? '') === 'model' ? 'model' : 'user';
    $text = trim((string) ($turn['text'] ?? ''));
    if ($text === '') continue;
    $history[] = ['role' => $role, 'text' => mb_substr($text, 0, 2000)];
}
$history = array_slice($history, -12);
/* Gemini بيطلب أول دور يكون user وتبادل أدوار منتظم */
while ($history && $history[0]['role'] !== 'user') array_shift($history);
$cleanHistory = [];
foreach ($history as $turn) {
    if ($cleanHistory && end($cleanHistory)['role'] === $turn['role']) {
        $cleanHistory[count($cleanHistory) - 1]['text'] .= "\n" . $turn['text'];
    } else {
        $cleanHistory[] = $turn;
    }
}
if ($cleanHistory && end($cleanHistory)['role'] === 'user') {
    /* آخر رسالة في السياق هي رسالة العميل الحالية أصلًا من الواجهة القديمة */
    if (end($cleanHistory)['text'] === $message) array_pop($cleanHistory);
}

/* سلة العميل من معرفات فقط، والأسعار والأسماء من الكتالوج الحقيقي */
$cartContext = [];
$byId = [];
foreach (live_catalogue() as $p) $byId[(int) $p['id']] = $p;
foreach ((array) ($input['c'] ?? $input['cart'] ?? []) as $line) {
    $id = (int) ($line['id'] ?? 0);
    if (!isset($byId[$id])) continue;
    $cartContext[] = ['name' => $byId[$id]['name'], 'price' => $byId[$id]['price'],
                      'qty' => max(1, min(50, (int) ($line['qty'] ?? 1)))];
}

$localConfigFile = __DIR__ . '/config/config.local.php';
$apiKey = '';
$model = 'gemini-3.8-flash';
if (file_exists($localConfigFile)) {
    $localConfig = include $localConfigFile;
    if (is_array($localConfig)) {
        $apiKey = trim((string) ($localConfig['gemini_api_key'] ?? ''));
        if (!empty($localConfig['gemini_model'])) $model = (string) $localConfig['gemini_model'];
    }
}

if ($apiKey !== '') {
    if (!function_exists('curl_init')) {
        json_response(['ok' => false, 'mode' => 'gemini_error',
            'error' => 'المساعد الذكي مش قادر يتصل دلوقتي لأن إضافة cURL مش مفعّلة في PHP على السيرفر. فعّلها من XAMPP وجرّب تاني.'], 502);
    }
    $gemini = gemini_reply($message, $cleanHistory, $cartContext, $apiKey, $model);
    if (!empty($gemini['ok'])) {
        json_response(['ok' => true, 'mode' => 'gemini', 'model' => $gemini['model'],
                       'reply' => $gemini['reply'], 'products' => $gemini['products']]);
    }
    /* فيه مفتاح لكن API فشل: خطأ واضح وإعادة محاولة، مش رد احتياطي يدعي الذكاء */
    $status = (int) ($gemini['status'] ?? 0);
    $detail = (string) ($gemini['error'] ?? '');
    if ($status === 429) {
        $error = 'حصة المساعد الذكي خلصت مؤقتًا. استنى شوية وجرّب تاني.';
    } elseif (in_array($status, [400, 401, 403], true)) {
        $error = 'مفتاح Gemini مش مقبول أو صلاحيته مش كاملة. راجع المفتاح في ملف الإعدادات المحلي على السيرفر وجرّب تاني.';
    } elseif ($status === 404) {
        $error = 'نماذج Gemini الحالية مش متاحة لحسابك دلوقتي. جرّب تاني بعد شوية.';
    } else {
        $error = 'حصلت مشكلة في الاتصال بالمساعد الذكي. جرّب تاني بعد شوية.';
    }
    json_response(['ok' => false, 'mode' => 'gemini_error', 'error' => $error,
                   'api_status' => $status], $status === 429 ? 429 : 502);
}

/* من غير مفتاح: وضع محلي لبيانات المتجر الأساسية فقط، مع تصريح في الواجهة */
$local = local_reply($message);
json_response(['ok' => true, 'mode' => 'demo'] + $local);
