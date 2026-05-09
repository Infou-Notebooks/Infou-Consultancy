import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { api } from '../lib/api';
import type { CustomerScheme, ServiceReminder, Notification } from '../types';
import { Button } from '@/components/ui/button';
import { SkeletonLoader } from '@/components/SkeletonLoader';

export default function DashboardPage() {
  const { user, signOut, hasRole } = useAuth();
  const [enrollments, setEnrollments] = useState<CustomerScheme[]>([]);
  const [upcomingServices, setUpcomingServices] = useState<ServiceReminder[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.role === 'customer') {
      fetchCustomerData();
    } else {
      fetchAdminData();
    }
  }, [user]);

  const fetchCustomerData = async () => {
    try {
      const [enrollmentsRes, servicesRes, notificationsRes, unreadRes] = await Promise.all([
        api.get<CustomerScheme[]>('/enrollments/my'),
        api.get<ServiceReminder[]>('/services/upcoming/my'),
        api.get<Notification[]>('/notifications'),
        api.get<{ count: number }>('/notifications/unread-count'),
      ]);
      setEnrollments(enrollmentsRes.data);
      setUpcomingServices(servicesRes.data);
      setNotifications(notificationsRes.data.slice(0, 5));
      setUnreadCount(unreadRes.data.count);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAdminData = async () => {
    try {
      const [notificationsRes, unreadRes] = await Promise.all([
        api.get<Notification[]>('/notifications'),
        api.get<{ count: number }>('/notifications/unread-count'),
      ]);
      setNotifications(notificationsRes.data.slice(0, 5));
      setUnreadCount(unreadRes.data.count);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'status-success';
      case 'approved': return 'status-success';
      case 'in_progress': return 'status-info';
      case 'under_review': return 'status-warning';
      case 'documents_required': return 'status-warning';
      case 'rejected': return 'status-error';
      default: return '';
    }
  };

  const daysUntil = (date: string) => {
    return Math.ceil((new Date(date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  };

  if (loading) {
    return <SkeletonLoader />;
  }

  return (
    <div className="screen">
      {/* Navigation - Tertiary Layer */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 'var(--space-md) var(--space-xl)',
        borderBottom: '1px solid var(--border)',
      }}>
        <span className="text-label">INFOU CONSULTANCY</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)' }}>
          <Link to="/notifications" style={{ position: 'relative', color: 'var(--text-secondary)', textDecoration: 'none' }}>
            <span className="text-mono">NOTIFICATIONS</span>
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: -4,
                right: -8,
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: 'var(--status-error)',
              }} />
            )}
          </Link>
          <span className="text-mono" style={{ color: 'var(--text-disabled)' }}>
            {user?.name.toUpperCase()} / {user?.role}
          </span>
          <Button variant="ghost" onClick={signOut}>SIGN OUT</Button>
        </div>
      </nav>

      <main className="content">
        {/* Customer View */}
        {user?.role === 'customer' && (
          <>
            {/* Hero Section - Primary Layer */}
            <section style={{ marginBottom: 'var(--space-3xl)' }}>
              <div className="text-label" style={{ marginBottom: 'var(--space-sm)' }}>ACTIVE SCHEMES</div>
              <div className="text-display">{enrollments.length}</div>
              <div className="text-body" style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-sm)' }}>
                Enrolled programs in progress
              </div>
            </section>

            {/* Schemes Grid - Secondary Layer */}
            {enrollments.length > 0 && (
              <section style={{ marginBottom: 'var(--space-3xl)' }}>
                <div className="text-label" style={{ marginBottom: 'var(--space-lg)' }}>YOUR SCHEMES</div>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                  gap: 'var(--space-md)' 
                }}>
                  {enrollments.map((e) => (
                    <Link 
                      key={e.id} 
                      to={`/my-enrollments/${e.id}`}
                      style={{ 
                        textDecoration: 'none',
                        display: 'block',
                      }}
                    >
                      <div className="surface" style={{ padding: 'var(--space-lg)', display: 'flex', flexDirection: 'column', height: '100%' }}>
                        {/* Header with Status */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-lg)' }}>
                          <div style={{ flex: 1 }}>
                            <div className="text-headline">{e.scheme_name}</div>
                            <div className="text-label" style={{ marginTop: 'var(--space-xs)' }}>{e.scheme_type}</div>
                          </div>
                          <span className={`text-mono ${getStatusColor(e.status)}`} style={{ whiteSpace: 'nowrap', marginLeft: 'var(--space-md)' }}>
                            {e.status.replace('_', ' ').toUpperCase()}
                          </span>
                        </div>
                        
                        {/* Progress Bar */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginTop: 'auto' }}>
                          <div className="progress" style={{ flex: 1 }}>
                            <div className="progress-bar" style={{ width: `${e.progress_percentage}%` }} />
                          </div>
                          <span className="text-mono" style={{ minWidth: 48, textAlign: 'right' }}>
                            {e.progress_percentage}%
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Upcoming Services - Tertiary */}
            {upcomingServices.length > 0 && (
              <section>
                <div className="text-label" style={{ marginBottom: 'var(--space-md)' }}>UPCOMING SERVICES</div>
                <div className="surface">
                  {upcomingServices.map((s, i) => (
                    <div 
                      key={s.id} 
                      style={{ 
                        padding: 'var(--space-md)',
                        borderBottom: i < upcomingServices.length - 1 ? '1px solid var(--border)' : 'none',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <div>
                        <div className="text-body">{s.service_name}</div>
                        <div className="text-label" style={{ marginTop: 'var(--space-xs)' }}>{s.scheme_name}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div className="text-mono">{new Date(s.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        <div className="text-mono" style={{ 
                          color: daysUntil(s.due_date) <= 7 ? 'var(--status-warning)' : 'var(--text-disabled)' 
                        }}>
                          {daysUntil(s.due_date)} DAYS
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* Admin/SuperAdmin View */}
        {hasRole(['admin', 'superadmin']) && (
          <>
            {/* Hero Section */}
            <section style={{ marginBottom: 'var(--space-3xl)' }}>
              <div className="text-label" style={{ marginBottom: 'var(--space-sm)' }}>ADMIN CONSOLE</div>
              <div className="text-hero">Manage schemes and customers</div>
            </section>

            {/* Quick Actions */}
            <section style={{ marginBottom: 'var(--space-3xl)' }}>
              <div className="text-label" style={{ marginBottom: 'var(--space-md)' }}>QUICK ACTIONS</div>
              <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                <Link to="/admin">
                  <Button>OPEN ADMIN PANEL</Button>
                </Link>
                {hasRole('superadmin') && (
                  <Link to="/superadmin">
                    <Button variant="outline">SUPER ADMIN</Button>
                  </Link>
                )}
              </div>
            </section>
          </>
        )}

        {/* Notifications - Tertiary Layer */}
        {notifications.length > 0 && (
          <section style={{ marginTop: 'var(--space-3xl)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
              <div className="text-label">RECENT NOTIFICATIONS</div>
              <Link to="/notifications" className="text-mono" style={{ 
                color: 'var(--text-secondary)', 
                textDecoration: 'none' 
              }}>
                VIEW ALL
              </Link>
            </div>
            <div className="surface">
              {notifications.map((n, i) => (
                <div 
                  key={n.id} 
                  style={{ 
                    padding: 'var(--space-md)',
                    borderBottom: i < notifications.length - 1 ? '1px solid var(--border)' : 'none',
                    opacity: n.is_read ? 0.6 : 1,
                  }}
                >
                  <div className="text-body" style={{ marginBottom: 'var(--space-xs)' }}>{n.title}</div>
                  <div className="text-mono" style={{ color: 'var(--text-secondary)' }}>{n.message}</div>
                  <div className="text-label" style={{ marginTop: 'var(--space-xs)' }}>
                    {new Date(n.created_at).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
