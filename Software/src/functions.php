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
        "SELECT * FROM product WHERE name = ? OR id = ? LIMIT 1");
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
        "SELECT * FROM product ORDER BY id ASC");
    $products = [];
    if ($result) {
        while ($row = mysqli_fetch_assoc($result)) {
            $row['id'] = (int) $row['id'];
            $row['price'] = (float) $row['price'];
            $row['old_price'] = (float) ($row['old_price'] ?? 0);
            $row['rating'] = (float) ($row['rating'] ?? 4.7);
            $row['image_url'] = $row['image_url'] ?? '';
            $row['description'] = $row['description'] ?? '';
            $row['stock'] = (int) ($row['stock'] ?? 50);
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
        "SELECT * FROM product WHERE name LIKE ? ORDER BY id ASC");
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
            $row['image_url'] = $row['image_url'] ?? '';
            $row['description'] = $row['description'] ?? '';
            $row['stock'] = (int) ($row['stock'] ?? 50);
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

/** إنشاء جداول الطلبات لو مش موجودة */
function ensure_orders_tables()
{
    global $conn;
    if (!$conn) return false;
    $ok = mysqli_query($conn,
        "CREATE TABLE IF NOT EXISTS orders (
            id INT AUTO_INCREMENT PRIMARY KEY,
            order_code VARCHAR(20) NOT NULL UNIQUE,
            request_id VARCHAR(64) NULL UNIQUE,
            user_id INT NULL,
            customer_name VARCHAR(100) NOT NULL,
            customer_phone VARCHAR(20) NOT NULL,
            address VARCHAR(255) NOT NULL,
            payment_method VARCHAR(30) NOT NULL DEFAULT 'cash',
            subtotal DECIMAL(10,2) NOT NULL DEFAULT 0,
            discount DECIMAL(10,2) NOT NULL DEFAULT 0,
            delivery_fee DECIMAL(10,2) NOT NULL DEFAULT 0,
            total DECIMAL(10,2) NOT NULL DEFAULT 0,
            coupon_code VARCHAR(30) NULL,
            points_earned INT NOT NULL DEFAULT 0,
            status VARCHAR(30) NOT NULL DEFAULT 'received',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    $ok = $ok && mysqli_query($conn,
        "CREATE TABLE IF NOT EXISTS order_items (
            id INT AUTO_INCREMENT PRIMARY KEY,
            order_id INT NOT NULL,
            product_id BIGINT NOT NULL,
            product_name VARCHAR(150) NOT NULL,
            unit_price DECIMAL(10,2) NOT NULL,
            qty INT NOT NULL DEFAULT 1,
            CONSTRAINT fk_items_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    return $ok;
}
