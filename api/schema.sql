-- ============================================================
--  SVS GRAND — database schema
--  Import via MySQL Workbench (File ▸ Run SQL Script) or:
--    mysql -u root -p < schema.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS svs_grand
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE svs_grand;

-- Admin users (seed one with api/tools/create_admin.php) ------
CREATE TABLE IF NOT EXISTS admin_users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  username      VARCHAR(80) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Images used across the public site --------------------------
--   section: 'home' | 'facilities' | 'gallery'
--   slot   : image key for home/facilities (e.g. 'hero','dining'); NULL for gallery
CREATE TABLE IF NOT EXISTS site_images (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  section    VARCHAR(20) NOT NULL,
  slot       VARCHAR(40) DEFAULT NULL,
  url        VARCHAR(255) NOT NULL,
  alt        VARCHAR(200) DEFAULT '',
  category   VARCHAR(40) DEFAULT NULL,
  sort_order INT DEFAULT 0,
  is_active  TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_section (section),
  INDEX idx_slot (section, slot)
) ENGINE=InnoDB;

-- Key/value settings (notify email, etc.) ---------------------
CREATE TABLE IF NOT EXISTS settings (
  k VARCHAR(60) PRIMARY KEY,
  v TEXT
) ENGINE=InnoDB;

-- Stored enquiries (a copy of every contact submission) -------
CREATE TABLE IF NOT EXISTS enquiries (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(120),
  phone      VARCHAR(40),
  email      VARCHAR(160),
  message    TEXT,
  ip         VARCHAR(45),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT IGNORE INTO settings (k, v) VALUES ('notify_email', 'owner@svsgrand.com');
