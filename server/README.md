# InfoU Consultancy - Role-Based Scheme Management System

A comprehensive role-based authentication and scheme management system for consultancy services.

## User Roles

- **superadmin** - Full access: Create users, manage all schemes, oversee all operations
- **admin** - Manage customers, create schemes, handle enrollments, track progress
- **customer** - View their enrolled schemes, upload documents, receive notifications

## Features

### Admin Features
- Create and manage schemes (MSME, GST, FSSAI, ISO, Trademark, etc.)
- Enroll customers in schemes
- Track customer progress
- Request documents from customers
- Schedule upcoming services
- Send notifications

### Customer Features
- View enrolled schemes with progress tracking
- Upload requested documents
- Receive notifications for updates and document requests
- View upcoming service reminders

## Setup Instructions

### 1. Create Database Tables in TiDB Cloud

Run the following SQL in your TiDB Cloud console:

```sql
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
```

### 2. Initialize the Default Superadmin

```bash
cd server
bun run init-superadmin
```

This creates a default superadmin with:
- Email: `superadmin@infou.com`
- Password: `superadmin123`

### 3. Start the Servers

```bash
# Server (terminal 1)
cd server
bun run dev

# Client (terminal 2)
cd client
bun run dev
```

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login |

### Users (Superadmin only for creation)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List all users |
| POST | `/api/users` | Create user (superadmin) |
| GET | `/api/users/me` | Get current user |
| PATCH | `/api/users/:id/role` | Update role (superadmin) |
| DELETE | `/api/users/:id` | Delete user (superadmin) |

### Schemes
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/api/schemes` | admin, superadmin | List all schemes |
| GET | `/api/schemes/available` | All | List available schemes |
| POST | `/api/schemes` | admin, superadmin | Create scheme |
| PUT | `/api/schemes/:id` | admin, superadmin | Update scheme |
| DELETE | `/api/schemes/:id` | superadmin | Delete scheme |

### Enrollments
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/api/enrollments` | admin, superadmin | List all enrollments |
| GET | `/api/enrollments/my` | customer | Get my enrollments |
| GET | `/api/enrollments/:id` | All | Get enrollment details |
| POST | `/api/enrollments` | admin, superadmin | Enroll customer |
| PATCH | `/api/enrollments/:id/progress` | admin, superadmin | Update progress |
| GET | `/api/enrollments/:id/progress-updates` | All | Get progress history |

### Documents
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| POST | `/api/documents/request/:enrollmentId` | admin, superadmin | Request document |
| GET | `/api/documents/:enrollmentId` | All | Get documents |
| POST | `/api/documents/upload/:documentId` | customer | Upload document |
| POST | `/api/documents/verify/:documentId` | admin, superadmin | Verify/reject document |

### Notifications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notifications` | Get my notifications |
| GET | `/api/notifications/unread-count` | Get unread count |
| PATCH | `/api/notifications/:id/read` | Mark as read |
| POST | `/api/notifications/mark-all-read` | Mark all as read |

### Services
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/api/services/:enrollmentId` | All | Get services |
| GET | `/api/services/upcoming/my` | customer | Get my upcoming services |
| POST | `/api/services/:enrollmentId` | admin, superadmin | Create service reminder |
| PATCH | `/api/services/:id/complete` | admin, superadmin | Mark complete |

## Scheme Types Supported

- MSME Registration
- GST Registration
- FSSAI License
- ISO Certification
- Trademark Registration
- Other (custom)

## Workflow

1. Superadmin creates admin users
2. Admin creates schemes and customer accounts
3. Admin enrolls customers in schemes
4. Admin tracks progress and requests documents
5. Customers upload documents
6. Admin verifies documents and updates progress
7. System sends notifications at each step
8. Admin schedules upcoming service reminders
