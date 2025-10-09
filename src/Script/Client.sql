CREATE DATABASE IF NOT EXISTS vitalink_main;

USE vitalink_main;


CREATE TABLE IF NOT EXISTS client (
    client_id INT PRIMARY KEY AUTO_INCREMENT,
    client_social_id VARCHAR(512) UNIQUE DEFAULT NULL,
    client_social_provider ENUM('GOOGLE', 'APPLE', 'X', 'FACEBOOK', 'LOCAL'),
    client_avatar TEXT DEFAULT NULL,
    client_name VARCHAR(255) NOT NULL,
    client_phone VARCHAR(20) NOT NULL,
    client_email VARCHAR(255) NOT NULL,
    client_is_golden BOOLEAN DEFAULT FALSE,
    client_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    client_update TIMESTAMP DEFAULT CURRENT_TIMESTAMP on UPDATE CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS credentials  (
    credentials_id INT PRIMARY KEY AUTO_INCREMENT,
    credentials_client_id INT NOT NULL,
    credentials_key TEXT DEFAULT NULL
);
CREATE TABLE IF NOT EXISTS client_sessions (
    client_sessions_id INT PRIMARY KEY AUTO_INCREMENT,
    client_sessions_client_id INT NOT NULL,
    client_sessions_last_login TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    client_sessions_count INT DEFAULT 0
);
