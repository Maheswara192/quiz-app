-- Create schema if it doesn't exist
CREATE DATABASE IF NOT EXISTS `quiz_app_db`;
USE `quiz_app_db`;

-- Chapters table
CREATE TABLE IF NOT EXISTS `chapters` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `grade` VARCHAR(50) NOT NULL,
  `subject` VARCHAR(50) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `pdf_page` INT DEFAULT 1,
  `chapter_index` INT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_grade_subject` (`grade`, `subject`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Keywords table
CREATE TABLE IF NOT EXISTS `keywords` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `chapter_id` INT NOT NULL,
  `word` VARCHAR(255) NOT NULL,
  `explanation` TEXT,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`chapter_id`) REFERENCES `chapters`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Note: Static defaults from chaptersData.js will be migrated automatically 
-- by the frontend the first time they are loaded, or we could insert them here.
