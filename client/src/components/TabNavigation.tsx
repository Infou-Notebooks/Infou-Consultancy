interface TabNavigationProps {
  tabs: readonly string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function TabNavigation({ tabs, activeTab, onTabChange }: TabNavigationProps) {
  return (
    <nav style={{ display: 'flex', gap: 'var(--space-lg)', borderBottom: '1px solid var(--border)', padding: '0 var(--space-xl)' }}>
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab as any)}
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
          {tab}
        </button>
      ))}
    </nav>
  );
}
