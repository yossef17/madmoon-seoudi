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

-- ===== v4: هاتف المستخدم ووصف ومخزون المنتجات والطلبات =====
ALTER TABLE users ADD COLUMN IF NOT EXISTS phone VARCHAR(20) NULL;
ALTER TABLE product ADD COLUMN IF NOT EXISTS description VARCHAR(255) NOT NULL DEFAULT '';
ALTER TABLE product ADD COLUMN IF NOT EXISTS stock INT NOT NULL DEFAULT 50;
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_code VARCHAR(20) NOT NULL UNIQUE,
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
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id BIGINT NOT NULL,
    product_name VARCHAR(150) NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    qty INT NOT NULL DEFAULT 1,
    CONSTRAINT fk_items_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT IGNORE INTO product (id, name, price, old_price, category, unit, emoji, rating, image_url, description, stock) VALUES
(125, 'جبنة رومي معتقة', 95, 110, 'dairy', '250 جم', '🧀', 4.8, 'https://cdn.shopify.com/s/files/1/0041/9450/0726/products/Slate-Products9_513x613_crop_center@2x.jpg?v=1539845799', 'جبنة رومي معتقة بطعم غني، مناسبة للسندويتشات والمكرونة.', 40),
(126, 'جبنة موزاريلا مبشورة', 78, 92, 'dairy', '200 جم', '🧀', 4.7, 'https://cheese-store.com/media/posts/397/mozzarella.jpg', 'موزاريلا مبشورة جاهزة للبيتزا والمكرونة بالبشاميل.', 55),
(127, 'لبن رايب', 38, 0, 'dairy', '1 لتر', '🥛', 4.6, 'https://cooksfarmdairy.com/DesktopModules/Revindex.Dnn.RevindexStorefront/Portals/12/Gallery/9f1b4920-8731-4a8d-bd86-7398d5996eff.jpg', 'لبن رايب خفيف ومنعش، مناسب للفطار والعشا.', 70),
(128, 'كريمة طبخ', 64, 75, 'dairy', '500 مل', '🍶', 4.7, 'https://www.elle-et-vire.com/uploads/cache/400x400/uploads/recip/product/142/62f374b48707a_00000030002432-a1l1-se04368c.png', 'كريمة طبخ غنية للصوصات والشوربات والمكرونات.', 45),
(129, 'زبدة بلدي', 165, 190, 'dairy', '400 جم', '🧈', 4.9, 'https://themepanthers.com/wp/nest/d3/wp-content/uploads/2022/11/pro-butter-2.jpg', 'زبدة بلدي طبيعية بطعم أصيل للحلويات والطبخ.', 30),
(130, 'بيض بلدي', 52, 60, 'dairy', '15 بيضة', '🥚', 4.8, 'https://static.vecteezy.com/system/resources/thumbnails/022/091/521/small/eggs-in-cardboard-egg-traysuse-free-photo.jpg', 'بيض بلدي طازج مختار بعناية من مزارع موثوقة.', 80),
(131, 'عيش فينو', 30, 36, 'bakery', '10 قطع', '🥖', 4.6, 'https://static.vecteezy.com/system/resources/thumbnails/060/377/540/small/freshly-baked-artisanal-bread-rolls-arranged-neatly-on-wooden-rack-showcasing-their-golden-crust-and-soft-texture-in-warm-bakery-setting-free-photo.jpg', 'عيش فينو طري للسندويتشات، يخبز يوميًا.', 90),
(132, 'توست أبيض', 28, 0, 'bakery', '500 جم', '🍞', 4.5, 'https://static.vecteezy.com/system/resources/previews/060/847/337/non_2x/sliced-loaf-of-artisan-bread-on-rustic-wooden-surface-close-up-view-free-photo.jpg', 'توست أبيض طري مناسب للفطار والسندويتشات.', 65),
(133, 'باتيه بالجبنة', 42, 50, 'bakery', '4 قطع', '🥐', 4.6, 'https://static.vecteezy.com/system/resources/thumbnails/048/799/247/small/freshly-baked-puff-pastry-filled-with-melted-cheese-on-rustic-wooden-table-photo.jpg', 'باتيه هش محشو جبنة، مناسب للفطار السريع.', 50),
(134, 'كيك فانيليا', 75, 90, 'bakery', '600 جم', '🍰', 4.7, 'https://static.vecteezy.com/system/resources/thumbnails/069/067/758/small/delicious-slice-of-vanilla-layer-cake-with-creamy-frosting-on-a-white-plate-photo.jpg', 'كيك فانيليا طري للضيافة والمناسبات العائلية.', 25),
(135, 'بسكويت شاي', 36, 42, 'bakery', '400 جم', '🍪', 4.5, 'https://static.vecteezy.com/system/resources/thumbnails/073/266/227/small/delicious-biscuits-with-sugar-cubes-and-teapot-macro-shot-warm-lighting-tea-break-photo.jpeg', 'بسكويت مقرمش خفيف، رفيق الشاي والقهوة.', 75),
(136, 'سكر أبيض', 38, 44, 'bakery', '1 كجم', '🍚', 4.7, 'https://static.vecteezy.com/system/resources/thumbnails/082/298/928/small/ceramic-bowl-with-white-sugar-professional-composition-layout-photo.jpg', 'سكر أبيض نقي للتحلية والحلويات والمشروبات.', 120),
(137, 'لحم مفروم بلدي', 230, 265, 'meat', '500 جم', '🥩', 4.8, 'https://static.vecteezy.com/system/resources/thumbnails/037/985/489/small/raw-minced-beef-uncooked-meat-photo.jpg', 'لحم مفروم طازج بنسبة دهون متوازنة للكفتة والحواوشي.', 35),
(138, 'دجاجة كاملة طازجة', 168, 195, 'meat', '1.2 كجم', '🍗', 4.7, 'https://static.vecteezy.com/system/resources/thumbnails/072/200/450/small/a-large-raw-chicken-sitting-on-a-black-plate-photo.jpg', 'دجاجة كاملة طازجة جاهزة للشوي أو السلق.', 40),
(139, 'أوراك دجاج', 145, 170, 'meat', '1 كجم', '🍗', 4.6, 'https://static.vecteezy.com/system/resources/thumbnails/029/379/348/small/fresh-raw-chicken-thigh-fillets-with-salt-spices-and-herbs-photo.jpg', 'أوراك دجاج طازجة مناسبة للصواني والشوي.', 48),
(140, 'سجق بلدي', 175, 0, 'meat', '500 جم', '🌭', 4.6, 'https://bromfieldsbutchers.co.uk/cdn/shop/files/Welsh-Dragon-Pork-Sausage-6-s-Bromfields-Butchers-39806085628204.webp?v=1791816604&width=450', 'سجق بلدي متبل بخلطة شرقية، جاهز للتحمير.', 32),
(141, 'كبدة بقري', 190, 220, 'meat', '500 جم', '🥩', 4.7, 'https://static.vecteezy.com/system/resources/thumbnails/032/015/204/small/sliced-raw-liver-photo.jpg', 'كبدة بقري طازجة، غنية بالحديد ومناسبة للتحمير السريع.', 28),
(142, 'برجر لحم بقري', 210, 245, 'meat', '8 قطع', '🍔', 4.7, 'https://static.vecteezy.com/system/resources/thumbnails/025/004/448/small/fresh-raw-ground-beef-burger-patty-with-salt-and-spices-photo.jpg', 'أقراص برجر لحم بقري جاهزة للشوي في دقائق.', 38),
(143, 'ريش ضاني', 520, 590, 'meat', '1 كجم', '🍖', 4.9, 'https://static.vecteezy.com/system/resources/thumbnails/053/594/524/small/uncooked-raw-lamb-loin-chops-steaks-saddle-in-plate-with-rosemary-and-thyme-wooden-background-top-view-photo.jpg', 'ريش ضاني فاخرة للشوي، مختارة بعناية.', 18),
(144, 'خيار بلدي', 22, 28, 'produce', '1 كجم', '🥒', 4.6, 'https://static.vecteezy.com/system/resources/thumbnails/013/177/719/small/fresh-cucumbers-on-a-cutting-board-on-the-table-dietary-organic-food-photo.jpg', 'خيار مقرمش طازج للسلطات والسندويتشات.', 110),
(145, 'بصل أصفر', 20, 0, 'produce', '1 كجم', '🧅', 4.5, 'https://static.vecteezy.com/system/resources/thumbnails/071/465/598/small/yellow-onions-lying-on-rustic-wooden-surface-photo.jpg', 'بصل أصفر أساسي لكل طبخة، حبات متماسكة.', 130),
(146, 'ثوم بلدي', 55, 65, 'produce', '500 جم', '🧄', 4.7, 'https://static.vecteezy.com/system/resources/thumbnails/079/815/030/small/garlic-is-a-very-popular-ingredient-in-many-recipes-photo.jpg', 'ثوم بلدي برائحة قوية ونكهة مركزة.', 60),
(147, 'تفاح أحمر', 85, 99, 'produce', '1 كجم', '🍎', 4.8, 'https://static.vecteezy.com/system/resources/thumbnails/070/445/810/small/fresh-red-apples-resting-on-rustic-burlap-sack-photo.jpg', 'تفاح أحمر حلو ومقرمش، مناسب للأكل والعصير.', 70),
(148, 'عنب بناتي', 65, 78, 'produce', '500 جم', '🍇', 4.7, 'https://static.vecteezy.com/system/resources/thumbnails/051/761/464/small/green-juicy-sweet-ripe-grape-bunch-photo.jpg', 'عنب بناتي حلو بدون بذر، يصلح للتقديم والحلويات.', 45),
(149, 'مانجو عويس', 95, 115, 'produce', '1 كجم', '🥭', 4.9, 'https://static.vecteezy.com/system/resources/thumbnails/050/630/930/small/overhead-view-of-fresh-pile-ripe-and-juicy-sweet-mango-fruits-halves-food-summer-background-free-photo.jpg', 'مانجو عويس ناضجة بطعم مركز ورائحة قوية.', 42),
(150, 'ليمون بلدي', 30, 36, 'produce', '500 جم', '🍋', 4.6, 'https://static.vecteezy.com/system/resources/thumbnails/031/997/411/small/juicy-lemons-with-leaves-on-a-stone-board-photo.jpg', 'ليمون بلدي عصيري للسلطات والمشروبات والتتبيل.', 85),
(151, 'جزر بلدي', 18, 0, 'produce', '1 كجم', '🥕', 4.5, 'https://static.vecteezy.com/system/resources/thumbnails/030/633/693/small/carrots-image-hd-free-photo.jpg', 'جزر طازج حلو للطبخ والعصير والسلطات.', 95),
(152, 'عصير مانجو طبيعي', 58, 68, 'drinks', '1 لتر', '🧃', 4.7, 'https://imageproxy.wolt.com/menu/menu-images/697ca63a2f1d0dd87313239a/4d8c747e-6418-11f1-afd2-f67a5f9d8329_mango_lassi_5ee820ac28f776f178e5f7f8c11302a2.png_crop_focalpoint_fit_crop_fp_x_0.5_fp_y_0.5_blur_0_rect_0_0_1122_1402', 'عصير مانجو طبيعي بقوام غني وطعم الفاكهة الحقيقي.', 58),
(153, 'شاي أسود فاخر', 72, 85, 'drinks', '250 جم', '🍵', 4.8, 'https://static.vecteezy.com/system/resources/thumbnails/055/958/851/small/black-tea-with-green-leaves-on-a-dark-background-free-photo.jpeg', 'شاي أسود فاخر بلون غني وطعم متوازن.', 66),
(154, 'قهوة سريعة الذوبان', 115, 135, 'drinks', '100 جم', '☕', 4.6, 'https://c02.purpledshub.com/uploads/sites/47/2018/09/GettyImages-175455351-e89b643.jpg', 'قهوة سريعة الذوبان لبداية يوم نشيطة في دقيقة.', 44),
(155, 'مشروب غازي كولا', 32, 38, 'drinks', '2.25 لتر', '🥤', 4.4, 'https://static.vecteezy.com/system/resources/previews/057/834/209/non_2x/chilled-cola-bottle-with-condensation-studio-close-up-refreshing-productgraphy-beverage-appeal-free-photo.jpeg', 'مشروب غازي منعش بحجم عائلي للعزومات.', 100),
(156, 'لبن بالشوكولاتة', 48, 55, 'drinks', '1 لتر', '🍫', 4.7, 'https://static.vecteezy.com/system/resources/thumbnails/075/428/510/small/glass-bottle-filled-with-chocolate-next-to-bottle-of-milk-and-chocolate-free-photo.jpeg', 'لبن بالشوكولاتة محبب للأطفال والكبار.', 52),
(157, 'كلور مركز', 28, 34, 'cleaning', '1 لتر', '🧴', 4.5, 'https://cdn4.volusion.store/zmfja-lgudn/v/vspfiles/photos/GHS-BOT-0334-2.jpg', 'كلور مركز للتعقيم وإزالة البقع الصعبة.', 90),
(158, 'مطهر أرضيات', 45, 54, 'cleaning', '1 لتر', '🧹', 4.6, 'https://celadonroad.com/cdn/shop/products/008-008.Main_800x.jpg?v=1527368456', 'مطهر أرضيات برائحة منعشة ونظافة تدوم.', 62),
(159, 'شامبو للشعر', 88, 105, 'cleaning', '400 مل', '🧴', 4.6, 'https://i.etsystatic.com/28625052/r/il/a4cb99/4678316973/il_fullxfull.4678316973_kr1h.jpg', 'شامبو لطيف للاستخدام اليومي وشعر ناعم.', 40),
(160, 'معجون أسنان', 42, 50, 'cleaning', '100 مل', '🪥', 4.7, 'https://www.boom-packing.com/wp-content/uploads/2026/12/boom-toothpaste-tube-packaging-20261215.jpg', 'معجون أسنان بحماية من التسوس ونفس منعش.', 78);
UPDATE product SET description = 'لبن بلدي كامل الدسم طازج يوميًا، غني بالكالسيوم ومناسب للشرب والطبخ.', stock = 80 WHERE id = 101 AND (description = '' OR stock = 50);
UPDATE product SET description = 'بيض أحمر مختار بعناية، حجم موحد وصلاحية مضمونة.', stock = 90 WHERE id = 102 AND (description = '' OR stock = 50);
UPDATE product SET description = 'جبنة قريش خفيفة وصحية، مناسبة للفطار والدايت.', stock = 60 WHERE id = 103 AND (description = '' OR stock = 50);
UPDATE product SET description = 'زبادي بلدي بقوام كريمي وطعم طبيعي.', stock = 75 WHERE id = 104 AND (description = '' OR stock = 50);
UPDATE product SET description = 'عيش بلدي يخبز يوميًا بقمح كامل وطعم أصيل.', stock = 100 WHERE id = 105 AND (description = '' OR stock = 50);
UPDATE product SET description = 'كرواسون هش بالزبدة، مناسب للفطار مع القهوة.', stock = 45 WHERE id = 106 AND (description = '' OR stock = 50);
UPDATE product SET description = 'بقسماط مقرمش بالسمسم للشاي والجبنة.', stock = 55 WHERE id = 107 AND (description = '' OR stock = 50);
UPDATE product SET description = 'لحم بقري بلدي طازج مختار للطبخ والشوي.', stock = 30 WHERE id = 108 AND (description = '' OR stock = 50);
UPDATE product SET description = 'صدور دجاج طازجة قليلة الدهون وغنية بالبروتين.', stock = 50 WHERE id = 109 AND (description = '' OR stock = 50);
UPDATE product SET description = 'كفتة متبلة جاهزة للشوي على الفحم أو الفرن.', stock = 36 WHERE id = 110 AND (description = '' OR stock = 50);
UPDATE product SET description = 'طماطم بلدي ناضجة للسلطات والطبخ اليومي.', stock = 120 WHERE id = 111 AND (description = '' OR stock = 50);
UPDATE product SET description = 'بطاطس تحمير مقرمشة من بره وطرية من جوه.', stock = 110 WHERE id = 112 AND (description = '' OR stock = 50);
UPDATE product SET description = 'برتقال بصرة حلو وعصيري غني بفيتامين سي.', stock = 85 WHERE id = 113 AND (description = '' OR stock = 50);
UPDATE product SET description = 'موز بلدي ناضج وحلو، طاقة سريعة وصحية.', stock = 70 WHERE id = 114 AND (description = '' OR stock = 50);
UPDATE product SET description = 'عصير برتقال طبيعي بدون إضافات صناعية.', stock = 58 WHERE id = 115 AND (description = '' OR stock = 50);
UPDATE product SET description = 'مياه معدنية نقية بحجم عائلي اقتصادي.', stock = 95 WHERE id = 116 AND (description = '' OR stock = 50);
UPDATE product SET description = 'قهوة عربي مطحونة طازجة برائحة غنية.', stock = 40 WHERE id = 117 AND (description = '' OR stock = 50);
UPDATE product SET description = 'مسحوق غسيل قوي على البقع ولطيف على الألوان.', stock = 48 WHERE id = 118 AND (description = '' OR stock = 50);
UPDATE product SET description = 'صابون سائل يزيل الدهون بسهولة ورائحة ليمون.', stock = 72 WHERE id = 119 AND (description = '' OR stock = 50);
UPDATE product SET description = 'مناديل ورقية ناعمة وقوية للاستخدام اليومي.', stock = 88 WHERE id = 120 AND (description = '' OR stock = 50);
UPDATE product SET description = 'مكرونة قلم إيطالية القوام للبشاميل والصوصات.', stock = 92 WHERE id = 121 AND (description = '' OR stock = 50);
UPDATE product SET description = 'دقيق أبيض فاخر للخبز والحلويات والمعجنات.', stock = 84 WHERE id = 122 AND (description = '' OR stock = 50);
UPDATE product SET description = 'سمن بلدي أصيل لطعم غني في الطبخ والحلويات.', stock = 26 WHERE id = 123 AND (description = '' OR stock = 50);
UPDATE product SET description = 'أرز مصري فاخر حبة متماسكة للطبخ اليومي.', stock = 64 WHERE id = 124 AND (description = '' OR stock = 50);
UPDATE product SET description = 'جبنة رومي معتقة بطعم غني، مناسبة للسندويتشات والمكرونة.', stock = 40, image_url = 'https://cdn.shopify.com/s/files/1/0041/9450/0726/products/Slate-Products9_513x613_crop_center@2x.jpg?v=1539845799' WHERE id = 125 AND description = '';
UPDATE product SET description = 'موزاريلا مبشورة جاهزة للبيتزا والمكرونة بالبشاميل.', stock = 55, image_url = 'https://cheese-store.com/media/posts/397/mozzarella.jpg' WHERE id = 126 AND description = '';
UPDATE product SET description = 'لبن رايب خفيف ومنعش، مناسب للفطار والعشا.', stock = 70, image_url = 'https://cooksfarmdairy.com/DesktopModules/Revindex.Dnn.RevindexStorefront/Portals/12/Gallery/9f1b4920-8731-4a8d-bd86-7398d5996eff.jpg' WHERE id = 127 AND description = '';
UPDATE product SET description = 'كريمة طبخ غنية للصوصات والشوربات والمكرونات.', stock = 45, image_url = 'https://www.elle-et-vire.com/uploads/cache/400x400/uploads/recip/product/142/62f374b48707a_00000030002432-a1l1-se04368c.png' WHERE id = 128 AND description = '';
UPDATE product SET description = 'زبدة بلدي طبيعية بطعم أصيل للحلويات والطبخ.', stock = 30, image_url = 'https://themepanthers.com/wp/nest/d3/wp-content/uploads/2022/11/pro-butter-2.jpg' WHERE id = 129 AND description = '';
UPDATE product SET description = 'بيض بلدي طازج مختار بعناية من مزارع موثوقة.', stock = 80, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/022/091/521/small/eggs-in-cardboard-egg-traysuse-free-photo.jpg' WHERE id = 130 AND description = '';
UPDATE product SET description = 'عيش فينو طري للسندويتشات، يخبز يوميًا.', stock = 90, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/060/377/540/small/freshly-baked-artisanal-bread-rolls-arranged-neatly-on-wooden-rack-showcasing-their-golden-crust-and-soft-texture-in-warm-bakery-setting-free-photo.jpg' WHERE id = 131 AND description = '';
UPDATE product SET description = 'توست أبيض طري مناسب للفطار والسندويتشات.', stock = 65, image_url = 'https://static.vecteezy.com/system/resources/previews/060/847/337/non_2x/sliced-loaf-of-artisan-bread-on-rustic-wooden-surface-close-up-view-free-photo.jpg' WHERE id = 132 AND description = '';
UPDATE product SET description = 'باتيه هش محشو جبنة، مناسب للفطار السريع.', stock = 50, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/048/799/247/small/freshly-baked-puff-pastry-filled-with-melted-cheese-on-rustic-wooden-table-photo.jpg' WHERE id = 133 AND description = '';
UPDATE product SET description = 'كيك فانيليا طري للضيافة والمناسبات العائلية.', stock = 25, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/069/067/758/small/delicious-slice-of-vanilla-layer-cake-with-creamy-frosting-on-a-white-plate-photo.jpg' WHERE id = 134 AND description = '';
UPDATE product SET description = 'بسكويت مقرمش خفيف، رفيق الشاي والقهوة.', stock = 75, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/073/266/227/small/delicious-biscuits-with-sugar-cubes-and-teapot-macro-shot-warm-lighting-tea-break-photo.jpeg' WHERE id = 135 AND description = '';
UPDATE product SET description = 'سكر أبيض نقي للتحلية والحلويات والمشروبات.', stock = 120, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/082/298/928/small/ceramic-bowl-with-white-sugar-professional-composition-layout-photo.jpg' WHERE id = 136 AND description = '';
UPDATE product SET description = 'لحم مفروم طازج بنسبة دهون متوازنة للكفتة والحواوشي.', stock = 35, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/037/985/489/small/raw-minced-beef-uncooked-meat-photo.jpg' WHERE id = 137 AND description = '';
UPDATE product SET description = 'دجاجة كاملة طازجة جاهزة للشوي أو السلق.', stock = 40, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/072/200/450/small/a-large-raw-chicken-sitting-on-a-black-plate-photo.jpg' WHERE id = 138 AND description = '';
UPDATE product SET description = 'أوراك دجاج طازجة مناسبة للصواني والشوي.', stock = 48, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/029/379/348/small/fresh-raw-chicken-thigh-fillets-with-salt-spices-and-herbs-photo.jpg' WHERE id = 139 AND description = '';
UPDATE product SET description = 'سجق بلدي متبل بخلطة شرقية، جاهز للتحمير.', stock = 32, image_url = 'https://bromfieldsbutchers.co.uk/cdn/shop/files/Welsh-Dragon-Pork-Sausage-6-s-Bromfields-Butchers-39806085628204.webp?v=1791816604&width=450' WHERE id = 140 AND description = '';
UPDATE product SET description = 'كبدة بقري طازجة، غنية بالحديد ومناسبة للتحمير السريع.', stock = 28, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/032/015/204/small/sliced-raw-liver-photo.jpg' WHERE id = 141 AND description = '';
UPDATE product SET description = 'أقراص برجر لحم بقري جاهزة للشوي في دقائق.', stock = 38, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/025/004/448/small/fresh-raw-ground-beef-burger-patty-with-salt-and-spices-photo.jpg' WHERE id = 142 AND description = '';
UPDATE product SET description = 'ريش ضاني فاخرة للشوي، مختارة بعناية.', stock = 18, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/053/594/524/small/uncooked-raw-lamb-loin-chops-steaks-saddle-in-plate-with-rosemary-and-thyme-wooden-background-top-view-photo.jpg' WHERE id = 143 AND description = '';
UPDATE product SET description = 'خيار مقرمش طازج للسلطات والسندويتشات.', stock = 110, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/013/177/719/small/fresh-cucumbers-on-a-cutting-board-on-the-table-dietary-organic-food-photo.jpg' WHERE id = 144 AND description = '';
UPDATE product SET description = 'بصل أصفر أساسي لكل طبخة، حبات متماسكة.', stock = 130, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/071/465/598/small/yellow-onions-lying-on-rustic-wooden-surface-photo.jpg' WHERE id = 145 AND description = '';
UPDATE product SET description = 'ثوم بلدي برائحة قوية ونكهة مركزة.', stock = 60, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/079/815/030/small/garlic-is-a-very-popular-ingredient-in-many-recipes-photo.jpg' WHERE id = 146 AND description = '';
UPDATE product SET description = 'تفاح أحمر حلو ومقرمش، مناسب للأكل والعصير.', stock = 70, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/070/445/810/small/fresh-red-apples-resting-on-rustic-burlap-sack-photo.jpg' WHERE id = 147 AND description = '';
UPDATE product SET description = 'عنب بناتي حلو بدون بذر، يصلح للتقديم والحلويات.', stock = 45, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/051/761/464/small/green-juicy-sweet-ripe-grape-bunch-photo.jpg' WHERE id = 148 AND description = '';
UPDATE product SET description = 'مانجو عويس ناضجة بطعم مركز ورائحة قوية.', stock = 42, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/050/630/930/small/overhead-view-of-fresh-pile-ripe-and-juicy-sweet-mango-fruits-halves-food-summer-background-free-photo.jpg' WHERE id = 149 AND description = '';
UPDATE product SET description = 'ليمون بلدي عصيري للسلطات والمشروبات والتتبيل.', stock = 85, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/031/997/411/small/juicy-lemons-with-leaves-on-a-stone-board-photo.jpg' WHERE id = 150 AND description = '';
UPDATE product SET description = 'جزر طازج حلو للطبخ والعصير والسلطات.', stock = 95, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/030/633/693/small/carrots-image-hd-free-photo.jpg' WHERE id = 151 AND description = '';
UPDATE product SET description = 'عصير مانجو طبيعي بقوام غني وطعم الفاكهة الحقيقي.', stock = 58, image_url = 'https://imageproxy.wolt.com/menu/menu-images/697ca63a2f1d0dd87313239a/4d8c747e-6418-11f1-afd2-f67a5f9d8329_mango_lassi_5ee820ac28f776f178e5f7f8c11302a2.png_crop_focalpoint_fit_crop_fp_x_0.5_fp_y_0.5_blur_0_rect_0_0_1122_1402' WHERE id = 152 AND description = '';
UPDATE product SET description = 'شاي أسود فاخر بلون غني وطعم متوازن.', stock = 66, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/055/958/851/small/black-tea-with-green-leaves-on-a-dark-background-free-photo.jpeg' WHERE id = 153 AND description = '';
UPDATE product SET description = 'قهوة سريعة الذوبان لبداية يوم نشيطة في دقيقة.', stock = 44, image_url = 'https://c02.purpledshub.com/uploads/sites/47/2018/09/GettyImages-175455351-e89b643.jpg' WHERE id = 154 AND description = '';
UPDATE product SET description = 'مشروب غازي منعش بحجم عائلي للعزومات.', stock = 100, image_url = 'https://static.vecteezy.com/system/resources/previews/057/834/209/non_2x/chilled-cola-bottle-with-condensation-studio-close-up-refreshing-productgraphy-beverage-appeal-free-photo.jpeg' WHERE id = 155 AND description = '';
UPDATE product SET description = 'لبن بالشوكولاتة محبب للأطفال والكبار.', stock = 52, image_url = 'https://static.vecteezy.com/system/resources/thumbnails/075/428/510/small/glass-bottle-filled-with-chocolate-next-to-bottle-of-milk-and-chocolate-free-photo.jpeg' WHERE id = 156 AND description = '';
UPDATE product SET description = 'كلور مركز للتعقيم وإزالة البقع الصعبة.', stock = 90, image_url = 'https://cdn4.volusion.store/zmfja-lgudn/v/vspfiles/photos/GHS-BOT-0334-2.jpg' WHERE id = 157 AND description = '';
UPDATE product SET description = 'مطهر أرضيات برائحة منعشة ونظافة تدوم.', stock = 62, image_url = 'https://celadonroad.com/cdn/shop/products/008-008.Main_800x.jpg?v=1527368456' WHERE id = 158 AND description = '';
UPDATE product SET description = 'شامبو لطيف للاستخدام اليومي وشعر ناعم.', stock = 40, image_url = 'https://i.etsystatic.com/28625052/r/il/a4cb99/4678316973/il_fullxfull.4678316973_kr1h.jpg' WHERE id = 159 AND description = '';
UPDATE product SET description = 'معجون أسنان بحماية من التسوس ونفس منعش.', stock = 78, image_url = 'https://www.boom-packing.com/wp-content/uploads/2026/12/boom-toothpaste-tube-packaging-20261215.jpg' WHERE id = 160 AND description = '';

-- ===== v5: تسجيل الدخول بـGoogle =====
ALTER TABLE users ADD COLUMN IF NOT EXISTS google_id VARCHAR(64) NULL;
ALTER TABLE users ADD UNIQUE INDEX IF NOT EXISTS uq_users_google_id (google_id);

-- v9: منع تكرار الطلب عند إعادة الإرسال
ALTER TABLE orders ADD COLUMN IF NOT EXISTS request_id VARCHAR(64) NULL;
ALTER TABLE orders ADD UNIQUE INDEX IF NOT EXISTS uq_orders_request_id (request_id);
