import type { ReactNode } from 'react';

interface ModalProps {
  isOpen: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
}

export function Modal({ isOpen, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
      }}
    >
      <div className="surface" style={{ width: '100%', maxWidth: 440, margin: 'var(--space-lg)' }}>
        <div style={{ padding: 'var(--space-lg)', borderBottom: '1px solid var(--border)' }}>
          <span className="text-label">{title}</span>
        </div>
        <div style={{ padding: 'var(--space-xl)' }}>
          {children}
        </div>
      </div>
    </div>
  );
}
