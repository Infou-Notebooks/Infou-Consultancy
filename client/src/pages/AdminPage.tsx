import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { api } from '../lib/api';
import { getStatusClass, formatDate } from '../lib/utils';
import type { User, Scheme, CustomerScheme } from '../types';
import { Button } from '@/components/ui/button';
import { SkeletonLoader } from '@/components/SkeletonLoader';
import { EmptyState } from '@/components/EmptyState';

interface ChatMessage {
  type: 'user' | 'assistant'
  content: string
  sources?: string[]
}

export default function AdminPage() {
  const { user, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<'customers' | 'schemes' | 'enrollments' | 'ai-assistant'>('customers');
  const [customers, setCustomers] = useState<User[]>([]);
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [enrollments, setEnrollments] = useState<CustomerScheme[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      type: 'assistant',
      content: "Hi! I'm here to help you find information about government schemes. What would you like to know?",
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [usersRes, schemesRes, enrollmentsRes] = await Promise.all([
        api.get<User[]>('/users'),
        api.get<Scheme[]>('/schemes'),
        api.get<CustomerScheme[]>('/enrollments'),
      ]);
      setCustomers(usersRes.data.filter(u => u.role === 'customer'));
      setSchemes(schemesRes.data);
      setEnrollments(enrollmentsRes.data);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userMessage = chatInput.trim();
    setChatInput('');
    setChatMessages((prev) => [...prev, { type: 'user', content: userMessage }]);
    setChatLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: userMessage }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      setChatMessages((prev) => [
        ...prev,
        {
          type: 'assistant',
          content: data.answer || 'I could not find an answer to your question.',
          sources: data.referenced_sources || [],
        },
      ]);
    } catch (error) {
      setChatMessages((prev) => [
        ...prev,
        {
          type: 'assistant',
          content: 'Sorry, I encountered an error connecting to the AI service. Please ensure the AI server is running.',
        },
      ]);
      console.error('Chat error:', error);
    } finally {
      setChatLoading(false);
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
        <span className="text-label">ADMIN PANEL</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)' }}>
          <span className="text-mono" style={{ color: 'var(--text-disabled)' }}>
            {user?.name.toUpperCase()}
          </span>
          <Button variant="ghost" onClick={signOut}>SIGN OUT</Button>
        </div>
      </nav>

      {/* Header Section */}
      <header style={{
        padding: 'var(--space-2xl) var(--space-xl)',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            {activeTab === 'customers' && (
              <>
                <div className="text-label" style={{ marginBottom: 'var(--space-sm)' }}>TOTAL CUSTOMERS</div>
                <div className="text-headline">{customers.length}</div>
              </>
            )}
            {activeTab === 'schemes' && (
              <>
                <div className="text-label" style={{ marginBottom: 'var(--space-sm)' }}>AVAILABLE SCHEMES</div>
                <div className="text-headline">{schemes.length}</div>
              </>
            )}
            {activeTab === 'enrollments' && (
              <>
                <div className="text-label" style={{ marginBottom: 'var(--space-sm)' }}>ACTIVE ENROLLMENTS</div>
                <div className="text-headline">{enrollments.length}</div>
              </>
            )}
            {activeTab === 'ai-assistant' && (
              <>
                <div className="text-label" style={{ marginBottom: 'var(--space-sm)' }}>AI SCHEME ASSISTANT</div>
                <div className="text-headline">Ask about government schemes</div>
              </>
            )}
          </div>
          {activeTab === 'schemes' && (
            <Link 
              to="/admin/schemes/create"
              style={{ textDecoration: 'none' }}
            >
              <Button>CREATE NEW</Button>
            </Link>
          )}
        </div>
      </header>

      {/* Tab Navigation */}
      <nav style={{
        display: 'flex',
        gap: 'var(--space-lg)',
        padding: '0 var(--space-xl)',
        borderBottom: '1px solid var(--border)',
      }}>
        {(['customers', 'schemes', 'enrollments', 'ai-assistant'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="text-mono"
            style={{
              padding: 'var(--space-md) 0',
              background: 'transparent',
              color: activeTab === tab ? 'var(--text-primary)' : 'var(--text-secondary)',
              border: 'none',
              borderBottom: activeTab === tab ? '2px solid var(--text-display)' : '2px solid transparent',
              cursor: 'pointer',
              textTransform: 'uppercase',
              fontSize: 'var(--text-xs)',
              letterSpacing: '0.08em',
            }}
          >
            {tab === 'ai-assistant' ? 'AI Assistant' : tab}
          </button>
        ))}
      </nav>

      <main className="content" style={{ paddingTop: 'var(--space-lg)' }}>
        {/* Customers Tab */}
        {activeTab === 'customers' && (
          customers.length === 0 ? (
            <EmptyState message="[NO CUSTOMERS]" />
          ) : (
            <div className="surface">
              <table className="table">
                <thead>
                  <tr>
                    <th>NAME</th>
                    <th>EMAIL</th>
                    <th>CREATED</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((c) => (
                    <tr key={c.id}>
                      <td>{c.name}</td>
                      <td className="text-mono">{c.email}</td>
                      <td className="text-mono" style={{ color: 'var(--text-secondary)' }}>
                        {c.created_at ? formatDate(c.created_at, 'full') : '—'}
                      </td>
                      <td>
                        <Link 
                          to={`/admin/enroll/${c.id}`} 
                          className="text-mono"
                          style={{ 
                            color: 'var(--text-primary)', 
                            textDecoration: 'none',
                            padding: 'var(--space-xs) var(--space-sm)',
                            border: '1px solid var(--border)',
                            borderRadius: 2,
                          }}
                        >
                          ENROLL
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}

        {/* Schemes Tab */}
        {activeTab === 'schemes' && (
          schemes.length === 0 ? (
            <EmptyState message="[NO SCHEMES]" />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
              {schemes.map((s) => (
                <div 
                  key={s.id}
                  style={{ 
                    padding: 'var(--space-lg)',
                    border: '1px solid var(--border)',
                    borderRadius: '4px',
                  }}
                >
                  <div className="text-body" style={{ marginBottom: 'var(--space-xs)' }}>
                    {s.name}
                  </div>
                  <div className="text-mono" style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-md)', fontSize: 'var(--text-sm)' }}>
                    {s.description}
                  </div>
                  <div className="text-label" style={{ color: 'var(--text-disabled)' }}>
                    {s.type}
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {/* Enrollments Tab */}
        {activeTab === 'enrollments' && (
          enrollments.length === 0 ? (
            <EmptyState message="[NO ENROLLMENTS]" />
          ) : (
            <div className="surface">
              <table className="table">
                <thead>
                  <tr>
                    <th>CUSTOMER</th>
                    <th>SCHEME</th>
                    <th>STATUS</th>
                    <th>PROGRESS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {enrollments.map((e) => (
                    <tr key={e.id}>
                      <td>{e.customer_name}</td>
                      <td className="text-mono">{e.scheme_name}</td>
                      <td>
                        <span className={`text-mono ${getStatusClass(e.status)}`}>
                          {e.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', minWidth: 120 }}>
                          <div className="progress" style={{ flex: 1 }}>
                            <div className="progress-bar" style={{ width: `${e.progress_percentage}%` }} />
                          </div>
                          <span className="text-mono" style={{ minWidth: 36, textAlign: 'right' }}>
                            {e.progress_percentage}%
                          </span>
                        </div>
                      </td>
                      <td>
                        <Link 
                          to={`/admin/enrollments/${e.id}`} 
                          className="text-mono"
                          style={{ 
                            color: 'var(--text-primary)', 
                            textDecoration: 'none',
                            padding: 'var(--space-xs) var(--space-sm)',
                            border: '1px solid var(--border)',
                            borderRadius: 2,
                          }}
                        >
                          MANAGE
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}

        {/* AI Assistant Tab */}
        {activeTab === 'ai-assistant' && (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            height: 'calc(100vh - 280px)',
            minHeight: 400,
          }}>
            {/* Chat Messages */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              padding: 'var(--space-lg)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-md)',
              border: '1px solid var(--border)',
              borderRadius: '4px',
              marginBottom: 'var(--space-md)',
              background: 'var(--surface)',
            }}>
              {chatMessages.map((msg, idx) => (
                <div 
                  key={idx} 
                  style={{
                    display: 'flex',
                    justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start',
                  }}
                >
                  <div style={{
                    maxWidth: '70%',
                    padding: 'var(--space-md)',
                    borderRadius: '4px',
                    background: msg.type === 'user' ? 'var(--accent)' : 'var(--canvas)',
                    border: msg.type === 'user' ? 'none' : '1px solid var(--border)',
                  }}>
                    <div className="text-body" style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</div>
                    {msg.sources && msg.sources.length > 0 && (
                      <div style={{ 
                        marginTop: 'var(--space-sm)', 
                        paddingTop: 'var(--space-sm)',
                        borderTop: '1px dashed var(--border)',
                      }}>
                        <span className="text-mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                          Sources: {msg.sources.join(', ')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {chatLoading && (
                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <div style={{
                    padding: 'var(--space-md)',
                    borderRadius: '4px',
                    background: 'var(--canvas)',
                    border: '1px solid var(--border)',
                  }}>
                    <span className="text-mono" style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                      Thinking...
                    </span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <form onSubmit={handleChatSubmit} style={{ display: 'flex', gap: 'var(--space-md)' }}>
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about government schemes..."
                disabled={chatLoading}
                style={{
                  flex: 1,
                  padding: 'var(--space-md)',
                  border: '1px solid var(--border)',
                  borderRadius: '4px',
                  fontSize: 'var(--text-sm)',
                  outline: 'none',
                  background: 'var(--canvas)',
                  color: 'var(--text-primary)',
                }}
              />
              <Button type="submit" disabled={chatLoading || !chatInput.trim()}>
                SEND
              </Button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
