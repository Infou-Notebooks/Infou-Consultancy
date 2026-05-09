import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../lib/api';
import { getStatusClass, getDocStatusClass, formatDate } from '../lib/utils';
import type { CustomerScheme, Document, ProgressUpdate, ServiceReminder } from '../types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SkeletonLoader } from '@/components/SkeletonLoader';
import { EmptyState } from '@/components/EmptyState';
import { TabNavigation } from '@/components/TabNavigation';
import { PageHeader } from '@/components/PageHeader';
import { Modal } from '@/components/Modal';

export default function CustomerEnrollmentDetailPage() {
  const { id } = useParams();
  const [enrollment, setEnrollment] = useState<CustomerScheme | null>(null);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [progressUpdates, setProgressUpdates] = useState<ProgressUpdate[]>([]);
  const [services, setServices] = useState<ServiceReminder[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'progress' | 'documents' | 'services'>('progress');
  const [uploadDocId, setUploadDocId] = useState<number | null>(null);
  const [filePath, setFilePath] = useState('');

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [enrollmentRes, docsRes, progressRes, servicesRes] = await Promise.all([
        api.get<CustomerScheme>(`/enrollments/${id}`),
        api.get<Document[]>(`/documents/${id}`),
        api.get<ProgressUpdate[]>(`/enrollments/${id}/progress-updates`),
        api.get<ServiceReminder[]>(`/services/${id}`),
      ]);
      setEnrollment(enrollmentRes.data);
      setDocuments(docsRes.data);
      setProgressUpdates(progressRes.data);
      setServices(servicesRes.data);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadDocId || !filePath) return;
    try {
      await api.post(`/documents/upload/${uploadDocId}`, { file_path: filePath });
      setUploadDocId(null);
      setFilePath('');
      fetchData();
    } catch (error) {
      console.error('Failed to upload document:', error);
    }
  };

  const daysUntil = (date: string) => Math.ceil((new Date(date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  if (loading) {
    return <SkeletonLoader />;
  }

  if (!enrollment) {
    return (
      <div className="screen">
        <PageHeader backTo="/admin" title={''} />
        <EmptyState message="[ENROLLMENT NOT FOUND]" />
      </div>
    );
  }

  return (
    <div className="screen">
      <PageHeader backTo="/admin" title={enrollment.scheme_type || ''} />

      {/* Header Section */}
      <header style={{
        padding: 'var(--space-lg) var(--space-xl)',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-lg)' }}>
          <div>
            <div className="text-headline" style={{ marginBottom: 'var(--space-xs)' }}>{enrollment.scheme_name}</div>
            <div className="text-mono" style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
              {enrollment.customer_name} • MANAGED BY {enrollment.admin_name?.toUpperCase()}
            </div>
          </div>
        </div>
        
        {/* Status & Progress - Inline */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)' }}>
          <span className={`text-mono ${getStatusClass(enrollment.status)}`}>
            {enrollment.status.replace('_', ' ').toUpperCase()}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', flex: 1, maxWidth: 240 }}>
            <div className="progress" style={{ flex: 1 }}>
              <div className="progress-bar" style={{ width: `${enrollment.progress_percentage}%` }} />
            </div>
            <span className="text-mono">{enrollment.progress_percentage}%</span>
          </div>
        </div>

        {/* Alert Banner */}
        {enrollment.status === 'documents_required' && (
          <div style={{ padding: 'var(--space-md)', background: 'var(--bg-surface)', border: '1px solid var(--status-warning)', borderRadius: '4px', marginTop: 'var(--space-lg)' }}>
            <span className="text-mono status-warning">[DOCUMENTS REQUIRED — PLEASE UPLOAD REQUESTED FILES]</span>
          </div>
        )}
      </header>

      {/* Tab Navigation */}
      <TabNavigation tabs={['progress', 'documents', 'services']} activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab as 'progress' | 'documents' | 'services')} />

      <main className="content" style={{ paddingTop: 'var(--space-md)' }}>
        {/* Content Sections */}
        {activeTab === 'progress' && (
          <section>
            {progressUpdates.length === 0 ? (
              <EmptyState message="[NO UPDATES YET]" />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                {progressUpdates.map((update) => (
                  <div key={update.id} style={{ padding: 'var(--space-lg)', border: '1px solid var(--border)', borderRadius: '4px' }}>
                    <div className="text-body" style={{ marginBottom: 'var(--space-xs)' }}>{update.title}</div>
                    <div className="text-mono" style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-md)', fontSize: 'var(--text-sm)' }}>{update.description}</div>
                    <div className="text-label" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-disabled)' }}>
                      {formatDate(update.created_at)} BY {update.created_by_name?.toUpperCase()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'documents' && (
          <section>
            {documents.length === 0 ? (
              <EmptyState message="[NO DOCUMENTS REQUESTED]" />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                {documents.map((doc) => (
                  <div key={doc.id} style={{ padding: 'var(--space-lg)', border: '1px solid var(--border)', borderRadius: '4px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-lg)' }}>
                      <div style={{ flex: 1 }}>
                        <div className="text-body" style={{ marginBottom: 'var(--space-xs)' }}>{doc.name}</div>
                        <div className="text-mono" style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-md)', fontSize: 'var(--text-sm)' }}>{doc.description}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                          <span className={`text-mono ${getDocStatusClass(doc.status)}`}>{doc.status.toUpperCase()}</span>
                          {doc.uploaded_at && <span className="text-mono" style={{ color: 'var(--text-disabled)', fontSize: 'var(--text-xs)' }}>UPLOADED {formatDate(doc.uploaded_at)}</span>}
                        </div>
                      </div>
                      <div>
                        {doc.status === 'pending' && (
                          <Button size="sm" onClick={() => setUploadDocId(doc.id)}>UPLOAD</Button>
                        )}
                        {doc.status === 'uploaded' && doc.file_path && (
                          <a href={doc.file_path} target="_blank" rel="noopener noreferrer" className="text-mono" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: 'var(--text-sm)' }}>VIEW</a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'services' && (
          <section>
            {services.length === 0 ? (
              <EmptyState message="[NO SERVICES SCHEDULED]" />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                {services.map((service) => (
                  <div key={service.id} style={{ padding: 'var(--space-lg)', border: '1px solid var(--border)', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div className="text-body" style={{ marginBottom: 'var(--space-xs)' }}>{service.service_name}</div>
                      <div className="text-mono" style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>{service.description}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div className="text-mono" style={{ marginBottom: 'var(--space-xs)', fontSize: 'var(--text-sm)' }}>{formatDate(service.due_date)}</div>
                      <div className="text-mono" style={{ color: service.is_completed ? 'var(--status-success)' : daysUntil(service.due_date) <= 7 ? 'var(--status-warning)' : 'var(--text-disabled)', fontSize: 'var(--text-sm)' }}>
                        {service.is_completed ? 'COMPLETED' : `${daysUntil(service.due_date)} DAYS`}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Upload Modal */}
      <Modal
        isOpen={uploadDocId !== null}
        title="UPLOAD DOCUMENT"
        onClose={() => {
          setUploadDocId(null);
          setFilePath('');
        }}
      >
        <form onSubmit={handleUploadDocument} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
          <div>
            <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>FILE PATH / URL</label>
            <Input type="text" required value={filePath} onChange={(e) => setFilePath(e.target.value)} placeholder="Enter file path or URL..." />
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
            <Button variant="outline" type="button" onClick={() => { setUploadDocId(null); setFilePath(''); }}>CANCEL</Button>
            <Button type="submit">UPLOAD</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
