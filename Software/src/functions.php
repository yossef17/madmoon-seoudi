<?php

require_once __DIR__ . '/../config/config.php';

/** هل المنتج موجود بالاسم؟ */
function product_exists($product_name)
{
    global $conn;
    if (!$conn) return false;
    $stmt = mysqli_prepare($conn, "SELECT id FROM product WHERE name = ? LIMIT 1");
    mysqli_stmt_bind_param($stmt, "s", $product_name);
    mysqli_stmt_execute($stmt);
    mysqli_stmt_store_result($stmt);
    $exists = mysqli_stmt_num_rows($stmt) > 0;
    mysqli_stmt_close($stmt);
    return $exists;
}

/** تفاصيل منتج واحد بالاسم أو الرقم */
function get_product_details($product)
{
    global $conn;
    if (!$conn) return null;
    $stmt = mysqli_prepare($conn,
        "SELECT id, name, price, old_price, category, unit, emoji, rating
         FROM product WHERE name = ? OR id = ? LIMIT 1");
    $id = (int) $product;
    mysqli_stmt_bind_param($stmt, "si", $product, $id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $row = $result ? mysqli_fetch_assoc($result) : null;
    mysqli_stmt_close($stmt);
    return $row;
}

/** كل المنتجات */
function get_all_products()
{
    global $conn;
    if (!$conn) return [];
    $result = mysqli_query($conn,
        "SELECT id, name, price, old_price, category, unit, emoji, rating
         FROM product ORDER BY id ASC");
    $products = [];
    if ($result) {
        while ($row = mysqli_fetch_assoc($result)) {
            $row['id'] = (int) $row['id'];
            $row['price'] = (float) $row['price'];
            $row['old_price'] = (float) ($row['old_price'] ?? 0);
            $row['rating'] = (float) ($row['rating'] ?? 4.7);
            $products[] = $row;
        }
    }
    return $products;
}

/** بحث في المنتجات بالاسم */
function search_products($term)
{
    global $conn;
    if (!$conn) return [];
    $like = '%' . $term . '%';
    $stmt = mysqli_prepare($conn,
        "SELECT id, name, price, old_price, category, unit, emoji, rating
         FROM product WHERE name LIKE ? ORDER BY id ASC");
    mysqli_stmt_bind_param($stmt, "s", $like);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $products = [];
    if ($result) {
        while ($row = mysqli_fetch_assoc($result)) {
            $row['id'] = (int) $row['id'];
            $row['price'] = (float) $row['price'];
            $row['old_price'] = (float) ($row['old_price'] ?? 0);
            $row['rating'] = (float) ($row['rating'] ?? 4.7);
            $products[] = $row;
        }
    }
    mysqli_stmt_close($stmt);
    return $products;
}

/** بروفايل مستخدم (الاسم والإيميل فقط) */
function get_profile_details($user_id)
{
    global $conn;
    if (!$conn) return null;
    $stmt = mysqli_prepare($conn, "SELECT id, name, email, role FROM users WHERE id = ? LIMIT 1");
    $id = (int) $user_id;
    mysqli_stmt_bind_param($stmt, "i", $id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $row = $result ? mysqli_fetch_assoc($result) : null;
    mysqli_stmt_close($stmt);
    return $row;
}

/** إنشاء جدول التقارير لو مش موجود */
function ensure_reports_table()
{
    global $conn;
    if (!$conn) return false;
    return mysqli_query($conn,
        "CREATE TABLE IF NOT EXISTS reports (
            id INT AUTO_INCREMENT PRIMARY KEY,
            ticket_code VARCHAR(20) NOT NULL UNIQUE,
            user_id INT NULL,
            customer_name VARCHAR(100) NULL,
            customer_phone VARCHAR(20) NULL,
            product_name VARCHAR(150) NOT NULL,
            description TEXT NOT NULL,
            evidence_path VARCHAR(255) NULL,
            status VARCHAR(30) NOT NULL DEFAULT 'Under Review',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
}
