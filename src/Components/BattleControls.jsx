function BattleControls({ gameStatus, onFire, onRestart }) {
  return (
    <div className="battle-controls">
      {gameStatus === "active" ? (
        <button className="battle-btn fire-btn" onClick={onFire}>
          Fire Weapons
        </button>
      ) : (
        <button className="battle-btn restart-btn" onClick={onRestart}>
          Restart Mission
        </button>
      )}
    </div>
  );
}

export default BattleControls;