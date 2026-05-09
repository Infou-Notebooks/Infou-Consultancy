export type UserRole = 'superadmin' | 'admin' | 'customer';

export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  created_at: Date;
  updated_at: Date;
}

export type SchemeStatus = 'pending' | 'in_progress' | 'documents_required' | 'under_review' | 'approved' | 'rejected' | 'completed';

export type DocumentStatus = 'pending' | 'uploaded' | 'verified' | 'rejected';

export interface Scheme {
  id: number;
  name: string;
  description: string;
  type: string;
  created_by: number;
  created_at: Date;
  updated_at: Date;
}

export interface CustomerScheme {
  id: number;
  customer_id: number;
  scheme_id: number;
  admin_id: number;
  status: SchemeStatus;
  progress_percentage: number;
  notes: string;
  created_at: Date;
  updated_at: Date;
}

export interface Document {
  id: number;
  customer_scheme_id: number;
  name: string;
  description: string;
  file_path: string | null;
  status: DocumentStatus;
  uploaded_at: Date | null;
  verified_at: Date | null;
  verified_by: number | null;
  created_at: Date;
}

export interface ProgressUpdate {
  id: number;
  customer_scheme_id: number;
  title: string;
  description: string;
  created_by: number;
  created_at: Date;
}

export interface Notification {
  id: number;
  user_id: number;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'document_request';
  is_read: boolean;
  created_at: Date;
}

export interface ServiceReminder {
  id: number;
  customer_scheme_id: number;
  service_name: string;
  description: string;
  due_date: Date;
  is_completed: boolean;
  created_at: Date;
}
