import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../lib/api';
import { getStatusClass, getDocStatusClass, formatDate } from '../lib/utils';
import type { CustomerScheme, Document, ProgressUpdate, ServiceReminder } from '../types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SkeletonLoader } from '@/components/SkeletonLoader';
import { TabNavigation } from '@/components/TabNavigation';
import { PageHeader } from '@/components/PageHeader';

export default function ManageEnrollmentPage() {
  const { id } = useParams();
  const [enrollment, setEnrollment] = useState<CustomerScheme | null>(null);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [progressUpdates, setProgressUpdates] = useState<ProgressUpdate[]>([]);
  const [services, setServices] = useState<ServiceReminder[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'progress' | 'documents' | 'services'>('progress');

  const [progressForm, setProgressForm] = useState({
    progress_percentage: 0,
    status: 'pending' as string,
    notes: '',
  });

  const [docForm, setDocForm] = useState({ name: '', description: '' });
  const [showDocModal, setShowDocModal] = useState(false);

  const [serviceForm, setServiceForm] = useState({ service_name: '', description: '', due_date: '' });
  const [showServiceModal, setShowServiceModal] = useState(false);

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
      setProgressForm({
        progress_percentage: enrollmentRes.data.progress_percentage,
        status: enrollmentRes.data.status,
        notes: '',
      });
      setDocuments(docsRes.data);
      setProgressUpdates(progressRes.data);
      setServices(servicesRes.data);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProgress = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.patch(`/enrollments/${id}/progress`, progressForm);
      fetchData();
    } catch (error) {
      console.error('Failed to update progress:', error);
    }
  };

  const handleRequestDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post(`/documents/request/${id}`, docForm);
      setShowDocModal(false);
      setDocForm({ name: '', description: '' });
      fetchData();
    } catch (error) {
      console.error('Failed to request document:', error);
    }
  };

  const handleVerifyDocument = async (docId: number, status: 'verified' | 'rejected') => {
    try {
      await api.post(`/documents/verify/${docId}`, { status });
      fetchData();
    } catch (error) {
      console.error('Failed to verify document:', error);
    }
  };

  const handleCreateService = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post(`/services/${id}`, serviceForm);
      setShowServiceModal(false);
      setServiceForm({ service_name: '', description: '', due_date: '' });
      fetchData();
    } catch (error) {
      console.error('Failed to create service:', error);
    }
  };

  const handleCompleteService = async (serviceId: number) => {
    try {
      await api.patch(`/services/${serviceId}/complete`);
      fetchData();
    } catch (error) {
      console.error('Failed to complete service:', error);
    }
  };

  if (loading) {
    return <SkeletonLoader />;
  }

  if (!enrollment) {
    return (
      <div className="screen">
        <div className="content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span className="text-mono" style={{ color: 'var(--text-disabled)' }}>[ENROLLMENT NOT FOUND]</span>
        </div>
      </div>
    );
  }

  return (
    <div className="screen">
      <PageHeader backTo="/admin" title="MANAGE ENROLLMENT" />

      {/* Header Section - Secondary Info */}
      <header style={{ padding: 'var(--space-lg) var(--space-xl)', borderBottom: '1px solid var(--border)' }}>
        <div className="text-headline" style={{ marginBottom: 'var(--space-xs)' }}>{enrollment.scheme_name}</div>
        <div className="text-mono" style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-lg)' }}>
          {enrollment.customer_name} • {enrollment.scheme_type}
        </div>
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
      </header>

      <TabNavigation tabs={['progress', 'documents', 'services']} activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab as 'progress' | 'documents' | 'services')} />

      {/* Main Content */}
      <main className="content" style={{ paddingTop: 'var(--space-md)' }}>
        {activeTab === 'progress' && (
          <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2xl)' }}>
            {/* Left: Update Form */}
            <div>
              <div className="text-label" style={{ marginBottom: 'var(--space-lg)' }}>UPDATE PROGRESS</div>
              <form onSubmit={handleUpdateProgress} style={{ padding: 'var(--space-lg)', border: '1px solid var(--border)', borderRadius: '4px' }}>
                <div style={{ marginBottom: 'var(--space-lg)' }}>
                  <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>STATUS</label>
                  <Select value={progressForm.status} onValueChange={(value) => setProgressForm({ ...progressForm, status: value })}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="documents_required">Documents Required</SelectItem>
                      <SelectItem value="under_review">Under Review</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div style={{ marginBottom: 'var(--space-lg)' }}>
                  <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>
                    PROGRESS: {progressForm.progress_percentage}%
                  </label>
                  <input type="range" min="0" max="100" value={progressForm.progress_percentage} onChange={(e) => setProgressForm({ ...progressForm, progress_percentage: Number(e.target.value) })} style={{ width: '100%' }} />
                </div>
                <div style={{ marginBottom: 'var(--space-lg)' }}>
                  <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>NOTES</label>
                  <Textarea rows={3} value={progressForm.notes} onChange={(e) => setProgressForm({ ...progressForm, notes: e.target.value })} placeholder="Add notes about this update..." />
                </div>
                <Button type="submit" className="w-full">UPDATE</Button>
              </form>
            </div>

            {/* Right: History */}
            <div>
              <div className="text-label" style={{ marginBottom: 'var(--space-lg)' }}>HISTORY</div>
              {progressUpdates.length === 0 ? (
                <div style={{ padding: 'var(--space-2xl)', color: 'var(--text-disabled)', textAlign: 'center', border: '1px solid var(--border)', borderRadius: '4px' }} className="text-mono">[NO UPDATES YET]</div>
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
            </div>
          </section>
        )}

        {activeTab === 'documents' && (
          <section>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
              <div className="text-label">DOCUMENTS</div>
              <Button onClick={() => setShowDocModal(true)}>REQUEST DOCUMENT</Button>
            </div>
            {documents.length === 0 ? (
              <div className="surface" style={{ padding: 'var(--space-3xl)', textAlign: 'center' }}>
                <span className="text-mono" style={{ color: 'var(--text-disabled)' }}>[NO DOCUMENTS REQUESTED]</span>
              </div>
            ) : (
              <div className="surface">
                <table className="table">
                  <thead><tr><th>DOCUMENT</th><th>STATUS</th><th>UPLOADED</th><th>ACTIONS</th></tr></thead>
                  <tbody>
                    {documents.map((doc) => (
                      <tr key={doc.id}>
                        <td><div className="text-body">{doc.name}</div></td>
                        <td><span className={`text-mono ${getDocStatusClass(doc.status)}`}>{doc.status.toUpperCase()}</span></td>
                        <td className="text-mono" style={{ color: 'var(--text-secondary)' }}>{doc.uploaded_at ? formatDate(doc.uploaded_at) : '—'}</td>
                        <td>
                          {doc.status === 'uploaded' && (
                            <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                              <Button variant="outline" size="sm" onClick={() => handleVerifyDocument(doc.id, 'verified')} className="text-status-success border-status-success">VERIFY</Button>
                              <Button variant="outline" size="sm" onClick={() => handleVerifyDocument(doc.id, 'rejected')} className="text-status-error border-status-error">REJECT</Button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {activeTab === 'services' && (
          <section>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
              <div className="text-label">UPCOMING SERVICES</div>
              <Button onClick={() => setShowServiceModal(true)}>ADD SERVICE</Button>
            </div>
            {services.length === 0 ? (
              <div className="surface" style={{ padding: 'var(--space-3xl)', textAlign: 'center' }}>
                <span className="text-mono" style={{ color: 'var(--text-disabled)' }}>[NO SERVICES SCHEDULED]</span>
              </div>
            ) : (
              <div className="surface">
                {services.map((service) => (
                  <div key={service.id} style={{ padding: 'var(--space-lg)', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div className="text-body" style={{ marginBottom: 'var(--space-xs)' }}>{service.service_name}</div>
                      <div className="text-mono" style={{ color: 'var(--text-secondary)' }}>{service.description}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div className="text-mono" style={{ marginBottom: 'var(--space-xs)' }}>{formatDate(service.due_date)}</div>
                      {service.is_completed ? (
                        <span className="text-mono status-success">COMPLETED</span>
                      ) : (
                        <Button variant="ghost" size="sm" onClick={() => handleCompleteService(service.id)}>MARK COMPLETE</Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Document Request Modal */}
      {showDocModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0, 0, 0, 0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="surface" style={{ width: '100%', maxWidth: 440, margin: 'var(--space-lg)' }}>
            <div style={{ padding: 'var(--space-lg)', borderBottom: '1px solid var(--border)' }}>
              <span className="text-label">REQUEST DOCUMENT</span>
            </div>
            <form onSubmit={handleRequestDocument} style={{ padding: 'var(--space-xl)' }}>
              <div style={{ marginBottom: 'var(--space-lg)' }}>
                <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>DOCUMENT NAME</label>
                <Input type="text" required value={docForm.name} onChange={(e) => setDocForm({ ...docForm, name: e.target.value })} />
              </div>
              <div style={{ marginBottom: 'var(--space-xl)' }}>
                <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>DESCRIPTION</label>
                <Textarea rows={3} value={docForm.description} onChange={(e) => setDocForm({ ...docForm, description: e.target.value })} placeholder="Optional description..." />
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                <Button variant="outline" type="button" onClick={() => setShowDocModal(false)}>CANCEL</Button>
                <Button type="submit">REQUEST</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Service Modal */}
      {showServiceModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0, 0, 0, 0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="surface" style={{ width: '100%', maxWidth: 440, margin: 'var(--space-lg)' }}>
            <div style={{ padding: 'var(--space-lg)', borderBottom: '1px solid var(--border)' }}>
              <span className="text-label">SCHEDULE SERVICE</span>
            </div>
            <form onSubmit={handleCreateService} style={{ padding: 'var(--space-xl)' }}>
              <div style={{ marginBottom: 'var(--space-lg)' }}>
                <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>SERVICE NAME</label>
                <Input type="text" required value={serviceForm.service_name} onChange={(e) => setServiceForm({ ...serviceForm, service_name: e.target.value })} />
              </div>
              <div style={{ marginBottom: 'var(--space-lg)' }}>
                <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>DESCRIPTION</label>
                <Textarea rows={3} value={serviceForm.description} onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })} placeholder="Optional description..." />
              </div>
              <div style={{ marginBottom: 'var(--space-xl)' }}>
                <label className="text-label" style={{ display: 'block', marginBottom: 'var(--space-sm)' }}>DUE DATE</label>
                <Input type="date" required value={serviceForm.due_date} onChange={(e) => setServiceForm({ ...serviceForm, due_date: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                <Button variant="outline" type="button" onClick={() => setShowServiceModal(false)}>CANCEL</Button>
                <Button type="submit">SCHEDULE</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
