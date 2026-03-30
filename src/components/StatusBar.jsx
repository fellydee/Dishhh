function StatusBar({ transparent = false }) {
  return (
    <div className={`sbar ${transparent ? "transparent-bar" : ""}`}>
      <span>9:41</span>
      <span className="signal-dots">● ● ●</span>
    </div>
  );
}

export default StatusBar;
