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
    image_url VARCHAR(500) NOT NULL DEFAULT '',
    rating DECIMAL(2,1) NOT NULL DEFAULT 4.7
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

ALTER TABLE product ADD COLUMN IF NOT EXISTS old_price DECIMAL(10,2) NOT NULL DEFAULT 0;
ALTER TABLE product ADD COLUMN IF NOT EXISTS category VARCHAR(30) NOT NULL DEFAULT 'produce';
ALTER TABLE product ADD COLUMN IF NOT EXISTS unit VARCHAR(50) NOT NULL DEFAULT '';
ALTER TABLE product ADD COLUMN IF NOT EXISTS emoji VARCHAR(16) NOT NULL DEFAULT '🛒';
ALTER TABLE product ADD COLUMN IF NOT EXISTS rating DECIMAL(2,1) NOT NULL DEFAULT 4.7;
ALTER TABLE product ADD COLUMN IF NOT EXISTS image_url VARCHAR(500) NOT NULL DEFAULT '';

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
INSERT IGNORE INTO product (id, name, price, old_price, category, unit, emoji, rating, image_url) VALUES
(101, 'لبن بلدي كامل الدسم', 42, 50, 'dairy', '1 لتر', '🥛', 4.8, 'https://static.vecteezy.com/system/resources/thumbnails/060/371/872/small/fresh-milk-in-a-glass-bottle-on-a-minimalistic-background-photo.jpeg'),
(102, 'بيض أحمر', 75, 90, 'dairy', '30 بيضة', '🥚', 4.9, 'https://eggcellentquality.co.za/wp-content/uploads/2025/05/medium-tray-eggs.jpg'),
(103, 'جبنة قريش', 68, 0, 'dairy', '500 جم', '🧀', 4.7, 'https://recipesarabia.com/wp-content/uploads/2026/09/%D8%B7%D8%B1%D9%8A%D9%82%D8%A9-%D8%B9%D9%85%D9%84-%D8%A7%D9%84%D8%AC%D8%A8%D9%86-%D8%A7%D9%84%D9%82%D8%B1%D9%8A%D8%B4-%D9%81%D9%8A-%D8%A7%D9%84%D8%A8%D9%8A%D8%AA-1024x683.avif'),
(104, 'زبادي بلدي', 14, 17, 'dairy', '170 جم', '🍶', 4.6, 'https://proxidelice.fr/wp-content/uploads/2026/06/yaourt-vache-etuve-nature-pot-en-plastique-50527-2-1024x1024.jpg'),
(105, 'عيش بلدي', 25, 30, 'bakery', '10 أرغفة', '🍞', 4.8, 'https://a.storyblok.com/f/53624/2848x4288/b8b7035f5a/egypt-cairo_bread_unsplash_2848x4288.jpg/m/560x373'),
(106, 'كرواسون بالزبدة', 38, 45, 'bakery', '4 قطع', '🥐', 4.5, 'https://static.vecteezy.com/system/resources/thumbnails/052/461/002/small/a-selection-of-freshly-baked-croissants-with-a-bowl-of-butter-on-a-wooden-surface-photo.jpg'),
(107, 'بقسماط سمسم', 32, 0, 'bakery', '400 جم', '🥖', 4.4, 'https://static.vecteezy.com/system/resources/thumbnails/052/038/240/small/italian-grissini-bread-sticks-with-sesame-on-linen-napkin-closeup-on-black-board-background-photo.jpg'),
(108, 'لحم بقري بلدي', 420, 480, 'meat', '1 كجم', '🥩', 4.9, 'https://static.vecteezy.com/system/resources/previews/047/940/795/non_2x/raw-beef-steak-free-photo.jpg'),
(109, 'صدور دجاج طازجة', 185, 210, 'meat', '1 كجم', '🍗', 4.7, 'https://succulentfresh.com/images/items/92071647848162.jpg'),
(110, 'كفتة جاهزة للشوي', 260, 0, 'meat', '800 جم', '🍢', 4.6, 'https://static.vecteezy.com/system/resources/thumbnails/053/511/320/small/raw-kofta-kofte-kebab-skewers-with-beef-and-lamb-meat-and-spices-ready-for-cooking-wooden-background-top-view-photo.jpg'),
(111, 'طماطم بلدي', 28, 35, 'produce', '1 كجم', '🍅', 4.5, 'https://ctfood.se/thumb/3702/960x0/tomatoes.png'),
(112, 'بطاطس تحمير', 24, 0, 'produce', '1 كجم', '🥔', 4.6, 'https://fridg-front.s3.amazonaws.com/media/products/pomme-de-terre-grenaille-celtiane-des-hauts-de-france-filet-de-1-5-kg.jpg'),
(113, 'برتقال بصرة', 36, 44, 'produce', '1 كجم', '🍊', 4.8, 'https://static.vecteezy.com/system/resources/thumbnails/032/007/810/small/pieces-of-fresh-oranges-photo.jpg'),
(114, 'موز بلدي', 48, 55, 'produce', '1 كجم', '🍌', 4.7, 'https://static.vecteezy.com/system/resources/thumbnails/015/942/809/small/bunch-of-bananas-banana-on-wooden-background-ripe-banana-fruit-on-floor-top-view-free-photo.JPG'),
(115, 'عصير برتقال طبيعي', 55, 65, 'drinks', '1 لتر', '🧃', 4.6, 'https://static.vecteezy.com/system/resources/thumbnails/074/107/183/small/vibrant-oranges-and-freshly-squeezed-orange-juice-in-a-bottle-with-straw-photo.jpeg'),
(116, 'مياه معدنية', 60, 0, 'drinks', '12 × 600 مل', '💧', 4.8, 'https://static.vecteezy.com/system/resources/thumbnails/007/766/644/small/set-of-transparent-plastic-water-bottle-isolated-on-white-background-with-blank-label-clear-water-and-natural-mineral-bottle-with-closed-cap-healthy-drink-collection-plastic-bottle-with-full-liquid-photo.jpg'),
(117, 'قهوة عربي مطحونة', 145, 170, 'drinks', '250 جم', '☕', 4.9, 'https://cdn.mlesk.fr/img/large/98288_8530854-commencez-moudre-grains-cafe-arabe.jpg'),
(118, 'مسحوق غسيل', 215, 260, 'cleaning', '3 كجم', '🧺', 4.7, 'https://cdn.shopify.com/s/files/1/0072/6472/files/10_LB_Bag_In_Box.jpg?v=1743793941'),
(119, 'صابون سائل للأطباق', 58, 70, 'cleaning', '1 لتر', '🧴', 4.5, 'https://cdn.shopify.com/s/files/1/0568/1899/1194/files/Untitled_design_46_480x480.png?v=1676109094'),
(120, 'مناديل ورقية', 85, 0, 'cleaning', '10 علب', '🧻', 4.6, 'https://m.media-amazon.com/images/I/71TFvDCNmeL.jpg'),
(121, 'مكرونة قلم', 34, 40, 'bakery', '500 جم', '🍝', 4.7, 'https://static.vecteezy.com/system/resources/previews/012/284/472/non_2x/italian-pasta-penne-free-photo.jpg'),
(122, 'دقيق أبيض فاخر', 46, 0, 'bakery', '1 كجم', '🌾', 4.6, 'https://static.vecteezy.com/system/resources/thumbnails/022/724/176/small/soft-focus-flour-in-bags-ears-of-wheat-barley-cooking-bread-and-cookies-arranged-on-a-wooden-tabletop-in-a-rustic-kitchen-top-view-photo.jpg'),
(123, 'سمن بلدي', 310, 350, 'dairy', '900 جم', '🧈', 4.9, 'https://static.vecteezy.com/system/resources/thumbnails/073/037/367/small/a-jar-of-ghee-with-a-spoon-on-a-wooden-block-with-kitchen-background-photo.jpg'),
(124, 'أرز مصري فاخر', 124, 149, 'produce', '5 كجم', '🍚', 4.8, 'https://static.vecteezy.com/system/resources/thumbnails/045/761/493/small/rice-in-bowl-photo.jpg');

-- تحديث المنتجات القديمة من النسخة الأولى لو موجودة
UPDATE product SET category = 'meat', unit = '250 جم', emoji = '🥩' WHERE id = 1;
UPDATE product SET category = 'dairy', unit = '30 بيضة', emoji = '🥚' WHERE id = 2;
UPDATE product SET category = 'produce', unit = '5 كجم', emoji = '🍚' WHERE id = 3;
UPDATE product SET category = 'produce', unit = '500 جم', emoji = '🌵' WHERE id = 4;
UPDATE product SET category = 'drinks', unit = '1 لتر', emoji = '🫒' WHERE id = 5;
UPDATE product SET category = 'meat', unit = '250 جم', emoji = '🍢' WHERE id = 6;

-- صور المنتجات الفوتوغرافية (تتحدث حتى لو المنتجات موجودة من قبل)
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/thumbnails/060/371/872/small/fresh-milk-in-a-glass-bottle-on-a-minimalistic-background-photo.jpeg' WHERE id = 101;
UPDATE product SET image_url = 'https://eggcellentquality.co.za/wp-content/uploads/2025/05/medium-tray-eggs.jpg' WHERE id = 102;
UPDATE product SET image_url = 'https://recipesarabia.com/wp-content/uploads/2026/09/%D8%B7%D8%B1%D9%8A%D9%82%D8%A9-%D8%B9%D9%85%D9%84-%D8%A7%D9%84%D8%AC%D8%A8%D9%86-%D8%A7%D9%84%D9%82%D8%B1%D9%8A%D8%B4-%D9%81%D9%8A-%D8%A7%D9%84%D8%A8%D9%8A%D8%AA-1024x683.avif' WHERE id = 103;
UPDATE product SET image_url = 'https://proxidelice.fr/wp-content/uploads/2026/06/yaourt-vache-etuve-nature-pot-en-plastique-50527-2-1024x1024.jpg' WHERE id = 104;
UPDATE product SET image_url = 'https://a.storyblok.com/f/53624/2848x4288/b8b7035f5a/egypt-cairo_bread_unsplash_2848x4288.jpg/m/560x373' WHERE id = 105;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/thumbnails/052/461/002/small/a-selection-of-freshly-baked-croissants-with-a-bowl-of-butter-on-a-wooden-surface-photo.jpg' WHERE id = 106;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/thumbnails/052/038/240/small/italian-grissini-bread-sticks-with-sesame-on-linen-napkin-closeup-on-black-board-background-photo.jpg' WHERE id = 107;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/previews/047/940/795/non_2x/raw-beef-steak-free-photo.jpg' WHERE id = 108;
UPDATE product SET image_url = 'https://succulentfresh.com/images/items/92071647848162.jpg' WHERE id = 109;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/thumbnails/053/511/320/small/raw-kofta-kofte-kebab-skewers-with-beef-and-lamb-meat-and-spices-ready-for-cooking-wooden-background-top-view-photo.jpg' WHERE id = 110;
UPDATE product SET image_url = 'https://ctfood.se/thumb/3702/960x0/tomatoes.png' WHERE id = 111;
UPDATE product SET image_url = 'https://fridg-front.s3.amazonaws.com/media/products/pomme-de-terre-grenaille-celtiane-des-hauts-de-france-filet-de-1-5-kg.jpg' WHERE id = 112;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/thumbnails/032/007/810/small/pieces-of-fresh-oranges-photo.jpg' WHERE id = 113;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/thumbnails/015/942/809/small/bunch-of-bananas-banana-on-wooden-background-ripe-banana-fruit-on-floor-top-view-free-photo.JPG' WHERE id = 114;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/thumbnails/074/107/183/small/vibrant-oranges-and-freshly-squeezed-orange-juice-in-a-bottle-with-straw-photo.jpeg' WHERE id = 115;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/thumbnails/007/766/644/small/set-of-transparent-plastic-water-bottle-isolated-on-white-background-with-blank-label-clear-water-and-natural-mineral-bottle-with-closed-cap-healthy-drink-collection-plastic-bottle-with-full-liquid-photo.jpg' WHERE id = 116;
UPDATE product SET image_url = 'https://cdn.mlesk.fr/img/large/98288_8530854-commencez-moudre-grains-cafe-arabe.jpg' WHERE id = 117;
UPDATE product SET image_url = 'https://cdn.shopify.com/s/files/1/0072/6472/files/10_LB_Bag_In_Box.jpg?v=1743793941' WHERE id = 118;
UPDATE product SET image_url = 'https://cdn.shopify.com/s/files/1/0568/1899/1194/files/Untitled_design_46_480x480.png?v=1676109094' WHERE id = 119;
UPDATE product SET image_url = 'https://m.media-amazon.com/images/I/71TFvDCNmeL.jpg' WHERE id = 120;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/previews/012/284/472/non_2x/italian-pasta-penne-free-photo.jpg' WHERE id = 121;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/thumbnails/022/724/176/small/soft-focus-flour-in-bags-ears-of-wheat-barley-cooking-bread-and-cookies-arranged-on-a-wooden-tabletop-in-a-rustic-kitchen-top-view-photo.jpg' WHERE id = 122;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/thumbnails/073/037/367/small/a-jar-of-ghee-with-a-spoon-on-a-wooden-block-with-kitchen-background-photo.jpg' WHERE id = 123;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/thumbnails/045/761/493/small/rice-in-bowl-photo.jpg' WHERE id = 124;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/previews/047/940/795/non_2x/raw-beef-steak-free-photo.jpg' WHERE id = 1;
UPDATE product SET image_url = 'https://eggcellentquality.co.za/wp-content/uploads/2025/05/medium-tray-eggs.jpg' WHERE id = 2;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/thumbnails/045/761/493/small/rice-in-bowl-photo.jpg' WHERE id = 3;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/thumbnails/080/165/578/small/a-display-of-fresh-fruits-and-vegetables-photo.jpg' WHERE id = 4;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/thumbnails/004/426/374/small/bottles-with-healthy-juice-on-color-background-photo.JPG' WHERE id = 5;
UPDATE product SET image_url = 'https://static.vecteezy.com/system/resources/thumbnails/053/511/320/small/raw-kofta-kofte-kebab-skewers-with-beef-and-lamb-meat-and-spices-ready-for-cooking-wooden-background-top-view-photo.jpg' WHERE id = 6;
