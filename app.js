'use strict';

/* ============ البيانات الاحتياطية (تشتغل حتى لو الباك إند مش متاح) ============ */
const CATEGORIES = [
  { id: 'dairy',   name: 'ألبان وبيض',    image: 'https://static.vecteezy.com/system/resources/thumbnails/081/623/289/small/variety-of-fresh-traditional-dairy-products-on-a-dark-wooden-table-photo.jpeg' },
  { id: 'bakery',  name: 'مخبوزات',       image: 'https://static.vecteezy.com/system/resources/thumbnails/054/814/135/small/bakery-foods-fresh-baked-goods-for-you-photo.jpg' },
  { id: 'meat',    name: 'لحوم ودواجن',   image: 'https://static.vecteezy.com/system/resources/thumbnails/079/989/034/small/fresh-cuts-of-red-meat-displayed-on-a-counter-in-a-modern-butcher-shop-with-green-herbs-and-soft-lighting-creating-an-inviting-atmosphere-photo.jpeg' },
  { id: 'produce', name: 'خضار وفاكهة',   image: 'https://static.vecteezy.com/system/resources/thumbnails/080/165/578/small/a-display-of-fresh-fruits-and-vegetables-photo.jpg' },
  { id: 'drinks',  name: 'مشروبات',       image: 'https://static.vecteezy.com/system/resources/thumbnails/004/426/374/small/bottles-with-healthy-juice-on-color-background-photo.JPG' },
  { id: 'cleaning',name: 'منظفات وعناية', icon: '🧴' },
];

const FALLBACK_PRODUCTS = [
  { id: 101, name: 'لبن بلدي كامل الدسم', price: 42, oldPrice: 50, category: 'dairy', unit: '1 لتر', emoji: '🥛', rating: 4.8, image: 'https://static.vecteezy.com/system/resources/thumbnails/060/371/872/small/fresh-milk-in-a-glass-bottle-on-a-minimalistic-background-photo.jpeg' },
  { id: 102, name: 'بيض أحمر', price: 75, oldPrice: 90, category: 'dairy', unit: '30 بيضة', emoji: '🥚', rating: 4.9, image: 'https://eggcellentquality.co.za/wp-content/uploads/2025/05/medium-tray-eggs.jpg' },
  { id: 103, name: 'جبنة قريش', price: 68, oldPrice: 0, category: 'dairy', unit: '500 جم', emoji: '🧀', rating: 4.7, image: 'https://recipesarabia.com/wp-content/uploads/2026/09/%D8%B7%D8%B1%D9%8A%D9%82%D8%A9-%D8%B9%D9%85%D9%84-%D8%A7%D9%84%D8%AC%D8%A8%D9%86-%D8%A7%D9%84%D9%82%D8%B1%D9%8A%D8%B4-%D9%81%D9%8A-%D8%A7%D9%84%D8%A8%D9%8A%D8%AA-1024x683.avif' },
  { id: 104, name: 'زبادي بلدي', price: 14, oldPrice: 17, category: 'dairy', unit: '170 جم', emoji: '🍶', rating: 4.6, image: 'https://proxidelice.fr/wp-content/uploads/2026/06/yaourt-vache-etuve-nature-pot-en-plastique-50527-2-1024x1024.jpg' },
  { id: 105, name: 'عيش بلدي', price: 25, oldPrice: 30, category: 'bakery', unit: '10 أرغفة', emoji: '🍞', rating: 4.8, image: 'https://a.storyblok.com/f/53624/2848x4288/b8b7035f5a/egypt-cairo_bread_unsplash_2848x4288.jpg/m/560x373' },
  { id: 106, name: 'كرواسون بالزبدة', price: 38, oldPrice: 45, category: 'bakery', unit: '4 قطع', emoji: '🥐', rating: 4.5, image: 'https://static.vecteezy.com/system/resources/thumbnails/052/461/002/small/a-selection-of-freshly-baked-croissants-with-a-bowl-of-butter-on-a-wooden-surface-photo.jpg' },
  { id: 107, name: 'بقسماط سمسم', price: 32, oldPrice: 0, category: 'bakery', unit: '400 جم', emoji: '🥖', rating: 4.4, image: 'https://static.vecteezy.com/system/resources/thumbnails/052/038/240/small/italian-grissini-bread-sticks-with-sesame-on-linen-napkin-closeup-on-black-board-background-photo.jpg' },
  { id: 108, name: 'لحم بقري بلدي', price: 420, oldPrice: 480, category: 'meat', unit: '1 كجم', emoji: '🥩', rating: 4.9, image: 'https://static.vecteezy.com/system/resources/previews/047/940/795/non_2x/raw-beef-steak-free-photo.jpg' },
  { id: 109, name: 'صدور دجاج طازجة', price: 185, oldPrice: 210, category: 'meat', unit: '1 كجم', emoji: '🍗', rating: 4.7, image: 'https://succulentfresh.com/images/items/92071647848162.jpg' },
  { id: 110, name: 'كفتة جاهزة للشوي', price: 260, oldPrice: 0, category: 'meat', unit: '800 جم', emoji: '🍢', rating: 4.6, image: 'https://static.vecteezy.com/system/resources/thumbnails/053/511/320/small/raw-kofta-kofte-kebab-skewers-with-beef-and-lamb-meat-and-spices-ready-for-cooking-wooden-background-top-view-photo.jpg' },
  { id: 111, name: 'طماطم بلدي', price: 28, oldPrice: 35, category: 'produce', unit: '1 كجم', emoji: '🍅', rating: 4.5, image: 'https://ctfood.se/thumb/3702/960x0/tomatoes.png' },
  { id: 112, name: 'بطاطس تحمير', price: 24, oldPrice: 0, category: 'produce', unit: '1 كجم', emoji: '🥔', rating: 4.6, image: 'https://fridg-front.s3.amazonaws.com/media/products/pomme-de-terre-grenaille-celtiane-des-hauts-de-france-filet-de-1-5-kg.jpg' },
  { id: 113, name: 'برتقال بصرة', price: 36, oldPrice: 44, category: 'produce', unit: '1 كجم', emoji: '🍊', rating: 4.8, image: 'https://static.vecteezy.com/system/resources/thumbnails/032/007/810/small/pieces-of-fresh-oranges-photo.jpg' },
  { id: 114, name: 'موز بلدي', price: 48, oldPrice: 55, category: 'produce', unit: '1 كجم', emoji: '🍌', rating: 4.7, image: 'https://static.vecteezy.com/system/resources/thumbnails/015/942/809/small/bunch-of-bananas-banana-on-wooden-background-ripe-banana-fruit-on-floor-top-view-free-photo.JPG' },
  { id: 115, name: 'عصير برتقال طبيعي', price: 55, oldPrice: 65, category: 'drinks', unit: '1 لتر', emoji: '🧃', rating: 4.6, image: 'https://static.vecteezy.com/system/resources/thumbnails/074/107/183/small/vibrant-oranges-and-freshly-squeezed-orange-juice-in-a-bottle-with-straw-photo.jpeg' },
  { id: 116, name: 'مياه معدنية', price: 60, oldPrice: 0, category: 'drinks', unit: '12 × 600 مل', emoji: '💧', rating: 4.8, image: 'https://static.vecteezy.com/system/resources/thumbnails/007/766/644/small/set-of-transparent-plastic-water-bottle-isolated-on-white-background-with-blank-label-clear-water-and-natural-mineral-bottle-with-closed-cap-healthy-drink-collection-plastic-bottle-with-full-liquid-photo.jpg' },
  { id: 117, name: 'قهوة عربي مطحونة', price: 145, oldPrice: 170, category: 'drinks', unit: '250 جم', emoji: '☕', rating: 4.9, image: 'https://cdn.mlesk.fr/img/large/98288_8530854-commencez-moudre-grains-cafe-arabe.jpg' },
  { id: 118, name: 'مسحوق غسيل', price: 215, oldPrice: 260, category: 'cleaning', unit: '3 كجم', emoji: '🧺', rating: 4.7, image: 'https://cdn.shopify.com/s/files/1/0072/6472/files/10_LB_Bag_In_Box.jpg?v=1743793941' },
  { id: 119, name: 'صابون سائل للأطباق', price: 58, oldPrice: 70, category: 'cleaning', unit: '1 لتر', emoji: '🧴', rating: 4.5, image: 'https://cdn.shopify.com/s/files/1/0568/1899/1194/files/Untitled_design_46_480x480.png?v=1676109094' },
  { id: 120, name: 'مناديل ورقية', price: 85, oldPrice: 0, category: 'cleaning', unit: '10 علب', emoji: '🧻', rating: 4.6, image: 'https://m.media-amazon.com/images/I/71TFvDCNmeL.jpg' },
  { id: 121, name: 'مكرونة قلم', price: 34, oldPrice: 40, category: 'bakery', unit: '500 جم', emoji: '🍝', rating: 4.7, image: 'https://static.vecteezy.com/system/resources/previews/012/284/472/non_2x/italian-pasta-penne-free-photo.jpg' },
  { id: 122, name: 'دقيق أبيض فاخر', price: 46, oldPrice: 0, category: 'bakery', unit: '1 كجم', emoji: '🌾', rating: 4.6, image: 'https://static.vecteezy.com/system/resources/thumbnails/022/724/176/small/soft-focus-flour-in-bags-ears-of-wheat-barley-cooking-bread-and-cookies-arranged-on-a-wooden-tabletop-in-a-rustic-kitchen-top-view-photo.jpg' },
  { id: 123, name: 'سمن بلدي', price: 310, oldPrice: 350, category: 'dairy', unit: '900 جم', emoji: '🧈', rating: 4.9, image: 'https://static.vecteezy.com/system/resources/thumbnails/073/037/367/small/a-jar-of-ghee-with-a-spoon-on-a-wooden-block-with-kitchen-background-photo.jpg' },
  { id: 124, name: 'أرز مصري فاخر', price: 124, oldPrice: 149, category: 'produce', unit: '5 كجم', emoji: '🍚', rating: 4.8, image: 'https://static.vecteezy.com/system/resources/thumbnails/045/761/493/small/rice-in-bowl-photo.jpg' },
  { id: 125, name: 'جبنة رومي معتقة', price: 95, oldPrice: 110, category: 'dairy', unit: '250 جم', emoji: '🧀', rating: 4.8, stock: 40, description: 'جبنة رومي معتقة بطعم غني، مناسبة للسندويتشات والمكرونة.', image: 'https://cdn.shopify.com/s/files/1/0041/9450/0726/products/Slate-Products9_513x613_crop_center@2x.jpg?v=1539845799' },
  { id: 126, name: 'جبنة موزاريلا مبشورة', price: 78, oldPrice: 92, category: 'dairy', unit: '200 جم', emoji: '🧀', rating: 4.7, stock: 55, description: 'موزاريلا مبشورة جاهزة للبيتزا والمكرونة بالبشاميل.', image: 'https://cheese-store.com/media/posts/397/mozzarella.jpg' },
  { id: 127, name: 'لبن رايب', price: 38, oldPrice: 0, category: 'dairy', unit: '1 لتر', emoji: '🥛', rating: 4.6, stock: 70, description: 'لبن رايب خفيف ومنعش، مناسب للفطار والعشا.', image: 'https://cooksfarmdairy.com/DesktopModules/Revindex.Dnn.RevindexStorefront/Portals/12/Gallery/9f1b4920-8731-4a8d-bd86-7398d5996eff.jpg' },
  { id: 128, name: 'كريمة طبخ', price: 64, oldPrice: 75, category: 'dairy', unit: '500 مل', emoji: '🍶', rating: 4.7, stock: 45, description: 'كريمة طبخ غنية للصوصات والشوربات والمكرونات.', image: 'https://www.elle-et-vire.com/uploads/cache/400x400/uploads/recip/product/142/62f374b48707a_00000030002432-a1l1-se04368c.png' },
  { id: 129, name: 'زبدة بلدي', price: 165, oldPrice: 190, category: 'dairy', unit: '400 جم', emoji: '🧈', rating: 4.9, stock: 30, description: 'زبدة بلدي طبيعية بطعم أصيل للحلويات والطبخ.', image: 'https://themepanthers.com/wp/nest/d3/wp-content/uploads/2022/11/pro-butter-2.jpg' },
  { id: 130, name: 'بيض بلدي', price: 52, oldPrice: 60, category: 'dairy', unit: '15 بيضة', emoji: '🥚', rating: 4.8, stock: 80, description: 'بيض بلدي طازج مختار بعناية من مزارع موثوقة.', image: 'https://static.vecteezy.com/system/resources/thumbnails/022/091/521/small/eggs-in-cardboard-egg-traysuse-free-photo.jpg' },
  { id: 131, name: 'عيش فينو', price: 30, oldPrice: 36, category: 'bakery', unit: '10 قطع', emoji: '🥖', rating: 4.6, stock: 90, description: 'عيش فينو طري للسندويتشات، يخبز يوميًا.', image: 'https://static.vecteezy.com/system/resources/thumbnails/060/377/540/small/freshly-baked-artisanal-bread-rolls-arranged-neatly-on-wooden-rack-showcasing-their-golden-crust-and-soft-texture-in-warm-bakery-setting-free-photo.jpg' },
  { id: 132, name: 'توست أبيض', price: 28, oldPrice: 0, category: 'bakery', unit: '500 جم', emoji: '🍞', rating: 4.5, stock: 65, description: 'توست أبيض طري مناسب للفطار والسندويتشات.', image: 'https://static.vecteezy.com/system/resources/previews/060/847/337/non_2x/sliced-loaf-of-artisan-bread-on-rustic-wooden-surface-close-up-view-free-photo.jpg' },
  { id: 133, name: 'باتيه بالجبنة', price: 42, oldPrice: 50, category: 'bakery', unit: '4 قطع', emoji: '🥐', rating: 4.6, stock: 50, description: 'باتيه هش محشو جبنة، مناسب للفطار السريع.', image: 'https://static.vecteezy.com/system/resources/thumbnails/048/799/247/small/freshly-baked-puff-pastry-filled-with-melted-cheese-on-rustic-wooden-table-photo.jpg' },
  { id: 134, name: 'كيك فانيليا', price: 75, oldPrice: 90, category: 'bakery', unit: '600 جم', emoji: '🍰', rating: 4.7, stock: 25, description: 'كيك فانيليا طري للضيافة والمناسبات العائلية.', image: 'https://static.vecteezy.com/system/resources/thumbnails/069/067/758/small/delicious-slice-of-vanilla-layer-cake-with-creamy-frosting-on-a-white-plate-photo.jpg' },
  { id: 135, name: 'بسكويت شاي', price: 36, oldPrice: 42, category: 'bakery', unit: '400 جم', emoji: '🍪', rating: 4.5, stock: 75, description: 'بسكويت مقرمش خفيف، رفيق الشاي والقهوة.', image: 'https://static.vecteezy.com/system/resources/thumbnails/073/266/227/small/delicious-biscuits-with-sugar-cubes-and-teapot-macro-shot-warm-lighting-tea-break-photo.jpeg' },
  { id: 136, name: 'سكر أبيض', price: 38, oldPrice: 44, category: 'bakery', unit: '1 كجم', emoji: '🍚', rating: 4.7, stock: 120, description: 'سكر أبيض نقي للتحلية والحلويات والمشروبات.', image: 'https://static.vecteezy.com/system/resources/thumbnails/082/298/928/small/ceramic-bowl-with-white-sugar-professional-composition-layout-photo.jpg' },
  { id: 137, name: 'لحم مفروم بلدي', price: 230, oldPrice: 265, category: 'meat', unit: '500 جم', emoji: '🥩', rating: 4.8, stock: 35, description: 'لحم مفروم طازج بنسبة دهون متوازنة للكفتة والحواوشي.', image: 'https://static.vecteezy.com/system/resources/thumbnails/037/985/489/small/raw-minced-beef-uncooked-meat-photo.jpg' },
  { id: 138, name: 'دجاجة كاملة طازجة', price: 168, oldPrice: 195, category: 'meat', unit: '1.2 كجم', emoji: '🍗', rating: 4.7, stock: 40, description: 'دجاجة كاملة طازجة جاهزة للشوي أو السلق.', image: 'https://static.vecteezy.com/system/resources/thumbnails/072/200/450/small/a-large-raw-chicken-sitting-on-a-black-plate-photo.jpg' },
  { id: 139, name: 'أوراك دجاج', price: 145, oldPrice: 170, category: 'meat', unit: '1 كجم', emoji: '🍗', rating: 4.6, stock: 48, description: 'أوراك دجاج طازجة مناسبة للصواني والشوي.', image: 'https://static.vecteezy.com/system/resources/thumbnails/029/379/348/small/fresh-raw-chicken-thigh-fillets-with-salt-spices-and-herbs-photo.jpg' },
  { id: 140, name: 'سجق بلدي', price: 175, oldPrice: 0, category: 'meat', unit: '500 جم', emoji: '🌭', rating: 4.6, stock: 32, description: 'سجق بلدي متبل بخلطة شرقية، جاهز للتحمير.', image: 'https://bromfieldsbutchers.co.uk/cdn/shop/files/Welsh-Dragon-Pork-Sausage-6-s-Bromfields-Butchers-39806085628204.webp?v=1791816604&width=450' },
  { id: 141, name: 'كبدة بقري', price: 190, oldPrice: 220, category: 'meat', unit: '500 جم', emoji: '🥩', rating: 4.7, stock: 28, description: 'كبدة بقري طازجة، غنية بالحديد ومناسبة للتحمير السريع.', image: 'https://static.vecteezy.com/system/resources/thumbnails/032/015/204/small/sliced-raw-liver-photo.jpg' },
  { id: 142, name: 'برجر لحم بقري', price: 210, oldPrice: 245, category: 'meat', unit: '8 قطع', emoji: '🍔', rating: 4.7, stock: 38, description: 'أقراص برجر لحم بقري جاهزة للشوي في دقائق.', image: 'https://static.vecteezy.com/system/resources/thumbnails/025/004/448/small/fresh-raw-ground-beef-burger-patty-with-salt-and-spices-photo.jpg' },
  { id: 143, name: 'ريش ضاني', price: 520, oldPrice: 590, category: 'meat', unit: '1 كجم', emoji: '🍖', rating: 4.9, stock: 18, description: 'ريش ضاني فاخرة للشوي، مختارة بعناية.', image: 'https://static.vecteezy.com/system/resources/thumbnails/053/594/524/small/uncooked-raw-lamb-loin-chops-steaks-saddle-in-plate-with-rosemary-and-thyme-wooden-background-top-view-photo.jpg' },
  { id: 144, name: 'خيار بلدي', price: 22, oldPrice: 28, category: 'produce', unit: '1 كجم', emoji: '🥒', rating: 4.6, stock: 110, description: 'خيار مقرمش طازج للسلطات والسندويتشات.', image: 'https://static.vecteezy.com/system/resources/thumbnails/013/177/719/small/fresh-cucumbers-on-a-cutting-board-on-the-table-dietary-organic-food-photo.jpg' },
  { id: 145, name: 'بصل أصفر', price: 20, oldPrice: 0, category: 'produce', unit: '1 كجم', emoji: '🧅', rating: 4.5, stock: 130, description: 'بصل أصفر أساسي لكل طبخة، حبات متماسكة.', image: 'https://static.vecteezy.com/system/resources/thumbnails/071/465/598/small/yellow-onions-lying-on-rustic-wooden-surface-photo.jpg' },
  { id: 146, name: 'ثوم بلدي', price: 55, oldPrice: 65, category: 'produce', unit: '500 جم', emoji: '🧄', rating: 4.7, stock: 60, description: 'ثوم بلدي برائحة قوية ونكهة مركزة.', image: 'https://static.vecteezy.com/system/resources/thumbnails/079/815/030/small/garlic-is-a-very-popular-ingredient-in-many-recipes-photo.jpg' },
  { id: 147, name: 'تفاح أحمر', price: 85, oldPrice: 99, category: 'produce', unit: '1 كجم', emoji: '🍎', rating: 4.8, stock: 70, description: 'تفاح أحمر حلو ومقرمش، مناسب للأكل والعصير.', image: 'https://static.vecteezy.com/system/resources/thumbnails/070/445/810/small/fresh-red-apples-resting-on-rustic-burlap-sack-photo.jpg' },
  { id: 148, name: 'عنب بناتي', price: 65, oldPrice: 78, category: 'produce', unit: '500 جم', emoji: '🍇', rating: 4.7, stock: 45, description: 'عنب بناتي حلو بدون بذر، يصلح للتقديم والحلويات.', image: 'https://static.vecteezy.com/system/resources/thumbnails/051/761/464/small/green-juicy-sweet-ripe-grape-bunch-photo.jpg' },
  { id: 149, name: 'مانجو عويس', price: 95, oldPrice: 115, category: 'produce', unit: '1 كجم', emoji: '🥭', rating: 4.9, stock: 42, description: 'مانجو عويس ناضجة بطعم مركز ورائحة قوية.', image: 'https://static.vecteezy.com/system/resources/thumbnails/050/630/930/small/overhead-view-of-fresh-pile-ripe-and-juicy-sweet-mango-fruits-halves-food-summer-background-free-photo.jpg' },
  { id: 150, name: 'ليمون بلدي', price: 30, oldPrice: 36, category: 'produce', unit: '500 جم', emoji: '🍋', rating: 4.6, stock: 85, description: 'ليمون بلدي عصيري للسلطات والمشروبات والتتبيل.', image: 'https://static.vecteezy.com/system/resources/thumbnails/031/997/411/small/juicy-lemons-with-leaves-on-a-stone-board-photo.jpg' },
  { id: 151, name: 'جزر بلدي', price: 18, oldPrice: 0, category: 'produce', unit: '1 كجم', emoji: '🥕', rating: 4.5, stock: 95, description: 'جزر طازج حلو للطبخ والعصير والسلطات.', image: 'https://static.vecteezy.com/system/resources/thumbnails/030/633/693/small/carrots-image-hd-free-photo.jpg' },
  { id: 152, name: 'عصير مانجو طبيعي', price: 58, oldPrice: 68, category: 'drinks', unit: '1 لتر', emoji: '🧃', rating: 4.7, stock: 58, description: 'عصير مانجو طبيعي بقوام غني وطعم الفاكهة الحقيقي.', image: 'https://imageproxy.wolt.com/menu/menu-images/697ca63a2f1d0dd87313239a/4d8c747e-6418-11f1-afd2-f67a5f9d8329_mango_lassi_5ee820ac28f776f178e5f7f8c11302a2.png_crop_focalpoint_fit_crop_fp_x_0.5_fp_y_0.5_blur_0_rect_0_0_1122_1402' },
  { id: 153, name: 'شاي أسود فاخر', price: 72, oldPrice: 85, category: 'drinks', unit: '250 جم', emoji: '🍵', rating: 4.8, stock: 66, description: 'شاي أسود فاخر بلون غني وطعم متوازن.', image: 'https://static.vecteezy.com/system/resources/thumbnails/055/958/851/small/black-tea-with-green-leaves-on-a-dark-background-free-photo.jpeg' },
  { id: 154, name: 'قهوة سريعة الذوبان', price: 115, oldPrice: 135, category: 'drinks', unit: '100 جم', emoji: '☕', rating: 4.6, stock: 44, description: 'قهوة سريعة الذوبان لبداية يوم نشيطة في دقيقة.', image: 'https://c02.purpledshub.com/uploads/sites/47/2018/09/GettyImages-175455351-e89b643.jpg' },
  { id: 155, name: 'مشروب غازي كولا', price: 32, oldPrice: 38, category: 'drinks', unit: '2.25 لتر', emoji: '🥤', rating: 4.4, stock: 100, description: 'مشروب غازي منعش بحجم عائلي للعزومات.', image: 'https://static.vecteezy.com/system/resources/previews/057/834/209/non_2x/chilled-cola-bottle-with-condensation-studio-close-up-refreshing-productgraphy-beverage-appeal-free-photo.jpeg' },
  { id: 156, name: 'لبن بالشوكولاتة', price: 48, oldPrice: 55, category: 'drinks', unit: '1 لتر', emoji: '🍫', rating: 4.7, stock: 52, description: 'لبن بالشوكولاتة محبب للأطفال والكبار.', image: 'https://static.vecteezy.com/system/resources/thumbnails/075/428/510/small/glass-bottle-filled-with-chocolate-next-to-bottle-of-milk-and-chocolate-free-photo.jpeg' },
  { id: 157, name: 'كلور مركز', price: 28, oldPrice: 34, category: 'cleaning', unit: '1 لتر', emoji: '🧴', rating: 4.5, stock: 90, description: 'كلور مركز للتعقيم وإزالة البقع الصعبة.', image: 'https://cdn4.volusion.store/zmfja-lgudn/v/vspfiles/photos/GHS-BOT-0334-2.jpg' },
  { id: 158, name: 'مطهر أرضيات', price: 45, oldPrice: 54, category: 'cleaning', unit: '1 لتر', emoji: '🧹', rating: 4.6, stock: 62, description: 'مطهر أرضيات برائحة منعشة ونظافة تدوم.', image: 'https://celadonroad.com/cdn/shop/products/008-008.Main_800x.jpg?v=1527368456' },
  { id: 159, name: 'شامبو للشعر', price: 88, oldPrice: 105, category: 'cleaning', unit: '400 مل', emoji: '🧴', rating: 4.6, stock: 40, description: 'شامبو لطيف للاستخدام اليومي وشعر ناعم.', image: 'https://i.etsystatic.com/28625052/r/il/a4cb99/4678316973/il_fullxfull.4678316973_kr1h.jpg' },
  { id: 160, name: 'معجون أسنان', price: 42, oldPrice: 50, category: 'cleaning', unit: '100 مل', emoji: '🪥', rating: 4.7, stock: 78, description: 'معجون أسنان بحماية من التسوس ونفس منعش.', image: 'https://www.boom-packing.com/wp-content/uploads/2026/12/boom-toothpaste-tube-packaging-20261215.jpg' },
];

const PRODUCT_META = {
  101: { description: 'لبن بلدي كامل الدسم طازج يوميًا، غني بالكالسيوم ومناسب للشرب والطبخ.', stock: 80 },
  102: { description: 'بيض أحمر مختار بعناية، حجم موحد وصلاحية مضمونة.', stock: 90 },
  103: { description: 'جبنة قريش خفيفة وصحية، مناسبة للفطار والدايت.', stock: 60 },
  104: { description: 'زبادي بلدي بقوام كريمي وطعم طبيعي.', stock: 75 },
  105: { description: 'عيش بلدي يخبز يوميًا بقمح كامل وطعم أصيل.', stock: 100 },
  106: { description: 'كرواسون هش بالزبدة، مناسب للفطار مع القهوة.', stock: 45 },
  107: { description: 'بقسماط مقرمش بالسمسم للشاي والجبنة.', stock: 55 },
  108: { description: 'لحم بقري بلدي طازج مختار للطبخ والشوي.', stock: 30 },
  109: { description: 'صدور دجاج طازجة قليلة الدهون وغنية بالبروتين.', stock: 50 },
  110: { description: 'كفتة متبلة جاهزة للشوي على الفحم أو الفرن.', stock: 36 },
  111: { description: 'طماطم بلدي ناضجة للسلطات والطبخ اليومي.', stock: 120 },
  112: { description: 'بطاطس تحمير مقرمشة من بره وطرية من جوه.', stock: 110 },
  113: { description: 'برتقال بصرة حلو وعصيري غني بفيتامين سي.', stock: 85 },
  114: { description: 'موز بلدي ناضج وحلو، طاقة سريعة وصحية.', stock: 70 },
  115: { description: 'عصير برتقال طبيعي بدون إضافات صناعية.', stock: 58 },
  116: { description: 'مياه معدنية نقية بحجم عائلي اقتصادي.', stock: 95 },
  117: { description: 'قهوة عربي مطحونة طازجة برائحة غنية.', stock: 40 },
  118: { description: 'مسحوق غسيل قوي على البقع ولطيف على الألوان.', stock: 48 },
  119: { description: 'صابون سائل يزيل الدهون بسهولة ورائحة ليمون.', stock: 72 },
  120: { description: 'مناديل ورقية ناعمة وقوية للاستخدام اليومي.', stock: 88 },
  121: { description: 'مكرونة قلم إيطالية القوام للبشاميل والصوصات.', stock: 92 },
  122: { description: 'دقيق أبيض فاخر للخبز والحلويات والمعجنات.', stock: 84 },
  123: { description: 'سمن بلدي أصيل لطعم غني في الطبخ والحلويات.', stock: 26 },
  124: { description: 'أرز مصري فاخر حبة متماسكة للطبخ اليومي.', stock: 64 },
};
FALLBACK_PRODUCTS.forEach(p => Object.assign(p, PRODUCT_META[p.id] || {}));

const CATEGORY_NAME = Object.fromEntries(CATEGORIES.map(c => [c.id, c.name]));

/* ============ الحالة ============ */
let products = [...FALLBACK_PRODUCTS];
let activeCategory = 'all';
let searchTerm = '';
let showFavouritesOnly = false;
let cart = loadJSON('madmoon_cart', {});       // {productId: qty}
let favourites = loadJSON('madmoon_favs', []); // [productId]
let currentUser = loadJSON('madmoon_user', null);
let sortMode = 'featured';
let visibleCount = 16;
let compareIds = loadJSON('madmoon_compare', []);
let shoppingLists = loadJSON('madmoon_lists', []);
let appliedCoupon = loadJSON('madmoon_coupon', '');
let recentlyViewed = loadJSON('madmoon_recent', []);
let lastCategory = loadJSON('madmoon_last_category', '');
let budgetPlan = [];
let loyaltyPoints = loadJSON('madmoon_points', 0);

const $ = sel => document.querySelector(sel);
const money = n => `\u2066${Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 })} ج.م\u2069`;
const byId = id => products.find(p => String(p.id) === String(id));

function loadJSON(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; }
  catch { return fallback; }
}
function saveJSON(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

let toastTimer;
function hideToast() { $('#toast').hidden = true; clearTimeout(toastTimer); }
function toast(message, product = null, mini = false) {
  const el = $('#toast');
  clearTimeout(toastTimer);
  if (product) {
    el.innerHTML = `${product.image ? `<img class="toast-img" src="${escapeHTML(product.image)}" alt="" onerror="this.remove()" />` : ''}
      <span class="toast-text"><strong>اتضافت للسلة ✓</strong><small>${escapeHTML(product.name)} — ${money(product.price)}</small></span>
      <button type="button" class="toast-go" id="toast-go">شوف السلة</button>
      <button type="button" class="toast-close" id="toast-close" aria-label="إغلاق الإشعار">✕</button>`;
    el.classList.add('toast-rich');
    el.querySelector('#toast-go').addEventListener('click', () => { hideToast(); openCart(); });
    el.querySelector('#toast-close').addEventListener('click', hideToast);
    el.onclick = e => { if (!e.target.closest('button')) { hideToast(); openCart(); } };
  } else {
    el.textContent = message;
    el.classList.remove('toast-rich'); el.classList.toggle('toast-mini', !!mini);
    el.onclick = null;
  }
  el.hidden = false;
  toastTimer = setTimeout(hideToast, product ? 5500 : (mini ? 2600 : 3200));
}

/* ============ تحميل المنتجات من الباك إند ============ */
async function loadProducts() {
  try {
    const res = await fetch('Software/router.php?product=all', { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('backend');
    const data = await res.json();
    const list = Array.isArray(data) ? data : data.products;
    if (Array.isArray(list) && list.length >= 6) {
      products = list.filter(p => Number(p.id) > 6).map(p => ({
        id: p.id,
        name: p.name,
        price: Number(p.price) || 0,
        oldPrice: Number(p.old_price ?? p.oldPrice) || 0,
        category: CATEGORY_NAME[p.category] ? p.category : 'produce',
        unit: p.unit || '',
        emoji: p.emoji || '🛒',
        image: p.image_url || p.image || (FALLBACK_PRODUCTS.find(f => String(f.id) === String(p.id))?.image || ''),
        rating: Number(p.rating) || 4.7,
        description: p.description || (FALLBACK_PRODUCTS.find(f => String(f.id) === String(p.id))?.description || ''),
        stock: Number(p.stock ?? FALLBACK_PRODUCTS.find(f => String(f.id) === String(p.id))?.stock ?? 50),
      }));
    }
  } catch {
    /* الباك إند مش متاح: نكمل بالمنتجات الاحتياطية */
  }
  renderAll();
}

/* ============ العرض ============ */
const ICONS = {
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26 6.6.57-5 4.36 1.5 6.45L12 16.9 5.99 19.64l1.5-6.45-5-4.36 6.6-.57z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
};
function productImage(p, cls = '') {
  if (!p.image) return `<span class="img-fallback" aria-hidden="true">${p.emoji || '🛒'}</span>`;
  return `<img class="${cls}" src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false" /><span class="img-fallback" aria-hidden="true" hidden>${p.emoji || '🛒'}</span>`;
}
function productCard(p) {
  const discount = p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const isFav = favourites.includes(p.id) || favourites.includes(String(p.id));
  const inCompare = compareIds.some(c => String(c) === String(p.id));
  return `
  <article class="product-card">
    <div class="product-visual" data-quick="${p.id}" title="عرض سريع">
      ${productImage(p, 'product-img')}
      <span class="trust-badge">${ICONS.shield} مضمون</span>
      ${discount ? `<span class="discount-badge">خصم ${discount}%</span>` : ''}
      <button class="fav-toggle ${isFav ? 'is-fav' : ''}" type="button" data-fav="${p.id}" aria-label="المفضلة" aria-pressed="${isFav}">${ICONS.heart}</button>
    </div>
    <div class="product-body">
      <span class="product-cat">${CATEGORY_NAME[p.category] || ''}</span>
      <h3 class="product-name">${escapeHTML(p.name)}</h3>
      <p class="product-desc">${escapeHTML(p.description || '')}</p>
      <div class="product-meta">
        <span class="product-rating">${ICONS.star} ${p.rating}</span>
        <span class="meta-dot">•</span><span>${escapeHTML(p.unit || '')}</span>
        <span class="meta-dot">•</span>
        ${p.stock <= 20 ? `<span class="stock-note low">باقي ${p.stock} بس</span>` : `<span class="stock-note">متوفر</span>`}
      </div>
      <div class="price-row">
        <span class="price">${money(p.price)}</span>
        ${p.oldPrice > p.price ? `<span class="old-price">${money(p.oldPrice)}</span>` : ''}
      </div>
      ${p.stock <= 0
        ? `<button class="add-btn" type="button" data-alternatives="${p.id}">غير متوفر — شوف بدائل قريبة</button>`
        : `<button class="add-btn" type="button" data-add="${p.id}">${ICONS.cart} أضف للسلة</button>`}
      <div class="product-actions">
        <button class="mini-btn ${inCompare ? 'is-on' : ''}" type="button" data-compare="${p.id}" title="قارن المنتج" aria-pressed="${inCompare}">⚖ قارن</button>
        <button class="mini-btn" type="button" data-list-add="${p.id}" title="أضف لقائمة التسوق">＋ قائمتي</button>
      </div>
    </div>
  </article>`;
}

function escapeHTML(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderCategories() {
  $('#categories-grid').innerHTML = CATEGORIES.map(c => `
    <button type="button" class="category-card ${activeCategory === c.id ? 'is-active' : ''}" data-category="${c.id}">
      <span class="category-img"><img src="${c.image}" alt="" loading="lazy" onerror="this.parentElement.classList.add('img-missing')" /></span><span class="category-name">${c.name}</span>
    </button>`).join('');
}

function renderChips() {
  const chips = [{ id: 'all', name: 'الكل' }, ...CATEGORIES];
  $('#filter-chips').innerHTML = chips.map(c => `
    <button type="button" class="chip ${activeCategory === c.id && !showFavouritesOnly ? 'is-active' : ''}" data-chip="${c.id}">${c.name}</button>`).join('')
    + `<button type="button" class="chip ${showFavouritesOnly ? 'is-active' : ''}" data-chip="favs">المفضلة</button>`;
}

function filteredProducts() {
  const list = products.filter(p => {
    if (showFavouritesOnly && !favourites.some(f => String(f) === String(p.id))) return false;
    if (!showFavouritesOnly && activeCategory !== 'all' && p.category !== activeCategory) return false;
    if (searchTerm) {
      const hay = `${p.name} ${p.description || ''} ${CATEGORY_NAME[p.category] || ''}`;
      const INTENTS = [
        [/فطار|فطور|سحور/, ['عيش','جبنة','بيض','لبن','زبادي']],
        [/حلو|حاجة حلوة|تحلية|كيك|بسكويت/, ['كيك','بسكويت','مانجو','عنب','تفاح']],
        [/تنظيف|نضافة|نظافة|غسيل/, ['مسحوق','كلور','مطهر','صابون','مناديل']],
        [/مشروب|عصير|حاجة ساقعة/, ['عصير','كولا','مياه','لبن بالشوكولاتة']],
        [/عشا|عشاء|أكلة سريعة|اكلة سريعة/, ['مكرونة','بيض','جبنة','عيش','طماطم']],
        [/صحي|دايت|رجيم/, ['زبادي','خيار','تفاح','صدور','جزر']],
      ];
      const intent = INTENTS.find(([re]) => re.test(searchTerm));
      const matched = hay.includes(searchTerm) || (intent && intent[1].some(w => p.name.includes(w)));
      if (!matched) return false;
    }
    return true;
  });
  const discountOf = p => p.oldPrice > p.price ? 1 - p.price / p.oldPrice : 0;
  if (sortMode === 'price-asc') list.sort((x, y) => x.price - y.price);
  else if (sortMode === 'price-desc') list.sort((x, y) => y.price - x.price);
  else if (sortMode === 'rating') list.sort((x, y) => y.rating - x.rating);
  else if (sortMode === 'discount') list.sort((x, y) => discountOf(y) - discountOf(x));
  return list;
}

function renderProducts() {
  const list = filteredProducts();
  $('#products-grid').innerHTML = list.slice(0, visibleCount).map(productCard).join('');
  $('#load-more-btn').hidden = list.length <= visibleCount;
  $('#load-more-btn').textContent = `عرض المزيد (${list.length - visibleCount} منتج باقي)`;
  const emptyBox = $('#empty-msg');
  emptyBox.hidden = list.length > 0;
  if (!list.length) {
    const alts = searchAlternatives(searchTerm);
    emptyBox.innerHTML = `<div class="empty-card">
      <strong>${searchTerm ? `«${escapeHTML(searchTerm)}» غير متوفر حاليًا` : 'مفيش منتجات مطابقة'}</strong>
      <p>بنعتذر لك، المنتج ده مش موجود عندنا دلوقتي، وهنوفره في أقرب وقت ممكن إن شاء الله.</p>
      ${alts.length ? `<p class="empty-alts-title">يمكن يعجبك من البدائل القريبة:</p>
      <div class="empty-alts">${alts.map(p => `<button type="button" class="list-chip" data-suggest="${p.id}">${escapeHTML(p.name)} — ${money(p.price)}</button>`).join('')}</div>` : ''}
      <button type="button" class="btn btn-outline-dark" id="empty-clear">مسح البحث والفلاتر</button>
    </div>`;
    emptyBox.querySelector('#empty-clear')?.addEventListener('click', clearSearchAndFilters);
  }
  $('#shop-subtitle').textContent = showFavouritesOnly
    ? 'منتجاتك المفضلة المحفوظة'
    : 'منتجات بشارة ثقة «مضمون» وسعر واضح من غير مفاجآت';
}

function renderDeals() {
  const deals = products
    .filter(p => p.oldPrice > p.price)
    .sort((a, b) => (1 - b.price / b.oldPrice) - (1 - a.price / a.oldPrice))
    .slice(0, 8);
  $('#deals-row').innerHTML = deals.map(productCard).join('');
}

function renderCounts() {
  const cartCount = Object.values(cart).reduce((s, q) => s + q, 0);
  $('#cart-count').textContent = cartCount;
  $('#fav-count').textContent = favourites.length;
}

let lastRemovedCartItem = null;
let cartUndoTimer = null;
function renderCart() {
  const entries = Object.entries(cart).filter(([, q]) => q > 0);
  const box = $('#cart-items');
  if (!entries.length) {
    box.innerHTML = '<div class="cart-empty">' + ICONS.cart + '<p>سلتك فاضية لسه.<br />ضيف منتجات من عروض اليوم.</p></div>';
  } else {
    box.innerHTML = entries.map(([id, qty]) => {
      const p = byId(id);
      if (!p) return '';
      const stock = Number(p.stock ?? 50);
      const stockHtml = stock <= 0
        ? '<span class="cart-stock out">غير متوفر في المخزون حاليًا</span>'
        : stock <= 20
          ? `<span class="cart-stock low">متوفر — باقي ${stock} بس</span>`
          : '<span class="cart-stock">متوفر في المخزون</span>';
      return `
      <div class="cart-item">
        <span class="thumb">${productImage(p, 'thumb-img')}</span>
        <div class="cart-item-main">
          <strong class="cart-item-name">${escapeHTML(p.name)}</strong>
          <span class="cart-item-meta">${escapeHTML(CATEGORY_NAME[p.category] || '')}${p.unit ? ' • ' + escapeHTML(p.unit) : ''}</span>
          ${stockHtml}
          <span class="cart-price-row"><span class="unit-price">سعر الوحدة ${money(p.price)}</span><span class="line-total">الإجمالي ${money(p.price * qty)}</span></span>
        </div>
        <div class="cart-item-side">
          <div class="qty-controls">
            <button type="button" data-qty="${p.id}|1" aria-label="زيادة" ${qty >= stock ? 'disabled' : ''}>+</button>
            <strong aria-label="الكمية">${qty}</strong>
            <button type="button" data-qty="${p.id}|-1" aria-label="تقليل">−</button>
          </div>
          <button class="remove-btn" type="button" data-remove="${p.id}" aria-label="حذف ${escapeHTML(p.name)} من السلة" title="حذف">${ICONS.trash}</button>
        </div>
      </div>`;
    }).join('');
  }
  const t = cartTotals();
  $('#cart-subtotal').textContent = money(t.subtotal);
  const discountLine = $('#cart-discount-line');
  if (discountLine) {
    discountLine.hidden = !(t.couponDiscount > 0);
    $('#cart-discount').textContent = '-' + money(t.couponDiscount);
  }
  $('#cart-delivery').textContent = t.delivery === 0 && t.subtotal > 0 ? 'مجاني' : money(t.delivery);
  $('#cart-total').textContent = money(t.total);
  $('#cart-savings-line').hidden = t.savings <= 0;
  $('#cart-savings').textContent = money(t.savings);
  $('#points-line').textContent = t.subtotal > 0
    ? `هتكسب ${Math.floor(t.total / 10)} نقطة ولاء من الطلب ده${loyaltyPoints ? ` • رصيدك الحالي ${loyaltyPoints} نقطة` : ''}`
    : (loyaltyPoints ? `رصيد نقاط الولاء: ${loyaltyPoints} نقطة` : '');
  const ship = $('#ship-progress');
  if (ship) {
    const afterDiscount = Math.max(0, t.subtotal - (t.couponDiscount || 0));
    ship.hidden = t.subtotal <= 0;
    const pct = Math.min(100, Math.round(afterDiscount / 300 * 100));
    $('#ship-bar-fill').style.width = pct + '%';
    $('#ship-progress-text').textContent = afterDiscount >= 300
      ? 'مبروك، التوصيل بقى مجاني لطلبك'
      : `فاضل ${money(300 - afterDiscount)} وتوصيلك يبقى مجاني`;
  }
  renderCartSuggestions();
  renderCounts();
}

function renderAccount() {
  $('#account-label').textContent = currentUser ? currentUser.name.split(' ')[0] : 'تسجيل الدخول';
}

function cartTotals() {
  const entries = Object.entries(cart).filter(([, q]) => q > 0);
  const subtotal = entries.reduce((s, [id, q]) => s + (byId(id)?.price || 0) * q, 0);
  const offerSavings = entries.reduce((s, [id, q]) => {
    const p = byId(id);
    return s + (p && p.oldPrice > p.price ? (p.oldPrice - p.price) * q : 0);
  }, 0);
  const couponDiscount = appliedCoupon === 'MADMOON10' ? Math.round(subtotal * 0.10 * 100) / 100 : 0;
  const delivery = subtotal === 0 ? 0 : ((subtotal - couponDiscount) >= 300 ? 0 : 25);
  return { subtotal, couponDiscount, delivery, total: subtotal - couponDiscount + delivery,
           savings: offerSavings + couponDiscount };
}

function renderAll() {
  renderCategories();
  renderChips();
  renderDeals();
  renderProducts();
  renderRecommended();
  renderRecently();
  renderLists();
  renderCompareBar();
  renderCart();
  renderAccount();
}

/* ============ السلة والمفضلة ============ */
function addToCart(id, qty = 1, silent = false) {
  const product = byId(id);
  const stock = product ? Number(product.stock ?? 50) : 50;
  if (qty > 0 && stock <= 0) { toast('المنتج ده غير متوفر في المخزون حاليًا'); return; }
  cart[id] = Math.min(stock, (cart[id] || 0) + qty);
  if (cart[id] <= 0) delete cart[id];
  saveJSON('madmoon_cart', cart);
  renderCart();
  renderRecommended();
  if (!silent) toast('', byId(id) || { name: 'المنتج', price: 0 });
}

function toggleFavourite(id) {
  const idx = favourites.findIndex(f => String(f) === String(id));
  if (idx >= 0) { favourites.splice(idx, 1); toast('اتشالت من المفضلة'); }
  else { favourites.push(isNaN(Number(id)) ? id : Number(id)); toast('اتضافت للمفضلة'); }
  saveJSON('madmoon_favs', favourites);
  renderChips(); renderDeals(); renderProducts(); renderRecommended(); renderCounts();
}

function openCart() {
  renderCart();
  $('#cart-drawer').classList.add('open');
  $('#cart-drawer').setAttribute('aria-hidden', 'false');
  $('#overlay').hidden = false;
  document.body.classList.add('cart-open');
  $('#cart-close').focus();
}
function closeCart() {
  $('#cart-drawer').classList.remove('open');
  $('#cart-drawer').setAttribute('aria-hidden', 'true');
  $('#overlay').hidden = true;
  document.body.classList.remove('cart-open');
}

/* ============ العدّاد ============ */
function tickCountdown() {
  const now = new Date();
  const end = new Date(now); end.setHours(23, 59, 59, 999);
  const diff = Math.max(0, end - now);
  const h = String(Math.floor(diff / 3.6e6)).padStart(2, '0');
  const m = String(Math.floor(diff % 3.6e6 / 6e4)).padStart(2, '0');
  const s = String(Math.floor(diff % 6e4 / 1e3)).padStart(2, '0');
  $('#countdown').textContent = `${h}:${m}:${s}`;
}
setInterval(tickCountdown, 1000);

/* ============ التقرير ============ */
const STATUS_AR = {
  'Under Review': 'قيد المراجعة',
  'Approved': 'تم القبول — جارٍ الاستبدال',
  'Rejected': 'تم الرفض',
  'Resolved': 'تم الحل وإغلاق التذكرة',
};

function showTicket(ticket, status) {
  $('#ticket-box').hidden = false;
  $('#ticket-code').textContent = ticket;
  $('#ticket-status').textContent = STATUS_AR[status] || status || 'قيد المراجعة';
  $('#status-ticket').value = ticket;
  const steps = document.querySelectorAll('#tracker li');
  steps.forEach((li, i) => {
    li.className = i === 0 ? 'done' : i === 1 ? 'current' : '';
    if ((status === 'Approved' || status === 'Resolved') && i <= 2) li.className = 'done';
    if (status === 'Resolved') li.className = 'done';
  });
  saveJSON('madmoon_last_ticket', { ticket, status });
}

async function submitReport(event) {
  event.preventDefault();
  const form = event.target;
  const errorBox = $('#report-error');
  const btn = $('#report-submit');
  errorBox.hidden = true;
  btn.disabled = true;
  btn.textContent = 'جارٍ الإرسال…';
  try {
    const res = await fetch('Software/report.php', { method: 'POST', body: new FormData(form) });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) throw new Error(data?.error || 'server');
    showTicket(data.ticket, data.status);
    toast(`تم استلام تقريرك، رقم التذكرة ${data.ticket}`);
    form.reset();
    $('#upload-label').textContent = 'ارفع صورة كدليل (اختياري) — JPG أو PNG لحد 5 ميجا';
    document.querySelector('.report-status').scrollIntoView({ behavior: 'smooth', block: 'center' });
  } catch (err) {
    errorBox.textContent = err.message && err.message !== 'server' && err.message !== 'Failed to fetch'
      ? err.message
      : 'ما قدرناش نبعت التقرير دلوقتي. اتأكد إن السيرفر شغال (Apache وMySQL في XAMPP) وجرّب تاني.';
    errorBox.hidden = false;
  } finally {
    btn.disabled = false;
    btn.textContent = 'إرسال التقرير';
  }
}

async function checkStatus(event) {
  event.preventDefault();
  const ticket = $('#status-ticket').value.trim();
  const errorBox = $('#status-error');
  errorBox.hidden = true;
  if (!ticket) return;
  try {
    const res = await fetch(`Software/report.php?action=status&ticket=${encodeURIComponent(ticket)}`);
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) throw new Error(data?.error || 'server');
    showTicket(data.ticket, data.status);
    toast(`حالة التذكرة ${data.ticket}: ${STATUS_AR[data.status] || data.status}`);
  } catch (err) {
    errorBox.textContent = err.message && err.message !== 'server' && err.message !== 'Failed to fetch'
      ? err.message
      : 'ما قدرناش نستعلم عن التذكرة دلوقتي. اتأكد من الرقم وإن السيرفر شغال.';
    errorBox.hidden = false;
  }
}

/* ============ الحساب ============ */
let authMode = 'login';

function setAuthMode(mode) {
  authMode = mode;
  $('#login-view').hidden = mode !== 'login';
  $('#register-view').hidden = mode !== 'register';
}

async function loadAccountDashboard() {
  $('#welcome-msg').textContent = `أهلًا بيك يا ${currentUser.name}`;
  $('#account-points').textContent = `رصيد نقاط الولاء: ${loyaltyPoints} نقطة (كل 10 جنيه في طلبك = نقطة)`;
  const favItems = favourites.map(id => byId(id)).filter(Boolean);
  $('#account-favs').innerHTML = favItems.length
    ? favItems.map(p => `<span class="list-chip">${escapeHTML(p.name)} — ${money(p.price)}</span>`).join('')
    : '<span class="muted">مفيش مفضلة لسه، دوس قلب على أي منتج يعجبك.</span>';
  const box = $('#my-orders');
  box.innerHTML = '<p class="muted">جارٍ تحميل طلباتك…</p>';
  try {
    const res = await fetch('Software/orders.php?action=my_orders');
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) throw new Error(data?.error || 'server');
    if (!data.orders.length) {
      box.innerHTML = '<p class="muted">مفيش طلبات سابقة لسه. أول طلب ليك هيظهر هنا وتقدر تعيد طلبه بضغطة.</p>';
      return;
    }
    box.innerHTML = data.orders.map(order => `
      <div class="order-card">
        <div class="order-card-head"><span>${escapeHTML(order.order_code)}</span>
        <span class="status-pill">${ORDER_STATUS_AR[order.status] || order.status}</span>
        <span>${money(order.total)}</span></div>
        <p class="muted small">${(order.items || []).map(i => `${escapeHTML(i.name)} × ${i.qty}`).join('، ')}</p>
        <button class="btn btn-outline-dark" type="button" data-reorder='${escapeHTML(JSON.stringify(order.items || []))}'>إعادة الطلب</button>
        <button class="btn btn-primary" type="button" data-track-code="${escapeHTML(order.order_code)}">تتبع</button>
      </div>`).join('');
  } catch {
    box.innerHTML = '<p class="muted">ما قدرناش نحمل طلباتك دلوقتي، اتأكد إن السيرفر شغال وجرّب تاني.</p>';
  }
}

function openAuth() {
  $('#auth-modal').hidden = false;
  const logged = !!currentUser;
  $('#auth-views').hidden = logged;
  $('#auth-logged').hidden = !logged;
  if (logged) loadAccountDashboard();
  else setAuthMode(authMode);
}
function closeAuth() { $('#auth-modal').hidden = true; }

async function authRequest(payload) {
  const res = await fetch('Software/auth.php', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) throw new Error(data?.error || 'server');
  return data.user;
}

function authDone(user) {
  currentUser = user;
  saveJSON('madmoon_user', currentUser);
  renderAccount();
  openAuth();
  toast(`أهلًا بيك يا ${currentUser.name.split(' ')[0]} في مضمون`, null, true);
}

async function submitLogin(event) {
  event.preventDefault();
  const identifier = $('#login-identifier').value.trim();
  const password = $('#login-password').value;
  let ok = fieldError('login-identifier-error', identifier ? '' : 'اكتب بريدك الإلكتروني أو رقم هاتفك');
  ok = fieldError('login-password-error', password ? '' : 'اكتب كلمة المرور') && ok;
  if (!ok) return;
  const btn = $('#login-submit');
  const errorBox = $('#login-error');
  errorBox.hidden = true;
  btn.disabled = true;
  try {
    authDone(await authRequest({ action: 'login', email: identifier, password }));
  } catch (err) {
    errorBox.textContent = err.message && err.message !== 'server' && err.message !== 'Failed to fetch'
      ? err.message : 'ما قدرناش نكمل دلوقتي. اتأكد إن السيرفر شغال (Apache وMySQL في XAMPP) وجرّب تاني.';
    errorBox.hidden = false;
  } finally { btn.disabled = false; }
}

async function submitRegister(event) {
  event.preventDefault();
  const name = $('#register-name').value.trim();
  const email = $('#register-email').value.trim();
  const phone = $('#register-phone').value.trim();
  const password = $('#register-password').value;
  const confirm = $('#register-confirm').value;
  let ok = fieldError('register-name-error', name.length >= 2 ? '' : 'اكتب اسمك بالكامل');
  ok = fieldError('register-email-error', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'اكتب إيميل صحيح، مثال: name@mail.com') && ok;
  ok = fieldError('register-phone-error', !phone || /^01\d{9}$/.test(phone) ? '' : 'رقم الهاتف لازم يكون 11 رقم ويبدأ بـ01') && ok;
  ok = fieldError('register-password-error', password.length >= 6 ? '' : 'كلمة المرور لازم تكون 6 حروف على الأقل') && ok;
  ok = fieldError('register-confirm-error', confirm === password ? '' : 'تأكيد كلمة المرور مش مطابق') && ok;
  if (!ok) return;
  const btn = $('#register-submit');
  const errorBox = $('#register-error');
  errorBox.hidden = true;
  btn.disabled = true;
  try {
    authDone(await authRequest({ action: 'register', name, email, phone, password }));
  } catch (err) {
    errorBox.textContent = err.message && err.message !== 'server' && err.message !== 'Failed to fetch'
      ? err.message : 'ما قدرناش نعمل الحساب دلوقتي. اتأكد إن السيرفر شغال (Apache وMySQL في XAMPP) وجرّب تاني.';
    errorBox.hidden = false;
  } finally { btn.disabled = false; }
}

async function logout() {
  try { await fetch('Software/auth.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'logout' }) }); } catch { /* تجاهل */ }
  currentUser = null;
  localStorage.removeItem('madmoon_user');
  renderAccount();
  closeAuth();
  toast('تم تسجيل الخروج، نشوفك قريب');
}

/* ============ شات مساعد التسوق ============ */
let chatOpened = false;
let chatHistory = loadJSON('madmoon_chat_history', []);
if (!Array.isArray(chatHistory)) chatHistory = [];
chatHistory = chatHistory.filter(m => m && (m.role === 'user' || m.role === 'model') && m.text).slice(-30);

function saveChatHistory() { saveJSON('madmoon_chat_history', chatHistory.slice(-30)); }

/* عرض آمن ومنظم لردود المساعد: فقرات وقوائم وجداول بسيطة */
function renderChatMarkdown(text) {
  const lines = String(text || '').split(/\r?\n/);
  let html = '', listType = null, tableRows = [];
  const inline = value => escapeHTML(value)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
  const closeList = () => { if (listType) { html += `</${listType}>`; listType = null; } };
  const flushTable = () => {
    if (!tableRows.length) return;
    const rows = tableRows.filter(r => !/^\|?[\s:|-]+\|?$/.test(r));
    if (rows.length) {
      html += '<table>' + rows.map((row, i) => {
        const cells = row.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
        const tag = i === 0 ? 'th' : 'td';
        return '<tr>' + cells.map(c => `<${tag}>${inline(c)}</${tag}>`).join('') + '</tr>';
      }).join('') + '</table>';
    }
    tableRows = [];
  };
  lines.forEach(raw => {
    const line = raw.trim();
    if (line.startsWith('|') && line.includes('|', 1)) { closeList(); tableRows.push(line); return; }
    flushTable();
    if (!line) { closeList(); return; }
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    const numbered = line.match(/^\d+[.)]\s+(.*)$/);
    if (bullet || numbered) {
      const type = bullet ? 'ul' : 'ol';
      if (listType !== type) { closeList(); html += `<${type}>`; listType = type; }
      html += `<li>${inline((bullet || numbered)[1])}</li>`;
      return;
    }
    closeList();
    html += `<p>${inline(line.replace(/^#{1,4}\s*/, ''))}</p>`;
  });
  flushTable(); closeList();
  return html || '<p></p>';
}

function addMessage(text, who = 'bot', suggested = [], options = {}) {
  const box = $('#chat-messages');
  const div = document.createElement('div');
  div.className = `msg ${who}${options.error ? ' msg-error' : ''}`;
  const body = document.createElement('div');
  body.className = 'msg-body';
  if (options.typing) {
    body.innerHTML = '<span class="typing-dots" aria-label="المساعد بيفكر"><i></i><i></i><i></i></span>';
  } else if (who === 'bot') {
    body.innerHTML = renderChatMarkdown(text);
  } else {
    body.textContent = text;
  }
  div.appendChild(body);
  if (options.modeNote) {
    const note = document.createElement('small');
    note.className = 'msg-mode';
    note.textContent = options.modeNote;
    div.appendChild(note);
  }
  if (options.retryMessage) {
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'chat-retry';
    retry.textContent = 'إعادة المحاولة';
    retry.addEventListener('click', () => { div.remove(); sendChat(options.retryMessage, { isRetry: true }); });
    div.appendChild(retry);
  }
  if (suggested.length) {
    const wrap = document.createElement('div');
    wrap.className = 'msg-products';
    suggested.forEach(p => {
      const row = document.createElement('div');
      row.className = 'msg-product';
      row.innerHTML = `<span class="msg-product-info">${p.image ? `<img class="msg-thumb" src="${escapeHTML(p.image)}" alt="" onerror="this.remove()" />` : ''}${escapeHTML(p.name)} — <strong>${money(p.price)}</strong></span>
        <button type="button" data-chat-add="${p.id}">أضف للسلة</button>`;
      wrap.appendChild(row);
    });
    if (suggested.length > 1) {
      const all = document.createElement('button');
      all.type = 'button';
      all.className = 'btn btn-primary';
      all.style.padding = '9px 16px';
      all.textContent = `أضف الكل للسلة (${money(suggested.reduce((s, p) => s + Number(p.price), 0))})`;
      all.addEventListener('click', () => {
        suggested.forEach(p => addToCart(p.id, 1, true));
        toast('اتضافت القايمة كلها للسلة');
        openCart();
      });
      wrap.appendChild(all);
    }
    div.appendChild(wrap);
  }
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return div;
}

/* عرض تدريجي أنيق للرد بعد وصوله (بديل آمن عن streaming الخام من PHP) */
function revealMessage(div, text) {
  const body = div.querySelector('.msg-body');
  if (!body || window.__MADMOON_TEST__) { if (body) body.innerHTML = renderChatMarkdown(text); return; }
  const words = String(text).split(/(\s+)/);
  let shown = '', index = 0;
  const step = () => {
    shown += words.slice(index, index + 6).join('');
    index += 6;
    body.innerHTML = renderChatMarkdown(shown);
    const box = $('#chat-messages'); box.scrollTop = box.scrollHeight;
    if (index < words.length) setTimeout(step, 24);
  };
  step();
}

function restoreChatHistory() {
  const box = $('#chat-messages');
  box.innerHTML = '';
  if (!chatHistory.length) {
    addMessage('أهلًا بيك في مضمون، أنا مساعد التسوق الذكي.\nاسألني عن أي حاجة، أو قولّي عايز تطبخ إيه، أو ميزانيتك كام، وأنا أجهز لك الطلب.');
    return;
  }
  chatHistory.forEach(m => addMessage(m.text, m.role === 'user' ? 'user' : 'bot'));
}

function openChat() {
  $('#chat-panel').classList.add('open');
  $('#chat-panel').setAttribute('aria-hidden', 'false');
  if (!chatOpened) {
    chatOpened = true;
    restoreChatHistory();
    const sug = $('#chat-suggestions');
    if (sug) sug.hidden = chatHistory.length > 0;
  }
  $('#chat-input').focus();
}
function closeChat() {
  $('#chat-panel').classList.remove('open');
  $('#chat-panel').setAttribute('aria-hidden', 'true');
}
function newChat() {
  chatHistory = [];
  saveChatHistory();
  restoreChatHistory();
  const sug = $('#chat-suggestions');
  if (sug) sug.hidden = false;
  $('#chat-input').focus();
}

/* رد محلي احتياطي لو الباك إند مش متاح خالص */
function localChatFallback(message) {
  const text = message.toLowerCase();
  const pick = names => names.map(n => products.find(p => p.name.includes(n))).filter(Boolean);
  const mentioned = products.filter(p =>
    p.name.split(/\s+/).some(w => w.length > 2 && text.includes(w)) || text.includes(p.name));
  if (/سعر|بكام|كام تمن|تمن/.test(text) && mentioned.length) {
    const p = mentioned[0];
    return { reply: `${p.name} (${p.unit}) سعره ${money(p.price)}${p.oldPrice > p.price ? ` بدل ${money(p.oldPrice)} في عرض اليوم` : ''}، و${p.stock > 20 ? 'متوفر في المخزون' : `باقي منه ${p.stock} بس`}.`, products: [p] };
  }
  if (/مخزون|متوفر|موجود|خلص/.test(text) && mentioned.length) {
    const p = mentioned[0];
    return { reply: p.stock > 0 ? `أيوه، ${p.name} متوفر دلوقتي${p.stock <= 20 ? ` بس باقي ${p.stock} بس، الحق قبل ما يخلص` : ''} وسعره ${money(p.price)}.` : `${p.name} خلص من المخزون حاليًا، وهنوفره قريب.`, products: [p] };
  }
  if (/توصيل|شحن|بيوصل|مدة/.test(text)) {
    return { reply: 'التوصيل مجاني للطلبات اللي فوق 300 ج.م بعد الخصم، وغير كده رسوم التوصيل 25 ج.م، والدفع عند الاستلام. بنوصل يوميًا من 8 صباحًا لحد 12 منتصف الليل.', products: [] };
  }
  if (/كوبون|خصم|عرض/.test(text)) {
    const deals = [...products].filter(p => p.oldPrice > p.price)
      .sort((a, b) => (1 - b.price / b.oldPrice) - (1 - a.price / a.oldPrice)).slice(0, 4);
    return { reply: 'عندك كوبون MADMOON10 بيديك خصم 10% في السلة، ودي أقوى عروض اليوم:', products: deals };
  }
  if (/نقاط|ولاء/.test(text)) {
    return { reply: `نقاط الولاء بتتحسب نقطة لكل 10 ج.م في طلبك وبتتسجل مع كل طلب. رصيدك الحالي ${loyaltyPoints} نقطة.`, products: [] };
  }
  if (/شكرا|تسلم|ممتاز/.test(text)) {
    return { reply: 'العفو، ده واجبنا في مضمون. لو محتاج أي حاجة تانية في طلباتك أنا موجود.', products: [] };
  }
  if (/سلام|اهلا|أهلا|مرحبا|صباح|مساء/.test(text)) {
    return { reply: 'أهلًا بيك في مضمون. قولّي عايز تطبخ إيه، أو ميزانيتك كام، أو بتدور على منتج معين، أو اسألني عن سعر ومخزون أي منتج.', products: [] };
  }
  if (text.includes('بشاميل') || text.includes('مكرونة')) {
    const items = pick(['مكرونة', 'لبن', 'دقيق', 'سمن', 'جبنة']);
    return { reply: 'تمام! دي مقادير المكرونة بالبشاميل من منتجات مضمون، تقدر تضيفها كلها للسلة بضغطة واحدة', products: items };
  }
  const budgetMatch = text.match(/(\d{2,5})/);
  if (text.includes('ميزانية') || text.includes('جنيه') || budgetMatch) {
    const budget = budgetMatch ? Number(budgetMatch[1]) : 500;
    const peopleMatch = text.match(/(\d+)\s*(أفراد|افراد|أشخاص|اشخاص|فرد)/);
    const { plan, total } = planBudget(budget, peopleMatch ? Number(peopleMatch[1]) : 4);
    return { reply: `رتبت لك سلة متوازنة من كل التصنيفات بحوالي ${money(total)} من ميزانية ${money(budget)}`, products: plan.map(x => x.product) };
  }
  if (text.includes('مشكلة') || text.includes('تقرير') || text.includes('بايظ') || text.includes('بلغ')) {
    return { reply: 'حقك مضمون معانا روح لمركز التقارير تحت، اكتب اسم المنتج والمشكلة وارفع صورة، وهتاخد رقم تذكرة للمتابعة فورًا.', products: [] };
  }
  if (mentioned.length) return { reply: 'لقيت لك المنتجات دي بشارة مضمون', products: mentioned.slice(0, 4) };
  const alts = searchAlternatives(message.trim(), 3);
  return { reply: 'المنتج أو الطلب ده مش واضح عندي في كتالوج مضمون الحالي، ومش هقدر أخترع معلومة مش عندي. جرّب اسم منتج من المتجر أو اسألني عن وصفة وميزانية وعروض، ودي بدائل قريبة ممكن تناسبك:', products: alts };
}

async function sendChat(message, options = {}) {
  const _sug = $('#chat-suggestions'); if (_sug) _sug.hidden = true;
  if (!options.isRetry) {
    addMessage(message, 'user');
    chatHistory.push({ role: 'user', text: message });
    saveChatHistory();
  }
  const typing = addMessage('', 'bot', [], { typing: true });
  try {
    const res = await fetch('Software/ai_chat.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        history: chatHistory.slice(0, -1).slice(-12),
        cart: Object.entries(cart).map(([id, qty]) => ({ id: Number(id), qty })),
      }),
    });
    const data = await res.json().catch(() => null);
    typing.remove();
    if (!data) throw new Error('المساعد ما ردش بصيغة مفهومة. جرّب تاني.');
    if (!res.ok || !data.ok) {
      /* خطأ Gemini/الاتصال يظهر بوضوح مع إعادة محاولة، من غير رد وهمي */
      addMessage(data.error || 'حصلت مشكلة في الاتصال بالمساعد الذكي. جرّب تاني بعد شوية.',
        'bot', [], { error: true, retryMessage: message });
      return;
    }
    const suggested = (data.products || []).map(p => byId(p.id) || p);
    const modeNote = data.mode === 'demo'
      ? 'وضع محلي: الرد من بيانات المتجر فقط، لأن مفتاح Gemini مش مفعّل.'
      : '';
    const div = addMessage('', 'bot', suggested, { modeNote });
    revealMessage(div, data.reply);
    chatHistory.push({ role: 'model', text: data.reply });
    saveChatHistory();
  } catch (err) {
    typing.remove();
    /* الباك إند مش متاح أصلًا: رد محلي لبيانات المتجر الأساسية مع تصريح */
    const local = localChatFallback(message);
    addMessage(local.reply, 'bot', local.products,
      { modeNote: 'تعذر الوصول للباك إند، فده رد محلي من بيانات المتجر الأساسية.' });
    chatHistory.push({ role: 'model', text: local.reply });
    saveChatHistory();
  }
}

/* ============ مميزات ذكية v4 ============ */
const COMPLEMENTS = {
  dairy: ['bakery', 'drinks'], bakery: ['dairy', 'drinks'], meat: ['produce', 'bakery'],
  produce: ['meat', 'dairy'], drinks: ['bakery', 'dairy'], cleaning: ['cleaning'],
};

function recommendedProducts(limit = 8) {
  const inCart = new Set(Object.keys(cart));
  const seedCats = new Set();
  Object.keys(cart).forEach(id => { const p = byId(id); if (p) seedCats.add(p.category); });
  favourites.forEach(id => { const p = byId(id); if (p) seedCats.add(p.category); });
  if (lastCategory) seedCats.add(lastCategory);
  const wanted = new Set();
  seedCats.forEach(c => (COMPLEMENTS[c] || []).forEach(x => wanted.add(x)));
  const scored = products
    .filter(p => !inCart.has(String(p.id)))
    .map(p => {
      let score = p.rating;
      if (wanted.has(p.category)) score += 3;
      if (seedCats.has(p.category)) score += 1.5;
      if (p.oldPrice > p.price) score += 1;
      if (favourites.some(f => String(f) === String(p.id))) score += 2;
      return { p, score };
    })
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map(x => x.p);
}

function renderRecommended() {
  const row = $('#recommended-row');
  if (!row) return;
  row.innerHTML = recommendedProducts().map(productCard).join('');
}

function renderRecently() {
  const items = recentlyViewed.map(id => byId(id)).filter(Boolean);
  $('#recently').hidden = !items.length;
  $('#recently-row').innerHTML = items.map(productCard).join('');
}

/* اقتراحات مكملة حقيقية: قواعد تكامل بالاسم، مش عشوائي */
const PAIR_RULES = [
  [/زبادي|رايب/, ['موز','مانجو','عنب','تفاح','عيش بلدي']],
  [/لبن(?! بالشوكولاتة)/, ['بقسماط','كرواسون','شاي','قهوة','كيك']],
  [/جبنة|قريش|رومي|موزاريلا/, ['عيش بلدي','توست','خيار','طماطم']],
  [/بيض/, ['عيش بلدي','جبنة قريش','لبن بلدي']],
  [/عيش|توست|فينو/, ['جبنة قريش','بيض أحمر','زبادي بلدي']],
  [/مكرونة/, ['موزاريلا','كريمة طبخ','لحم مفروم','طماطم']],
  [/لحم|كفتة|برجر|سجق|كبدة|ريش/, ['عيش بلدي','طماطم','بصل','بطاطس']],
  [/دجاج|أوراك|صدور/, ['أرز مصري','بطاطس','ليمون']],
  [/أرز/, ['صدور دجاج','لحم بقري','جزر']],
  [/طماطم|خيار/, ['جبنة قريش','عيش بلدي','ليمون']],
  [/بطاطس/, ['كفتة','صدور دجاج','لحم مفروم']],
  [/قهوة/, ['سكر أبيض','بسكويت','لبن بلدي']],
  [/شاي/, ['سكر أبيض','بسكويت','كيك فانيليا']],
  [/كيك|بسكويت|كرواسون|باتيه/, ['شاي أسود','قهوة عربي','لبن بلدي']],
  [/عصير|كولا|مشروب غازي/, ['كيك فانيليا','بسكويت شاي']],
  [/مسحوق غسيل/, ['مطهر أرضيات','كلور']],
  [/صابون سائل/, ['مناديل ورقية','كلور']],
  [/كلور|مطهر/, ['مناديل ورقية','صابون سائل']],
  [/سكر/, ['شاي أسود','قهوة عربي']],
  [/دقيق/, ['بيض أحمر','لبن بلدي','زبدة بلدي','سكر أبيض']],
  [/سمن|زبدة/, ['دقيق أبيض','بيض أحمر']],
  [/موز|مانجو|برتقال|تفاح|عنب/, ['زبادي بلدي','عصير']],
  [/بصل|ثوم/, ['طماطم بلدي','بطاطس تحمير']],
  [/ليمون/, ['صدور دجاج','خيار بلدي']],
];
function cartComplements(limit = 3) {
  const cartItems = Object.keys(cart).map(id => byId(id)).filter(Boolean);
  const inCart = new Set(Object.keys(cart).map(String));
  const found = new Map();
  cartItems.forEach(item => {
    PAIR_RULES.forEach(([pattern, wants]) => {
      if (!pattern.test(item.name)) return;
      wants.forEach(want => {
        const cand = products.find(p => p.name.includes(want) && !inCart.has(String(p.id)) && (p.stock === undefined || p.stock > 0));
        if (cand && !found.has(String(cand.id))) found.set(String(cand.id), { product: cand, reason: `بيكمل مع ${item.name}` });
      });
    });
  });
  return [...found.values()].slice(0, limit);
}
function renderCartSuggestions() {
  const box = $('#cart-suggest');
  if (!box) return;
  const suggestions = cartComplements(3);
  box.hidden = !suggestions.length;
  $('#cart-suggest-items').innerHTML = suggestions.map(({ product: p, reason }) => `
    <div class="suggest-row">
      ${p.image ? `<img src="${escapeHTML(p.image)}" alt="" loading="lazy" onerror="this.remove()" />` : ''}
      <span>${escapeHTML(p.name)}<br /><small>${money(p.price)} • ${escapeHTML(reason)}</small></span>
      <button type="button" data-add="${p.id}">أضف</button>
    </div>`).join('');
}

/* قائمة التسوق الذكية */
function renderLists() {
  const wrap = $('#lists-wrap');
  if (!wrap) return;
  if (!shoppingLists.length) {
    wrap.innerHTML = '<p class="muted">مفيش قوائم لسه. أنشئ قائمة من مفضلتك أو ضيف منتجات بزر «+ قائمتي».</p>';
    return;
  }
  wrap.innerHTML = shoppingLists.map((list, i) => {
    const items = list.items.map(id => byId(id)).filter(Boolean);
    const total = items.reduce((s, p) => s + p.price, 0);
    return `<div class="list-card">
      <div class="list-card-head"><strong>${escapeHTML(list.name)}</strong><span>${items.length} منتج • ${money(total)}</span></div>
      <div class="list-items">${items.map(p => `<span class="list-chip">${escapeHTML(p.name)} <button type="button" data-list-remove="${i}|${p.id}" aria-label="حذف من القائمة">✕</button></span>`).join('') || '<span class="muted">القائمة فاضية</span>'}</div>
      <button class="btn btn-primary" type="button" data-list-addall="${i}" ${items.length ? '' : 'disabled'}>أضف الكل للسلة</button>
      <button class="btn btn-outline-dark" type="button" data-list-delete="${i}">حذف القائمة</button>
    </div>`;
  }).join('');
}

function addToSmartList(id) {
  if (!shoppingLists.length) shoppingLists.push({ name: 'قائمتي', items: [] });
  const list = shoppingLists[0];
  if (!list.items.some(x => String(x) === String(id))) list.items.push(isNaN(Number(id)) ? id : Number(id));
  saveJSON('madmoon_lists', shoppingLists);
  renderLists();
  toast(`اتضافت «${byId(id)?.name || 'المنتج'}» لقائمة التسوق`);
}

/* مقارنة المنتجات */
function toggleCompare(id) {
  const idx = compareIds.findIndex(c => String(c) === String(id));
  if (idx >= 0) compareIds.splice(idx, 1);
  else {
    if (compareIds.length >= 3) { toast('تقدر تقارن 3 منتجات بالكتير، شيل واحد الأول'); return; }
    compareIds.push(isNaN(Number(id)) ? id : Number(id));
  }
  saveJSON('madmoon_compare', compareIds);
  renderCompareBar();
  renderProducts(); renderDeals(); renderRecommended();
}

function renderCompareBar() {
  const bar = $('#compare-bar');
  if (!bar) return;
  bar.hidden = compareIds.length < 2;
  $('#compare-bar-text').textContent = `مختار ${compareIds.length} منتجات للمقارنة`;
}

function unitAmount(p) {
  const m = String(p.unit || '').match(/([\d.]+)\s*(كجم|جم|لتر|مل|بيضة|قطع|أرغفة|علب)/);
  if (!m) return null;
  let amount = Number(m[1]);
  if (m[2] === 'كجم' || m[2] === 'لتر') amount *= 1000;
  return amount > 0 ? amount : null;
}

function openCompare() {
  const items = compareIds.map(id => byId(id)).filter(Boolean);
  if (items.length < 2) return;
  const row = (label, fn) => `<tr><th>${label}</th>${items.map(p => `<td>${fn(p)}</td>`).join('')}</tr>`;
  $('#compare-content').innerHTML = `<table class="compare-table">
    <tr><th></th>${items.map(p => `<td>${p.image ? `<img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" onerror="this.remove()" />` : ''}<br /><strong>${escapeHTML(p.name)}</strong></td>`).join('')}</tr>
    ${row('السعر', p => `<strong>${money(p.price)}</strong>${p.oldPrice > p.price ? `<br /><s>${money(p.oldPrice)}</s>` : ''}`)}
    ${row('الوزن / الحجم', p => escapeHTML(p.unit || '—'))}
    ${row('السعر للوحدة', p => { const a = unitAmount(p); return a ? money(Math.round(p.price / a * 100 * 100) / 100) + ' لكل 100' : '—'; })}
    ${row('التقييم', p => `${p.rating} / 5`)}
    ${row('الخصم', p => p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) + '%' : 'بدون خصم')}
    ${row('المخزون', p => p.stock > 20 ? 'متوفر' : `باقي ${p.stock}`)}
    ${row('', p => `<button class="add-btn" type="button" data-add="${p.id}">أضف للسلة</button>`)}
  </table>`;
  $('#compare-modal').hidden = false;
}

/* عرض سريع للمنتج */
function trustScore(p) {
  return Math.min(99, Math.round(88 + (p.rating - 4.4) * 18));
}

function openQuickView(id) {
  const p = byId(id);
  if (!p) return;
  recentlyViewed = [p.id, ...recentlyViewed.filter(x => String(x) !== String(p.id))].slice(0, 8);
  saveJSON('madmoon_recent', recentlyViewed);
  lastCategory = p.category;
  saveJSON('madmoon_last_category', lastCategory);
  renderRecently(); renderRecommended();
  const complements = products
    .filter(x => String(x.id) !== String(p.id) && (COMPLEMENTS[p.category] || []).includes(x.category))
    .sort((a, b) => b.rating - a.rating).slice(0, 3);
  const expiryDays = { dairy: 7, bakery: 3, meat: 4, produce: 6, drinks: 60, cleaning: 365 }[p.category] || 30;
  $('#quick-content').innerHTML = `
    <div class="quick-grid">
      <div>${p.image ? `<img class="quick-img" src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" onerror="this.remove()" />` : `<div class="quick-img img-fallback">${p.emoji || '🛒'}</div>`}</div>
      <div>
        <span class="product-cat">${CATEGORY_NAME[p.category] || ''}</span>
        <h2 class="account-h" style="margin-top:4px">${escapeHTML(p.name)}</h2>
        <p class="muted">${escapeHTML(p.description || '')}</p>
        <span class="product-rating">${ICONS.star} ${p.rating} <span class="rating-note">تقييم العملاء</span></span>
        <div class="price-row"><span class="price">${money(p.price)}</span>${p.oldPrice > p.price ? `<span class="old-price">${money(p.oldPrice)}</span><span class="discount-badge" style="position:static">خصم ${Math.round((1 - p.price / p.oldPrice) * 100)}%</span>` : ''}</div>
        <strong>درجة ثقة مضمون: ${trustScore(p)}%</strong>
        <div class="trust-meter"><i style="width:${trustScore(p)}%"></i></div>
        <div class="quick-meta">
          <div><small>المصدر</small>موردون معتمدون لدى سعودي</div>
          <div><small>الصلاحية التقريبية</small>حتى ${expiryDays} يوم من الاستلام</div>
          <div><small>الوزن / الحجم</small>${escapeHTML(p.unit || '—')}</div>
          <div><small>المخزون</small>${p.stock > 20 ? 'متوفر' : `باقي ${p.stock} بس`}</div>
        </div>
        <div class="product-actions">
          <button class="add-btn" type="button" data-add="${p.id}">${ICONS.cart} أضف للسلة</button>
          <button class="mini-btn" type="button" data-compare="${p.id}">قارن</button>
          <button class="mini-btn" type="button" data-list-add="${p.id}">+ قائمتي</button>
        </div>
      </div>
    </div>
    ${complements.length ? `<h3 class="account-h">بيكمل معاه</h3><div class="deals-row">${complements.map(productCard).join('')}</div>` : ''}`;
  $('#quick-modal').hidden = false;
}

/* مخطط الميزانية */
function planBudget(budget, people) {
  const perPerson = Math.max(1, people);
  const shares = { meat: .32, dairy: .18, produce: .18, bakery: .14, drinks: .10, cleaning: .08 };
  const plan = [];
  let total = 0;
  for (const [cat, share] of Object.entries(shares)) {
    let catBudget = budget * share;
    const candidates = products.filter(p => p.category === cat)
      .sort((a, b) => (b.rating - a.rating) || (a.price - b.price));
    for (const p of candidates) {
      const qty = p.price * perPerson <= catBudget && perPerson > 2 && p.price < 60 ? Math.min(3, Math.ceil(perPerson / 2)) : 1;
      if (p.price * qty <= catBudget && total + p.price * qty <= budget) {
        plan.push({ product: p, qty });
        total += p.price * qty;
        catBudget -= p.price * qty;
      }
      if (catBudget < 25) break;
    }
  }
  // أكمل بأرخص الأساسيات لو لسه فيه مساحة
  const extras = [...products].sort((a, b) => a.price - b.price);
  for (const p of extras) {
    if (total + p.price > budget) continue;
    if (plan.some(x => String(x.product.id) === String(p.id))) continue;
    plan.push({ product: p, qty: 1 });
    total += p.price;
    if (budget - total < 20) break;
  }
  return { plan, total };
}

function runBudgetPlanner(event) {
  event.preventDefault();
  const budget = Number($('#budget-amount').value) || 0;
  const people = Number($('#budget-people').value) || 1;
  const { plan, total } = planBudget(budget, people);
  budgetPlan = plan;
  $('#budget-result').hidden = false;
  $('#budget-summary').textContent = plan.length
    ? `رتبنا سلة متوازنة لـ${people} أفراد بحوالي ${money(total)} من ميزانية ${money(budget)}، موزعة على اللحوم والألبان والخضار والمخبوزات والمشروبات والمنظفات.`
    : 'الميزانية صغيرة على سلة متوازنة، جرّب تزودها شوية.';
  $('#budget-row').innerHTML = plan.map(x => productCard(x.product)).join('');
}

/* إتمام الطلب والتتبع */
const ORDER_STATUS_AR = {
  received: 'تم الاستلام', preparing: 'قيد التجهيز',
  out_for_delivery: 'خرج للتوصيل', delivered: 'تم التوصيل', cancelled: 'ملغي',
};

function fieldError(id, message) {
  const el = document.getElementById(id);
  if (!el) return !message;
  el.textContent = message || '';
  el.hidden = !message;
  return !message;
}

function openCheckout() {
  if (!Object.keys(cart).length) { toast('سلتك فاضية، ضيف منتجات الأول'); return; }
  closeCart();
  $('#checkout-form').hidden = false;
  $('#checkout-success').hidden = true;
  if (currentUser) {
    $('#checkout-name').value = currentUser.name || '';
    $('#checkout-phone').value = currentUser.phone || '';
  }
  const t = cartTotals();
  $('#checkout-summary').innerHTML = `<div class="budget-summary">
    المجموع ${money(t.subtotal)}${t.couponDiscount ? ` • خصم الكوبون -${money(t.couponDiscount)}` : ''}
    • التوصيل ${t.delivery === 0 ? 'مجاني' : money(t.delivery)} • <strong>الإجمالي ${money(t.total)}</strong>
    • هتكسب ${Math.floor(t.total / 10)} نقطة ولاء</div>`;
  $('#checkout-modal').hidden = false;
}

async function submitCheckout(event) {
  event.preventDefault();
  const name = $('#checkout-name').value.trim();
  const phone = $('#checkout-phone').value.trim();
  const address = $('#checkout-address').value.trim();
  let ok = fieldError('checkout-name-error', name ? '' : 'اكتب اسمك بالكامل');
  ok = fieldError('checkout-phone-error', /^01\d{9}$/.test(phone) ? '' : 'اكتب رقم موبايل صحيح 11 رقم يبدأ بـ01') && ok;
  ok = fieldError('checkout-address-error', address.length >= 8 ? '' : 'اكتب العنوان بالتفصيل') && ok;
  if (!ok) return;
  const btn = $('#checkout-submit');
  if (btn.disabled) return;
  let requestId = loadJSON('madmoon_checkout_request', '');
  if (!requestId) {
    requestId = 'REQ-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    saveJSON('madmoon_checkout_request', requestId);
  }
  const errorBox = $('#checkout-error');
  errorBox.hidden = true;
  btn.disabled = true;
  btn.textContent = 'جارٍ تأكيد الطلب…';
  try {
    const res = await fetch('Software/orders.php', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'create', customer_name: name, customer_phone: phone, address,
        coupon_code: appliedCoupon,
        request_id: requestId,
        items: Object.entries(cart).map(([id, qty]) => ({ product_id: Number(id), qty })),
      }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) throw new Error(data?.error || 'server');
    const order = data.order;
    loyaltyPoints += order.points_earned || 0;
    saveJSON('madmoon_points', loyaltyPoints);
    lastOrderCode = order.order_code;
    saveJSON('madmoon_last_order', order.order_code);
    cart = {}; saveJSON('madmoon_cart', cart);
    localStorage.removeItem('madmoon_checkout_request');
    appliedCoupon = ''; saveJSON('madmoon_coupon', '');
    $('#coupon-input').value = '';
    renderCart(); renderRecommended();
    $('#checkout-form').hidden = true;
    $('#checkout-success').hidden = false;
    $('#checkout-order-code').textContent = order.order_code;
    $('#checkout-success-note').textContent =
      `الإجمالي ${money(order.total)} دفع عند الاستلام، وكسبت ${order.points_earned} نقطة ولاء. تقدر تتابع طلبك بالكود ده في أي وقت.`;
    toast(`تم تأكيد طلبك ${order.order_code}`);
  } catch (err) {
    errorBox.textContent = err.message && err.message !== 'server' && err.message !== 'Failed to fetch'
      ? err.message
      : 'ما قدرناش نأكد الطلب دلوقتي. اتأكد إن السيرفر شغال (Apache وMySQL في XAMPP) وجرّب تاني.';
    errorBox.hidden = false;
  } finally {
    btn.disabled = false;
    btn.textContent = 'تأكيد الطلب — دفع عند الاستلام';
  }
}

function showOrderTracking(order) {
  $('#order-track-result').hidden = false;
  $('#order-track-code').textContent = order.order_code;
  $('#order-track-status').textContent = ORDER_STATUS_AR[order.status] || order.status;
  const stage = { received: 0, preparing: 1, out_for_delivery: 2, delivered: 3, cancelled: 0 }[order.status] ?? 0;
  document.querySelectorAll('#order-tracker li').forEach((li, i) => {
    li.className = order.status === 'cancelled' ? '' : (i < stage ? 'done' : i === stage ? 'current' : '');
  });
  $('#order-track-items').innerHTML = (order.items || []).map(item =>
    `<div class="suggest-row"><span>${escapeHTML(item.name)} × ${item.qty}</span><strong>${money(item.price * item.qty)}</strong></div>`).join('')
    + `<p class="budget-summary">الإجمالي ${money(order.total)}${order.coupon_code ? ` (كوبون ${escapeHTML(order.coupon_code)} -${money(order.discount)})` : ''} • نقاط مكتسبة ${order.points_earned || 0}</p>`;
}

let lastOrderCode = loadJSON('madmoon_last_order', '');

async function fetchOrderTracking(code) {
  const res = await fetch(`Software/orders.php?action=track&code=${encodeURIComponent(code)}`);
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) throw new Error(data?.error || 'server');
  return data.order;
}

async function goToTracking(code) {
  const clean = String(code || '').trim().toUpperCase();
  if (!clean) return;
  lastOrderCode = clean;
  saveJSON('madmoon_last_order', clean);
  $('#checkout-modal').hidden = true;
  closeAuth();
  $('#order-code').value = clean;
  const errorBox = $('#order-track-error');
  errorBox.hidden = true;
  // الانتقال بعد إغلاق المودال فعليًا حتى لا يلغي المتصفح التمرير
  requestAnimationFrame(() => setTimeout(() => {
    $('#track-order').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 60));
  try {
    showOrderTracking(await fetchOrderTracking(clean));
  } catch (err) {
    $('#order-track-result').hidden = true;
    errorBox.textContent = err.message && err.message !== 'server' && err.message !== 'Failed to fetch'
      ? err.message
      : 'ما قدرناش نتتبع الطلب دلوقتي. اتأكد من الكود وإن السيرفر شغال.';
    errorBox.hidden = false;
  }
}

async function trackOrder(event) {
  event.preventDefault();
  const code = $('#order-code').value.trim();
  const errorBox = $('#order-track-error');
  errorBox.hidden = true;
  if (!code) { errorBox.textContent = 'اكتب كود الطلب الأول'; errorBox.hidden = false; return; }
  try {
    showOrderTracking(await fetchOrderTracking(code));
  } catch (err) {
    errorBox.textContent = err.message && err.message !== 'server' && err.message !== 'Failed to fetch'
      ? err.message
      : 'ما قدرناش نتتبع الطلب دلوقتي. اتأكد من الكود وإن السيرفر شغال.';
    errorBox.hidden = false;
  }
}

/* اقتراحات البحث الفورية */
function searchAlternatives(term, limit = 4) {
  if (!term) return [...products].sort((a, b) => b.rating - a.rating).slice(0, limit);
  const letters = new Set(term.replace(/\s+/g, '').split(''));
  return products
    .map(p => {
      const hay = `${p.name} ${p.description || ''} ${CATEGORY_NAME[p.category] || ''}`;
      let score = 0;
      letters.forEach(ch => { if (hay.includes(ch)) score += 1; });
      if (p.name.startsWith(term[0])) score += 3;
      return { p, score };
    })
    .filter(x => x.score >= 2)
    .sort((a, b) => b.score - a.score || b.p.rating - a.p.rating)
    .slice(0, limit).map(x => x.p);
}

function clearSearchAndFilters() {
  searchTerm = ''; activeCategory = 'all'; showFavouritesOnly = false; visibleCount = 16;
  $('#search-input').value = '';
  $('#search-clear').hidden = true;
  $('#search-suggest').hidden = true;
  renderCategories(); renderChips(); renderProducts();
}

function renderSearchSuggestions(term) {
  const box = $('#search-suggest');
  if (!term) { box.hidden = true; box.innerHTML = ''; return; }
  const matches = products
    .filter(p => `${p.name} ${p.description || ''} ${CATEGORY_NAME[p.category] || ''}`.includes(term))
    .slice(0, 6);
  if (!matches.length) {
    const alts = searchAlternatives(term, 3);
    box.innerHTML = `<div class="suggest-empty">
      <strong>«${escapeHTML(term)}» غير متوفر حاليًا</strong>
      <span>بنعتذر لك، وهنوفره في أقرب وقت ممكن.</span>
      ${alts.length ? '<span class="suggest-alts-title">بدائل قريبة ممكن تعجبك:</span>' : ''}
    </div>` + alts.map(p => `
    <button type="button" data-suggest="${p.id}">
      ${p.image ? `<img src="${escapeHTML(p.image)}" alt="" loading="lazy" onerror="this.remove()" />` : ''}
      <span class="suggest-info"><strong>${escapeHTML(p.name)}</strong><small>${CATEGORY_NAME[p.category] || ''} • ${escapeHTML(p.unit || '')}</small></span>
      <small class="suggest-price">${money(p.price)}</small>
    </button>`).join('');
    box.hidden = false;
    return;
  }
  box.innerHTML = matches.map(p => `
    <button type="button" data-suggest="${p.id}">
      ${p.image ? `<img src="${escapeHTML(p.image)}" alt="" loading="lazy" onerror="this.remove()" />` : ''}
      <span class="suggest-info"><strong>${escapeHTML(p.name)}</strong><small>${CATEGORY_NAME[p.category] || ''} • ${escapeHTML(p.unit || '')}${p.stock <= 20 ? ` • باقي ${p.stock}` : ''}</small></span>
      <small class="suggest-price">${money(p.price)}</small>
    </button>`).join('');
  box.hidden = false;
}

document.addEventListener('click', event => {
  const alternatives = event.target.closest('[data-alternatives]');
  if (alternatives) {
    const source = byId(alternatives.dataset.alternatives);
    if (source) {
      activeCategory = source.category; showFavouritesOnly = false; searchTerm = '';
      const si = $('#search-input'); if (si) si.value = '';
      renderCategories(); renderChips(); renderProducts();
      $('#shop').scrollIntoView({ behavior: 'smooth' });
      toast(`بدائل قريبة لـ«${source.name}» في نفس التصنيف`);
    }
    return;
  }
  const add = event.target.closest('[data-add]');
  if (add) { addToCart(add.dataset.add); return; }
  const chatAdd = event.target.closest('[data-chat-add]');
  if (chatAdd) { addToCart(chatAdd.dataset.chatAdd); return; }
  const fav = event.target.closest('[data-fav]');
  if (fav) { toggleFavourite(fav.dataset.fav); return; }
  const qty = event.target.closest('[data-qty]');
  if (qty) { const [id, delta] = qty.dataset.qty.split('|'); addToCart(id, Number(delta), true); return; }
  const remove = event.target.closest('[data-remove]');
  if (remove) {
    const rid = remove.dataset.remove;
    lastRemovedCartItem = { id: rid, qty: cart[rid] || 1, name: byId(rid)?.name || 'المنتج' };
    delete cart[rid]; saveJSON('madmoon_cart', cart); renderCart(); renderRecommended();
    const undoBox = $('#cart-undo');
    if (undoBox) {
      $('#cart-undo-text').textContent = `اتشال «${lastRemovedCartItem.name}» من السلة`;
      undoBox.hidden = false;
      clearTimeout(cartUndoTimer);
      cartUndoTimer = setTimeout(() => { undoBox.hidden = true; lastRemovedCartItem = null; }, 6000);
    }
    return;
  }
  const cat = event.target.closest('[data-category]');
  if (cat) {
    activeCategory = cat.dataset.category; showFavouritesOnly = false; visibleCount = 16;
    lastCategory = activeCategory; saveJSON('madmoon_last_category', lastCategory); renderRecommended();
    renderCategories(); renderChips(); renderProducts();
    $('#shop').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  const compare = event.target.closest('[data-compare]');
  if (compare) { toggleCompare(compare.dataset.compare); return; }
  const listAdd = event.target.closest('[data-list-add]');
  if (listAdd) { addToSmartList(listAdd.dataset.listAdd); return; }
  const listRemove = event.target.closest('[data-list-remove]');
  if (listRemove) {
    const [i, id] = listRemove.dataset.listRemove.split('|');
    shoppingLists[i].items = shoppingLists[i].items.filter(x => String(x) !== String(id));
    saveJSON('madmoon_lists', shoppingLists); renderLists(); return;
  }
  const listAll = event.target.closest('[data-list-addall]');
  if (listAll) {
    shoppingLists[Number(listAll.dataset.listAddall)].items.forEach(id => addToCart(id, 1, true));
    toast('اتضافت القائمة كلها للسلة'); openCart(); return;
  }
  const listDelete = event.target.closest('[data-list-delete]');
  if (listDelete) {
    shoppingLists.splice(Number(listDelete.dataset.listDelete), 1);
    saveJSON('madmoon_lists', shoppingLists); renderLists(); return;
  }
  const suggest = event.target.closest('[data-suggest]');
  if (suggest) {
    $('#search-suggest').hidden = true;
    openQuickView(suggest.dataset.suggest); return;
  }
  const reorder = event.target.closest('[data-reorder]');
  if (reorder) {
    try {
      JSON.parse(reorder.dataset.reorder).forEach(item => addToCart(item.product_id, item.qty || 1, true));
      closeAuth(); toast('اتضافت منتجات طلبك السابق للسلة'); openCart();
    } catch { toast('ما قدرناش نعيد الطلب ده'); }
    return;
  }
  const trackCode = event.target.closest('[data-track-code]');
  if (trackCode) { goToTracking(trackCode.dataset.trackCode); return; }
  const quick = event.target.closest('[data-quick]');
  if (quick) { openQuickView(quick.dataset.quick); return; }
  const chip = event.target.closest('[data-chip]');
  if (chip) {
    if (chip.dataset.chip === 'favs') { showFavouritesOnly = true; }
    else { showFavouritesOnly = false; activeCategory = chip.dataset.chip; }
    visibleCount = 16;
    renderCategories(); renderChips(); renderProducts();
  }
});

$('#search-input').addEventListener('input', e => {
  searchTerm = e.target.value.trim();
  visibleCount = 16;
  $('#search-clear').hidden = !searchTerm;
  renderProducts();
  renderSearchSuggestions(searchTerm);
});
$('#search-input').addEventListener('focus', e => {
  // البحث يفتح في مكانه من غير ما ينقل الصفحة لأي قسم
  if (e.target.value.trim()) renderSearchSuggestions(e.target.value.trim());
});
$('#search-input').addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  $('#search-suggest').hidden = true;
  if (filteredProducts().length) $('#shop').scrollIntoView({ behavior: 'smooth' });
  else renderSearchSuggestions(searchTerm);
});
$('#search-clear').addEventListener('click', () => { clearSearchAndFilters(); $('#search-input').focus(); });
document.addEventListener('click', e => {
  if (!e.target.closest('.search-box')) $('#search-suggest').hidden = true;
});

$('#cart-btn').addEventListener('click', openCart);
$('#cart-close').addEventListener('click', closeCart);
$('#overlay').addEventListener('click', closeCart);
$('#cart-undo-btn')?.addEventListener('click', () => {
  if (!lastRemovedCartItem) return;
  cart[lastRemovedCartItem.id] = lastRemovedCartItem.qty;
  lastRemovedCartItem = null;
  $('#cart-undo').hidden = true;
  saveJSON('madmoon_cart', cart);
  renderCart(); renderRecommended();
});
$('#fav-btn').addEventListener('click', () => {
  showFavouritesOnly = true;
  renderChips(); renderProducts();
  $('#shop').scrollIntoView({ behavior: 'smooth' });
});
$('#checkout-btn').addEventListener('click', openCheckout);

$('#account-btn').addEventListener('click', openAuth);
document.querySelectorAll('#google-login-btn, #google-register-btn').forEach(btn =>
  btn.addEventListener('click', () => { window.location.href = 'Software/google_auth.php'; }));

/* قائمة التنقل على الشاشات الصغيرة */
const navToggle = $('#nav-toggle');
const mainNav = $('#main-nav');
function setNavOpen(open) {
  mainNav.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل');
}
navToggle.addEventListener('click', () => setNavOpen(!mainNav.classList.contains('open')));
mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setNavOpen(false)));
document.addEventListener('click', e => {
  if (!e.target.closest('.header')) setNavOpen(false);
});
/* تمييز القسم الحالي في النافبار */
if ('IntersectionObserver' in window) {
  const navLinks = [...mainNav.querySelectorAll('a[href^="#"]')];
  const byHash = Object.fromEntries(navLinks.map(a => [a.getAttribute('href').slice(1), a]));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle('is-active', a === byHash[entry.target.id]));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  Object.keys(byHash).forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
}
/* أسهم تمرير صفوف العروض والتوصيات */
document.querySelectorAll('[data-row-scroll]').forEach(btn =>
  btn.addEventListener('click', () => {
    const [id, dir] = btn.dataset.rowScroll.split('|');
    const row = document.getElementById(id);
    if (row) row.scrollBy({ left: Number(dir) * row.clientWidth * 0.8, behavior: 'smooth' });
  }));
$('#auth-close').addEventListener('click', closeAuth);
$('#auth-modal').addEventListener('click', e => { if (e.target.id === 'auth-modal') closeAuth(); });
document.querySelectorAll('[data-auth-switch]').forEach(t => t.addEventListener('click', () => setAuthMode(t.dataset.authSwitch)));
$('#login-form').addEventListener('submit', submitLogin);
$('#register-form').addEventListener('submit', submitRegister);
$('#forgot-btn').addEventListener('click', () =>
  toast('استعادة كلمة المرور غير مفعّلة في النسخة الأكاديمية — استخدم مركز التقارير داخل الموقع لأي مساعدة'));
$('#logout-btn').addEventListener('click', logout);

$('#report-form').addEventListener('submit', submitReport);
$('#status-form').addEventListener('submit', checkStatus);
$('#report-evidence').addEventListener('change', e => {
  const file = e.target.files[0];
  $('#upload-label').textContent = file ? `${file.name}` : 'ارفع صورة كدليل (اختياري) — JPG أو PNG لحد 5 ميجا';
});

$('#chat-fab').addEventListener('click', openChat);
$('#hero-chat-btn').addEventListener('click', openChat);
$('#chat-close').addEventListener('click', closeChat);
$('#chat-new')?.addEventListener('click', newChat);
$('#chat-clear')?.addEventListener('click', newChat);
$('#chat-form').addEventListener('submit', e => {
  e.preventDefault();
  const input = $('#chat-input');
  const message = input.value.trim();
  if (!message) return;
  input.value = '';
  sendChat(message);
});
document.querySelectorAll('[data-chat-suggest]').forEach(btn =>
  btn.addEventListener('click', () => sendChat(btn.dataset.chatSuggest)));
/* الاقتراحات تختفي أول ما تبدأ تكتب، ما تزحمش مربع الكتابة */
$('#chat-input').addEventListener('input', e => {
  const box = $('#chat-suggestions');
  if (box) box.hidden = e.target.value.trim().length > 0 || chatOpened && $('#chat-messages').children.length > 1;
});

$('#sort-select').addEventListener('change', e => { sortMode = e.target.value; visibleCount = 16; renderProducts(); });
$('#load-more-btn').addEventListener('click', () => { visibleCount += 16; renderProducts(); });
$('#coupon-form').addEventListener('submit', e => {
  e.preventDefault();
  const code = $('#coupon-input').value.trim().toUpperCase();
  const msg = $('#coupon-msg');
  msg.hidden = false;
  if (code === 'MADMOON10') {
    appliedCoupon = code;
    msg.className = 'coupon-msg';
    msg.textContent = 'اتطبق كوبون MADMOON10: خصم 10% على طلبك 🎉';
  } else {
    appliedCoupon = '';
    msg.className = 'coupon-msg err';
    msg.textContent = code ? 'الكوبون ده مش صحيح، اتأكد منه وحاول تاني' : 'اكتب كود الكوبون الأول';
  }
  saveJSON('madmoon_coupon', appliedCoupon);
  renderCart();
});
$('#budget-form').addEventListener('submit', runBudgetPlanner);
$('#budget-add-all').addEventListener('click', () => {
  budgetPlan.forEach(x => addToCart(x.product.id, x.qty, true));
  toast('اتضافت السلة المقترحة كلها لسلتك');
  openCart();
});
$('#list-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#list-name').value.trim() || 'قائمة التسوق';
  if (!favourites.length) { toast('مفضلتك فاضية، ضيف منتجات للمفضلة الأول أو استخدم زر + قائمتي'); return; }
  shoppingLists.unshift({ name, items: [...favourites] });
  saveJSON('madmoon_lists', shoppingLists);
  $('#list-name').value = '';
  renderLists();
  toast(`اتعملت قائمة «${name}» من مفضلتك`);
});
$('#compare-open').addEventListener('click', openCompare);
$('#compare-clear').addEventListener('click', () => {
  compareIds = []; saveJSON('madmoon_compare', compareIds);
  renderCompareBar(); renderProducts(); renderDeals(); renderRecommended();
});
$('#compare-close').addEventListener('click', () => { $('#compare-modal').hidden = true; });
$('#compare-modal').addEventListener('click', e => { if (e.target.id === 'compare-modal') $('#compare-modal').hidden = true; });
$('#quick-close').addEventListener('click', () => { $('#quick-modal').hidden = true; });
$('#quick-modal').addEventListener('click', e => { if (e.target.id === 'quick-modal') $('#quick-modal').hidden = true; });
$('#checkout-close').addEventListener('click', () => { $('#checkout-modal').hidden = true; });
$('#checkout-modal').addEventListener('click', e => { if (e.target.id === 'checkout-modal') $('#checkout-modal').hidden = true; });
$('#checkout-form').addEventListener('submit', submitCheckout);
$('#checkout-track-btn').addEventListener('click', () => {
  goToTracking(lastOrderCode || $('#checkout-order-code').textContent);
});
$('#order-track-form').addEventListener('submit', trackOrder);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeCart(); closeAuth(); closeChat();
    $('#quick-modal').hidden = true;
    $('#compare-modal').hidden = true;
    $('#checkout-modal').hidden = true;
  }
});

/* ============ البداية ============ */
$('#year').textContent = new Date().getFullYear();
tickCountdown();
renderAll();
const lastTicket = loadJSON('madmoon_last_ticket', null);
if (lastTicket?.ticket) showTicket(lastTicket.ticket, lastTicket.status);
if (appliedCoupon) $('#coupon-input').value = appliedCoupon;
loadProducts();

/* رجوع من Google OAuth: تحديث حالة الحساب ورسالة واضحة */
(async () => {
  const params = new URLSearchParams(window.location.search);
  const authError = params.get('auth_error');
  const googleOk = params.get('google') === 'success';
  if (!authError && !googleOk) return;
  history.replaceState(null, '', window.location.pathname + window.location.hash);
  if (authError) {
    openAuth();
    const box = $('#google-error');
    if (box) { box.textContent = authError; box.hidden = false; }
    toast(authError);
    return;
  }
  try {
    const res = await fetch('Software/auth.php?action=me');
    const data = await res.json().catch(() => null);
    if (res.ok && data?.ok) {
      currentUser = data.user;
      saveJSON('madmoon_user', currentUser);
      renderAccount();
      toast(`أهلًا بيك يا ${currentUser.name.split(' ')[0]}، دخلت بحساب Google بنجاح`, null, true);
    } else {
      toast('تم الدخول بـGoogle، حدّث الصفحة لو اسمك ما ظهرش');
    }
  } catch { toast('تم الدخول بـGoogle، حدّث الصفحة لو اسمك ما ظهرش'); }
})();

/* ============ v6: لغة إنجليزية + وضع داكن + أدمن + هوك + مساعد أذكى ============ */
(function () {
  'use strict';
  let lang = loadJSON('madmoon_lang', 'ar');
  let theme = loadJSON('madmoon_theme', 'light');

  /* ---------- قاموس الترجمة ---------- */
  const EN_PRODUCTS = {101:'Whole Milk',102:'Red Eggs',103:'Qareesh Cheese',104:'Baladi Yogurt',105:'Baladi Bread',106:'Butter Croissant',107:'Sesame Rusks',108:'Local Beef',109:'Fresh Chicken Breast',110:'Ready Kofta',111:'Local Tomatoes',112:'Frying Potatoes',113:'Basra Oranges',114:'Local Bananas',115:'Natural Orange Juice',116:'Mineral Water',117:'Ground Arabic Coffee',118:'Laundry Detergent',119:'Dish Soap',120:'Tissues',121:'Penne Pasta',122:'Premium White Flour',123:'Baladi Ghee',124:'Premium Egyptian Rice',125:'Aged Roumy Cheese',126:'Shredded Mozzarella',127:'Rayeb Milk',128:'Cooking Cream',129:'Baladi Butter',130:'Free-Range Eggs',131:'Fino Bread',132:'White Toast',133:'Cheese Patty',134:'Vanilla Cake',135:'Tea Biscuits',136:'White Sugar',137:'Ground Beef',138:'Whole Fresh Chicken',139:'Chicken Thighs',140:'Local Sausage',141:'Beef Liver',142:'Beef Burger',143:'Lamb Chops',144:'Local Cucumbers',145:'Yellow Onions',146:'Local Garlic',147:'Red Apples',148:'Seedless Grapes',149:'Owais Mango',150:'Local Lemons',151:'Local Carrots',152:'Natural Mango Juice',153:'Premium Black Tea',154:'Instant Coffee',155:'Cola Soda',156:'Chocolate Milk',157:'Concentrated Bleach',158:'Floor Disinfectant',159:'Hair Shampoo',160:'Toothpaste'};
  const nameToEn = {};
  FALLBACK_PRODUCTS.forEach(p => { if (EN_PRODUCTS[p.id]) nameToEn[p.name] = EN_PRODUCTS[p.id]; });
  const DICT = Object.assign({}, nameToEn, {
    'مضمون':'Madmoon','سعودي':'Seoudi','لوحة التحكم':'Dashboard','فتح لوحة التحكم':'Open Dashboard','الإدارة':'Admin',
    'التوصيل إلى:':'Deliver to:','مدينتي':'My City','تتبع طلب':'Track Order','مركز المساعدة':'Help Center','مركز التقارير':'Reports Center',
    'التصنيفات':'Categories','عروض اليوم':'Today\'s Deals','المنتجات':'Products','ليه مضمون؟':'Why Madmoon?','مقترح لك':'For You','قائمتي':'My List',
    'تسجيل الدخول':'Log In','دوّر على منتج…':'Search products…','المفضلة':'Favourites','السلة':'Cart','فتح قائمة التنقل':'Open navigation',
    'علامتنا المميزة: مضمون':'Our mark: Madmoon','طلبات بيتك توصلك':'Your groceries, delivered','وانت':'while you stay','مطمّن':'relaxed',
    'خضار وفاكهة طازجة، لحوم وألبان مضمونة الجودة، وأسعار واضحة من أول نظرة. ولو أي حاجة ما عجبتكش، بلّغنا بصورة وخد رقم تذكرة وتابع حقك لحد ما يوصلك.':'Fresh produce, quality-checked meat and dairy, and clear prices at a glance. If anything is not right, report it with a photo, get a ticket number and follow your case until it is resolved.',
    'شوف عروض اليوم':'See Today\'s Deals','اخترناها لك على ذوقك، من سلتك ومفضلتك':'Picked for your taste, from your cart and favourites','كمّل من حيث وقفت، طلبك لسه مستنيك':'Pick up where you left off — your order is waiting','مش بس متجر… دي ثقة بنبنيها معاك في كل طلب':'More than a store — trust we build with every order','لو أي منتج ما عجبكش، بلّغنا وخد رقم تذكرة وتابع حقك':'If anything is not right, report it, get a ticket and follow your case','سجّل بإيميلك في ثواني، ورقم الموبايل اختياري':'Sign up with your email in seconds — phone is optional','أهلًا بيك تاني، كمّل تسوقك من حيث وقفت':'Welcome back — pick up your shopping where you left off','البريد الإلكتروني أو رقم الهاتف *':'Email or phone number *','جرّب مساعد التسوق':'Try the Shopping Assistant','منتج بشارة ثقة':'quality-badged products','ثانية':'seconds','لبلاغك يوصلنا':'for your report to reach us','سعر واضح ومضمون':'clear, guaranteed price','إجمالي اللي وفرته معانا':'your total savings with us',
    'كل منتج مضمون':'Every product guaranteed','فحص جودة وصلاحية قبل العرض':'Quality & expiry checked before listing','سلة الأسبوع':'Weekly Basket','لبن بلدي 1 لتر':'Milk 1L','بيض أحمر 30 بيضة':'Red eggs ×30','عيش بلدي 10 أرغفة':'Baladi bread ×10',
    'خصم 10% بكوبون MADMOON10':'10% off with code MADMOON10','توصيل مجاني للطلبات فوق 300 ج.م':'Free delivery over EGP 300','كل منتج بشارة ثقة مضمون':'Every product carries the Madmoon badge','نقطة ولاء لكل 10 ج.م':'1 loyalty point per EGP 10',
    'تصفح بالتصنيف':'Shop by Category','كل اللي بيتك محتاجه، مرتّب قدامك على طول':'Everything your home needs, neatly in front of you',
    'ألبان وبيض':'Dairy & Eggs','مخبوزات':'Bakery','لحوم ودواجن':'Meat & Poultry','خضار وفاكهة':'Fruits & Vegetables','مشروبات':'Drinks','منظفات وعناية':'Cleaning & Care',
    'عروض فلاش اليوم ⚡':'Today\'s Flash Deals ⚡','خصومات النهارده بس، وبنفس السعر المضمون — الحقها قبل ما تخلص':'Today only, at the same guaranteed price — grab them fast','ينتهي خلال':'Ends in','التالي':'Next','السابق':'Previous',
    'كل المنتجات':'All Products','كل منتج عدّى فحص الجودة، وسعره واضح من غير مفاجآت':'Every product passed our quality check, with clear prices and no surprises','منتجاتك المفضلة المحفوظة':'Your saved favourites',
    'ترتيب':'Sort','الأبرز':'Featured','السعر: من الأقل':'Price: low to high','السعر: من الأعلى':'Price: high to low','الأعلى تقييمًا':'Top rated','أكبر خصم':'Biggest discount','الكل':'All',
    'اقتراحات ذكية على حسب سلتك ومفضلتك وآخر تصنيف شفته':'Smart picks based on your cart, favourites and last category',
    'آخر منتجات شاهدتها':'Recently Viewed','كمل من حيث وقفت':'Pick up where you left off',
    'مخطط الميزانية الذكي':'Smart Budget Planner','قولنا ميزانيتك وعدد أفراد البيت، ونرتّب لك سلة تكفي وتوفّر':'Tell us your budget and household size, we build a basket that covers and saves','الميزانية (ج.م)':'Budget (EGP)','عدد الأفراد':'People','رتّب لي السلة':'Build my basket','أضف السلة المقترحة كلها لسلتي':'Add the whole suggested basket to my cart',
    'قائمة التسوق الذكية':'Smart Shopping List','طلباتك اللي بتتكرر كل أسبوع، جاهزة بضغطة واحدة':'Your weekly repeat orders, ready in one tap','اسم القائمة':'List name','مثال: طلبات الأسبوع':'e.g. Weekly groceries','إنشاء قائمة من المفضلة':'Create list from favourites','تقدر كمان تضيف أي منتج لقائمتك من زر القائمة على كارت المنتج.':'You can also add any product from the list button on its card.',
    'تتبع طلبك':'Track Your Order','اكتب كود طلبك وشوف وصل لفين، خطوة بخطوة':'Enter your order code and see where it is, step by step','كود الطلب ORD-…':'Order code ORD-…','تتبع':'Track','كود الطلب':'Order code','تم استلام الطلب':'Order received','قيد التجهيز':'Preparing','خرج للتوصيل':'Out for delivery','تم التوصيل':'Delivered','تم الاستلام':'Received',
    'ليه «مضمون»؟':'Why Madmoon?','مش مجرد متجر… دي منظومة ثقة كاملة بينك وبين سعودي':'Not just a store — a full trust system between you and Seoudi',
    'شارة ثقة على كل منتج':'A trust badge on every product','كل منتج بيعدي بفحص جودة وتاريخ صلاحية قبل ما يتعرض، وعليه شارة «مضمون».':'Every product passes quality and expiry checks before listing, with the Madmoon badge.',
    'السعر مضمون':'Guaranteed price','لو لقيت نفس المنتج أرخص أو السعر اتغير بعد الطلب، بلّغنا وهنعدّل لك الفرق.':'Found it cheaper, or the price changed after ordering? Tell us and we refund the difference.',
    'تقرير برقم تذكرة':'Report with a ticket number','مشكلة في منتج؟ اعمل تقرير بصورة في 30 ثانية وخد رقم تذكرة وتابع حالته خطوة بخطوة.':'Problem with a product? Report it with a photo in 30 seconds and track it step by step.',
    'مساعد تسوق ذكي':'Smart shopping assistant','قول له الوصفة أو الميزانية، وهو يجهز لك قايمة الطلبات ويضيفها للسلة.':'Tell it a recipe or a budget and it builds your list and adds it to the cart.',
    'لاحظت مشكلة في منتج':'You spot a product problem','اعمل تقرير وارفع صورة كدليل':'File a report with a photo','خد رقم التذكرة فورًا':'Get your ticket instantly','تابع المراجعة لحد الحل والاستبدال':'Track until replacement or refund',
    'بلغ عن أي مشكلة في منتج، وهنراجعها ونرد عليك برقم تذكرة للمتابعة':'Report any product issue and track it with a ticket number',
    'اسم المنتج *':'Product name *','مثال: بيض أحمر 30 بيضة':'e.g. Red eggs ×30','وصف المشكلة *':'Problem description *','اكتب المشكلة بالتفصيل: تاريخ الصلاحية، حالة المنتج، امتى اشتريته…':'Describe it: expiry date, condition, when you bought it…','اسمك (اختياري)':'Your name (optional)','الاسم':'Name','رقم الموبايل (اختياري)':'Mobile (optional)','ارفع صورة كدليل (اختياري) — JPG أو PNG لحد 5 ميجا':'Upload evidence photo (optional) — JPG/PNG up to 5MB','إرسال التقرير':'Send Report','جارٍ الإرسال…':'Sending…',
    'متابعة تقرير':'Track a Report','بعد إرسال التقرير هيظهر لك رقم التذكرة هنا، وتقدر تتابع حالته في أي وقت.':'Your ticket number appears here after sending.','رقم التذكرة':'Ticket number','قيد المراجعة':'Under review','تم استلام التقرير':'Report received','قيد المراجعة من فريق الجودة':'Quality team reviewing','اتخاذ قرار: استبدال أو رد قيمة':'Decision: replacement or refund','إغلاق التذكرة':'Ticket closed','رقم التذكرة MD-…':'Ticket MD-…','استعلام':'Check',
    'منتج مضمون، سعر واضح، وحقك محفوظ بتقرير وتذكرة متابعة.':'Guaranteed products, clear prices, and your rights protected with a tracked report.','تسوق':'Shop','الثقة':'Trust','متابعة تذكرة':'Track a ticket','خدماتنا':'Our services','توصيل مجاني للطلبات فوق 300 ج.م':'Free delivery on orders over EGP 300','الدفع عند الاستلام':'Cash on delivery','الدعم والتقارير من داخل الموقع برقم تذكرة':'Support & reports inside the site with a ticket number','مشروع أكاديمي':'Academic project',
    'سلة التسوق':'Shopping Cart','إغلاق السلة':'Close cart','نكمل سلتك؟ منتجات مكملة لطلبك':'Complete your basket?','كوبون الخصم (جرّب MADMOON10)':'Coupon (try MADMOON10)','تطبيق':'Apply','المجموع الفرعي':'Subtotal','وفّرت بالعروض والكوبون':'You saved with deals & coupon','التوصيل':'Delivery','الإجمالي':'Total','إتمام الطلب':'Checkout','طلبك مضمون: استبدال فوري لو أي منتج فيه مشكلة.':'Guaranteed order: instant replacement if anything is wrong.','مجاني':'Free',
    'الحساب':'Account','إغلاق':'Close','سجّل دخولك وكمل تسوقك بثقة':'Log in and keep shopping with confidence','رقم الهاتف أو البريد الإلكتروني *':'Phone or email *','كلمة المرور *':'Password *','تذكرني':'Remember me','نسيت كلمة المرور؟':'Forgot password?','تسجيل الدخول ←':'Log In','أو':'or','الدخول باستخدام Google':'Continue with Google','اعمل حسابك في ثواني واستمتع بعروض ونقاط ولاء وطلبات أسرع.':'Create your account in seconds for offers, loyalty points and faster orders.','إنشاء حساب جديد':'Create Account',
    'منتجات طازجة مضمونة الجودة، توصل لحد باب بيتك.':'Fresh guaranteed groceries, delivered to your door.','انضم لعيلة مضمون وابدأ التسوق بثقة':'Join the Madmoon family','الاسم بالكامل *':'Full name *','اسمك':'Your name','البريد الإلكتروني *':'Email *','رقم الهاتف (اختياري)':'Phone (optional)','6 حروف على الأقل':'At least 6 characters','تأكيد كلمة المرور *':'Confirm password *','كرر كلمة المرور':'Repeat password','إنشاء الحساب':'Create Account','إنشاء حساب باستخدام Google':'Sign up with Google','عندك حساب بالفعل؟':'Already have an account?','سجّل دخول':'Log in',
    'طلباتي السابقة':'My Previous Orders','جارٍ تحميل طلباتك…':'Loading your orders…','منتجاتي المفضلة':'My Favourites','تسجيل الخروج':'Log Out','إعادة الطلب':'Reorder',
    'عرض سريع للمنتج':'Quick view','مقارنة المنتجات':'Compare Products','قارن دلوقتي':'Compare now','مسح':'Clear',
    'الدفع عند الاستلام، والتوصيل مجاني للطلبات فوق 300 ج.م بعد الخصم.':'Cash on delivery. Free delivery over EGP 300 after discount.','الاسم بالكامل':'Full name','رقم الموبايل *':'Mobile *','العنوان بالتفصيل *':'Detailed address *','الشارع، العمارة، الشقة، علامة مميزة':'Street, building, flat, landmark','تأكيد الطلب — دفع عند الاستلام':'Confirm Order — Cash on Delivery','تم تأكيد طلبك، كود الطلب':'Order confirmed, your code','تتبع طلبي':'Track my order',
    'فتح مساعد التسوق الذكي':'Open smart assistant','مساعد التسوق الذكي':'Smart Shopping Assistant','مساعد التسوق':'Shopping Assistant','مساعدك':'Assistant','مساعدك الذكي':'Your Smart Assistant','وصفة، ميزانية، أو منتج بتدور عليه — أنا معاك':'A recipe, a budget, or a product — I am with you','قولّي الوصفة أو الميزانية وأنا أجهز لك الطلب':'Tell me a recipe or budget and I will build your order','إغلاق الشات':'Close chat','مقادير بشاميل':'Béchamel ingredients','طلبات بـ500 جنيه':'EGP 500 groceries','الإبلاغ عن مشكلة':'Report a problem','بدور على جبنة':'Looking for cheese','إلغاء':'Cancel','اكتب سؤالك هنا…':'Type your question…','محادثة جديدة':'New chat','مسح المحادثة':'Clear chat','إعادة المحاولة':'Retry','رسالتك للمساعد':'Your message','إرسال':'Send',
    'أضف للسلة':'Add to Cart','قارن':'Compare','＋ قائمتي':'+ My List','متوفر':'In stock','خصم':'Save','عرض سريع':'Quick view','المفضلة':'Favourite',
    'اتضافت للسلة ✓':'Added to cart ✓','شوف السلة':'View Cart','إغلاق الإشعار':'Close','اتشالت من المفضلة':'Removed from favourites','اتضافت للمفضلة':'Added to favourites','اتضافت القايمة كلها للسلة':'Whole list added to cart','أضف الكل للسلة':'Add all to cart',
    'سلتك فاضية لسه.':'Your cart is empty.','ضيف منتجات من عروض اليوم.':'Add products from today\'s deals.','زيادة':'Increase','تقليل':'Decrease','حذف':'Remove',
    'مسح البحث':'Clear search','مسح البحث والفلاتر':'Clear search & filters','مفيش منتجات مطابقة':'No matching products','بنعتذر لك، المنتج ده مش موجود عندنا دلوقتي، وهنوفره في أقرب وقت ممكن إن شاء الله.':'Sorry, this product is not available right now. We will stock it as soon as possible.','يمكن يعجبك من البدائل القريبة:':'You may like these close alternatives:',
    'الوضع الداكن':'Dark mode','الوضع الفاتح':'Light mode',
    'مفيش قوائم لسه. أنشئ قائمة من مفضلتك أو ضيف منتجات بزر «+ قائمتي».':'No lists yet. Create one from your favourites or add products with the + My List button.',
    'القائمة فاضية':'List is empty','حذف القائمة':'Delete list','حذف من القائمة':'Remove from list','السعر':'Price','الوزن / الحجم':'Weight / Size','السعر للوحدة':'Price per unit','التقييم':'Rating','لكل 100':'per 100',
    'درجة ثقة مضمون':'Madmoon trust score','المصدر':'Source','الصلاحية':'Expiry','المخزون':'Stock','بيكمل معاه':'Pairs well with',
    'مفيش طلبات سابقة لسه. أول طلب ليك هيظهر هنا وتقدر تعيد طلبه بضغطة.':'No previous orders yet. Your first order will appear here.',
    'مفيش مفضلة لسه، دوس قلب على أي منتج يعجبك.':'No favourites yet — tap the heart on any product.',
    'ما قدرناش نحمل طلباتك دلوقتي، اتأكد إن السيرفر شغال وجرّب تاني.':'Could not load your orders right now.',
    'تم تسجيل الخروج، نشوفك قريب':'Logged out, see you soon','أهلًا بيك يا أدمن، بنفتح لوحة التحكم':'Welcome admin, opening dashboard',
    'عروض اليوم':'Today\'s Deals'
  });
  const PATTERNS = [
    [/ج\.م/g, 'EGP'], [/(\d+)\s*كجم/g, '$1 kg'], [/(\d+)\s*جم/g, '$1 g'], [/(\d+)\s*لتر/g, '$1 L'], [/(\d+)\s*مل/g, '$1 ml'],
    [/(\d+)\s*بيضة/g, '$1 eggs'], [/(\d+)\s*أرغفة/g, '$1 loaves'], [/(\d+)\s*قطع/g, '$1 pcs'], [/(\d+)\s*علب/g, '$1 boxes'],
    [/باقي (\d+) بس/g, 'Only $1 left'], [/خصم (\d+)%/g, 'Save $1%'], [/عرض المزيد \((\d+) منتج باقي\)/g, 'Show more ($1 left)'],
    [/هتكسب (\d+) نقطة ولاء من الطلب ده/g, 'You will earn $1 loyalty points from this order'],
    [/رصيدك الحالي (\d+) نقطة/g, 'your balance is $1 points'], [/رصيد نقاط الولاء: (\d+) نقطة/g, 'Loyalty balance: $1 points'],
    [/أهلًا بيك يا (.+?) في مضمون/g, 'Welcome to Madmoon, $1'], [/أهلًا بيك يا (.+)/g, 'Welcome, $1'],
    [/غير متوفر حاليًا/g, 'is not available right now'], [/تم استلام تقريرك، رقم التذكرة/g, 'Report received, ticket'],
    [/حالة التذكرة/g, 'Ticket status'], [/قيد التجهيز/g, 'Preparing'], [/خرج للتوصيل/g, 'Out for delivery'], [/تم التوصيل/g, 'Delivered'], [/تم استلام الطلب/g, 'Order received'], [/مختار (\d+) منتجات للمقارنة/g, '$1 products selected to compare'], [/(\d+) منتج •/g, '$1 products •']
  ];
  const CAT_EN_DESC = {dairy:'Fresh dairy, quality-checked by Madmoon.',bakery:'Baked fresh daily, guaranteed quality.',meat:'Fresh meat & poultry, carefully selected.',produce:'Fresh fruits & vegetables, hand-picked.',drinks:'Refreshing drinks for every day.',cleaning:'Home & personal care essentials.'};

  function translateString(s) {
    if (!s || !/[\u0600-\u06FF]/.test(s)) return s;
    const trimmed = s.trim();
    if (DICT[trimmed]) return s.replace(trimmed, DICT[trimmed]);
    let out = s;
    PATTERNS.forEach(([re, rep]) => { out = out.replace(re, rep); });
    Object.keys(DICT).sort((a, b) => b.length - a.length).forEach(k => {
      if (k.length > 2 && out.includes(k)) out = out.split(k).join(DICT[k]);
    });
    return out;
  }
  let translating = false;
  function translateTree(root) {
    if (lang !== 'en' || translating) return;
    translating = true;
    try {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(n => {
        if (n.parentElement && n.parentElement.closest('script,style')) return;
        if (n.parentElement && n.parentElement.classList.contains('product-desc')) {
          const card = n.parentElement.closest('.product-card');
          const cat = card ? card.querySelector('.product-cat')?.textContent : '';
          const catId = Object.keys(CAT_EN_DESC).find(id => translateString(CATEGORY_NAME[id]) === cat || CATEGORY_NAME[id] === cat);
          n.nodeValue = CAT_EN_DESC[catId] || 'Guaranteed quality from Madmoon.';
          return;
        }
        n.nodeValue = translateString(n.nodeValue);
      });
      (root.querySelectorAll ? root.querySelectorAll('[placeholder],[title],[aria-label]') : []).forEach(el => {
        ['placeholder', 'title', 'aria-label'].forEach(a => {
          if (el.hasAttribute(a)) el.setAttribute(a, translateString(el.getAttribute(a)));
        });
      });
      document.title = 'Madmoon | Seoudi — Shop with Confidence';
    } finally { translating = false; }
  }
  const observer = new MutationObserver(muts => {
    if (lang !== 'en' || translating) return;
    muts.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) translateTree(n); }));
  });

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    $('#lang-toggle').textContent = lang === 'en' ? 'العربية' : 'English';
    saveJSON('madmoon_lang', lang);
    if (lang === 'en') { translateTree(document.body); observer.observe(document.body, { childList: true, subtree: true }); }
    else observer.disconnect();
  }
  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    $('#theme-toggle').textContent = theme === 'dark' ? '☀️' : '🌙';
    $('#theme-toggle').setAttribute('aria-label', theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن');
    saveJSON('madmoon_theme', theme);
  }
  $('#lang-toggle').addEventListener('click', () => {
    lang = lang === 'en' ? 'ar' : 'en';
    saveJSON('madmoon_lang', lang);
    location.reload(); /* إعادة تحميل تضمن رجوع العربي كامل من غير بقايا ترجمة */
  });
  $('#theme-toggle').addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; applyTheme(); });

  /* ---------- مدخل الأدمن ---------- */
  function renderAdminEntry() {
    const isAdmin = currentUser && currentUser.role === 'admin';
    const btn = $('#account-admin-btn');
    if (btn) btn.hidden = !isAdmin;
  }
  const _authDone = authDone;
  authDone = function (user) {
    _authDone(user);
    renderAdminEntry();
    if (user && user.role === 'admin') {
      toast(lang === 'en' ? 'Welcome, admin — opening dashboard' : 'أهلًا بيك يا أدمن، بنفتح لوحة التحكم');
      if (!window.__MADMOON_TEST__) setTimeout(() => { location.href = 'Software/admins/admin_dashboard.php'; }, 700);
    }
  };
  const _renderAccount = renderAccount;
  renderAccount = function () { _renderAccount(); renderAdminEntry(); };

  /* ---------- توفير شخصي + تنبيه انخفاض سعر المفضلة ---------- */
  let totalSavings = loadJSON('madmoon_total_savings', 0);
  function renderSavings() {
    const el = $('#savings-counter');
    if (el) el.textContent = money(totalSavings);
  }
  const _addToCart = addToCart;
  addToCart = function (id, qty = 1, silent = false) {
    const p = byId(id);
    if (p && qty > 0 && p.oldPrice > p.price) {
      totalSavings += (p.oldPrice - p.price) * qty;
      saveJSON('madmoon_total_savings', totalSavings);
      renderSavings();
    }
    _addToCart(id, qty, silent);
  };
  function checkFavPriceDrops() {
    const seen = loadJSON('madmoon_fav_prices', {});
    const drops = [];
    favourites.forEach(id => {
      const p = byId(id);
      if (!p) return;
      if (seen[p.id] && p.price < seen[p.id]) drops.push(p);
      seen[p.id] = p.price;
    });
    saveJSON('madmoon_fav_prices', seen);
    if (drops.length) toast(lang === 'en'
      ? `Price drop on your favourite: ${EN_PRODUCTS[drops[0].id] || drops[0].name} is now ${money(drops[0].price)}`
      : `سعر نزل في مفضلتك: ${drops[0].name} بقى ${money(drops[0].price)}`);
  }

  /* ---------- هوك: عدّادات متحركة + ظهور عند التمرير ---------- */
  function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = Number(el.dataset.count);
      const prefix = el.dataset.prefix || '';
      const start = performance.now(), dur = 1200;
      function step(t) {
        const k = Math.min(1, (t - start) / dur);
        el.textContent = prefix + Math.round(target * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }
  function setupReveal() {
    const els = document.querySelectorAll('.section-head,.category-card,.feature,.budget-card,.report-wrap,.hero-stats li');
    if (!('IntersectionObserver' in window)) return;
    els.forEach(el => el.classList.add('reveal'));
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    els.forEach(el => io.observe(el));
  }

  /* ---------- مساعد أذكى: احتياطي موسع + رد صوتي ---------- */
  const RECIPES = [
    [/كشري/, ['أرز', 'مكرونة', 'طماطم', 'بصل'], 'مقادير الكشري الأساسية من مضمون:'],
    [/محشي|محاشي/, ['أرز', 'طماطم', 'بصل', 'خيار'], 'أساسيات المحشي من مضمون:'],
    [/بيتزا/, ['دقيق', 'موزاريلا', 'طماطم', 'جبنة'], 'مقادير بيتزا سريعة من مضمون:'],
    [/فطار|فطور|سحور/, ['عيش', 'جبنة', 'بيض', 'لبن'], 'فطار متكامل من مضمون:'],
    [/سلطة/, ['خيار', 'طماطم', 'ليمون', 'جزر'], 'مكونات سلطة طازجة من مضمون:'],
    [/عصير|سموزي/, ['برتقال', 'مانجو', 'لبن', 'سكر'], 'مكونات عصير طبيعي من مضمون:'],
    [/قهوة|شاي/, ['قهوة', 'شاي', 'سكر', 'لبن'], 'ركن المشروبات السخنة من مضمون:'],
    [/تنظيف|نضافة|نظافة/, ['مسحوق', 'كلور', 'مطهر', 'صابون'], 'أساسيات تنظيف البيت من مضمون:'],
    [/فراخ|دجاج مشوي|شوي/, ['دجاج', 'بطاطس', 'ليمون', 'ثوم'], 'تجهيزات فراخ مشوية من مضمون:'],
    [/لحمة|لحم|كباب/, ['لحم', 'بصل', 'طماطم', 'عيش'], 'تجهيزات اللحوم من مضمون:'],
  ];
  const _localFallback = localChatFallback;
  localChatFallback = function (message) {
    const text = String(message).toLowerCase().replace(/[إأآ]/g, 'ا').replace(/ة/g, 'ه');
    const pick = names => names.map(n => products.find(p => p.name.includes(n))).filter(Boolean);
    const mentioned = products.filter(p => p.name.split(/\s+/).some(w => w.length > 2 && text.includes(w.replace(/ة/g, 'ه'))));
    for (const [re, names, intro] of RECIPES) {
      if (re.test(text)) return { reply: intro + ' تقدر تضيفها كلها للسلة بضغطة واحدة، وكلها بشارة مضمون.', products: pick(names) };
    }
    if (/بديل|بدايل|غيره|شبهه/.test(text) && mentioned.length) {
      const p = mentioned[0];
      const alts = products.filter(x => x.category === p.category && String(x.id) !== String(p.id))
        .sort((a, b) => b.rating - a.rating).slice(0, 4);
      return { reply: `بدائل ${p.name} في نفس التصنيف، مرتبة بالتقييم:`, products: alts };
    }
    if (/ارخص|أرخص|اقل سعر|اوفر/.test(text)) {
      const pool = mentioned.length ? products.filter(p => p.category === mentioned[0].category) : products;
      const cheap = [...pool].sort((a, b) => a.price - b.price).slice(0, 4);
      return { reply: 'دي أرخص اختيارات متاحة دلوقتي:', products: cheap };
    }
    if (/احسن|أفضل|اعلي تقييم|جوده|جودة/.test(text)) {
      const top = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);
      return { reply: 'دي أعلى منتجاتنا تقييمًا وكلها بشارة مضمون:', products: top };
    }
    if (/دفع|كاش|فيزا|كارت|عند الاستلام/.test(text)) {
      return { reply: 'الدفع عند الاستلام كاش، وطلبك مضمون: لو أي منتج فيه مشكلة بنستبدله فورًا أو نرد قيمته.', products: [] };
    }
    if (/مواعيد|بتفتحوا|بتقفلوا|ساعات|امتي|امتى/.test(text)) {
      return { reply: 'بنخدمك يوميًا من 8 صباحًا لحد 12 منتصف الليل، والتوصيل في نفس اليوم داخل المدينة.', products: [] };
    }
    if (/عنوان|مكانكم|فرع|فين/.test(text)) {
      return { reply: 'احنا سعودي ماركت — مضمون، متجرك الإلكتروني. تقدر تطلب أونلاين ويوصلك لحد الباب، والدفع عند الاستلام، وأي مشكلة تقدر تبلغ عنها من مركز التقارير داخل الموقع.', products: [] };
    }
    if (/ارجاع|استرجاع|استبدال|رجع/.test(text)) {
      return { reply: 'حقك مضمون: لو منتج وصلك فيه مشكلة اعمل تقرير بصورة من مركز التقارير وخد رقم تذكرة، وهنستبدله أو نرد قيمته بعد المراجعة.', products: [] };
    }
    if (/طلب|طلبي|اوردر|وصل/.test(text) && !/ORD-/i.test(message)) {
      return { reply: 'عشان أتابع طلبك ابعتلي كود الطلب اللي وصلك بعد الشراء (بيبدأ بـ ORD-)، أو تابع من قسم «تتبع طلبك» في الصفحة.', products: [] };
    }
    if (/تذكره|تقرير|شكوي|شكوى/.test(text) && /حاله|حالة|وصلت|فين/.test(text)) {
      return { reply: 'تابع حالة تقريرك برقم التذكرة (بيبدأ بـ MD-) من مركز التقارير تحت، وهتلاقي مرحلته الحالية خطوة بخطوة.', products: [] };
    }
    if (/انسان|موظف|خدمه عملاء|خدمة عملاء|اكلم حد/.test(text)) {
      return { reply: 'الدعم عندنا من داخل الموقع: مركز التقارير تحت في الصفحة لعمل تقرير برقم تذكرة ومتابعة حالته، وأنا موجود هنا لأي سؤال عن المنتجات والطلبات.', products: [] };
    }
    if (/انت مين|مين انت|بتعمل ايه|تقدر تعمل/.test(text)) {
      return { reply: 'أنا مساعد التسوق الذكي في مضمون. أقدر أقترح مقادير وصفات، أرتب سلة على قد ميزانيتك، أجاوب عن أسعار ومخزون المنتجات، وأتابع طلبك بكوده.', products: [] };
    }
    return _localFallback(message);
  };

  const _fallbackV6 = localChatFallback;
  localChatFallback = function (message) {
    const text = String(message).toLowerCase().replace(/[إأآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
    const has = re => re.test(text);
    if (has(/اخزن|تخزين|احفظ|يقعد|صلاحيه|ينتهي|فريزر|تلاجه|ثلاجه/)) {
      return { reply: 'قاعدة سريعة: الخضار الورقي في التلاجة ملفوف في فوطة نضيفة، الطماطم بره التلاجة لو لسه ما استوتش، اللحوم والدواجن في الفريزر على طول لو مش هتطبخها النهارده، والألبان والبيض في أبرد رف في التلاجة بعيد عن الباب. وكل منتج عندنا مفحوص الصلاحية قبل العرض، ولو لقيت أي مشكلة بلّغنا برقم تذكرة.', products: [] };
    }
    if (has(/صحي|دايت|رجيم|سعرات|بروتين|تغذيه|فيتامين/)) {
      const healthy = products.filter(p => ['produce','dairy','meat'].includes(p.category)).sort((a,b)=>b.rating-a.rating).slice(0,4);
      return { reply: 'لو هدفك أكل أخف وأصح، ركّز على الخضار والفاكهة الطازجة والبروتين الخفيف والألبان قليلة الدسم، وقلل المقليات والسكريات. دي اختيارات كويسة تبدأ بيها من عندنا:', products: healthy };
    }
    if (has(/اطبخ|طبخ|وصفه|اكله|عشا|غدا|اكل ايه|اعمل ايه النهارده/)) {
      const picks = ['مكرونة','طماطم','جبنة','بيض'].map(n=>products.find(p=>p.name.includes(n))).filter(Boolean);
      return { reply: 'عندي أفكار سريعة: مكرونة بالصلصة والجبنة، أو شكشوكة بالبيض والطماطم، أو كشري لو عايز أكلة تشبع. قولّي اسم الأكلة اللي في دماغك وأجهز لك مقاديرها، أو ابدأ بدول:', products: picks };
    }
    if (has(/حساب|اسجل|تسجيل|اشترك|عضويه/)) {
      return { reply: 'تقدر تعمل حسابك بإيميلك في ثواني من زر «تسجيل الدخول» فوق، ورقم الموبايل اختياري. الحساب بيخليك تتابع طلباتك ومفضلتك ونقاط الولاء وتعيد طلبك بسرعة.', products: [] };
    }
    if (has(/نقط|ولاء|كوبون|خصم اضافي|برومو/)) {
      return { reply: 'عندك كوبون MADMOON10 بخصم 10% في السلة، ونقاط الولاء بتتحسب نقطة لكل 10 ج.م وبتتسجل مع كل طلب في حسابك.', products: [] };
    }
    if (has(/يوصل امتي|هيوصل|مده التوصيل|وقت التوصيل|توصيل سريع/)) {
      return { reply: 'بنوصل في نفس اليوم داخل المدينة، يوميًا من 8 صباحًا لحد 12 منتصف الليل. التوصيل مجاني فوق 300 ج.م بعد الخصم، وغير كده 25 ج.م، والدفع عند الاستلام.', products: [] };
    }
    if (has(/مين عمل|مين صاحب|عن الموقع|عن مضمون|ايه مضمون/)) {
      return { reply: 'مضمون هي علامة الثقة بتاعة سعودي ماركت: كل منتج مفحوص الجودة والصلاحية وعليه شارة ثقة، والسعر مضمون، ولو فيه مشكلة بتبلغ برقم تذكرة وتتابع لحد الحل.', products: [] };
    }
    if (has(/صباح|مساء|عامل ايه|اخبارك|ازيك/)) {
      return { reply: 'أهلًا بيك، نورتني في مضمون. قولّي طلبات بيتك النهارده وأنا أرتبها لك، أو اسألني عن سعر أو وصفة أو حالة طلب.', products: [] };
    }
    if (has(/جو|طقس|حر|برد/)) {
      return { reply: 'أنا مساعد تسوق مش نشرة جوية، بس لو الجو حر أقدر أرشح لك عصاير وفاكهة طازجة تبرد عليك. تحب أجهز لك تشكيلة؟', products: products.filter(p=>p.category==='produce').sort((a,b)=>b.rating-a.rating).slice(0,4) };
    }
    return _fallbackV6(message);
  };

  const _addMessage = addMessage;
  addMessage = function (text, who = 'bot', suggested = [], options = {}) {
    const div = _addMessage(text, who, suggested, options);
    if (lang === 'en') translateTree(div);
    return div;
  };

  /* بحث بالإنجليزي: حوّل اسم المنتج الإنجليزي لعربي قبل الفلترة */
  const searchInput = $('#search-input');
  if (searchInput) searchInput.addEventListener('input', () => {
    if (lang !== 'en') return;
    const q = searchInput.value.trim().toLowerCase();
    if (!q) return;
    const hit = FALLBACK_PRODUCTS.find(p => (EN_PRODUCTS[p.id] || '').toLowerCase().includes(q));
    if (hit) { searchTerm = hit.name.split(' ')[0]; renderProducts(); }
  });

  /* ---------- تشغيل ---------- */
  applyTheme();
  applyLang();
  renderAdminEntry();
  renderSavings();
  animateCounters();
  setupReveal();
  setTimeout(checkFavPriceDrops, 1500);
  if (lang === 'en') setTimeout(() => translateTree(document.body), 800);
})();

/* PWA: تثبيت اختياري على الموبايل، من غير ما يعطّل الموقع لو مش مدعوم */
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !window.__MADMOON_TEST__) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => { /* اختياري */ });
  });
}
