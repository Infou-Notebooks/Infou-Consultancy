import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import type { Notification } from '../types';
import { Button } from '@/components/ui/button';
import { SkeletonLoader } from '@/components/SkeletonLoader';

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await api.get<Notification[]>('/notifications');
      setNotifications(response.data);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id: number) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications(notifications.map(n => n.id === id ? { ...n, is_read: true } : n));
    } catch (error) {
      console.error('Failed to mark as read:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.post('/notifications/mark-all-read');
      setNotifications(notifications.map(n => ({ ...n, is_read: true })));
    } catch (error) {
      console.error('Failed to mark all as read:', error);
    }
  };

  if (loading) {
    return <SkeletonLoader />;
  }

  return (
    <div className="screen">
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 'var(--space-md) var(--space-xl)',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <Button variant="ghost" onClick={() => navigate(-1)}>← BACK</Button>
          <span className="text-label">NOTIFICATIONS</span>
        </div>
        {notifications.some(n => !n.is_read) && (
          <Button variant="ghost" onClick={markAllAsRead}>MARK ALL READ</Button>
        )}
      </nav>

      <main className="content" style={{ paddingTop: 'var(--space-2xl)' }}>
        {notifications.length === 0 ? (
          <div style={{ textAlign: 'center', paddingTop: 'var(--space-3xl)' }}>
            <span className="text-mono" style={{ color: 'var(--text-disabled)' }}>[NO NOTIFICATIONS]</span>
          </div>
        ) : (
          <div className="surface">
            {notifications.map((n) => (
              <div key={n.id} style={{ 
                padding: 'var(--space-xl) var(--space-lg)', 
                borderBottom: '1px solid var(--border)', 
                opacity: n.is_read ? 0.5 : 1 
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-lg)' }}>
                  <div style={{ flex: 1 }}>
                    <div className="text-headline" style={{ marginBottom: 'var(--space-sm)' }}>{n.title}</div>
                    <div className="text-body" style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-md)' }}>{n.message}</div>
                    <div className="text-label">
                      {new Date(n.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                  {!n.is_read && (
                    <Button variant="outline" size="sm" onClick={() => markAsRead(n.id)}>
                      READ
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
