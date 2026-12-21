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

function find_by_keywords($text, $limit = 4)
{
    $found = [];
    foreach (catalogue() as $product) {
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
    foreach (catalogue() as $product) {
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

    return [
        'reply' => "أقدر أساعدك في مقادير وصفة زي المكرونة بالبشاميل، أو ترتيب طلبات على قد ميزانية، أو البحث عن منتج، أو الإبلاغ عن مشكلة. جرّب تكتب طلبك بصيغة تانية أو اختار من الاقتراحات 👇",
        'products' => [],
    ];
}

/* محاولة Gemini لو فيه مفتاح محلي */
function gemini_reply($message, $apiKey, $model)
{
    $catalogueText = '';
    foreach (catalogue() as $p) {
        $catalogueText .= "- {$p['name']} ({$p['price']} ج.م)\n";
    }
    $prompt = "أنت مساعد تسوق ذكي في متجر سعودي «مضمون» في مصر. رد بالعربية المصرية البسيطة وباختصار وود.\n"
            . "ساعد العميل في اختيار منتجات من القائمة دي فقط، واذكر أسماء المنتجات زي ما هي بالظبط لما تقترحها:\n"
            . $catalogueText
            . "\nلو العميل بيشتكي من مشكلة في منتج، وجهه لمركز التقارير في الصفحة لعمل تقرير برقم تذكرة.\n"
            . "رسالة العميل: " . $message;

    $url = 'https://generativelanguage.googleapis.com/v1beta/models/'
         . rawurlencode($model) . ':generateContent';
    $payload = json_encode([
        'contents' => [['parts' => [['text' => $prompt]]]],
        'generationConfig' => ['temperature' => 0.6, 'maxOutputTokens' => 500],
    ], JSON_UNESCAPED_UNICODE);

    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => $payload,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'x-goog-api-key: ' . $apiKey],
        CURLOPT_TIMEOUT => 25,
    ]);
    $response = curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($response === false || $status < 200 || $status >= 300) {
        return null;
    }
    $data = json_decode($response, true);
    $text = $data['candidates'][0]['content']['parts'][0]['text'] ?? null;
    if (!$text) {
        return null;
    }
    return [
        'reply' => trim($text),
        'products' => find_by_keywords(mb_strtolower($text . ' ' . $message), 6),
    ];
}

/* ---- تنفيذ الطلب ---- */
$input = json_decode(file_get_contents('php://input'), true);
$message = trim((string) ($input['message'] ?? ($_POST['message'] ?? '')));

if ($message === '') {
    json_response(['ok' => false, 'error' => 'اكتب رسالتك الأول'], 422);
}
if (mb_strlen($message) > 500) {
    $message = mb_substr($message, 0, 500);
}

$localConfigFile = __DIR__ . '/config/config.local.php';
if (file_exists($localConfigFile)) {
    $localConfig = include $localConfigFile;
    $apiKey = is_array($localConfig) ? trim((string) ($localConfig['gemini_api_key'] ?? '')) : '';
    $model = is_array($localConfig) && !empty($localConfig['gemini_model'])
        ? (string) $localConfig['gemini_model'] : 'gemini-2.0-flash';
    if ($apiKey !== '' && function_exists('curl_init')) {
        $gemini = gemini_reply($message, $apiKey, $model);
        if ($gemini) {
            json_response(['ok' => true, 'mode' => 'gemini'] + $gemini);
        }
    }
}

$local = local_reply($message);
json_response(['ok' => true, 'mode' => 'demo'] + $local);
