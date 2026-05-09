import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../lib/api';
import type { Scheme, User } from '../types';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { EmptyState } from '@/components/EmptyState';
import { PageHeader } from '@/components/PageHeader';
import { Search, X } from 'lucide-react';

export default function EnrollCustomerPage() {
  const { customerId } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<User | null>(null);
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [selectedScheme, setSelectedScheme] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchData();
  }, [customerId]);

  const fetchData = async () => {
    try {
      const [customerRes, schemesRes] = await Promise.all([
        api.get<User[]>('/users'),
        api.get<Scheme[]>('/schemes/available'),
      ]);
      const c = customerRes.data.find(u => u.id === Number(customerId));
      setCustomer(c || null);
      setSchemes(schemesRes.data);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await api.post('/enrollments', {
        customer_id: Number(customerId),
        scheme_id: Number(selectedScheme),
        notes,
      });
      navigate('/admin');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to enroll customer');
    } finally {
      setSubmitting(false);
    }
  };

  // Filter schemes based on search query
  const filteredSchemes = schemes.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         s.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  if (loading) {
    return (
      <div className="screen">
        <PageHeader backTo="/admin" title="ENROLL CUSTOMER" />
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="screen">
        <PageHeader backTo="/admin" title="ENROLL CUSTOMER" />
        <EmptyState message="[CUSTOMER NOT FOUND]" />
      </div>
    );
  }

  return (
    <div className="screen">
      <PageHeader backTo="/admin" title="ENROLL CUSTOMER" />

      <main className="content" style={{ paddingTop: 'var(--space-lg)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 'var(--space-2xl)', alignItems: 'start' }}>
          {/* LEFT COLUMN - Context & Metadata */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
            {/* Customer Info Card */}
            <div style={{ 
              padding: 'var(--space-lg)',
              border: '1px solid var(--border)',
              borderRadius: '4px',
            }}>
              <div className="text-label" style={{ marginBottom: 'var(--space-sm)' }}>CUSTOMER</div>
              <div className="text-headline" style={{ marginBottom: 'var(--space-xs)' }}>{customer.name}</div>
              <div className="text-mono" style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
                {customer.email}
              </div>
            </div>

            {/* Notes Section */}
            <form onSubmit={handleSubmit} style={{ display: 'contents' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                <div>
                  <div className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>
                    NOTES
                  </div>
                  <Textarea
                    rows={8}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add any relevant information..."
                  />
                </div>

                {/* Enroll Button */}
                <Button type="submit" disabled={submitting || !selectedScheme} style={{ width: '100%' }}>
                  {submitting ? '[ENROLLING...]' : 'ENROLL'}
                </Button>
              </div>
            </form>
          </aside>

          {/* RIGHT COLUMN - Scheme Selection (Primary) */}
          <section>
            {/* Error State */}
            {error && (
              <div style={{ 
                marginBottom: 'var(--space-lg)',
                padding: 'var(--space-md)',
                border: '1px solid var(--status-error)',
                borderRadius: '4px',
              }}>
                <span className="text-mono status-error">[ERROR: {error.toUpperCase()}]</span>
              </div>
            )}

            {/* Scheme Selection Header */}
            <div style={{ marginBottom: 'var(--space-lg)' }}>
              <div className="text-label" style={{ marginBottom: 'var(--space-xs)' }}>SELECT SCHEME</div>
              <p className="text-mono" style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
                Choose a scheme to enroll this customer.
              </p>
            </div>

            {/* Search Bar - Always Expanded */}
            <div style={{ marginBottom: 'var(--space-lg)' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-sm)',
                padding: '8px 12px',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                background: 'transparent',
              }}>
                <Search
                  className="h-4 w-4"
                  style={{
                    color: 'var(--text-secondary)',
                    flexShrink: 0,
                  }}
                />
                <input
                  type="text"
                  placeholder="Search schemes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    flex: 1,
                    border: 'none',
                    background: 'transparent',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-base)',
                    outline: 'none',
                    padding: 0,
                  }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-secondary)',
                      cursor: 'pointer',
                      padding: 0,
                      display: 'flex',
                      alignItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <X
                      className="h-4 w-4"
                    />
                  </button>
                )}
              </div>
            </div>

            {/* Scheme Grid - 3 columns */}
            {filteredSchemes.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
                {filteredSchemes.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedScheme(String(s.id))}
                    style={{
                      padding: 'var(--space-md)',
                      border: selectedScheme === String(s.id) ? '2px solid var(--text-display)' : '1px solid var(--border)',
                      background: selectedScheme === String(s.id) ? 'var(--bg-surface)' : 'transparent',
                      color: 'var(--text-primary)',
                      fontFamily: 'var(--font-display)',
                      cursor: 'pointer',
                      borderRadius: '4px',
                      transition: 'all var(--duration-fast) var(--ease-out)',
                      textAlign: 'left',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 'var(--space-xs)',
                    }}
                  >
                    <div className="text-body" style={{ fontWeight: 500 }}>{s.name}</div>
                    <div className="text-label" style={{ color: 'var(--text-disabled)' }}>
                      {s.type}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div style={{ 
                padding: 'var(--space-lg)',
                textAlign: 'center',
                color: 'var(--text-disabled)',
                marginBottom: 'var(--space-xl)',
              }}>
                <span className="text-mono">[NO SCHEMES FOUND]</span>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
