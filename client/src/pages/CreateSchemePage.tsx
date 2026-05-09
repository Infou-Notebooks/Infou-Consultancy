import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PageHeader } from '@/components/PageHeader';

export default function CreateSchemePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    description: '',
    type: 'MSME',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.post('/schemes', form);
      navigate('/admin');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create scheme');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="screen">
      <PageHeader backTo="/admin" title="CREATE SCHEME" />

      <header style={{
        padding: 'var(--space-lg) var(--space-xl)',
        borderBottom: '1px solid var(--border)',
      }}>
        <div className="text-headline" style={{ marginBottom: 'var(--space-xs)' }}>New Registration</div>
        <div className="text-mono" style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
          Add a new scheme for customer enrollment
        </div>
      </header>

      <main className="content" style={{ paddingTop: 'var(--space-lg)' }}>
        {/* Form Section */}
        <section>
          <form onSubmit={handleSubmit}>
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

            <div style={{ marginBottom: 'var(--space-lg)' }}>
              <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>
                SCHEME NAME
              </label>
              <Input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div style={{ marginBottom: 'var(--space-lg)' }}>
              <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-md)' }}>
                SCHEME TYPE
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-sm)' }}>
                {['MSME', 'GST', 'FSSAI', 'ISO', 'Trademark', 'Other'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setForm({ ...form, type })}
                    style={{
                      padding: 'var(--space-md)',
                      border: form.type === type ? '2px solid var(--text-display)' : '1px solid var(--border)',
                      background: form.type === type ? 'var(--bg-surface)' : 'transparent',
                      color: 'var(--text-primary)',
                      fontFamily: 'var(--font-display)',
                      fontSize: 'var(--text-sm)',
                      cursor: 'pointer',
                      borderRadius: '4px',
                      transition: 'all var(--duration-fast) var(--ease-out)',
                    }}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 'var(--space-lg)' }}>
              <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>
                DESCRIPTION
              </label>
              <Textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-md)', paddingTop: 'var(--space-lg)' }}>
              <Button type="submit" disabled={loading}>
                {loading ? '[CREATING...]' : 'CREATE'}
              </Button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
