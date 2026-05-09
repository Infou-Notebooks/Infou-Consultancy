interface EmptyStateProps {
  message: string;
}

export function EmptyState({ message }: EmptyStateProps) {
  return (
    <div style={{ padding: 'var(--space-2xl)', textAlign: 'center', color: 'var(--text-disabled)' }}>
      <span className="text-mono">{message}</span>
    </div>
  );
}
