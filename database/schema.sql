-- ============================================================
-- Insurance Claim Processing System - MySQL Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS insurance_db;
USE insurance_db;

CREATE TABLE IF NOT EXISTS Users (
  user_id    INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(100) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  role       VARCHAR(20)  NOT NULL DEFAULT 'user',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role  (role)
);

CREATE TABLE IF NOT EXISTS Policies (
  policy_id   INT AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(100)  NOT NULL,
  description TEXT,
  premium     DECIMAL(10,2) NOT NULL,
  category    VARCHAR(50)   NOT NULL,
  coverage    DECIMAL(12,2) DEFAULT 0.00,
  duration    VARCHAR(50),
  is_active   TINYINT(1)    DEFAULT 1,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_active   (is_active)
);

CREATE TABLE IF NOT EXISTS Cart (
  cart_id    INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_cart (user_id)
);

CREATE TABLE IF NOT EXISTS Cart_Items (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  cart_id    INT NOT NULL,
  policy_id  INT NOT NULL,
  quantity   INT NOT NULL DEFAULT 1,
  added_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (cart_id)   REFERENCES Cart(cart_id)       ON DELETE CASCADE,
  FOREIGN KEY (policy_id) REFERENCES Policies(policy_id) ON DELETE CASCADE,
  UNIQUE KEY unique_cart_policy (cart_id, policy_id)
);

CREATE TABLE IF NOT EXISTS Claims (
  claim_id    INT AUTO_INCREMENT PRIMARY KEY,
  user_id     INT NOT NULL,
  policy_id   INT NOT NULL,
  status      VARCHAR(20) NOT NULL DEFAULT 'Pending',
  description TEXT,
  claim_date  DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id)   REFERENCES Users(user_id)       ON DELETE CASCADE,
  FOREIGN KEY (policy_id) REFERENCES Policies(policy_id)  ON DELETE CASCADE,
  INDEX idx_status (status),
  INDEX idx_date   (claim_date)
);

CREATE TABLE IF NOT EXISTS Payments (
  payment_id     INT AUTO_INCREMENT PRIMARY KEY,
  user_id        INT NOT NULL,
  amount         DECIMAL(10,2) NOT NULL,
  payment_status VARCHAR(20)   NOT NULL DEFAULT 'Success',
  method         VARCHAR(50)   DEFAULT 'Online',
  transaction_id VARCHAR(100)  UNIQUE,
  date           DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
  INDEX idx_payment_status (payment_status)
);

-- ============================================================
-- SAMPLE DATA
-- ============================================================
-- All sample passwords = "admin123" (bcrypt hashed)
INSERT INTO Users (name, email, password, role) VALUES
('Admin User',  'admin@insurance.com', '$2b$10$rOzJqzS4fLdI7kCEI7q8J.zP3yGDV1v1LxjsY2gC1yQHe3.zY3YiC', 'admin'),
('Ravi Kumar',  'ravi@example.com',    '$2b$10$rOzJqzS4fLdI7kCEI7q8J.zP3yGDV1v1LxjsY2gC1yQHe3.zY3YiC', 'user'),
('Priya Singh', 'priya@example.com',   '$2b$10$rOzJqzS4fLdI7kCEI7q8J.zP3yGDV1v1LxjsY2gC1yQHe3.zY3YiC', 'user');

INSERT INTO Policies (title, description, premium, category, coverage, duration) VALUES
('HealthGuard Basic',         'Covers hospitalization, surgeries, and doctor visits.',   2500.00, 'Health',  500000.00,  '1 Year'),
('HealthGuard Premium',       'Covers everything in Basic plus dental and vision care.',  5000.00, 'Health',  1000000.00, '1 Year'),
('AutoShield Standard',       'Third-party liability and own-damage cover.',              3000.00, 'Vehicle', 300000.00,  '1 Year'),
('AutoShield Comprehensive',  'Full cover including natural calamities and theft.',       6000.00, 'Vehicle', 600000.00,  '1 Year'),
('LifeSecure Term',           'Pure term life insurance with high sum assured.',          1200.00, 'Life',    5000000.00, '20 Years'),
('LifeSecure Endowment',      'Life cover plus savings benefit at maturity.',             8000.00, 'Life',    2000000.00, '15 Years');

INSERT INTO Cart (user_id) VALUES (2);
INSERT INTO Cart_Items (cart_id, policy_id, quantity) VALUES (1, 1, 1), (1, 3, 1);

INSERT INTO Claims (user_id, policy_id, status, description) VALUES
(2, 1, 'Approved', 'Hospitalization claim for knee surgery.'),
(2, 3, 'Pending',  'Vehicle damage claim due to road accident.'),
(3, 2, 'Rejected', 'Claim rejected: pre-existing condition exclusion.');

INSERT INTO Payments (user_id, amount, payment_status, method, transaction_id) VALUES
(2, 2500.00, 'Success', 'Online', 'TXN20240001'),
(2, 3000.00, 'Success', 'Online', 'TXN20240002'),
(3, 5000.00, 'Success', 'Online', 'TXN20240003');

-- ============================================================
-- USEFUL JOIN QUERIES (for viva demonstration)
-- ============================================================
-- 1. All claims with user and policy details
-- SELECT c.claim_id, u.name, p.title, c.status, c.claim_date
-- FROM Claims c
-- JOIN Users    u ON c.user_id   = u.user_id
-- JOIN Policies p ON c.policy_id = p.policy_id
-- ORDER BY c.claim_date DESC;

-- 2. Cart summary with totals
-- SELECT u.name, p.title, ci.quantity, p.premium,
--        (ci.quantity * p.premium) AS total
-- FROM Cart_Items ci
-- JOIN Cart ca ON ci.cart_id   = ca.cart_id
-- JOIN Users u  ON ca.user_id  = u.user_id
-- JOIN Policies p ON ci.policy_id = p.policy_id;