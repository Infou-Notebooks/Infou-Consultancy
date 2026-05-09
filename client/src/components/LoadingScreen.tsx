export function LoadingScreen() {
  return (
    <div className="screen">
      <div className="content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span className="loading">[LOADING...]</span>
      </div>
    </div>
  );
}
