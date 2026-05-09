export function SkeletonLoader() {
  return (
    <div className="screen">
      <div style={{ padding: 'var(--space-md) var(--space-xl)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <div className="skeleton" style={{ width: 60, height: 24, borderRadius: '4px' }} />
          <div className="skeleton" style={{ width: 120, height: 24, borderRadius: '4px' }} />
        </div>
      </div>

      <div style={{ padding: 'var(--space-lg) var(--space-xl)', borderBottom: '1px solid var(--border)' }}>
        <div className="skeleton" style={{ width: 200, height: 28, marginBottom: 'var(--space-sm)', borderRadius: '4px' }} />
        <div className="skeleton" style={{ width: 300, height: 16, marginBottom: 'var(--space-lg)', borderRadius: '4px' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)' }}>
          <div className="skeleton" style={{ width: 100, height: 20, borderRadius: '4px' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', flex: 1, maxWidth: 240 }}>
            <div className="skeleton" style={{ flex: 1, height: 8, borderRadius: '2px' }} />
            <div className="skeleton" style={{ width: 40, height: 20, borderRadius: '4px' }} />
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-lg)', padding: '0 var(--space-xl)', borderBottom: '1px solid var(--border)' }}>
        {[1, 2, 3].map((i) => (
          <div key={i} className="skeleton" style={{ width: 80, height: 40, borderRadius: '4px' }} />
        ))}
      </div>

      <main className="content" style={{ paddingTop: 'var(--space-lg)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2xl)' }}>
          {/* Left column */}
          <div>
            <div className="skeleton" style={{ width: 120, height: 20, marginBottom: 'var(--space-lg)', borderRadius: '4px' }} />
            <div style={{ padding: 'var(--space-lg)', border: '1px solid var(--border)', borderRadius: '4px' }}>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} style={{ marginBottom: 'var(--space-lg)' }}>
                  <div className="skeleton" style={{ width: 100, height: 16, marginBottom: 'var(--space-sm)', borderRadius: '4px' }} />
                  <div className="skeleton" style={{ width: '100%', height: 36, borderRadius: '4px' }} />
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div>
            <div className="skeleton" style={{ width: 100, height: 20, marginBottom: 'var(--space-lg)', borderRadius: '4px' }} />
            {[1, 2, 3].map((i) => (
              <div key={i} style={{ padding: 'var(--space-lg)', border: '1px solid var(--border)', borderRadius: '4px', marginBottom: 'var(--space-lg)' }}>
                <div className="skeleton" style={{ width: '80%', height: 18, marginBottom: 'var(--space-sm)', borderRadius: '4px' }} />
                <div className="skeleton" style={{ width: '100%', height: 14, marginBottom: 'var(--space-md)', borderRadius: '4px' }} />
                <div className="skeleton" style={{ width: '60%', height: 14, borderRadius: '4px' }} />
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
