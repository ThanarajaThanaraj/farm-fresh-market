USE farm_fresh_market;

-- ------------------------------------------------------------
-- Categories
-- Images use picsum.photos with a fixed seed per category, so every
-- URL is guaranteed to resolve to a real image (no risk of a broken
-- link from a guessed Unsplash photo ID).
-- ------------------------------------------------------------
INSERT INTO categories (category_name, category_image, status) VALUES
('Milk & Dairy',       'https://picsum.photos/seed/milk-dairy/600/450', 1),
('Goat Farm',          'https://picsum.photos/seed/goat-farm/600/450', 1),
('Chicken Farm',       'https://picsum.photos/seed/chicken-farm/600/450', 1),
('Eggs',               'https://picsum.photos/seed/eggs-farm/600/450', 1),
('Fresh Water Fish',   'https://picsum.photos/seed/freshwater-fish/600/450', 1),
('Sea Fish',           'https://picsum.photos/seed/sea-fish/600/450', 1),
('Fresh Water Prawn',  'https://picsum.photos/seed/freshwater-prawn/600/450', 1),
('Sea Prawn',          'https://picsum.photos/seed/sea-prawn/600/450', 1),
('Crab',               'https://picsum.photos/seed/crab-farm/600/450', 1),
('Meat',               'https://picsum.photos/seed/meat-farm/600/450', 1);

-- ------------------------------------------------------------
-- Products (a handful per category, tagged featured/popular)
-- ------------------------------------------------------------
INSERT INTO products (category_id, product_name, description, product_image, price, stock, unit, is_featured, is_popular, status) VALUES
(1, 'Farm Fresh Cow Milk',      'Pure, pasteurized cow milk delivered fresh daily.',        'https://picsum.photos/seed/cow-milk/600/600', 65.00, 120, 'Litre', 1, 1, 1),
(1, 'Homemade Paneer',         'Soft cottage cheese made from full-cream milk.',            'https://picsum.photos/seed/paneer/600/600', 320.00, 40, 'Kg', 1, 0, 1),
(1, 'Natural Curd',            'Thick, creamy curd set the traditional way.',               'https://picsum.photos/seed/curd/600/600', 90.00, 80, 'Kg', 0, 1, 1),
(2, 'Goat Milk',                'Nutrient-rich goat milk, easy to digest.',                  'https://picsum.photos/seed/goat-milk/600/600', 150.00, 30, 'Litre', 0, 0, 1),
(2, 'Farm Raised Goat Meat',    'Lean, tender goat meat from free-range farms.',             'https://picsum.photos/seed/goat-meat/600/600', 780.00, 25, 'Kg', 1, 1, 1),
(3, 'Free Range Chicken',       'Whole chicken raised without hormones.',                    'https://picsum.photos/seed/chicken-whole/600/600', 220.00, 60, 'Kg', 1, 1, 1),
(3, 'Chicken Breast Boneless',  'Skinless, boneless chicken breast fillets.',                'https://picsum.photos/seed/chicken-breast/600/600', 260.00, 55, 'Kg', 0, 1, 1),
(4, 'Farm Fresh Country Eggs',  'Free-range country eggs, rich in flavour.',                 'https://picsum.photos/seed/country-eggs/600/600', 8.00, 500, 'Piece', 1, 1, 1),
(4, 'White Eggs Tray (30 pcs)', 'Bulk tray of farm-fresh white eggs.',                       'https://picsum.photos/seed/egg-tray/600/600', 210.00, 90, 'Piece', 0, 0, 1),
(5, 'Rohu Fish',                'Fresh river Rohu, cleaned and ready to cook.',              'https://picsum.photos/seed/rohu-fish/600/600', 280.00, 45, 'Kg', 1, 1, 1),
(5, 'Catla Fish',               'Farm-raised Catla with firm, sweet flesh.',                 'https://picsum.photos/seed/catla-fish/600/600', 260.00, 35, 'Kg', 0, 0, 1),
(6, 'Pomfret',                  'Silver pomfret, netted fresh from the coast.',              'https://picsum.photos/seed/pomfret/600/600', 650.00, 20, 'Kg', 1, 1, 1),
(6, 'Sea Mackerel',             'Firm, flavourful mackerel straight from the sea.',          'https://picsum.photos/seed/mackerel/600/600', 380.00, 30, 'Kg', 0, 0, 1),
(7, 'Fresh Water Scampi',       'Large freshwater prawns, deveined and cleaned.',            'https://picsum.photos/seed/scampi/600/600', 720.00, 18, 'Kg', 0, 1, 1),
(8, 'Sea Tiger Prawns',         'Jumbo tiger prawns caught fresh from the sea.',             'https://picsum.photos/seed/tiger-prawns/600/600', 890.00, 15, 'Kg', 1, 1, 1),
(9, 'Mud Crab',                 'Whole mud crabs, live-caught and cleaned.',                 'https://picsum.photos/seed/mud-crab/600/600', 950.00, 12, 'Kg', 1, 0, 1),
(10,'Mutton Curry Cut',         'Tender mutton, curry cut for classic recipes.',             'https://picsum.photos/seed/mutton-curry/600/600', 820.00, 28, 'Kg', 1, 1, 1),
(10,'Premium Beef Cubes',       'Well-marbled beef, cubed for stews and grills.',            'https://picsum.photos/seed/beef-cubes/600/600', 540.00, 22, 'Kg', 0, 1, 1);
