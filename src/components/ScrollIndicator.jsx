function ScrollIndicator({ value }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 overflow-hidden bg-slate-900/50">
      <div className="h-full bg-cyan-400/90 transition-all duration-150" style={{ width: `${value}%` }} />
    </div>
  );
}

export default ScrollIndicator;
