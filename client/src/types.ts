export type UserRole = 'superadmin' | 'admin' | 'customer';

export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  created_at?: string;
  updated_at?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
}

export type SchemeStatus = 'pending' | 'in_progress' | 'documents_required' | 'under_review' | 'approved' | 'rejected' | 'completed';

export type DocumentStatus = 'pending' | 'uploaded' | 'verified' | 'rejected';

export interface Scheme {
  id: number;
  name: string;
  description: string;
  type: string;
  created_by: number;
  created_by_name?: string;
  created_at: string;
  updated_at: string;
}

export interface CustomerScheme {
  id: number;
  customer_id: number;
  scheme_id: number;
  admin_id: number;
  status: SchemeStatus;
  progress_percentage: number;
  notes: string;
  customer_name?: string;
  customer_email?: string;
  scheme_name?: string;
  scheme_description?: string;
  scheme_type?: string;
  admin_name?: string;
  created_at: string;
  updated_at: string;
}

export interface Document {
  id: number;
  customer_scheme_id: number;
  name: string;
  description: string;
  file_path: string | null;
  status: DocumentStatus;
  uploaded_at: string | null;
  verified_at: string | null;
  verified_by: number | null;
  verified_by_name?: string;
  created_at: string;
}

export interface ProgressUpdate {
  id: number;
  customer_scheme_id: number;
  title: string;
  description: string;
  created_by: number;
  created_by_name?: string;
  created_at: string;
}

export interface Notification {
  id: number;
  user_id: number;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'document_request';
  is_read: boolean;
  created_at: string;
}

export interface ServiceReminder {
  id: number;
  customer_scheme_id: number;
  service_name: string;
  description: string;
  due_date: string;
  is_completed: boolean;
  scheme_name?: string;
  created_at: string;
}
