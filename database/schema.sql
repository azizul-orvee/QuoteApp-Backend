-- Quotes App Database Schema
-- Run this file to create the database structure

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS quotes_app;
USE quotes_app;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Quotes table
CREATE TABLE IF NOT EXISTS quotes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  content TEXT NOT NULL,
  author_id INT NOT NULL,
  author_name VARCHAR(50) NOT NULL,
  likes_count INT DEFAULT 0,
  dislikes_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Reactions table
CREATE TABLE IF NOT EXISTS reactions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  quote_id INT NOT NULL,
  reaction_type ENUM('like', 'dislike') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (quote_id) REFERENCES quotes(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_quote (user_id, quote_id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_quotes_author ON quotes(author_id);
CREATE INDEX IF NOT EXISTS idx_quotes_created ON quotes(created_at);
CREATE INDEX IF NOT EXISTS idx_quotes_likes ON quotes(likes_count);
CREATE INDEX IF NOT EXISTS idx_reactions_user ON reactions(user_id);
CREATE INDEX IF NOT EXISTS idx_reactions_quote ON reactions(quote_id);
CREATE INDEX IF NOT EXISTS idx_reactions_type ON reactions(reaction_type);

-- Insert sample data for testing
INSERT INTO users (username, email, password) VALUES
('demo_user', 'demo@example.com', '$2b$10$demo_hash_placeholder'),
('john_doe', 'john@example.com', '$2b$10$demo_hash_placeholder'),
('jane_smith', 'jane@example.com', '$2b$10$demo_hash_placeholder')
ON DUPLICATE KEY UPDATE username = username;

INSERT INTO quotes (content, author_id, author_name) VALUES
('Be the change you wish to see in the world.', 1, 'demo_user'),
('The only way to do great work is to love what you do.', 2, 'john_doe'),
('Life is what happens when you\'re busy making other plans.', 3, 'jane_smith'),
('Success is not final, failure is not fatal: it is the courage to continue that counts.', 1, 'demo_user')
ON DUPLICATE KEY UPDATE content = content;

-- Show table structure
DESCRIBE users;
DESCRIBE quotes;
DESCRIBE reactions;
