CREATE DATABASE IF NOT EXISTS embliss_db;

USE embliss_db;

CREATE TABLE IF NOT EXISTS preorders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_name VARCHAR(255) NOT NULL,
  product_price DECIMAL(10, 2) NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  phone_number VARCHAR(20) NOT NULL,
  email VARCHAR(255) NOT NULL,
  gift_wrap ENUM('Yes', 'No') NOT NULL,
  order_status VARCHAR(50) DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
