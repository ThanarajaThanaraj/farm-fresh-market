-- ============================================================
-- Patch: refresh image URLs to a reliable placeholder service.
-- Run this if you already ran the old seed.sql and just want to
-- fix broken images without dropping/recreating your tables.
-- ============================================================
USE farm_fresh_market;

UPDATE categories SET category_image = 'https://picsum.photos/seed/milk-dairy/600/450'      WHERE category_name = 'Milk & Dairy';
UPDATE categories SET category_image = 'https://picsum.photos/seed/goat-farm/600/450'        WHERE category_name = 'Goat Farm';
UPDATE categories SET category_image = 'https://picsum.photos/seed/chicken-farm/600/450'     WHERE category_name = 'Chicken Farm';
UPDATE categories SET category_image = 'https://picsum.photos/seed/eggs-farm/600/450'        WHERE category_name = 'Eggs';
UPDATE categories SET category_image = 'https://picsum.photos/seed/freshwater-fish/600/450'  WHERE category_name = 'Fresh Water Fish';
UPDATE categories SET category_image = 'https://picsum.photos/seed/sea-fish/600/450'         WHERE category_name = 'Sea Fish';
UPDATE categories SET category_image = 'https://picsum.photos/seed/freshwater-prawn/600/450' WHERE category_name = 'Fresh Water Prawn';
UPDATE categories SET category_image = 'https://picsum.photos/seed/sea-prawn/600/450'        WHERE category_name = 'Sea Prawn';
UPDATE categories SET category_image = 'https://picsum.photos/seed/crab-farm/600/450'        WHERE category_name = 'Crab';
UPDATE categories SET category_image = 'https://picsum.photos/seed/meat-farm/600/450'        WHERE category_name = 'Meat';

UPDATE products SET product_image = 'https://picsum.photos/seed/cow-milk/600/600'       WHERE product_name = 'Farm Fresh Cow Milk';
UPDATE products SET product_image = 'https://picsum.photos/seed/paneer/600/600'         WHERE product_name = 'Homemade Paneer';
UPDATE products SET product_image = 'https://picsum.photos/seed/curd/600/600'           WHERE product_name = 'Natural Curd';
UPDATE products SET product_image = 'https://picsum.photos/seed/goat-milk/600/600'      WHERE product_name = 'Goat Milk';
UPDATE products SET product_image = 'https://picsum.photos/seed/goat-meat/600/600'      WHERE product_name = 'Farm Raised Goat Meat';
UPDATE products SET product_image = 'https://picsum.photos/seed/chicken-whole/600/600'  WHERE product_name = 'Free Range Chicken';
UPDATE products SET product_image = 'https://picsum.photos/seed/chicken-breast/600/600' WHERE product_name = 'Chicken Breast Boneless';
UPDATE products SET product_image = 'https://picsum.photos/seed/country-eggs/600/600'   WHERE product_name = 'Farm Fresh Country Eggs';
UPDATE products SET product_image = 'https://picsum.photos/seed/egg-tray/600/600'       WHERE product_name = 'White Eggs Tray (30 pcs)';
UPDATE products SET product_image = 'https://picsum.photos/seed/rohu-fish/600/600'      WHERE product_name = 'Rohu Fish';
UPDATE products SET product_image = 'https://picsum.photos/seed/catla-fish/600/600'     WHERE product_name = 'Catla Fish';
UPDATE products SET product_image = 'https://picsum.photos/seed/pomfret/600/600'        WHERE product_name = 'Pomfret';
UPDATE products SET product_image = 'https://picsum.photos/seed/mackerel/600/600'       WHERE product_name = 'Sea Mackerel';
UPDATE products SET product_image = 'https://picsum.photos/seed/scampi/600/600'         WHERE product_name = 'Fresh Water Scampi';
UPDATE products SET product_image = 'https://picsum.photos/seed/tiger-prawns/600/600'   WHERE product_name = 'Sea Tiger Prawns';
UPDATE products SET product_image = 'https://picsum.photos/seed/mud-crab/600/600'       WHERE product_name = 'Mud Crab';
UPDATE products SET product_image = 'https://picsum.photos/seed/mutton-curry/600/600'   WHERE product_name = 'Mutton Curry Cut';
UPDATE products SET product_image = 'https://picsum.photos/seed/beef-cubes/600/600'     WHERE product_name = 'Premium Beef Cubes';
