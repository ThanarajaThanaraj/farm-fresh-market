-- ============================================================
-- Farm Fresh Market — Database Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS farm_fresh_market
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE farm_fresh_market;

-- ------------------------------------------------------------
-- categories
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS categories (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  category_name  VARCHAR(120)      NOT NULL,
  category_image VARCHAR(500)      NOT NULL,
  status         TINYINT(1)        NOT NULL DEFAULT 1,  -- 1 = active, 0 = inactive
  created_at     TIMESTAMP         NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP         NOT NULL DEFAULT CURRENT_TIMESTAMP
                                    ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_category_name (category_name)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- products
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS products (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  category_id    INT               NOT NULL,
  product_name   VARCHAR(180)      NOT NULL,
  description    VARCHAR(500)      DEFAULT NULL,
  product_image  VARCHAR(500)      NOT NULL,
  price          DECIMAL(10,2)     NOT NULL DEFAULT 0.00,
  stock          INT               NOT NULL DEFAULT 0,
  unit           ENUM('Kg','Litre','Piece') NOT NULL DEFAULT 'Piece',
  is_featured    TINYINT(1)        NOT NULL DEFAULT 0,
  is_popular     TINYINT(1)        NOT NULL DEFAULT 0,
  status         TINYINT(1)        NOT NULL DEFAULT 1,  -- 1 = active, 0 = inactive
  created_at     TIMESTAMP         NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP         NOT NULL DEFAULT CURRENT_TIMESTAMP
                                    ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_products_category
    FOREIGN KEY (category_id) REFERENCES categories(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX idx_products_category (category_id),
  INDEX idx_products_featured (is_featured),
  INDEX idx_products_popular (is_popular),
  FULLTEXT INDEX idx_products_search (product_name, description)
) ENGINE=InnoDB;
