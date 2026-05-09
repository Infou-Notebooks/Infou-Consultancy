import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { api } from '../lib/api';
import type { User, UserRole } from '../types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SkeletonLoader } from '@/components/SkeletonLoader';
import { Badge } from '@/components/ui/badge';

export default function SuperAdminPage() {
  const { user, signOut } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createForm, setCreateForm] = useState({
    email: '',
    password: '',
    name: '',
    role: 'customer' as UserRole,
  });
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get<User[]>('/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId: number, newRole: UserRole) => {
    try {
      await api.patch(`/users/${userId}/role`, { role: newRole });
      fetchUsers();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to update role');
    }
  };

  const handleDeleteUser = async (userId: number) => {
    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
      await api.delete(`/users/${userId}`);
      fetchUsers();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to delete user');
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError('');
    setCreateLoading(true);

    try {
      await api.post('/users', createForm);
      setShowCreateModal(false);
      setCreateForm({ email: '', password: '', name: '', role: 'customer' });
      fetchUsers();
    } catch (error: any) {
      setCreateError(error.response?.data?.error || 'Failed to create user');
    } finally {
      setCreateLoading(false);
    }
  };

  if (loading) {
    return <SkeletonLoader />;
  }

  return (
    <div className="screen">
      {/* Navigation */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 'var(--space-md) var(--space-xl)',
        borderBottom: '1px solid var(--border)',
      }}>
        <span className="text-label">SUPER ADMIN</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)' }}>
          <span className="text-mono" style={{ color: 'var(--text-disabled)' }}>
            {user?.name.toUpperCase()}
          </span>
          <Button variant="ghost" onClick={signOut}>SIGN OUT</Button>
        </div>
      </nav>

      <main className="content">
        {/* Hero Stats */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: 'var(--space-xl)',
          marginBottom: 'var(--space-3xl)'
        }}>
          <div>
            <div className="text-label" style={{ marginBottom: 'var(--space-sm)' }}>TOTAL USERS</div>
            <div className="text-display">{users.length}</div>
          </div>
          <div>
            <div className="text-label" style={{ marginBottom: 'var(--space-sm)' }}>ADMINS</div>
            <div className="text-display" style={{ color: 'var(--status-info)' }}>
              {users.filter(u => u.role === 'admin').length}
            </div>
          </div>
          <div>
            <div className="text-label" style={{ marginBottom: 'var(--space-sm)' }}>CUSTOMERS</div>
            <div className="text-display">
              {users.filter(u => u.role === 'customer').length}
            </div>
          </div>
        </div>

        {/* User Table */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
          <div className="text-label">USER MANAGEMENT</div>
          <Button onClick={() => setShowCreateModal(true)}>CREATE USER</Button>
        </div>

        <div className="surface">
          <table className="table">
            <thead>
              <tr>
                <th>NAME</th>
                <th>EMAIL</th>
                <th>ROLE</th>
                <th>CREATED</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td className="text-mono">{u.email}</td>
                  <td>
                    {u.role === 'superadmin' ? (
                      <Badge variant="outline" style={{ 
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        padding: '6px 12px',
                        border: '1px solid var(--status-info)',
                        color: 'var(--status-info)',
                        backgroundColor: 'transparent',
                      }}>
                        SUPERADMIN
                      </Badge>
                    ) : (
                      <Select value={u.role} onValueChange={(value) => handleRoleChange(u.id, value as UserRole)}>
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="customer">Customer</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </td>
                  <td className="text-mono" style={{ color: 'var(--text-secondary)' }}>
                    {u.created_at ? new Date(u.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '—'}
                  </td>
                  <td>
                    {u.role !== 'superadmin' && (
                      <Button variant="destructive" size="sm" onClick={() => handleDeleteUser(u.id)}>
                        DELETE
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Create User Modal */}
      {showCreateModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50,
        }}>
          <div className="surface" style={{ width: '100%', maxWidth: 400, margin: 'var(--space-md)' }}>
            <div style={{ 
              padding: 'var(--space-md) var(--space-lg)', 
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <span className="text-label">CREATE USER</span>
              <button 
                onClick={() => {
                  setShowCreateModal(false);
                  setCreateError('');
                  setCreateForm({ email: '', password: '', name: '', role: 'customer' });
                }}
                className="text-mono"
                style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                CLOSE
              </button>
            </div>

            <form onSubmit={handleCreateUser} style={{ padding: 'var(--space-lg)' }}>
              {createError && (
                <div style={{ 
                  marginBottom: 'var(--space-md)',
                  padding: 'var(--space-sm)',
                  border: '1px solid var(--status-error)',
                }}>
                  <span className="text-mono status-error">[ERROR: {createError.toUpperCase()}]</span>
                </div>
              )}

              <div style={{ marginBottom: 'var(--space-md)' }}>
                <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>
                  NAME
                </label>
                <Input
                  type="text"
                  required
                  value={createForm.name}
                  onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
                />
              </div>

              <div style={{ marginBottom: 'var(--space-md)' }}>
                <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>
                  EMAIL
                </label>
                <Input
                  type="email"
                  required
                  value={createForm.email}
                  onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                />
              </div>

              <div style={{ marginBottom: 'var(--space-md)' }}>
                <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>
                  PASSWORD
                </label>
                <Input
                  type="password"
                  required
                  minLength={6}
                  value={createForm.password}
                  onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
                />
              </div>

              <div style={{ marginBottom: 'var(--space-lg)' }}>
                <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>
                  ROLE
                </label>
                <Select value={createForm.role} onValueChange={(value) => setCreateForm({ ...createForm, role: value as UserRole })}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="customer">Customer</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={createLoading}
              >
                {createLoading ? '[CREATING...]' : 'CREATE USER'}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
