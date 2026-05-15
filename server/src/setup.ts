import { hashPassword } from './auth';
import pool from './db';

// SQL to create all tables - run this in TiDB Cloud console
console.log(`
===========================================
Run the following SQL in TiDB Cloud Console:
===========================================

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  role ENUM('superadmin', 'admin', 'customer') NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role)
);

-- Schemes table
CREATE TABLE IF NOT EXISTS schemes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  type VARCHAR(100) NOT NULL,
  created_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id),
  INDEX idx_type (type)
);

-- Customer Schemes (enrollments) table
CREATE TABLE IF NOT EXISTS customer_schemes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  scheme_id INT NOT NULL,
  admin_id INT NOT NULL,
  status ENUM('pending', 'in_progress', 'documents_required', 'under_review', 'approved', 'rejected', 'completed') DEFAULT 'pending',
  progress_percentage INT DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES users(id),
  FOREIGN KEY (scheme_id) REFERENCES schemes(id),
  FOREIGN KEY (admin_id) REFERENCES users(id),
  UNIQUE KEY unique_enrollment (customer_id, scheme_id),
  INDEX idx_status (status),
  INDEX idx_customer (customer_id),
  INDEX idx_admin (admin_id)
);

-- Documents table
CREATE TABLE IF NOT EXISTS documents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_scheme_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  file_path VARCHAR(500),
  status ENUM('pending', 'uploaded', 'verified', 'rejected') DEFAULT 'pending',
  uploaded_at TIMESTAMP NULL,
  verified_at TIMESTAMP NULL,
  verified_by INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_scheme_id) REFERENCES customer_schemes(id),
  FOREIGN KEY (verified_by) REFERENCES users(id),
  INDEX idx_status (status)
);

-- Progress Updates table
CREATE TABLE IF NOT EXISTS progress_updates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_scheme_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  created_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_scheme_id) REFERENCES customer_schemes(id),
  FOREIGN KEY (created_by) REFERENCES users(id),
  INDEX idx_customer_scheme (customer_scheme_id)
);

-- Notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT,
  type ENUM('info', 'warning', 'success', 'document_request') DEFAULT 'info',
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  INDEX idx_user_read (user_id, is_read)
);

-- Contact Messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  source_page VARCHAR(255) NULL,
  status ENUM('new', 'in_progress', 'resolved') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_contact_status_created (status, created_at),
  INDEX idx_contact_email (email)
);

-- Service Reminders table
CREATE TABLE IF NOT EXISTS service_reminders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_scheme_id INT NOT NULL,
  service_name VARCHAR(255) NOT NULL,
  description TEXT,
  due_date DATE NOT NULL,
  is_completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_scheme_id) REFERENCES customer_schemes(id),
  INDEX idx_due_date (due_date),
  INDEX idx_completed (is_completed)
);

===========================================
After creating the tables, run: bun run init-superadmin
===========================================
`);

process.exit(0);
