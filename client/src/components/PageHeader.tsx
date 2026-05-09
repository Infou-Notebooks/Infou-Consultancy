import { Button } from '@/components/ui/button';

interface PageHeaderProps {
  backTo: string;
  title: string;
  subtitle?: string;
}

export function PageHeader({ backTo, title, subtitle }: PageHeaderProps) {
  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 'var(--space-md) var(--space-xl)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
        <Button
          variant="ghost"
          onClick={() => window.location.href = backTo}
          className="text-muted-foreground"
        >
          ← BACK
        </Button>
        <span className="text-label">{title}</span>
      </div>
      {subtitle && <span className="text-mono" style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>{subtitle}</span>}
    </nav>
  );
}
