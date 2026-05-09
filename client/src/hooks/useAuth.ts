import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { api } from '../lib/api';
import type { User } from '../types';

interface LoginResponse {
  user: User;
  token: string;
  message: string;
}

export function useAuth() {
  const navigate = useNavigate();
  const { user, token, isAuthenticated, login, logout } = useAuthStore();

  const signIn = async (email: string, password: string) => {
    const response = await api.post<LoginResponse>('/auth/login', { email, password });
    login(response.data.user, response.data.token);
    return response.data.user;
  };

  const signOut = () => {
    logout();
    navigate('/login');
  };

  const hasRole = (roles: string | string[]) => {
    if (!user) return false;
    const roleList = Array.isArray(roles) ? roles : [roles];
    return roleList.includes(user.role);
  };

  return {
    user,
    token,
    isAuthenticated,
    signIn,
    signOut,
    hasRole,
  };
}
