import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Status class mapping for enrollment/document statuses
export function getStatusClass(status: string): string {
  switch (status) {
    case 'completed': return 'status-success';
    case 'approved': return 'status-success';
    case 'in_progress': return 'status-info';
    case 'under_review': return 'status-warning';
    case 'documents_required': return 'status-warning';
    case 'rejected': return 'status-error';
    default: return '';
  }
}

// Document status class mapping
export function getDocStatusClass(status: string): string {
  switch (status) {
    case 'verified': return 'status-success';
    case 'uploaded': return 'status-info';
    case 'rejected': return 'status-error';
    default: return '';
  }
}

// Format date consistently across pages
export function formatDate(date: string, options: 'short' | 'full' = 'short'): string {
  const dateObj = new Date(date);
  if (options === 'short') {
    return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
  return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
