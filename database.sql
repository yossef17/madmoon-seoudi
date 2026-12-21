CREATE DATABASE IF NOT EXISTS madmoon_db CHARACTER SET utf8mb4;
USE madmoon_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS product (
    id BIGINT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    price DECIMAL(10,2) NOT NULL
);

INSERT IGNORE INTO users (id, name, email, password) VALUES
(1, 'Test User', 'test@madmoon.local', '1234');

INSERT IGNORE INTO product (id, name, price) VALUES
(1, 'Beef Entrecote Steak', 52.50),
(2, 'Seoudi Red Eggs', 75.00),
(3, 'Rice Bag', 124.00),
(4, 'Prickly Pear', 124.00),
(5, 'Cooking Oil', 124.00),
(6, 'Meat Stick', 124.00);
