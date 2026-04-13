function HealthDisplay({ playerHealth, enemyHealth }) {
  return (
    <section className="health-panel">
      <div className="health-box player-box">
        <p className="health-label">Player Ship</p>
        <h2 className="health-value">{playerHealth}</h2>
        <div className="health-bar">
          <div
            className="health-fill player-fill"
            style={{ width: `${playerHealth}%` }}
          ></div>
        </div>
      </div>

      <div className="vs-badge">VS</div>

      <div className="health-box enemy-box">
        <p className="health-label">Enemy Ship</p>
        <h2 className="health-value">{enemyHealth}</h2>
        <div className="health-bar">
          <div
            className="health-fill enemy-fill"
            style={{ width: `${enemyHealth}%` }}
          ></div>
        </div>
      </div>
    </section>
  );
}

export default HealthDisplay;