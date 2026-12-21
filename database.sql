-- Madmoon / Seoudi Market — قاعدة البيانات
-- آمن لإعادة الاستيراد أكثر من مرة (IF NOT EXISTS + INSERT IGNORE)
CREATE DATABASE IF NOT EXISTS madmoon_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE madmoon_db;

-- المستخدمون
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

ALTER TABLE users ADD COLUMN IF NOT EXISTS role VARCHAR(20) NOT NULL DEFAULT 'customer';
ALTER TABLE users ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

-- المنتجات
CREATE TABLE IF NOT EXISTS product (
    id BIGINT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    old_price DECIMAL(10,2) NOT NULL DEFAULT 0,
    category VARCHAR(30) NOT NULL DEFAULT 'produce',
    unit VARCHAR(50) NOT NULL DEFAULT '',
    emoji VARCHAR(16) NOT NULL DEFAULT '🛒',
    rating DECIMAL(2,1) NOT NULL DEFAULT 4.7
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

ALTER TABLE product ADD COLUMN IF NOT EXISTS old_price DECIMAL(10,2) NOT NULL DEFAULT 0;
ALTER TABLE product ADD COLUMN IF NOT EXISTS category VARCHAR(30) NOT NULL DEFAULT 'produce';
ALTER TABLE product ADD COLUMN IF NOT EXISTS unit VARCHAR(50) NOT NULL DEFAULT '';
ALTER TABLE product ADD COLUMN IF NOT EXISTS emoji VARCHAR(16) NOT NULL DEFAULT '🛒';
ALTER TABLE product ADD COLUMN IF NOT EXISTS rating DECIMAL(2,1) NOT NULL DEFAULT 4.7;

-- تقارير العملاء (مركز التقارير)
CREATE TABLE IF NOT EXISTS reports (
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
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_reports_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- المفضلة
CREATE TABLE IF NOT EXISTS favourites (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_favourite (user_id, product_id),
    CONSTRAINT fk_fav_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_fav_product FOREIGN KEY (product_id) REFERENCES product(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- حسابات تجريبية (كلمة المرور بتترقّى لهاش آمن تلقائيًا عند أول دخول)
INSERT IGNORE INTO users (id, name, email, password, role) VALUES
(1, 'Test User', 'test@madmoon.local', '123456', 'customer'),
(2, 'Admin', 'admin@madmoon.local', 'admin123', 'admin');

-- كتالوج المنتجات
INSERT IGNORE INTO product (id, name, price, old_price, category, unit, emoji, rating) VALUES
(101, 'لبن بلدي كامل الدسم', 42, 50, 'dairy', '1 لتر', '🥛', 4.8),
(102, 'بيض أحمر', 75, 90, 'dairy', '30 بيضة', '🥚', 4.9),
(103, 'جبنة قريش', 68, 0, 'dairy', '500 جم', '🧀', 4.7),
(104, 'زبادي بلدي', 14, 17, 'dairy', '170 جم', '🍶', 4.6),
(105, 'عيش بلدي', 25, 30, 'bakery', '10 أرغفة', '🍞', 4.8),
(106, 'كرواسون بالزبدة', 38, 45, 'bakery', '4 قطع', '🥐', 4.5),
(107, 'بقسماط سمسم', 32, 0, 'bakery', '400 جم', '🥖', 4.4),
(108, 'لحم بقري بلدي', 420, 480, 'meat', '1 كجم', '🥩', 4.9),
(109, 'صدور دجاج طازجة', 185, 210, 'meat', '1 كجم', '🍗', 4.7),
(110, 'كفتة جاهزة للشوي', 260, 0, 'meat', '800 جم', '🍢', 4.6),
(111, 'طماطم بلدي', 28, 35, 'produce', '1 كجم', '🍅', 4.5),
(112, 'بطاطس تحمير', 24, 0, 'produce', '1 كجم', '🥔', 4.6),
(113, 'برتقال بصرة', 36, 44, 'produce', '1 كجم', '🍊', 4.8),
(114, 'موز بلدي', 48, 55, 'produce', '1 كجم', '🍌', 4.7),
(115, 'عصير برتقال طبيعي', 55, 65, 'drinks', '1 لتر', '🧃', 4.6),
(116, 'مياه معدنية', 60, 0, 'drinks', '12 × 600 مل', '💧', 4.8),
(117, 'قهوة عربي مطحونة', 145, 170, 'drinks', '250 جم', '☕', 4.9),
(118, 'مسحوق غسيل', 215, 260, 'cleaning', '3 كجم', '🧺', 4.7),
(119, 'صابون سائل للأطباق', 58, 70, 'cleaning', '1 لتر', '🧴', 4.5),
(120, 'مناديل ورقية', 85, 0, 'cleaning', '10 علب', '🧻', 4.6),
(121, 'مكرونة قلم', 34, 40, 'bakery', '500 جم', '🍝', 4.7),
(122, 'دقيق أبيض فاخر', 46, 0, 'bakery', '1 كجم', '🌾', 4.6),
(123, 'سمن بلدي', 310, 350, 'dairy', '900 جم', '🧈', 4.9),
(124, 'أرز مصري فاخر', 124, 149, 'produce', '5 كجم', '🍚', 4.8);

-- تحديث المنتجات القديمة من النسخة الأولى لو موجودة
UPDATE product SET category = 'meat', unit = '250 جم', emoji = '🥩' WHERE id = 1;
UPDATE product SET category = 'dairy', unit = '30 بيضة', emoji = '🥚' WHERE id = 2;
UPDATE product SET category = 'produce', unit = '5 كجم', emoji = '🍚' WHERE id = 3;
UPDATE product SET category = 'produce', unit = '500 جم', emoji = '🌵' WHERE id = 4;
UPDATE product SET category = 'drinks', unit = '1 لتر', emoji = '🫒' WHERE id = 5;
UPDATE product SET category = 'meat', unit = '250 جم', emoji = '🍢' WHERE id = 6;
